const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-acyABCZz.js","assets/assetLoader-ClQPmsJ_.js","assets/ModelShowcase-zafYHobi.js","assets/MonitoringAuditView-7--_MyzJ.js","assets/RemoteRecordingPlayerModal-Bgat4ARV.js","assets/SettingsView-dpbb3hw4.js"])))=>i.map(i=>d[i]);
(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const h of p.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function i(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=i(d);fetch(d.href,p)}})();function Cx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var wu={exports:{}},Ui={},Su={exports:{}},Ye={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yf;function $x(){if(Yf)return Ye;Yf=1;var e=Symbol.for("react.element"),s=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),h=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),F=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),D=Symbol.iterator;function z(S){return S===null||typeof S!="object"?null:(S=D&&S[D]||S["@@iterator"],typeof S=="function"?S:null)}var X={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},oe=Object.assign,se={};function B(S,O,ke){this.props=S,this.context=O,this.refs=se,this.updater=ke||X}B.prototype.isReactComponent={},B.prototype.setState=function(S,O){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,O,"setState")},B.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function W(){}W.prototype=B.prototype;function E(S,O,ke){this.props=S,this.context=O,this.refs=se,this.updater=ke||X}var R=E.prototype=new W;R.constructor=E,oe(R,B.prototype),R.isPureReactComponent=!0;var de=Array.isArray,K=Object.prototype.hasOwnProperty,he={current:null},ie={key:!0,ref:!0,__self:!0,__source:!0};function ve(S,O,ke){var pe,Me={},q=null,re=null;if(O!=null)for(pe in O.ref!==void 0&&(re=O.ref),O.key!==void 0&&(q=""+O.key),O)K.call(O,pe)&&!ie.hasOwnProperty(pe)&&(Me[pe]=O[pe]);var ye=arguments.length-2;if(ye===1)Me.children=ke;else if(1<ye){for(var Pe=Array(ye),P=0;P<ye;P++)Pe[P]=arguments[P+2];Me.children=Pe}if(S&&S.defaultProps)for(pe in ye=S.defaultProps,ye)Me[pe]===void 0&&(Me[pe]=ye[pe]);return{$$typeof:e,type:S,key:q,ref:re,props:Me,_owner:he.current}}function y(S,O){return{$$typeof:e,type:S.type,key:O,ref:S.ref,props:S.props,_owner:S._owner}}function je(S){return typeof S=="object"&&S!==null&&S.$$typeof===e}function Ae(S){var O={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(ke){return O[ke]})}var ee=/\/+/g;function G(S,O){return typeof S=="object"&&S!==null&&S.key!=null?Ae(""+S.key):O.toString(36)}function ue(S,O,ke,pe,Me){var q=typeof S;(q==="undefined"||q==="boolean")&&(S=null);var re=!1;if(S===null)re=!0;else switch(q){case"string":case"number":re=!0;break;case"object":switch(S.$$typeof){case e:case s:re=!0}}if(re)return re=S,Me=Me(re),S=pe===""?"."+G(re,0):pe,de(Me)?(ke="",S!=null&&(ke=S.replace(ee,"$&/")+"/"),ue(Me,O,ke,"",function(P){return P})):Me!=null&&(je(Me)&&(Me=y(Me,ke+(!Me.key||re&&re.key===Me.key?"":(""+Me.key).replace(ee,"$&/")+"/")+S)),O.push(Me)),1;if(re=0,pe=pe===""?".":pe+":",de(S))for(var ye=0;ye<S.length;ye++){q=S[ye];var Pe=pe+G(q,ye);re+=ue(q,O,ke,Pe,Me)}else if(Pe=z(S),typeof Pe=="function")for(S=Pe.call(S),ye=0;!(q=S.next()).done;)q=q.value,Pe=pe+G(q,ye++),re+=ue(q,O,ke,Pe,Me);else if(q==="object")throw O=String(S),Error("Objects are not valid as a React child (found: "+(O==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":O)+"). If you meant to render a collection of children, use an array instead.");return re}function Te(S,O,ke){if(S==null)return S;var pe=[],Me=0;return ue(S,pe,"","",function(q){return O.call(ke,q,Me++)}),pe}function Ee(S){if(S._status===-1){var O=S._result;O=O(),O.then(function(ke){(S._status===0||S._status===-1)&&(S._status=1,S._result=ke)},function(ke){(S._status===0||S._status===-1)&&(S._status=2,S._result=ke)}),S._status===-1&&(S._status=0,S._result=O)}if(S._status===1)return S._result.default;throw S._result}var we={current:null},A={transition:null},H={ReactCurrentDispatcher:we,ReactCurrentBatchConfig:A,ReactCurrentOwner:he};function Y(){throw Error("act(...) is not supported in production builds of React.")}return Ye.Children={map:Te,forEach:function(S,O,ke){Te(S,function(){O.apply(this,arguments)},ke)},count:function(S){var O=0;return Te(S,function(){O++}),O},toArray:function(S){return Te(S,function(O){return O})||[]},only:function(S){if(!je(S))throw Error("React.Children.only expected to receive a single React element child.");return S}},Ye.Component=B,Ye.Fragment=i,Ye.Profiler=d,Ye.PureComponent=E,Ye.StrictMode=l,Ye.Suspense=x,Ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=H,Ye.act=Y,Ye.cloneElement=function(S,O,ke){if(S==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+S+".");var pe=oe({},S.props),Me=S.key,q=S.ref,re=S._owner;if(O!=null){if(O.ref!==void 0&&(q=O.ref,re=he.current),O.key!==void 0&&(Me=""+O.key),S.type&&S.type.defaultProps)var ye=S.type.defaultProps;for(Pe in O)K.call(O,Pe)&&!ie.hasOwnProperty(Pe)&&(pe[Pe]=O[Pe]===void 0&&ye!==void 0?ye[Pe]:O[Pe])}var Pe=arguments.length-2;if(Pe===1)pe.children=ke;else if(1<Pe){ye=Array(Pe);for(var P=0;P<Pe;P++)ye[P]=arguments[P+2];pe.children=ye}return{$$typeof:e,type:S.type,key:Me,ref:q,props:pe,_owner:re}},Ye.createContext=function(S){return S={$$typeof:h,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},S.Provider={$$typeof:p,_context:S},S.Consumer=S},Ye.createElement=ve,Ye.createFactory=function(S){var O=ve.bind(null,S);return O.type=S,O},Ye.createRef=function(){return{current:null}},Ye.forwardRef=function(S){return{$$typeof:g,render:S}},Ye.isValidElement=je,Ye.lazy=function(S){return{$$typeof:C,_payload:{_status:-1,_result:S},_init:Ee}},Ye.memo=function(S,O){return{$$typeof:F,type:S,compare:O===void 0?null:O}},Ye.startTransition=function(S){var O=A.transition;A.transition={};try{S()}finally{A.transition=O}},Ye.unstable_act=Y,Ye.useCallback=function(S,O){return we.current.useCallback(S,O)},Ye.useContext=function(S){return we.current.useContext(S)},Ye.useDebugValue=function(){},Ye.useDeferredValue=function(S){return we.current.useDeferredValue(S)},Ye.useEffect=function(S,O){return we.current.useEffect(S,O)},Ye.useId=function(){return we.current.useId()},Ye.useImperativeHandle=function(S,O,ke){return we.current.useImperativeHandle(S,O,ke)},Ye.useInsertionEffect=function(S,O){return we.current.useInsertionEffect(S,O)},Ye.useLayoutEffect=function(S,O){return we.current.useLayoutEffect(S,O)},Ye.useMemo=function(S,O){return we.current.useMemo(S,O)},Ye.useReducer=function(S,O,ke){return we.current.useReducer(S,O,ke)},Ye.useRef=function(S){return we.current.useRef(S)},Ye.useState=function(S){return we.current.useState(S)},Ye.useSyncExternalStore=function(S,O,ke){return we.current.useSyncExternalStore(S,O,ke)},Ye.useTransition=function(){return we.current.useTransition()},Ye.version="18.3.1",Ye}var Qf;function bd(){return Qf||(Qf=1,Su.exports=$x()),Su.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xf;function Rx(){if(Xf)return Ui;Xf=1;var e=bd(),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function h(g,x,F){var C,D={},z=null,X=null;F!==void 0&&(z=""+F),x.key!==void 0&&(z=""+x.key),x.ref!==void 0&&(X=x.ref);for(C in x)l.call(x,C)&&!p.hasOwnProperty(C)&&(D[C]=x[C]);if(g&&g.defaultProps)for(C in x=g.defaultProps,x)D[C]===void 0&&(D[C]=x[C]);return{$$typeof:s,type:g,key:z,ref:X,props:D,_owner:d.current}}return Ui.Fragment=i,Ui.jsx=h,Ui.jsxs=h,Ui}var Jf;function Ix(){return Jf||(Jf=1,wu.exports=Rx()),wu.exports}var r=Ix(),w=bd();const Qt=Cx(w);var fl={},ju={exports:{}},En={},ku={exports:{}},Nu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zf;function Ax(){return Zf||(Zf=1,(function(e){function s(A,H){var Y=A.length;A.push(H);e:for(;0<Y;){var S=Y-1>>>1,O=A[S];if(0<d(O,H))A[S]=H,A[Y]=O,Y=S;else break e}}function i(A){return A.length===0?null:A[0]}function l(A){if(A.length===0)return null;var H=A[0],Y=A.pop();if(Y!==H){A[0]=Y;e:for(var S=0,O=A.length,ke=O>>>1;S<ke;){var pe=2*(S+1)-1,Me=A[pe],q=pe+1,re=A[q];if(0>d(Me,Y))q<O&&0>d(re,Me)?(A[S]=re,A[q]=Y,S=q):(A[S]=Me,A[pe]=Y,S=pe);else if(q<O&&0>d(re,Y))A[S]=re,A[q]=Y,S=q;else break e}}return H}function d(A,H){var Y=A.sortIndex-H.sortIndex;return Y!==0?Y:A.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;e.unstable_now=function(){return p.now()}}else{var h=Date,g=h.now();e.unstable_now=function(){return h.now()-g}}var x=[],F=[],C=1,D=null,z=3,X=!1,oe=!1,se=!1,B=typeof setTimeout=="function"?setTimeout:null,W=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(A){for(var H=i(F);H!==null;){if(H.callback===null)l(F);else if(H.startTime<=A)l(F),H.sortIndex=H.expirationTime,s(x,H);else break;H=i(F)}}function de(A){if(se=!1,R(A),!oe)if(i(x)!==null)oe=!0,Ee(K);else{var H=i(F);H!==null&&we(de,H.startTime-A)}}function K(A,H){oe=!1,se&&(se=!1,W(ve),ve=-1),X=!0;var Y=z;try{for(R(H),D=i(x);D!==null&&(!(D.expirationTime>H)||A&&!Ae());){var S=D.callback;if(typeof S=="function"){D.callback=null,z=D.priorityLevel;var O=S(D.expirationTime<=H);H=e.unstable_now(),typeof O=="function"?D.callback=O:D===i(x)&&l(x),R(H)}else l(x);D=i(x)}if(D!==null)var ke=!0;else{var pe=i(F);pe!==null&&we(de,pe.startTime-H),ke=!1}return ke}finally{D=null,z=Y,X=!1}}var he=!1,ie=null,ve=-1,y=5,je=-1;function Ae(){return!(e.unstable_now()-je<y)}function ee(){if(ie!==null){var A=e.unstable_now();je=A;var H=!0;try{H=ie(!0,A)}finally{H?G():(he=!1,ie=null)}}else he=!1}var G;if(typeof E=="function")G=function(){E(ee)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,Te=ue.port2;ue.port1.onmessage=ee,G=function(){Te.postMessage(null)}}else G=function(){B(ee,0)};function Ee(A){ie=A,he||(he=!0,G())}function we(A,H){ve=B(function(){A(e.unstable_now())},H)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_continueExecution=function(){oe||X||(oe=!0,Ee(K))},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):y=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return z},e.unstable_getFirstCallbackNode=function(){return i(x)},e.unstable_next=function(A){switch(z){case 1:case 2:case 3:var H=3;break;default:H=z}var Y=z;z=H;try{return A()}finally{z=Y}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(A,H){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var Y=z;z=A;try{return H()}finally{z=Y}},e.unstable_scheduleCallback=function(A,H,Y){var S=e.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?S+Y:S):Y=S,A){case 1:var O=-1;break;case 2:O=250;break;case 5:O=1073741823;break;case 4:O=1e4;break;default:O=5e3}return O=Y+O,A={id:C++,callback:H,priorityLevel:A,startTime:Y,expirationTime:O,sortIndex:-1},Y>S?(A.sortIndex=Y,s(F,A),i(x)===null&&A===i(F)&&(se?(W(ve),ve=-1):se=!0,we(de,Y-S))):(A.sortIndex=O,s(x,A),oe||X||(oe=!0,Ee(K))),A},e.unstable_shouldYield=Ae,e.unstable_wrapCallback=function(A){var H=z;return function(){var Y=z;z=H;try{return A.apply(this,arguments)}finally{z=Y}}}})(Nu)),Nu}var eh;function Tx(){return eh||(eh=1,ku.exports=Ax()),ku.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var th;function Px(){if(th)return En;th=1;var e=bd(),s=Tx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function p(t,n){h(t,n),h(t+"Capture",n)}function h(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var g=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,F=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,C={},D={};function z(t){return x.call(D,t)?!0:x.call(C,t)?!1:F.test(t)?D[t]=!0:(C[t]=!0,!1)}function X(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function oe(t,n,o,a){if(n===null||typeof n>"u"||X(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function se(t,n,o,a,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var B={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){B[t]=new se(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];B[n]=new se(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){B[t]=new se(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){B[t]=new se(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){B[t]=new se(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){B[t]=new se(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){B[t]=new se(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){B[t]=new se(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){B[t]=new se(t,5,!1,t.toLowerCase(),null,!1,!1)});var W=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(W,E);B[n]=new se(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(W,E);B[n]=new se(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(W,E);B[n]=new se(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){B[t]=new se(t,1,!1,t.toLowerCase(),null,!1,!1)}),B.xlinkHref=new se("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){B[t]=new se(t,1,!1,t.toLowerCase(),null,!0,!0)});function R(t,n,o,a){var c=B.hasOwnProperty(n)?B[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(oe(n,o,c,a)&&(o=null),a||c===null?z(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var de=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,K=Symbol.for("react.element"),he=Symbol.for("react.portal"),ie=Symbol.for("react.fragment"),ve=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),je=Symbol.for("react.provider"),Ae=Symbol.for("react.context"),ee=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),ue=Symbol.for("react.suspense_list"),Te=Symbol.for("react.memo"),Ee=Symbol.for("react.lazy"),we=Symbol.for("react.offscreen"),A=Symbol.iterator;function H(t){return t===null||typeof t!="object"?null:(t=A&&t[A]||t["@@iterator"],typeof t=="function"?t:null)}var Y=Object.assign,S;function O(t){if(S===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);S=n&&n[1]||""}return`
`+S+t}var ke=!1;function pe(t,n){if(!t||ke)return"";ke=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(T){var a=T}Reflect.construct(t,[],n)}else{try{n.call()}catch(T){a=T}t.call(n.prototype)}else{try{throw Error()}catch(T){a=T}t()}}catch(T){if(T&&a&&typeof T.stack=="string"){for(var c=T.stack.split(`
`),u=a.stack.split(`
`),f=c.length-1,b=u.length-1;1<=f&&0<=b&&c[f]!==u[b];)b--;for(;1<=f&&0<=b;f--,b--)if(c[f]!==u[b]){if(f!==1||b!==1)do if(f--,b--,0>b||c[f]!==u[b]){var j=`
`+c[f].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=f&&0<=b);break}}}finally{ke=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?O(t):""}function Me(t){switch(t.tag){case 5:return O(t.type);case 16:return O("Lazy");case 13:return O("Suspense");case 19:return O("SuspenseList");case 0:case 2:case 15:return t=pe(t.type,!1),t;case 11:return t=pe(t.type.render,!1),t;case 1:return t=pe(t.type,!0),t;default:return""}}function q(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ie:return"Fragment";case he:return"Portal";case y:return"Profiler";case ve:return"StrictMode";case G:return"Suspense";case ue:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ae:return(t.displayName||"Context")+".Consumer";case je:return(t._context.displayName||"Context")+".Provider";case ee:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Te:return n=t.displayName||null,n!==null?n:q(t.type)||"Memo";case Ee:n=t._payload,t=t._init;try{return q(t(n))}catch{}}return null}function re(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return q(n);case 8:return n===ve?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ye(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pe(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function P(t){var n=Pe(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,u=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){a=""+f,u.call(this,f)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(f){a=""+f},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function rt(t){t._valueTracker||(t._valueTracker=P(t))}function st(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=Pe(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function bt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ht(t,n){var o=n.checked;return Y({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function We(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=ye(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Ve(t,n){n=n.checked,n!=null&&R(t,"checked",n,!1)}function yn(t,n){Ve(t,n);var o=ye(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?Xt(t,n.type,o):n.hasOwnProperty("defaultValue")&&Xt(t,n.type,ye(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function Hn(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function Xt(t,n,o){(n!=="number"||bt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Lt=Array.isArray;function Ut(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+ye(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function nt(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return Y({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function bn(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(Lt(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:ye(o)}}function Qe(t,n){var o=ye(n.value),a=ye(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function rn(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function At(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function vn(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?At(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Jt,Wt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(Jt=Jt||document.createElement("div"),Jt.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Jt.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function _t(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var Ot={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},sr=["Webkit","ms","Moz","O"];Object.keys(Ot).forEach(function(t){sr.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),Ot[n]=Ot[t]})});function or(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||Ot.hasOwnProperty(t)&&Ot[t]?(""+n).trim():n+"px"}function sn(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=or(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var Cn=Y({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ir(t,n){if(n){if(Cn[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Vr(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ot=null;function Vt(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Q=null,Xe=null,ht=null;function ar(t){if(t=Ci(t)){if(typeof Q!="function")throw Error(i(280));var n=t.stateNode;n&&(n=Ca(n),Q(t.stateNode,t.type,n))}}function Un(t){Xe?ht?ht.push(t):ht=[t]:Xe=t}function Gr(){if(Xe){var t=Xe,n=ht;if(ht=Xe=null,ar(t),n)for(t=0;t<n.length;t++)ar(n[t])}}function lr(t,n){return t(n)}function Bs(){}var qr=!1;function $n(t,n,o){if(qr)return t(n,o);qr=!0;try{return lr(t,n,o)}finally{qr=!1,(Xe!==null||ht!==null)&&(Bs(),Gr())}}function Be(t,n){var o=t.stateNode;if(o===null)return null;var a=Ca(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var cr=!1;if(g)try{var Rn={};Object.defineProperty(Rn,"passive",{get:function(){cr=!0}}),window.addEventListener("test",Rn,Rn),window.removeEventListener("test",Rn,Rn)}catch{cr=!1}function Kr(t,n,o,a,c,u,f,b,j){var T=Array.prototype.slice.call(arguments,3);try{n.apply(o,T)}catch(Z){this.onError(Z)}}var ur=!1,$t=null,In=!1,on=null,St={onError:function(t){ur=!0,$t=t}};function dr(t,n,o,a,c,u,f,b,j){ur=!1,$t=null,Kr.apply(St,arguments)}function ne(t,n,o,a,c,u,f,b,j){if(dr.apply(this,arguments),ur){if(ur){var T=$t;ur=!1,$t=null}else throw Error(i(198));In||(In=!0,on=T)}}function Wn(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function An(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function Hs(t){if(Wn(t)!==t)throw Error(i(188))}function Cr(t){var n=t.alternate;if(!n){if(n=Wn(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===o)return Hs(c),t;if(u===a)return Hs(c),n;u=u.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=u;else{for(var f=!1,b=c.child;b;){if(b===o){f=!0,o=c,a=u;break}if(b===a){f=!0,a=c,o=u;break}b=b.sibling}if(!f){for(b=u.child;b;){if(b===o){f=!0,o=u,a=c;break}if(b===a){f=!0,a=u,o=c;break}b=b.sibling}if(!f)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function Tt(t){return t=Cr(t),t!==null?an(t):null}function an(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=an(t);if(n!==null)return n;t=t.sibling}return null}var $r=s.unstable_scheduleCallback,Rr=s.unstable_cancelCallback,Tn=s.unstable_shouldYield,Us=s.unstable_requestPaint,mt=s.unstable_now,pr=s.unstable_getCurrentPriorityLevel,Ir=s.unstable_ImmediatePriority,Pn=s.unstable_UserBlockingPriority,fr=s.unstable_NormalPriority,gs=s.unstable_LowPriority,Ar=s.unstable_IdlePriority,fn=null,Gt=null;function vo(t){if(Gt&&typeof Gt.onCommitFiberRoot=="function")try{Gt.onCommitFiberRoot(fn,t,void 0,(t.current.flags&128)===128)}catch{}}var Ke=Math.clz32?Math.clz32:xs,Ws=Math.log,Zt=Math.LN2;function xs(t){return t>>>=0,t===0?32:31-(Ws(t)/Zt|0)|0}var Ie=64,wn=4194304;function hr(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Mn(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,f=o&268435455;if(f!==0){var b=f&~c;b!==0?a=hr(b):(u&=f,u!==0&&(a=hr(u)))}else f=o&~c,f!==0?a=hr(f):u!==0&&(a=hr(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-Ke(n),c=1<<o,a|=t[o],n&=~c;return a}function Tr(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vn(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var f=31-Ke(u),b=1<<f,j=c[f];j===-1?((b&o)===0||(b&a)!==0)&&(c[f]=Tr(b,n)):j<=n&&(t.expiredLanes|=b),u&=~b}}function Yr(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Pr(){var t=Ie;return Ie<<=1,(Ie&4194240)===0&&(Ie=64),t}function Qr(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function Gn(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-Ke(n),t[n]=o}function Mr(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-Ke(o),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~u}}function Xr(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-Ke(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var He=0;function Vs(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var en,qn,ct,Jr,_,U=!1,fe=[],$e=null,Ue=null,Ge=null,xe=new Map,Je=new Map,et=[],Ze="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function dt(t,n){switch(t){case"focusin":case"focusout":$e=null;break;case"dragenter":case"dragleave":Ue=null;break;case"mouseover":case"mouseout":Ge=null;break;case"pointerover":case"pointerout":xe.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Je.delete(n.pointerId)}}function vt(t,n,o,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Ci(n),n!==null&&qn(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function Rt(t,n,o,a,c){switch(n){case"focusin":return $e=vt($e,t,n,o,a,c),!0;case"dragenter":return Ue=vt(Ue,t,n,o,a,c),!0;case"mouseover":return Ge=vt(Ge,t,n,o,a,c),!0;case"pointerover":var u=c.pointerId;return xe.set(u,vt(xe.get(u)||null,t,n,o,a,c)),!0;case"gotpointercapture":return u=c.pointerId,Je.set(u,vt(Je.get(u)||null,t,n,o,a,c)),!0}return!1}function zn(t){var n=Js(t.target);if(n!==null){var o=Wn(n);if(o!==null){if(n=o.tag,n===13){if(n=An(o),n!==null){t.blockedOn=n,_(t.priority,function(){ct(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Zr(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=jo(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);ot=a,o.target.dispatchEvent(a),ot=null}else return n=Ci(o),n!==null&&qn(n),t.blockedOn=o,!1;n.shift()}return!0}function Gs(t,n,o){Zr(t)&&o.delete(n)}function wo(){U=!1,$e!==null&&Zr($e)&&($e=null),Ue!==null&&Zr(Ue)&&(Ue=null),Ge!==null&&Zr(Ge)&&(Ge=null),xe.forEach(Gs),Je.forEach(Gs)}function Kn(t,n){t.blockedOn===n&&(t.blockedOn=null,U||(U=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,wo)))}function ut(t){function n(c){return Kn(c,t)}if(0<fe.length){Kn(fe[0],t);for(var o=1;o<fe.length;o++){var a=fe[o];a.blockedOn===t&&(a.blockedOn=null)}}for($e!==null&&Kn($e,t),Ue!==null&&Kn(Ue,t),Ge!==null&&Kn(Ge,t),xe.forEach(n),Je.forEach(n),o=0;o<et.length;o++)a=et[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<et.length&&(o=et[0],o.blockedOn===null);)zn(o),o.blockedOn===null&&et.shift()}var Et=de.ReactCurrentBatchConfig,zr=!0;function So(t,n,o,a){var c=He,u=Et.transition;Et.transition=null;try{He=1,ys(t,n,o,a)}finally{He=c,Et.transition=u}}function qs(t,n,o,a){var c=He,u=Et.transition;Et.transition=null;try{He=4,ys(t,n,o,a)}finally{He=c,Et.transition=u}}function ys(t,n,o,a){if(zr){var c=jo(t,n,o,a);if(c===null)dc(t,n,a,es,o),dt(t,a);else if(Rt(c,t,n,o,a))a.stopPropagation();else if(dt(t,a),n&4&&-1<Ze.indexOf(t)){for(;c!==null;){var u=Ci(c);if(u!==null&&en(u),u=jo(t,n,o,a),u===null&&dc(t,n,a,es,o),u===c)break;c=u}c!==null&&a.stopPropagation()}else dc(t,n,a,null,o)}}var es=null;function jo(t,n,o,a){if(es=null,t=Vt(a),t=Js(t),t!==null)if(n=Wn(t),n===null)t=null;else if(o=n.tag,o===13){if(t=An(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return es=t,null}function ya(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(pr()){case Ir:return 1;case Pn:return 4;case fr:case gs:return 16;case Ar:return 536870912;default:return 16}default:return 16}}var mr=null,xi=null,ko=null;function ba(){if(ko)return ko;var t,n=xi,o=n.length,a,c="value"in mr?mr.value:mr.textContent,u=c.length;for(t=0;t<o&&n[t]===c[t];t++);var f=o-t;for(a=1;a<=f&&n[o-a]===c[u-a];a++);return ko=c.slice(t,1<a?1-a:void 0)}function No(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ks(){return!0}function yi(){return!1}function ln(t){function n(o,a,c,u,f){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(o=t[b],this[b]=o?o(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Ks:yi,this.isPropagationStopped=yi,this}return Y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Ks)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Ks)},persist:function(){},isPersistent:Ks}),n}var ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_o=ln(ts),bs=Y({},ts,{view:0,detail:0}),va=ln(bs),Eo,Co,vs,Ys=Y({},bs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ec,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==vs&&(vs&&t.type==="mousemove"?(Eo=t.screenX-vs.screenX,Co=t.screenY-vs.screenY):Co=Eo=0,vs=t),Eo)},movementY:function(t){return"movementY"in t?t.movementY:Co}}),m=ln(Ys),M=Y({},Ys,{dataTransfer:0}),v=ln(M),L=Y({},bs,{relatedTarget:0}),V=ln(L),ce=Y({},ts,{animationName:0,elapsedTime:0,pseudoElement:0}),Fe=ln(ce),gr=Y({},ts,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),pt=ln(gr),Ln=Y({},ts,{data:0}),Qs=ln(Ln),$o={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Xs={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lr={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ro(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Lr[t])?!!n[t]:!1}function ec(){return Ro}var hg=Y({},bs,{key:function(t){if(t.key){var n=$o[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=No(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Xs[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ec,charCode:function(t){return t.type==="keypress"?No(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?No(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),mg=ln(hg),gg=Y({},Ys,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fd=ln(gg),xg=Y({},bs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ec}),yg=ln(xg),bg=Y({},ts,{propertyName:0,elapsedTime:0,pseudoElement:0}),vg=ln(bg),wg=Y({},Ys,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Sg=ln(wg),jg=[9,13,27,32],tc=g&&"CompositionEvent"in window,bi=null;g&&"documentMode"in document&&(bi=document.documentMode);var kg=g&&"TextEvent"in window&&!bi,Dd=g&&(!tc||bi&&8<bi&&11>=bi),Bd=" ",Hd=!1;function Ud(t,n){switch(t){case"keyup":return jg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Io=!1;function Ng(t,n){switch(t){case"compositionend":return Wd(n);case"keypress":return n.which!==32?null:(Hd=!0,Bd);case"textInput":return t=n.data,t===Bd&&Hd?null:t;default:return null}}function _g(t,n){if(Io)return t==="compositionend"||!tc&&Ud(t,n)?(t=ba(),ko=xi=mr=null,Io=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Dd&&n.locale!=="ko"?null:n.data;default:return null}}var Eg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Eg[t.type]:n==="textarea"}function Gd(t,n,o,a){Un(a),n=Na(n,"onChange"),0<n.length&&(o=new _o("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var vi=null,wi=null;function Cg(t){up(t,0)}function wa(t){var n=zo(t);if(st(n))return t}function $g(t,n){if(t==="change")return n}var qd=!1;if(g){var nc;if(g){var rc="oninput"in document;if(!rc){var Kd=document.createElement("div");Kd.setAttribute("oninput","return;"),rc=typeof Kd.oninput=="function"}nc=rc}else nc=!1;qd=nc&&(!document.documentMode||9<document.documentMode)}function Yd(){vi&&(vi.detachEvent("onpropertychange",Qd),wi=vi=null)}function Qd(t){if(t.propertyName==="value"&&wa(wi)){var n=[];Gd(n,wi,t,Vt(t)),$n(Cg,n)}}function Rg(t,n,o){t==="focusin"?(Yd(),vi=n,wi=o,vi.attachEvent("onpropertychange",Qd)):t==="focusout"&&Yd()}function Ig(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return wa(wi)}function Ag(t,n){if(t==="click")return wa(n)}function Tg(t,n){if(t==="input"||t==="change")return wa(n)}function Pg(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var xr=typeof Object.is=="function"?Object.is:Pg;function Si(t,n){if(xr(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!x.call(n,c)||!xr(t[c],n[c]))return!1}return!0}function Xd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Jd(t,n){var o=Xd(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Xd(o)}}function Zd(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Zd(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ep(){for(var t=window,n=bt();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=bt(t.document)}return n}function sc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Mg(t){var n=ep(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&Zd(o.ownerDocument.documentElement,o)){if(a!==null&&sc(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=Jd(o,u);var f=Jd(o,a);c&&f&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==f.node||t.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var zg=g&&"documentMode"in document&&11>=document.documentMode,Ao=null,oc=null,ji=null,ic=!1;function tp(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;ic||Ao==null||Ao!==bt(a)||(a=Ao,"selectionStart"in a&&sc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ji&&Si(ji,a)||(ji=a,a=Na(oc,"onSelect"),0<a.length&&(n=new _o("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=Ao)))}function Sa(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var To={animationend:Sa("Animation","AnimationEnd"),animationiteration:Sa("Animation","AnimationIteration"),animationstart:Sa("Animation","AnimationStart"),transitionend:Sa("Transition","TransitionEnd")},ac={},np={};g&&(np=document.createElement("div").style,"AnimationEvent"in window||(delete To.animationend.animation,delete To.animationiteration.animation,delete To.animationstart.animation),"TransitionEvent"in window||delete To.transitionend.transition);function ja(t){if(ac[t])return ac[t];if(!To[t])return t;var n=To[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in np)return ac[t]=n[o];return t}var rp=ja("animationend"),sp=ja("animationiteration"),op=ja("animationstart"),ip=ja("transitionend"),ap=new Map,lp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ws(t,n){ap.set(t,n),p(n,[t])}for(var lc=0;lc<lp.length;lc++){var cc=lp[lc],Lg=cc.toLowerCase(),Og=cc[0].toUpperCase()+cc.slice(1);ws(Lg,"on"+Og)}ws(rp,"onAnimationEnd"),ws(sp,"onAnimationIteration"),ws(op,"onAnimationStart"),ws("dblclick","onDoubleClick"),ws("focusin","onFocus"),ws("focusout","onBlur"),ws(ip,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ki="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fg=new Set("cancel close invalid load scroll toggle".split(" ").concat(ki));function cp(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,ne(a,n,void 0,t),t.currentTarget=null}function up(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var f=a.length-1;0<=f;f--){var b=a[f],j=b.instance,T=b.currentTarget;if(b=b.listener,j!==u&&c.isPropagationStopped())break e;cp(c,b,T),u=j}else for(f=0;f<a.length;f++){if(b=a[f],j=b.instance,T=b.currentTarget,b=b.listener,j!==u&&c.isPropagationStopped())break e;cp(c,b,T),u=j}}}if(In)throw t=on,In=!1,on=null,t}function gt(t,n){var o=n[xc];o===void 0&&(o=n[xc]=new Set);var a=t+"__bubble";o.has(a)||(dp(n,t,2,!1),o.add(a))}function uc(t,n,o){var a=0;n&&(a|=4),dp(o,t,a,n)}var ka="_reactListening"+Math.random().toString(36).slice(2);function Ni(t){if(!t[ka]){t[ka]=!0,l.forEach(function(o){o!=="selectionchange"&&(Fg.has(o)||uc(o,!1,t),uc(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ka]||(n[ka]=!0,uc("selectionchange",!1,n))}}function dp(t,n,o,a){switch(ya(n)){case 1:var c=So;break;case 4:c=qs;break;default:c=ys}o=c.bind(null,n,o,t),c=void 0,!cr||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function dc(t,n,o,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var b=a.stateNode.containerInfo;if(b===c||b.nodeType===8&&b.parentNode===c)break;if(f===4)for(f=a.return;f!==null;){var j=f.tag;if((j===3||j===4)&&(j=f.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;f=f.return}for(;b!==null;){if(f=Js(b),f===null)return;if(j=f.tag,j===5||j===6){a=u=f;continue e}b=b.parentNode}}a=a.return}$n(function(){var T=u,Z=Vt(o),te=[];e:{var J=ap.get(t);if(J!==void 0){var be=_o,Ne=t;switch(t){case"keypress":if(No(o)===0)break e;case"keydown":case"keyup":be=mg;break;case"focusin":Ne="focus",be=V;break;case"focusout":Ne="blur",be=V;break;case"beforeblur":case"afterblur":be=V;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":be=m;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":be=v;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":be=yg;break;case rp:case sp:case op:be=Fe;break;case ip:be=vg;break;case"scroll":be=va;break;case"wheel":be=Sg;break;case"copy":case"cut":case"paste":be=pt;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":be=Fd}var _e=(n&4)!==0,It=!_e&&t==="scroll",$=_e?J!==null?J+"Capture":null:J;_e=[];for(var k=T,I;k!==null;){I=k;var le=I.stateNode;if(I.tag===5&&le!==null&&(I=le,$!==null&&(le=Be(k,$),le!=null&&_e.push(_i(k,le,I)))),It)break;k=k.return}0<_e.length&&(J=new be(J,Ne,null,o,Z),te.push({event:J,listeners:_e}))}}if((n&7)===0){e:{if(J=t==="mouseover"||t==="pointerover",be=t==="mouseout"||t==="pointerout",J&&o!==ot&&(Ne=o.relatedTarget||o.fromElement)&&(Js(Ne)||Ne[ns]))break e;if((be||J)&&(J=Z.window===Z?Z:(J=Z.ownerDocument)?J.defaultView||J.parentWindow:window,be?(Ne=o.relatedTarget||o.toElement,be=T,Ne=Ne?Js(Ne):null,Ne!==null&&(It=Wn(Ne),Ne!==It||Ne.tag!==5&&Ne.tag!==6)&&(Ne=null)):(be=null,Ne=T),be!==Ne)){if(_e=m,le="onMouseLeave",$="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(_e=Fd,le="onPointerLeave",$="onPointerEnter",k="pointer"),It=be==null?J:zo(be),I=Ne==null?J:zo(Ne),J=new _e(le,k+"leave",be,o,Z),J.target=It,J.relatedTarget=I,le=null,Js(Z)===T&&(_e=new _e($,k+"enter",Ne,o,Z),_e.target=I,_e.relatedTarget=It,le=_e),It=le,be&&Ne)t:{for(_e=be,$=Ne,k=0,I=_e;I;I=Po(I))k++;for(I=0,le=$;le;le=Po(le))I++;for(;0<k-I;)_e=Po(_e),k--;for(;0<I-k;)$=Po($),I--;for(;k--;){if(_e===$||$!==null&&_e===$.alternate)break t;_e=Po(_e),$=Po($)}_e=null}else _e=null;be!==null&&pp(te,J,be,_e,!1),Ne!==null&&It!==null&&pp(te,It,Ne,_e,!0)}}e:{if(J=T?zo(T):window,be=J.nodeName&&J.nodeName.toLowerCase(),be==="select"||be==="input"&&J.type==="file")var Ce=$g;else if(Vd(J))if(qd)Ce=Tg;else{Ce=Ig;var Le=Rg}else(be=J.nodeName)&&be.toLowerCase()==="input"&&(J.type==="checkbox"||J.type==="radio")&&(Ce=Ag);if(Ce&&(Ce=Ce(t,T))){Gd(te,Ce,o,Z);break e}Le&&Le(t,J,T),t==="focusout"&&(Le=J._wrapperState)&&Le.controlled&&J.type==="number"&&Xt(J,"number",J.value)}switch(Le=T?zo(T):window,t){case"focusin":(Vd(Le)||Le.contentEditable==="true")&&(Ao=Le,oc=T,ji=null);break;case"focusout":ji=oc=Ao=null;break;case"mousedown":ic=!0;break;case"contextmenu":case"mouseup":case"dragend":ic=!1,tp(te,o,Z);break;case"selectionchange":if(zg)break;case"keydown":case"keyup":tp(te,o,Z)}var Oe;if(tc)e:{switch(t){case"compositionstart":var De="onCompositionStart";break e;case"compositionend":De="onCompositionEnd";break e;case"compositionupdate":De="onCompositionUpdate";break e}De=void 0}else Io?Ud(t,o)&&(De="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(De="onCompositionStart");De&&(Dd&&o.locale!=="ko"&&(Io||De!=="onCompositionStart"?De==="onCompositionEnd"&&Io&&(Oe=ba()):(mr=Z,xi="value"in mr?mr.value:mr.textContent,Io=!0)),Le=Na(T,De),0<Le.length&&(De=new Qs(De,t,null,o,Z),te.push({event:De,listeners:Le}),Oe?De.data=Oe:(Oe=Wd(o),Oe!==null&&(De.data=Oe)))),(Oe=kg?Ng(t,o):_g(t,o))&&(T=Na(T,"onBeforeInput"),0<T.length&&(Z=new Qs("onBeforeInput","beforeinput",null,o,Z),te.push({event:Z,listeners:T}),Z.data=Oe))}up(te,n)})}function _i(t,n,o){return{instance:t,listener:n,currentTarget:o}}function Na(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=Be(t,o),u!=null&&a.unshift(_i(t,u,c)),u=Be(t,n),u!=null&&a.push(_i(t,u,c))),t=t.return}return a}function Po(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function pp(t,n,o,a,c){for(var u=n._reactName,f=[];o!==null&&o!==a;){var b=o,j=b.alternate,T=b.stateNode;if(j!==null&&j===a)break;b.tag===5&&T!==null&&(b=T,c?(j=Be(o,u),j!=null&&f.unshift(_i(o,j,b))):c||(j=Be(o,u),j!=null&&f.push(_i(o,j,b)))),o=o.return}f.length!==0&&t.push({event:n,listeners:f})}var Dg=/\r\n?/g,Bg=/\u0000|\uFFFD/g;function fp(t){return(typeof t=="string"?t:""+t).replace(Dg,`
`).replace(Bg,"")}function _a(t,n,o){if(n=fp(n),fp(t)!==n&&o)throw Error(i(425))}function Ea(){}var pc=null,fc=null;function hc(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var mc=typeof setTimeout=="function"?setTimeout:void 0,Hg=typeof clearTimeout=="function"?clearTimeout:void 0,hp=typeof Promise=="function"?Promise:void 0,Ug=typeof queueMicrotask=="function"?queueMicrotask:typeof hp<"u"?function(t){return hp.resolve(null).then(t).catch(Wg)}:mc;function Wg(t){setTimeout(function(){throw t})}function gc(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),ut(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);ut(n)}function Ss(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function mp(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var Mo=Math.random().toString(36).slice(2),Or="__reactFiber$"+Mo,Ei="__reactProps$"+Mo,ns="__reactContainer$"+Mo,xc="__reactEvents$"+Mo,Vg="__reactListeners$"+Mo,Gg="__reactHandles$"+Mo;function Js(t){var n=t[Or];if(n)return n;for(var o=t.parentNode;o;){if(n=o[ns]||o[Or]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=mp(t);t!==null;){if(o=t[Or])return o;t=mp(t)}return n}t=o,o=t.parentNode}return null}function Ci(t){return t=t[Or]||t[ns],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function zo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function Ca(t){return t[Ei]||null}var yc=[],Lo=-1;function js(t){return{current:t}}function xt(t){0>Lo||(t.current=yc[Lo],yc[Lo]=null,Lo--)}function ft(t,n){Lo++,yc[Lo]=t.current,t.current=n}var ks={},cn=js(ks),Sn=js(!1),Zs=ks;function Oo(t,n){var o=t.type.contextTypes;if(!o)return ks;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in o)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function jn(t){return t=t.childContextTypes,t!=null}function $a(){xt(Sn),xt(cn)}function gp(t,n,o){if(cn.current!==ks)throw Error(i(168));ft(cn,n),ft(Sn,o)}function xp(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,re(t)||"Unknown",c));return Y({},o,a)}function Ra(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ks,Zs=cn.current,ft(cn,t),ft(Sn,Sn.current),!0}function yp(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=xp(t,n,Zs),a.__reactInternalMemoizedMergedChildContext=t,xt(Sn),xt(cn),ft(cn,t)):xt(Sn),ft(Sn,o)}var rs=null,Ia=!1,bc=!1;function bp(t){rs===null?rs=[t]:rs.push(t)}function qg(t){Ia=!0,bp(t)}function Ns(){if(!bc&&rs!==null){bc=!0;var t=0,n=He;try{var o=rs;for(He=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}rs=null,Ia=!1}catch(c){throw rs!==null&&(rs=rs.slice(t+1)),$r(Ir,Ns),c}finally{He=n,bc=!1}}return null}var Fo=[],Do=0,Aa=null,Ta=0,Yn=[],Qn=0,eo=null,ss=1,os="";function to(t,n){Fo[Do++]=Ta,Fo[Do++]=Aa,Aa=t,Ta=n}function vp(t,n,o){Yn[Qn++]=ss,Yn[Qn++]=os,Yn[Qn++]=eo,eo=t;var a=ss;t=os;var c=32-Ke(a)-1;a&=~(1<<c),o+=1;var u=32-Ke(n)+c;if(30<u){var f=c-c%5;u=(a&(1<<f)-1).toString(32),a>>=f,c-=f,ss=1<<32-Ke(n)+c|o<<c|a,os=u+t}else ss=1<<u|o<<c|a,os=t}function vc(t){t.return!==null&&(to(t,1),vp(t,1,0))}function wc(t){for(;t===Aa;)Aa=Fo[--Do],Fo[Do]=null,Ta=Fo[--Do],Fo[Do]=null;for(;t===eo;)eo=Yn[--Qn],Yn[Qn]=null,os=Yn[--Qn],Yn[Qn]=null,ss=Yn[--Qn],Yn[Qn]=null}var On=null,Fn=null,wt=!1,yr=null;function wp(t,n){var o=er(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function Sp(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,On=t,Fn=Ss(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,On=t,Fn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=eo!==null?{id:ss,overflow:os}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=er(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,On=t,Fn=null,!0):!1;default:return!1}}function Sc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function jc(t){if(wt){var n=Fn;if(n){var o=n;if(!Sp(t,n)){if(Sc(t))throw Error(i(418));n=Ss(o.nextSibling);var a=On;n&&Sp(t,n)?wp(a,o):(t.flags=t.flags&-4097|2,wt=!1,On=t)}}else{if(Sc(t))throw Error(i(418));t.flags=t.flags&-4097|2,wt=!1,On=t}}}function jp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;On=t}function Pa(t){if(t!==On)return!1;if(!wt)return jp(t),wt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!hc(t.type,t.memoizedProps)),n&&(n=Fn)){if(Sc(t))throw kp(),Error(i(418));for(;n;)wp(t,n),n=Ss(n.nextSibling)}if(jp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){Fn=Ss(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}Fn=null}}else Fn=On?Ss(t.stateNode.nextSibling):null;return!0}function kp(){for(var t=Fn;t;)t=Ss(t.nextSibling)}function Bo(){Fn=On=null,wt=!1}function kc(t){yr===null?yr=[t]:yr.push(t)}var Kg=de.ReactCurrentBatchConfig;function $i(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var b=c.refs;f===null?delete b[u]:b[u]=f},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function Ma(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function Np(t){var n=t._init;return n(t._payload)}function _p(t){function n($,k){if(t){var I=$.deletions;I===null?($.deletions=[k],$.flags|=16):I.push(k)}}function o($,k){if(!t)return null;for(;k!==null;)n($,k),k=k.sibling;return null}function a($,k){for($=new Map;k!==null;)k.key!==null?$.set(k.key,k):$.set(k.index,k),k=k.sibling;return $}function c($,k){return $=Ts($,k),$.index=0,$.sibling=null,$}function u($,k,I){return $.index=I,t?(I=$.alternate,I!==null?(I=I.index,I<k?($.flags|=2,k):I):($.flags|=2,k)):($.flags|=1048576,k)}function f($){return t&&$.alternate===null&&($.flags|=2),$}function b($,k,I,le){return k===null||k.tag!==6?(k=mu(I,$.mode,le),k.return=$,k):(k=c(k,I),k.return=$,k)}function j($,k,I,le){var Ce=I.type;return Ce===ie?Z($,k,I.props.children,le,I.key):k!==null&&(k.elementType===Ce||typeof Ce=="object"&&Ce!==null&&Ce.$$typeof===Ee&&Np(Ce)===k.type)?(le=c(k,I.props),le.ref=$i($,k,I),le.return=$,le):(le=ol(I.type,I.key,I.props,null,$.mode,le),le.ref=$i($,k,I),le.return=$,le)}function T($,k,I,le){return k===null||k.tag!==4||k.stateNode.containerInfo!==I.containerInfo||k.stateNode.implementation!==I.implementation?(k=gu(I,$.mode,le),k.return=$,k):(k=c(k,I.children||[]),k.return=$,k)}function Z($,k,I,le,Ce){return k===null||k.tag!==7?(k=co(I,$.mode,le,Ce),k.return=$,k):(k=c(k,I),k.return=$,k)}function te($,k,I){if(typeof k=="string"&&k!==""||typeof k=="number")return k=mu(""+k,$.mode,I),k.return=$,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case K:return I=ol(k.type,k.key,k.props,null,$.mode,I),I.ref=$i($,null,k),I.return=$,I;case he:return k=gu(k,$.mode,I),k.return=$,k;case Ee:var le=k._init;return te($,le(k._payload),I)}if(Lt(k)||H(k))return k=co(k,$.mode,I,null),k.return=$,k;Ma($,k)}return null}function J($,k,I,le){var Ce=k!==null?k.key:null;if(typeof I=="string"&&I!==""||typeof I=="number")return Ce!==null?null:b($,k,""+I,le);if(typeof I=="object"&&I!==null){switch(I.$$typeof){case K:return I.key===Ce?j($,k,I,le):null;case he:return I.key===Ce?T($,k,I,le):null;case Ee:return Ce=I._init,J($,k,Ce(I._payload),le)}if(Lt(I)||H(I))return Ce!==null?null:Z($,k,I,le,null);Ma($,I)}return null}function be($,k,I,le,Ce){if(typeof le=="string"&&le!==""||typeof le=="number")return $=$.get(I)||null,b(k,$,""+le,Ce);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case K:return $=$.get(le.key===null?I:le.key)||null,j(k,$,le,Ce);case he:return $=$.get(le.key===null?I:le.key)||null,T(k,$,le,Ce);case Ee:var Le=le._init;return be($,k,I,Le(le._payload),Ce)}if(Lt(le)||H(le))return $=$.get(I)||null,Z(k,$,le,Ce,null);Ma(k,le)}return null}function Ne($,k,I,le){for(var Ce=null,Le=null,Oe=k,De=k=0,Yt=null;Oe!==null&&De<I.length;De++){Oe.index>De?(Yt=Oe,Oe=null):Yt=Oe.sibling;var at=J($,Oe,I[De],le);if(at===null){Oe===null&&(Oe=Yt);break}t&&Oe&&at.alternate===null&&n($,Oe),k=u(at,k,De),Le===null?Ce=at:Le.sibling=at,Le=at,Oe=Yt}if(De===I.length)return o($,Oe),wt&&to($,De),Ce;if(Oe===null){for(;De<I.length;De++)Oe=te($,I[De],le),Oe!==null&&(k=u(Oe,k,De),Le===null?Ce=Oe:Le.sibling=Oe,Le=Oe);return wt&&to($,De),Ce}for(Oe=a($,Oe);De<I.length;De++)Yt=be(Oe,$,De,I[De],le),Yt!==null&&(t&&Yt.alternate!==null&&Oe.delete(Yt.key===null?De:Yt.key),k=u(Yt,k,De),Le===null?Ce=Yt:Le.sibling=Yt,Le=Yt);return t&&Oe.forEach(function(Ps){return n($,Ps)}),wt&&to($,De),Ce}function _e($,k,I,le){var Ce=H(I);if(typeof Ce!="function")throw Error(i(150));if(I=Ce.call(I),I==null)throw Error(i(151));for(var Le=Ce=null,Oe=k,De=k=0,Yt=null,at=I.next();Oe!==null&&!at.done;De++,at=I.next()){Oe.index>De?(Yt=Oe,Oe=null):Yt=Oe.sibling;var Ps=J($,Oe,at.value,le);if(Ps===null){Oe===null&&(Oe=Yt);break}t&&Oe&&Ps.alternate===null&&n($,Oe),k=u(Ps,k,De),Le===null?Ce=Ps:Le.sibling=Ps,Le=Ps,Oe=Yt}if(at.done)return o($,Oe),wt&&to($,De),Ce;if(Oe===null){for(;!at.done;De++,at=I.next())at=te($,at.value,le),at!==null&&(k=u(at,k,De),Le===null?Ce=at:Le.sibling=at,Le=at);return wt&&to($,De),Ce}for(Oe=a($,Oe);!at.done;De++,at=I.next())at=be(Oe,$,De,at.value,le),at!==null&&(t&&at.alternate!==null&&Oe.delete(at.key===null?De:at.key),k=u(at,k,De),Le===null?Ce=at:Le.sibling=at,Le=at);return t&&Oe.forEach(function(Ex){return n($,Ex)}),wt&&to($,De),Ce}function It($,k,I,le){if(typeof I=="object"&&I!==null&&I.type===ie&&I.key===null&&(I=I.props.children),typeof I=="object"&&I!==null){switch(I.$$typeof){case K:e:{for(var Ce=I.key,Le=k;Le!==null;){if(Le.key===Ce){if(Ce=I.type,Ce===ie){if(Le.tag===7){o($,Le.sibling),k=c(Le,I.props.children),k.return=$,$=k;break e}}else if(Le.elementType===Ce||typeof Ce=="object"&&Ce!==null&&Ce.$$typeof===Ee&&Np(Ce)===Le.type){o($,Le.sibling),k=c(Le,I.props),k.ref=$i($,Le,I),k.return=$,$=k;break e}o($,Le);break}else n($,Le);Le=Le.sibling}I.type===ie?(k=co(I.props.children,$.mode,le,I.key),k.return=$,$=k):(le=ol(I.type,I.key,I.props,null,$.mode,le),le.ref=$i($,k,I),le.return=$,$=le)}return f($);case he:e:{for(Le=I.key;k!==null;){if(k.key===Le)if(k.tag===4&&k.stateNode.containerInfo===I.containerInfo&&k.stateNode.implementation===I.implementation){o($,k.sibling),k=c(k,I.children||[]),k.return=$,$=k;break e}else{o($,k);break}else n($,k);k=k.sibling}k=gu(I,$.mode,le),k.return=$,$=k}return f($);case Ee:return Le=I._init,It($,k,Le(I._payload),le)}if(Lt(I))return Ne($,k,I,le);if(H(I))return _e($,k,I,le);Ma($,I)}return typeof I=="string"&&I!==""||typeof I=="number"?(I=""+I,k!==null&&k.tag===6?(o($,k.sibling),k=c(k,I),k.return=$,$=k):(o($,k),k=mu(I,$.mode,le),k.return=$,$=k),f($)):o($,k)}return It}var Ho=_p(!0),Ep=_p(!1),za=js(null),La=null,Uo=null,Nc=null;function _c(){Nc=Uo=La=null}function Ec(t){var n=za.current;xt(za),t._currentValue=n}function Cc(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function Wo(t,n){La=t,Nc=Uo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(kn=!0),t.firstContext=null)}function Xn(t){var n=t._currentValue;if(Nc!==t)if(t={context:t,memoizedValue:n,next:null},Uo===null){if(La===null)throw Error(i(308));Uo=t,La.dependencies={lanes:0,firstContext:t}}else Uo=Uo.next=t;return n}var no=null;function $c(t){no===null?no=[t]:no.push(t)}function Cp(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,$c(n)):(o.next=c.next,c.next=o),n.interleaved=o,is(t,a)}function is(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var _s=!1;function Rc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function $p(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function as(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function Es(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(it&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,is(t,o)}return c=a.interleaved,c===null?(n.next=n,$c(a)):(n.next=c.next,c.next=n),a.interleaved=n,is(t,o)}function Oa(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Xr(t,o)}}function Rp(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,u=null;if(o=o.firstBaseUpdate,o!==null){do{var f={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};u===null?c=u=f:u=u.next=f,o=o.next}while(o!==null);u===null?c=u=n:u=u.next=n}else c=u=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function Fa(t,n,o,a){var c=t.updateQueue;_s=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var j=b,T=j.next;j.next=null,f===null?u=T:f.next=T,f=j;var Z=t.alternate;Z!==null&&(Z=Z.updateQueue,b=Z.lastBaseUpdate,b!==f&&(b===null?Z.firstBaseUpdate=T:b.next=T,Z.lastBaseUpdate=j))}if(u!==null){var te=c.baseState;f=0,Z=T=j=null,b=u;do{var J=b.lane,be=b.eventTime;if((a&J)===J){Z!==null&&(Z=Z.next={eventTime:be,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var Ne=t,_e=b;switch(J=n,be=o,_e.tag){case 1:if(Ne=_e.payload,typeof Ne=="function"){te=Ne.call(be,te,J);break e}te=Ne;break e;case 3:Ne.flags=Ne.flags&-65537|128;case 0:if(Ne=_e.payload,J=typeof Ne=="function"?Ne.call(be,te,J):Ne,J==null)break e;te=Y({},te,J);break e;case 2:_s=!0}}b.callback!==null&&b.lane!==0&&(t.flags|=64,J=c.effects,J===null?c.effects=[b]:J.push(b))}else be={eventTime:be,lane:J,tag:b.tag,payload:b.payload,callback:b.callback,next:null},Z===null?(T=Z=be,j=te):Z=Z.next=be,f|=J;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;J=b,b=J.next,J.next=null,c.lastBaseUpdate=J,c.shared.pending=null}}while(!0);if(Z===null&&(j=te),c.baseState=j,c.firstBaseUpdate=T,c.lastBaseUpdate=Z,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);oo|=f,t.lanes=f,t.memoizedState=te}}function Ip(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var Ri={},Fr=js(Ri),Ii=js(Ri),Ai=js(Ri);function ro(t){if(t===Ri)throw Error(i(174));return t}function Ic(t,n){switch(ft(Ai,n),ft(Ii,t),ft(Fr,Ri),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:vn(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=vn(n,t)}xt(Fr),ft(Fr,n)}function Vo(){xt(Fr),xt(Ii),xt(Ai)}function Ap(t){ro(Ai.current);var n=ro(Fr.current),o=vn(n,t.type);n!==o&&(ft(Ii,t),ft(Fr,o))}function Ac(t){Ii.current===t&&(xt(Fr),xt(Ii))}var jt=js(0);function Da(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Tc=[];function Pc(){for(var t=0;t<Tc.length;t++)Tc[t]._workInProgressVersionPrimary=null;Tc.length=0}var Ba=de.ReactCurrentDispatcher,Mc=de.ReactCurrentBatchConfig,so=0,kt=null,Ft=null,qt=null,Ha=!1,Ti=!1,Pi=0,Yg=0;function un(){throw Error(i(321))}function zc(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!xr(t[o],n[o]))return!1;return!0}function Lc(t,n,o,a,c,u){if(so=u,kt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ba.current=t===null||t.memoizedState===null?Zg:ex,t=o(a,c),Ti){u=0;do{if(Ti=!1,Pi=0,25<=u)throw Error(i(301));u+=1,qt=Ft=null,n.updateQueue=null,Ba.current=tx,t=o(a,c)}while(Ti)}if(Ba.current=Va,n=Ft!==null&&Ft.next!==null,so=0,qt=Ft=kt=null,Ha=!1,n)throw Error(i(300));return t}function Oc(){var t=Pi!==0;return Pi=0,t}function Dr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qt===null?kt.memoizedState=qt=t:qt=qt.next=t,qt}function Jn(){if(Ft===null){var t=kt.alternate;t=t!==null?t.memoizedState:null}else t=Ft.next;var n=qt===null?kt.memoizedState:qt.next;if(n!==null)qt=n,Ft=t;else{if(t===null)throw Error(i(310));Ft=t,t={memoizedState:Ft.memoizedState,baseState:Ft.baseState,baseQueue:Ft.baseQueue,queue:Ft.queue,next:null},qt===null?kt.memoizedState=qt=t:qt=qt.next=t}return qt}function Mi(t,n){return typeof n=="function"?n(t):n}function Fc(t){var n=Jn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=Ft,c=a.baseQueue,u=o.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}a.baseQueue=c=u,o.pending=null}if(c!==null){u=c.next,a=a.baseState;var b=f=null,j=null,T=u;do{var Z=T.lane;if((so&Z)===Z)j!==null&&(j=j.next={lane:0,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),a=T.hasEagerState?T.eagerState:t(a,T.action);else{var te={lane:Z,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null};j===null?(b=j=te,f=a):j=j.next=te,kt.lanes|=Z,oo|=Z}T=T.next}while(T!==null&&T!==u);j===null?f=a:j.next=b,xr(a,n.memoizedState)||(kn=!0),n.memoizedState=a,n.baseState=f,n.baseQueue=j,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do u=c.lane,kt.lanes|=u,oo|=u,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function Dc(t){var n=Jn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,u=n.memoizedState;if(c!==null){o.pending=null;var f=c=c.next;do u=t(u,f.action),f=f.next;while(f!==c);xr(u,n.memoizedState)||(kn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),o.lastRenderedState=u}return[u,a]}function Tp(){}function Pp(t,n){var o=kt,a=Jn(),c=n(),u=!xr(a.memoizedState,c);if(u&&(a.memoizedState=c,kn=!0),a=a.queue,Bc(Lp.bind(null,o,a,t),[t]),a.getSnapshot!==n||u||qt!==null&&qt.memoizedState.tag&1){if(o.flags|=2048,zi(9,zp.bind(null,o,a,c,n),void 0,null),Kt===null)throw Error(i(349));(so&30)!==0||Mp(o,n,c)}return c}function Mp(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=kt.updateQueue,n===null?(n={lastEffect:null,stores:null},kt.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function zp(t,n,o,a){n.value=o,n.getSnapshot=a,Op(n)&&Fp(t)}function Lp(t,n,o){return o(function(){Op(n)&&Fp(t)})}function Op(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!xr(t,o)}catch{return!0}}function Fp(t){var n=is(t,1);n!==null&&Sr(n,t,1,-1)}function Dp(t){var n=Dr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Mi,lastRenderedState:t},n.queue=t,t=t.dispatch=Jg.bind(null,kt,t),[n.memoizedState,t]}function zi(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=kt.updateQueue,n===null?(n={lastEffect:null,stores:null},kt.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function Bp(){return Jn().memoizedState}function Ua(t,n,o,a){var c=Dr();kt.flags|=t,c.memoizedState=zi(1|n,o,void 0,a===void 0?null:a)}function Wa(t,n,o,a){var c=Jn();a=a===void 0?null:a;var u=void 0;if(Ft!==null){var f=Ft.memoizedState;if(u=f.destroy,a!==null&&zc(a,f.deps)){c.memoizedState=zi(n,o,u,a);return}}kt.flags|=t,c.memoizedState=zi(1|n,o,u,a)}function Hp(t,n){return Ua(8390656,8,t,n)}function Bc(t,n){return Wa(2048,8,t,n)}function Up(t,n){return Wa(4,2,t,n)}function Wp(t,n){return Wa(4,4,t,n)}function Vp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Gp(t,n,o){return o=o!=null?o.concat([t]):null,Wa(4,4,Vp.bind(null,n,t),o)}function Hc(){}function qp(t,n){var o=Jn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&zc(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function Kp(t,n){var o=Jn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&zc(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function Yp(t,n,o){return(so&21)===0?(t.baseState&&(t.baseState=!1,kn=!0),t.memoizedState=o):(xr(o,n)||(o=Pr(),kt.lanes|=o,oo|=o,t.baseState=!0),n)}function Qg(t,n){var o=He;He=o!==0&&4>o?o:4,t(!0);var a=Mc.transition;Mc.transition={};try{t(!1),n()}finally{He=o,Mc.transition=a}}function Qp(){return Jn().memoizedState}function Xg(t,n,o){var a=Is(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},Xp(t))Jp(n,o);else if(o=Cp(t,n,o,a),o!==null){var c=mn();Sr(o,t,a,c),Zp(o,n,a)}}function Jg(t,n,o){var a=Is(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(Xp(t))Jp(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,b=u(f,o);if(c.hasEagerState=!0,c.eagerState=b,xr(b,f)){var j=n.interleaved;j===null?(c.next=c,$c(n)):(c.next=j.next,j.next=c),n.interleaved=c;return}}catch{}finally{}o=Cp(t,n,c,a),o!==null&&(c=mn(),Sr(o,t,a,c),Zp(o,n,a))}}function Xp(t){var n=t.alternate;return t===kt||n!==null&&n===kt}function Jp(t,n){Ti=Ha=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function Zp(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Xr(t,o)}}var Va={readContext:Xn,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useInsertionEffect:un,useLayoutEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useMutableSource:un,useSyncExternalStore:un,useId:un,unstable_isNewReconciler:!1},Zg={readContext:Xn,useCallback:function(t,n){return Dr().memoizedState=[t,n===void 0?null:n],t},useContext:Xn,useEffect:Hp,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,Ua(4194308,4,Vp.bind(null,n,t),o)},useLayoutEffect:function(t,n){return Ua(4194308,4,t,n)},useInsertionEffect:function(t,n){return Ua(4,2,t,n)},useMemo:function(t,n){var o=Dr();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=Dr();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=Xg.bind(null,kt,t),[a.memoizedState,t]},useRef:function(t){var n=Dr();return t={current:t},n.memoizedState=t},useState:Dp,useDebugValue:Hc,useDeferredValue:function(t){return Dr().memoizedState=t},useTransition:function(){var t=Dp(!1),n=t[0];return t=Qg.bind(null,t[1]),Dr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=kt,c=Dr();if(wt){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),Kt===null)throw Error(i(349));(so&30)!==0||Mp(a,n,o)}c.memoizedState=o;var u={value:o,getSnapshot:n};return c.queue=u,Hp(Lp.bind(null,a,u,t),[t]),a.flags|=2048,zi(9,zp.bind(null,a,u,o,n),void 0,null),o},useId:function(){var t=Dr(),n=Kt.identifierPrefix;if(wt){var o=os,a=ss;o=(a&~(1<<32-Ke(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=Pi++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=Yg++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},ex={readContext:Xn,useCallback:qp,useContext:Xn,useEffect:Bc,useImperativeHandle:Gp,useInsertionEffect:Up,useLayoutEffect:Wp,useMemo:Kp,useReducer:Fc,useRef:Bp,useState:function(){return Fc(Mi)},useDebugValue:Hc,useDeferredValue:function(t){var n=Jn();return Yp(n,Ft.memoizedState,t)},useTransition:function(){var t=Fc(Mi)[0],n=Jn().memoizedState;return[t,n]},useMutableSource:Tp,useSyncExternalStore:Pp,useId:Qp,unstable_isNewReconciler:!1},tx={readContext:Xn,useCallback:qp,useContext:Xn,useEffect:Bc,useImperativeHandle:Gp,useInsertionEffect:Up,useLayoutEffect:Wp,useMemo:Kp,useReducer:Dc,useRef:Bp,useState:function(){return Dc(Mi)},useDebugValue:Hc,useDeferredValue:function(t){var n=Jn();return Ft===null?n.memoizedState=t:Yp(n,Ft.memoizedState,t)},useTransition:function(){var t=Dc(Mi)[0],n=Jn().memoizedState;return[t,n]},useMutableSource:Tp,useSyncExternalStore:Pp,useId:Qp,unstable_isNewReconciler:!1};function br(t,n){if(t&&t.defaultProps){n=Y({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function Uc(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:Y({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Ga={isMounted:function(t){return(t=t._reactInternals)?Wn(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=mn(),c=Is(t),u=as(a,c);u.payload=n,o!=null&&(u.callback=o),n=Es(t,u,c),n!==null&&(Sr(n,t,c,a),Oa(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=mn(),c=Is(t),u=as(a,c);u.tag=1,u.payload=n,o!=null&&(u.callback=o),n=Es(t,u,c),n!==null&&(Sr(n,t,c,a),Oa(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=mn(),a=Is(t),c=as(o,a);c.tag=2,n!=null&&(c.callback=n),n=Es(t,c,a),n!==null&&(Sr(n,t,a,o),Oa(n,t,a))}};function ef(t,n,o,a,c,u,f){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,f):n.prototype&&n.prototype.isPureReactComponent?!Si(o,a)||!Si(c,u):!0}function tf(t,n,o){var a=!1,c=ks,u=n.contextType;return typeof u=="object"&&u!==null?u=Xn(u):(c=jn(n)?Zs:cn.current,a=n.contextTypes,u=(a=a!=null)?Oo(t,c):ks),n=new n(o,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ga,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function nf(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&Ga.enqueueReplaceState(n,n.state,null)}function Wc(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},Rc(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Xn(u):(u=jn(n)?Zs:cn.current,c.context=Oo(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Uc(t,n,u,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Ga.enqueueReplaceState(c,c.state,null),Fa(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function Go(t,n){try{var o="",a=n;do o+=Me(a),a=a.return;while(a);var c=o}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function Vc(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function Gc(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var nx=typeof WeakMap=="function"?WeakMap:Map;function rf(t,n,o){o=as(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){Za||(Za=!0,au=a),Gc(t,n)},o}function sf(t,n,o){o=as(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){Gc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(o.callback=function(){Gc(t,n),typeof a!="function"&&($s===null?$s=new Set([this]):$s.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),o}function of(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new nx;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=gx.bind(null,t,n,o),n.then(t,t))}function af(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function lf(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=as(-1,1),n.tag=2,Es(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var rx=de.ReactCurrentOwner,kn=!1;function hn(t,n,o,a){n.child=t===null?Ep(n,null,o,a):Ho(n,t.child,o,a)}function cf(t,n,o,a,c){o=o.render;var u=n.ref;return Wo(n,c),a=Lc(t,n,o,a,u,c),o=Oc(),t!==null&&!kn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,ls(t,n,c)):(wt&&o&&vc(n),n.flags|=1,hn(t,n,a,c),n.child)}function uf(t,n,o,a,c){if(t===null){var u=o.type;return typeof u=="function"&&!hu(u)&&u.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=u,df(t,n,u,a,c)):(t=ol(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var f=u.memoizedProps;if(o=o.compare,o=o!==null?o:Si,o(f,a)&&t.ref===n.ref)return ls(t,n,c)}return n.flags|=1,t=Ts(u,a),t.ref=n.ref,t.return=n,n.child=t}function df(t,n,o,a,c){if(t!==null){var u=t.memoizedProps;if(Si(u,a)&&t.ref===n.ref)if(kn=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(kn=!0);else return n.lanes=t.lanes,ls(t,n,c)}return qc(t,n,o,a,c)}function pf(t,n,o){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},ft(Ko,Dn),Dn|=o;else{if((o&1073741824)===0)return t=u!==null?u.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,ft(Ko,Dn),Dn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:o,ft(Ko,Dn),Dn|=a}else u!==null?(a=u.baseLanes|o,n.memoizedState=null):a=o,ft(Ko,Dn),Dn|=a;return hn(t,n,c,o),n.child}function ff(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function qc(t,n,o,a,c){var u=jn(o)?Zs:cn.current;return u=Oo(n,u),Wo(n,c),o=Lc(t,n,o,a,u,c),a=Oc(),t!==null&&!kn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,ls(t,n,c)):(wt&&a&&vc(n),n.flags|=1,hn(t,n,o,c),n.child)}function hf(t,n,o,a,c){if(jn(o)){var u=!0;Ra(n)}else u=!1;if(Wo(n,c),n.stateNode===null)Ka(t,n),tf(n,o,a),Wc(n,o,a,c),a=!0;else if(t===null){var f=n.stateNode,b=n.memoizedProps;f.props=b;var j=f.context,T=o.contextType;typeof T=="object"&&T!==null?T=Xn(T):(T=jn(o)?Zs:cn.current,T=Oo(n,T));var Z=o.getDerivedStateFromProps,te=typeof Z=="function"||typeof f.getSnapshotBeforeUpdate=="function";te||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==a||j!==T)&&nf(n,f,a,T),_s=!1;var J=n.memoizedState;f.state=J,Fa(n,a,f,c),j=n.memoizedState,b!==a||J!==j||Sn.current||_s?(typeof Z=="function"&&(Uc(n,o,Z,a),j=n.memoizedState),(b=_s||ef(n,o,b,a,J,j,T))?(te||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=j),f.props=a,f.state=j,f.context=T,a=b):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{f=n.stateNode,$p(t,n),b=n.memoizedProps,T=n.type===n.elementType?b:br(n.type,b),f.props=T,te=n.pendingProps,J=f.context,j=o.contextType,typeof j=="object"&&j!==null?j=Xn(j):(j=jn(o)?Zs:cn.current,j=Oo(n,j));var be=o.getDerivedStateFromProps;(Z=typeof be=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==te||J!==j)&&nf(n,f,a,j),_s=!1,J=n.memoizedState,f.state=J,Fa(n,a,f,c);var Ne=n.memoizedState;b!==te||J!==Ne||Sn.current||_s?(typeof be=="function"&&(Uc(n,o,be,a),Ne=n.memoizedState),(T=_s||ef(n,o,T,a,J,Ne,j)||!1)?(Z||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(a,Ne,j),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(a,Ne,j)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&J===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&J===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=Ne),f.props=a,f.state=Ne,f.context=j,a=T):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&J===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&J===t.memoizedState||(n.flags|=1024),a=!1)}return Kc(t,n,o,a,u,c)}function Kc(t,n,o,a,c,u){ff(t,n);var f=(n.flags&128)!==0;if(!a&&!f)return c&&yp(n,o,!1),ls(t,n,u);a=n.stateNode,rx.current=n;var b=f&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&f?(n.child=Ho(n,t.child,null,u),n.child=Ho(n,null,b,u)):hn(t,n,b,u),n.memoizedState=a.state,c&&yp(n,o,!0),n.child}function mf(t){var n=t.stateNode;n.pendingContext?gp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&gp(t,n.context,!1),Ic(t,n.containerInfo)}function gf(t,n,o,a,c){return Bo(),kc(c),n.flags|=256,hn(t,n,o,a),n.child}var Yc={dehydrated:null,treeContext:null,retryLane:0};function Qc(t){return{baseLanes:t,cachePool:null,transitions:null}}function xf(t,n,o){var a=n.pendingProps,c=jt.current,u=!1,f=(n.flags&128)!==0,b;if((b=f)||(b=t!==null&&t.memoizedState===null?!1:(c&2)!==0),b?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),ft(jt,c&1),t===null)return jc(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=a.children,t=a.fallback,u?(a=n.mode,u=n.child,f={mode:"hidden",children:f},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=il(f,a,0,null),t=co(t,a,o,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=Qc(o),n.memoizedState=Yc,t):Xc(n,f));if(c=t.memoizedState,c!==null&&(b=c.dehydrated,b!==null))return sx(t,n,f,a,b,c,o);if(u){u=a.fallback,f=n.mode,c=t.child,b=c.sibling;var j={mode:"hidden",children:a.children};return(f&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=j,n.deletions=null):(a=Ts(c,j),a.subtreeFlags=c.subtreeFlags&14680064),b!==null?u=Ts(b,u):(u=co(u,f,o,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,f=t.child.memoizedState,f=f===null?Qc(o):{baseLanes:f.baseLanes|o,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=t.childLanes&~o,n.memoizedState=Yc,a}return u=t.child,t=u.sibling,a=Ts(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function Xc(t,n){return n=il({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function qa(t,n,o,a){return a!==null&&kc(a),Ho(n,t.child,null,o),t=Xc(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function sx(t,n,o,a,c,u,f){if(o)return n.flags&256?(n.flags&=-257,a=Vc(Error(i(422))),qa(t,n,f,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=il({mode:"visible",children:a.children},c,0,null),u=co(u,c,f,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&Ho(n,t.child,null,f),n.child.memoizedState=Qc(f),n.memoizedState=Yc,u);if((n.mode&1)===0)return qa(t,n,f,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var b=a.dgst;return a=b,u=Error(i(419)),a=Vc(u,a,void 0),qa(t,n,f,a)}if(b=(f&t.childLanes)!==0,kn||b){if(a=Kt,a!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,is(t,c),Sr(a,t,c,-1))}return fu(),a=Vc(Error(i(421))),qa(t,n,f,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=xx.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Fn=Ss(c.nextSibling),On=n,wt=!0,yr=null,t!==null&&(Yn[Qn++]=ss,Yn[Qn++]=os,Yn[Qn++]=eo,ss=t.id,os=t.overflow,eo=n),n=Xc(n,a.children),n.flags|=4096,n)}function yf(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),Cc(t.return,n,o)}function Jc(t,n,o,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=o,u.tailMode=c)}function bf(t,n,o){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(hn(t,n,a.children,o),a=jt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&yf(t,o,n);else if(t.tag===19)yf(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(ft(jt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&Da(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),Jc(n,!1,c,o,u);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Da(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}Jc(n,!0,o,null,u);break;case"together":Jc(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Ka(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function ls(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),oo|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=Ts(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=Ts(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function ox(t,n,o){switch(n.tag){case 3:mf(n),Bo();break;case 5:Ap(n);break;case 1:jn(n.type)&&Ra(n);break;case 4:Ic(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;ft(za,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(ft(jt,jt.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?xf(t,n,o):(ft(jt,jt.current&1),t=ls(t,n,o),t!==null?t.sibling:null);ft(jt,jt.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return bf(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),ft(jt,jt.current),a)break;return null;case 22:case 23:return n.lanes=0,pf(t,n,o)}return ls(t,n,o)}var vf,Zc,wf,Sf;vf=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Zc=function(){},wf=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,ro(Fr.current);var u=null;switch(o){case"input":c=Ht(t,c),a=Ht(t,a),u=[];break;case"select":c=Y({},c,{value:void 0}),a=Y({},a,{value:void 0}),u=[];break;case"textarea":c=nt(t,c),a=nt(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=Ea)}ir(o,a);var f;o=null;for(T in c)if(!a.hasOwnProperty(T)&&c.hasOwnProperty(T)&&c[T]!=null)if(T==="style"){var b=c[T];for(f in b)b.hasOwnProperty(f)&&(o||(o={}),o[f]="")}else T!=="dangerouslySetInnerHTML"&&T!=="children"&&T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&T!=="autoFocus"&&(d.hasOwnProperty(T)?u||(u=[]):(u=u||[]).push(T,null));for(T in a){var j=a[T];if(b=c!=null?c[T]:void 0,a.hasOwnProperty(T)&&j!==b&&(j!=null||b!=null))if(T==="style")if(b){for(f in b)!b.hasOwnProperty(f)||j&&j.hasOwnProperty(f)||(o||(o={}),o[f]="");for(f in j)j.hasOwnProperty(f)&&b[f]!==j[f]&&(o||(o={}),o[f]=j[f])}else o||(u||(u=[]),u.push(T,o)),o=j;else T==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,b=b?b.__html:void 0,j!=null&&b!==j&&(u=u||[]).push(T,j)):T==="children"?typeof j!="string"&&typeof j!="number"||(u=u||[]).push(T,""+j):T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&(d.hasOwnProperty(T)?(j!=null&&T==="onScroll"&&gt("scroll",t),u||b===j||(u=[])):(u=u||[]).push(T,j))}o&&(u=u||[]).push("style",o);var T=u;(n.updateQueue=T)&&(n.flags|=4)}},Sf=function(t,n,o,a){o!==a&&(n.flags|=4)};function Li(t,n){if(!wt)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function dn(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function ix(t,n,o){var a=n.pendingProps;switch(wc(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dn(n),null;case 1:return jn(n.type)&&$a(),dn(n),null;case 3:return a=n.stateNode,Vo(),xt(Sn),xt(cn),Pc(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Pa(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,yr!==null&&(uu(yr),yr=null))),Zc(t,n),dn(n),null;case 5:Ac(n);var c=ro(Ai.current);if(o=n.type,t!==null&&n.stateNode!=null)wf(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return dn(n),null}if(t=ro(Fr.current),Pa(n)){a=n.stateNode,o=n.type;var u=n.memoizedProps;switch(a[Or]=n,a[Ei]=u,t=(n.mode&1)!==0,o){case"dialog":gt("cancel",a),gt("close",a);break;case"iframe":case"object":case"embed":gt("load",a);break;case"video":case"audio":for(c=0;c<ki.length;c++)gt(ki[c],a);break;case"source":gt("error",a);break;case"img":case"image":case"link":gt("error",a),gt("load",a);break;case"details":gt("toggle",a);break;case"input":We(a,u),gt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},gt("invalid",a);break;case"textarea":bn(a,u),gt("invalid",a)}ir(o,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var b=u[f];f==="children"?typeof b=="string"?a.textContent!==b&&(u.suppressHydrationWarning!==!0&&_a(a.textContent,b,t),c=["children",b]):typeof b=="number"&&a.textContent!==""+b&&(u.suppressHydrationWarning!==!0&&_a(a.textContent,b,t),c=["children",""+b]):d.hasOwnProperty(f)&&b!=null&&f==="onScroll"&&gt("scroll",a)}switch(o){case"input":rt(a),Hn(a,u,!0);break;case"textarea":rt(a),rn(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=Ea)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=At(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=f.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=f.createElement(o,{is:a.is}):(t=f.createElement(o),o==="select"&&(f=t,a.multiple?f.multiple=!0:a.size&&(f.size=a.size))):t=f.createElementNS(t,o),t[Or]=n,t[Ei]=a,vf(t,n,!1,!1),n.stateNode=t;e:{switch(f=Vr(o,a),o){case"dialog":gt("cancel",t),gt("close",t),c=a;break;case"iframe":case"object":case"embed":gt("load",t),c=a;break;case"video":case"audio":for(c=0;c<ki.length;c++)gt(ki[c],t);c=a;break;case"source":gt("error",t),c=a;break;case"img":case"image":case"link":gt("error",t),gt("load",t),c=a;break;case"details":gt("toggle",t),c=a;break;case"input":We(t,a),c=Ht(t,a),gt("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=Y({},a,{value:void 0}),gt("invalid",t);break;case"textarea":bn(t,a),c=nt(t,a),gt("invalid",t);break;default:c=a}ir(o,c),b=c;for(u in b)if(b.hasOwnProperty(u)){var j=b[u];u==="style"?sn(t,j):u==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Wt(t,j)):u==="children"?typeof j=="string"?(o!=="textarea"||j!=="")&&_t(t,j):typeof j=="number"&&_t(t,""+j):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?j!=null&&u==="onScroll"&&gt("scroll",t):j!=null&&R(t,u,j,f))}switch(o){case"input":rt(t),Hn(t,a,!1);break;case"textarea":rt(t),rn(t);break;case"option":a.value!=null&&t.setAttribute("value",""+ye(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?Ut(t,!!a.multiple,u,!1):a.defaultValue!=null&&Ut(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=Ea)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return dn(n),null;case 6:if(t&&n.stateNode!=null)Sf(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=ro(Ai.current),ro(Fr.current),Pa(n)){if(a=n.stateNode,o=n.memoizedProps,a[Or]=n,(u=a.nodeValue!==o)&&(t=On,t!==null))switch(t.tag){case 3:_a(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&_a(a.nodeValue,o,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[Or]=n,n.stateNode=a}return dn(n),null;case 13:if(xt(jt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(wt&&Fn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)kp(),Bo(),n.flags|=98560,u=!1;else if(u=Pa(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[Or]=n}else Bo(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;dn(n),u=!1}else yr!==null&&(uu(yr),yr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(jt.current&1)!==0?Dt===0&&(Dt=3):fu())),n.updateQueue!==null&&(n.flags|=4),dn(n),null);case 4:return Vo(),Zc(t,n),t===null&&Ni(n.stateNode.containerInfo),dn(n),null;case 10:return Ec(n.type._context),dn(n),null;case 17:return jn(n.type)&&$a(),dn(n),null;case 19:if(xt(jt),u=n.memoizedState,u===null)return dn(n),null;if(a=(n.flags&128)!==0,f=u.rendering,f===null)if(a)Li(u,!1);else{if(Dt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Da(t),f!==null){for(n.flags|=128,Li(u,!1),a=f.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)u=o,t=a,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,t=f.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return ft(jt,jt.current&1|2),n.child}t=t.sibling}u.tail!==null&&mt()>Yo&&(n.flags|=128,a=!0,Li(u,!1),n.lanes=4194304)}else{if(!a)if(t=Da(f),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),Li(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!wt)return dn(n),null}else 2*mt()-u.renderingStartTime>Yo&&o!==1073741824&&(n.flags|=128,a=!0,Li(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(o=u.last,o!==null?o.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=mt(),n.sibling=null,o=jt.current,ft(jt,a?o&1|2:o&1),n):(dn(n),null);case 22:case 23:return pu(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Dn&1073741824)!==0&&(dn(n),n.subtreeFlags&6&&(n.flags|=8192)):dn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function ax(t,n){switch(wc(n),n.tag){case 1:return jn(n.type)&&$a(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Vo(),xt(Sn),xt(cn),Pc(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return Ac(n),null;case 13:if(xt(jt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));Bo()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return xt(jt),null;case 4:return Vo(),null;case 10:return Ec(n.type._context),null;case 22:case 23:return pu(),null;case 24:return null;default:return null}}var Ya=!1,pn=!1,lx=typeof WeakSet=="function"?WeakSet:Set,Se=null;function qo(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){Ct(t,n,a)}else o.current=null}function eu(t,n,o){try{o()}catch(a){Ct(t,n,a)}}var jf=!1;function cx(t,n){if(pc=zr,t=ep(),sc(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{o.nodeType,u.nodeType}catch{o=null;break e}var f=0,b=-1,j=-1,T=0,Z=0,te=t,J=null;t:for(;;){for(var be;te!==o||c!==0&&te.nodeType!==3||(b=f+c),te!==u||a!==0&&te.nodeType!==3||(j=f+a),te.nodeType===3&&(f+=te.nodeValue.length),(be=te.firstChild)!==null;)J=te,te=be;for(;;){if(te===t)break t;if(J===o&&++T===c&&(b=f),J===u&&++Z===a&&(j=f),(be=te.nextSibling)!==null)break;te=J,J=te.parentNode}te=be}o=b===-1||j===-1?null:{start:b,end:j}}else o=null}o=o||{start:0,end:0}}else o=null;for(fc={focusedElem:t,selectionRange:o},zr=!1,Se=n;Se!==null;)if(n=Se,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Se=t;else for(;Se!==null;){n=Se;try{var Ne=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(Ne!==null){var _e=Ne.memoizedProps,It=Ne.memoizedState,$=n.stateNode,k=$.getSnapshotBeforeUpdate(n.elementType===n.type?_e:br(n.type,_e),It);$.__reactInternalSnapshotBeforeUpdate=k}break;case 3:var I=n.stateNode.containerInfo;I.nodeType===1?I.textContent="":I.nodeType===9&&I.documentElement&&I.removeChild(I.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(le){Ct(n,n.return,le)}if(t=n.sibling,t!==null){t.return=n.return,Se=t;break}Se=n.return}return Ne=jf,jf=!1,Ne}function Oi(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&eu(n,o,u)}c=c.next}while(c!==a)}}function Qa(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function tu(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function kf(t){var n=t.alternate;n!==null&&(t.alternate=null,kf(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Or],delete n[Ei],delete n[xc],delete n[Vg],delete n[Gg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Nf(t){return t.tag===5||t.tag===3||t.tag===4}function _f(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Nf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nu(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=Ea));else if(a!==4&&(t=t.child,t!==null))for(nu(t,n,o),t=t.sibling;t!==null;)nu(t,n,o),t=t.sibling}function ru(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(ru(t,n,o),t=t.sibling;t!==null;)ru(t,n,o),t=t.sibling}var tn=null,vr=!1;function Cs(t,n,o){for(o=o.child;o!==null;)Ef(t,n,o),o=o.sibling}function Ef(t,n,o){if(Gt&&typeof Gt.onCommitFiberUnmount=="function")try{Gt.onCommitFiberUnmount(fn,o)}catch{}switch(o.tag){case 5:pn||qo(o,n);case 6:var a=tn,c=vr;tn=null,Cs(t,n,o),tn=a,vr=c,tn!==null&&(vr?(t=tn,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):tn.removeChild(o.stateNode));break;case 18:tn!==null&&(vr?(t=tn,o=o.stateNode,t.nodeType===8?gc(t.parentNode,o):t.nodeType===1&&gc(t,o),ut(t)):gc(tn,o.stateNode));break;case 4:a=tn,c=vr,tn=o.stateNode.containerInfo,vr=!0,Cs(t,n,o),tn=a,vr=c;break;case 0:case 11:case 14:case 15:if(!pn&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&eu(o,n,f),c=c.next}while(c!==a)}Cs(t,n,o);break;case 1:if(!pn&&(qo(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(b){Ct(o,n,b)}Cs(t,n,o);break;case 21:Cs(t,n,o);break;case 22:o.mode&1?(pn=(a=pn)||o.memoizedState!==null,Cs(t,n,o),pn=a):Cs(t,n,o);break;default:Cs(t,n,o)}}function Cf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new lx),n.forEach(function(a){var c=yx.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function wr(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var u=t,f=n,b=f;e:for(;b!==null;){switch(b.tag){case 5:tn=b.stateNode,vr=!1;break e;case 3:tn=b.stateNode.containerInfo,vr=!0;break e;case 4:tn=b.stateNode.containerInfo,vr=!0;break e}b=b.return}if(tn===null)throw Error(i(160));Ef(u,f,c),tn=null,vr=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(T){Ct(c,n,T)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)$f(n,t),n=n.sibling}function $f(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(wr(n,t),Br(t),a&4){try{Oi(3,t,t.return),Qa(3,t)}catch(_e){Ct(t,t.return,_e)}try{Oi(5,t,t.return)}catch(_e){Ct(t,t.return,_e)}}break;case 1:wr(n,t),Br(t),a&512&&o!==null&&qo(o,o.return);break;case 5:if(wr(n,t),Br(t),a&512&&o!==null&&qo(o,o.return),t.flags&32){var c=t.stateNode;try{_t(c,"")}catch(_e){Ct(t,t.return,_e)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,f=o!==null?o.memoizedProps:u,b=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{b==="input"&&u.type==="radio"&&u.name!=null&&Ve(c,u),Vr(b,f);var T=Vr(b,u);for(f=0;f<j.length;f+=2){var Z=j[f],te=j[f+1];Z==="style"?sn(c,te):Z==="dangerouslySetInnerHTML"?Wt(c,te):Z==="children"?_t(c,te):R(c,Z,te,T)}switch(b){case"input":yn(c,u);break;case"textarea":Qe(c,u);break;case"select":var J=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var be=u.value;be!=null?Ut(c,!!u.multiple,be,!1):J!==!!u.multiple&&(u.defaultValue!=null?Ut(c,!!u.multiple,u.defaultValue,!0):Ut(c,!!u.multiple,u.multiple?[]:"",!1))}c[Ei]=u}catch(_e){Ct(t,t.return,_e)}}break;case 6:if(wr(n,t),Br(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(_e){Ct(t,t.return,_e)}}break;case 3:if(wr(n,t),Br(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{ut(n.containerInfo)}catch(_e){Ct(t,t.return,_e)}break;case 4:wr(n,t),Br(t);break;case 13:wr(n,t),Br(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(iu=mt())),a&4&&Cf(t);break;case 22:if(Z=o!==null&&o.memoizedState!==null,t.mode&1?(pn=(T=pn)||Z,wr(n,t),pn=T):wr(n,t),Br(t),a&8192){if(T=t.memoizedState!==null,(t.stateNode.isHidden=T)&&!Z&&(t.mode&1)!==0)for(Se=t,Z=t.child;Z!==null;){for(te=Se=Z;Se!==null;){switch(J=Se,be=J.child,J.tag){case 0:case 11:case 14:case 15:Oi(4,J,J.return);break;case 1:qo(J,J.return);var Ne=J.stateNode;if(typeof Ne.componentWillUnmount=="function"){a=J,o=J.return;try{n=a,Ne.props=n.memoizedProps,Ne.state=n.memoizedState,Ne.componentWillUnmount()}catch(_e){Ct(a,o,_e)}}break;case 5:qo(J,J.return);break;case 22:if(J.memoizedState!==null){Af(te);continue}}be!==null?(be.return=J,Se=be):Af(te)}Z=Z.sibling}e:for(Z=null,te=t;;){if(te.tag===5){if(Z===null){Z=te;try{c=te.stateNode,T?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(b=te.stateNode,j=te.memoizedProps.style,f=j!=null&&j.hasOwnProperty("display")?j.display:null,b.style.display=or("display",f))}catch(_e){Ct(t,t.return,_e)}}}else if(te.tag===6){if(Z===null)try{te.stateNode.nodeValue=T?"":te.memoizedProps}catch(_e){Ct(t,t.return,_e)}}else if((te.tag!==22&&te.tag!==23||te.memoizedState===null||te===t)&&te.child!==null){te.child.return=te,te=te.child;continue}if(te===t)break e;for(;te.sibling===null;){if(te.return===null||te.return===t)break e;Z===te&&(Z=null),te=te.return}Z===te&&(Z=null),te.sibling.return=te.return,te=te.sibling}}break;case 19:wr(n,t),Br(t),a&4&&Cf(t);break;case 21:break;default:wr(n,t),Br(t)}}function Br(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(Nf(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(_t(c,""),a.flags&=-33);var u=_f(t);ru(t,u,c);break;case 3:case 4:var f=a.stateNode.containerInfo,b=_f(t);nu(t,b,f);break;default:throw Error(i(161))}}catch(j){Ct(t,t.return,j)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function ux(t,n,o){Se=t,Rf(t)}function Rf(t,n,o){for(var a=(t.mode&1)!==0;Se!==null;){var c=Se,u=c.child;if(c.tag===22&&a){var f=c.memoizedState!==null||Ya;if(!f){var b=c.alternate,j=b!==null&&b.memoizedState!==null||pn;b=Ya;var T=pn;if(Ya=f,(pn=j)&&!T)for(Se=c;Se!==null;)f=Se,j=f.child,f.tag===22&&f.memoizedState!==null?Tf(c):j!==null?(j.return=f,Se=j):Tf(c);for(;u!==null;)Se=u,Rf(u),u=u.sibling;Se=c,Ya=b,pn=T}If(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,Se=u):If(t)}}function If(t){for(;Se!==null;){var n=Se;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:pn||Qa(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!pn)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:br(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&Ip(n,u,a);break;case 3:var f=n.updateQueue;if(f!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}Ip(n,f,o)}break;case 5:var b=n.stateNode;if(o===null&&n.flags&4){o=b;var j=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&o.focus();break;case"img":j.src&&(o.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var T=n.alternate;if(T!==null){var Z=T.memoizedState;if(Z!==null){var te=Z.dehydrated;te!==null&&ut(te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}pn||n.flags&512&&tu(n)}catch(J){Ct(n,n.return,J)}}if(n===t){Se=null;break}if(o=n.sibling,o!==null){o.return=n.return,Se=o;break}Se=n.return}}function Af(t){for(;Se!==null;){var n=Se;if(n===t){Se=null;break}var o=n.sibling;if(o!==null){o.return=n.return,Se=o;break}Se=n.return}}function Tf(t){for(;Se!==null;){var n=Se;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{Qa(4,n)}catch(j){Ct(n,o,j)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(j){Ct(n,c,j)}}var u=n.return;try{tu(n)}catch(j){Ct(n,u,j)}break;case 5:var f=n.return;try{tu(n)}catch(j){Ct(n,f,j)}}}catch(j){Ct(n,n.return,j)}if(n===t){Se=null;break}var b=n.sibling;if(b!==null){b.return=n.return,Se=b;break}Se=n.return}}var dx=Math.ceil,Xa=de.ReactCurrentDispatcher,su=de.ReactCurrentOwner,Zn=de.ReactCurrentBatchConfig,it=0,Kt=null,Pt=null,nn=0,Dn=0,Ko=js(0),Dt=0,Fi=null,oo=0,Ja=0,ou=0,Di=null,Nn=null,iu=0,Yo=1/0,cs=null,Za=!1,au=null,$s=null,el=!1,Rs=null,tl=0,Bi=0,lu=null,nl=-1,rl=0;function mn(){return(it&6)!==0?mt():nl!==-1?nl:nl=mt()}function Is(t){return(t.mode&1)===0?1:(it&2)!==0&&nn!==0?nn&-nn:Kg.transition!==null?(rl===0&&(rl=Pr()),rl):(t=He,t!==0||(t=window.event,t=t===void 0?16:ya(t.type)),t)}function Sr(t,n,o,a){if(50<Bi)throw Bi=0,lu=null,Error(i(185));Gn(t,o,a),((it&2)===0||t!==Kt)&&(t===Kt&&((it&2)===0&&(Ja|=o),Dt===4&&As(t,nn)),_n(t,a),o===1&&it===0&&(n.mode&1)===0&&(Yo=mt()+500,Ia&&Ns()))}function _n(t,n){var o=t.callbackNode;Vn(t,n);var a=Mn(t,t===Kt?nn:0);if(a===0)o!==null&&Rr(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&Rr(o),n===1)t.tag===0?qg(Mf.bind(null,t)):bp(Mf.bind(null,t)),Ug(function(){(it&6)===0&&Ns()}),o=null;else{switch(Vs(a)){case 1:o=Ir;break;case 4:o=Pn;break;case 16:o=fr;break;case 536870912:o=Ar;break;default:o=fr}o=Uf(o,Pf.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function Pf(t,n){if(nl=-1,rl=0,(it&6)!==0)throw Error(i(327));var o=t.callbackNode;if(Qo()&&t.callbackNode!==o)return null;var a=Mn(t,t===Kt?nn:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=sl(t,a);else{n=a;var c=it;it|=2;var u=Lf();(Kt!==t||nn!==n)&&(cs=null,Yo=mt()+500,ao(t,n));do try{hx();break}catch(b){zf(t,b)}while(!0);_c(),Xa.current=u,it=c,Pt!==null?n=0:(Kt=null,nn=0,n=Dt)}if(n!==0){if(n===2&&(c=Yr(t),c!==0&&(a=c,n=cu(t,c))),n===1)throw o=Fi,ao(t,0),As(t,a),_n(t,mt()),o;if(n===6)As(t,a);else{if(c=t.current.alternate,(a&30)===0&&!px(c)&&(n=sl(t,a),n===2&&(u=Yr(t),u!==0&&(a=u,n=cu(t,u))),n===1))throw o=Fi,ao(t,0),As(t,a),_n(t,mt()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:lo(t,Nn,cs);break;case 3:if(As(t,a),(a&130023424)===a&&(n=iu+500-mt(),10<n)){if(Mn(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){mn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=mc(lo.bind(null,t,Nn,cs),n);break}lo(t,Nn,cs);break;case 4:if(As(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var f=31-Ke(a);u=1<<f,f=n[f],f>c&&(c=f),a&=~u}if(a=c,a=mt()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*dx(a/1960))-a,10<a){t.timeoutHandle=mc(lo.bind(null,t,Nn,cs),a);break}lo(t,Nn,cs);break;case 5:lo(t,Nn,cs);break;default:throw Error(i(329))}}}return _n(t,mt()),t.callbackNode===o?Pf.bind(null,t):null}function cu(t,n){var o=Di;return t.current.memoizedState.isDehydrated&&(ao(t,n).flags|=256),t=sl(t,n),t!==2&&(n=Nn,Nn=o,n!==null&&uu(n)),t}function uu(t){Nn===null?Nn=t:Nn.push.apply(Nn,t)}function px(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],u=c.getSnapshot;c=c.value;try{if(!xr(u(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function As(t,n){for(n&=~ou,n&=~Ja,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-Ke(n),a=1<<o;t[o]=-1,n&=~a}}function Mf(t){if((it&6)!==0)throw Error(i(327));Qo();var n=Mn(t,0);if((n&1)===0)return _n(t,mt()),null;var o=sl(t,n);if(t.tag!==0&&o===2){var a=Yr(t);a!==0&&(n=a,o=cu(t,a))}if(o===1)throw o=Fi,ao(t,0),As(t,n),_n(t,mt()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,lo(t,Nn,cs),_n(t,mt()),null}function du(t,n){var o=it;it|=1;try{return t(n)}finally{it=o,it===0&&(Yo=mt()+500,Ia&&Ns())}}function io(t){Rs!==null&&Rs.tag===0&&(it&6)===0&&Qo();var n=it;it|=1;var o=Zn.transition,a=He;try{if(Zn.transition=null,He=1,t)return t()}finally{He=a,Zn.transition=o,it=n,(it&6)===0&&Ns()}}function pu(){Dn=Ko.current,xt(Ko)}function ao(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Hg(o)),Pt!==null)for(o=Pt.return;o!==null;){var a=o;switch(wc(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&$a();break;case 3:Vo(),xt(Sn),xt(cn),Pc();break;case 5:Ac(a);break;case 4:Vo();break;case 13:xt(jt);break;case 19:xt(jt);break;case 10:Ec(a.type._context);break;case 22:case 23:pu()}o=o.return}if(Kt=t,Pt=t=Ts(t.current,null),nn=Dn=n,Dt=0,Fi=null,ou=Ja=oo=0,Nn=Di=null,no!==null){for(n=0;n<no.length;n++)if(o=no[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,u=o.pending;if(u!==null){var f=u.next;u.next=c,a.next=f}o.pending=a}no=null}return t}function zf(t,n){do{var o=Pt;try{if(_c(),Ba.current=Va,Ha){for(var a=kt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}Ha=!1}if(so=0,qt=Ft=kt=null,Ti=!1,Pi=0,su.current=null,o===null||o.return===null){Dt=1,Fi=n,Pt=null;break}e:{var u=t,f=o.return,b=o,j=n;if(n=nn,b.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var T=j,Z=b,te=Z.tag;if((Z.mode&1)===0&&(te===0||te===11||te===15)){var J=Z.alternate;J?(Z.updateQueue=J.updateQueue,Z.memoizedState=J.memoizedState,Z.lanes=J.lanes):(Z.updateQueue=null,Z.memoizedState=null)}var be=af(f);if(be!==null){be.flags&=-257,lf(be,f,b,u,n),be.mode&1&&of(u,T,n),n=be,j=T;var Ne=n.updateQueue;if(Ne===null){var _e=new Set;_e.add(j),n.updateQueue=_e}else Ne.add(j);break e}else{if((n&1)===0){of(u,T,n),fu();break e}j=Error(i(426))}}else if(wt&&b.mode&1){var It=af(f);if(It!==null){(It.flags&65536)===0&&(It.flags|=256),lf(It,f,b,u,n),kc(Go(j,b));break e}}u=j=Go(j,b),Dt!==4&&(Dt=2),Di===null?Di=[u]:Di.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var $=rf(u,j,n);Rp(u,$);break e;case 1:b=j;var k=u.type,I=u.stateNode;if((u.flags&128)===0&&(typeof k.getDerivedStateFromError=="function"||I!==null&&typeof I.componentDidCatch=="function"&&($s===null||!$s.has(I)))){u.flags|=65536,n&=-n,u.lanes|=n;var le=sf(u,b,n);Rp(u,le);break e}}u=u.return}while(u!==null)}Ff(o)}catch(Ce){n=Ce,Pt===o&&o!==null&&(Pt=o=o.return);continue}break}while(!0)}function Lf(){var t=Xa.current;return Xa.current=Va,t===null?Va:t}function fu(){(Dt===0||Dt===3||Dt===2)&&(Dt=4),Kt===null||(oo&268435455)===0&&(Ja&268435455)===0||As(Kt,nn)}function sl(t,n){var o=it;it|=2;var a=Lf();(Kt!==t||nn!==n)&&(cs=null,ao(t,n));do try{fx();break}catch(c){zf(t,c)}while(!0);if(_c(),it=o,Xa.current=a,Pt!==null)throw Error(i(261));return Kt=null,nn=0,Dt}function fx(){for(;Pt!==null;)Of(Pt)}function hx(){for(;Pt!==null&&!Tn();)Of(Pt)}function Of(t){var n=Hf(t.alternate,t,Dn);t.memoizedProps=t.pendingProps,n===null?Ff(t):Pt=n,su.current=null}function Ff(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=ix(o,n,Dn),o!==null){Pt=o;return}}else{if(o=ax(o,n),o!==null){o.flags&=32767,Pt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Dt=6,Pt=null;return}}if(n=n.sibling,n!==null){Pt=n;return}Pt=n=t}while(n!==null);Dt===0&&(Dt=5)}function lo(t,n,o){var a=He,c=Zn.transition;try{Zn.transition=null,He=1,mx(t,n,o,a)}finally{Zn.transition=c,He=a}return null}function mx(t,n,o,a){do Qo();while(Rs!==null);if((it&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=o.lanes|o.childLanes;if(Mr(t,u),t===Kt&&(Pt=Kt=null,nn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||el||(el=!0,Uf(fr,function(){return Qo(),null})),u=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||u){u=Zn.transition,Zn.transition=null;var f=He;He=1;var b=it;it|=4,su.current=null,cx(t,o),$f(o,t),Mg(fc),zr=!!pc,fc=pc=null,t.current=o,ux(o),Us(),it=b,He=f,Zn.transition=u}else t.current=o;if(el&&(el=!1,Rs=t,tl=c),u=t.pendingLanes,u===0&&($s=null),vo(o.stateNode),_n(t,mt()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(Za)throw Za=!1,t=au,au=null,t;return(tl&1)!==0&&t.tag!==0&&Qo(),u=t.pendingLanes,(u&1)!==0?t===lu?Bi++:(Bi=0,lu=t):Bi=0,Ns(),null}function Qo(){if(Rs!==null){var t=Vs(tl),n=Zn.transition,o=He;try{if(Zn.transition=null,He=16>t?16:t,Rs===null)var a=!1;else{if(t=Rs,Rs=null,tl=0,(it&6)!==0)throw Error(i(331));var c=it;for(it|=4,Se=t.current;Se!==null;){var u=Se,f=u.child;if((Se.flags&16)!==0){var b=u.deletions;if(b!==null){for(var j=0;j<b.length;j++){var T=b[j];for(Se=T;Se!==null;){var Z=Se;switch(Z.tag){case 0:case 11:case 15:Oi(8,Z,u)}var te=Z.child;if(te!==null)te.return=Z,Se=te;else for(;Se!==null;){Z=Se;var J=Z.sibling,be=Z.return;if(kf(Z),Z===T){Se=null;break}if(J!==null){J.return=be,Se=J;break}Se=be}}}var Ne=u.alternate;if(Ne!==null){var _e=Ne.child;if(_e!==null){Ne.child=null;do{var It=_e.sibling;_e.sibling=null,_e=It}while(_e!==null)}}Se=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,Se=f;else e:for(;Se!==null;){if(u=Se,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Oi(9,u,u.return)}var $=u.sibling;if($!==null){$.return=u.return,Se=$;break e}Se=u.return}}var k=t.current;for(Se=k;Se!==null;){f=Se;var I=f.child;if((f.subtreeFlags&2064)!==0&&I!==null)I.return=f,Se=I;else e:for(f=k;Se!==null;){if(b=Se,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:Qa(9,b)}}catch(Ce){Ct(b,b.return,Ce)}if(b===f){Se=null;break e}var le=b.sibling;if(le!==null){le.return=b.return,Se=le;break e}Se=b.return}}if(it=c,Ns(),Gt&&typeof Gt.onPostCommitFiberRoot=="function")try{Gt.onPostCommitFiberRoot(fn,t)}catch{}a=!0}return a}finally{He=o,Zn.transition=n}}return!1}function Df(t,n,o){n=Go(o,n),n=rf(t,n,1),t=Es(t,n,1),n=mn(),t!==null&&(Gn(t,1,n),_n(t,n))}function Ct(t,n,o){if(t.tag===3)Df(t,t,o);else for(;n!==null;){if(n.tag===3){Df(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&($s===null||!$s.has(a))){t=Go(o,t),t=sf(n,t,1),n=Es(n,t,1),t=mn(),n!==null&&(Gn(n,1,t),_n(n,t));break}}n=n.return}}function gx(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=mn(),t.pingedLanes|=t.suspendedLanes&o,Kt===t&&(nn&o)===o&&(Dt===4||Dt===3&&(nn&130023424)===nn&&500>mt()-iu?ao(t,0):ou|=o),_n(t,n)}function Bf(t,n){n===0&&((t.mode&1)===0?n=1:(n=wn,wn<<=1,(wn&130023424)===0&&(wn=4194304)));var o=mn();t=is(t,n),t!==null&&(Gn(t,n,o),_n(t,o))}function xx(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),Bf(t,o)}function yx(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),Bf(t,o)}var Hf;Hf=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||Sn.current)kn=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return kn=!1,ox(t,n,o);kn=(t.flags&131072)!==0}else kn=!1,wt&&(n.flags&1048576)!==0&&vp(n,Ta,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Ka(t,n),t=n.pendingProps;var c=Oo(n,cn.current);Wo(n,o),c=Lc(null,n,a,t,c,o);var u=Oc();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,jn(a)?(u=!0,Ra(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Rc(n),c.updater=Ga,n.stateNode=c,c._reactInternals=n,Wc(n,a,t,o),n=Kc(null,n,a,!0,u,o)):(n.tag=0,wt&&u&&vc(n),hn(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(Ka(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=vx(a),t=br(a,t),c){case 0:n=qc(null,n,a,t,o);break e;case 1:n=hf(null,n,a,t,o);break e;case 11:n=cf(null,n,a,t,o);break e;case 14:n=uf(null,n,a,br(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:br(a,c),qc(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:br(a,c),hf(t,n,a,c,o);case 3:e:{if(mf(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,$p(t,n),Fa(n,a,null,o);var f=n.memoizedState;if(a=f.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Go(Error(i(423)),n),n=gf(t,n,a,o,c);break e}else if(a!==c){c=Go(Error(i(424)),n),n=gf(t,n,a,o,c);break e}else for(Fn=Ss(n.stateNode.containerInfo.firstChild),On=n,wt=!0,yr=null,o=Ep(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Bo(),a===c){n=ls(t,n,o);break e}hn(t,n,a,o)}n=n.child}return n;case 5:return Ap(n),t===null&&jc(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,f=c.children,hc(a,c)?f=null:u!==null&&hc(a,u)&&(n.flags|=32),ff(t,n),hn(t,n,f,o),n.child;case 6:return t===null&&jc(n),null;case 13:return xf(t,n,o);case 4:return Ic(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=Ho(n,null,a,o):hn(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:br(a,c),cf(t,n,a,c,o);case 7:return hn(t,n,n.pendingProps,o),n.child;case 8:return hn(t,n,n.pendingProps.children,o),n.child;case 12:return hn(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,ft(za,a._currentValue),a._currentValue=f,u!==null)if(xr(u.value,f)){if(u.children===c.children&&!Sn.current){n=ls(t,n,o);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var b=u.dependencies;if(b!==null){f=u.child;for(var j=b.firstContext;j!==null;){if(j.context===a){if(u.tag===1){j=as(-1,o&-o),j.tag=2;var T=u.updateQueue;if(T!==null){T=T.shared;var Z=T.pending;Z===null?j.next=j:(j.next=Z.next,Z.next=j),T.pending=j}}u.lanes|=o,j=u.alternate,j!==null&&(j.lanes|=o),Cc(u.return,o,n),b.lanes|=o;break}j=j.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(i(341));f.lanes|=o,b=f.alternate,b!==null&&(b.lanes|=o),Cc(f,o,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}hn(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,Wo(n,o),c=Xn(c),a=a(c),n.flags|=1,hn(t,n,a,o),n.child;case 14:return a=n.type,c=br(a,n.pendingProps),c=br(a.type,c),uf(t,n,a,c,o);case 15:return df(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:br(a,c),Ka(t,n),n.tag=1,jn(a)?(t=!0,Ra(n)):t=!1,Wo(n,o),tf(n,a,c),Wc(n,a,c,o),Kc(null,n,a,!0,t,o);case 19:return bf(t,n,o);case 22:return pf(t,n,o)}throw Error(i(156,n.tag))};function Uf(t,n){return $r(t,n)}function bx(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function er(t,n,o,a){return new bx(t,n,o,a)}function hu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function vx(t){if(typeof t=="function")return hu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ee)return 11;if(t===Te)return 14}return 2}function Ts(t,n){var o=t.alternate;return o===null?(o=er(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function ol(t,n,o,a,c,u){var f=2;if(a=t,typeof t=="function")hu(t)&&(f=1);else if(typeof t=="string")f=5;else e:switch(t){case ie:return co(o.children,c,u,n);case ve:f=8,c|=8;break;case y:return t=er(12,o,n,c|2),t.elementType=y,t.lanes=u,t;case G:return t=er(13,o,n,c),t.elementType=G,t.lanes=u,t;case ue:return t=er(19,o,n,c),t.elementType=ue,t.lanes=u,t;case we:return il(o,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case je:f=10;break e;case Ae:f=9;break e;case ee:f=11;break e;case Te:f=14;break e;case Ee:f=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=er(f,o,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function co(t,n,o,a){return t=er(7,t,a,n),t.lanes=o,t}function il(t,n,o,a){return t=er(22,t,a,n),t.elementType=we,t.lanes=o,t.stateNode={isHidden:!1},t}function mu(t,n,o){return t=er(6,t,null,n),t.lanes=o,t}function gu(t,n,o){return n=er(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function wx(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Qr(0),this.expirationTimes=Qr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qr(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function xu(t,n,o,a,c,u,f,b,j){return t=new wx(t,n,o,b,j),n===1?(n=1,u===!0&&(n|=8)):n=0,u=er(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Rc(u),t}function Sx(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:he,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function Wf(t){if(!t)return ks;t=t._reactInternals;e:{if(Wn(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(jn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(jn(o))return xp(t,o,n)}return n}function Vf(t,n,o,a,c,u,f,b,j){return t=xu(o,a,!0,t,c,u,f,b,j),t.context=Wf(null),o=t.current,a=mn(),c=Is(o),u=as(a,c),u.callback=n??null,Es(o,u,c),t.current.lanes=c,Gn(t,c,a),_n(t,a),t}function al(t,n,o,a){var c=n.current,u=mn(),f=Is(c);return o=Wf(o),n.context===null?n.context=o:n.pendingContext=o,n=as(u,f),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=Es(c,n,f),t!==null&&(Sr(t,c,f,u),Oa(t,c,f)),f}function ll(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Gf(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function yu(t,n){Gf(t,n),(t=t.alternate)&&Gf(t,n)}function jx(){return null}var qf=typeof reportError=="function"?reportError:function(t){console.error(t)};function bu(t){this._internalRoot=t}cl.prototype.render=bu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));al(t,n,null,null)},cl.prototype.unmount=bu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;io(function(){al(null,t,null,null)}),n[ns]=null}};function cl(t){this._internalRoot=t}cl.prototype.unstable_scheduleHydration=function(t){if(t){var n=Jr();t={blockedOn:null,target:t,priority:n};for(var o=0;o<et.length&&n!==0&&n<et[o].priority;o++);et.splice(o,0,t),o===0&&zn(t)}};function vu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ul(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Kf(){}function kx(t,n,o,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var T=ll(f);u.call(T)}}var f=Vf(n,a,t,0,null,!1,!1,"",Kf);return t._reactRootContainer=f,t[ns]=f.current,Ni(t.nodeType===8?t.parentNode:t),io(),f}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var b=a;a=function(){var T=ll(j);b.call(T)}}var j=xu(t,0,!1,null,null,!1,!1,"",Kf);return t._reactRootContainer=j,t[ns]=j.current,Ni(t.nodeType===8?t.parentNode:t),io(function(){al(n,j,o,a)}),j}function dl(t,n,o,a,c){var u=o._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var b=c;c=function(){var j=ll(f);b.call(j)}}al(n,f,t,c)}else f=kx(o,n,t,c,a);return ll(f)}en=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=hr(n.pendingLanes);o!==0&&(Xr(n,o|1),_n(n,mt()),(it&6)===0&&(Yo=mt()+500,Ns()))}break;case 13:io(function(){var a=is(t,1);if(a!==null){var c=mn();Sr(a,t,1,c)}}),yu(t,1)}},qn=function(t){if(t.tag===13){var n=is(t,134217728);if(n!==null){var o=mn();Sr(n,t,134217728,o)}yu(t,134217728)}},ct=function(t){if(t.tag===13){var n=Is(t),o=is(t,n);if(o!==null){var a=mn();Sr(o,t,n,a)}yu(t,n)}},Jr=function(){return He},_=function(t,n){var o=He;try{return He=t,n()}finally{He=o}},Q=function(t,n,o){switch(n){case"input":if(yn(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=Ca(a);if(!c)throw Error(i(90));st(a),yn(a,c)}}}break;case"textarea":Qe(t,o);break;case"select":n=o.value,n!=null&&Ut(t,!!o.multiple,n,!1)}},lr=du,Bs=io;var Nx={usingClientEntryPoint:!1,Events:[Ci,zo,Ca,Un,Gr,du]},Hi={findFiberByHostInstance:Js,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},_x={bundleType:Hi.bundleType,version:Hi.version,rendererPackageName:Hi.rendererPackageName,rendererConfig:Hi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:de.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Tt(t),t===null?null:t.stateNode},findFiberByHostInstance:Hi.findFiberByHostInstance||jx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pl.isDisabled&&pl.supportsFiber)try{fn=pl.inject(_x),Gt=pl}catch{}}return En.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Nx,En.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vu(n))throw Error(i(200));return Sx(t,n,null,o)},En.createRoot=function(t,n){if(!vu(t))throw Error(i(299));var o=!1,a="",c=qf;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=xu(t,1,!1,null,null,o,!1,a,c),t[ns]=n.current,Ni(t.nodeType===8?t.parentNode:t),new bu(n)},En.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=Tt(n),t=t===null?null:t.stateNode,t},En.flushSync=function(t){return io(t)},En.hydrate=function(t,n,o){if(!ul(n))throw Error(i(200));return dl(null,t,n,!0,o)},En.hydrateRoot=function(t,n,o){if(!vu(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,u="",f=qf;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(u=o.identifierPrefix),o.onRecoverableError!==void 0&&(f=o.onRecoverableError)),n=Vf(n,null,t,1,o??null,c,!1,u,f),t[ns]=n.current,Ni(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new cl(n)},En.render=function(t,n,o){if(!ul(n))throw Error(i(200));return dl(null,t,n,!1,o)},En.unmountComponentAtNode=function(t){if(!ul(t))throw Error(i(40));return t._reactRootContainer?(io(function(){dl(null,null,t,!1,function(){t._reactRootContainer=null,t[ns]=null})}),!0):!1},En.unstable_batchedUpdates=du,En.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!ul(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return dl(t,n,o,!1,a)},En.version="18.3.1-next-f1338f8080-20240426",En}var nh;function Mx(){if(nh)return ju.exports;nh=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(s){console.error(s)}}return e(),ju.exports=Px(),ju.exports}var rh;function zx(){if(rh)return fl;rh=1;var e=Mx();return fl.createRoot=e.createRoot,fl.hydrateRoot=e.hydrateRoot,fl}var Lx=zx();const Ox="modulepreload",Fx=function(e){return"/"+e},sh={},bo=function(s,i,l){let d=Promise.resolve();if(i&&i.length>0){let h=function(F){return Promise.all(F.map(C=>Promise.resolve(C).then(D=>({status:"fulfilled",value:D}),D=>({status:"rejected",reason:D}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),x=(g==null?void 0:g.nonce)||(g==null?void 0:g.getAttribute("nonce"));d=h(i.map(F=>{if(F=Fx(F),F in sh)return;sh[F]=!0;const C=F.endsWith(".css"),D=C?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${F}"]${D}`))return;const z=document.createElement("link");if(z.rel=C?"stylesheet":Ox,C||(z.as="script"),z.crossOrigin="",z.href=F,x&&z.setAttribute("nonce",x),document.head.appendChild(z),C)return new Promise((X,oe)=>{z.addEventListener("load",X),z.addEventListener("error",()=>oe(new Error(`Unable to preload CSS for ${F}`)))})}))}function p(h){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=h,window.dispatchEvent(g),!g.defaultPrevented)throw h}return d.then(h=>{for(const g of h||[])g.status==="rejected"&&p(g.reason);return s().catch(p)})};var yt="-ms-",ua="-moz-",lt="-webkit-",mm="comm",ql="rule",vd="decl",Dx="@import",Bx="@namespace",gm="@keyframes",Hx="@layer",xm=Math.abs,wd=String.fromCharCode,td=Object.assign;function Ux(e,s){return Bt(e,0)^45?(((s<<2^Bt(e,0))<<2^Bt(e,1))<<2^Bt(e,2))<<2^Bt(e,3):0}function ym(e){return e.trim()}function hs(e,s){return(e=s.exec(e))?e[0]:e}function qe(e,s,i){return e.replace(s,i)}function Nl(e,s,i){return e.indexOf(s,i)}function Bt(e,s){return e.charCodeAt(s)|0}function xo(e,s,i){return e.slice(s,i)}function kr(e){return e.length}function bm(e){return e.length}function sa(e,s){return s.push(e),e}function Wx(e,s){return e.map(s).join("")}function oh(e,s){return e.filter(function(i){return!hs(i,s)})}var Kl=1,di=1,vm=0,rr=0,Mt=0,hi="";function Yl(e,s,i,l,d,p,h,g){return{value:e,root:s,parent:i,type:l,props:d,children:p,line:Kl,column:di,length:h,return:"",siblings:g}}function Ms(e,s){return td(Yl("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},s)}function Xo(e){for(;e.root;)e=Ms(e.root,{children:[e]});sa(e,e.siblings)}function Vx(){return Mt}function Gx(){return Mt=rr>0?Bt(hi,--rr):0,di--,Mt===10&&(di=1,Kl--),Mt}function Er(){return Mt=rr<vm?Bt(hi,rr++):0,di++,Mt===10&&(di=1,Kl++),Mt}function Ls(){return Bt(hi,rr)}function _l(){return rr}function Ql(e,s){return xo(hi,e,s)}function fa(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function qx(e){return Kl=di=1,vm=kr(hi=e),rr=0,[]}function Kx(e){return hi="",e}function _u(e){return ym(Ql(rr-1,nd(e===91?e+2:e===40?e+1:e)))}function Yx(e){for(;(Mt=Ls())&&Mt<33;)Er();return fa(e)>2||fa(Mt)>3?"":" "}function Qx(e,s){for(;--s&&Er()&&!(Mt<48||Mt>102||Mt>57&&Mt<65||Mt>70&&Mt<97););return Ql(e,_l()+(s<6&&Ls()==32&&Er()==32))}function nd(e){for(;Er();)switch(Mt){case e:return rr;case 34:case 39:e!==34&&e!==39&&nd(Mt);break;case 40:e===41&&nd(e);break;case 92:Er();break}return rr}function Xx(e,s){for(;Er()&&e+Mt!==57;)if(e+Mt===84&&Ls()===47)break;return"/*"+Ql(s,rr-1)+"*"+wd(e===47?e:Er())}function Jx(e){for(;!fa(Ls());)Er();return Ql(e,rr)}function Zx(e){return Kx(El("",null,null,null,[""],e=qx(e),0,[0],e))}function El(e,s,i,l,d,p,h,g,x){for(var F=0,C=0,D=h,z=0,X=0,oe=0,se=1,B=1,W=1,E=0,R="",de=d,K=p,he=l,ie=R;B;)switch(oe=E,E=Er()){case 40:if(oe!=108&&Bt(ie,D-1)==58){Nl(ie+=qe(_u(E),"&","&\f"),"&\f",xm(F?g[F-1]:0))!=-1&&(W=-1);break}case 34:case 39:case 91:ie+=_u(E);break;case 9:case 10:case 13:case 32:ie+=Yx(oe);break;case 92:ie+=Qx(_l()-1,7);continue;case 47:switch(Ls()){case 42:case 47:sa(e0(Xx(Er(),_l()),s,i,x),x),(fa(oe||1)==5||fa(Ls()||1)==5)&&kr(ie)&&xo(ie,-1,void 0)!==" "&&(ie+=" ");break;default:ie+="/"}break;case 123*se:g[F++]=kr(ie)*W;case 125*se:case 59:case 0:switch(E){case 0:case 125:B=0;case 59+C:W==-1&&(ie=qe(ie,/\f/g,"")),X>0&&(kr(ie)-D||se===0&&oe===47)&&sa(X>32?ah(ie+";",l,i,D-1,x):ah(qe(ie," ","")+";",l,i,D-2,x),x);break;case 59:ie+=";";default:if(sa(he=ih(ie,s,i,F,C,d,g,R,de=[],K=[],D,p),p),E===123)if(C===0)El(ie,s,he,he,de,p,D,g,K);else{switch(z){case 99:if(Bt(ie,3)===110)break;case 108:if(Bt(ie,2)===97)break;default:C=0;case 100:case 109:case 115:}C?El(e,he,he,l&&sa(ih(e,he,he,0,0,d,g,R,d,de=[],D,K),K),d,K,D,g,l?de:K):El(ie,he,he,he,[""],K,0,g,K)}}F=C=X=0,se=W=1,R=ie="",D=h;break;case 58:D=1+kr(ie),X=oe;default:if(se<1){if(E==123)--se;else if(E==125&&se++==0&&Gx()==125)continue}switch(ie+=wd(E),E*se){case 38:W=C>0?1:(ie+="\f",-1);break;case 44:g[F++]=(kr(ie)-1)*W,W=1;break;case 64:Ls()===45&&(ie+=_u(Er())),z=Ls(),C=D=kr(R=ie+=Jx(_l())),E++;break;case 45:oe===45&&kr(ie)==2&&(se=0)}}return p}function ih(e,s,i,l,d,p,h,g,x,F,C,D){for(var z=d-1,X=d===0?p:[""],oe=bm(X),se=0,B=0,W=0;se<l;++se)for(var E=0,R=xo(e,z+1,z=xm(B=h[se])),de=e;E<oe;++E)(de=ym(B>0?X[E]+" "+R:qe(R,/&\f/g,X[E])))&&(x[W++]=de);return Yl(e,s,i,d===0?ql:g,x,F,C,D)}function e0(e,s,i,l){return Yl(e,s,i,mm,wd(Vx()),xo(e,2,-2),0,l)}function ah(e,s,i,l,d){return Yl(e,s,i,vd,xo(e,0,l),xo(e,l+1,-1),l,d)}function wm(e,s,i){switch(Ux(e,s)){case 5103:return lt+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return lt+e+e;case 4855:return lt+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return ua+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return lt+e+ua+e+yt+e+e;case 5936:switch(Bt(e,s+11)){case 114:return lt+e+yt+qe(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return lt+e+yt+qe(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return lt+e+yt+qe(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return lt+e+yt+e+e;case 6165:return lt+e+yt+"flex-"+e+e;case 5187:return lt+e+qe(e,/(\w+).+(:[^]+)/,lt+"box-$1$2"+yt+"flex-$1$2")+e;case 5443:return lt+e+yt+"flex-item-"+qe(e,/flex-|-self/g,"")+(hs(e,/flex-|baseline/)?"":yt+"grid-row-"+qe(e,/flex-|-self/g,""))+e;case 4675:return lt+e+yt+"flex-line-pack"+qe(e,/align-content|flex-|-self/g,"")+e;case 5548:return lt+e+yt+qe(e,"shrink","negative")+e;case 5292:return lt+e+yt+qe(e,"basis","preferred-size")+e;case 6060:return lt+"box-"+qe(e,"-grow","")+lt+e+yt+qe(e,"grow","positive")+e;case 4554:return lt+qe(e,/([^-])(transform)/g,"$1"+lt+"$2")+e;case 6187:return qe(qe(qe(e,/(zoom-|grab)/,lt+"$1"),/(image-set)/,lt+"$1"),e,"")+e;case 5495:case 3959:return qe(e,/(image-set\([^]*)/,lt+"$1$`$1");case 4968:return qe(qe(e,/(.+:)(flex-)?(.*)/,lt+"box-pack:$3"+yt+"flex-pack:$3"),/space-between/,"justify")+lt+e+e;case 4200:if(!hs(e,/flex-|baseline/))return yt+"grid-column-align"+xo(e,s)+e;break;case 2592:case 3360:return yt+qe(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return s=d,hs(l.props,/grid-\w+-end/)})?~Nl(e+(i=i[s].value),"span",0)?e:yt+qe(e,"-start","")+e+yt+"grid-row-span:"+(~Nl(i,"span",0)?hs(i,/\d+/):+hs(i,/\d+/)-+hs(e,/\d+/))+";":yt+qe(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return hs(l.props,/grid-\w+-start/)})?e:yt+qe(qe(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return qe(e,/(.+)-inline(.+)/,lt+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(kr(e)-1-s>6)switch(Bt(e,s+1)){case 109:if(Bt(e,s+4)!==45)break;case 102:return qe(e,/(.+:)(.+)-([^]+)/,"$1"+lt+"$2-$3$1"+ua+(Bt(e,s+3)==108?"$3":"$2-$3"))+e;case 115:return~Nl(e,"stretch",0)?wm(qe(e,"stretch","fill-available"),s,i)+e:e}break;case 5152:case 5920:return qe(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,p,h,g,x,F){return yt+d+":"+p+F+(h?yt+d+"-span:"+(g?x:+x-+p)+F:"")+e});case 4949:if(Bt(e,s+6)===121)return qe(e,":",":"+lt)+e;break;case 6444:switch(Bt(e,Bt(e,14)===45?18:11)){case 120:return qe(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+lt+(Bt(e,14)===45?"inline-":"")+"box$3$1"+lt+"$2$3$1"+yt+"$2box$3")+e;case 100:return qe(e,":",":"+yt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return qe(e,"scroll-","scroll-snap-")+e}return e}function Fl(e,s){for(var i="",l=0;l<e.length;l++)i+=s(e[l],l,e,s)||"";return i}function t0(e,s,i,l){switch(e.type){case Hx:if(e.children.length)break;case Dx:case Bx:case vd:return e.return=e.return||e.value;case mm:return"";case gm:return e.return=e.value+"{"+Fl(e.children,l)+"}";case ql:if(!kr(e.value=e.props.join(",")))return""}return kr(i=Fl(e.children,l))?e.return=e.value+"{"+i+"}":""}function n0(e){var s=bm(e);return function(i,l,d,p){for(var h="",g=0;g<s;g++)h+=e[g](i,l,d,p)||"";return h}}function r0(e){return function(s){s.root||(s=s.return)&&e(s)}}function s0(e,s,i,l){if(e.length>-1&&!e.return)switch(e.type){case vd:e.return=wm(e.value,e.length,i);return;case gm:return Fl([Ms(e,{value:qe(e.value,"@","@"+lt)})],l);case ql:if(e.length)return Wx(i=e.props,function(d){switch(hs(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Xo(Ms(e,{props:[qe(d,/:(read-\w+)/,":"+ua+"$1")]})),Xo(Ms(e,{props:[d]})),td(e,{props:oh(i,l)});break;case"::placeholder":Xo(Ms(e,{props:[qe(d,/:(plac\w+)/,":"+lt+"input-$1")]})),Xo(Ms(e,{props:[qe(d,/:(plac\w+)/,":"+ua+"$1")]})),Xo(Ms(e,{props:[qe(d,/:(plac\w+)/,yt+"input-$1")]})),Xo(Ms(e,{props:[d]})),td(e,{props:oh(i,l)});break}return""})}}var li={};function ms(e,...s){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${s.length>0?` Args: ${s.join(", ")}`:""}`)}var Eu,Cu;const pi=typeof process<"u"&&li!==void 0&&(li.REACT_APP_SC_ATTR||li.SC_ATTR)||"data-styled",Sm="active",jm="data-styled-version",Xl="6.6.0",Sd=`/*!sc*/
`,da=typeof window<"u"&&typeof document<"u";if(!Qt.createContext)throw ms(19);function lh(e){if(typeof process<"u"&&li!==void 0){const s=li[e];if(s!==void 0&&s!=="")return s!=="false"}}const o0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Cu=(Eu=lh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Eu!==void 0?Eu:lh("SC_DISABLE_SPEEDY"))!==null&&Cu!==void 0?Cu:typeof process<"u"&&li!==void 0&&!1),km="sc-keyframes-",i0={};let Cl=new Map,Dl=new Map,$l=1;const oa=e=>{if(Cl.has(e))return Cl.get(e);for(;Dl.has($l);)$l++;const s=$l++;return Cl.set(e,s),Dl.set(s,e),s},a0=e=>Dl.get(e),l0=(e,s)=>{$l=s+1,Cl.set(e,s),Dl.set(s,e)},jd=Object.freeze([]),fi=Object.freeze({});function Nm(e,s,i=fi){return e.theme!==i.theme&&e.theme||s||i.theme}const c0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,u0=/(^-|-$)/g;function _m(e){return e.replace(c0,"-").replace(u0,"")}const d0=/(a)(d)/gi,ch=e=>String.fromCharCode(e+(e>25?39:97));function kd(e){let s,i="";for(s=Math.abs(e);s>52;s=s/52|0)i=ch(s%52)+i;return(ch(s%52)+i).replace(d0,"$1-$2")}const rd=5381,mo=(e,s)=>{let i=s.length;for(;i;)e=33*e^s.charCodeAt(--i);return e},Em=e=>mo(rd,e);function Nd(e){return kd(Em(e)>>>0)}function p0(e){return e.displayName||e.name||"Component"}function sd(e){return typeof e=="string"&&!0}function f0(e){return sd(e)?`styled.${e}`:`Styled(${p0(e)})`}const Cm=Symbol.for("react.memo"),h0=Symbol.for("react.forward_ref"),m0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},g0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},$m={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},x0={[h0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Cm]:$m};function uh(e){return("type"in(s=e)&&s.type.$$typeof)===Cm?$m:"$$typeof"in e?x0[e.$$typeof]:m0;var s}const y0=Object.defineProperty,b0=Object.getOwnPropertyNames,v0=Object.getOwnPropertySymbols,w0=Object.getOwnPropertyDescriptor,S0=Object.getPrototypeOf,j0=Object.prototype;function Rm(e,s,i){if(typeof s!="string"){const l=S0(s);l&&l!==j0&&Rm(e,l,i);const d=b0(s).concat(v0(s)),p=uh(e),h=uh(s);for(let g=0;g<d.length;++g){const x=d[g];if(!(x in g0||i&&i[x]||h&&x in h||p&&x in p)){const F=w0(s,x);try{y0(e,x,F)}catch{}}}}return e}function mi(e){return typeof e=="function"}const k0=Symbol.for("react.forward_ref");function _d(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===k0&&"styledComponentId"in e}function ia(e,s){return e&&s?e+" "+s:e||s||""}function Bl(e,s){return e.join("")}function ha(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function od(e,s,i=!1){if(!i&&!ha(e)&&!Array.isArray(e))return s;if(Array.isArray(s))for(let l=0;l<s.length;l++)e[l]=od(e[l],s[l]);else if(ha(s))for(const l in s)e[l]=od(e[l],s[l]);return e}function Ed(e,s){Object.defineProperty(e,"toString",{value:s})}const N0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let s=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)s+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)s-=this.groupSizes[i];return this._cGroup=e,this._cIndex=s,s}insertRules(e,s){if(e>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let h=p;for(;e>=h;)if(h<<=1,h<0)throw ms(16,`${e}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let g=p;g<h;g++)this.groupSizes[g]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,p=s.length;d<p;d++)this.tag.insertRule(i,s[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const s=this.groupSizes[e],i=this.indexOfGroup(e),l=i+s;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);s>0&&this._cGroup>e&&(this._cIndex-=s)}}getGroup(e){let s="";if(e>=this.length||this.groupSizes[e]===0)return s;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let p=l;p<d;p++)s+=this.tag.getRule(p)+Sd;return s}},_0=`style[${pi}][${jm}="${Xl}"]`,E0=new RegExp(`^${pi}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),dh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,id=e=>{if(!e)return document;if(dh(e))return e;if("getRootNode"in e){const s=e.getRootNode();if(dh(s))return s}return document},C0=(e,s,i)=>{const l=i.split(",");let d;for(let p=0,h=l.length;p<h;p++)(d=l[p])&&e.registerName(s,d)},$0=(e,s)=>{var i;const l=((i=s.textContent)!==null&&i!==void 0?i:"").split(Sd),d=[];for(let p=0,h=l.length;p<h;p++){const g=l[p].trim();if(!g)continue;const x=g.match(E0);if(x){const F=0|parseInt(x[1],10),C=x[2];F!==0&&(l0(C,F),C0(e,C,x[3]),e.getTag().insertRules(F,d)),d.length=0}else d.push(g)}},$u=e=>{const i=id(e.options.target).querySelectorAll(_0);for(let l=0,d=i.length;l<d;l++){const p=i[l];p&&p.getAttribute(pi)!==Sm&&($0(e,p),p.parentNode&&p.parentNode.removeChild(p))}};let Wi=!1;function R0(){if(Wi!==!1)return Wi;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Wi=e.nonce||e.getAttribute("content")||void 0;const s=document.head.querySelector('meta[name="sc-nonce"]');if(s)return Wi=s.getAttribute("content")||void 0}return Wi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Im=(e,s)=>{if(typeof document>"u")throw ms(20);const i=document.head,l=e||i,d=document.createElement("style"),p=(x=>{const F=Array.from(x.querySelectorAll(`style[${pi}]`));return F[F.length-1]})(l),h=p!==void 0?p.nextSibling:null;d.setAttribute(pi,Sm),d.setAttribute(jm,Xl);const g=s||R0();return g&&d.setAttribute("nonce",g),l.insertBefore(d,h),d},I0=class{constructor(e,s){this.element=Im(e,s),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,h=d.length;p<h;p++){const g=d[p];if(g.ownerNode===i)return g}throw ms(17)})(this.element),this.length=0}insertRule(e,s){try{return this.sheet.insertRule(s,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const s=this.sheet.cssRules[e];return s&&s.cssText?s.cssText:""}},A0=class{constructor(e,s){this.element=Im(e,s),this.nodes=this.element.childNodes,this.length=0}insertRule(e,s){if(e<=this.length&&e>=0){const i=document.createTextNode(s);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let ph=da;const T0={isServer:!da,useCSSOMInjection:!o0};class ga{static registerId(s){return oa(s)}constructor(s=fi,i={},l){this.options=Object.assign(Object.assign({},T0),s),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!s.isServer,!this.server&&da&&ph&&(ph=!1,$u(this)),Ed(this,()=>(d=>{const p=d.getTag(),{length:h}=p;let g="";for(let x=0;x<h;x++){const F=a0(x);if(F===void 0)continue;const C=d.names.get(F);if(C===void 0||!C.size)continue;const D=p.getGroup(x);if(D.length===0)continue;const z=pi+".g"+x+'[id="'+F+'"]';let X="";for(const oe of C)oe.length>0&&(X+=oe+",");g+=D+z+'{content:"'+X+'"}'+Sd}return g})(this))}rehydrate(){!this.server&&da&&$u(this)}reconstructWithOptions(s,i=!0){const l=new ga(Object.assign(Object.assign({},this.options),s),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&da&&s.target!==this.options.target&&id(this.options.target)!==id(s.target)&&$u(l),l}allocateGSInstance(s){return this.gs[s]=(this.gs[s]||0)+1}getTag(){return this.tag||(this.tag=(s=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new I0(l,d):new A0(l,d))(this.options),new N0(s)));var s}hasNameForId(s,i){var l,d;return(d=(l=this.names.get(s))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(s,i){oa(s),s.startsWith(km)&&this.keyframeIds.add(s);const l=this.names.get(s);l?l.add(i):this.names.set(s,new Set([i]))}insertRules(s,i,l){this.registerName(s,i),this.getTag().insertRules(oa(s),l)}clearNames(s){this.names.has(s)&&this.names.get(s).clear()}clearRules(s){this.getTag().clearGroup(oa(s)),this.clearNames(s)}clearTag(){this.tag=void 0}}const Am=new WeakSet,P0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function M0(e,s){return s==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||e in P0||e.startsWith("--")?String(s).trim():s+"px"}const ho=47;function fh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let s="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);s+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return s.startsWith("ms-")?"-"+s:s}const Tm=Symbol.for("sc-keyframes");function z0(e){return typeof e=="object"&&e!==null&&Tm in e}function Pm(e){return mi(e)&&!(e.prototype&&e.prototype.isReactComponent)}const Mm=e=>e==null||e===!1||e==="",L0=Symbol.for("react.client.reference");function hh(e){return e.$$typeof===L0}function zm(e,s){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!Mm(l)&&(Array.isArray(l)&&Am.has(l)||mi(l)?s.push(fh(i)+":",l,";"):ha(l)?(s.push(i+" {"),zm(l,s),s.push("}")):s.push(fh(i)+": "+M0(i,l)+";"))}}function Os(e,s,i,l,d=[]){if(Mm(e))return d;const p=typeof e;if(p==="string")return d.push(e),d;if(p==="function"){if(hh(e))return d;if(Pm(e)&&s){const h=e(s);return Os(h,s,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let h=0;h<e.length;h++)Os(e[h],s,i,l,d);return d}return _d(e)?(d.push(`.${e.styledComponentId}`),d):z0(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):hh(e)?d:ha(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(zm(e,d),d):(d.push(e.toString()),d)}const O0=Em(Xl);class F0{constructor(s,i,l){this.rules=s,this.componentId=i,this.baseHash=mo(O0,i),this.baseStyle=l,ga.registerId(i)}generateAndInjectStyles(s,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(s,i,l):"";{let p="";for(let h=0;h<this.rules.length;h++){const g=this.rules[h];if(typeof g=="string")p+=g;else if(g)if(Pm(g)){const x=g(s);typeof x=="string"?p+=x:x!=null&&x!==!1&&(p+=Bl(Os(x,s,i,l)))}else p+=Bl(Os(g,s,i,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+p:p;let g=this.dynamicNameCache.get(h);if(!g){if(g=kd(mo(mo(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const x=this.dynamicNameCache.keys().next().value;x!==void 0&&this.dynamicNameCache.delete(x)}this.dynamicNameCache.set(h,g)}if(!i.hasNameForId(this.componentId,g)){const x=l(p,"."+g,void 0,this.componentId);i.insertRules(this.componentId,g,x)}d=ia(d,g)}}return d}}const D0=/&/g;function Lm(e,s){let i=0;for(;--s>=0&&e.charCodeAt(s)===92;)i++;return!(1&~i)}function Ru(e){const s=e.length;let i="",l=0,d=0,p=0,h=!1,g=!1;for(let x=0;x<s;x++){const F=e.charCodeAt(x);if(p!==0||h||F!==ho||e.charCodeAt(x+1)!==42)if(h)F===42&&e.charCodeAt(x+1)===ho&&(h=!1,x++);else if(F!==34&&F!==39||Lm(e,x)){if(p===0)if(F===123)d++;else if(F===125){if(d--,d<0){g=!0;let C=x+1;for(;C<s;){const D=e.charCodeAt(C);if(D===59||D===10)break;C++}C<s&&e.charCodeAt(C)===59&&C++,d=0,x=C-1,l=C;continue}d===0&&(i+=e.substring(l,x+1),l=x+1)}else F===59&&d===0&&(i+=e.substring(l,x+1),l=x+1)}else p===0?p=F:p===F&&(p=0);else h=!0,x++}return g||d!==0||p!==0?(l<s&&d===0&&p===0&&(i+=e.substring(l)),i):e}function Om(e,s){const i=s+" ",l=","+i;for(let d=0;d<e.length;d++){const p=e[d];if(p.type==="rule"){p.value=(i+p.value).replaceAll(",",l);const h=p.props,g=[];for(let x=0;x<h.length;x++)g[x]=i+h[x];p.props=g}Array.isArray(p.children)&&p.type!=="@keyframes"&&Om(p.children,s)}return e}function B0({options:e=fi,plugins:s=jd}=fi){let i,l,d;const p=(z,X,oe)=>oe.startsWith(l)&&oe.endsWith(l)&&oe.replaceAll(l,"").length>0?`.${i}`:z,h=s.slice();h.push(z=>{z.type===ql&&z.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),z.props[0]=z.props[0].replace(D0,l).replace(d,p))}),e.prefix&&h.push(s0),h.push(t0);let g=[];const x=n0(h.concat(r0(z=>g.push(z)))),F=(z,X="",oe="",se="&")=>{i=se,l=X,d=void 0;const B=(function(E){const R=E.indexOf("//")!==-1,de=E.indexOf("}")!==-1;if(!R&&!de)return E;if(!R)return Ru(E);const K=E.length;let he="",ie=0,ve=0,y=0,je=0,Ae=0,ee=!1;for(;ve<K;){const G=E.charCodeAt(ve);if(G!==34&&G!==39||Lm(E,ve))if(y===0)if(G===ho&&ve+1<K&&E.charCodeAt(ve+1)===42){for(ve+=2;ve+1<K&&(E.charCodeAt(ve)!==42||E.charCodeAt(ve+1)!==ho);)ve++;ve+=2}else if(G!==40)if(G!==41)if(je>0)ve++;else if(G===42&&ve+1<K&&E.charCodeAt(ve+1)===ho)he+=E.substring(ie,ve),ve+=2,ie=ve,ee=!0;else if(G===ho&&ve+1<K&&E.charCodeAt(ve+1)===ho){for(he+=E.substring(ie,ve);ve<K&&E.charCodeAt(ve)!==10;)ve++;ie=ve,ee=!0}else G===123?Ae++:G===125&&Ae--,ve++;else je>0&&je--,ve++;else je++,ve++;else ve++;else y===0?y=G:y===G&&(y=0),ve++}return ee?(ie<K&&(he+=E.substring(ie)),Ae===0?he:Ru(he)):Ae===0?E:Ru(E)})(z);let W=Zx(oe||X?oe+" "+X+" { "+B+" }":B);return e.namespace&&(W=Om(W,e.namespace)),g=[],Fl(W,x),g},C=e;let D=rd;for(let z=0;z<s.length;z++)s[z].name||ms(15),D=mo(D,s[z].name);return C!=null&&C.namespace&&(D=mo(D,C.namespace)),C!=null&&C.prefix&&(D=mo(D,"p")),F.hash=D!==rd?D.toString():"",F}const H0=new ga,ad=B0(),Fm=Qt.createContext({shouldForwardProp:void 0,styleSheet:H0,stylis:ad,stylisPlugins:void 0});Fm.Consumer;function Dm(){return Qt.useContext(Fm)}const ma=Qt.createContext(void 0);ma.Consumer;function Rl(e){const s=Qt.useContext(ma),i=Qt.useMemo(()=>(function(l,d){if(!l)throw ms(14);if(mi(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw ms(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,s),[e.theme,s]);return e.children?Qt.createElement(ma.Provider,{value:i},e.children):null}const Iu={};function U0(e,s){const i=typeof e!="string"?"sc":_m(e);Iu[i]=(Iu[i]||0)+1;const l=i+"-"+Nd(Xl+i+Iu[i]);return s?s+"-"+l:l}function W0(e,s,i){const l=_d(e),d=e,p=!sd(e),{attrs:h=jd,componentId:g=U0(s.displayName,s.parentComponentId),displayName:x=f0(e)}=s,F=s.displayName&&s.componentId?_m(s.displayName)+"-"+s.componentId:s.componentId||g,C=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:D}=s;if(l&&d.shouldForwardProp){const se=d.shouldForwardProp;if(s.shouldForwardProp){const B=s.shouldForwardProp;D=(W,E)=>se(W,E)&&B(W,E)}else D=se}const z=new F0(i,F,l?d.componentStyle:void 0);function X(se,B){return(function(W,E,R){const{attrs:de,componentStyle:K,defaultProps:he,foldedComponentIds:ie,styledComponentId:ve,target:y}=W,je=Qt.useContext(ma),Ae=Dm(),ee=W.shouldForwardProp||Ae.shouldForwardProp,G=Nm(E,je,he)||fi,[ue,Te]=(function(S,O,ke){const pe=Object.assign(Object.assign({},O),{className:void 0,theme:ke});let Me=null;const q=S.length>1;for(let re=0;re<S.length;re++){const ye=S[re],Pe=mi(ye)?ye(q?Object.assign({},pe):pe):ye;for(const P in Pe)P==="className"?pe.className=ia(pe.className,Pe[P]):P==="style"?pe.style=Object.assign(Object.assign({},pe.style),Pe[P]):Pe[P]===void 0?P in pe&&(pe[P]!==void 0&&(Me||(Me=[])).push(P),pe[P]=void 0):pe[P]=Pe[P]}return"className"in O&&typeof O.className=="string"&&(pe.className=ia(pe.className,O.className)),[pe,Me]})(de,E,G),Ee=K.generateAndInjectStyles(ue,Ae.styleSheet,Ae.stylis),we=ue.as||y,A=sd(we),H=(function(S,O,ke,pe,Me,q){const re={};for(const ye in S)ye[0]==="$"||ye==="as"||ye==="theme"&&S.theme===ke||(ye==="forwardedAs"?S.forwardedAs!==void 0&&(re.as=S.forwardedAs):S[ye]===void 0?ye==="className"||Me||q!==null&&q.indexOf(ye)!==-1||pe&&!pe(ye,O)||(re[ye]=void 0):pe&&!pe(ye,O)||(re[ye]=S[ye]));return re})(ue,we,G,ee,A,Te);let Y=ia(ie,ve);return Ee&&(Y+=" "+Ee),ue.className&&(Y+=" "+ue.className),H[A&&we.includes("-")?"class":"className"]=Y,R&&(H.ref=R),w.createElement(we,H)})(oe,se,B)}X.displayName=x;let oe=Qt.forwardRef(X);return oe.attrs=C,oe.componentStyle=z,oe.displayName=x,oe.shouldForwardProp=D,oe.foldedComponentIds=l?ia(d.foldedComponentIds,d.styledComponentId):"",oe.styledComponentId=F,oe.target=l?d.target:e,Object.defineProperty(oe,"defaultProps",{get(){return this._foldedDefaultProps},set(se){this._foldedDefaultProps=l?(function(B,...W){for(const E of W)od(B,E,!0);return B})({},d.defaultProps,se):se}}),Ed(oe,()=>`.${oe.styledComponentId}`),p&&Rm(oe,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),oe}var V0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function mh(e,s){const i=[e[0]];for(let l=0,d=s.length;l<d;l+=1)i.push(s[l],e[l+1]);return i}const gh=e=>(Am.add(e),e);function Cd(e,...s){if(mi(e)||ha(e))return gh(Os(mh(jd,[e,...s])));const i=e;return s.length===0&&i.length===1&&typeof i[0]=="string"?Os(i):gh(Os(mh(i,s)))}function ld(e,s,i=fi){if(!s)throw ms(1,s);const l=(d,...p)=>e(s,i,Cd(d,...p));return l.attrs=d=>ld(e,s,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>ld(e,s,Object.assign(Object.assign({},i),d)),l}const Bm=e=>ld(W0,e),N=Bm;V0.forEach(e=>{N[e]=Bm(e)});class G0{constructor(s,i){this.instanceRules=new Map,this.rules=s,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const p=l[d];if(mi(p)&&!_d(p))return!1}return!0})(s),ga.registerId(this.componentId)}removeStyles(s,i){this.instanceRules.delete(s),this.rebuildGroup(i)}renderStyles(s,i,l,d){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+s))this.instanceRules.has(s)||this.computeRules(s,i,l,d);else{const g=this.computeRules(s,i,l,d);l.insertRules(p,g.name,g.rules)}return}const h=this.instanceRules.get(s);if(this.computeRules(s,i,l,d),!l.server&&h){const g=h.rules,x=this.instanceRules.get(s).rules;if(g.length===x.length){let F=!0;for(let C=0;C<g.length;C++)if(g[C]!==x[C]){F=!1;break}if(F)return}}this.rebuildGroup(l)}computeRules(s,i,l,d){const p=Bl(Os(this.rules,i,l,d)),h={name:this.componentId+s,rules:d(p,"")};return this.instanceRules.set(s,h),h}rebuildGroup(s){const i=this.componentId;s.clearRules(i);for(const l of this.instanceRules.values())s.insertRules(i,l.name,l.rules)}}function q0(e,...s){const i=Cd(e,...s),l=`sc-global-${Nd(JSON.stringify(i))}`,d=new G0(i,l),p=g=>{const x=Dm(),F=Qt.useContext(ma);let C;{const D=Qt.useRef(null);D.current===null&&(D.current=x.styleSheet.allocateGSInstance(l)),C=D.current}x.styleSheet.server&&h(C,g,x.styleSheet,F,x.stylis);{const D=d.isStatic?[C,x.styleSheet,d]:[C,g,x.styleSheet,F,x.stylis,d],z=Qt.useRef(d);Qt.useLayoutEffect(()=>{x.styleSheet.server||(z.current!==d&&(x.styleSheet.clearRules(l),z.current=d),h(C,g,x.styleSheet,F,x.stylis))},D),Qt.useLayoutEffect(()=>()=>{x.styleSheet.server||d.removeStyles(C,x.styleSheet)},[C,x.styleSheet,d])}return x.styleSheet.server&&d.instanceRules.delete(C),null};function h(g,x,F,C,D){if(d.isStatic)d.renderStyles(g,i0,F,D);else{const z=Object.assign(Object.assign({},x),{theme:Nm(x,C,p.defaultProps)});d.renderStyles(g,z,F,D)}}return Qt.memo(p)}var Hm;class K0{constructor(s,i){this[Hm]=!0,this.inject=(l,d=ad)=>{const p=this.getName(d);if(!l.hasNameForId(this.id,p)){const h=d(this.rules,p,"@keyframes");l.insertRules(this.id,p,h)}},this.name=s,this.id=km+s,this.rules=i,oa(this.id),Ed(this,()=>{throw ms(12,String(this.name))})}getName(s=ad){return s.hash?this.name+kd(+s.hash>>>0):this.name}}function xa(e,...s){const i=Bl(Cd(e,...s)),l=Nd(i);return new K0(l,i)}Hm=Tm;const me={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},Y0={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function $d(e,s="2.3.0"){if(!e||typeof e!="string")return!1;const i=p=>{const h=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=i(e),d=i(s);if(!l||!d)return!1;for(let p=0;p<3;p+=1){if(l[p]<d[p])return!0;if(l[p]>d[p])return!1}return!1}const Q0=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function ge(e){if(!e||typeof e!="string")return e||"";if(!Q0.test(e))return e;try{const s=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const d=e.charCodeAt(l);if(d>255)return e;s[l]=d&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(s);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Il=q0`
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
`,Wr=Object.create(null);Wr.open="0";Wr.close="1";Wr.ping="2";Wr.pong="3";Wr.message="4";Wr.upgrade="5";Wr.noop="6";const Al=Object.create(null);Object.keys(Wr).forEach(e=>{Al[Wr[e]]=e});const cd={type:"error",data:"parser error"},Um=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Wm=typeof ArrayBuffer=="function",Vm=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,Rd=({type:e,data:s},i,l)=>Um&&s instanceof Blob?i?l(s):xh(s,l):Wm&&(s instanceof ArrayBuffer||Vm(s))?i?l(s):xh(new Blob([s]),l):l(Wr[e]+(s||"")),xh=(e,s)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];s("b"+(l||""))},i.readAsDataURL(e)};function yh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let Au;function X0(e,s){if(Um&&e.data instanceof Blob)return e.data.arrayBuffer().then(yh).then(s);if(Wm&&(e.data instanceof ArrayBuffer||Vm(e.data)))return s(yh(e.data));Rd(e,!1,i=>{Au||(Au=new TextEncoder),s(Au.encode(i))})}const bh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",aa=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<bh.length;e++)aa[bh.charCodeAt(e)]=e;const J0=e=>{let s=e.length*.75,i=e.length,l,d=0,p,h,g,x;e[e.length-1]==="="&&(s--,e[e.length-2]==="="&&s--);const F=new ArrayBuffer(s),C=new Uint8Array(F);for(l=0;l<i;l+=4)p=aa[e.charCodeAt(l)],h=aa[e.charCodeAt(l+1)],g=aa[e.charCodeAt(l+2)],x=aa[e.charCodeAt(l+3)],C[d++]=p<<2|h>>4,C[d++]=(h&15)<<4|g>>2,C[d++]=(g&3)<<6|x&63;return F},Z0=typeof ArrayBuffer=="function",Id=(e,s)=>{if(typeof e!="string")return{type:"message",data:Gm(e,s)};const i=e.charAt(0);return i==="b"?{type:"message",data:ey(e.substring(1),s)}:Al[i]?e.length>1?{type:Al[i],data:e.substring(1)}:{type:Al[i]}:cd},ey=(e,s)=>{if(Z0){const i=J0(e);return Gm(i,s)}else return{base64:!0,data:e}},Gm=(e,s)=>{switch(s){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},qm="",ty=(e,s)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((p,h)=>{Rd(p,!1,g=>{l[h]=g,++d===i&&s(l.join(qm))})})},ny=(e,s)=>{const i=e.split(qm),l=[];for(let d=0;d<i.length;d++){const p=Id(i[d],s);if(l.push(p),p.type==="error")break}return l};function ry(){return new TransformStream({transform(e,s){X0(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),s.enqueue(d),s.enqueue(i)})}})}let Tu;function hl(e){return e.reduce((s,i)=>s+i.length,0)}function ml(e,s){if(e[0].length===s)return e.shift();const i=new Uint8Array(s);let l=0;for(let d=0;d<s;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function sy(e,s){Tu||(Tu=new TextDecoder);const i=[];let l=0,d=-1,p=!1;return new TransformStream({transform(h,g){for(i.push(h);;){if(l===0){if(hl(i)<1)break;const x=ml(i,1);p=(x[0]&128)===128,d=x[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(hl(i)<2)break;const x=ml(i,2);d=new DataView(x.buffer,x.byteOffset,x.length).getUint16(0),l=3}else if(l===2){if(hl(i)<8)break;const x=ml(i,8),F=new DataView(x.buffer,x.byteOffset,x.length),C=F.getUint32(0);if(C>Math.pow(2,21)-1){g.enqueue(cd);break}d=C*Math.pow(2,32)+F.getUint32(4),l=3}else{if(hl(i)<d)break;const x=ml(i,d);g.enqueue(Id(p?x:Tu.decode(x),s)),l=0}if(d===0||d>e){g.enqueue(cd);break}}}})}const Km=4;function zt(e){if(e)return oy(e)}function oy(e){for(var s in zt.prototype)e[s]=zt.prototype[s];return e}zt.prototype.on=zt.prototype.addEventListener=function(e,s){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(s),this};zt.prototype.once=function(e,s){function i(){this.off(e,i),s.apply(this,arguments)}return i.fn=s,this.on(e,i),this};zt.prototype.off=zt.prototype.removeListener=zt.prototype.removeAllListeners=zt.prototype.removeEventListener=function(e,s){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===s||l.fn===s){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};zt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var s=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)s[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,s)}return this};zt.prototype.emitReserved=zt.prototype.emit;zt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};zt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Jl=typeof Promise=="function"&&typeof Promise.resolve=="function"?s=>Promise.resolve().then(s):(s,i)=>i(s,0),nr=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),iy="arraybuffer";function Ym(e,...s){return s.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const ay=nr.setTimeout,ly=nr.clearTimeout;function Zl(e,s){s.useNativeTimers?(e.setTimeoutFn=ay.bind(nr),e.clearTimeoutFn=ly.bind(nr)):(e.setTimeoutFn=nr.setTimeout.bind(nr),e.clearTimeoutFn=nr.clearTimeout.bind(nr))}const cy=1.33;function uy(e){return typeof e=="string"?dy(e):Math.ceil((e.byteLength||e.size)*cy)}function dy(e){let s=0,i=0;for(let l=0,d=e.length;l<d;l++)s=e.charCodeAt(l),s<128?i+=1:s<2048?i+=2:s<55296||s>=57344?i+=3:(l++,i+=4);return i}function Qm(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function py(e){let s="";for(let i in e)e.hasOwnProperty(i)&&(s.length&&(s+="&"),s+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return s}function fy(e){let s={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let p=i[l].split("=");s[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return s}class hy extends Error{constructor(s,i,l){super(s),this.description=i,this.context=l,this.type="TransportError"}}class Ad extends zt{constructor(s){super(),this.writable=!1,Zl(this,s),this.opts=s,this.query=s.query,this.socket=s.socket,this.supportsBinary=!s.forceBase64}onError(s,i,l){return super.emitReserved("error",new hy(s,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(s){this.readyState==="open"&&this.write(s)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(s){const i=Id(s,this.socket.binaryType);this.onPacket(i)}onPacket(s){super.emitReserved("packet",s)}onClose(s){this.readyState="closed",super.emitReserved("close",s)}pause(s){}createUri(s,i={}){return s+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const s=this.opts.hostname;return s.indexOf(":")===-1?s:"["+s+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(s){const i=py(s);return i.length?"?"+i:""}}class my extends Ad{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(s){this.readyState="pausing";const i=()=>{this.readyState="paused",s()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(s){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};ny(s,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const s=()=>{this.write([{type:"close"}])};this.readyState==="open"?s():this.once("open",s)}write(s){this.writable=!1,ty(s,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const s=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=Qm()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(s,i)}}let Xm=!1;try{Xm=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const gy=Xm;function xy(){}class yy extends my{constructor(s){if(super(s),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&s.hostname!==location.hostname||l!==s.port}}doWrite(s,i){const l=this.request({method:"POST",data:s});l.on("success",i),l.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const s=this.request();s.on("data",this.onData.bind(this)),s.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=s}}class Ur extends zt{constructor(s,i,l){super(),this.createRequest=s,Zl(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var s;const i=Ym(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(s=this._opts.cookieJar)===null||s===void 0||s.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Ur.requestsCount++,Ur.requests[this._index]=this)}_onError(s){this.emitReserved("error",s,this._xhr),this._cleanup(!0)}_cleanup(s){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=xy,s)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Ur.requests[this._index],this._xhr=null}}_onLoad(){const s=this._xhr.responseText;s!==null&&(this.emitReserved("data",s),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Ur.requestsCount=0;Ur.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",vh);else if(typeof addEventListener=="function"){const e="onpagehide"in nr?"pagehide":"unload";addEventListener(e,vh,!1)}}function vh(){for(let e in Ur.requests)Ur.requests.hasOwnProperty(e)&&Ur.requests[e].abort()}const by=(function(){const e=Jm({xdomain:!1});return e&&e.responseType!==null})();class vy extends yy{constructor(s){super(s);const i=s&&s.forceBase64;this.supportsBinary=by&&!i}request(s={}){return Object.assign(s,{xd:this.xd},this.opts),new Ur(Jm,this.uri(),s)}}function Jm(e){const s=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!s||gy))return new XMLHttpRequest}catch{}if(!s)try{return new nr[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Zm=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class wy extends Ad{get name(){return"websocket"}doOpen(){const s=this.uri(),i=this.opts.protocols,l=Zm?{}:Ym(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(s,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=s=>this.onClose({description:"websocket connection closed",context:s}),this.ws.onmessage=s=>this.onData(s.data),this.ws.onerror=s=>this.onError("websocket error",s)}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;Rd(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}d&&Jl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const s=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=Qm()),this.supportsBinary||(i.b64=1),this.createUri(s,i)}}const Pu=nr.WebSocket||nr.MozWebSocket;class Sy extends wy{createSocket(s,i,l){return Zm?new Pu(s,i,l):i?new Pu(s,i):new Pu(s)}doWrite(s,i){this.ws.send(i)}}class jy extends Ad{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(s){return this.emitReserved("error",s)}this._transport.closed.then(()=>{this.onClose()}).catch(s=>{this.onError("webtransport error",s)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(s=>{const i=sy(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=s.readable.pipeThrough(i).getReader(),d=ry();d.readable.pipeTo(s.writable),this._writer=d.writable.getWriter();const p=()=>{l.read().then(({done:g,value:x})=>{g||(this.onPacket(x),p())}).catch(g=>{})};p();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;this._writer.write(l).then(()=>{d&&Jl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var s;(s=this._transport)===null||s===void 0||s.close()}}const ky={websocket:Sy,webtransport:jy,polling:vy},Ny=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,_y=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function ud(e){if(e.length>8e3)throw"URI too long";const s=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=Ny.exec(e||""),p={},h=14;for(;h--;)p[_y[h]]=d[h]||"";return i!=-1&&l!=-1&&(p.source=s,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Ey(p,p.path),p.queryKey=Cy(p,p.query),p}function Ey(e,s){const i=/\/{2,9}/g,l=s.replace(i,"/").split("/");return(s.slice(0,1)=="/"||s.length===0)&&l.splice(0,1),s.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Cy(e,s){const i={};return s.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,p){d&&(i[d]=p)}),i}const dd=typeof addEventListener=="function"&&typeof removeEventListener=="function",Tl=[];dd&&addEventListener("offline",()=>{Tl.forEach(e=>e())},!1);let eg=class oi extends zt{constructor(s,i={}){var l,d;if(super(),this.binaryType=iy,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,s&&typeof s=="object"&&(i=s,s=null),s){const p=ud(s);i.hostname=p.host,i.secure=p.protocol==="https"||p.protocol==="wss",i.port=p.port,p.query&&(i.query=p.query)}else i.host&&(i.hostname=ud(i.host).host);if(Zl(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(p=>{const h=p.prototype.name;this.transports.push(h),this._transportsByName[h]=p})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=ky),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=fy(this.opts.query)),dd&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Tl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(s){const i=Object.assign({},this.opts.query);i.EIO=Km,i.transport=s,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[s]);return new this._transportsByName[s](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const s=this.opts.rememberUpgrade&&oi.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(s);i.open(),this.setTransport(i)}setTransport(s){this.transport&&this.transport.removeAllListeners(),this.transport=s,s.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(s){let i=this.createTransport(s),l=!1;oi.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",D=>{if(!l)if(D.type==="pong"&&D.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;oi.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(C(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const z=new Error("probe error");z.transport=i.name,this.emitReserved("upgradeError",z)}}))};function p(){l||(l=!0,C(),i.close(),i=null)}const h=D=>{const z=new Error("probe error: "+D);z.transport=i.name,p(),this.emitReserved("upgradeError",z)};function g(){h("transport closed")}function x(){h("socket closed")}function F(D){i&&D.name!==i.name&&p()}const C=()=>{i.removeListener("open",d),i.removeListener("error",h),i.removeListener("close",g),this.off("close",x),this.off("upgrading",F)};i.once("open",d),i.once("error",h),i.once("close",g),this.once("close",x),this.once("upgrading",F),this._upgrades.indexOf("webtransport")!==-1&&s!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",oi.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let s=0;s<this._upgrades.length;s++)this._probe(this._upgrades[s])}_onPacket(s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",s),this.emitReserved("heartbeat"),s.type){case"open":this.onHandshake(JSON.parse(s.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=s.data,this._onError(i);break;case"message":this.emitReserved("data",s.data),this.emitReserved("message",s.data);break}}onHandshake(s){this.emitReserved("handshake",s),this.id=s.sid,this.transport.query.sid=s.sid,this._upgrades=this._filterUpgrades(s.upgrades),this._pingInterval=s.pingInterval,this._pingTimeout=s.pingTimeout,this._maxPayload=s.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const s=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+s,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},s),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const s=this._getWritablePackets();this.transport.send(s),this._prevBufferLen=s.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=uy(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const s=Date.now()>this._pingTimeoutTime;return s&&(this._pingTimeoutTime=0,Jl(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),s}write(s,i,l){return this._sendPacket("message",s,i,l),this}send(s,i,l){return this._sendPacket("message",s,i,l),this}_sendPacket(s,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:s,data:i,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const s=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),s()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():s()}):this.upgrading?l():s()),this}_onError(s){if(oi.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",s),this._onClose("transport error",s)}_onClose(s,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),dd&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=Tl.indexOf(this._offlineEventListener);l!==-1&&Tl.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",s,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(s){const i=[];for(let l=0;l<s.length;l++)~this.transports.indexOf(s[l])&&i.push(s[l]);return i}};eg.protocol=Km;function $y(e,s="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=ud(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+s,l.href=l.protocol+"://"+p+(i&&i.port===l.port?"":":"+l.port),l}const Ry=typeof ArrayBuffer=="function",Iy=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,tg=Object.prototype.toString,Ay=typeof Blob=="function"||typeof Blob<"u"&&tg.call(Blob)==="[object BlobConstructor]",Ty=typeof File=="function"||typeof File<"u"&&tg.call(File)==="[object FileConstructor]";function Td(e){return Ry&&(e instanceof ArrayBuffer||Iy(e))||Ay&&e instanceof Blob||Ty&&e instanceof File}function Pl(e,s){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(Pl(e[i]))return!0;return!1}if(Td(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return Pl(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&Pl(e[i]))return!0;return!1}function Py(e){const s=[],i=e.data,l=e;return l.data=Ml(i,s),l.attachments=s.length,{packet:l,buffers:s}}function Ml(e,s,i){if(!e)return e;if(Td(e)){const l={_placeholder:!0,num:s.length};return s.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=Ml(e[d],s);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return Ml(e.toJSON(),s,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=Ml(e[d],s));return l}return e}function My(e,s){return e.data=pd(e.data,s),delete e.attachments,e}function pd(e,s){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<s.length)return s[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=pd(e[i],s);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=pd(e[i],s));return e}const zy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var tt;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(tt||(tt={}));class Ly{constructor(s){this.replacer=s}encode(s){return(s.type===tt.EVENT||s.type===tt.ACK)&&Pl(s)?this.encodeAsBinary({type:s.type===tt.EVENT?tt.BINARY_EVENT:tt.BINARY_ACK,nsp:s.nsp,data:s.data,id:s.id}):[this.encodeAsString(s)]}encodeAsString(s){let i=""+s.type;return(s.type===tt.BINARY_EVENT||s.type===tt.BINARY_ACK)&&(i+=s.attachments+"-"),s.nsp&&s.nsp!=="/"&&(i+=s.nsp+","),s.id!=null&&(i+=s.id),s.data!=null&&(i+=JSON.stringify(s.data,this.replacer)),i}encodeAsBinary(s){const i=Py(s),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class Pd extends zt{constructor(s){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof s=="function"?{reviver:s}:s)}add(s){let i;if(typeof s=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(s);const l=i.type===tt.BINARY_EVENT;l||i.type===tt.BINARY_ACK?(i.type=l?tt.EVENT:tt.ACK,this.reconstructor=new Oy(i)):super.emitReserved("decoded",i)}else if(Td(s)||s.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(s),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+s)}decodeString(s){let i=0;const l={type:Number(s.charAt(0))};if(tt[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===tt.BINARY_EVENT||l.type===tt.BINARY_ACK){const p=i+1;for(;s.charAt(++i)!=="-"&&i!=s.length;);const h=s.substring(p,i);if(h!=Number(h)||s.charAt(i)!=="-")throw new Error("Illegal attachments");const g=Number(h);if(!Fy(g)||g<1)throw new Error("Illegal attachments");if(g>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=g}if(s.charAt(i+1)==="/"){const p=i+1;for(;++i&&!(s.charAt(i)===","||i===s.length););l.nsp=s.substring(p,i)}else l.nsp="/";const d=s.charAt(i+1);if(d!==""&&Number(d)==d){const p=i+1;for(;++i;){const h=s.charAt(i);if(h==null||Number(h)!=h){--i;break}if(i===s.length)break}l.id=Number(s.substring(p,i+1))}if(s.charAt(++i)){const p=this.tryParse(s.substr(i));if(Pd.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(s){try{return JSON.parse(s,this.opts.reviver)}catch{return!1}}static isPayloadValid(s,i){switch(s){case tt.CONNECT:return wh(i);case tt.DISCONNECT:return i===void 0;case tt.CONNECT_ERROR:return typeof i=="string"||wh(i);case tt.EVENT:case tt.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&zy.indexOf(i[0])===-1);case tt.ACK:case tt.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Oy{constructor(s){this.packet=s,this.buffers=[],this.reconPack=s}takeBinaryData(s){if(this.buffers.push(s),this.buffers.length===this.reconPack.attachments){const i=My(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Fy=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function wh(e){return Object.prototype.toString.call(e)==="[object Object]"}const Dy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Pd,Encoder:Ly,get PacketType(){return tt}},Symbol.toStringTag,{value:"Module"}));function Nr(e,s,i){return e.on(s,i),function(){e.off(s,i)}}const By=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class ng extends zt{constructor(s,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=s,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const s=this.io;this.subs=[Nr(s,"open",this.onopen.bind(this)),Nr(s,"packet",this.onpacket.bind(this)),Nr(s,"error",this.onerror.bind(this)),Nr(s,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...s){return s.unshift("message"),this.emit.apply(this,s),this}emit(s,...i){var l,d,p;if(By.hasOwnProperty(s))throw new Error('"'+s.toString()+'" is a reserved event name');if(i.unshift(s),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const h={type:tt.EVENT,data:i};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const C=this.ids++,D=i.pop();this._registerAckCallback(C,D),h.id=C}const g=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,x=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!g||(x?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(s,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[s]=i;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[s];for(let g=0;g<this.sendBuffer.length;g++)this.sendBuffer[g].id===s&&this.sendBuffer.splice(g,1);i.call(this,new Error("operation has timed out"))},d),h=(...g)=>{this.io.clearTimeoutFn(p),i.apply(this,g)};h.withError=!0,this.acks[s]=h}emitWithAck(s,...i){return new Promise((l,d)=>{const p=(h,g)=>h?d(h):l(g);p.withError=!0,i.push(p),this.emit(s,...i)})}_addToQueue(s){let i;typeof s[s.length-1]=="function"&&(i=s.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:s,flags:Object.assign({fromQueue:!0},this.flags)};s.push((d,...p)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(s=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!s||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(s){s.nsp=this.nsp,this.io._packet(s)}onopen(){typeof this.auth=="function"?this.auth(s=>{this._sendConnectPacket(s)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(s){this.packet({type:tt.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},s):s})}onerror(s){this.connected||this.emitReserved("connect_error",s)}onclose(s,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",s,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(s=>{if(!this.sendBuffer.some(l=>String(l.id)===s)){const l=this.acks[s];delete this.acks[s],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(s){if(s.nsp===this.nsp)switch(s.type){case tt.CONNECT:s.data&&s.data.sid?this.onconnect(s.data.sid,s.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case tt.EVENT:case tt.BINARY_EVENT:this.onevent(s);break;case tt.ACK:case tt.BINARY_ACK:this.onack(s);break;case tt.DISCONNECT:this.ondisconnect();break;case tt.CONNECT_ERROR:this.destroy();const l=new Error(s.data.message);l.data=s.data.data,this.emitReserved("connect_error",l);break}}onevent(s){const i=s.data||[];s.id!=null&&i.push(this.ack(s.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(s){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,s)}super.emit.apply(this,s),this._pid&&s.length&&typeof s[s.length-1]=="string"&&(this._lastOffset=s[s.length-1])}ack(s){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:tt.ACK,id:s,data:d}))}}onack(s){const i=this.acks[s.id];typeof i=="function"&&(delete this.acks[s.id],i.withError&&s.data.unshift(null),i.apply(this,s.data))}onconnect(s,i){this.id=s,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(s=>this.emitEvent(s)),this.receiveBuffer=[],this.sendBuffer.forEach(s=>{this.notifyOutgoingListeners(s),this.packet(s)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(s=>s()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:tt.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(s){return this.flags.compress=s,this}get volatile(){return this.flags.volatile=!0,this}timeout(s){return this.flags.timeout=s,this}onAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(s),this}prependAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(s),this}offAny(s){if(!this._anyListeners)return this;if(s){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(s),this}prependAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(s),this}offAnyOutgoing(s){if(!this._anyOutgoingListeners)return this;if(s){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(s){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,s.data)}}}function gi(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}gi.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var s=Math.random(),i=Math.floor(s*this.jitter*e);e=(Math.floor(s*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};gi.prototype.reset=function(){this.attempts=0};gi.prototype.setMin=function(e){this.ms=e};gi.prototype.setMax=function(e){this.max=e};gi.prototype.setJitter=function(e){this.jitter=e};class fd extends zt{constructor(s,i){var l;super(),this.nsps={},this.subs=[],s&&typeof s=="object"&&(i=s,s=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,Zl(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new gi({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=s;const d=i.parser||Dy;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(s){return arguments.length?(this._reconnection=!!s,s||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(s){return s===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=s,this)}reconnectionDelay(s){var i;return s===void 0?this._reconnectionDelay:(this._reconnectionDelay=s,(i=this.backoff)===null||i===void 0||i.setMin(s),this)}randomizationFactor(s){var i;return s===void 0?this._randomizationFactor:(this._randomizationFactor=s,(i=this.backoff)===null||i===void 0||i.setJitter(s),this)}reconnectionDelayMax(s){var i;return s===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=s,(i=this.backoff)===null||i===void 0||i.setMax(s),this)}timeout(s){return arguments.length?(this._timeout=s,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(s){if(~this._readyState.indexOf("open"))return this;this.engine=new eg(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=Nr(i,"open",function(){l.onopen(),s&&s()}),p=g=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",g),s?s(g):this.maybeReconnectOnOpen()},h=Nr(i,"error",p);if(this._timeout!==!1){const g=this._timeout,x=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),i.close()},g);this.opts.autoUnref&&x.unref(),this.subs.push(()=>{this.clearTimeoutFn(x)})}return this.subs.push(d),this.subs.push(h),this}connect(s){return this.open(s)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const s=this.engine;this.subs.push(Nr(s,"ping",this.onping.bind(this)),Nr(s,"data",this.ondata.bind(this)),Nr(s,"error",this.onerror.bind(this)),Nr(s,"close",this.onclose.bind(this)),Nr(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(s){try{this.decoder.add(s)}catch(i){this.onclose("parse error",i)}}ondecoded(s){Jl(()=>{this.emitReserved("packet",s)},this.setTimeoutFn)}onerror(s){this.emitReserved("error",s)}socket(s,i){let l=this.nsps[s];return l?this._autoConnect&&!l.active&&l.connect():(l=new ng(this,s,i),this.nsps[s]=l),l}_destroy(s){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(s){const i=this.encoder.encode(s);for(let l=0;l<i.length;l++)this.engine.write(i[l],s.options)}cleanup(){this.subs.forEach(s=>s()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(s,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",s,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const s=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{s.skipReconnect||(this.emitReserved("reconnect_attempt",s.backoff.attempts),!s.skipReconnect&&s.open(d=>{d?(s._reconnecting=!1,s.reconnect(),this.emitReserved("reconnect_error",d)):s.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const s=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",s)}}const Vi={};function zl(e,s){typeof e=="object"&&(s=e,e=void 0),s=s||{};const i=$y(e,s.path||"/socket.io"),l=i.source,d=i.id,p=i.path,h=Vi[d]&&p in Vi[d].nsps,g=s.forceNew||s["force new connection"]||s.multiplex===!1||h;let x;return g?x=new fd(l,s):(Vi[d]||(Vi[d]=new fd(l,s)),x=Vi[d]),i.query&&!s.query&&(s.query=i.queryKey),x.socket(i.path,s)}Object.assign(zl,{Manager:fd,Socket:ng,io:zl,connect:zl});const po="";async function ae(e,{method:s="GET",token:i,body:l,headers:d={}}={}){const p=await fetch(`${po}${e}`,{method:s,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await p.json().catch(()=>({}));if(!p.ok){const g=new Error(h.error||`Falha na requisição (${p.status})`);throw g.status=p.status,g}return h}const ze={login(e,s){return ae("/api/auth/login",{method:"POST",body:{email:e,password:s}})},getMe(e){return ae("/api/auth/me",{token:e})},logout(e){return e?ae("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:s,newPassword:i}){return ae("/api/auth/change-password",{method:"POST",token:e,body:{current_password:s,new_password:i}})},getUsers(e){return ae("/api/users",{token:e})},createUser(e,{name:s,email:i,password:l,role:d}){return ae("/api/users",{method:"POST",token:e,body:{name:s,email:i,password:l,role:d}})},updateUser(e,s,i){return ae(`/api/users/${s}`,{method:"PUT",token:e,body:i})},deleteUser(e,s){return ae(`/api/users/${s}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:s="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:h="",dateTo:g="",limit:x=100,offset:F=0}={}){const C=new URLSearchParams;s&&s!=="ALL"&&C.set("category",String(s)),i&&String(i).trim()&&C.set("q",String(i).trim()),l&&C.set("machine_id",String(l)),d&&C.set("user_id",String(d)),p&&String(p).trim()&&C.set("actor_email",String(p).trim()),h&&String(h).trim()&&C.set("date_from",String(h).trim()),g&&String(g).trim()&&C.set("date_to",String(g).trim()),x&&C.set("limit",String(x)),F>0&&C.set("offset",String(F));const D=C.toString();return ae(`/api/audit-logs${D?`?${D}`:""}`,{token:e})},getAuditActors(e){return ae("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return ae("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:s="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:h="",dateTo:g=""}={}){const x=new URLSearchParams;s&&s!=="ALL"&&x.set("category",String(s)),i&&String(i).trim()&&x.set("q",String(i).trim()),l&&x.set("machine_id",String(l)),d&&x.set("user_id",String(d)),p&&String(p).trim()&&x.set("actor_email",String(p).trim()),h&&String(h).trim()&&x.set("date_from",String(h).trim()),g&&String(g).trim()&&x.set("date_to",String(g).trim());const F=x.toString(),C=await fetch(`${po}/api/audit-logs/export${F?`?${F}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!C.ok){const B=await C.json().catch(()=>({})),W=new Error(B.error||`Falha ao exportar trilha (${C.status})`);throw W.status=C.status,W}const D=await C.blob(),z=C.headers.get("Content-Disposition")||"",X=/filename="?([^"]+)"?/i.exec(z),oe=X?X[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,se=C.headers.get("X-Export-SHA256")||"";return{blob:D,filename:oe,sha256:se}},auditReportPrint(e,s){return ae("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:s})},getInventoryChanges(e,{machineId:s,limit:i=120}={}){const l=new URLSearchParams;s&&l.set("machine_id",s),i&&l.set("limit",i);const d=l.toString();return ae(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},getMachineSoftware(e,s){return ae(`/api/machines/${s}/software`,{token:e})},getFleetSoftware(e,{unitId:s=null,sectorId:i=null,scope:l=null,q:d=""}={}){const p=new URLSearchParams;s&&s!=="ALL"&&p.set("unit_id",String(s)),i&&i!=="ALL"&&p.set("sector_id",String(i)),l&&l!=="ALL"&&p.set("scope",String(l)),d&&String(d).trim()&&p.set("q",String(d).trim());const h=p.toString();return ae(`/api/inventory/software${h?`?${h}`:""}`,{token:e})},async downloadAgentInstaller(e){const s=await fetch(`${po}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const p=await s.json().catch(()=>({})),h=new Error(p.error||`Falha ao baixar instalador (${s.status})`);throw h.status=s.status,h}const i=await s.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,s,i=!0,l=""){return ae(`/api/machines/${s}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return ae("/api/units",{token:e})},createUnit(e,s){return ae("/api/units",{method:"POST",token:e,body:s})},updateUnit(e,s,i){return ae(`/api/units/${s}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,s){return ae(`/api/units/${s}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,s,{floorLevel:i=null}={}){return ae(`/api/units/${s}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,s,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ae(`/api/units/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,s,i){return ae(`/api/units/${s}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,s,i){return ae(`/api/sectors/${s}`,{method:"PUT",token:e,body:i})},deleteSector(e,s,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ae(`/api/sectors/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:s,status:i}={}){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("status",i);const d=l.toString();return ae(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,s){return ae(`/api/machines/${s}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,s){return ae(`/api/machines/${s}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,s,{permanent:i=!1}={}){return ae(`/api/machines/${s}${i?"?permanent=true":""}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return ae("/api/agent/version")},updateMachineAgent(e,s){return ae(`/api/machines/${s}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return ae("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:s,unitId:i,neighborhood:l,q:d,sort:p,limit:h}={}){const g=new URLSearchParams;s&&s!=="ALL"&&g.set("filter",s),i&&g.set("unit_id",String(i)),l&&g.set("neighborhood",l),d&&g.set("q",d),p&&g.set("sort",p),h&&g.set("limit",String(h));const x=g.toString();return ae(`/api/messages/inbox${x?`?${x}`:""}`,{token:e})},getMachineMessages(e,s){return ae(`/api/machines/${s}/messages`,{token:e})},sendMachineMessage(e,s,i){return ae(`/api/machines/${s}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,s){return ae(`/api/machines/${s}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,s,{unitId:i,sectorId:l}){return ae(`/api/machines/${s}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return ae("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,s,i){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return ae(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:s,taskCode:i,parameters:l,reason:d}){return ae("/api/command",{method:"POST",token:e,body:{machine_id:s,task_code:i,parameters:l,reason:d}})},getAlerts(e){return ae("/api/alerts",{token:e})},getPolicyCatalog(e){return ae("/api/policies/catalog",{token:e})},createPolicyCategory(e,s){return ae("/api/policies/categories",{method:"POST",token:e,body:s})},updatePolicyCategory(e,s,i){return ae(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,s){return ae(`/api/policies/categories/${encodeURIComponent(s)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,s){return ae(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"DELETE",token:e})},getPolicies(e){return ae("/api/policies",{token:e})},createPolicy(e,s){return ae("/api/policies",{method:"POST",token:e,body:s})},updatePolicy(e,s,i){return ae(`/api/policies/${s}`,{method:"PUT",token:e,body:i})},deletePolicy(e,s){return ae(`/api/policies/${s}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,s){return ae(`/api/machines/${s}/effective-policy`,{token:e})},getRemoteConfig(e){return ae("/api/remote/config",{token:e})},updateRemoteConfig(e,s){return ae("/api/remote/config",{method:"PUT",token:e,body:s})},async downloadTechnicianSetupScript(e){const s=await fetch(`${po}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const h=await s.json().catch(()=>({})),g=new Error(h.error||`Falha ao baixar script (${s.status})`);throw g.status=s.status,g}const i=await s.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),p=document.createElement("a");return p.href=d,p.download="pulso-remote-setup.cmd",document.body.appendChild(p),p.click(),p.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:s,limit:i=40}={}){const l=new URLSearchParams;s&&l.set("machine_id",String(s)),i&&l.set("limit",String(i));const d=l.toString();return ae(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,s){return ae(`/api/machines/${s}/remote-status`,{token:e})},startRemoteSession(e,s,{reason:i=""}={}){return ae(`/api/machines/${s}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,s){return ae(`/api/remote/sessions/${encodeURIComponent(s)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return ae("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:s=10}={}){return ae("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:s}})},getRemoteSessionRecording(e,s){return ae(`/api/remote/sessions/${encodeURIComponent(s)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,s,i){const l=await fetch(`${po}/api/remote/sessions/${encodeURIComponent(s)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const d=await l.json().catch(()=>({})),p=new Error(d.error||`Falha ao carregar quadro #${i} (${l.status})`);throw p.status=l.status,p}return l.blob()},async fetchRemoteRecordingVideoBlob(e,s){const i=await fetch(`${po}/api/remote/sessions/${encodeURIComponent(s)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),d=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw d.status=i.status,d}return i.blob()},verifyRemoteSessionRecording(e,s){return ae(`/api/remote/sessions/${encodeURIComponent(s)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,s,i="webm"){return ae(`/api/remote/sessions/${encodeURIComponent(s)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:s,type:i,status:l,search:d}={}){const p=new URLSearchParams;s&&p.set("unitId",String(s)),i&&i!=="ALL"&&p.set("type",i),l&&l!=="ALL"&&p.set("status",l),d&&p.set("search",d);const h=p.toString()?`?${p.toString()}`:"";return ae(`/api/network/devices${h}`,{token:e})},getNetworkDeviceDetail(e,s,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return ae(`/api/network/devices/${s}${l}`,{token:e})},getNetworkDevicePrintAudit(e,s,i=30){return ae(`/api/network/devices/${s}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,s){return ae("/api/network/devices",{method:"POST",token:e,body:s})},updateNetworkDevice(e,s,i){return ae(`/api/network/devices/${s}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,s){return ae(`/api/network/devices/${s}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,s){return ae(`/api/network/devices/${s}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,s){return ae(`/api/network/units/${s}/probe`,{token:e})},updateUnitProbeSettings(e,s,i){return ae(`/api/network/units/${s}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,s){return ae(`/api/network/units/${s}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,s,i={}){return ae(`/api/network/units/${s}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:s,deviceId:i,status:l,limit:d}={}){const p=new URLSearchParams;s&&p.set("unitId",String(s)),i&&p.set("deviceId",String(i)),l&&p.set("status",l),d&&p.set("limit",String(d));const h=p.toString()?`?${p.toString()}`:"";return ae(`/api/network/alerts${h}`,{token:e})},acknowledgeNetworkAlert(e,s){return ae(`/api/network/alerts/${s}/ack`,{method:"POST",token:e})},getEnergyOverview(e,{days:s=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(s)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),ae(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,s,i=30){return ae(`/api/energy/machines/${s}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return ae("/api/energy/settings",{token:e})},updateEnergySettings(e,s){return ae("/api/energy/settings",{method:"PUT",token:e,body:s})},updateUnitEnergySettings(e,s,i){return ae(`/api/energy/units/${s}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,s,i){return ae(`/api/energy/machines/${s}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,s,i){return ae(`/api/machines/${s}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,s,i){return ae(`/api/energy/network-devices/${s}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null}={}){const h=new URLSearchParams;return s&&h.set("preset",s),i&&h.set("start_date",i),l&&h.set("end_date",l),d&&d!=="ALL"&&h.set("unit_id",String(d)),p&&p!=="ALL"&&h.set("neighborhood",String(p)),ae(`/api/reports/executive?${h.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null,sections:h=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const g=new URLSearchParams;s&&g.set("preset",s),i&&g.set("start_date",i),l&&g.set("end_date",l),d&&d!=="ALL"&&g.set("unit_id",String(d)),p&&p!=="ALL"&&g.set("neighborhood",String(p)),Array.isArray(h)&&h.length>0&&g.set("sections",h.join(","));const x=await fetch(`${po}/api/reports/executive/xlsx?${g.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!x.ok){let X=`Falha ao gerar planilha Excel (${x.status})`;try{const oe=await x.json();oe!=null&&oe.error&&(X=oe.error)}catch{}throw new Error(X)}const F=await x.blob(),C=x.headers.get("Content-Disposition")||"",D=/filename="?([^"]+)"?/i.exec(C),z=D?D[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:F,filename:z}},auditExecutiveReportExport(e,s){return ae("/api/reports/executive/audit-export",{method:"POST",token:e,body:s})},getPowerSchedules(e){return ae("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,s){return ae("/api/power/schedules",{method:"POST",token:e,body:s})},updatePowerShutdownSchedule(e,s,i){return ae(`/api/power/schedules/${s}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,s){return ae(`/api/power/schedules/${s}`,{method:"DELETE",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:s,inventory:i,metrics:l}){return ae("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":s},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function Hy(e,s={}){const l=zl("/dashboard",{auth:{token:e},reconnection:!0});return s.onMachineUpdated&&l.on("machine:updated",s.onMachineUpdated),s.onMachineDeleted&&l.on("machine:deleted",s.onMachineDeleted),s.onAlertTriggered&&l.on("alert:triggered",s.onAlertTriggered),s.onTaskUpdated&&l.on("task:updated",s.onTaskUpdated),s.onAgentMessage&&l.on("agent:message",s.onAgentMessage),s.onAgentMessagesAck&&l.on("agent:messages_ack",s.onAgentMessagesAck),s.onAgentMessagesDelivered&&l.on("agent:messages_delivered",s.onAgentMessagesDelivered),s.onUnitsUpdated&&l.on("units:updated",s.onUnitsUpdated),s.onAuditCreated&&l.on("audit:created",s.onAuditCreated),s.onPoliciesUpdated&&l.on("policies:updated",s.onPoliciesUpdated),s.onPolicyMachineSynced&&l.on("policy:machine_synced",s.onPolicyMachineSynced),s.onRemoteConfigUpdated&&l.on("remote:config_updated",s.onRemoteConfigUpdated),s.onRemoteSessionUpdated&&l.on("remote:session_updated",s.onRemoteSessionUpdated),s.onRemoteMachineUpdated&&l.on("remote:machine_updated",s.onRemoteMachineUpdated),s.onNetworkDeviceUpdated&&l.on("network:device_updated",s.onNetworkDeviceUpdated),s.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",s.onNetworkDiscoveryCompleted),s.onNetworkAlert&&l.on("network:alert",s.onNetworkAlert),s.onNetworkProbeUpdated&&l.on("network:probe_updated",s.onNetworkProbeUpdated),s.onNetworkPrintUpdated&&l.on("network:print_updated",s.onNetworkPrintUpdated),s.onEnergyUpdated&&l.on("energy:updated",s.onEnergyUpdated),s.onPowerSchedulesUpdated&&l.on("power:schedules_updated",s.onPowerSchedulesUpdated),s.onMachineSoftwareUpdated&&l.on("machine:software_updated",s.onMachineSoftwareUpdated),s.onConnect&&l.on("connect",s.onConnect),s.onDisconnect&&l.on("disconnect",s.onDisconnect),l}function Re({size:e=15,strokeWidth:s=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:s,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Hl({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Mu(e){return r.jsx(Re,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function Ll(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function Ul(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Hr(e){return r.jsx(Re,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Ol(e){return r.jsx(Re,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function Md(e){return r.jsx(Re,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function hd(e){return r.jsx(Re,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function Sh(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function jh(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function md(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function kh(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function zd(e){return r.jsxs(Re,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Uy(e){return r.jsxs(Re,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Fs(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Wl(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function ci(e){return r.jsx(Re,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Wy(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function Vy(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function yo(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Gy(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function qy(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function Ky(e){return r.jsxs(Re,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function rg(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function sg(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function Vl(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function pa(e){return r.jsxs(Re,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function ii(e){return r.jsxs(Re,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function tr(e){return r.jsx(Re,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Gl(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function fo(e){return r.jsx(Re,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function zs(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Ld(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function og(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function Yy(e){return r.jsxs(Re,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function ig(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function Ds(e){return r.jsxs(Re,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function zu(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function Lu(e){return r.jsxs(Re,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function Nh(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function _h(e){return r.jsxs(Re,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function nw(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Qy(e){return r.jsxs(Re,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function Xy(e){return r.jsxs(Re,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function rw(e){return r.jsxs(Re,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function Jy(e){return r.jsxs(Re,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function Eh(e){return r.jsx(Re,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function Zy(e){return r.jsxs(Re,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Gi(e){return r.jsxs(Re,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function sw(e){return r.jsxs(Re,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function ow(e){return r.jsx(Re,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function iw(e){return r.jsxs(Re,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function aw(e){return r.jsx(Re,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Ch(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function e1(e){return r.jsxs(Re,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function lw(e){return r.jsxs(Re,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function cw(e){return r.jsxs(Re,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function uw(e){return r.jsxs(Re,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function $h(e){return r.jsx(Re,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const t1=xa`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,n1=N.div`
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
`,r1=N.section`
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
`,s1=N.header`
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
`,o1=N.div`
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
`,i1=N.div`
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
`,a1=N.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,l1=N.div`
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
`,c1=N.svg`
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
`,u1=N.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Ou=N.div`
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
`,d1=N.div`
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
`,p1=N.main`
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
`,f1=N.header`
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
`,h1=N.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,m1=N.div`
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
`,g1=N.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Rh=N.div`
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
`,x1=N.button`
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
`,y1=N.div`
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
`;const b1=N.footer`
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
`;function v1({onAuthenticated:e,sessionNotice:s=""}){const[i,l]=w.useState(""),[d,p]=w.useState(""),[h,g]=w.useState(!1),[x,F]=w.useState(!1),[C,D]=w.useState(""),[z,X]=w.useState("checking"),oe=!1;w.useEffect(()=>{let W=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(R=>R.ok?R.json():Promise.reject(new Error("HTTP"))).then(R=>{W&&X((R==null?void 0:R.status)==="ok"?"ok":"down")}).catch(()=>{W&&X("down")}),()=>{W=!1,E.abort()}},[]);async function se(W){W.preventDefault(),D("");const E=i.trim();if(!E||!d){D("Informe seu e-mail e senha para continuar.");return}F(!0);try{await e(E,d)}catch(R){D((R==null?void 0:R.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{F(!1)}}const B=z==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:z==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(n1,{children:[r.jsxs(r1,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(s1,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(Hl,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(o1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(i1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(a1,{children:[r.jsxs(l1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(Vl,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(c1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(u1,{children:[r.jsxs(Ou,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(pa,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(Ou,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(pa,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(Ou,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(pa,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(d1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(p1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(f1,{children:[r.jsx(Hl,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(h1,{children:[r.jsxs(m1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(C||s)&&r.jsxs(y1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(yo,{size:16})}),r.jsx("span",{children:C||s})]}),r.jsxs(g1,{onSubmit:se,noValidate:!0,children:[r.jsxs(Rh,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:W=>l(W.target.value),disabled:x,required:!0})})]}),r.jsxs(Rh,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:W=>p(W.target.value),disabled:x,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>g(W=>!W),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:x,children:h?r.jsx(sg,{size:17}):r.jsx(rg,{size:17})})]})]}),r.jsx(x1,{type:"submit",disabled:x,children:x?"Validando credenciais...":"Entrar no painel"})]}),oe]}),r.jsxs(b1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:B.color}}),r.jsx("span",{children:B.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const Ih=86400,w1=180,S1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],Nt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},dw="#2563EB",la="#0F766E",pw="#475569",ag={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},j1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function lg(e={}){const s=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(s&&s!=="UNKNOWN"&&ag[s])return s;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function Ah(e){const s=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):lg(e);return ag[s]||"Desktop"}function Fu(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return"<1M";const i=Math.floor(s/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function fw(e,s=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=s)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],p=Math.max(5,s-d.length-1);return`${i.slice(0,p)}…${d}`}return`${i.slice(0,s-1)}…`}function cg(e,s=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,p=Number.isFinite(d),h=l&&p?Math.max(0,Math.floor((s-d)/1e3)):null,g=!!(l&&p&&h>=Ih),x=$d(e==null?void 0:e.agent_version,"2.3.0"),F=e==null?void 0:e.idle_seconds,C=!l&&!x&&F!==null&&F!==void 0&&Number.isFinite(Number(F)),D=C?Math.max(0,Math.floor(Number(F))):null,z=!!(C&&D>=w1),X=!!(C&&D>=Ih),oe=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),se=g?"OFFLINE_24H":i,B=Nt[se]||Nt.NORMAL;let W="ONLINE",E="ONLINE";if(i==="CRITICAL")W="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")W="ATENÇÃO",E="ATENÇÃO";else if(l)if(p){const de=Fu(h);W=`OFFLINE · ${de}`,E=g?`OFF · ${de}`:`OFFLINE · ${de}`}else W="OFFLINE",E="OFFLINE";else z&&(W="ONLINE · OCIOSO",E="OCIOSO");let R=15;return i==="CRITICAL"?R=90:g?R=72:i==="WARNING"?R=58:l?R=34:z&&(R=24),oe>0&&(R+=50+Math.min(20,oe*4)),{rawHealth:i,visualKey:se,visual:B,isOnline:!l,isOffline:l,isOffline24h:g,hasValidLastSeen:p,offlineSeconds:h,offlineDurationShort:l&&p?Fu(h):null,hasReliableIdle:C,idleSeconds:D,idleDurationShort:C&&D>=60?Fu(D):null,isOnlineIdle:z,isIdle24h:X,pendingMessages:oe,statusLabel:W,compactStatusLabel:E,priority:R}}function k1(e,s="ALL",i=Date.now()){if(!s||s==="ALL")return!0;const l=cg(e,i);switch(s){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function N1(e=[],s=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=cg(l,s);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const Th=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],_1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:ci},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:og},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Ld},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:Yy},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Fs},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:ig},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Wl},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:md},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Fs},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:zs}};function qi(e){const s=_1[e==null?void 0:e.code];return s||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:ge((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:ge((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Wy}}const E1=xa`
  from { opacity: 0; }
  to { opacity: 1; }
`,C1=xa`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Od=xa`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,$1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Ph(e){const s=String(e||"2.3.0").trim(),i=s.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${s}`}function gl(e,s=80,i=92){return e>=i?me.colors.status.CRITICAL:e>=s?me.colors.status.WARNING:me.colors.textPrimary}function xl(e,s=80,i=92,l=me.colors.brandPrimary){return e>=i?me.colors.status.CRITICAL:e>=s?me.colors.status.WARNING:l}const Mh=N.aside`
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
`,zh=N.header`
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
`,R1=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,I1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,Lh=N.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,Oh=N.span`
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
`,A1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,us=N.button`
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
`,Fh=N.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,Dh=N.div`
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
`,Bh=N.button`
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
`,T1=N.select`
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
`,P1=N.div`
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
`,M1=N.div`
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
`,z1=N.div`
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
`,Du=N.button`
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
`,L1=N.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,O1=N.div`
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
`,yl=N.button`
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
`,F1=N.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Bu=N.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,D1=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,bl=N.div`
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
`,B1=N.div`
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
`,H1=N.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,ds=N.div`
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
`,Hu=N.button`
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
`,U1=N.div`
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
`,W1=N.button`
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
`,Hh=N.div`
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
`,Uh=N.div`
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
`,V1=N.div`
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
`,G1=N.div`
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
`,q1=N.div`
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
`,K1=N.div`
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
`,Y1=N.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,Wh=N.button`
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
`,Q1=N.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,X1=N.div`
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
`,J1=N.div`
  display: flex;
  flex-direction: column;
`,Z1=N.button`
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
      animation: ${Od} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,eb=N.div`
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
    animation: ${({$pulsing:e})=>e?Od:"none"} 1.2s ease-in-out infinite;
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
`,tb=N.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,Ki=N.div`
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
`,nb=N.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,rb=N.div`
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
`,sb=N.form`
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
`,Yi=N.div`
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
  animation: ${E1} 160ms ease-out;
`,Qi=N.div`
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
  animation: ${C1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Xi=N.div`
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
`,Ji=N.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:s})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":s.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="warning"?s.colors.status.WARNING:s.colors.brandPrimary};
`,ob=N.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Uu=N.li`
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
    animation: ${({$state:e})=>e==="active"?Od:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:s})=>e==="error"?s.colors.status.CRITICAL:e==="pending"?s.colors.textMuted:s.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Wu=N.div`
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
`,Vh=N.div`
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
`,ib=N.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,ab=N.div`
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
`,lb=N.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,cb=N.label`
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
`,Jo=N.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="ok"||e==="brand"?s.colors.brandPrimary:s.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,Zo=N.div`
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
`,gn=N.button`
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
`;function Zi(e,s=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return s&&d>0?`${l}m ${d}s`:`${l} min`;const p=Math.floor(l/60),h=l%60;if(p<24)return h>0?`${p}h ${h}m`:`${p}h`;const g=Math.floor(p/24),x=p%24;return x>0?`${g}d ${x}h`:`${g} dia(s)`}function ub(e){const s=ge(e||"").trim();if(!s)return{structured:!1,items:[],message:""};const i=s.split("|").map(p=>p.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const p of i){const h=p.indexOf(":");h>0&&h<36&&h<p.length-1?l.push({label:p.slice(0,h).trim(),value:p.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:s}:{structured:!1,items:[],message:s}}function Gh(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:me.colors.status.CRITICAL,bg:me.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:me.colors.status.CRITICAL,bg:me.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:me.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:me.colors.status.WARNING,bg:me.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:me.colors.status.NORMAL,bg:me.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function db({telemetryHistory:e=[]}){const s=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:p}=w.useMemo(()=>{if(!s)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=e.slice(0,14).reverse(),g=400,x=36,F=(g-6)/Math.max(1,h.length-1),C=B=>h.map((W,E)=>{const R=Math.min(100,Math.max(0,Number(W[B]||0)));return{x:Number((E*F+2).toFixed(1)),y:Number((x-R/100*(x-8)-4).toFixed(1))}}),D=C("cpu_usage_pct"),z=C("ram_usage_pct"),X=B=>B.map((W,E)=>`${E===0?"M":"L"}${W.x},${W.y}`).join(" "),oe=X(D),se=`${oe} L${D[D.length-1].x},${x} L${D[0].x},${x} Z`;return{cpuPath:oe,cpuAreaPath:se,ramPath:X(z),lastCpuPt:D[D.length-1]}},[s,e]);return r.jsxs(B1,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:me.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:me.colors.status.OFFLINE}})," RAM"]})]})]}),s?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&r.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const pb=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function qh(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const s=e.require_session_reason;if(typeof s=="boolean")return s;if(typeof s=="string"){const i=s.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(s)}function vl(e){const s=String(e||"").replace(/\s+/g,"");return s?/^\d{9}$/.test(s)?`${s.slice(0,3)} ${s.slice(3,6)} ${s.slice(6)}`:s:"—"}function fb({token:e=null,diagnostics:s,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:p,requestedTab:h=null,policySyncNonce:g=0,remoteSyncNonce:x=0,energySyncNonce:F=0,softwareSyncNonce:C=0,onManageMachinePolicies:D=null,onOpenRemoteSettings:z=null,onOpenMachineAudit:X=null,onDispatchTask:oe,onLoadPrinters:se,onRefreshTelemetryNow:B,onUpdateMachineAgent:W,onSendMessage:E,onAckMessages:R=null,onUpdateLocation:de,onDeleteMachine:K,onFocusCamera:he,onClose:ie=null}){var Vn,Yr,Pr,Qr,Gn,Mr,Xr,He,Vs,en,qn,ct,Jr;const[ve,y]=w.useState(null),[je,Ae]=w.useState(null),[ee,G]=w.useState(null),[ue,Te]=w.useState(""),[Ee,we]=w.useState(null),[A,H]=w.useState(!1),[Y,S]=w.useState({idle:"",active:""}),[O,ke]=w.useState(!1),[pe,Me]=w.useState(!1),[q,re]=w.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[ye,Pe]=w.useState(!1),[P,rt]=w.useState(""),[st,bt]=w.useState(!1),[Ht,We]=w.useState(null),[Ve,yn]=w.useState(null),[Hn,Xt]=w.useState(null),[Lt,Ut]=w.useState("ALL"),[nt,bn]=w.useState(!1),[Qe,rn]=w.useState("DIAG"),[At,vn]=w.useState({loading:!1,items:[],updatedAt:null,loadedMachineId:null,error:""}),[Jt,Wt]=w.useState(""),[_t,Ot]=w.useState("ALL"),[sr,or]=w.useState(!1),[sn,Cn]=w.useState(null),[ir,Vr]=w.useState(Date.now()),[ot,Vt]=w.useState(null),[Q,Xe]=w.useState({open:!1,task:null}),[ht,ar]=w.useState(!1),Un=w.useRef(null),Gr=w.useRef(null),lr=w.useRef(null),Bs=w.useRef(0),qr=w.useRef(0);function $n(){qr.current=Bs.current,yn(null)}w.useEffect(()=>{const _=setInterval(()=>Vr(Date.now()),1e3);return()=>clearInterval(_)},[]);const Be=((Vn=s==null?void 0:s.machine)==null?void 0:Vn.id)||null;w.useEffect(()=>{if(!e||!Be){Ae(null);return}let _=!1;return ze.getMachineEffectivePolicy(e,Be).then(U=>{_||Ae(U||null)}).catch(()=>{_||Ae(null)}),()=>{_=!0}},[e,Be,g]),w.useEffect(()=>{if(!e||!Be){we(null),H(!1);return}let _=!1;return ze.getMachineEnergyDetail(e,Be,30).then(U=>{var fe,$e;_||(we(U||null),S({idle:((fe=U==null?void 0:U.calibration)==null?void 0:fe.custom_idle_watts)!=null?String(U.calibration.custom_idle_watts):"",active:(($e=U==null?void 0:U.calibration)==null?void 0:$e.custom_active_watts)!=null?String(U.calibration.custom_active_watts):""}))}).catch(()=>{_||we(null)}),()=>{_=!0}},[e,Be,F]),w.useEffect(()=>{if(!e||!Be){G(null),Te("");return}let _=!1;return Te(""),ze.getMachineRemoteStatus(e,Be).then(U=>{_||(G(U||null),Te(""),U&&!U.active_session&&re(fe=>fe.open&&fe.step==="ACTIVE"&&!fe.busy?(We({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):fe))}).catch(U=>{_||(G(null),Te((U==null?void 0:U.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{_=!0}},[e,Be,x]),w.useEffect(()=>{re({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[Be]),w.useEffect(()=>{if(q.open&&q.step==="CONFIRM"){const _=setTimeout(()=>{var U;try{(U=Gr.current)==null||U.focus()}catch{}},40);return()=>clearTimeout(_)}},[q.open,q.step]);async function cr(){if(!(!e||!Be))try{const _=await ze.getMachineRemoteStatus(e,Be);G(_||null),Te("")}catch(_){Te((_==null?void 0:_.message)||"Não foi possível consultar o status do acesso remoto.")}}async function Rn(_){var $e,Ue,Ge;if(_&&_.preventDefault&&_.preventDefault(),!e||!Be)return;const U=qh(ee),fe=q.reason.trim();if(U&&fe.length<5){re(xe=>({...xe,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{($e=Gr.current)==null||$e.focus()}catch{}return}re(xe=>({...xe,busy:!0,error:""}));try{const xe=await ze.startRemoteSession(e,Be,{reason:fe});if(re(Je=>({...Je,open:!0,step:"ACTIVE",busy:!1,error:"",session:xe.session||null,connection:xe.connection||null,showPassword:!1,copiedPass:!1})),cr(),(Ue=xe==null?void 0:xe.connection)!=null&&Ue.launch_uri&&typeof window<"u"&&!((Ge=window.navigator)!=null&&Ge.webdriver))try{const Je=document.createElement("iframe");Je.style.display="none",Je.src=xe.connection.launch_uri,document.body.appendChild(Je),setTimeout(()=>{try{Je.remove()}catch{}},2500)}catch{}}catch(xe){re(Je=>({...Je,busy:!1,error:xe.message}))}}async function Kr(_){if(!(!e||!_)){re(U=>({...U,ending:!0,error:""}));try{await ze.endRemoteSession(e,_),G(U=>U&&{...U,active_session:null}),re({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),We({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),cr()}catch(U){re(fe=>({...fe,ending:!1,error:U.message}))}}}w.useEffect(()=>()=>{lr.current&&clearTimeout(lr.current)},[]);const ur=!!(Ve||ot!=null&&ot.open||Q.open||ht||q.open);w.useEffect(()=>{if(!ur)return;function _(U){U.key==="Escape"&&(Ve?$n():q.open?re(fe=>({...fe,open:!1})):ot!=null&&ot.open?Vt(null):Q.open?Xe({open:!1,task:null}):ht&&ar(!1))}return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)},[ur,Ve,ot==null?void 0:ot.open,Q.open,ht]),w.useEffect(()=>{Qe==="CHAT"&&Un.current&&(Un.current.scrollTop=Un.current.scrollHeight)},[l.length,Qe]);const $t=((Yr=s==null?void 0:s.machine)==null?void 0:Yr.id)||null,In=Math.max(0,Number(((Pr=s==null?void 0:s.machine)==null?void 0:Pr.pending_messages_count)||0)),on=w.useRef("");w.useEffect(()=>{or(!1),Xt(null),Wt(""),Ot("ALL"),on.current=""},[$t]),w.useEffect(()=>{if(!e||!$t||nt||Qe!=="SOFTWARE")return;let _=!1;return vn(U=>({...U,loading:U.loadedMachineId!==$t||U.items.length===0,error:""})),ze.getMachineSoftware(e,$t).then(U=>{_||vn({loading:!1,items:Array.isArray(U==null?void 0:U.items)?U.items:[],updatedAt:(U==null?void 0:U.software_updated_at)||null,loadedMachineId:$t,error:""})}).catch(U=>{_||vn(fe=>({...fe,loading:!1,loadedMachineId:$t,error:(U==null?void 0:U.message)||"Não foi possível carregar os programas instalados."}))}),()=>{_=!0}},[e,$t,Qe,nt,C,(Qr=s==null?void 0:s.machine)==null?void 0:Qr.software_count,(Gn=s==null?void 0:s.machine)==null?void 0:Gn.software_updated_at]),w.useEffect(()=>{if(Qe!=="CHAT"||nt||!$t||In<=0||!R||(p==null?void 0:p.role)==="VIEWER")return;const _=`${$t}:${In}:${l.length}`;on.current!==_&&(on.current=_,R($t))},[Qe,nt,$t,In,l.length,R,p==null?void 0:p.role]),w.useEffect(()=>{h!=null&&h.tab&&["DIAG","SOFTWARE","ACTIONS","CHAT"].includes(h.tab)&&(rn(h.tab),bn(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const St=((Mr=s==null?void 0:s.tasks)==null?void 0:Mr[0])||null;w.useEffect(()=>{if(!(!St||!Ve)&&(Ve.taskId===St.task_id||Ve.taskCode===St.task_code&&Ve.status==="RUNNING")&&St.output_summary){const _={...Ve,taskId:St.task_id,status:St.status||"COMPLETED",summary:ge(St.output_summary),timestamp:new Date(St.completed_at||St.issued_at||Date.now()).toLocaleTimeString("pt-BR")};yn(_),Xt(_),We({type:"ok",text:`${Ve.title}: ${ge(St.output_summary)}`})}},[St==null?void 0:St.task_id,St==null?void 0:St.status,St==null?void 0:St.output_summary]);function dr(_,U){var $e;const fe=String(U||"").trim();fe&&(($e=navigator==null?void 0:navigator.clipboard)!=null&&$e.writeText&&navigator.clipboard.writeText(fe).catch(()=>{}),Cn(_),lr.current&&clearTimeout(lr.current),lr.current=setTimeout(()=>Cn(null),1800))}const ne=(s==null?void 0:s.machine)||null;if(!ne)return r.jsx(Mh,{$collapsed:nt,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(zh,{style:{borderBottom:"none"},children:[r.jsx(Lh,{children:"Aguardando agentes"}),r.jsx(Fh,{children:"Nenhuma estação selecionada"}),r.jsx(Dh,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:Wn=[],telemetry:An=[],telemetryHistory:Hs=[]}=s,Cr=An.length>0?An:Hs,Tt=Cr[0]||null,an=Number(ne.cpu_usage_pct)>0?Number(ne.cpu_usage_pct):Number((Tt==null?void 0:Tt.cpu_usage_pct)||0),$r=Number(ne.ram_usage_pct)>0?Number(ne.ram_usage_pct):Number((Tt==null?void 0:Tt.ram_usage_pct)||0),Rr=Number(ne.disk_usage_pct)>0?Number(ne.disk_usage_pct):Number((Tt==null?void 0:Tt.disk_usage_pct)||0),Tn=Number(ne.temperature_c)>0?Number(ne.temperature_c):Number((Tt==null?void 0:Tt.temperature_c)||0),Us=me.colors.status[ne.health_status]||me.colors.status.NORMAL,mt=me.colors.statusBg[ne.health_status]||"rgba(30, 36, 32, 0.06)",pr=Math.max(0,Number(ne.idle_seconds||0)),Ir=ne.health_status==="OFFLINE",Pn=ne.last_seen_at?Math.max(0,Math.floor((ir-new Date(ne.last_seen_at).getTime())/1e3)):0,fr=ne.last_seen_at?Math.max(0,Math.floor((ir-new Date(ne.last_seen_at).getTime())/1e3)):0,gs=!Ir&&pr>0?pr+Math.min(fr,3):pr,Ar=$d(ne.agent_version,"2.3.0"),fn=Zi(ne.uptime_seconds||0,!1),Gt=Ir?Pn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:me.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Zi(Pn)}`}:{badge:"Offline",alertIcon:!1,color:me.colors.status.OFFLINE,bg:me.colors.bgSurfaceSubtle,headline:`Desligado há ${Zi(Pn)}`}:gs>=86400?{badge:"Inativo >24h",alertIcon:!0,color:me.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Zi(gs)}`}:Ar?{badge:Ph(ne.agent_version||"2.2.0"),alertIcon:!1,color:me.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:gs<180?{badge:`Ligado ${fn}`,alertIcon:!1,color:me.colors.status.NORMAL,bg:me.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${fn}`,alertIcon:!1,color:me.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Zi(gs)}`};async function vo(){Pe(!0),We(null);try{const _=await B(ne.id);We({type:"ok",text:_.message||"Telemetria atualizada em tempo real."})}catch(_){We({type:"err",text:`Falha na coleta: ${_.message}`})}finally{Pe(!1)}}async function Ke(_){if(_.preventDefault(),!(!P.trim()||!E)){bt(!0);try{await E(ne.id,P.trim()),We({type:"ok",text:`Mensagem enviada para ${ne.hostname}.`}),rt("")}catch(U){We({type:"err",text:`Falha ao enviar mensagem: ${U.message}`})}finally{bt(!1)}}}async function Ws(_){const U=_.target.value;if(!U||!de)return;const[fe,$e]=U.split(":").map(Number);if(!(!fe||!$e))try{await de(ne.id,{unitId:fe,sectorId:$e}),or(!1),We({type:"ok",text:"Localização da estação atualizada."})}catch(Ue){We({type:"err",text:`Erro ao mover estação: ${Ue.message}`})}}async function Zt(_){if(_.code==="INSTALL_APPROVED_PRINTER"){Ie(_);return}if(_.code==="REBOOT_WORKSTATION"){Xe({open:!0,task:_});return}await xs(_)}async function xs(_,U={}){var Je,et;const $e=qi(_).label||ge(_.title),Ue=++Bs.current,Ge=Ze=>{Xt(Ze),qr.current!==Ue&&yn(Ze)};y(_.code),We({type:"busy",text:`Executando "${$e}" em ${ne.hostname}...`});const xe={taskId:null,taskCode:_.code,title:$e,status:"RUNNING",summary:`Enviando "${$e}" para o Agente Windows (${ne.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:U};yn(xe),Xt(xe);try{if(_.code==="SYNC_TELEMETRY_NOW"&&B){const Rt=await B(ne.id),zn=`Estação: ${ne.hostname} | IPv4: ${ne.ip_address} | CPU: ${an.toFixed(1)}% | RAM: ${$r.toFixed(1)}% | Disco: ${Rr.toFixed(1)}% | Temperatura: ${Tn>0?`${Tn.toFixed(1)}°C`:"N/D"}`;We({type:"ok",text:Rt.message||zn}),Ge({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:_.code,title:$e,status:"COMPLETED",summary:zn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:U});return}if(_.code==="UPDATE_AGENT"&&W){const zn=(await W(ne.id)).message||"Atualização OTA silenciosa despachada para o computador.";We({type:"ok",text:`${$e}: ${zn}`}),Ge({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:_.code,title:$e,status:"COMPLETED",summary:zn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:U});return}const Ze=await oe({machineId:ne.id,taskCode:_.code,parameters:U}),dt=((Je=Ze==null?void 0:Ze.task)==null?void 0:Je.status)||"DISPATCHED",vt=dt==="DISPATCHED"||dt==="PENDING";We({type:vt?"busy":dt==="FAILED"?"err":"ok",text:vt?`Ordem enfileirada para ${ne.hostname} (aguardando execução real do agente).`:`Retorno de ${ne.hostname}: ${ge(((et=Ze==null?void 0:Ze.task)==null?void 0:et.output_summary)||dt)}`}),Ze!=null&&Ze.task&&Ge({taskId:Ze.task.task_id,taskCode:Ze.task.task_code,title:$e,status:dt,summary:ge(Ze.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ze.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:U})}catch(Ze){We({type:"err",text:`Falha: ${Ze.message}`}),Ge({taskId:null,taskCode:_.code,title:$e,status:"FAILED",summary:`Erro ao despachar comando: ${Ze.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:U})}finally{y(null)}}async function Ie(_){Vt({open:!0,task:_,loading:!0,printers:[],selectedId:null,error:null});try{const U=se?await se(ne.unit_id,ne.id):[];Vt(fe=>{var $e;return fe&&{...fe,loading:!1,printers:U,selectedId:(($e=U[0])==null?void 0:$e.id)??null,error:U.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(U){const fe=String((U==null?void 0:U.message)||""),$e=/Rota n[ãa]o encontrada|404/i.test(fe);Vt(Ue=>Ue&&{...Ue,loading:!1,error:$e?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${fe}`})}}async function wn(){if(!ot)return;const _=ot.printers.find(fe=>fe.id===ot.selectedId);if(!_)return;const U=ot.task;Vt(null),await xs(U,{printer_ip:_.ip_address,printer_name:_.name})}async function hr(){const _=Q.task;Xe({open:!1,task:null}),_&&await xs(_)}const Mn=i.length>0&&!!de&&(p==null?void 0:p.role)!=="VIEWER",Tr=!!X&&(p==null?void 0:p.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs(Mh,{$collapsed:nt,"aria-label":"Painel inspetor do computador",children:[r.jsxs(zh,{children:[r.jsxs(R1,{children:[r.jsxs(I1,{children:[r.jsxs(Lh,{children:["#",ne.id," · ",Ph(ne.agent_version)]}),r.jsxs(Oh,{$color:Us,$bgColor:mt,children:[r.jsx("span",{className:"dot"}),$1[ne.health_status]||ne.health_status]})]}),r.jsxs(A1,{children:[r.jsx(us,{type:"button",onClick:he,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(Uy,{size:15})}),r.jsx(us,{type:"button","data-desktop-only-tool":"true",onClick:()=>bn(_=>!_),title:nt?"Expandir painel":"Recolher painel","aria-label":nt?"Expandir painel":"Recolher painel",children:nt?r.jsx(Md,{size:15}):r.jsx(hd,{size:15})}),K&&(p==null?void 0:p.role)!=="VIEWER"&&r.jsx(us,{type:"button",$danger:!0,onClick:()=>ar(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(Ul,{size:15})}),ie&&r.jsx(us,{type:"button","data-drawer-close":"true",onClick:ie,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(Hr,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(Fh,{children:ge(ne.hostname)}),r.jsxs(Dh,{children:[r.jsxs("span",{className:"loc-text",title:`${ge(ne.unit_name)} · ${ge(ne.sector_name)}`,children:[ge(ne.unit_name)," · ",ge(ne.sector_name)]}),!nt&&(Mn||Tr)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[Mn&&r.jsxs(Bh,{type:"button",$open:sr,onClick:()=>or(_=>!_),"aria-expanded":sr,title:"Mover estação para outra unidade ou setor",children:[r.jsx(Gl,{size:11}),r.jsx("span",{children:sr?"Fechar":"Mover"})]}),Tr&&r.jsxs(Bh,{type:"button","data-drawer-open-audit":"true",onClick:()=>X(ne),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(Vl,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),sr&&Mn&&!nt&&r.jsx(T1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${ne.unit_id}:${ne.sector_id}`,onChange:Ws,children:i.map(_=>(_.sectors||[]).map(U=>r.jsxs("option",{value:`${_.id}:${U.id}`,children:[ge(_.name)," — ",ge(U.name)]},`${_.id}:${U.id}`)))}),r.jsxs(P1,{$bg:Gt.bg,$color:Gt.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:Gt.headline})]}),r.jsxs("span",{className:"act-right",children:[Gt.alertIcon&&r.jsx(yo,{size:12}),r.jsx("span",{children:Gt.badge})]})]})]}),!nt&&r.jsxs(M1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(yl,{type:"button",role:"tab","aria-selected":Qe==="DIAG",$active:Qe==="DIAG",onClick:()=>rn("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(yl,{type:"button",role:"tab","data-drawer-software-tab":"true","aria-selected":Qe==="SOFTWARE",$active:Qe==="SOFTWARE",onClick:()=>rn("SOFTWARE"),children:[r.jsx("span",{children:"Programas"}),(()=>{const _=At.loadedMachineId===ne.id?At.items.length:Number(ne.software_count||0);return _>0?r.jsx("span",{className:"tab-count","data-drawer-software-badge":"true",children:_}):null})()]}),r.jsxs(yl,{type:"button",role:"tab","aria-selected":Qe==="ACTIONS",$active:Qe==="ACTIONS",onClick:()=>rn("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:d.length})]}),E&&r.jsxs(yl,{type:"button",role:"tab","aria-selected":Qe==="CHAT",$active:Qe==="CHAT",$highlight:In>0,"data-drawer-chat-tab":"true",onClick:()=>rn("CHAT"),children:[r.jsx("span",{children:"Chat"}),In>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:In})]})]}),r.jsxs(F1,{ref:Qe==="CHAT"?Un:null,children:[(nt||Qe==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsxs(D1,{children:[r.jsxs(bl,{$tone:gl(an,80,92),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[an.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,an)}%`,background:xl(an,80,92)}})})]}),r.jsxs(bl,{$tone:gl($r,80,92),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[$r.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,$r)}%`,background:xl($r,80,92,me.colors.brandPrimaryLight)}})})]}),r.jsxs(bl,{$tone:gl(Rr,82,92),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[Rr.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Rr)}%`,background:xl(Rr,82,92,me.colors.status.OFFLINE)}})})]}),r.jsxs(bl,{$tone:Tn>0?gl(Tn,75,85):me.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:Tn>0?`${Tn.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Tn>0?Math.min(100,Tn/95*100):0}%`,background:xl(Tn,75,85,me.colors.brandPrimaryLight)}})})]})]}),Ir&&r.jsxs(U1,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",ne.last_seen_at?new Date(ne.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!nt&&r.jsxs(r.Fragment,{children:[r.jsx(db,{telemetryHistory:Cr}),r.jsxs(H1,{children:[r.jsxs(ds,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(Hu,{type:"button",$copied:sn==="ip",onClick:()=>dr("ip",ne.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:ne.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:sn==="ip"?r.jsx(tr,{size:13}):r.jsx(ii,{size:12})})]})})]}),r.jsxs(ds,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:ne.mac_address?r.jsxs(Hu,{type:"button",$copied:sn==="mac",onClick:()=>dr("mac",ne.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:ne.mac_address}),r.jsx("span",{className:"copy-ico",children:sn==="mac"?r.jsx(tr,{size:13}):r.jsx(ii,{size:12})})]}):r.jsx("span",{style:{color:me.colors.textMuted},children:"Não informado"})})]}),r.jsxs(ds,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:ne.spooler_running?me.colors.status.NORMAL:me.colors.status.CRITICAL},children:[r.jsx(Fs,{size:13}),r.jsx("span",{children:ne.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(ds,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[ge(ne.manufacturer||"N/D")," ",ge(ne.model||"")]})]}),r.jsxs(ds,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:ne.serial_number?r.jsxs(Hu,{type:"button",$copied:sn==="serial",onClick:()=>dr("serial",ne.serial_number),title:`Copiar serial (confiança ${ne.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:ne.serial_number}),r.jsx("span",{style:{color:me.colors.textMuted,fontSize:"0.68rem"},children:ne.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:sn==="serial"?r.jsx(tr,{size:13}):r.jsx(ii,{size:12})})]}):r.jsx("span",{style:{color:me.colors.textMuted},children:"Não informado"})})]}),r.jsxs(ds,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(p==null?void 0:p.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:pe,value:lg(ne),onChange:async _=>{const U=_.target.value;if(!(!e||!Be)){Me(!0);try{await ze.updateMachineChassisType(e,Be,U),We({type:"ok",text:`Tipo atualizado para ${Ah(U)} (mapa 3D e energia sincronizados).`})}catch(fe){We({type:"err",text:fe.message})}finally{Me(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${me.colors.borderStrong}`,background:me.colors.bgSurface,color:me.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:j1.map(_=>r.jsx("option",{value:_.value,children:_.label},_.value))}):r.jsx("span",{children:Ah(ne)})})]}),r.jsxs(ds,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:ge(ne.cpu_model||ne.processor||"Não informado")})]}),r.jsxs(ds,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[(Number(ne.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",ne.disk_total_gb||0," GB ",ne.disk_type||"N/D"]})]}),r.jsxs(ds,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:ge(ne.os_version||"Windows")})]})]}),Ee&&(()=>{var Je,et,Ze,dt;const _=Ee.live_estimate||{},U=Ee.installed_projection||{},fe=Ee.period_summary||{},$e=Ee.hardware_profile||{},Ue=(p==null?void 0:p.role)==="ADMIN_N2",Ge=$e.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":$e.power_plan==="POWER_SAVER"?"Economia":$e.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function xe(vt=!1){if(!(!e||!Be)){ke(!0);try{const Rt=await ze.updateMachineEnergyCalibration(e,Be,vt?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:Y.idle!==""?Number(Y.idle):null,custom_active_watts:Y.active!==""?Number(Y.active):null});Rt!=null&&Rt.detail&&we(Rt.detail),H(!1),We({type:"ok",text:vt?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(Rt){We({type:"err",text:Rt.message})}finally{ke(!1)}}}return r.jsxs(Hh,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(zs,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:_.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:_.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:_.total_watts>0?`${Math.round(_.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(fe.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(fe.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(U.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(U.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:fe.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(fe.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(fe.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((Je=_.breakdown)==null?void 0:Je.cpu_watts)||0),"W · Plataforma"," ",Math.round((((et=_.breakdown)==null?void 0:et.platform_watts)||0)+(((Ze=_.breakdown)==null?void 0:Ze.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((dt=_.breakdown)==null?void 0:dt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Ge})]}),Array.isArray(_.warnings)&&_.warnings.length>0&&r.jsx("div",{className:"ps-event",children:_.warnings[0]}),A&&Ue?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:Y.idle,onChange:vt=>S(Rt=>({...Rt,idle:vt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:Y.active,onChange:vt=>S(Rt=>({...Rt,active:vt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:O,onClick:()=>xe(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:O,onClick:()=>H(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:O,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>xe(!1),children:O?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[Ee.city_name||"Ipojuca - PE"," · R$ ",Number(Ee.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),Ue&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>H(!0),children:"Calibrar (W)"})]})]})})()]})]}),!nt&&Qe==="ACTIONS"&&(()=>{var Rt,zn,Zr,Gs,wo,Kn;const _=Th.map(ut=>({...ut,items:d.filter(Et=>qi(Et).group===ut.id)})).filter(ut=>ut.items.length>0&&(Lt==="ALL"||Lt===ut.id)),U=((Rt=je==null?void 0:je.sync)==null?void 0:Rt.status)||"NONE",fe=U==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:U==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:U==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},$e=((zn=je==null?void 0:je.blocked_domains)==null?void 0:zn.length)||0,Ue=((Zr=je==null?void 0:je.blocked_apps)==null?void 0:Zr.length)||0,Ge=((Gs=je==null?void 0:je.allowed_domains)==null?void 0:Gs.length)||0,xe=(p==null?void 0:p.role)==="ADMIN_N2"&&!!D,Je=(p==null?void 0:p.role)==="ADMIN_N2"||(p==null?void 0:p.role)==="TECH_N1",et=(ee==null?void 0:ee.active_session)||null,Ze=!!(ee!=null&&ee.can_connect),dt=!!(ee!=null&&ee.config_enabled),vt=et?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:dt?ee!=null&&ee.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Ze?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!ee&&ue&&r.jsxs(Uh,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Gi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:ue}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>cr(),children:"Tentar novamente"})})]}),ee&&r.jsxs(Uh,{$active:!!et,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Gi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":et?"ACTIVE":dt?Ze?"READY":ee.last_error?"ERROR":"PENDING":"DISABLED",style:{background:vt.bg,color:vt.color},children:vt.label})]}),r.jsx("div",{className:"ra-meta",children:Ze?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:vl(ee.rustdesk_id)}),ee.rustdesk_version?` · v${ee.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):dt?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),ee.last_error&&r.jsx("div",{className:"ra-error",children:ge(ee.last_error)}),et&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:ge(et.user_name||"TI")}),et.reason?` · ${ge(et.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:Je?r.jsxs(r.Fragment,{children:[Ze?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>re({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(Gi,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):z&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:me.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>z(),children:"Configurar Acesso Remoto"}),et&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:q.ending,onClick:()=>Kr(et.session_uuid),children:[r.jsx(zs,{size:12}),r.jsx("span",{children:q.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:me.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),je&&r.jsxs(Hh,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[$e+Ue>0?r.jsx(Xy,{size:13}):r.jsx(Vl,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":U,style:{background:fe.bg,color:fe.color},children:fe.label})]}),r.jsx("div",{className:"ps-counts",children:$e+Ue>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:$e})," ",$e===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:Ue})," ",Ue===1?"programa bloqueado":"programas bloqueados",Ge>0?` · ${Ge} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),U==="ERROR"&&((wo=je.sync)==null?void 0:wo.last_error)&&r.jsx("div",{className:"ps-error",children:ge(je.sync.last_error)}),((Kn=je.sync)==null?void 0:Kn.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",ge(je.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(je.matched_policies||[]).length>0?`Regras: ${je.matched_policies.map(ut=>ge(ut.name)).slice(0,2).join(", ")}${je.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),xe&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>D(ne),children:"Gerenciar bloqueios"})]})]}),r.jsxs(K1,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(Y1,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(Wh,{type:"button",$active:Lt==="ALL",onClick:()=>Ut("ALL"),children:["Todas (",d.length,")"]}),Th.map(ut=>r.jsx(Wh,{type:"button",$active:Lt===ut.id,onClick:()=>Ut(ut.id),children:ut.id==="SYSTEM"?"Sistema":ut.label},ut.id))]}),_.map(ut=>r.jsxs(Q1,{children:[r.jsxs(X1,{children:[r.jsx("span",{children:ut.label}),r.jsx("span",{className:"grp-count",children:ut.items.length})]}),r.jsx(J1,{children:ut.items.map(Et=>{const zr=Et.permittedForCurrentUser,So=ve===Et.code,qs=qi(Et),ys=qs.Icon,es=Et.riskLevel==="MEDIUM"||Et.riskLevel==="HIGH";return r.jsxs(Z1,{type:"button",$risk:Et.riskLevel,disabled:!zr||So,onClick:()=>Zt(Et),title:ge(Et.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(ys,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:qs.label}),r.jsx("span",{className:"act-sub",children:qs.subtitle})]}),r.jsx("span",{className:"act-trail",children:zr?So?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[es&&r.jsx("span",{className:"act-risk-pill",children:Y0[Et.riskLevel]||Et.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(hd,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},Et.code)})})]},ut.id))]})})(),!nt&&Qe==="CHAT"&&E&&r.jsx(tb,{children:l.length===0?r.jsxs(Ki,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(_=>{const U=_.direction==="SERVER_TO_CLIENT",fe=_.created_at?new Date(_.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(nb,{$fromTi:U,children:r.jsxs(rb,{$fromTi:U,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:ge(_.sender)}),fe&&r.jsx("span",{className:"cb-time",children:fe})]}),r.jsx("div",{children:ge(_.message)}),U&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(_.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(e1,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(Ds,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},_.id)})}),!nt&&Qe==="SOFTWARE"&&(()=>{const _=At.loadedMachineId===ne.id?At.items:[],U=_.filter(xe=>xe.install_scope!=="USER").length,fe=_.filter(xe=>xe.install_scope==="USER").length,$e=Jt.trim().toLowerCase(),Ue=_.filter(xe=>_t==="MACHINE"&&xe.install_scope==="USER"||_t==="USER"&&xe.install_scope!=="USER"?!1:$e?`${xe.software_name||""} ${xe.publisher||""} ${xe.version||""}`.toLowerCase().includes($e):!0),Ge=(()=>{const xe=At.updatedAt||ne.software_updated_at;if(!xe)return null;const Je=new Date(xe);return Number.isNaN(Je.getTime())?null:Je.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})();return r.jsxs("div",{"data-drawer-software-panel":"true",children:[r.jsxs(z1,{children:[r.jsxs("div",{className:"sw-search",children:[r.jsx(zd,{size:13}),r.jsx("input",{type:"text","data-drawer-software-search":"true","aria-label":"Filtrar programas instalados na estação",placeholder:"Buscar programa, fabricante ou versão...",value:Jt,onChange:xe=>Wt(xe.target.value)}),Jt&&r.jsx("button",{type:"button",className:"sw-clear","aria-label":"Limpar busca de programas",onClick:()=>Wt(""),children:r.jsx(Hr,{size:12})})]}),r.jsxs("div",{className:"sw-chips-row",children:[r.jsxs("div",{className:"sw-chips",children:[r.jsxs(Du,{type:"button","data-software-scope":"ALL",$active:_t==="ALL",onClick:()=>Ot("ALL"),children:["Todos (",_.length,")"]}),r.jsxs(Du,{type:"button","data-software-scope":"MACHINE",$active:_t==="MACHINE",onClick:()=>Ot("MACHINE"),children:["Sistema (",U,")"]}),r.jsxs(Du,{type:"button","data-software-scope":"USER",$active:_t==="USER",onClick:()=>Ot("USER"),children:["Usuário (",fe,")"]})]}),Ge&&r.jsx("span",{className:"sw-meta",children:Ge})]})]}),At.loading?r.jsx(Ki,{children:"Carregando lista de programas instalados..."}):At.error?r.jsx(Ki,{children:At.error}):_.length===0?r.jsx(Ki,{children:r.jsx("div",{children:"Esta estação ainda não enviou a lista de softwares instalados (ou está aguardando a atualização automática para o agente v2.15.0)."})}):Ue.length===0?r.jsx(Ki,{children:"Nenhum programa encontrado para o filtro informado."}):r.jsx(L1,{children:Ue.map((xe,Je)=>{const et=Number(xe.size_kb)>0?`${(Number(xe.size_kb)/1024).toFixed(Number(xe.size_kb)>=10240?0:1)} MB`:null,Ze=xe.install_date&&/^\d{4}-\d{2}-\d{2}$/.test(xe.install_date)?`${xe.install_date.slice(8,10)}/${xe.install_date.slice(5,7)}/${xe.install_date.slice(0,4)}`:xe.install_date||null,dt=xe.install_scope==="USER";return r.jsxs(O1,{"data-drawer-software-item":"true",children:[r.jsxs("div",{className:"sw-top",children:[r.jsx("span",{className:"sw-name",children:ge(xe.software_name)}),xe.version&&r.jsxs("span",{className:"sw-ver",title:`Versão ${xe.version}`,children:["v",ge(xe.version)]})]}),r.jsxs("div",{className:"sw-sub",children:[r.jsx("span",{className:"sw-pub",title:ge(xe.publisher||""),children:ge(xe.publisher||"Fabricante não informado")}),r.jsxs("span",{className:"sw-tags",children:[et&&r.jsx("span",{children:et}),Ze&&r.jsx("span",{children:Ze}),r.jsx("span",{className:`sw-scope-pill ${dt?"user":"machine"}`,children:dt?"Usuário":"Sistema"})]})]})]},xe.id||`${xe.software_name}-${xe.version}-${Je}`)})})]})})()]}),!nt&&(Qe==="DIAG"||Qe==="SOFTWARE")&&r.jsx(Bu,{children:r.jsxs(W1,{type:"button",onClick:vo,disabled:ye,children:[r.jsx(Wl,{size:14}),r.jsx("span",{children:ye?"Sincronizando com o agente...":Qe==="SOFTWARE"?"Sincronizar lista de programas":"Atualizar telemetria agora"})]})}),!nt&&Qe==="ACTIONS"&&(()=>{const _=Wn[0]||null,U=Hn||(_?{taskId:_.task_id,taskCode:_.task_code,title:qi({code:_.task_code,title:_.task_code}).label,status:_.status||"COMPLETED",summary:ge(_.output_summary||"Execução registrada no histórico."),timestamp:new Date(_.completed_at||_.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(Ue=>Ue.code===_.task_code)||null}:null),fe=U?Gh(U.status):null,$e=U&&(U.status==="RUNNING"||U.status==="DISPATCHED"||U.status==="PENDING");return r.jsx(Bu,{children:r.jsxs(eb,{$tone:fe?fe.color:me.colors.textMuted,$pulsing:!!$e,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:U?`Última ação: ${U.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:U?`${fe.label} · ${U.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),U&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>yn(U),children:"Ver retorno"})]})})})(),!nt&&Qe==="CHAT"&&E&&r.jsx(Bu,{children:(p==null?void 0:p.role)!=="VIEWER"?r.jsxs(sb,{onSubmit:Ke,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:P,onChange:_=>rt(_.target.value)}),r.jsxs("button",{type:"submit",disabled:st||!P.trim(),children:[r.jsx(Vy,{size:13}),r.jsx("span",{children:"Enviar"})]})]}):r.jsx("div",{style:{fontSize:"0.74rem",color:me.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(ot==null?void 0:ot.open)&&r.jsx(Yi,{onClick:()=>Vt(null),children:r.jsxs(Qi,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(Xi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Ji,{$tone:"brand",children:r.jsx(Fs,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ge(ne.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:ne.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(us,{type:"button",onClick:()=>Vt(null),"aria-label":"Fechar",children:r.jsx(Hr,{size:15})})})]}),ot.loading&&r.jsxs(Vh,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(Ds,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),ot.error&&r.jsx(Jo,{$tone:"danger",children:ot.error}),!ot.loading&&ot.printers.length>0&&r.jsx(lb,{children:ot.printers.map(_=>{const U=_.id===ot.selectedId;return r.jsxs(cb,{$selected:U,$source:_.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:U,onChange:()=>Vt(fe=>fe&&{...fe,selectedId:_.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(Fs,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:_.name}),r.jsx("span",{className:"pr-tag",children:_.source==="NETWORK"?"Rede":_.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[_.ip_address,_.model?` · ${_.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:U&&r.jsx(tr,{size:11,strokeWidth:2.4})})]},_.id)})}),r.jsxs(Zo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:me.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(gn,{type:"button",onClick:()=>Vt(null),children:"Cancelar"}),r.jsx(gn,{type:"button",$variant:"primary",disabled:!ot.selectedId,onClick:wn,children:"Instalar impressora"})]})]})]})}),Q.open&&r.jsx(Yi,{onClick:()=>Xe({open:!1,task:null}),children:r.jsxs(Qi,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[r.jsxs(Xi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Ji,{$tone:"danger",children:r.jsx(zs,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Requer confirmação"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(us,{type:"button",onClick:()=>Xe({open:!1,task:null}),"aria-label":"Fechar",children:r.jsx(Hr,{size:15})})})]}),r.jsxs(Wu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ge(ne.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:ne.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),r.jsx(Jo,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(Zo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:me.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(gn,{type:"button",onClick:()=>Xe({open:!1,task:null}),children:"Cancelar"}),r.jsxs(gn,{type:"button",$variant:"danger",onClick:hr,children:[r.jsx(zs,{size:13}),r.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),Ve&&(()=>{const U=qi({code:Ve.taskCode,title:Ve.title}).Icon,fe=Gh(Ve.status),$e=ub(Ve.summary),Ue=Ve.status==="RUNNING"||Ve.status==="DISPATCHED"||Ve.status==="PENDING",Ge=Ve.status==="FAILED"||Ve.status==="EXPIRED",xe=Ge?"error":Ue?"active":"done",Je=Ge?"error":Ue?"pending":"done";return r.jsx(Yi,{onClick:$n,children:r.jsxs(Qi,{onClick:et=>et.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Ve.title}`,children:[r.jsxs(Xi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Ji,{$tone:fe.tone==="danger"?"danger":fe.tone==="warning"?"warning":"brand",children:r.jsx(U,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Ve.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ge(ne.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:ne.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Ve.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(Oh,{$color:fe.color,$bgColor:fe.bg,children:[r.jsx("span",{className:"dot"}),fe.label]}),r.jsx(us,{type:"button",onClick:$n,"aria-label":"Fechar",children:r.jsx(Hr,{size:15})})]})]}),r.jsxs(ob,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Uu,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(tr,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Uu,{$state:xe,children:[r.jsx("span",{className:"st-mark",children:xe==="done"?r.jsx(tr,{size:10,strokeWidth:2.5}):xe==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:xe==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Uu,{$state:Je,children:[r.jsx("span",{className:"st-mark",children:Je==="done"?r.jsx(tr,{size:10,strokeWidth:2.5}):Je==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:Je==="error"?"Falha / TTL":"Retorno recebido"})]})]}),$e.structured?r.jsx(ib,{children:$e.items.map((et,Ze)=>r.jsxs(ab,{children:[r.jsx("dt",{children:et.label}),r.jsx("dd",{children:et.value})]},Ze))}):r.jsxs(Vh,{$tone:fe.tone==="danger"?"danger":fe.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Ge?r.jsx(yo,{size:16}):Ue?r.jsx(Ds,{size:16}):r.jsx(tr,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:fe.lead}),r.jsx("span",{className:"on-msg",children:$e.message})]})]}),r.jsxs(Zo,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(gn,{type:"button",$variant:"ghost",$copied:sn==="report",onClick:()=>dr("report",$e.message),title:"Copiar saída completa da tarefa",children:[sn==="report"?r.jsx(tr,{size:13}):r.jsx(ii,{size:13}),r.jsx("span",{children:sn==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Ve.taskRef&&!Ue&&r.jsxs(gn,{type:"button",onClick:()=>xs(Ve.taskRef,Ve.paramsRef||{}),children:[r.jsx(Wl,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(gn,{type:"button",$variant:"primary",onClick:$n,children:"Fechar"})]})]})]})})})(),ht&&r.jsx(Yi,{onClick:()=>ar(!1),children:r.jsxs(Qi,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(Xi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Ji,{$tone:"warning",children:r.jsx(Ul,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover estação do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Remoção reversível"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Movida para Inventário → Revogados"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(us,{type:"button",onClick:()=>ar(!1),"aria-label":"Fechar",children:r.jsx(Hr,{size:15})})})]}),r.jsxs(Wu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ge(ne.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:ne.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:ge(ne.sector_name||"N/D")})]})]}),r.jsxs(Jo,{$tone:"warning",children:["Esta estação sairá do Mapa 3D e do Painel Rede, mas permanecerá salva em"," ",r.jsx("strong",{children:"Inventário → Computadores → Revogados"}),". Um Admin N2 poderá reativá-la a qualquer momento ou excluí-la definitivamente."]}),r.jsxs(Zo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:me.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(gn,{type:"button",onClick:()=>ar(!1),children:"Cancelar"}),r.jsx(gn,{type:"button",$variant:"danger","data-drawer-confirm-remove":"true",onClick:async()=>{ar(!1),K&&await K(ne.id)},children:"Mover para Revogados"})]})]})]})}),q.open&&r.jsx(Yi,{onClick:()=>!q.busy&&!q.ending&&re(_=>({..._,open:!1})),children:r.jsxs(Qi,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(Xi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Ji,{$tone:"brand",children:r.jsx(Gi,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:q.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ge(ne.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",vl(((Xr=q.connection)==null?void 0:Xr.rustdesk_id)||(ee==null?void 0:ee.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(us,{type:"button",onClick:()=>re(_=>({..._,open:!1})),"aria-label":"Fechar",children:r.jsx(Hr,{size:15})})})]}),q.error&&r.jsx(Jo,{$tone:"danger",children:q.error}),q.step==="CONFIRM"?(()=>{const _=qh(ee),U=q.reason.trim().length,fe=Math.max(0,5-U),$e=!_||U>=5,Ue=!!(q.error&&_&&U<5);return r.jsxs("form",{noValidate:!0,onSubmit:Rn,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(Wu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ge(ne.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:vl(ee==null?void 0:ee.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(ee==null?void 0:ee.server_host)||"Self-Hosted"})]})]}),r.jsxs(V1,{$ok:$e,$invalid:Ue,children:[r.jsxs("div",{className:"rf-head",children:[r.jsx("label",{htmlFor:"remote-session-reason",children:_?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),_&&r.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:$e?"✓ Pronto para conectar":`Faltam ${fe} caractere${fe===1?"":"s"}`})]}),r.jsx("input",{ref:Gr,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":_,"aria-invalid":Ue,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:q.reason,onChange:Ge=>re(xe=>({...xe,reason:Ge.target.value,error:""}))}),r.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[r.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),pb.map(Ge=>r.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":Ge,"data-active":q.reason.trim()===Ge?"true":"false",onClick:()=>{var xe;re(Je=>({...Je,reason:Ge,error:""}));try{(xe=Gr.current)==null||xe.focus()}catch{}},children:Ge},Ge))]})]}),r.jsx(Jo,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(Zo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:me.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(gn,{type:"button",disabled:q.busy,onClick:()=>re(Ge=>({...Ge,open:!1})),children:"Cancelar"}),r.jsx(gn,{type:"submit",$variant:"primary",disabled:q.busy,"data-remote-confirm-connect":"true",children:q.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Jo,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(q1,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((He=q.connection)==null?void 0:He.launch_uri)||"#","data-remote-launch-uri":((Vs=q.connection)==null?void 0:Vs.launch_uri)||"",children:[r.jsx(Gi,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((en=q.connection)==null?void 0:en.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(G1,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:vl((qn=q.connection)==null?void 0:qn.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((ct=q.connection)==null?void 0:ct.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(Qy,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:q.showPassword?((Jr=q.connection)==null?void 0:Jr.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(gn,{type:"button",onClick:()=>re(_=>({..._,showPassword:!_.showPassword})),children:[q.showPassword?r.jsx(sg,{size:13}):r.jsx(rg,{size:13}),r.jsx("span",{children:q.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(gn,{type:"button",$copied:q.copiedPass,onClick:()=>{var _,U;(_=q.connection)!=null&&_.session_password&&((U=navigator.clipboard)==null||U.writeText(q.connection.session_password).catch(()=>{}),re(fe=>({...fe,copiedPass:!0})),setTimeout(()=>re(fe=>({...fe,copiedPass:!1})),1800))},children:[q.copiedPass?r.jsx(tr,{size:13}):r.jsx(ii,{size:13}),r.jsx("span",{children:q.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(Zo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:me.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(gn,{type:"button",disabled:q.ending,onClick:()=>re(_=>({..._,open:!1})),children:"Manter aberta"}),r.jsxs(gn,{type:"button",$variant:"danger",disabled:q.ending,"data-remote-end-session":"true",onClick:()=>{var _;return Kr((_=q.session)==null?void 0:_.session_uuid)},children:[r.jsx(zs,{size:13}),r.jsx("span",{children:q.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const Kh={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},Yh={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},Qh={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function hb(e,s=15){switch(e){case"PRINTER":return r.jsx(Fs,{size:s});case"SWITCH":return r.jsx(Ld,{size:s});case"ROUTER":case"ACCESS_POINT":return r.jsx(og,{size:s});case"UPS":return r.jsx(zs,{size:s});default:return r.jsx(ci,{size:s})}}function mb(e){if(e==null||Number.isNaN(Number(e)))return"—";const s=Math.max(0,Math.floor(Number(e))),i=Math.floor(s/86400),l=Math.floor(s%86400/3600),d=Math.floor(s%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const gb=N.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,xb=N.aside`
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
`,yb=N.div`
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
`,bb=N.button`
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
`,vb=N.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Xh=N.span`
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
`,wb=N.button`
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
`,Sb=N.div`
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
`,ps=N.section`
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
`,Jh=N.div`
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
`,jb=N.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,kb=N.div`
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
`,Nb=N.div`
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
`,_b=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,fs=N.button`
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
`,wl=N.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,Eb=N.div`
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
`,Zh=N.div`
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
`,Cb=N.div`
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
`,$b=N.div`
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
`,Rb=N.table`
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
`,Ib=N.div`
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
`;function Ab({token:e,deviceId:s,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:p,onDeletedDevice:h,onUpdatedDevice:g,onOpenUnitInMap:x,onOpenProbeMachine:F}){var pe,Me,q,re,ye,Pe;const[C,D]=w.useState(null),[z,X]=w.useState(30),[oe,se]=w.useState(!0),[B,W]=w.useState(!1),[E,R]=w.useState(!1),[de,K]=w.useState(null),he=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ie=(i==null?void 0:i.role)==="ADMIN_N2",ve=w.useCallback(async()=>{if(!(!e||!s))try{const P=await ze.getNetworkDeviceDetail(e,s,z);D(P)}catch(P){K({tone:"danger",text:P.message||"Falha ao carregar ativo de rede."})}finally{se(!1)}},[e,s,z]);if(w.useEffect(()=>{se(!0),K(null),ve()},[ve,l]),!s)return null;const y=(C==null?void 0:C.device)||null,je=(C==null?void 0:C.snapshots)||[],Ae=(C==null?void 0:C.alerts)||[],ee=(C==null?void 0:C.unit_probe)||null,G=(C==null?void 0:C.print_audit)||null,ue=(y==null?void 0:y.metrics)||{},Te=Kh[y==null?void 0:y.device_type]||Kh.OTHER,Ee=y!=null&&y.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:Yh[y==null?void 0:y.health_status]||Yh.UNKNOWN,we=()=>{var rt;const P=(y==null?void 0:y.ip_address)||(y==null?void 0:y.hostname);P&&((rt=navigator.clipboard)==null||rt.writeText(P).catch(()=>{}),R(!0),setTimeout(()=>R(!1),1800))},A=async()=>{var P;if(!(!y||B)){W(!0),K(null);try{const rt=await ze.probeNetworkDeviceNow(e,y.id);K({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((P=rt.probe_machine)==null?void 0:P.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(rt){K({tone:"danger",text:rt.message})}finally{W(!1)}}},H=async()=>{if(!(!y||B)){W(!0),K(null);try{const P=!y.maintenance_mode,rt=await ze.updateNetworkDevice(e,y.id,{maintenance_mode:P});K({tone:"ok",text:P?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),g==null||g(rt.device),await ve()}catch(P){K({tone:"danger",text:P.message})}finally{W(!1)}}},Y=async P=>{try{await ze.acknowledgeNetworkAlert(e,P),await ve()}catch(rt){K({tone:"danger",text:rt.message})}},S=async(P,rt)=>{if(!(!he||B||!P)){W(!0),K(null);try{await ze.dispatchAuthorizedTask(e,{machineId:P,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(y==null?void 0:y.name)||(y==null?void 0:y.ip_address)})`}),K({tone:"ok",text:`Reinício do Spooler enviado para ${rt||"a estação"}. A fila deve normalizar em instantes.`})}catch(st){K({tone:"danger",text:st.message||"Falha ao reiniciar spooler."})}finally{W(!1)}}},O=async()=>{if(!(!y||!ie||B)&&window.confirm(`Remover "${y.name}" (${y.ip_address||y.hostname||"sem IP"}) do monitoramento?`)){W(!0);try{await ze.deleteNetworkDevice(e,y.id),h==null||h(y.id),d==null||d()}catch(P){K({tone:"danger",text:P.message}),W(!1)}}},ke=Math.max(20,...je.map(P=>P.latency_ms!==null&&P.latency_ms!==void 0?Number(P.latency_ms):0));return r.jsx(gb,{onClick:d,"data-network-drawer":"true",children:r.jsxs(xb,{onClick:P=>P.stopPropagation(),children:[r.jsxs(yb,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[hb(y==null?void 0:y.device_type,13),Te.label,y!=null&&y.unit_name?` · ${y.unit_name}`:""]}),r.jsx("h2",{children:(y==null?void 0:y.name)||(oe?"Carregando ativo...":"Ativo de Rede")}),y&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Xh,{$bg:Ee.bg,$fg:Ee.fg,$dot:Ee.dot,children:[r.jsx("span",{className:"dot"}),Ee.label]}),r.jsxs(wb,{type:"button",onClick:we,title:y.ip_address?"Copiar endereço IP":"Copiar hostname",children:[y.ip_address||y.hostname||"Aguardando DHCP",E?r.jsx(tr,{size:12}):r.jsx(ii,{size:12})]}),y.hostname&&y.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:y.hostname}),y.sector_name&&r.jsx("span",{children:y.sector_name})]})]}),r.jsx(bb,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:r.jsx(Hr,{size:16})})]}),r.jsxs(vb,{children:[oe&&!y&&r.jsx(wl,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),de&&r.jsx(wl,{$tone:de.tone,children:de.text}),y&&r.jsxs(r.Fragment,{children:[y.status_reason&&y.health_status!=="ONLINE"&&r.jsxs(wl,{$tone:y.health_status==="OFFLINE"||y.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",y.status_reason]}),r.jsxs(Sb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:y.latency_ms!==null&&y.latency_ms!==void 0?`${y.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:y.packet_loss_pct!==null&&y.packet_loss_pct!==void 0?`${y.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:mb(y.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:ue.snmp_ok?"Ativo":ue.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(ps,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Vl,{size:14})," Ações operacionais"]}),(ee==null?void 0:ee.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:ee.elected_machine.hostname}),ee.failover_active?" (failover)":""]})]}),r.jsxs(_b,{children:[he&&r.jsxs(fs,{type:"button",$variant:"primary",onClick:A,disabled:B,children:[r.jsx(Wl,{size:14})," Testar agora"]}),(ee==null?void 0:ee.elected_machine)&&F&&r.jsxs(fs,{type:"button",onClick:()=>F(ee.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(pa,{size:14}),ee.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),y.management_url&&r.jsx(fs,{type:"button",onClick:()=>window.open(y.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),y.sector_id&&x&&r.jsxs(fs,{type:"button",onClick:()=>{x(y.unit_id,y.id),d==null||d()},children:[r.jsx(Gl,{size:14})," Ver no Mapa 3D"]}),he&&r.jsx(fs,{type:"button",onClick:H,disabled:B,children:y.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),he&&p&&r.jsxs(fs,{type:"button",onClick:()=>p(y),children:[r.jsx(Ll,{size:14})," Editar"]}),ie&&r.jsxs(fs,{type:"button",$variant:"danger",onClick:O,disabled:B,children:[r.jsx(Ul,{size:14})," Excluir"]})]})]}),y.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(ps,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Fs,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[ue.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:ue.printer_status}),ue.page_count!==null&&ue.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(ue.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(ue.printer_errors)&&ue.printer_errors.length>0&&r.jsxs(wl,{$tone:"danger",children:[r.jsx(yo,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",ue.printer_errors.join(" · ")]}),Array.isArray(ue.toners)&&ue.toners.length>0?ue.toners.map((P,rt)=>{const st=P.level_pct,bt=st!==null&&st<=Number(y.toner_crit_pct??5),Ht=st!==null&&!bt&&st<=Number(y.toner_warn_pct??15),We=P.color&&P.color.startsWith("#")?P.color:Qh[P.color]||Qh.black;return r.jsxs(Jh,{$color:We,$warn:Ht,$crit:bt,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:P.name}),r.jsx("span",{className:"t-pct",children:st!==null?`${st}%`:P.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${st!==null?st:100}%`}})})]},`${P.name}-${rt}`)}):r.jsx("span",{className:"sec-sub",children:ue.snmp_ok||ue.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(ps,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Ds,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((pe=G==null?void 0:G.live_queue)==null?void 0:pe.length)||0," na fila das estações",(G==null?void 0:G.ipp_queued_count)!==null&&(G==null?void 0:G.ipp_queued_count)!==void 0?` · ${G.ipp_queued_count} na impressora (IPP)`:""]})]}),G!=null&&G.live_queue&&G.live_queue.length>0?G.live_queue.map(P=>r.jsxs(Ib,{$err:!!P.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[P.user_name," · ",P.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[P.job_status,P.pages_total>0?` · ${P.pages_printed}/${P.pages_total} pág(s)`:""]})]}),he&&P.machine_id&&r.jsx(fs,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:B,onClick:()=>S(P.machine_id,P.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${P.machine_id}-${P.spooler_job_id}-${P.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(ps,{"data-printer-audit":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ci,{size:14})," Impressões auditadas (por quem)"]}),r.jsx(Cb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(P=>r.jsx("button",{type:"button",className:z===P.d?"active":"",onClick:()=>X(P.d),children:P.label},P.d))})]}),r.jsxs($b,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((Me=G==null?void 0:G.totals)==null?void 0:Me.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs (",z,"d)"]}),r.jsx("span",{className:"mk-val",children:((q=G==null?void 0:G.totals)==null?void 0:q.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((re=G==null?void 0:G.totals)==null?void 0:re.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((ye=G==null?void 0:G.totals)==null?void 0:ye.errors_period)||0)>0?"#C81E1E":void 0},children:((Pe=G==null?void 0:G.totals)==null?void 0:Pe.errors_period)??0})]})]}),G!=null&&G.by_user&&G.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(Rb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:G.by_user.slice(0,8).map(P=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:P.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(P.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:P.jobs_count}),r.jsx("td",{className:"num",children:P.pages_total})]},P.user_name))})]}),G.recent_jobs&&G.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),G.recent_jobs.slice(0,6).map(P=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:P.user_name})," · ",P.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:P.status==="ERROR"?"#C81E1E":"#334155"},children:[P.status==="ERROR"?"Erro":`${P.pages} pág`," ·"," ",new Date(P.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},P.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(y.device_type==="SWITCH"||y.device_type==="ROUTER"||y.device_type==="ACCESS_POINT")&&r.jsxs(ps,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Ld,{size:14})," Interfaces & Portas"]}),ue.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:ue.ports_up??0})," / ",ue.ports_total," UP"]}):null]}),Array.isArray(ue.ports)&&ue.ports.length>0?r.jsx(jb,{children:ue.ports.map(P=>r.jsxs(kb,{$up:P.status==="UP",title:`${P.name} — ${P.status}${P.speed_mbps?` (${P.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",P.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:P.name}),r.jsx("span",{className:"p-spd",children:P.status==="UP"?P.speed_mbps>=1e3?`${(P.speed_mbps/1e3).toFixed(0)} Gbps`:P.speed_mbps?`${P.speed_mbps} Mbps`:"UP":"DOWN"})]},`${P.index}-${P.name}`))}):r.jsx("span",{className:"sec-sub",children:ue.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),y.device_type==="UPS"&&r.jsxs(ps,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(zs,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Xh,{$bg:ue.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:ue.on_battery?"#991B1B":"#166534",$dot:ue.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),ue.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(Jh,{$color:ue.battery_pct!==null&&ue.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:ue.battery_pct!==null&&ue.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:ue.battery_pct!==null&&ue.battery_pct!==void 0?`${ue.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${ue.battery_pct??0}%`}})})]}),r.jsxs(Zh,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:ue.input_voltage!==null&&ue.input_voltage!==void 0?`${ue.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:ue.output_load_pct!==null&&ue.output_load_pct!==void 0?`${ue.output_load_pct}%`:"—"})]})]}),je.length>0&&r.jsxs(ps,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Ds,{size:14})," Últimas ",je.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(Nb,{children:je.map((P,rt)=>{const st=P.health_status==="OFFLINE"||P.health_status==="CRITICAL",bt=P.health_status==="WARNING",Ht=st?100:Math.max(18,Math.min(100,Math.round((P.latency_ms||3)/ke*100))),We=st?"#C81E1E":bt?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${Ht}%`,background:We},title:`${P.health_status} · ${P.latency_ms!==null?`${P.latency_ms}ms`:"sem resposta"}`},P.id||rt)})})]}),Ae.length>0&&r.jsxs(ps,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(yo,{size:14})," Histórico de alertas (",Ae.length,")"]})}),Ae.slice(0,6).map(P=>r.jsxs(Eb,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:P.message}),r.jsxs("div",{className:"a-meta",children:[P.status," · ",P.alert_type,P.acknowledged_by?` · Reconhecido por ${P.acknowledged_by}`:""]})]}),P.status==="OPEN"&&he&&r.jsxs(fs,{type:"button",onClick:()=>Y(P.id),children:[r.jsx(Zy,{size:13})," Reconhecer"]})]},P.id))]}),r.jsxs(ps,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(Zh,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:y.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:y.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:y.hostname||y.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:y.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:y.hostname&&y.mac_address?"Automático (Hostname/DNS + MAC)":y.hostname?"Automático (Hostname/DNS)":y.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(ue.open_ports)&&ue.open_ports.length>0?ue.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:y.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[y.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:y.last_checked_at?`${new Date(y.last_checked_at).toLocaleString("pt-BR")} (${y.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const ai="__NO_NEIGHBORHOOD__",Tb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],em={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function go(e){return ge(String((e==null?void 0:e.neighborhood)||"").trim())}function ui(e){return go(e)||ai}function Sl(e){return e===ai?"Sem bairro":e}function tm(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const Pb=xa`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Mb=N.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,zb=N.button`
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
    background: ${({$dotColor:e})=>e||Nt.CRITICAL.accent};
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
`,Lb=N.div`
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
`,nm=N.button`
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
`,Ob=N.div`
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
  animation: ${Pb} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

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
`,Fb=N.div`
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
`,Db=N.button`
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
`,Bb=N.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,rm=N.button`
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
    background: ${Nt.CRITICAL.accent};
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
`,Hb=N.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,Ub=N.div`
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
`,Wb=N.button`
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
    color: ${Nt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${Nt.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${la};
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
`,Vb=N.div`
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
`,Gb=N.div`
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
`;function qb({units:e=[],selectedUnitId:s=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Te,Ee,we;const[p,h]=w.useState(!1),[g,x]=w.useState(""),[F,C]=w.useState(0),D=w.useRef(null),z=w.useRef(null),X=w.useMemo(()=>e.find(A=>Number(A.id)===Number(s))||e[0]||null,[e,s]),oe=w.useMemo(()=>{var H,Y;const A=new Map;for(const S of e){const O=ui(S),ke=A.get(O)||{key:O,label:Sl(O),count:0,criticalCount:0,totalMachines:0};ke.count+=1,ke.criticalCount+=Number(((H=S.summary)==null?void 0:H.CRITICAL)||0),ke.totalMachines+=Number(((Y=S.summary)==null?void 0:Y.total)||0),A.set(O,ke)}return[...A.values()].sort((S,O)=>S.key===ai?1:O.key===ai?-1:S.label.localeCompare(O.label,"pt-BR"))},[e]),se=w.useMemo(()=>i==="ALL"?"ALL":oe.some(A=>A.key===i)?i:"ALL",[i,oe]),B=w.useMemo(()=>se==="ALL"?e:e.filter(A=>ui(A)===se),[e,se]),W=w.useMemo(()=>{const A=tm(g.trim());return A?B.filter(H=>tm(`${ge(H.name)} ${H.code||""} ${go(H)} ${em[H.unit_type]||H.unit_type||""}`).includes(A)):B},[B,g]),E=w.useMemo(()=>{if(!(se==="ALL"&&!g.trim()&&oe.length>1))return[{key:"FLAT",label:null,items:W}];const H=new Map;for(const Y of W){const S=ui(Y);H.has(S)||H.set(S,{key:S,label:Sl(S),items:[]}),H.get(S).items.push(Y)}return[...H.values()].sort((Y,S)=>Y.key===ai?1:S.key===ai?-1:Y.label.localeCompare(S.label,"pt-BR"))},[W,se,g,oe.length]),R=w.useMemo(()=>E.flatMap(A=>A.items),[E]);w.useEffect(()=>{if(!p)return;const A=H=>{D.current&&!D.current.contains(H.target)&&h(!1)};return document.addEventListener("mousedown",A),()=>document.removeEventListener("mousedown",A)},[p]),w.useEffect(()=>{const A=H=>{var Y,S;if((H.ctrlKey||H.metaKey)&&H.key.toLowerCase()==="k"){const O=String(((Y=document.activeElement)==null?void 0:Y.tagName)||"").toLowerCase();if(!!((S=document.activeElement)!=null&&S.closest('[role="dialog"]'))&&(O==="input"||O==="textarea"||O==="select"))return;H.preventDefault(),h(pe=>!pe)}else H.key==="Escape"&&p&&h(!1)};return window.addEventListener("keydown",A),()=>window.removeEventListener("keydown",A)},[p]),w.useEffect(()=>{if(p){const A=R.findIndex(H=>Number(H.id)===Number(s));C(A>=0?A:0),setTimeout(()=>{var H;return(H=z.current)==null?void 0:H.focus()},20)}else x("")},[p]),w.useEffect(()=>{C(0)},[se,g]);const de=A=>{A&&(d&&d(A.id),h(!1))},K=A=>{if(B.length<=1)return;const H=B.findIndex(S=>Number(S.id)===Number(s)),Y=H<0?0:(H+A+B.length)%B.length;d&&d(B[Y].id)},he=A=>{if(A.key==="ArrowDown")A.preventDefault(),R.length>0&&C(H=>(H+1)%R.length);else if(A.key==="ArrowUp")A.preventDefault(),R.length>0&&C(H=>(H-1+R.length)%R.length);else if(A.key==="Enter"){A.preventDefault();const H=R[F];H&&de(H)}else A.key==="Escape"&&(A.preventDefault(),h(!1))},ie=se!=="ALL"?Sl(se):go(X)||"Todas",ve=ge((X==null?void 0:X.name)||"Selecionar unidade"),y=Number(((Te=X==null?void 0:X.summary)==null?void 0:Te.total)||0),je=Number(((Ee=X==null?void 0:X.summary)==null?void 0:Ee.CRITICAL)||0)>0,Ae=Number(((we=X==null?void 0:X.summary)==null?void 0:we.OFFLINE_24H)||0)>0,ee=je?Nt.CRITICAL.accent:Ae?Nt.OFFLINE_24H.accent:null,G=B.findIndex(A=>Number(A.id)===Number(s)),ue=se==="ALL"?"todas as unidades":`bairro ${Sl(se)}`;return r.jsxs(Mb,{ref:D,"data-unit-picker":"root",children:[r.jsxs(zb,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:se!=="ALL",$dotColor:ee,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${ve} · ${ie} (${y} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h(A=>!A),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(Gl,{size:12}),r.jsx("span",{children:ie})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:ve}),r.jsx("span",{className:"p-cnt",children:y}),ee&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(Ol,{size:13})})]}),B.length>1&&r.jsxs(Lb,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(nm,{type:"button","data-unit-picker":"prev",onClick:()=>K(-1),title:`Unidade anterior em ${ue} (${G>=0?`${G+1}/${B.length}`:B.length})`,"aria-label":`Unidade anterior em ${ue}`,children:r.jsx(Md,{size:13})}),r.jsx(nm,{type:"button","data-unit-picker":"next",onClick:()=>K(1),title:`Próxima unidade em ${ue} (${G>=0?`${G+1}/${B.length}`:B.length})`,"aria-label":`Próxima unidade em ${ue}`,children:r.jsx(hd,{size:13})})]}),p&&r.jsxs(Ob,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(Fb,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(zd,{size:14})}),r.jsx("input",{ref:z,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:g,onChange:A=>x(A.target.value),onKeyDown:he}),g&&r.jsx(Db,{type:"button",onClick:()=>x(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(Hr,{size:13})})]}),r.jsxs(Bb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(rm,{type:"button",role:"tab","aria-selected":se==="ALL","data-neighborhood-chip":"ALL",$active:se==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),oe.map(A=>{const H=se===A.key;return r.jsxs(rm,{type:"button",role:"tab","aria-selected":H,"data-neighborhood-chip":A.key,$active:H,onClick:()=>l&&l(H?"ALL":A.key),title:`${A.label}: ${A.count} ${A.count===1?"unidade":"unidades"} (${A.totalMachines} PCs)`,children:[A.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:A.label}),r.jsx("span",{className:"n-cnt",children:A.count})]},A.key)})]}),r.jsx(Hb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:R.length===0?r.jsxs(Vb,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{x(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(A=>r.jsxs(Qt.Fragment,{children:[A.label&&r.jsxs(Ub,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(Gl,{size:11}),r.jsx("span",{children:A.label})]}),r.jsxs("span",{className:"g-cnt",children:[A.items.length," ",A.items.length===1?"unidade":"unidades"]})]}),A.items.map(H=>{var P,rt,st,bt;const Y=R.findIndex(Ht=>Number(Ht.id)===Number(H.id)),S=Number(H.id)===Number(s),O=Y===F,ke=ge(H.name),pe=go(H),Me=em[H.unit_type]||H.unit_type||"USF",q=Number(((P=H.summary)==null?void 0:P.total)||0),re=Number(((rt=H.summary)==null?void 0:rt.CRITICAL)||0),ye=Number(((st=H.summary)==null?void 0:st.OFFLINE_24H)||0),Pe=Number(((bt=H.summary)==null?void 0:bt.pending_messages)||0);return r.jsxs(Wb,{type:"button",role:"option","aria-selected":S,"data-unit-option":H.id,$selected:S,$highlighted:O,onMouseEnter:()=>C(Y),onClick:()=>de(H),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:ke})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:Me}),H.code&&r.jsxs("span",{children:["· ",H.code]}),!A.label&&pe&&r.jsxs("span",{children:["· ",pe]})]})]}),r.jsxs("div",{className:"u-right",children:[re>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${re} em estado crítico`,children:["● ",re]}),ye>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${ye} offline há mais de 24h`,children:[r.jsx(Ds,{size:10}),ye]}),Pe>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${Pe} mensagem(ns) pendente(s)`,children:[r.jsx(fo,{size:10}),Pe]}),r.jsxs("span",{className:"u-pcs",children:[q," ",q===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:S&&r.jsx(tr,{size:13,strokeWidth:2.4})})]})]},H.id)})]},A.key))}),r.jsxs(Gb,{children:[r.jsxs("span",{children:[R.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",oe.length," ",oe.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Kb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Vu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Yb=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function sm(e,s="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||s}function om(e,s=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(s||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const Qb=N.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,Xb=N.div`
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
`,Jb=N.div`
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
`,Zb=N.button`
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
`,im=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,ei=N.button`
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
`,ev=N.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,ti=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,xn=N.div`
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
`,tv=N.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,nv=N.button`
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
`,Gu=N.label`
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
`,rv=N.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,sv=N.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,ea=N.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,ov=N.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,am=N.button`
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
`;function iv({isOpen:e,initialMode:s="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:p=[],onClose:h,onCreateUnit:g,onUpdateUnit:x,onDeleteUnit:F,onCreateSector:C,onUpdateSector:D,onDeleteSector:z,onApplyCorporateTemplate:X=null,onReorganizeUnitLayout:oe=null,defaultFloorLevel:se=1}){var Vt;const[B,W]=w.useState(s),[E,R]=w.useState(!1),[de,K]=w.useState(""),[he,ie]=w.useState(""),[ve,y]=w.useState(""),[je,Ae]=w.useState(!1),[ee,G]=w.useState("USF"),[ue,Te]=w.useState(""),[Ee,we]=w.useState(""),[A,H]=w.useState(!0),[Y,S]=w.useState(""),O=w.useMemo(()=>{const Q=new Set(Tb);for(const Xe of i){const ht=go(Xe);ht&&Q.add(ht)}return[...Q].sort((Xe,ht)=>Xe.localeCompare(ht,"pt-BR"))},[i]),[ke,pe]=w.useState(""),[Me,q]=w.useState(""),[re,ye]=w.useState(!1),[Pe,P]=w.useState("CONS"),[rt,st]=w.useState(1),[bt,Ht]=w.useState(!0),[We,Ve]=w.useState(!0),[yn,Hn]=w.useState(!1),[Xt,Lt]=w.useState(""),[Ut,nt]=w.useState(""),[bn,Qe]=w.useState("9"),[rn,At]=w.useState("5"),[vn,Jt]=w.useState(""),Wt=w.useMemo(()=>i.filter(Q=>Number(Q.id)!==Number(l==null?void 0:l.id)),[i,l]),_t=w.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(Q=>Number(Q.id)!==Number(d==null?void 0:d.id)),[l,d]),Ot=w.useMemo(()=>d?p.filter(Q=>Number(Q.sector_id)===Number(d.id)).length:0,[p,d]),sr=Number(((Vt=l==null?void 0:l.summary)==null?void 0:Vt.total)??p.length??0),or=l==null?void 0:l.id,sn=d==null?void 0:d.id;if(w.useEffect(()=>{var Q,Xe;e&&(W(s),K(""),R(!1),s==="CREATE_UNIT"?(ie(""),y(""),Ae(!1),G("USF"),Te(""),we(""),H(!0)):s==="EDIT_UNIT"&&l?(ie(ge(l.name||"")),y(l.code||""),Ae(!0),G(l.unit_type||"USF"),Te(go(l)),we(ge(l.address||""))):s==="DELETE_UNIT"?S((Q=Wt[0])!=null&&Q.id?String(Wt[0].id):""):s==="CREATE_SECTOR"?(pe(""),q(""),ye(!1),P((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),st(Math.max(1,Number(se||1))),Ht(!0),Ve(!0),Hn(!1),Lt(""),nt(""),Qe((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),At((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):s==="EDIT_SECTOR"&&d?(pe(ge(d.name||"")),q(d.code||""),ye(!0),P(om(d,l==null?void 0:l.unit_type)),st(Math.max(1,Number(d.floor_level||1))),Ht(!1),Hn(!1),Lt(String(d.bounds_x??0)),nt(String(d.bounds_z??0)),Qe(String(d.width_3d??9)),At(String(d.depth_3d??5))):s==="DELETE_SECTOR"&&Jt((Xe=_t[0])!=null&&Xe.id?String(_t[0].id):""))},[e,s,or,sn]),!e)return null;const Cn=Q=>{var Xe,ht;K(""),W(Q),Q==="CREATE_UNIT"?(ie(""),y(""),Ae(!1),G("USF"),Te(""),we(""),H(!0)):Q==="EDIT_UNIT"&&l?(ie(ge(l.name||"")),y(l.code||""),Ae(!0),G(l.unit_type||"USF"),Te(go(l)),we(ge(l.address||""))):Q==="DELETE_UNIT"?S((Xe=Wt[0])!=null&&Xe.id?String(Wt[0].id):""):Q==="CREATE_SECTOR"?(pe(""),q(""),ye(!1),P((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),st(Math.max(1,Number(se||1))),Ht(!0),Ve(!0),Hn(!1),Lt(""),nt(""),Qe((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),At((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):Q==="EDIT_SECTOR"&&d?(pe(ge(d.name||"")),q(d.code||""),ye(!0),P(om(d,l==null?void 0:l.unit_type)),st(Math.max(1,Number(d.floor_level||1))),Ht(!1),Hn(!1),Lt(String(d.bounds_x??0)),nt(String(d.bounds_z??0)),Qe(String(d.width_3d??9)),At(String(d.depth_3d??5))):Q==="DELETE_SECTOR"&&Jt((ht=_t[0])!=null&&ht.id?String(_t[0].id):"")},ir=async Q=>{Q.preventDefault(),K(""),R(!0);try{B==="CREATE_UNIT"?await g({name:he,code:ve,unit_type:ee,neighborhood:ue,address:Ee,create_default_sectors:A,corporate_template:ee==="SEDE"?A:!1}):B==="EDIT_UNIT"&&l?await x(l.id,{name:he,code:ve,unit_type:ee,neighborhood:ue,address:Ee}):B==="DELETE_UNIT"&&l?await F(l.id,{target_unit_id:Y?Number(Y):void 0}):B==="CREATE_SECTOR"&&l?await C(l.id,{name:ke,code:Me,room_theme:Pe,floor_level:Number(rt||1),auto_size:We,...We?{}:{width_3d:Number(bn||9),depth_3d:Number(rn||5)},...bt?{}:{bounds_x:Xt===""?void 0:Number(Xt),bounds_z:Ut===""?void 0:Number(Ut)}}):B==="EDIT_SECTOR"&&d?await D(d.id,{name:ke,code:Me,room_theme:Pe,floor_level:Number(rt||1),width_3d:Number(bn||9),depth_3d:Number(rn||5),bounds_x:Xt===""?void 0:Number(Xt),bounds_z:Ut===""?void 0:Number(Ut)}):B==="DELETE_SECTOR"&&d&&await z(d.id,{target_sector_id:vn?Number(vn):void 0}),h()}catch(Xe){K((Xe==null?void 0:Xe.message)||"Não foi possível concluir a operação.")}finally{R(!1)}},Vr=B==="EDIT_SECTOR"||B==="DELETE_SECTOR",ot={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${ge((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${ge((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${ge((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${ge((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${ge((d==null?void 0:d.name)||"")}`}[B];return r.jsx(Qb,{onClick:()=>!E&&h(),children:r.jsxs(Xb,{onClick:Q=>Q.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(Jb,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?ge(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:ot})]}),r.jsx(Zb,{type:"button",onClick:()=>!E&&h(),title:"Fechar",children:"✕"})]}),Vr?r.jsxs(im,{children:[r.jsx(ei,{type:"button",$active:B==="EDIT_SECTOR",onClick:()=>Cn("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(ei,{type:"button",$danger:!0,$active:B==="DELETE_SECTOR",onClick:()=>Cn("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(im,{children:[r.jsx(ei,{type:"button",$active:B==="CREATE_UNIT",onClick:()=>Cn("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(ei,{type:"button",$active:B==="CREATE_SECTOR",onClick:()=>Cn("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(ei,{type:"button",$active:B==="EDIT_UNIT",onClick:()=>Cn("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(ei,{type:"button",$danger:!0,$active:B==="DELETE_UNIT",onClick:()=>Cn("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(ev,{onSubmit:ir,children:[de&&r.jsx(ea,{$tone:"danger",children:de}),(B==="CREATE_UNIT"||B==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(ti,{$cols:"2fr 1fr",children:[r.jsxs(xn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:he,onChange:Q=>{const Xe=Q.target.value;ie(Xe),!je&&B==="CREATE_UNIT"&&y(sm(Xe,"UNI"))}})]}),r.jsxs(xn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:ve,onChange:Q=>{Ae(!0),y(Q.target.value.toUpperCase())}})]})]}),r.jsxs(ti,{$cols:"1fr 1fr",children:[r.jsxs(xn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:ee,onChange:Q=>G(Q.target.value),children:Kb.map(Q=>r.jsx("option",{value:Q.value,children:Q.label},Q.value))})]}),r.jsxs(xn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:ue,onChange:Q=>Te(Q.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:O.map(Q=>r.jsx("option",{value:Q},Q))})]})]}),r.jsxs(xn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Ee,onChange:Q=>we(Q.target.value)})]}),B==="CREATE_UNIT"&&r.jsxs(Gu,{children:[r.jsx("input",{type:"checkbox",checked:A,onChange:Q=>H(Q.target.checked)}),r.jsx("span",{children:ee==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),B==="EDIT_UNIT"&&l&&X&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:E,onClick:async()=>{R(!0),K("");try{await X(l.id),h()}catch(Q){K((Q==null?void 0:Q.message)||"Falha ao aplicar planta empresarial.")}finally{R(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),B==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&oe&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{R(!0),K("");try{await oe(l.id),h()}catch(Q){K((Q==null?void 0:Q.message)||"Falha ao reorganizar corredores da planta.")}finally{R(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),B==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[Wt.length===0?r.jsxs(ea,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:ge(l.name)}),"."]}):r.jsxs(ea,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:ge(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[sr," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Wt.length>0&&sr>0&&r.jsxs(xn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:Y,onChange:Q=>S(Q.target.value),required:!0,children:Wt.map(Q=>r.jsxs("option",{value:Q.id,children:["[",Q.code,"] ",ge(Q.name)]},Q.id))})]})]}),(B==="CREATE_SECTOR"||B==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(ti,{$cols:"2fr 1fr",children:[r.jsxs(xn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:ke,onChange:Q=>{const Xe=Q.target.value;pe(Xe),!re&&B==="CREATE_SECTOR"&&q(sm(Xe,"SETOR"))}})]}),r.jsxs(xn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Me,onChange:Q=>{ye(!0),q(Q.target.value.toUpperCase())}})]})]}),r.jsx(ti,{$cols:"1fr",children:r.jsxs(xn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:rt,onChange:Q=>st(Number(Q.target.value)),children:Yb.map(Q=>r.jsx("option",{value:Q.value,children:Q.label},Q.value))})]})}),r.jsxs(xn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(tv,{children:((l==null?void 0:l.unit_type)==="SEDE"?Vu:[...Vu.filter(Q=>Q.group==="CLINIC"),...Vu.filter(Q=>Q.group==="CORP")]).map(Q=>r.jsxs(nv,{type:"button",$selected:Pe===Q.value,onClick:()=>P(Q.value),children:[r.jsx("div",{className:"t-code",children:Q.value}),r.jsx("div",{className:"t-name",children:Q.label}),r.jsx("div",{className:"t-desc",children:Q.desc})]},Q.value))})]}),r.jsx(sv,{type:"button",onClick:()=>Hn(Q=>!Q),children:yn?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),yn&&r.jsxs(rv,{children:[B==="CREATE_SECTOR"&&r.jsxs(Gu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:bt,onChange:Q=>Ht(Q.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),B==="CREATE_SECTOR"&&r.jsxs(Gu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:We,onChange:Q=>Ve(Q.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(ti,{$cols:"repeat(2, 1fr)",children:[r.jsxs(xn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:bn,disabled:B==="CREATE_SECTOR"&&We,onChange:Q=>Qe(Q.target.value)})]}),r.jsxs(xn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:rn,disabled:B==="CREATE_SECTOR"&&We,onChange:Q=>At(Q.target.value)})]})]}),(!bt||B==="EDIT_SECTOR")&&r.jsxs(ti,{$cols:"repeat(2, 1fr)",children:[r.jsxs(xn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Xt,placeholder:"-4.5, 4.5, 13.5...",onChange:Q=>Lt(Q.target.value)})]}),r.jsxs(xn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Ut,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:Q=>nt(Q.target.value)})]})]})]})]}),B==="DELETE_SECTOR"&&d&&r.jsxs(r.Fragment,{children:[_t.length===0&&Ot>0?r.jsxs(ea,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:ge(d.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[Ot," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(ea,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:ge(d.name)})," (",d.code,") da unidade ",r.jsx("strong",{children:ge((l==null?void 0:l.name)||"")}),"?",Ot>0?` Os ${Ot} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),_t.length>0&&Ot>0&&r.jsxs(xn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:vn,onChange:Q=>Jt(Q.target.value),required:!0,children:_t.map(Q=>r.jsxs("option",{value:Q.id,children:["[",Q.code,"] ",ge(Q.name)]},Q.id))})]})]}),r.jsxs(ov,{children:[r.jsx(am,{type:"button",onClick:()=>!E&&h(),disabled:E,children:"Cancelar"}),r.jsx(am,{type:"submit",$variant:B==="DELETE_UNIT"||B==="DELETE_SECTOR"?"danger":"primary",disabled:E||B==="DELETE_UNIT"&&Wt.length===0||B==="DELETE_SECTOR"&&_t.length===0&&Ot>0,children:E?"Processando...":B==="CREATE_UNIT"?"Criar Unidade":B==="EDIT_UNIT"?"Salvar Unidade":B==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":B==="CREATE_SECTOR"?"Criar Setor 3D":B==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const jl=.38,lm=.35,ug=1.24,av=.18,lv=3.25;function _r(e){const s=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(s)||s<1?1:Math.min(5,s)}function dg(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*lv}function ni(e=[]){const s=new Set;for(const i of e)s.add(_r(i));return s.size===0?[1]:Array.from(s).sort((i,l)=>i-l)}function pg(e){const s=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),p=l/2,h=d/2,g=_r(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:g,floorY:dg(g),bx:s,bz:i,w:l,d,hw:p,hd:h,x0:s-p,x1:s+p,z0:i-h,z1:i+h}}function ca(e,s,i,l){return Math.min(s,l)-Math.max(e,i)}function qu(e,s,i=[]){const l=i.map(([h,g])=>[Math.max(e,h),Math.min(s,g)]).filter(([h,g])=>g-h>.04).sort((h,g)=>h[0]-g[0]),d=[];let p=e;for(const[h,g]of l)h-p>.04&&d.push([p,h]),p=Math.max(p,g);return s-p>.04&&d.push([p,s]),d}function fg(e=[],s=1){var W;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(pg),l=((W=i[0])==null?void 0:W.floorLevel)||Number(s||1),d=new Map;for(const E of i){let R=!1,de=!1,K=!1,he=!1;for(const ie of i)ie.id!==E.id&&(ca(E.x0,E.x1,ie.x0,ie.x1)>lm&&(Math.abs(ie.z1-E.z0)<jl&&(R=!0),Math.abs(ie.z0-E.z1)<jl&&(de=!0)),ca(E.z0,E.z1,ie.z0,ie.z1)>lm&&(Math.abs(ie.x1-E.x0)<jl&&(K=!0),Math.abs(ie.x0-E.x1)<jl&&(he=!0)));d.set(E.id,{north:R,south:de,west:K,east:he})}const p=[...i].sort((E,R)=>E.bz-R.bz||E.bx-R.bx),h=[];for(const E of p){let R=h.find(de=>Math.abs(de.bz-E.bz)<.45);R||(R={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},h.push(R)),R.boxes.push(E),R.z0=Math.min(R.z0,E.z0),R.z1=Math.max(R.z1,E.z1),R.x0=Math.min(R.x0,E.x0),R.x1=Math.max(R.x1,E.x1)}h.sort((E,R)=>E.z0-R.z0);const g=i.reduce((E,R)=>Math.min(E,R.x0),1/0),x=[];for(let E=0;E<h.length-1;E+=1){const R=h[E],de=h[E+1],K=de.z0-R.z1;K>=.8&&x.push({kind:"horizontal",x0:Math.min(R.x0,de.x0),x1:Math.max(R.x1,de.x1),z0:R.z1,z1:de.z0,width:K,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const F=x.length>0?Math.min(2.8,Math.max(1.8,x[0].width)):i.some(E=>E.w>=10)?2.2:2;if(h.length>=2)for(let E=0;E<h.length;E+=1){const R=h[E];if(x.some(ie=>Math.abs(R.z0-ie.z1)<.55||Math.abs(R.z1-ie.z0)<.55))continue;const K=E>0&&Math.abs(R.z0-h[E-1].z1)<.55,he=E<h.length-1&&Math.abs(h[E+1].z0-R.z1)<.55;K&&!he?x.push({kind:"horizontal",x0:Math.min(g,R.x0),x1:R.x1,z0:R.z1,z1:R.z1+F,width:F,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):he&&!K&&x.push({kind:"horizontal",x0:Math.min(g,R.x0),x1:R.x1,z0:R.z0-F,z1:R.z0,width:F,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}x.sort((E,R)=>E.z0-R.z0),x.forEach((E,R)=>{E.index=R,x.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${R+1} (${l}º Andar)`:`Corredor ${R+1}`});const C=i.some(E=>{const R=d.get(E.id);return(R==null?void 0:R.north)&&(R==null?void 0:R.south)}),D=[];if(x.length>=2||x.length>=1&&C){const E=Math.min(2.5,Math.max(2,F));for(const K of x)K.x0=Math.min(K.x0,g);let R=Math.min(...x.map(K=>K.z0)),de=Math.max(...x.map(K=>K.z1));if(C)for(const K of i){const he=d.get(K.id);he!=null&&he.north&&(he!=null&&he.south)&&(R=Math.min(R,K.z0),de=Math.max(de,K.z1))}D.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:g-E,x1:g,z0:R,z1:de,width:E})}const z=[...x,...D],X=[],oe=new Map;for(const E of i){const R=d.get(E.id)||{north:!1,south:!1,west:!1};let de=null;for(const K of x)if(!(ca(E.x0,E.x1,K.x0,K.x1)<.5)){if(!R.south){const he=Math.abs(E.z1-K.z0);he<.6&&(!de||he<de.distance)&&(de={distance:he,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:K.index})}if(!R.north){const he=Math.abs(E.z0-K.z1);he<.6&&(!de||he<de.distance)&&(de={distance:he,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:K.index})}}if(!de&&!R.west&&D.length>0){const K=D[0];Math.abs(E.x0-K.x1)<.6&&ca(E.z0,E.z1,K.z0,K.z1)>ug&&(de={distance:Math.abs(E.x0-K.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(de){const K={id:E.id,x:de.x,z:de.z,side:de.side,wallSide:de.wallSide,corridorIndex:de.corridorIndex};X.push(K),oe.set(E.id,K)}}let se=!1,B="";if(C)se=!0,B="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&X.length<i.length)se=!0,B="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of x){const R=X.filter(K=>K.corridorIndex===E.index&&K.wallSide==="south").length,de=X.filter(K=>K.corridorIndex===E.index&&K.wallSide==="north").length;if(Math.abs(R-de)>=2){se=!0,B="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:x,transversalBands:D,corridorBands:z,doors:X,doorBySector:oe,hasLayoutWarning:se,layoutWarningReason:B}}function hw(e=[],s=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),p=e.filter(y=>_r(y)===d),h=p.length>0?p:e,g=dg(d),x=fg(h,d),{boxes:F,horizontalBands:C,transversalBands:D,corridorBands:z,doors:X,doorBySector:oe}=x,se=[],B=new Map,W=av/2,E=ug/2,R=(y,je,Ae,ee)=>{je-y>.04&&ee-Ae>.04&&se.push({minX:y,maxX:je,minZ:Ae,maxZ:ee})};for(const y of F){const je=oe.get(y.id)||null,Ae=(je==null?void 0:je.wallSide)||null,ee=Ae==="south",G=Ae==="north",ue=Ae==="west";if(G){const Y=je.x;R(y.x0,Y-E,y.z0-W,y.z0+W),R(Y+E,y.x1,y.z0-W,y.z0+W)}else R(y.x0,y.x1,y.z0-W,y.z0+W);if(ee){const Y=je.x;R(y.x0,Y-E,y.z1-W,y.z1+W),R(Y+E,y.x1,y.z1-W,y.z1+W)}else R(y.x0,y.x1,y.z1-W,y.z1+W);if(ue){const Y=je.z;R(y.x0-W,y.x0+W,y.z0,Y-E),R(y.x0-W,y.x0+W,Y+E,y.z1)}else R(y.x0-W,y.x0+W,y.z0,y.z1);R(y.x1-W,y.x1+W,y.z0,y.z1);const Te=y.roomTheme==="MEET";let Ee=y.bx,we=y.bz,A=y.bx,H=y.bz;ue?(Ee=y.x0+Math.min(1.02,y.w*.2),we=y.bz,A=y.bx+y.w*.25,H=y.bz):G?(Ee=je?je.x:y.bx,we=y.z0+Math.min(1.02,y.d*.22),A=Te?y.bx:Ee,H=y.bz+y.d*.28):(Ee=je?je.x:y.bx,we=y.z1-Math.min(1.02,y.d*.22),A=Te?y.bx:Ee,H=y.bz-y.d*.28),B.set(y.id,{sectorId:y.id,name:y.name,floorLevel:y.floorLevel,floorY:y.floorY,doorWallSide:Ae,entry:[Ee,y.floorY+1.62,we],lookAt:[A,y.floorY+1.32,H],box:y})}const de=D[0]||null;for(const y of C){!!de&&Math.abs(y.x0-de.x1)<.45&&ca(y.z0,y.z1,de.z0,de.z1)>.6||R(y.x0-W,y.x0+W,y.z0,y.z1),R(y.x1-W,y.x1+W,y.z0,y.z1);const Ae=F.filter(G=>Math.abs(G.z1-y.z0)<.45).map(G=>[G.x0,G.x1]);for(const[G,ue]of qu(y.x0,y.x1,Ae))R(G,ue,y.z0-W,y.z0+W);const ee=F.filter(G=>Math.abs(G.z0-y.z1)<.45).map(G=>[G.x0,G.x1]);for(const[G,ue]of qu(y.x0,y.x1,ee))R(G,ue,y.z1-W,y.z1+W)}for(const y of D){R(y.x0-W,y.x0+W,y.z0,y.z1),R(y.x0,y.x1,y.z0-W,y.z0+W),R(y.x0,y.x1,y.z1-W,y.z1+W);const je=[...C.filter(Ae=>Math.abs(Ae.x0-y.x1)<.45).map(Ae=>[Ae.z0,Ae.z1]),...F.filter(Ae=>Math.abs(Ae.x0-y.x1)<.45).map(Ae=>[Ae.z0,Ae.z1])];for(const[Ae,ee]of qu(y.z0,y.z1,je))R(y.x1-W,y.x1+W,Ae,ee)}let K=1/0,he=-1/0,ie=1/0,ve=-1/0;for(const y of F)K=Math.min(K,y.x0),he=Math.max(he,y.x1),ie=Math.min(ie,y.z0),ve=Math.max(ve,y.z1);for(const y of z)K=Math.min(K,y.x0),he=Math.max(he,y.x1),ie=Math.min(ie,y.z0),ve=Math.max(ve,y.z1);return Number.isFinite(K)||(K=-9,he=9,ie=-6,ve=6),{floorLevel:d,baseY:g,topology:x,horizontalBands:C,transversalBands:D,corridorBands:z,doors:X,wallColliders:se,roomEntries:B,roomBoxes:F,walkBounds:{minX:K+.32,maxX:he-.32,minZ:ie+.32,maxZ:ve-.32}}}function mw(e,s,i=[],l=[],d=null){const p=d!=null?i.filter(h=>_r(h)===Number(d)):i;for(const h of p){const g=pg(h);if(e>=g.x0&&e<=g.x1&&s>=g.z0&&s<=g.z1)return{type:"SECTOR",sectorId:g.id,name:g.name,floorLevel:g.floorLevel}}for(const h of l)if(e>=h.x0&&e<=h.x1&&s>=h.z0&&s<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const cv=w.lazy(()=>bo(()=>import("./DigitalTwin3D-acyABCZz.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),uv=w.lazy(()=>bo(()=>import("./ModelShowcase-zafYHobi.js"),__vite__mapDeps([2,1]))),dv=w.lazy(()=>bo(()=>import("./InventoryView-DCRtyGz2.js"),[]).then(e=>({default:e.InventoryView}))),pv=w.lazy(()=>bo(()=>import("./MonitoringAuditView-7--_MyzJ.js"),__vite__mapDeps([3,4])).then(e=>({default:e.MonitoringAuditView}))),fv=w.lazy(()=>bo(()=>import("./SettingsView-dpbb3hw4.js"),__vite__mapDeps([5,4])).then(e=>({default:e.SettingsView}))),hv=w.lazy(()=>bo(()=>import("./NetworkOverviewView-DsggEAmy.js"),[]).then(e=>({default:e.NetworkOverviewView}))),mv=w.lazy(()=>bo(()=>import("./MessagesInboxView-CdoObwPO.js"),[])),cm={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function gd(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function um(e){const s=gd(e).split(/\s+/).filter(Boolean);return s.length===0?"TI":s.length===1?s[0].slice(0,2).toUpperCase():`${s[0][0]}${s[s.length-1][0]}`.toUpperCase()}const gv=N.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,xv=N.header`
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
`,yv=N.nav`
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
`,ri=N.button`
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
`,bv=N.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,vv=N.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,dm=N.div`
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
`,Ku=N.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,wv=N.nav`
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
`;const Sv=N.div`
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
`;const ta=N.button`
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
`,jv=N.div`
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
`,kv=N.button`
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
`,Nv=N.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,_v=N.aside`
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
`,jr=N.button`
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
`,Ev=N.nav`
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
`,na=N.button`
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
`,uo=N.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,Cv=N.div`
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
`,$v=N.div`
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
`,Rv=N.div`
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
`,Iv=N.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,Av=N.button`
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
`,Tv=N.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,Pv=N.div`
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
`,Mv=N.button`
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
`,zv=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,Yu=N.button`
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
`,Lv=N.div`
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
`,Bn=N.button`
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
`,Ov=N.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,Fv=N.button`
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
`,Dv=N.aside`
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
`,Qu=N.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Xu=N.div`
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
`,Bv=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,kl=N.div`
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
`,Ju=N.button`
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
`,ra=N.button`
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
`,Hv=N.div`
  display: flex;
  flex-direction: column;
`,Uv=N.div`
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
`,Wv=N.button`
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
`,pm=N.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,Vv=N.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Gv=N.button`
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
`,qv=N.footer`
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
`,Kv=N.div`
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
`,Yv=N.button`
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
`,Qv=N.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Xv=N.div`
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
`,Jv=N.button`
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
`,Zv=N.button`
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
`,xd=N.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,fm=86400;function Zu(e,s){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((s-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=fm?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=fm?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function si(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return`${s}s`;const i=Math.floor(s/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const yd="rmm.authToken";function hm(){try{return window.sessionStorage.getItem(yd)||null}catch{return null}}function ed(e){try{e?window.sessionStorage.setItem(yd,e):window.sessionStorage.removeItem(yd)}catch{}}function ew(){const e=w.useMemo(()=>{const s=new URLSearchParams(window.location.search);return s.get("showcase")!=="1"?null:{angle:s.get("angle")||"iso"}},[]);return e?r.jsxs(Rl,{theme:me,children:[r.jsx(Il,{}),r.jsx(w.Suspense,{fallback:r.jsx(xd,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(uv,{angle:e.angle})})]}):r.jsx(tw,{})}function tw(){var Ks,yi,ln,ts,_o,bs,va,Eo,Co,vs,Ys;const[e,s]=w.useState({token:null,user:null,checking:!0}),[i,l]=w.useState(""),[d,p]=w.useState({open:!1,busy:!1,resultMsg:""}),[h,g]=w.useState([]),[x,F]=w.useState(1),[C,D]=w.useState([]),[z,X]=w.useState("MAP"),[oe,se]=w.useState(null),[B,W]=w.useState(null),[E,R]=w.useState(null),[de,K]=w.useState(null),[he,ie]=w.useState(null),[ve,y]=w.useState(null),[je,Ae]=w.useState(null),[ee,G]=w.useState(null),[ue,Te]=w.useState(null),[Ee,we]=w.useState(null),[A,H]=w.useState([]),[Y,S]=w.useState([]),[O,ke]=w.useState([]),[pe,Me]=w.useState(!1),[q,re]=w.useState("ISO"),[ye,Pe]=w.useState("ALL"),[P,rt]=w.useState(0),st=w.useRef(q);st.current=q;const[bt,Ht]=w.useState(()=>{var m;try{const M=window.localStorage.getItem("rmm.twinQuality");if(M==="FAST"||M==="BALANCED"||M==="HIGH")return M;const v=Number(((m=window.navigator)==null?void 0:m.hardwareConcurrency)||8);return v<=2?"FAST":v<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[We,Ve]=w.useState("ALL"),[yn,Hn]=w.useState(null),[Xt,Lt]=w.useState(0),[Ut,nt]=w.useState(0),[bn,Qe]=w.useState([]),[rn,At]=w.useState([]),[vn,Jt]=w.useState(0),[Wt,_t]=w.useState(0),[Ot,sr]=w.useState(0),[or,sn]=w.useState(0),[Cn,ir]=w.useState("TARIFF"),[Vr,ot]=w.useState({}),[Vt,Q]=w.useState(null),[Xe,ht]=w.useState(null),[ar,Un]=w.useState(null),[Gr,lr]=w.useState(null),[Bs,qr]=w.useState(null),[$n,Be]=w.useState(!1),[cr,Rn]=w.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[Kr,ur]=w.useState(()=>{try{const m=window.localStorage.getItem("rmm.topControlsCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=767}catch{return!1}}),[$t,In]=w.useState(""),[on,St]=w.useState(()=>{try{const m=window.localStorage.getItem("rmm.dockCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[dr,ne]=w.useState(()=>{try{const m=window.localStorage.getItem("rmm.leftRailCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1366}catch{return!1}}),Wn=w.useRef(x),An=w.useRef(ee),Hs=w.useRef(null);w.useEffect(()=>{Wn.current=x},[x]),w.useEffect(()=>{An.current=ee},[ee]),w.useEffect(()=>{var m;Hs.current=(m=Ee==null?void 0:Ee.machine)!=null&&m.id?Number(Ee.machine.id):null},[(Ks=Ee==null?void 0:Ee.machine)==null?void 0:Ks.id]);const[Cr,Tt]=w.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});w.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Cr||"ALL")}catch{}},[Cr]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",on?"1":"0")}catch{}},[on]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Kr?"1":"0")}catch{}},[Kr]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",dr?"1":"0")}catch{}},[dr]);const[an,$r]=w.useState(Date.now()),[Rr,Tn]=w.useState(()=>Date.now()),[Us,mt]=w.useState({furniture:!0,labels:!0}),[pr,Ir]=w.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Pn=w.useCallback((m="")=>{const M=hm();M&&ze.logout(M),ed(null),s({token:null,user:null,checking:!1}),Me(!1),g([]),D([]),X("MAP"),we(null),H([]),ke([]),l(m)},[]),fr=w.useCallback(async()=>{if(e.token)try{await ze.downloadAgentInstaller(e.token)}catch(m){(m==null?void 0:m.status)===401&&Pn("Sua sessão expirou. Faça login novamente.")}},[e.token,Pn]),gs=w.useCallback(async(m,M)=>{const v=await ze.login(m,M);return ed(v.token),l(""),s({token:v.token,user:v.user,checking:!1}),v},[]);w.useEffect(()=>{const m=hm();if(!m){s({token:null,user:null,checking:!1});return}ze.getMe(m).then(M=>{s({token:m,user:M.user,checking:!1})}).catch(()=>{ed(null),s({token:null,user:null,checking:!1})})},[]);const Ar=((yi=e.user)==null?void 0:yi.role)==="ADMIN_N2"||((ln=e.user)==null?void 0:ln.role)==="TECH_N1",fn=(m,M=null)=>{Ir({isOpen:!0,mode:m,targetSector:M})},Gt=()=>{Ir(m=>({...m,isOpen:!1}))};w.useEffect(()=>{const m=setInterval(()=>$r(Date.now()),1e3),M=setInterval(()=>Tn(Date.now()),3e4);return()=>{clearInterval(m),clearInterval(M)}},[]);const vo=m=>{mt(M=>({...M,[m]:!M[m]}))},Ke=w.useCallback(async(m,M,v)=>{var L;try{const[V,ce,Fe,gr,pt,Ln]=await Promise.all([ze.getUnits(m),ze.getMachines(m),ze.getTaskCatalog(m),ze.getAlerts(m),ze.getNetworkDevices(m).catch(()=>({devices:[],open_alerts:[]})),ze.getEnergyOverview(m,{days:30}).catch(()=>null)]),Qs=ce.machines||[],$o=Qs.filter(Lr=>Number(Lr.unit_id)===Number(M));if(g(V.units||[]),D(Qs),S(Fe.tasks||[]),ke(gr.alerts||[]),Qe(pt.devices||[]),At(pt.open_alerts||[]),Ln!=null&&Ln.by_unit){const Lr={};for(const Ro of Ln.by_unit)Lr[Number(Ro.unit_id)]=Ro;ot(Lr)}const Xs=v&&$o.some(Lr=>Lr.id===Number(v))?v:((L=$o[0])==null?void 0:L.id)||null;if(Xs){const[Lr,Ro]=await Promise.all([ze.getMachineDiagnostics(m,Xs),ze.getMachineMessages(m,Xs).catch(()=>({messages:[]}))]);we(Lr),H(Ro.messages||[])}else we(null),H([])}catch(V){if((V==null?void 0:V.status)===401){Pn("Sua sessão expirou. Faça login novamente.");return}throw V}},[Pn]);w.useEffect(()=>{e.token&&ze.getAgentVersionInfo().then(m=>se(m)).catch(()=>{})},[e.token]),w.useEffect(()=>{if(!e.token)return;const m=e.token,M=Hy(m,{onConnect:()=>Me(!0),onDisconnect:()=>Me(!1),onMachineUpdated:v=>{const L=Number(Wn.current),V=Number(v.unit_id),ce=L>0&&V===L;D(Fe=>Fe.some(pt=>pt.id===v.id)?Fe.map(pt=>pt.id===v.id?v:pt):[...Fe,v]),Number(v.is_revoked)===1&&Number(An.current)===Number(v.id)&&(G(null),Rn(!1)),we(Fe=>!Fe||!Fe.machine?Fe:Fe.machine.id===v.id?!ce||Number(v.is_revoked)===1?null:{...Fe,machine:v}:Fe),ze.getUnits(m).then(Fe=>g(Fe.units||[])).catch(()=>{})},onMachineDeleted:({id:v})=>{D(L=>L.filter(V=>V.id!==Number(v))),we(L=>{var V;return((V=L==null?void 0:L.machine)==null?void 0:V.id)===Number(v)?null:L}),ze.getUnits(m).then(L=>g(L.units||[])).catch(()=>{})},onMachineSoftwareUpdated:v=>{if(sn(L=>L+1),v!=null&&v.machine_id){const L=Number(v.machine_id);D(V=>V.map(ce=>Number(ce.id)===L?{...ce,software_count:typeof v.software_count=="number"?v.software_count:ce.software_count,software_updated_at:v.software_updated_at||ce.software_updated_at}:ce)),we(V=>V!=null&&V.machine&&Number(V.machine.id)===L?{...V,machine:{...V.machine,software_count:typeof v.software_count=="number"?v.software_count:V.machine.software_count,software_updated_at:v.software_updated_at||V.machine.software_updated_at}}:V)}},onAlertTriggered:v=>{ke(L=>[v,...L.filter(V=>V.id!==v.id).slice(0,99)])},onTaskUpdated:v=>{v&&Ae({event:v,nonce:Date.now()});const L=An.current;v&&v.machine_id&&we(V=>{var pt;if(!V||Number((pt=V.machine)==null?void 0:pt.id)!==Number(v.machine_id))return V;const ce=V.tasks||[],gr=ce.some(Ln=>Ln.task_id===v.task_id)?ce.map(Ln=>Ln.task_id===v.task_id?v:Ln):[v,...ce];return{...V,tasks:gr}}),v!=null&&v.machine_id&&Number(v.machine_id)===Number(L)&&ze.getMachineDiagnostics(m,v.machine_id).then(V=>{Number(An.current)===Number(v.machine_id)&&we(V)}).catch(()=>{})},onAgentMessage:v=>{if(!v||!v.machine_id)return;const L=Number(v.machine_id);K({event:v,nonce:Date.now()}),D(ce=>ce.map(Fe=>Number(Fe.id)!==L?Fe:v.direction==="CLIENT_TO_SERVER"?{...Fe,pending_messages_count:Math.max(0,Number(Fe.pending_messages_count||0))+1,last_client_message_at:v.created_at||new Date().toISOString(),last_client_message_id:v.id||Fe.last_client_message_id||null}:v.direction==="SERVER_TO_CLIENT"?{...Fe,pending_messages_count:0}:Fe)),we(ce=>!(ce!=null&&ce.machine)||Number(ce.machine.id)!==L?ce:v.direction==="CLIENT_TO_SERVER"?{...ce,machine:{...ce.machine,pending_messages_count:Math.max(0,Number(ce.machine.pending_messages_count||0))+1,last_client_message_at:v.created_at||new Date().toISOString(),last_client_message_id:v.id||ce.machine.last_client_message_id||null}}:v.direction==="SERVER_TO_CLIENT"?{...ce,machine:{...ce.machine,pending_messages_count:0}}:ce),ze.getUnits(m).then(ce=>g(ce.units||[])).catch(()=>{});const V=Number(An.current||Hs.current||0);!V||L!==V||H(ce=>v.id!==void 0&&ce.some(Fe=>Fe.id===v.id)?ce:[...ce,v])},onAgentMessagesAck:v=>{if(!v||!v.machine_id)return;const L=Number(v.machine_id);ie({event:v,nonce:Date.now()}),D(V=>V.map(ce=>Number(ce.id)===L?{...ce,pending_messages_count:0}:ce)),we(V=>V!=null&&V.machine&&Number(V.machine.id)===L?{...V,machine:{...V.machine,pending_messages_count:0}}:V),ze.getUnits(m).then(V=>g(V.units||[])).catch(()=>{})},onAgentMessagesDelivered:v=>{if(!v||!v.machine_id)return;const L=Number(v.machine_id);if(y({event:v,nonce:Date.now()}),Number(An.current)===L&&Array.isArray(v.message_ids)){const V=new Set(v.message_ids.map(ce=>Number(ce)));H(ce=>ce.map(Fe=>V.has(Number(Fe.id))?{...Fe,delivered_to_agent:1}:Fe))}},onUnitsUpdated:v=>{Array.isArray(v==null?void 0:v.units)&&g(v.units)},onAuditCreated:v=>{v&&v.id&&W(v)},onPoliciesUpdated:()=>{Lt(v=>v+1)},onPolicyMachineSynced:()=>{Lt(v=>v+1)},onRemoteConfigUpdated:()=>{nt(v=>v+1)},onRemoteSessionUpdated:()=>{nt(v=>v+1)},onRemoteMachineUpdated:()=>{nt(v=>v+1)},onNetworkDeviceUpdated:v=>{if(Jt(L=>L+1),(v==null?void 0:v.action)==="deleted"&&v.device_id){Qe(L=>L.filter(V=>Number(V.id)!==Number(v.device_id)));return}v!=null&&v.device&&Qe(L=>L.some(ce=>Number(ce.id)===Number(v.device.id))?L.map(ce=>Number(ce.id)===Number(v.device.id)?v.device:ce):[v.device,...L])},onNetworkDiscoveryCompleted:v=>{Q({...v,nonce:Date.now()})},onNetworkAlert:v=>{Jt(L=>L+1),v!=null&&v.alert&&At(L=>{const V=Number(v.alert.id);return v.action==="resolved"?L.filter(Fe=>Number(Fe.id)!==V):L.some(Fe=>Number(Fe.id)===V)?L.map(Fe=>Number(Fe.id)===V?v.alert:Fe):[v.alert,...L]})},onNetworkProbeUpdated:()=>{Jt(v=>v+1)},onNetworkPrintUpdated:()=>{Jt(v=>v+1)},onEnergyUpdated:()=>{_t(v=>v+1),ze.getEnergyOverview(m,{days:30}).then(v=>{if(v!=null&&v.by_unit){const L={};for(const V of v.by_unit)L[Number(V.unit_id)]=V;ot(L)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{sr(v=>v+1)}});return()=>{M.close()}},[e.token]),w.useEffect(()=>{if(!e.token)return;Ke(e.token,x,ee).catch(()=>{});const m=setInterval(()=>{Ke(e.token,x,ee).catch(()=>{})},12e3);return()=>clearInterval(m)},[e.token,x,ee,Ke]),w.useEffect(()=>{h.length>0&&!h.some(m=>m.id===Number(x))&&(F(h[0].id),Te(null),G(null),we(null))},[h,x]);const Ws=w.useMemo(()=>C.filter(m=>!Number(m.is_revoked)),[C]),Zt=w.useMemo(()=>Ws.filter(m=>Number(m.unit_id)===Number(x)),[Ws,x]),xs=w.useMemo(()=>bn.filter(m=>Number(m.unit_id)===Number(x)),[bn,x]),Ie=h.find(m=>m.id===Number(x))||h[0],wn=w.useMemo(()=>ni((Ie==null?void 0:Ie.sectors)||[]),[Ie==null?void 0:Ie.sectors]),hr=wn.length>1,Mn=w.useRef(Ie);Mn.current=Ie,w.useEffect(()=>{Pe(wn.length>1?"ALL":wn[0]||1)},[Ie==null?void 0:Ie.id,wn.length]);const Tr=w.useCallback(m=>{var L;if(!(m!=null&&m.sector_id))return;const M=((L=Mn.current)==null?void 0:L.sectors)||[];if(ni(M).length<=1)return;const v=M.find(V=>Number(V.id)===Number(m.sector_id));v&&Pe(_r(v))},[]),Vn=Zt.find(m=>m.id===Number(ee))||Zt[0]||null,Yr=w.useMemo(()=>((Ie==null?void 0:Ie.sectors)||[]).find(m=>m.id===Number(ue))||null,[Ie,ue]),Pr=(ts=e.user)!=null&&ts.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[Qr,Gn]=w.useState([]);w.useEffect(()=>{try{const m=window.localStorage.getItem(Pr),M=m?JSON.parse(m):[];Gn(Array.isArray(M)?M:[])}catch{Gn([])}},[Pr]);const Mr=w.useMemo(()=>{const m=[];for(const M of O)M.status!=="RESOLVED"&&m.push(`alert:${M.id||M.incident_key}`);for(const M of rn)M.status!=="RESOLVED"&&m.push(`net:${M.id}`);for(const M of C){const v=Zu(M,an);if(!v.isInactive24h)continue;O.some(V=>Number(V.machine_id)===Number(M.id)&&V.metric_name==="INACTIVITY_24H"&&V.status!=="RESOLVED")||m.push(`inact:${M.id}:${v.mode||"IDLE"}`)}return m},[O,rn,C,an]),Xr=w.useMemo(()=>new Set(Qr),[Qr]),He=w.useMemo(()=>Mr.filter(m=>!Xr.has(m)).length,[Mr,Xr]),Vs=w.useCallback(()=>{Mr.length!==0&&Gn(m=>{const M=new Set(m);let v=!1;for(const V of Mr)M.has(V)||(M.add(V),v=!0);if(!v)return m;const L=Array.from(M).slice(-400);try{window.localStorage.setItem(Pr,JSON.stringify(L))}catch{}return L})},[Mr,Pr]),en=w.useMemo(()=>C.reduce((m,M)=>m+Math.max(0,Number(M.pending_messages_count||0)),0),[C]);w.useEffect(()=>{document.title=en>0?`(${en}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[en]);const qn=Rr,ct=w.useMemo(()=>N1(Zt,qn),[Zt,qn]),Jr=w.useMemo(()=>{let m=Zt;if(We!=="ALL"&&(m=m.filter(v=>k1(v,We,qn))),!$t.trim())return m;const M=$t.toLowerCase();return m.filter(v=>String(v.hostname||"").toLowerCase().includes(M)||String(v.ip_address||"").toLowerCase().includes(M)||String(v.sector_name||"").toLowerCase().includes(M))},[Zt,We,qn,$t]),_=h.reduce((m,M)=>{var v,L,V,ce,Fe;return{total:m.total+(((v=M.summary)==null?void 0:v.total)||0),NORMAL:m.NORMAL+(((L=M.summary)==null?void 0:L.NORMAL)||0),WARNING:m.WARNING+(((V=M.summary)==null?void 0:V.WARNING)||0),CRITICAL:m.CRITICAL+(((ce=M.summary)==null?void 0:ce.CRITICAL)||0),OFFLINE:m.OFFLINE+(((Fe=M.summary)==null?void 0:Fe.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function U(m){const M=await ze.dispatchAuthorizedTask(e.token,m);return await Ke(e.token,x,m.machineId),M}async function fe(m,M){return(await ze.getApprovedPrinters(e.token,m,M)).printers||[]}async function $e(m){const M=await ze.refreshMachineTelemetryNow(e.token,m);return await Ke(e.token,x,m),M}async function Ue(m){const M=await ze.updateMachineAgent(e.token,m);return await Ke(e.token,x,m),M}async function Ge(){p(m=>({...m,busy:!0,resultMsg:""}));try{const m=await ze.updateAllAgents(e.token);await Ke(e.token,x,ee),p({open:!0,busy:!1,resultMsg:m.message||"Ordem de atualização enviada para todas as máquinas."})}catch(m){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${m.message}`})}}async function xe(m,M){const v=await ze.sendMachineMessage(e.token,m,M);return await Ke(e.token,x,m),v}const Je=w.useCallback(async m=>{var v,L;if(!e.token||!m||((v=e.user)==null?void 0:v.role)!=="TECH_N1"&&((L=e.user)==null?void 0:L.role)!=="ADMIN_N2")return;const M=Number(m);D(V=>V.map(ce=>Number(ce.id)===M?{...ce,pending_messages_count:0}:ce)),we(V=>V!=null&&V.machine&&Number(V.machine.id)===M?{...V,machine:{...V.machine,pending_messages_count:0}}:V);try{await ze.ackMachineMessages(e.token,M),ze.getUnits(e.token).then(V=>g(V.units||[])).catch(()=>{})}catch{}},[e.token,(_o=e.user)==null?void 0:_o.role]);async function et(m,{unitId:M,sectorId:v}){const L=await ze.updateMachineLocation(e.token,m,{unitId:M,sectorId:v}),V=z==="MAP"?Number(M):x;return z==="MAP"&&F(Number(M)),await Ke(e.token,V,m),L}async function Ze(m,M){const v=await ze.revokeMachine(e.token,m,M,M?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Ke(e.token,x,ee),v}const dt=w.useCallback(()=>{Rn(!0);try{window.innerWidth<=1366&&ne(!0)}catch{}},[]);w.useEffect(()=>{if(!$n)return;const m=M=>{M.key==="Escape"&&Be(!1)};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[$n]);function vt(m){if(!m)return;const M=h.find(v=>Number(v.id)===Number(m.unit_id));if(m.unit_id&&F(Number(m.unit_id)),M&&ni(M.sectors||[]).length>1){const v=(M.sectors||[]).find(L=>Number(L.id)===Number(m.sector_id));v&&setTimeout(()=>Pe(_r(v)),0)}G(Number(m.id)),Te(null),re("FOCUS"),X("MAP"),dt()}function Rt(m){m&&(F(Number(m.id)),Tt(ui(m)),G(null),Te(null),Ve("ALL"),we(null),re("ISO"),X("MAP"))}function zn(m,M){!m||!M||(F(Number(m.id)),Tt(ui(m)),G(Number(M.id)),R({machineId:Number(M.id),nonce:Date.now()}),X("MESSAGES"))}const Zr=w.useCallback(m=>{m&&(G(m.id),Tr(m),dt(),st.current!=="FIRST_PERSON"&&(Te(null),re("FOCUS")))},[Tr,dt]),Gs=w.useCallback(m=>{m&&(G(m.id),Tr(m),dt(),st.current!=="FIRST_PERSON"&&(Te(null),re("FOCUS")),Hn({tab:"CHAT",nonce:Date.now()}))},[Tr,dt]),wo=w.useCallback(m=>{var M;m&&(ni(((M=Mn.current)==null?void 0:M.sectors)||[]).length>1&&Pe(_r(m)),Te(Number(m.id)),re("SECTOR"))},[]),Kn=w.useCallback(m=>{var M;m!=null&&m.id&&(Te(Number(m.id)),ni(((M=Mn.current)==null?void 0:M.sectors)||[]).length>1&&Pe(_r(m))),rt(v=>v+1),re("FIRST_PERSON")},[]),ut=w.useCallback(()=>{Te(null),re("ISO")},[]),Et=w.useCallback(()=>{st.current!=="FREE"&&st.current!=="FIRST_PERSON"&&re("FREE")},[]);w.useEffect(()=>{if(z!=="MAP"||q!=="FIRST_PERSON")return;const m=M=>{var L;if(M.key!=="Escape")return;const v=(((L=document.activeElement)==null?void 0:L.tagName)||"").toUpperCase();v==="INPUT"||v==="TEXTAREA"||v==="SELECT"||pr.open||d.open||(M.preventDefault(),ut())};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[z,q,pr.open,d.open,ut]);async function zr(m,{permanent:M=!1}={}){await ze.deleteMachine(e.token,m,{permanent:M});const v=Number(An.current)===Number(m);v&&(G(null),Rn(!1),we(null)),await Ke(e.token,x,v?null:ee)}async function So(m){var L;const M=await ze.createUnit(e.token,m);Array.isArray(M.units)&&g(M.units);const v=((L=M.unit)==null?void 0:L.id)||x;if(M.unit&&Cr!=="ALL"){const V=ui(M.unit);V!==Cr&&Tt(V)}return F(v),G(null),Te(null),we(null),re("ISO"),await Ke(e.token,v,null),M}async function qs(m,M){const v=await ze.updateUnit(e.token,m,M);return Array.isArray(v.units)&&g(v.units),await Ke(e.token,x,ee),v}const[ys,es]=w.useState(!1),jo=w.useMemo(()=>{const m=(Ie==null?void 0:Ie.sectors)||[];if(m.length<2)return{hasWarning:!1,reason:""};const M=ni(m);for(const v of M){const L=m.filter(ce=>_r(ce)===v),V=fg(L,v);if(V.hasLayoutWarning)return{hasWarning:!0,reason:V.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Ie]);async function ya(m){const M=await ze.applyCorporateTemplate(e.token,m);return Array.isArray(M.units)&&g(M.units),Pe("ALL"),Te(null),re("ISO"),await Ke(e.token,Number(m),null),M}async function mr(m,M=null){es(!0);try{const v=await ze.reorganizeUnitLayout(e.token,m,{floorLevel:M});return Array.isArray(v.units)&&g(v.units),Te(null),q==="FIRST_PERSON"&&re("ISO"),await Ke(e.token,Number(m),ee),v}finally{es(!1)}}async function xi(m,M){var ce;const v=await ze.deleteUnit(e.token,m,M),L=Array.isArray(v.units)?v.units:[];g(L);const V=v.target_unit_id||((ce=L[0])==null?void 0:ce.id)||1;return F(V),G(null),Te(null),we(null),re("ISO"),await Ke(e.token,V,null),v}async function ko(m,M){var L;const v=await ze.createSector(e.token,m,M);return Array.isArray(v.units)&&g(v.units),(L=v.sector)!=null&&L.id&&(Te(v.sector.id),re("SECTOR")),await Ke(e.token,x,ee),v}async function ba(m,M){const v=await ze.updateSector(e.token,m,M);return Array.isArray(v.units)&&g(v.units),await Ke(e.token,x,ee),v}async function No(m,M){const v=await ze.deleteSector(e.token,m,M);return Array.isArray(v.units)&&g(v.units),Number(ue)===Number(m)&&(Te(null),re("ISO")),await Ke(e.token,x,ee),v}return e.checking?r.jsxs(Rl,{theme:me,children:[r.jsx(Il,{}),r.jsx(xd,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(Rl,{theme:me,children:[r.jsx(Il,{}),r.jsx(v1,{onAuthenticated:gs,sessionNotice:i})]}):r.jsxs(Rl,{theme:me,children:[r.jsx(Il,{}),z==="MAP"&&r.jsx(w.Suspense,{fallback:r.jsx(xd,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(cv,{activeUnit:Ie,machines:Zt,networkDevices:xs,selectedMachine:Vn,selectedNetworkDeviceId:Xe,selectedSector:Yr,activeFloor:ye,activeFilter:We,nowTimestamp:qn,cameraMode:q,fpEntryNonce:P,qualityMode:bt,sceneLayers:Us,onUserOrbit:Et,onSelectMachine:Zr,onSelectNetworkDevice:m=>ht((m==null?void 0:m.id)||null),onOpenMachineChat:Gs,onSelectSector:wo,onEnterSector:Kn,onExitToOverview:ut})}),r.jsxs(gv,{children:[r.jsxs(xv,{children:[r.jsxs(dm,{children:[r.jsx(Hl,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":z==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(Ku,{className:"brand-dot-inline",$color:pe?me.colors.status.NORMAL:me.colors.status.WARNING,title:pe?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(Ku,{$color:pe?me.colors.status.NORMAL:me.colors.status.WARNING}),r.jsx("span",{children:pe?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(uo,{"aria-hidden":"true"}),r.jsxs(yv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(ri,{type:"button",$active:z==="NETWORK","aria-current":z==="NETWORK"?"page":void 0,onClick:()=>X("NETWORK"),children:[r.jsx(ci,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(ri,{type:"button",$active:z==="MAP","aria-current":z==="MAP"?"page":void 0,onClick:()=>X("MAP"),children:[r.jsx(zu,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(ri,{type:"button",$active:z==="MESSAGES","aria-current":z==="MESSAGES"?"page":void 0,onClick:()=>X("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(fo,{size:13}),r.jsx("span",{children:"Mensagens"}),en>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:en})]}),r.jsxs(ri,{type:"button",$active:z==="INVENTORY","aria-current":z==="INVENTORY"?"page":void 0,onClick:()=>X("INVENTORY"),children:[r.jsx(Lu,{size:13}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(ri,{type:"button",$active:z==="MONITORING","aria-current":z==="MONITORING"?"page":void 0,onClick:()=>X("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(Nh,{size:13}),r.jsx("span",{children:"Monitoramento"}),He>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:He})]}),r.jsxs(ri,{type:"button",$active:z==="SETTINGS","aria-current":z==="SETTINGS"?"page":void 0,onClick:()=>X("SETTINGS"),children:[r.jsx(_h,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),z==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(uo,{"aria-hidden":"true"}),r.jsxs(wv,{"aria-label":"Unidades de Saúde",children:[r.jsx(qb,{units:h,selectedUnitId:x,neighborhoodFilter:Cr,onNeighborhoodFilterChange:Tt,onSelectUnit:m=>{F(m),G(null),Te(null),Ve("ALL"),we(null),re("ISO")}}),Ar&&r.jsxs(Sv,{children:[r.jsx(ta,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>fn("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(Mu,{size:14})}),Ie&&r.jsx(ta,{type:"button",$iconOnly:!0,onClick:()=>fn("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(Ll,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(jv,{children:[r.jsxs(ta,{type:"button",onClick:fr,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(jh,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((bs=e.user)==null?void 0:bs.role)==="ADMIN_N2"&&r.jsxs(ta,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(md,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(uo,{"aria-hidden":"true"}),r.jsxs(Cv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:um(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:gd(e.user.name)}),r.jsx("span",{className:"u-role",children:cm[e.user.role]||e.user.role})]}),r.jsx(ra,{type:"button",$danger:!0,onClick:()=>Pn(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(kh,{size:14})})]})]}),r.jsxs(kv,{type:"button","data-mobile-menu-btn":"true",$dotColor:He>0?"#C81E1E":"#0F766E",onClick:()=>Be(!0),"aria-label":"Abrir menu de navegação","aria-expanded":$n,children:[r.jsx($h,{size:19}),(He>0||en>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),z==="MAP"?r.jsxs($v,{children:[r.jsxs(Rv,{children:[r.jsxs(Tv,{children:[r.jsx(Lv,{children:Kr?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:me.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:me.colors.textSecondary,padding:"0 8px"},children:`3D · ${q}`}),r.jsxs(Bn,{type:"button",onClick:()=>ur(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(Ol,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(Bn,{type:"button",$active:q==="ISO",onClick:()=>{Te(null),re("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(Bn,{type:"button",$active:q==="TOP",onClick:()=>re("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(Bn,{type:"button",$active:q==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(q==="FIRST_PERSON")ut();else{const m=Yr||((Ie==null?void 0:Ie.sectors)||[]).find(M=>Number(M.id)===Number(Vn==null?void 0:Vn.sector_id))||((Ie==null?void 0:Ie.sectors)||[])[0]||null;Kn(m)}},title:q==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Ch,{size:13}),r.jsx("span",{children:q==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(Bn,{type:"button",$active:q==="FOCUS",onClick:()=>re("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(Bn,{type:"button",$active:q==="ORBIT",onClick:()=>re(m=>m==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),hr&&r.jsxs(r.Fragment,{children:[r.jsx(uo,{"aria-hidden":"true"}),r.jsxs(Bn,{type:"button","data-floor-btn":"ALL",$active:ye==="ALL",onClick:()=>{Pe("ALL"),Te(null),(q==="FIRST_PERSON"||q==="SECTOR")&&re("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",wn.length,")"]}),wn.map(m=>r.jsxs(Bn,{type:"button","data-floor-btn":String(m),$active:Number(ye)===m,onClick:()=>{Pe(m),Te(null),(q==="FIRST_PERSON"||q==="SECTOR")&&re("ISO")},title:`Exibir ${m}º andar em corte aberto`,children:[m,"º Andar"]},`fl-btn-${m}`))]}),r.jsx(uo,{"aria-hidden":"true"}),r.jsxs(Bn,{type:"button",$active:Us.furniture,onClick:()=>vo("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(Gy,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(Bn,{type:"button",$active:Us.labels,onClick:()=>vo("labels"),title:"Alternar rótulos das estações",children:[r.jsx(qy,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsxs(Bn,{type:"button","data-quality-toggle":"true",$active:bt==="HIGH",onClick:()=>{Ht(m=>{const M=m==="HIGH"?"BALANCED":m==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",M)}catch{}return M})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(ig,{size:13}),r.jsx("span",{children:bt==="HIGH"?"Realista":bt==="BALANCED"?"Equilibrado":"Fluido"})]}),((va=e.user)==null?void 0:va.role)==="ADMIN_N2"&&Ie&&jo.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(uo,{"aria-hidden":"true"}),r.jsxs(Bn,{type:"button","data-reorganize-layout":"true",disabled:ys,onClick:()=>mr(Ie.id),title:`${jo.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(yo,{size:13}),r.jsx("span",{children:ys?"Organizando...":"Organizar corredores"})]})]}),r.jsx(uo,{"aria-hidden":"true"}),r.jsx(Bn,{type:"button",onClick:()=>ur(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(Ol,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Kr||We!=="ALL")&&r.jsxs(Pv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[S1.filter(m=>m.id!=="IDLE"||ct.supportsIdleCount>0||ct.idle>0).map(m=>{const M={ALL:ct.total,ONLINE:ct.online,WARNING:ct.warning,CRITICAL:ct.critical,OFFLINE:ct.offline,OFFLINE_24H:ct.offline24h,IDLE:ct.idle,MESSAGES:ct.withMessages},v={ALL:{dot:me.colors.textSecondary,tone:me.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:Nt.NORMAL.accent,tone:Nt.NORMAL.text,bg:Nt.NORMAL.pillBg},WARNING:{dot:Nt.WARNING.accent,tone:Nt.WARNING.text,bg:Nt.WARNING.pillBg},CRITICAL:{dot:Nt.CRITICAL.accent,tone:Nt.CRITICAL.text,bg:Nt.CRITICAL.pillBg},OFFLINE:{dot:Nt.OFFLINE.accent,tone:Nt.OFFLINE.text,bg:Nt.OFFLINE.pillBg},OFFLINE_24H:{dot:Nt.OFFLINE_24H.accent,tone:Nt.OFFLINE_24H.text,bg:Nt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:la,tone:la,bg:"rgba(15, 118, 110, 0.12)"}},L=v[m.id]||v.ALL,V=M[m.id]??0,ce=We===m.id;return r.jsxs(Mv,{type:"button","data-map-filter":m.id,$active:ce,$zero:V===0&&m.id!=="ALL",$dot:L.dot,$tone:L.tone,$activeBg:L.bg,"aria-pressed":ce,onClick:()=>Ve(Fe=>Fe===m.id&&m.id!=="ALL"?"ALL":m.id),children:[m.id==="MESSAGES"?r.jsx(fo,{size:11}):m.id==="OFFLINE_24H"?r.jsx(Ds,{size:11}):m.id==="IDLE"?r.jsx(Eh,{size:11}):m.id==="CRITICAL"?r.jsx(Jy,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:m.label}),r.jsx("span",{className:"f-cnt",children:V})]},m.id)}),We!=="ALL"&&r.jsxs(Ju,{type:"button",onClick:()=>Ve("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(Sh,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(Ov,{children:[(()=>{const M=[...Zt.map(L=>({machine:L,info:Zu(L,an)})).filter(({info:L})=>L.isInactive24h).filter(({machine:L})=>!O.some(V=>Number(V.machine_id)===Number(L.id)&&V.metric_name==="INACTIVITY_24H"&&V.status!=="RESOLVED")).map(({machine:L,info:V})=>({id:`live-inact-${L.id}`,machine_id:L.id,hostname:L.hostname,unit_name:L.unit_name||(Ie==null?void 0:Ie.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:V.mode==="OFFLINE"?`Sem comunicação há ${si(V.seconds)} (>24h).`:`Ligado sem interação há ${si(V.seconds)} (>24h).`})),...O],v=M.filter(L=>L.status!=="RESOLVED").length;return dr?r.jsxs(Fv,{type:"button",onClick:()=>ne(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(Ky,{size:15}),r.jsx("span",{children:"Painel"}),v>0&&r.jsx("span",{className:"alert-pill",children:v})]}):r.jsxs(Dv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(Qu,{children:[r.jsxs(Xu,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${_.total} PCs`,children:[ct.total," PCs"]}),r.jsx(ra,{type:"button",onClick:()=>ne(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(Md,{size:14})})]})]}),r.jsxs(Bv,{children:[r.jsxs(kl,{$color:me.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:ct.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(kl,{$color:me.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:ct.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(kl,{$color:me.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:ct.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(kl,{$color:me.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:ct.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(ct.offline24h>0||ct.totalPendingMessages>0||ct.idle>0)&&r.jsxs(zv,{children:[ct.offline24h>0&&r.jsxs(Yu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>Ve(L=>L==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(Ds,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:ct.offline24h})]})]}),ct.totalPendingMessages>0&&r.jsxs(Yu,{type:"button",$color:la,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>Ve(L=>L==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(fo,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:ct.totalPendingMessages})]})]}),ct.idle>0&&r.jsxs(Yu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>Ve(L=>L==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(Eh,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:ct.idle})]})]})]})]}),r.jsxs(Qu,{children:[r.jsxs(Xu,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Ie==null?void 0:Ie.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[ue&&r.jsxs(Ju,{type:"button",onClick:()=>{Te(null),re("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(Sh,{size:12}),r.jsx("span",{children:"Geral"})]}),Ar&&Ie&&r.jsxs(Ju,{type:"button",onClick:()=>fn("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(Mu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Ie==null?void 0:Ie.sectors)||[]).length===0?r.jsxs(pm,{children:["Nenhum setor cadastrado."," ",Ar&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(Hv,{children:(hr?wn:[null]).map(L=>{const V=L===null?(Ie==null?void 0:Ie.sectors)||[]:((Ie==null?void 0:Ie.sectors)||[]).filter(ce=>_r(ce)===L);return r.jsxs(Qt.Fragment,{children:[L!==null&&r.jsxs("button",{type:"button",onClick:()=>{Pe(L),Te(null),re("ISO")},style:{border:"none",background:Number(ye)===L?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(ye)===L?me.colors.brandPrimary:me.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:L>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:L===1?"1º Andar (Térreo)":`${L}º Andar`}),r.jsxs("span",{children:[V.length," salas"]})]}),V.map(ce=>{const Fe=Zt.filter(pt=>Number(pt.sector_id)===Number(ce.id)),gr=ue===ce.id;return r.jsxs(Uv,{$selected:gr,onClick:()=>{gr?(Te(null),re("ISO")):(hr&&Pe(_r(ce)),Te(ce.id),re("SECTOR"))},title:`Filtrar e aproximar no setor ${ge(ce.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:ge(ce.name)}),r.jsx("div",{className:"s-code",children:ce.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:Fe.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(ra,{type:"button",title:`Entrar em ${ge(ce.name)} (1ª pessoa)`,"aria-label":`Entrar em ${ge(ce.name)} em primeira pessoa`,onClick:pt=>{pt.stopPropagation(),Kn(ce)},children:r.jsx(Ch,{size:13})}),Ar&&r.jsxs(r.Fragment,{children:[r.jsx(ra,{type:"button",title:`Editar setor ${ge(ce.name)}`,"aria-label":`Editar setor ${ge(ce.name)}`,onClick:pt=>{pt.stopPropagation(),fn("EDIT_SECTOR",ce)},children:r.jsx(Ll,{size:13})}),r.jsx(ra,{type:"button",$danger:!0,title:`Excluir setor ${ge(ce.name)}`,"aria-label":`Excluir setor ${ge(ce.name)}`,onClick:pt=>{pt.stopPropagation(),fn("DELETE_SECTOR",ce)},children:r.jsx(Ul,{size:13})})]})]})]})]},ce.id)})]},`rail-fl-${L??"all"}`)})})]}),r.jsxs(Qu,{children:[r.jsxs(Xu,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[v," ",v===1?"ativo":"ativos"]})]}),M.length===0?r.jsx(pm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):M.slice(0,5).map(L=>r.jsxs(Wv,{type:"button",$severity:L.severity,$clickable:!!L.machine_id,onClick:()=>{L.machine_id&&(G(Number(L.machine_id)),re("FOCUS"),dt())},title:L.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:ge(L.hostname||`PC #${L.machine_id}`)}),r.jsx("span",{className:"a-tag",children:L.metric_name==="INACTIVITY_24H"&&L.status!=="RESOLVED"?"Inativo >24h":L.status||L.severity})]}),r.jsx("div",{className:"a-msg",children:ge(L.message)}),r.jsxs("div",{className:"a-meta",children:[ge(L.unit_name||""),L.external_ticket_id?` · #${L.external_ticket_id}`:""]})]},L.id||L.incident_key))]})]})})(),!cr&&(Ee==null?void 0:Ee.machine)&&r.jsxs(Av,{type:"button","data-drawer-reopen":"true",onClick:()=>dt(),title:`Abrir inspetor de ${ge(Ee.machine.hostname)}`,children:[r.jsx(pa,{size:14}),r.jsx("span",{children:ge(Ee.machine.hostname)})]})]}),r.jsxs(Vv,{children:[r.jsxs(Gv,{type:"button",$collapsed:on,onClick:()=>St(m=>!m),"aria-expanded":!on,"aria-controls":"rmm-bottom-dock","aria-label":on?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(Ol,{size:13})}),r.jsx("span",{children:on?`${Zt.length} ${Zt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(qv,{id:"rmm-bottom-dock",$collapsed:on,"aria-hidden":on,children:[r.jsxs(Kv,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:ge((Ie==null?void 0:Ie.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[Jr.length," de ",Zt.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(zd,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:$t,onChange:m=>In(m.target.value)})]})]}),Jr.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:me.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),r.jsx("button",{type:"button",onClick:fr,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:me.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),Jr.map(m=>{const M=me.colors.status[m.health_status]||me.colors.status.NORMAL,v=(Vn==null?void 0:Vn.id)===m.id,L=Math.min(100,Math.max(0,Number(m.cpu_usage_pct||0))),V=Math.min(100,Math.max(0,Number(m.ram_usage_pct||0))),ce=Math.min(100,Math.max(0,Number(m.disk_usage_pct||0))),Fe=Math.max(0,Math.floor(Number(m.idle_seconds||0))),gr=$d(m.agent_version,"2.3.0"),pt=Zu(m,an),Ln=m.last_seen_at?Math.max(0,Math.floor((an-new Date(m.last_seen_at).getTime())/1e3)):0,Qs=pt.isInactive24h?`Inativo >24h (${si(pt.seconds)})`:m.health_status==="OFFLINE"?`Desligado há ${si(Ln)}`:gr?`Ativo (${m.agent_version||"2.2.0"})`:Fe<180?`Em uso (${si(Fe)})`:`Ocioso há ${si(Fe)}`,$o=pt.isInactive24h?me.colors.status.CRITICAL:m.health_status==="OFFLINE"?me.colors.status.OFFLINE:Fe<180?me.colors.status.NORMAL:me.colors.status.WARNING,Xs=m.health_status==="NORMAL"?"Online":m.health_status==="WARNING"?"Atenção":m.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(Yv,{type:"button",$selected:v,$inact:pt.isInactive24h,$prnOk:!!m.spooler_running,onClick:()=>{G(m.id),Tr(m),re("FOCUS"),dt()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(Ku,{$color:M}),m.sector_code]}),r.jsx("span",{children:Xs})]}),r.jsxs("div",{className:"n-host",children:[r.jsx("span",{children:m.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(m.pending_messages_count||0)>0&&r.jsxs("span",{title:`${m.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:la,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(fo,{size:10}),m.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:m.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(Fs,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",L.toFixed(0),"% · RAM ",V.toFixed(0),"% · ",m.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:$o},children:[pt.isInactive24h&&r.jsx(yo,{size:12}),r.jsx("span",{children:Qs})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${L.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${L}%`,background:me.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${V.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${V}%`,background:me.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${ce.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${ce}%`,background:me.colors.status.OFFLINE}})})]})]},m.id)})]})]})]}),(!dr||cr&&Ee)&&r.jsx(Iv,{onClick:()=>{ne(!0),Rn(!1)},"aria-hidden":"true"}),cr&&Ee&&r.jsx(fb,{token:e.token,diagnostics:Ee,units:h,chatMessages:A,taskCatalog:Y,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:yn,policySyncNonce:Xt,remoteSyncNonce:Ut,energySyncNonce:Wt,softwareSyncNonce:or,onManageMachinePolicies:m=>{Un("POLICIES"),lr(m||null),X("SETTINGS")},onOpenRemoteSettings:()=>{Un("REMOTE"),X("SETTINGS")},onOpenMachineAudit:((Eo=e.user)==null?void 0:Eo.role)==="ADMIN_N2"?m=>{m!=null&&m.id&&(qr({machineId:Number(m.id),hostname:m.hostname||"",ipAddress:m.ip_address||"",unitName:m.unit_name||"",sectorName:m.sector_name||"",nonce:Date.now()}),X("MONITORING"))}:null,onDispatchTask:U,onLoadPrinters:fe,onRefreshTelemetryNow:$e,onUpdateMachineAgent:Ue,onSendMessage:xe,onAckMessages:Je,onUpdateLocation:et,onDeleteMachine:zr,onFocusCamera:()=>re("FOCUS"),onClose:()=>Rn(!1)})]}):r.jsx(bv,{$lockScroll:z==="MESSAGES",children:r.jsxs(w.Suspense,{fallback:r.jsx(vv,{children:"Carregando módulo..."}),children:[z==="NETWORK"&&r.jsx(hv,{units:h,allMachines:Ws,networkDevices:bn,energyByUnit:Vr,nowTimestamp:an,socketConnected:pe,onOpenUnitInMap:Rt,onOpenMachineChatInMap:zn,onRefreshFleet:()=>Ke(e.token,x,ee)}),z==="MESSAGES"&&r.jsx(mv,{token:e.token,currentUser:e.user,units:h,allMachines:C,alerts:O,nowTimestamp:an,targetMachineRequest:E,latestMessageEvent:de,latestAckEvent:he,latestDeliveredEvent:ve,latestTaskEvent:je,onOpenMachineInMap:vt,onRefreshUnits:()=>ze.getUnits(e.token).then(m=>g(m.units||[])).catch(()=>{})}),z==="INVENTORY"&&r.jsx(dv,{token:e.token,units:h,allMachines:C,networkDevices:bn,networkSyncNonce:vn,softwareSyncNonce:or,latestDiscoveryEvent:Vt,currentUser:e.user,latestAgentVersion:(oe==null?void 0:oe.latest_version)||"2.15.0-native-exe",onOpenMachineInMap:vt,onOpenUnitInMap:(m,M)=>{const v=h.find(L=>Number(L.id)===Number(m));v&&Rt(v),M&&ht(M)},onUpdateLocation:et,onRevokeMachine:Ze,onDeleteMachine:zr,onRefreshFleet:()=>Ke(e.token,x,ee)}),z==="MONITORING"&&r.jsx(pv,{token:e.token,units:h,allMachines:C,alerts:O,networkAlerts:rn,currentUser:e.user,latestAuditEvent:B,auditTargetRequest:Bs,onConsumeAuditTarget:()=>qr(null),energySyncNonce:Wt,unseenAlertsCount:He,onMarkAlertsSeen:Vs,onOpenMachineInMap:vt,onOpenEnergySettings:()=>{ir("TARIFF"),Un("ENERGY"),X("SETTINGS")},onOpenPowerSchedules:()=>{ir("SHUTDOWN"),Un("ENERGY"),X("SETTINGS")},onRefreshFleet:()=>Ke(e.token,x,ee)}),z==="SETTINGS"&&r.jsx(fv,{token:e.token,currentUser:e.user,units:h,allMachines:C,agentInfo:oe,onDownloadAgent:fr,onRevokeMachine:Ze,initialSection:ar,energyInitialSubTab:Cn,policySyncNonce:Xt,remoteSyncNonce:Ut,powerSyncNonce:Ot,policyTargetMachine:Gr,onClearPolicyTarget:()=>lr(null)})]})}),r.jsxs(Ev,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(na,{type:"button",$active:z==="NETWORK",onClick:()=>{Be(!1),X("NETWORK")},children:[r.jsx(ci,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(na,{type:"button",$active:z==="MAP",onClick:()=>{Be(!1),X("MAP")},children:[r.jsx(zu,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(na,{type:"button",$active:z==="MESSAGES",$badgeTone:"msg",onClick:()=>{Be(!1),X("MESSAGES")},children:[r.jsx(fo,{size:18}),r.jsx("span",{children:"Mensagens"}),en>0&&r.jsx("span",{className:"b-badge",children:en>99?"99+":en})]}),r.jsxs(na,{type:"button",$active:z==="INVENTORY",onClick:()=>{Be(!1),X("INVENTORY")},children:[r.jsx(Lu,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(na,{type:"button",$active:z==="MONITORING"||z==="SETTINGS"||$n,onClick:()=>Be(m=>!m),children:[r.jsx($h,{size:18}),r.jsx("span",{children:"Mais"}),He>0&&r.jsx("span",{className:"b-badge",children:He>99?"99+":He})]})]}),$n&&r.jsx(Nv,{"data-mobile-nav-backdrop":"true",onClick:()=>Be(!1),children:r.jsxs(_v,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:m=>m.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(dm,{children:[r.jsx(Hl,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:me.colors.textSecondary},children:pe?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(ta,{type:"button",$iconOnly:!0,onClick:()=>Be(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(Hr,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:um(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:gd(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[cm[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(jr,{type:"button",$active:z==="NETWORK",onClick:()=>{X("NETWORK"),Be(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ci,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(jr,{type:"button",$active:z==="MAP",onClick:()=>{X("MAP"),Be(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(zu,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(jr,{type:"button",$active:z==="MESSAGES",onClick:()=>{X("MESSAGES"),Be(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(fo,{size:17}),r.jsx("span",{children:"Mensagens"})]}),en>0&&r.jsx("span",{className:"item-badge msg",children:en})]}),r.jsx(jr,{type:"button",$active:z==="INVENTORY",onClick:()=>{X("INVENTORY"),Be(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Lu,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(jr,{type:"button",$active:z==="MONITORING",onClick:()=>{X("MONITORING"),Be(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Nh,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),He>0&&r.jsx("span",{className:"item-badge",children:He})]}),r.jsx(jr,{type:"button",$active:z==="SETTINGS",onClick:()=>{X("SETTINGS"),Be(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(_h,{size:17}),r.jsx("span",{children:"Configurações"})]})}),Ar&&z==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(jr,{type:"button",onClick:()=>{Be(!1),fn("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Mu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Ie&&r.jsx(jr,{type:"button",onClick:()=>{Be(!1),fn("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ll,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[r.jsx(jr,{type:"button",onClick:()=>{Be(!1),fr()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(jh,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((Co=e.user)==null?void 0:Co.role)==="ADMIN_N2"&&r.jsx(jr,{type:"button",onClick:()=>{Be(!1),p({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(md,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(jr,{type:"button",$danger:!0,onClick:()=>{Be(!1),Pn("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(kh,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(iv,{isOpen:pr.isOpen,initialMode:pr.mode,units:h,activeUnit:Ie,targetSector:pr.targetSector,machines:Zt,onClose:Gt,onCreateUnit:So,onUpdateUnit:qs,onDeleteUnit:xi,onCreateSector:ko,onUpdateSector:ba,onDeleteSector:No,onApplyCorporateTemplate:((vs=e.user)==null?void 0:vs.role)==="ADMIN_N2"?ya:null,onReorganizeUnitLayout:((Ys=e.user)==null?void 0:Ys.role)==="ADMIN_N2"?mr:null,defaultFloorLevel:ye!=="ALL"?Number(ye):1}),Xe&&z==="MAP"&&r.jsx(Ab,{token:e.token,deviceId:Xe,currentUser:e.user,syncNonce:vn,onClose:()=>ht(null),onDeletedDevice:()=>{ht(null),Ke(e.token,x,ee)},onUpdatedDevice:()=>Ke(e.token,x,ee),onOpenProbeMachine:m=>{ht(null);const M=C.find(v=>Number(v.id)===Number(m));M&&vt(M)}}),d.open&&r.jsx(Qv,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(Xv,{onClick:m=>m.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[_.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&r.jsx("div",{className:"modal-result",children:d.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(Zv,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&r.jsx(Jv,{type:"button",disabled:d.busy,onClick:Ge,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}Lx.createRoot(document.getElementById("root")).render(r.jsx(Qt.StrictMode,{children:r.jsx(ew,{})}));export{Gy as $,ze as A,zd as B,Kh as C,ug as D,Wl as E,lv as F,og as G,_h as H,Eh as I,Mu as J,Yh as K,hb as L,la as M,Gl as N,Ab as O,Hr as P,tr as Q,Qt as R,dw as S,ui as T,ai as U,go as V,av as W,$d as X,Ah as Y,jh as Z,rw as _,lg as a,Ol as a0,hd as a1,Xy as a2,ii as a3,Ll as a4,Vl as a5,Ul as a6,Sl as a7,ci as a8,pa as a9,Fs as aa,Ld as ab,Lu as ac,ow as ad,rg as ae,Gi as af,Wy as ag,sw as ah,Qy as ai,nw as aj,sg as ak,Md as al,N1 as am,Hl as an,Nt as ao,iw as ap,aw as aq,lw as ar,cw as as,me as at,zu as au,uw as av,e1 as aw,Vy as ax,Fu as ay,ig as az,_r as b,fw as c,cg as d,fo as e,ge as f,dg as g,N as h,pw as i,r as j,Jy as k,yo as l,Ds as m,zs as n,Zy as o,ni as p,fg as q,w as r,mw as s,Ch as t,Sh as u,hw as v,k1 as w,Lx as x,bd as y,Cx as z};
