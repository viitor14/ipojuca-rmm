const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-CJ8boLlw.js","assets/assetLoader-DUs1gGzu.js","assets/ModelShowcase-DlXaf8oa.js"])))=>i.map(i=>d[i]);
(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const f of d)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function i(d){const f={};return d.integrity&&(f.integrity=d.integrity),d.referrerPolicy&&(f.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?f.credentials="include":d.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function l(d){if(d.ep)return;d.ep=!0;const f=i(d);fetch(d.href,f)}})();function jx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var su={exports:{}},Si={},ou={exports:{}},Ve={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pf;function kx(){if(Pf)return Ve;Pf=1;var e=Symbol.for("react.element"),s=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),h=Symbol.for("react.context"),b=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),F=Symbol.for("react.memo"),P=Symbol.for("react.lazy"),B=Symbol.iterator;function z(x){return x===null||typeof x!="object"?null:(x=B&&x[B]||x["@@iterator"],typeof x=="function"?x:null)}var Z={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},te=Object.assign,ne={};function L(x,T,we){this.props=x,this.context=T,this.refs=ne,this.updater=we||Z}L.prototype.isReactComponent={},L.prototype.setState=function(x,T){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,T,"setState")},L.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function U(){}U.prototype=L.prototype;function E(x,T,we){this.props=x,this.context=T,this.refs=ne,this.updater=we||Z}var I=E.prototype=new U;I.constructor=E,te(I,L.prototype),I.isPureReactComponent=!0;var oe=Array.isArray,q=Object.prototype.hasOwnProperty,ce={current:null},Y={key:!0,ref:!0,__self:!0,__source:!0};function ye(x,T,we){var le,Ae={},fe=null,pe=null;if(T!=null)for(le in T.ref!==void 0&&(pe=T.ref),T.key!==void 0&&(fe=""+T.key),T)q.call(T,le)&&!Y.hasOwnProperty(le)&&(Ae[le]=T[le]);var ge=arguments.length-2;if(ge===1)Ae.children=we;else if(1<ge){for(var Pe=Array(ge),$=0;$<ge;$++)Pe[$]=arguments[$+2];Ae.children=Pe}if(x&&x.defaultProps)for(le in ge=x.defaultProps,ge)Ae[le]===void 0&&(Ae[le]=ge[le]);return{$$typeof:e,type:x,key:fe,ref:pe,props:Ae,_owner:ce.current}}function m(x,T){return{$$typeof:e,type:x.type,key:T,ref:x.ref,props:x.props,_owner:x._owner}}function Fe(x){return typeof x=="object"&&x!==null&&x.$$typeof===e}function Ee(x){var T={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(we){return T[we]})}var me=/\/+/g;function G(x,T){return typeof x=="object"&&x!==null&&x.key!=null?Ee(""+x.key):T.toString(36)}function se(x,T,we,le,Ae){var fe=typeof x;(fe==="undefined"||fe==="boolean")&&(x=null);var pe=!1;if(x===null)pe=!0;else switch(fe){case"string":case"number":pe=!0;break;case"object":switch(x.$$typeof){case e:case s:pe=!0}}if(pe)return pe=x,Ae=Ae(pe),x=le===""?"."+G(pe,0):le,oe(Ae)?(we="",x!=null&&(we=x.replace(me,"$&/")+"/"),se(Ae,T,we,"",function($){return $})):Ae!=null&&(Fe(Ae)&&(Ae=m(Ae,we+(!Ae.key||pe&&pe.key===Ae.key?"":(""+Ae.key).replace(me,"$&/")+"/")+x)),T.push(Ae)),1;if(pe=0,le=le===""?".":le+":",oe(x))for(var ge=0;ge<x.length;ge++){fe=x[ge];var Pe=le+G(fe,ge);pe+=se(fe,T,we,Pe,Ae)}else if(Pe=z(x),typeof Pe=="function")for(x=Pe.call(x),ge=0;!(fe=x.next()).done;)fe=fe.value,Pe=le+G(fe,ge++),pe+=se(fe,T,we,Pe,Ae);else if(fe==="object")throw T=String(x),Error("Objects are not valid as a React child (found: "+(T==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":T)+"). If you meant to render a collection of children, use an array instead.");return pe}function Re(x,T,we){if(x==null)return x;var le=[],Ae=0;return se(x,le,"","",function(fe){return T.call(we,fe,Ae++)}),le}function De(x){if(x._status===-1){var T=x._result;T=T(),T.then(function(we){(x._status===0||x._status===-1)&&(x._status=1,x._result=we)},function(we){(x._status===0||x._status===-1)&&(x._status=2,x._result=we)}),x._status===-1&&(x._status=0,x._result=T)}if(x._status===1)return x._result.default;throw x._result}var Ne={current:null},R={transition:null},D={ReactCurrentDispatcher:Ne,ReactCurrentBatchConfig:R,ReactCurrentOwner:ce};function K(){throw Error("act(...) is not supported in production builds of React.")}return Ve.Children={map:Re,forEach:function(x,T,we){Re(x,function(){T.apply(this,arguments)},we)},count:function(x){var T=0;return Re(x,function(){T++}),T},toArray:function(x){return Re(x,function(T){return T})||[]},only:function(x){if(!Fe(x))throw Error("React.Children.only expected to receive a single React element child.");return x}},Ve.Component=L,Ve.Fragment=i,Ve.Profiler=d,Ve.PureComponent=E,Ve.StrictMode=l,Ve.Suspense=v,Ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=D,Ve.act=K,Ve.cloneElement=function(x,T,we){if(x==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+x+".");var le=te({},x.props),Ae=x.key,fe=x.ref,pe=x._owner;if(T!=null){if(T.ref!==void 0&&(fe=T.ref,pe=ce.current),T.key!==void 0&&(Ae=""+T.key),x.type&&x.type.defaultProps)var ge=x.type.defaultProps;for(Pe in T)q.call(T,Pe)&&!Y.hasOwnProperty(Pe)&&(le[Pe]=T[Pe]===void 0&&ge!==void 0?ge[Pe]:T[Pe])}var Pe=arguments.length-2;if(Pe===1)le.children=we;else if(1<Pe){ge=Array(Pe);for(var $=0;$<Pe;$++)ge[$]=arguments[$+2];le.children=ge}return{$$typeof:e,type:x.type,key:Ae,ref:fe,props:le,_owner:pe}},Ve.createContext=function(x){return x={$$typeof:h,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},x.Provider={$$typeof:f,_context:x},x.Consumer=x},Ve.createElement=ye,Ve.createFactory=function(x){var T=ye.bind(null,x);return T.type=x,T},Ve.createRef=function(){return{current:null}},Ve.forwardRef=function(x){return{$$typeof:b,render:x}},Ve.isValidElement=Fe,Ve.lazy=function(x){return{$$typeof:P,_payload:{_status:-1,_result:x},_init:De}},Ve.memo=function(x,T){return{$$typeof:F,type:x,compare:T===void 0?null:T}},Ve.startTransition=function(x){var T=R.transition;R.transition={};try{x()}finally{R.transition=T}},Ve.unstable_act=K,Ve.useCallback=function(x,T){return Ne.current.useCallback(x,T)},Ve.useContext=function(x){return Ne.current.useContext(x)},Ve.useDebugValue=function(){},Ve.useDeferredValue=function(x){return Ne.current.useDeferredValue(x)},Ve.useEffect=function(x,T){return Ne.current.useEffect(x,T)},Ve.useId=function(){return Ne.current.useId()},Ve.useImperativeHandle=function(x,T,we){return Ne.current.useImperativeHandle(x,T,we)},Ve.useInsertionEffect=function(x,T){return Ne.current.useInsertionEffect(x,T)},Ve.useLayoutEffect=function(x,T){return Ne.current.useLayoutEffect(x,T)},Ve.useMemo=function(x,T){return Ne.current.useMemo(x,T)},Ve.useReducer=function(x,T,we){return Ne.current.useReducer(x,T,we)},Ve.useRef=function(x){return Ne.current.useRef(x)},Ve.useState=function(x){return Ne.current.useState(x)},Ve.useSyncExternalStore=function(x,T,we){return Ne.current.useSyncExternalStore(x,T,we)},Ve.useTransition=function(){return Ne.current.useTransition()},Ve.version="18.3.1",Ve}var Mf;function nd(){return Mf||(Mf=1,ou.exports=kx()),ou.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zf;function Nx(){if(zf)return Si;zf=1;var e=nd(),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function h(b,v,F){var P,B={},z=null,Z=null;F!==void 0&&(z=""+F),v.key!==void 0&&(z=""+v.key),v.ref!==void 0&&(Z=v.ref);for(P in v)l.call(v,P)&&!f.hasOwnProperty(P)&&(B[P]=v[P]);if(b&&b.defaultProps)for(P in v=b.defaultProps,v)B[P]===void 0&&(B[P]=v[P]);return{$$typeof:s,type:b,key:z,ref:Z,props:B,_owner:d.current}}return Si.Fragment=i,Si.jsx=h,Si.jsxs=h,Si}var Lf;function Ex(){return Lf||(Lf=1,su.exports=Nx()),su.exports}var r=Ex(),j=nd();const qt=jx(j);var qa={},iu={exports:{}},wn={},au={exports:{}},lu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Of;function _x(){return Of||(Of=1,(function(e){function s(R,D){var K=R.length;R.push(D);e:for(;0<K;){var x=K-1>>>1,T=R[x];if(0<d(T,D))R[x]=D,R[K]=T,K=x;else break e}}function i(R){return R.length===0?null:R[0]}function l(R){if(R.length===0)return null;var D=R[0],K=R.pop();if(K!==D){R[0]=K;e:for(var x=0,T=R.length,we=T>>>1;x<we;){var le=2*(x+1)-1,Ae=R[le],fe=le+1,pe=R[fe];if(0>d(Ae,K))fe<T&&0>d(pe,Ae)?(R[x]=pe,R[fe]=K,x=fe):(R[x]=Ae,R[le]=K,x=le);else if(fe<T&&0>d(pe,K))R[x]=pe,R[fe]=K,x=fe;else break e}}return D}function d(R,D){var K=R.sortIndex-D.sortIndex;return K!==0?K:R.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;e.unstable_now=function(){return f.now()}}else{var h=Date,b=h.now();e.unstable_now=function(){return h.now()-b}}var v=[],F=[],P=1,B=null,z=3,Z=!1,te=!1,ne=!1,L=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(R){for(var D=i(F);D!==null;){if(D.callback===null)l(F);else if(D.startTime<=R)l(F),D.sortIndex=D.expirationTime,s(v,D);else break;D=i(F)}}function oe(R){if(ne=!1,I(R),!te)if(i(v)!==null)te=!0,De(q);else{var D=i(F);D!==null&&Ne(oe,D.startTime-R)}}function q(R,D){te=!1,ne&&(ne=!1,U(ye),ye=-1),Z=!0;var K=z;try{for(I(D),B=i(v);B!==null&&(!(B.expirationTime>D)||R&&!Ee());){var x=B.callback;if(typeof x=="function"){B.callback=null,z=B.priorityLevel;var T=x(B.expirationTime<=D);D=e.unstable_now(),typeof T=="function"?B.callback=T:B===i(v)&&l(v),I(D)}else l(v);B=i(v)}if(B!==null)var we=!0;else{var le=i(F);le!==null&&Ne(oe,le.startTime-D),we=!1}return we}finally{B=null,z=K,Z=!1}}var ce=!1,Y=null,ye=-1,m=5,Fe=-1;function Ee(){return!(e.unstable_now()-Fe<m)}function me(){if(Y!==null){var R=e.unstable_now();Fe=R;var D=!0;try{D=Y(!0,R)}finally{D?G():(ce=!1,Y=null)}}else ce=!1}var G;if(typeof E=="function")G=function(){E(me)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,Re=se.port2;se.port1.onmessage=me,G=function(){Re.postMessage(null)}}else G=function(){L(me,0)};function De(R){Y=R,ce||(ce=!0,G())}function Ne(R,D){ye=L(function(){R(e.unstable_now())},D)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(R){R.callback=null},e.unstable_continueExecution=function(){te||Z||(te=!0,De(q))},e.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):m=0<R?Math.floor(1e3/R):5},e.unstable_getCurrentPriorityLevel=function(){return z},e.unstable_getFirstCallbackNode=function(){return i(v)},e.unstable_next=function(R){switch(z){case 1:case 2:case 3:var D=3;break;default:D=z}var K=z;z=D;try{return R()}finally{z=K}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(R,D){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var K=z;z=R;try{return D()}finally{z=K}},e.unstable_scheduleCallback=function(R,D,K){var x=e.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?x+K:x):K=x,R){case 1:var T=-1;break;case 2:T=250;break;case 5:T=1073741823;break;case 4:T=1e4;break;default:T=5e3}return T=K+T,R={id:P++,callback:D,priorityLevel:R,startTime:K,expirationTime:T,sortIndex:-1},K>x?(R.sortIndex=K,s(F,R),i(v)===null&&R===i(F)&&(ne?(U(ye),ye=-1):ne=!0,Ne(oe,K-x))):(R.sortIndex=T,s(v,R),te||Z||(te=!0,De(q))),R},e.unstable_shouldYield=Ee,e.unstable_wrapCallback=function(R){var D=z;return function(){var K=z;z=D;try{return R.apply(this,arguments)}finally{z=K}}}})(lu)),lu}var Ff;function Cx(){return Ff||(Ff=1,au.exports=_x()),au.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Df;function $x(){if(Df)return wn;Df=1;var e=nd(),s=Cx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function f(t,n){h(t,n),h(t+"Capture",n)}function h(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var b=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),v=Object.prototype.hasOwnProperty,F=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,P={},B={};function z(t){return v.call(B,t)?!0:v.call(P,t)?!1:F.test(t)?B[t]=!0:(P[t]=!0,!1)}function Z(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function te(t,n,o,a){if(n===null||typeof n>"u"||Z(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function ne(t,n,o,a,c,u,p){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=p}var L={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){L[t]=new ne(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];L[n]=new ne(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){L[t]=new ne(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){L[t]=new ne(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){L[t]=new ne(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){L[t]=new ne(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){L[t]=new ne(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){L[t]=new ne(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){L[t]=new ne(t,5,!1,t.toLowerCase(),null,!1,!1)});var U=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(U,E);L[n]=new ne(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(U,E);L[n]=new ne(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(U,E);L[n]=new ne(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){L[t]=new ne(t,1,!1,t.toLowerCase(),null,!1,!1)}),L.xlinkHref=new ne("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){L[t]=new ne(t,1,!1,t.toLowerCase(),null,!0,!0)});function I(t,n,o,a){var c=L.hasOwnProperty(n)?L[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(te(n,o,c,a)&&(o=null),a||c===null?z(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var oe=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,q=Symbol.for("react.element"),ce=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),ye=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),Fe=Symbol.for("react.provider"),Ee=Symbol.for("react.context"),me=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),Re=Symbol.for("react.memo"),De=Symbol.for("react.lazy"),Ne=Symbol.for("react.offscreen"),R=Symbol.iterator;function D(t){return t===null||typeof t!="object"?null:(t=R&&t[R]||t["@@iterator"],typeof t=="function"?t:null)}var K=Object.assign,x;function T(t){if(x===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);x=n&&n[1]||""}return`
`+x+t}var we=!1;function le(t,n){if(!t||we)return"";we=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(M){var a=M}Reflect.construct(t,[],n)}else{try{n.call()}catch(M){a=M}t.call(n.prototype)}else{try{throw Error()}catch(M){a=M}t()}}catch(M){if(M&&a&&typeof M.stack=="string"){for(var c=M.stack.split(`
`),u=a.stack.split(`
`),p=c.length-1,y=u.length-1;1<=p&&0<=y&&c[p]!==u[y];)y--;for(;1<=p&&0<=y;p--,y--)if(c[p]!==u[y]){if(p!==1||y!==1)do if(p--,y--,0>y||c[p]!==u[y]){var w=`
`+c[p].replace(" at new "," at ");return t.displayName&&w.includes("<anonymous>")&&(w=w.replace("<anonymous>",t.displayName)),w}while(1<=p&&0<=y);break}}}finally{we=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?T(t):""}function Ae(t){switch(t.tag){case 5:return T(t.type);case 16:return T("Lazy");case 13:return T("Suspense");case 19:return T("SuspenseList");case 0:case 2:case 15:return t=le(t.type,!1),t;case 11:return t=le(t.type.render,!1),t;case 1:return t=le(t.type,!0),t;default:return""}}function fe(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Y:return"Fragment";case ce:return"Portal";case m:return"Profiler";case ye:return"StrictMode";case G:return"Suspense";case se:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ee:return(t.displayName||"Context")+".Consumer";case Fe:return(t._context.displayName||"Context")+".Provider";case me:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Re:return n=t.displayName||null,n!==null?n:fe(t.type)||"Memo";case De:n=t._payload,t=t._init;try{return fe(t(n))}catch{}}return null}function pe(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return fe(n);case 8:return n===ye?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ge(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pe(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $(t){var n=Pe(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,u=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(p){a=""+p,u.call(this,p)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Te(t){t._valueTracker||(t._valueTracker=$(t))}function Ge(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=Pe(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function ft(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function vt(t,n){var o=n.checked;return K({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function ot(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=ge(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Yt(t,n){n=n.checked,n!=null&&I(t,"checked",n,!1)}function dt(t,n){Yt(t,n);var o=ge(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?tt(t,n.type,o):n.hasOwnProperty("defaultValue")&&tt(t,n.type,ge(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function Sn(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function tt(t,n,o){(n!=="number"||ft(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Rt=Array.isArray;function Et(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+ge(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Kt(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return K({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function jt(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(Rt(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:ge(o)}}function ln(t,n){var o=ge(n.value),a=ge(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function Jn(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function jn(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ye(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?jn(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var ht,_t=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(ht=ht||document.createElement("div"),ht.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=ht.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function mt(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var At={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},kn=["Webkit","ms","Moz","O"];Object.keys(At).forEach(function(t){kn.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),At[n]=At[t]})});function Zn(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||At.hasOwnProperty(t)&&At[t]?(""+n).trim():n+"px"}function Nn(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=Zn(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var En=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function er(t,n){if(n){if(En[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Ln(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nt=null;function _n(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var W=null,Je=null,wt=null;function ro(t){if(t=ai(t)){if(typeof W!="function")throw Error(i(280));var n=t.stateNode;n&&(n=la(n),W(t.stateNode,t.type,n))}}function it(t){Je?wt?wt.push(t):wt=[t]:Je=t}function Cn(){if(Je){var t=Je,n=wt;if(wt=Je=null,ro(t),n)for(t=0;t<n.length;t++)ro(n[t])}}function Q(t,n){return t(n)}function ts(){}var xr=!1;function Ar(t,n,o){if(xr)return t(n,o);xr=!0;try{return Q(t,n,o)}finally{xr=!1,(Je!==null||wt!==null)&&(ts(),Cn())}}function tr(t,n){var o=t.stateNode;if(o===null)return null;var a=la(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var kt=!1;if(b)try{var $n={};Object.defineProperty($n,"passive",{get:function(){kt=!0}}),window.addEventListener("test",$n,$n),window.removeEventListener("test",$n,$n)}catch{kt=!1}function en(t,n,o,a,c,u,p,y,w){var M=Array.prototype.slice.call(arguments,3);try{n.apply(o,M)}catch(J){this.onError(J)}}var In=!1,Tt=null,nr=!1,ns=null,rr={onError:function(t){In=!0,Tt=t}};function sr(t,n,o,a,c,u,p,y,w){In=!1,Tt=null,en.apply(rr,arguments)}function yr(t,n,o,a,c,u,p,y,w){if(sr.apply(this,arguments),In){if(In){var M=Tt;In=!1,Tt=null}else throw Error(i(198));nr||(nr=!0,ns=M)}}function Qt(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function Tr(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function so(t){if(Qt(t)!==t)throw Error(i(188))}function oo(t){var n=t.alternate;if(!n){if(n=Qt(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===o)return so(c),t;if(u===a)return so(c),n;u=u.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=u;else{for(var p=!1,y=c.child;y;){if(y===o){p=!0,o=c,a=u;break}if(y===a){p=!0,a=c,o=u;break}y=y.sibling}if(!p){for(y=u.child;y;){if(y===o){p=!0,o=u,a=c;break}if(y===a){p=!0,a=u,o=c;break}y=y.sibling}if(!p)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function On(t){return t=oo(t),t!==null?io(t):null}function io(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=io(t);if(n!==null)return n;t=t.sibling}return null}var br=s.unstable_scheduleCallback,Cs=s.unstable_cancelCallback,vr=s.unstable_shouldYield,or=s.unstable_requestPaint,at=s.unstable_now,Pr=s.unstable_getCurrentPriorityLevel,Rn=s.unstable_ImmediatePriority,$s=s.unstable_UserBlockingPriority,wr=s.unstable_NormalPriority,et=s.unstable_LowPriority,Pt=s.unstable_IdlePriority,Mr=null,Se=null;function Fn(t){if(Se&&typeof Se.onCommitFiberRoot=="function")try{Se.onCommitFiberRoot(Mr,t,void 0,(t.current.flags&128)===128)}catch{}}var Ht=Math.clz32?Math.clz32:Dn,zr=Math.log,Sr=Math.LN2;function Dn(t){return t>>>=0,t===0?32:31-(zr(t)/Sr|0)|0}var _=64,V=4194304;function ie(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function _e(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,p=o&268435455;if(p!==0){var y=p&~c;y!==0?a=ie(y):(u&=p,u!==0&&(a=ie(u)))}else p=o&~c,p!==0?a=ie(p):u!==0&&(a=ie(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-Ht(n),c=1<<o,a|=t[o],n&=~c;return a}function $e(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Mt(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var p=31-Ht(u),y=1<<p,w=c[p];w===-1?((y&o)===0||(y&a)!==0)&&(c[p]=$e(y,n)):w<=n&&(t.expiredLanes|=y),u&=~y}}function zt(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Xt(){var t=_;return _<<=1,(_&4194240)===0&&(_=64),t}function rt(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function qe(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-Ht(n),t[n]=o}function tn(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-Ht(o),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~u}}function Lt(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-Ht(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var Be=0;function mn(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var rs,cn,jr,ss,gt,Ot=!1,Lr=[],An=null,nn=null,un=null,Or=new Map,Is=new Map,kr=[],Pl="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Qo(t,n){switch(t){case"focusin":case"focusout":An=null;break;case"dragenter":case"dragleave":nn=null;break;case"mouseover":case"mouseout":un=null;break;case"pointerover":case"pointerout":Or.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Is.delete(n.pointerId)}}function os(t,n,o,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=ai(n),n!==null&&cn(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function Ki(t,n,o,a,c){switch(n){case"focusin":return An=os(An,t,n,o,a,c),!0;case"dragenter":return nn=os(nn,t,n,o,a,c),!0;case"mouseover":return un=os(un,t,n,o,a,c),!0;case"pointerover":var u=c.pointerId;return Or.set(u,os(Or.get(u)||null,t,n,o,a,c)),!0;case"gotpointercapture":return u=c.pointerId,Is.set(u,os(Is.get(u)||null,t,n,o,a,c)),!0}return!1}function Qi(t){var n=Ls(t.target);if(n!==null){var o=Qt(n);if(o!==null){if(n=o.tag,n===13){if(n=Tr(o),n!==null){t.blockedOn=n,gt(t.priority,function(){jr(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Rs(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=lo(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);nt=a,o.target.dispatchEvent(a),nt=null}else return n=ai(o),n!==null&&cn(n),t.blockedOn=o,!1;n.shift()}return!0}function Xi(t,n,o){Rs(t)&&o.delete(n)}function Ml(){Ot=!1,An!==null&&Rs(An)&&(An=null),nn!==null&&Rs(nn)&&(nn=null),un!==null&&Rs(un)&&(un=null),Or.forEach(Xi),Is.forEach(Xi)}function As(t,n){t.blockedOn===n&&(t.blockedOn=null,Ot||(Ot=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,Ml)))}function Ts(t){function n(c){return As(c,t)}if(0<Lr.length){As(Lr[0],t);for(var o=1;o<Lr.length;o++){var a=Lr[o];a.blockedOn===t&&(a.blockedOn=null)}}for(An!==null&&As(An,t),nn!==null&&As(nn,t),un!==null&&As(un,t),Or.forEach(n),Is.forEach(n),o=0;o<kr.length;o++)a=kr[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<kr.length&&(o=kr[0],o.blockedOn===null);)Qi(o),o.blockedOn===null&&kr.shift()}var Fr=oe.ReactCurrentBatchConfig,Ps=!0;function Ji(t,n,o,a){var c=Be,u=Fr.transition;Fr.transition=null;try{Be=1,ao(t,n,o,a)}finally{Be=c,Fr.transition=u}}function Zi(t,n,o,a){var c=Be,u=Fr.transition;Fr.transition=null;try{Be=4,ao(t,n,o,a)}finally{Be=c,Fr.transition=u}}function ao(t,n,o,a){if(Ps){var c=lo(t,n,o,a);if(c===null)Yl(t,n,a,Ms,o),Qo(t,a);else if(Ki(c,t,n,o,a))a.stopPropagation();else if(Qo(t,a),n&4&&-1<Pl.indexOf(t)){for(;c!==null;){var u=ai(c);if(u!==null&&rs(u),u=lo(t,n,o,a),u===null&&Yl(t,n,a,Ms,o),u===c)break;c=u}c!==null&&a.stopPropagation()}else Yl(t,n,a,null,o)}}var Ms=null;function lo(t,n,o,a){if(Ms=null,t=_n(a),t=Ls(t),t!==null)if(n=Qt(t),n===null)t=null;else if(o=n.tag,o===13){if(t=Tr(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return Ms=t,null}function g(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Pr()){case Rn:return 1;case $s:return 4;case wr:case et:return 16;case Pt:return 536870912;default:return 16}default:return 16}}var H=null,S=null,O=null;function ae(){if(O)return O;var t,n=S,o=n.length,a,c="value"in H?H.value:H.textContent,u=c.length;for(t=0;t<o&&n[t]===c[t];t++);var p=o-t;for(a=1;a<=p&&n[o-a]===c[u-a];a++);return O=c.slice(t,1<a?1-a:void 0)}function be(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Me(){return!0}function Bn(){return!1}function We(t){function n(o,a,c,u,p){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=p,this.currentTarget=null;for(var y in t)t.hasOwnProperty(y)&&(o=t[y],this[y]=o?o(u):u[y]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Me:Bn,this.isPropagationStopped=Bn,this}return K(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Me)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Me)},persist:function(){},isPersistent:Me}),n}var Ut={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},is=We(Ut),Nr=K({},Ut,{view:0,detail:0}),zs=We(Nr),Hn,as,Xo,ea=K({},Nr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ll,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Xo&&(Xo&&t.type==="mousemove"?(Hn=t.screenX-Xo.screenX,as=t.screenY-Xo.screenY):as=Hn=0,Xo=t),Hn)},movementY:function(t){return"movementY"in t?t.movementY:as}}),Sd=We(ea),Xm=K({},ea,{dataTransfer:0}),Jm=We(Xm),Zm=K({},Nr,{relatedTarget:0}),zl=We(Zm),eg=K({},Ut,{animationName:0,elapsedTime:0,pseudoElement:0}),tg=We(eg),ng=K({},Ut,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),rg=We(ng),sg=K({},Ut,{data:0}),jd=We(sg),og={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ig={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ag={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lg(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ag[t])?!!n[t]:!1}function Ll(){return lg}var cg=K({},Nr,{key:function(t){if(t.key){var n=og[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=be(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ig[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ll,charCode:function(t){return t.type==="keypress"?be(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?be(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ug=We(cg),dg=K({},ea,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kd=We(dg),pg=K({},Nr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ll}),fg=We(pg),hg=K({},Ut,{propertyName:0,elapsedTime:0,pseudoElement:0}),mg=We(hg),gg=K({},ea,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),xg=We(gg),yg=[9,13,27,32],Ol=b&&"CompositionEvent"in window,Jo=null;b&&"documentMode"in document&&(Jo=document.documentMode);var bg=b&&"TextEvent"in window&&!Jo,Nd=b&&(!Ol||Jo&&8<Jo&&11>=Jo),Ed=" ",_d=!1;function Cd(t,n){switch(t){case"keyup":return yg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $d(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var co=!1;function vg(t,n){switch(t){case"compositionend":return $d(n);case"keypress":return n.which!==32?null:(_d=!0,Ed);case"textInput":return t=n.data,t===Ed&&_d?null:t;default:return null}}function wg(t,n){if(co)return t==="compositionend"||!Ol&&Cd(t,n)?(t=ae(),O=S=H=null,co=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Nd&&n.locale!=="ko"?null:n.data;default:return null}}var Sg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Id(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Sg[t.type]:n==="textarea"}function Rd(t,n,o,a){it(a),n=oa(n,"onChange"),0<n.length&&(o=new is("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var Zo=null,ei=null;function jg(t){Kd(t,0)}function ta(t){var n=mo(t);if(Ge(n))return t}function kg(t,n){if(t==="change")return n}var Ad=!1;if(b){var Fl;if(b){var Dl="oninput"in document;if(!Dl){var Td=document.createElement("div");Td.setAttribute("oninput","return;"),Dl=typeof Td.oninput=="function"}Fl=Dl}else Fl=!1;Ad=Fl&&(!document.documentMode||9<document.documentMode)}function Pd(){Zo&&(Zo.detachEvent("onpropertychange",Md),ei=Zo=null)}function Md(t){if(t.propertyName==="value"&&ta(ei)){var n=[];Rd(n,ei,t,_n(t)),Ar(jg,n)}}function Ng(t,n,o){t==="focusin"?(Pd(),Zo=n,ei=o,Zo.attachEvent("onpropertychange",Md)):t==="focusout"&&Pd()}function Eg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ta(ei)}function _g(t,n){if(t==="click")return ta(n)}function Cg(t,n){if(t==="input"||t==="change")return ta(n)}function $g(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ir=typeof Object.is=="function"?Object.is:$g;function ti(t,n){if(ir(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!v.call(n,c)||!ir(t[c],n[c]))return!1}return!0}function zd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ld(t,n){var o=zd(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=zd(o)}}function Od(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Od(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Fd(){for(var t=window,n=ft();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=ft(t.document)}return n}function Bl(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Ig(t){var n=Fd(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&Od(o.ownerDocument.documentElement,o)){if(a!==null&&Bl(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=Ld(o,u);var p=Ld(o,a);c&&p&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==p.node||t.focusOffset!==p.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(p.node,p.offset)):(n.setEnd(p.node,p.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Rg=b&&"documentMode"in document&&11>=document.documentMode,uo=null,Hl=null,ni=null,Ul=!1;function Dd(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Ul||uo==null||uo!==ft(a)||(a=uo,"selectionStart"in a&&Bl(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ni&&ti(ni,a)||(ni=a,a=oa(Hl,"onSelect"),0<a.length&&(n=new is("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=uo)))}function na(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var po={animationend:na("Animation","AnimationEnd"),animationiteration:na("Animation","AnimationIteration"),animationstart:na("Animation","AnimationStart"),transitionend:na("Transition","TransitionEnd")},Wl={},Bd={};b&&(Bd=document.createElement("div").style,"AnimationEvent"in window||(delete po.animationend.animation,delete po.animationiteration.animation,delete po.animationstart.animation),"TransitionEvent"in window||delete po.transitionend.transition);function ra(t){if(Wl[t])return Wl[t];if(!po[t])return t;var n=po[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in Bd)return Wl[t]=n[o];return t}var Hd=ra("animationend"),Ud=ra("animationiteration"),Wd=ra("animationstart"),Vd=ra("transitionend"),Gd=new Map,qd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ls(t,n){Gd.set(t,n),f(n,[t])}for(var Vl=0;Vl<qd.length;Vl++){var Gl=qd[Vl],Ag=Gl.toLowerCase(),Tg=Gl[0].toUpperCase()+Gl.slice(1);ls(Ag,"on"+Tg)}ls(Hd,"onAnimationEnd"),ls(Ud,"onAnimationIteration"),ls(Wd,"onAnimationStart"),ls("dblclick","onDoubleClick"),ls("focusin","onFocus"),ls("focusout","onBlur"),ls(Vd,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ri="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Pg=new Set("cancel close invalid load scroll toggle".split(" ").concat(ri));function Yd(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,yr(a,n,void 0,t),t.currentTarget=null}function Kd(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var p=a.length-1;0<=p;p--){var y=a[p],w=y.instance,M=y.currentTarget;if(y=y.listener,w!==u&&c.isPropagationStopped())break e;Yd(c,y,M),u=w}else for(p=0;p<a.length;p++){if(y=a[p],w=y.instance,M=y.currentTarget,y=y.listener,w!==u&&c.isPropagationStopped())break e;Yd(c,y,M),u=w}}}if(nr)throw t=ns,nr=!1,ns=null,t}function lt(t,n){var o=n[ec];o===void 0&&(o=n[ec]=new Set);var a=t+"__bubble";o.has(a)||(Qd(n,t,2,!1),o.add(a))}function ql(t,n,o){var a=0;n&&(a|=4),Qd(o,t,a,n)}var sa="_reactListening"+Math.random().toString(36).slice(2);function si(t){if(!t[sa]){t[sa]=!0,l.forEach(function(o){o!=="selectionchange"&&(Pg.has(o)||ql(o,!1,t),ql(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[sa]||(n[sa]=!0,ql("selectionchange",!1,n))}}function Qd(t,n,o,a){switch(g(n)){case 1:var c=Ji;break;case 4:c=Zi;break;default:c=ao}o=c.bind(null,n,o,t),c=void 0,!kt||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function Yl(t,n,o,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var p=a.tag;if(p===3||p===4){var y=a.stateNode.containerInfo;if(y===c||y.nodeType===8&&y.parentNode===c)break;if(p===4)for(p=a.return;p!==null;){var w=p.tag;if((w===3||w===4)&&(w=p.stateNode.containerInfo,w===c||w.nodeType===8&&w.parentNode===c))return;p=p.return}for(;y!==null;){if(p=Ls(y),p===null)return;if(w=p.tag,w===5||w===6){a=u=p;continue e}y=y.parentNode}}a=a.return}Ar(function(){var M=u,J=_n(o),ee=[];e:{var X=Gd.get(t);if(X!==void 0){var xe=is,je=t;switch(t){case"keypress":if(be(o)===0)break e;case"keydown":case"keyup":xe=ug;break;case"focusin":je="focus",xe=zl;break;case"focusout":je="blur",xe=zl;break;case"beforeblur":case"afterblur":xe=zl;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":xe=Sd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":xe=Jm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":xe=fg;break;case Hd:case Ud:case Wd:xe=tg;break;case Vd:xe=mg;break;case"scroll":xe=zs;break;case"wheel":xe=xg;break;case"copy":case"cut":case"paste":xe=rg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":xe=kd}var ke=(n&4)!==0,Nt=!ke&&t==="scroll",C=ke?X!==null?X+"Capture":null:X;ke=[];for(var k=M,A;k!==null;){A=k;var re=A.stateNode;if(A.tag===5&&re!==null&&(A=re,C!==null&&(re=tr(k,C),re!=null&&ke.push(oi(k,re,A)))),Nt)break;k=k.return}0<ke.length&&(X=new xe(X,je,null,o,J),ee.push({event:X,listeners:ke}))}}if((n&7)===0){e:{if(X=t==="mouseover"||t==="pointerover",xe=t==="mouseout"||t==="pointerout",X&&o!==nt&&(je=o.relatedTarget||o.fromElement)&&(Ls(je)||je[Dr]))break e;if((xe||X)&&(X=J.window===J?J:(X=J.ownerDocument)?X.defaultView||X.parentWindow:window,xe?(je=o.relatedTarget||o.toElement,xe=M,je=je?Ls(je):null,je!==null&&(Nt=Qt(je),je!==Nt||je.tag!==5&&je.tag!==6)&&(je=null)):(xe=null,je=M),xe!==je)){if(ke=Sd,re="onMouseLeave",C="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(ke=kd,re="onPointerLeave",C="onPointerEnter",k="pointer"),Nt=xe==null?X:mo(xe),A=je==null?X:mo(je),X=new ke(re,k+"leave",xe,o,J),X.target=Nt,X.relatedTarget=A,re=null,Ls(J)===M&&(ke=new ke(C,k+"enter",je,o,J),ke.target=A,ke.relatedTarget=Nt,re=ke),Nt=re,xe&&je)t:{for(ke=xe,C=je,k=0,A=ke;A;A=fo(A))k++;for(A=0,re=C;re;re=fo(re))A++;for(;0<k-A;)ke=fo(ke),k--;for(;0<A-k;)C=fo(C),A--;for(;k--;){if(ke===C||C!==null&&ke===C.alternate)break t;ke=fo(ke),C=fo(C)}ke=null}else ke=null;xe!==null&&Xd(ee,X,xe,ke,!1),je!==null&&Nt!==null&&Xd(ee,Nt,je,ke,!0)}}e:{if(X=M?mo(M):window,xe=X.nodeName&&X.nodeName.toLowerCase(),xe==="select"||xe==="input"&&X.type==="file")var Ce=kg;else if(Id(X))if(Ad)Ce=Cg;else{Ce=Eg;var ze=Ng}else(xe=X.nodeName)&&xe.toLowerCase()==="input"&&(X.type==="checkbox"||X.type==="radio")&&(Ce=_g);if(Ce&&(Ce=Ce(t,M))){Rd(ee,Ce,o,J);break e}ze&&ze(t,X,M),t==="focusout"&&(ze=X._wrapperState)&&ze.controlled&&X.type==="number"&&tt(X,"number",X.value)}switch(ze=M?mo(M):window,t){case"focusin":(Id(ze)||ze.contentEditable==="true")&&(uo=ze,Hl=M,ni=null);break;case"focusout":ni=Hl=uo=null;break;case"mousedown":Ul=!0;break;case"contextmenu":case"mouseup":case"dragend":Ul=!1,Dd(ee,o,J);break;case"selectionchange":if(Rg)break;case"keydown":case"keyup":Dd(ee,o,J)}var Le;if(Ol)e:{switch(t){case"compositionstart":var He="onCompositionStart";break e;case"compositionend":He="onCompositionEnd";break e;case"compositionupdate":He="onCompositionUpdate";break e}He=void 0}else co?Cd(t,o)&&(He="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(He="onCompositionStart");He&&(Nd&&o.locale!=="ko"&&(co||He!=="onCompositionStart"?He==="onCompositionEnd"&&co&&(Le=ae()):(H=J,S="value"in H?H.value:H.textContent,co=!0)),ze=oa(M,He),0<ze.length&&(He=new jd(He,t,null,o,J),ee.push({event:He,listeners:ze}),Le?He.data=Le:(Le=$d(o),Le!==null&&(He.data=Le)))),(Le=bg?vg(t,o):wg(t,o))&&(M=oa(M,"onBeforeInput"),0<M.length&&(J=new jd("onBeforeInput","beforeinput",null,o,J),ee.push({event:J,listeners:M}),J.data=Le))}Kd(ee,n)})}function oi(t,n,o){return{instance:t,listener:n,currentTarget:o}}function oa(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=tr(t,o),u!=null&&a.unshift(oi(t,u,c)),u=tr(t,n),u!=null&&a.push(oi(t,u,c))),t=t.return}return a}function fo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Xd(t,n,o,a,c){for(var u=n._reactName,p=[];o!==null&&o!==a;){var y=o,w=y.alternate,M=y.stateNode;if(w!==null&&w===a)break;y.tag===5&&M!==null&&(y=M,c?(w=tr(o,u),w!=null&&p.unshift(oi(o,w,y))):c||(w=tr(o,u),w!=null&&p.push(oi(o,w,y)))),o=o.return}p.length!==0&&t.push({event:n,listeners:p})}var Mg=/\r\n?/g,zg=/\u0000|\uFFFD/g;function Jd(t){return(typeof t=="string"?t:""+t).replace(Mg,`
`).replace(zg,"")}function ia(t,n,o){if(n=Jd(n),Jd(t)!==n&&o)throw Error(i(425))}function aa(){}var Kl=null,Ql=null;function Xl(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Jl=typeof setTimeout=="function"?setTimeout:void 0,Lg=typeof clearTimeout=="function"?clearTimeout:void 0,Zd=typeof Promise=="function"?Promise:void 0,Og=typeof queueMicrotask=="function"?queueMicrotask:typeof Zd<"u"?function(t){return Zd.resolve(null).then(t).catch(Fg)}:Jl;function Fg(t){setTimeout(function(){throw t})}function Zl(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),Ts(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);Ts(n)}function cs(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function ep(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var ho=Math.random().toString(36).slice(2),Er="__reactFiber$"+ho,ii="__reactProps$"+ho,Dr="__reactContainer$"+ho,ec="__reactEvents$"+ho,Dg="__reactListeners$"+ho,Bg="__reactHandles$"+ho;function Ls(t){var n=t[Er];if(n)return n;for(var o=t.parentNode;o;){if(n=o[Dr]||o[Er]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=ep(t);t!==null;){if(o=t[Er])return o;t=ep(t)}return n}t=o,o=t.parentNode}return null}function ai(t){return t=t[Er]||t[Dr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function mo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function la(t){return t[ii]||null}var tc=[],go=-1;function us(t){return{current:t}}function ct(t){0>go||(t.current=tc[go],tc[go]=null,go--)}function st(t,n){go++,tc[go]=t.current,t.current=n}var ds={},rn=us(ds),gn=us(!1),Os=ds;function xo(t,n){var o=t.type.contextTypes;if(!o)return ds;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in o)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function xn(t){return t=t.childContextTypes,t!=null}function ca(){ct(gn),ct(rn)}function tp(t,n,o){if(rn.current!==ds)throw Error(i(168));st(rn,n),st(gn,o)}function np(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,pe(t)||"Unknown",c));return K({},o,a)}function ua(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ds,Os=rn.current,st(rn,t),st(gn,gn.current),!0}function rp(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=np(t,n,Os),a.__reactInternalMemoizedMergedChildContext=t,ct(gn),ct(rn),st(rn,t)):ct(gn),st(gn,o)}var Br=null,da=!1,nc=!1;function sp(t){Br===null?Br=[t]:Br.push(t)}function Hg(t){da=!0,sp(t)}function ps(){if(!nc&&Br!==null){nc=!0;var t=0,n=Be;try{var o=Br;for(Be=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}Br=null,da=!1}catch(c){throw Br!==null&&(Br=Br.slice(t+1)),br(Rn,ps),c}finally{Be=n,nc=!1}}return null}var yo=[],bo=0,pa=null,fa=0,Un=[],Wn=0,Fs=null,Hr=1,Ur="";function Ds(t,n){yo[bo++]=fa,yo[bo++]=pa,pa=t,fa=n}function op(t,n,o){Un[Wn++]=Hr,Un[Wn++]=Ur,Un[Wn++]=Fs,Fs=t;var a=Hr;t=Ur;var c=32-Ht(a)-1;a&=~(1<<c),o+=1;var u=32-Ht(n)+c;if(30<u){var p=c-c%5;u=(a&(1<<p)-1).toString(32),a>>=p,c-=p,Hr=1<<32-Ht(n)+c|o<<c|a,Ur=u+t}else Hr=1<<u|o<<c|a,Ur=t}function rc(t){t.return!==null&&(Ds(t,1),op(t,1,0))}function sc(t){for(;t===pa;)pa=yo[--bo],yo[bo]=null,fa=yo[--bo],yo[bo]=null;for(;t===Fs;)Fs=Un[--Wn],Un[Wn]=null,Ur=Un[--Wn],Un[Wn]=null,Hr=Un[--Wn],Un[Wn]=null}var Tn=null,Pn=null,pt=!1,ar=null;function ip(t,n){var o=Yn(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function ap(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,Tn=t,Pn=cs(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,Tn=t,Pn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=Fs!==null?{id:Hr,overflow:Ur}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=Yn(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,Tn=t,Pn=null,!0):!1;default:return!1}}function oc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ic(t){if(pt){var n=Pn;if(n){var o=n;if(!ap(t,n)){if(oc(t))throw Error(i(418));n=cs(o.nextSibling);var a=Tn;n&&ap(t,n)?ip(a,o):(t.flags=t.flags&-4097|2,pt=!1,Tn=t)}}else{if(oc(t))throw Error(i(418));t.flags=t.flags&-4097|2,pt=!1,Tn=t}}}function lp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Tn=t}function ha(t){if(t!==Tn)return!1;if(!pt)return lp(t),pt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!Xl(t.type,t.memoizedProps)),n&&(n=Pn)){if(oc(t))throw cp(),Error(i(418));for(;n;)ip(t,n),n=cs(n.nextSibling)}if(lp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){Pn=cs(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}Pn=null}}else Pn=Tn?cs(t.stateNode.nextSibling):null;return!0}function cp(){for(var t=Pn;t;)t=cs(t.nextSibling)}function vo(){Pn=Tn=null,pt=!1}function ac(t){ar===null?ar=[t]:ar.push(t)}var Ug=oe.ReactCurrentBatchConfig;function li(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(p){var y=c.refs;p===null?delete y[u]:y[u]=p},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function ma(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function up(t){var n=t._init;return n(t._payload)}function dp(t){function n(C,k){if(t){var A=C.deletions;A===null?(C.deletions=[k],C.flags|=16):A.push(k)}}function o(C,k){if(!t)return null;for(;k!==null;)n(C,k),k=k.sibling;return null}function a(C,k){for(C=new Map;k!==null;)k.key!==null?C.set(k.key,k):C.set(k.index,k),k=k.sibling;return C}function c(C,k){return C=vs(C,k),C.index=0,C.sibling=null,C}function u(C,k,A){return C.index=A,t?(A=C.alternate,A!==null?(A=A.index,A<k?(C.flags|=2,k):A):(C.flags|=2,k)):(C.flags|=1048576,k)}function p(C){return t&&C.alternate===null&&(C.flags|=2),C}function y(C,k,A,re){return k===null||k.tag!==6?(k=Jc(A,C.mode,re),k.return=C,k):(k=c(k,A),k.return=C,k)}function w(C,k,A,re){var Ce=A.type;return Ce===Y?J(C,k,A.props.children,re,A.key):k!==null&&(k.elementType===Ce||typeof Ce=="object"&&Ce!==null&&Ce.$$typeof===De&&up(Ce)===k.type)?(re=c(k,A.props),re.ref=li(C,k,A),re.return=C,re):(re=Fa(A.type,A.key,A.props,null,C.mode,re),re.ref=li(C,k,A),re.return=C,re)}function M(C,k,A,re){return k===null||k.tag!==4||k.stateNode.containerInfo!==A.containerInfo||k.stateNode.implementation!==A.implementation?(k=Zc(A,C.mode,re),k.return=C,k):(k=c(k,A.children||[]),k.return=C,k)}function J(C,k,A,re,Ce){return k===null||k.tag!==7?(k=Ys(A,C.mode,re,Ce),k.return=C,k):(k=c(k,A),k.return=C,k)}function ee(C,k,A){if(typeof k=="string"&&k!==""||typeof k=="number")return k=Jc(""+k,C.mode,A),k.return=C,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case q:return A=Fa(k.type,k.key,k.props,null,C.mode,A),A.ref=li(C,null,k),A.return=C,A;case ce:return k=Zc(k,C.mode,A),k.return=C,k;case De:var re=k._init;return ee(C,re(k._payload),A)}if(Rt(k)||D(k))return k=Ys(k,C.mode,A,null),k.return=C,k;ma(C,k)}return null}function X(C,k,A,re){var Ce=k!==null?k.key:null;if(typeof A=="string"&&A!==""||typeof A=="number")return Ce!==null?null:y(C,k,""+A,re);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case q:return A.key===Ce?w(C,k,A,re):null;case ce:return A.key===Ce?M(C,k,A,re):null;case De:return Ce=A._init,X(C,k,Ce(A._payload),re)}if(Rt(A)||D(A))return Ce!==null?null:J(C,k,A,re,null);ma(C,A)}return null}function xe(C,k,A,re,Ce){if(typeof re=="string"&&re!==""||typeof re=="number")return C=C.get(A)||null,y(k,C,""+re,Ce);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case q:return C=C.get(re.key===null?A:re.key)||null,w(k,C,re,Ce);case ce:return C=C.get(re.key===null?A:re.key)||null,M(k,C,re,Ce);case De:var ze=re._init;return xe(C,k,A,ze(re._payload),Ce)}if(Rt(re)||D(re))return C=C.get(A)||null,J(k,C,re,Ce,null);ma(k,re)}return null}function je(C,k,A,re){for(var Ce=null,ze=null,Le=k,He=k=0,Gt=null;Le!==null&&He<A.length;He++){Le.index>He?(Gt=Le,Le=null):Gt=Le.sibling;var Xe=X(C,Le,A[He],re);if(Xe===null){Le===null&&(Le=Gt);break}t&&Le&&Xe.alternate===null&&n(C,Le),k=u(Xe,k,He),ze===null?Ce=Xe:ze.sibling=Xe,ze=Xe,Le=Gt}if(He===A.length)return o(C,Le),pt&&Ds(C,He),Ce;if(Le===null){for(;He<A.length;He++)Le=ee(C,A[He],re),Le!==null&&(k=u(Le,k,He),ze===null?Ce=Le:ze.sibling=Le,ze=Le);return pt&&Ds(C,He),Ce}for(Le=a(C,Le);He<A.length;He++)Gt=xe(Le,C,He,A[He],re),Gt!==null&&(t&&Gt.alternate!==null&&Le.delete(Gt.key===null?He:Gt.key),k=u(Gt,k,He),ze===null?Ce=Gt:ze.sibling=Gt,ze=Gt);return t&&Le.forEach(function(ws){return n(C,ws)}),pt&&Ds(C,He),Ce}function ke(C,k,A,re){var Ce=D(A);if(typeof Ce!="function")throw Error(i(150));if(A=Ce.call(A),A==null)throw Error(i(151));for(var ze=Ce=null,Le=k,He=k=0,Gt=null,Xe=A.next();Le!==null&&!Xe.done;He++,Xe=A.next()){Le.index>He?(Gt=Le,Le=null):Gt=Le.sibling;var ws=X(C,Le,Xe.value,re);if(ws===null){Le===null&&(Le=Gt);break}t&&Le&&ws.alternate===null&&n(C,Le),k=u(ws,k,He),ze===null?Ce=ws:ze.sibling=ws,ze=ws,Le=Gt}if(Xe.done)return o(C,Le),pt&&Ds(C,He),Ce;if(Le===null){for(;!Xe.done;He++,Xe=A.next())Xe=ee(C,Xe.value,re),Xe!==null&&(k=u(Xe,k,He),ze===null?Ce=Xe:ze.sibling=Xe,ze=Xe);return pt&&Ds(C,He),Ce}for(Le=a(C,Le);!Xe.done;He++,Xe=A.next())Xe=xe(Le,C,He,Xe.value,re),Xe!==null&&(t&&Xe.alternate!==null&&Le.delete(Xe.key===null?He:Xe.key),k=u(Xe,k,He),ze===null?Ce=Xe:ze.sibling=Xe,ze=Xe);return t&&Le.forEach(function(Sx){return n(C,Sx)}),pt&&Ds(C,He),Ce}function Nt(C,k,A,re){if(typeof A=="object"&&A!==null&&A.type===Y&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case q:e:{for(var Ce=A.key,ze=k;ze!==null;){if(ze.key===Ce){if(Ce=A.type,Ce===Y){if(ze.tag===7){o(C,ze.sibling),k=c(ze,A.props.children),k.return=C,C=k;break e}}else if(ze.elementType===Ce||typeof Ce=="object"&&Ce!==null&&Ce.$$typeof===De&&up(Ce)===ze.type){o(C,ze.sibling),k=c(ze,A.props),k.ref=li(C,ze,A),k.return=C,C=k;break e}o(C,ze);break}else n(C,ze);ze=ze.sibling}A.type===Y?(k=Ys(A.props.children,C.mode,re,A.key),k.return=C,C=k):(re=Fa(A.type,A.key,A.props,null,C.mode,re),re.ref=li(C,k,A),re.return=C,C=re)}return p(C);case ce:e:{for(ze=A.key;k!==null;){if(k.key===ze)if(k.tag===4&&k.stateNode.containerInfo===A.containerInfo&&k.stateNode.implementation===A.implementation){o(C,k.sibling),k=c(k,A.children||[]),k.return=C,C=k;break e}else{o(C,k);break}else n(C,k);k=k.sibling}k=Zc(A,C.mode,re),k.return=C,C=k}return p(C);case De:return ze=A._init,Nt(C,k,ze(A._payload),re)}if(Rt(A))return je(C,k,A,re);if(D(A))return ke(C,k,A,re);ma(C,A)}return typeof A=="string"&&A!==""||typeof A=="number"?(A=""+A,k!==null&&k.tag===6?(o(C,k.sibling),k=c(k,A),k.return=C,C=k):(o(C,k),k=Jc(A,C.mode,re),k.return=C,C=k),p(C)):o(C,k)}return Nt}var wo=dp(!0),pp=dp(!1),ga=us(null),xa=null,So=null,lc=null;function cc(){lc=So=xa=null}function uc(t){var n=ga.current;ct(ga),t._currentValue=n}function dc(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function jo(t,n){xa=t,lc=So=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(yn=!0),t.firstContext=null)}function Vn(t){var n=t._currentValue;if(lc!==t)if(t={context:t,memoizedValue:n,next:null},So===null){if(xa===null)throw Error(i(308));So=t,xa.dependencies={lanes:0,firstContext:t}}else So=So.next=t;return n}var Bs=null;function pc(t){Bs===null?Bs=[t]:Bs.push(t)}function fp(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,pc(n)):(o.next=c.next,c.next=o),n.interleaved=o,Wr(t,a)}function Wr(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var fs=!1;function fc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function hp(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Vr(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function hs(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(Qe&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,Wr(t,o)}return c=a.interleaved,c===null?(n.next=n,pc(a)):(n.next=c.next,c.next=n),a.interleaved=n,Wr(t,o)}function ya(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Lt(t,o)}}function mp(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,u=null;if(o=o.firstBaseUpdate,o!==null){do{var p={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};u===null?c=u=p:u=u.next=p,o=o.next}while(o!==null);u===null?c=u=n:u=u.next=n}else c=u=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function ba(t,n,o,a){var c=t.updateQueue;fs=!1;var u=c.firstBaseUpdate,p=c.lastBaseUpdate,y=c.shared.pending;if(y!==null){c.shared.pending=null;var w=y,M=w.next;w.next=null,p===null?u=M:p.next=M,p=w;var J=t.alternate;J!==null&&(J=J.updateQueue,y=J.lastBaseUpdate,y!==p&&(y===null?J.firstBaseUpdate=M:y.next=M,J.lastBaseUpdate=w))}if(u!==null){var ee=c.baseState;p=0,J=M=w=null,y=u;do{var X=y.lane,xe=y.eventTime;if((a&X)===X){J!==null&&(J=J.next={eventTime:xe,lane:0,tag:y.tag,payload:y.payload,callback:y.callback,next:null});e:{var je=t,ke=y;switch(X=n,xe=o,ke.tag){case 1:if(je=ke.payload,typeof je=="function"){ee=je.call(xe,ee,X);break e}ee=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=ke.payload,X=typeof je=="function"?je.call(xe,ee,X):je,X==null)break e;ee=K({},ee,X);break e;case 2:fs=!0}}y.callback!==null&&y.lane!==0&&(t.flags|=64,X=c.effects,X===null?c.effects=[y]:X.push(y))}else xe={eventTime:xe,lane:X,tag:y.tag,payload:y.payload,callback:y.callback,next:null},J===null?(M=J=xe,w=ee):J=J.next=xe,p|=X;if(y=y.next,y===null){if(y=c.shared.pending,y===null)break;X=y,y=X.next,X.next=null,c.lastBaseUpdate=X,c.shared.pending=null}}while(!0);if(J===null&&(w=ee),c.baseState=w,c.firstBaseUpdate=M,c.lastBaseUpdate=J,n=c.shared.interleaved,n!==null){c=n;do p|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);Ws|=p,t.lanes=p,t.memoizedState=ee}}function gp(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var ci={},_r=us(ci),ui=us(ci),di=us(ci);function Hs(t){if(t===ci)throw Error(i(174));return t}function hc(t,n){switch(st(di,n),st(ui,t),st(_r,ci),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Ye(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=Ye(n,t)}ct(_r),st(_r,n)}function ko(){ct(_r),ct(ui),ct(di)}function xp(t){Hs(di.current);var n=Hs(_r.current),o=Ye(n,t.type);n!==o&&(st(ui,t),st(_r,o))}function mc(t){ui.current===t&&(ct(_r),ct(ui))}var xt=us(0);function va(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var gc=[];function xc(){for(var t=0;t<gc.length;t++)gc[t]._workInProgressVersionPrimary=null;gc.length=0}var wa=oe.ReactCurrentDispatcher,yc=oe.ReactCurrentBatchConfig,Us=0,yt=null,Ft=null,Wt=null,Sa=!1,pi=!1,fi=0,Wg=0;function sn(){throw Error(i(321))}function bc(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!ir(t[o],n[o]))return!1;return!0}function vc(t,n,o,a,c,u){if(Us=u,yt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,wa.current=t===null||t.memoizedState===null?Yg:Kg,t=o(a,c),pi){u=0;do{if(pi=!1,fi=0,25<=u)throw Error(i(301));u+=1,Wt=Ft=null,n.updateQueue=null,wa.current=Qg,t=o(a,c)}while(pi)}if(wa.current=Na,n=Ft!==null&&Ft.next!==null,Us=0,Wt=Ft=yt=null,Sa=!1,n)throw Error(i(300));return t}function wc(){var t=fi!==0;return fi=0,t}function Cr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wt===null?yt.memoizedState=Wt=t:Wt=Wt.next=t,Wt}function Gn(){if(Ft===null){var t=yt.alternate;t=t!==null?t.memoizedState:null}else t=Ft.next;var n=Wt===null?yt.memoizedState:Wt.next;if(n!==null)Wt=n,Ft=t;else{if(t===null)throw Error(i(310));Ft=t,t={memoizedState:Ft.memoizedState,baseState:Ft.baseState,baseQueue:Ft.baseQueue,queue:Ft.queue,next:null},Wt===null?yt.memoizedState=Wt=t:Wt=Wt.next=t}return Wt}function hi(t,n){return typeof n=="function"?n(t):n}function Sc(t){var n=Gn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=Ft,c=a.baseQueue,u=o.pending;if(u!==null){if(c!==null){var p=c.next;c.next=u.next,u.next=p}a.baseQueue=c=u,o.pending=null}if(c!==null){u=c.next,a=a.baseState;var y=p=null,w=null,M=u;do{var J=M.lane;if((Us&J)===J)w!==null&&(w=w.next={lane:0,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null}),a=M.hasEagerState?M.eagerState:t(a,M.action);else{var ee={lane:J,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null};w===null?(y=w=ee,p=a):w=w.next=ee,yt.lanes|=J,Ws|=J}M=M.next}while(M!==null&&M!==u);w===null?p=a:w.next=y,ir(a,n.memoizedState)||(yn=!0),n.memoizedState=a,n.baseState=p,n.baseQueue=w,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do u=c.lane,yt.lanes|=u,Ws|=u,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function jc(t){var n=Gn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,u=n.memoizedState;if(c!==null){o.pending=null;var p=c=c.next;do u=t(u,p.action),p=p.next;while(p!==c);ir(u,n.memoizedState)||(yn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),o.lastRenderedState=u}return[u,a]}function yp(){}function bp(t,n){var o=yt,a=Gn(),c=n(),u=!ir(a.memoizedState,c);if(u&&(a.memoizedState=c,yn=!0),a=a.queue,kc(Sp.bind(null,o,a,t),[t]),a.getSnapshot!==n||u||Wt!==null&&Wt.memoizedState.tag&1){if(o.flags|=2048,mi(9,wp.bind(null,o,a,c,n),void 0,null),Vt===null)throw Error(i(349));(Us&30)!==0||vp(o,n,c)}return c}function vp(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=yt.updateQueue,n===null?(n={lastEffect:null,stores:null},yt.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function wp(t,n,o,a){n.value=o,n.getSnapshot=a,jp(n)&&kp(t)}function Sp(t,n,o){return o(function(){jp(n)&&kp(t)})}function jp(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!ir(t,o)}catch{return!0}}function kp(t){var n=Wr(t,1);n!==null&&dr(n,t,1,-1)}function Np(t){var n=Cr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:hi,lastRenderedState:t},n.queue=t,t=t.dispatch=qg.bind(null,yt,t),[n.memoizedState,t]}function mi(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=yt.updateQueue,n===null?(n={lastEffect:null,stores:null},yt.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function Ep(){return Gn().memoizedState}function ja(t,n,o,a){var c=Cr();yt.flags|=t,c.memoizedState=mi(1|n,o,void 0,a===void 0?null:a)}function ka(t,n,o,a){var c=Gn();a=a===void 0?null:a;var u=void 0;if(Ft!==null){var p=Ft.memoizedState;if(u=p.destroy,a!==null&&bc(a,p.deps)){c.memoizedState=mi(n,o,u,a);return}}yt.flags|=t,c.memoizedState=mi(1|n,o,u,a)}function _p(t,n){return ja(8390656,8,t,n)}function kc(t,n){return ka(2048,8,t,n)}function Cp(t,n){return ka(4,2,t,n)}function $p(t,n){return ka(4,4,t,n)}function Ip(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Rp(t,n,o){return o=o!=null?o.concat([t]):null,ka(4,4,Ip.bind(null,n,t),o)}function Nc(){}function Ap(t,n){var o=Gn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&bc(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function Tp(t,n){var o=Gn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&bc(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function Pp(t,n,o){return(Us&21)===0?(t.baseState&&(t.baseState=!1,yn=!0),t.memoizedState=o):(ir(o,n)||(o=Xt(),yt.lanes|=o,Ws|=o,t.baseState=!0),n)}function Vg(t,n){var o=Be;Be=o!==0&&4>o?o:4,t(!0);var a=yc.transition;yc.transition={};try{t(!1),n()}finally{Be=o,yc.transition=a}}function Mp(){return Gn().memoizedState}function Gg(t,n,o){var a=ys(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},zp(t))Lp(n,o);else if(o=fp(t,n,o,a),o!==null){var c=pn();dr(o,t,a,c),Op(o,n,a)}}function qg(t,n,o){var a=ys(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(zp(t))Lp(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var p=n.lastRenderedState,y=u(p,o);if(c.hasEagerState=!0,c.eagerState=y,ir(y,p)){var w=n.interleaved;w===null?(c.next=c,pc(n)):(c.next=w.next,w.next=c),n.interleaved=c;return}}catch{}finally{}o=fp(t,n,c,a),o!==null&&(c=pn(),dr(o,t,a,c),Op(o,n,a))}}function zp(t){var n=t.alternate;return t===yt||n!==null&&n===yt}function Lp(t,n){pi=Sa=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function Op(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Lt(t,o)}}var Na={readContext:Vn,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useInsertionEffect:sn,useLayoutEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useMutableSource:sn,useSyncExternalStore:sn,useId:sn,unstable_isNewReconciler:!1},Yg={readContext:Vn,useCallback:function(t,n){return Cr().memoizedState=[t,n===void 0?null:n],t},useContext:Vn,useEffect:_p,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,ja(4194308,4,Ip.bind(null,n,t),o)},useLayoutEffect:function(t,n){return ja(4194308,4,t,n)},useInsertionEffect:function(t,n){return ja(4,2,t,n)},useMemo:function(t,n){var o=Cr();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=Cr();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=Gg.bind(null,yt,t),[a.memoizedState,t]},useRef:function(t){var n=Cr();return t={current:t},n.memoizedState=t},useState:Np,useDebugValue:Nc,useDeferredValue:function(t){return Cr().memoizedState=t},useTransition:function(){var t=Np(!1),n=t[0];return t=Vg.bind(null,t[1]),Cr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=yt,c=Cr();if(pt){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),Vt===null)throw Error(i(349));(Us&30)!==0||vp(a,n,o)}c.memoizedState=o;var u={value:o,getSnapshot:n};return c.queue=u,_p(Sp.bind(null,a,u,t),[t]),a.flags|=2048,mi(9,wp.bind(null,a,u,o,n),void 0,null),o},useId:function(){var t=Cr(),n=Vt.identifierPrefix;if(pt){var o=Ur,a=Hr;o=(a&~(1<<32-Ht(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=fi++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=Wg++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},Kg={readContext:Vn,useCallback:Ap,useContext:Vn,useEffect:kc,useImperativeHandle:Rp,useInsertionEffect:Cp,useLayoutEffect:$p,useMemo:Tp,useReducer:Sc,useRef:Ep,useState:function(){return Sc(hi)},useDebugValue:Nc,useDeferredValue:function(t){var n=Gn();return Pp(n,Ft.memoizedState,t)},useTransition:function(){var t=Sc(hi)[0],n=Gn().memoizedState;return[t,n]},useMutableSource:yp,useSyncExternalStore:bp,useId:Mp,unstable_isNewReconciler:!1},Qg={readContext:Vn,useCallback:Ap,useContext:Vn,useEffect:kc,useImperativeHandle:Rp,useInsertionEffect:Cp,useLayoutEffect:$p,useMemo:Tp,useReducer:jc,useRef:Ep,useState:function(){return jc(hi)},useDebugValue:Nc,useDeferredValue:function(t){var n=Gn();return Ft===null?n.memoizedState=t:Pp(n,Ft.memoizedState,t)},useTransition:function(){var t=jc(hi)[0],n=Gn().memoizedState;return[t,n]},useMutableSource:yp,useSyncExternalStore:bp,useId:Mp,unstable_isNewReconciler:!1};function lr(t,n){if(t&&t.defaultProps){n=K({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function Ec(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:K({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Ea={isMounted:function(t){return(t=t._reactInternals)?Qt(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=pn(),c=ys(t),u=Vr(a,c);u.payload=n,o!=null&&(u.callback=o),n=hs(t,u,c),n!==null&&(dr(n,t,c,a),ya(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=pn(),c=ys(t),u=Vr(a,c);u.tag=1,u.payload=n,o!=null&&(u.callback=o),n=hs(t,u,c),n!==null&&(dr(n,t,c,a),ya(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=pn(),a=ys(t),c=Vr(o,a);c.tag=2,n!=null&&(c.callback=n),n=hs(t,c,a),n!==null&&(dr(n,t,a,o),ya(n,t,a))}};function Fp(t,n,o,a,c,u,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,p):n.prototype&&n.prototype.isPureReactComponent?!ti(o,a)||!ti(c,u):!0}function Dp(t,n,o){var a=!1,c=ds,u=n.contextType;return typeof u=="object"&&u!==null?u=Vn(u):(c=xn(n)?Os:rn.current,a=n.contextTypes,u=(a=a!=null)?xo(t,c):ds),n=new n(o,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ea,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function Bp(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&Ea.enqueueReplaceState(n,n.state,null)}function _c(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},fc(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Vn(u):(u=xn(n)?Os:rn.current,c.context=xo(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Ec(t,n,u,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Ea.enqueueReplaceState(c,c.state,null),ba(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function No(t,n){try{var o="",a=n;do o+=Ae(a),a=a.return;while(a);var c=o}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function Cc(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function $c(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var Xg=typeof WeakMap=="function"?WeakMap:Map;function Hp(t,n,o){o=Vr(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){Ta||(Ta=!0,Wc=a),$c(t,n)},o}function Up(t,n,o){o=Vr(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){$c(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(o.callback=function(){$c(t,n),typeof a!="function"&&(gs===null?gs=new Set([this]):gs.add(this));var p=n.stack;this.componentDidCatch(n.value,{componentStack:p!==null?p:""})}),o}function Wp(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new Xg;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=dx.bind(null,t,n,o),n.then(t,t))}function Vp(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function Gp(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=Vr(-1,1),n.tag=2,hs(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var Jg=oe.ReactCurrentOwner,yn=!1;function dn(t,n,o,a){n.child=t===null?pp(n,null,o,a):wo(n,t.child,o,a)}function qp(t,n,o,a,c){o=o.render;var u=n.ref;return jo(n,c),a=vc(t,n,o,a,u,c),o=wc(),t!==null&&!yn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Gr(t,n,c)):(pt&&o&&rc(n),n.flags|=1,dn(t,n,a,c),n.child)}function Yp(t,n,o,a,c){if(t===null){var u=o.type;return typeof u=="function"&&!Xc(u)&&u.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=u,Kp(t,n,u,a,c)):(t=Fa(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var p=u.memoizedProps;if(o=o.compare,o=o!==null?o:ti,o(p,a)&&t.ref===n.ref)return Gr(t,n,c)}return n.flags|=1,t=vs(u,a),t.ref=n.ref,t.return=n,n.child=t}function Kp(t,n,o,a,c){if(t!==null){var u=t.memoizedProps;if(ti(u,a)&&t.ref===n.ref)if(yn=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(yn=!0);else return n.lanes=t.lanes,Gr(t,n,c)}return Ic(t,n,o,a,c)}function Qp(t,n,o){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},st(_o,Mn),Mn|=o;else{if((o&1073741824)===0)return t=u!==null?u.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,st(_o,Mn),Mn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:o,st(_o,Mn),Mn|=a}else u!==null?(a=u.baseLanes|o,n.memoizedState=null):a=o,st(_o,Mn),Mn|=a;return dn(t,n,c,o),n.child}function Xp(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function Ic(t,n,o,a,c){var u=xn(o)?Os:rn.current;return u=xo(n,u),jo(n,c),o=vc(t,n,o,a,u,c),a=wc(),t!==null&&!yn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Gr(t,n,c)):(pt&&a&&rc(n),n.flags|=1,dn(t,n,o,c),n.child)}function Jp(t,n,o,a,c){if(xn(o)){var u=!0;ua(n)}else u=!1;if(jo(n,c),n.stateNode===null)Ca(t,n),Dp(n,o,a),_c(n,o,a,c),a=!0;else if(t===null){var p=n.stateNode,y=n.memoizedProps;p.props=y;var w=p.context,M=o.contextType;typeof M=="object"&&M!==null?M=Vn(M):(M=xn(o)?Os:rn.current,M=xo(n,M));var J=o.getDerivedStateFromProps,ee=typeof J=="function"||typeof p.getSnapshotBeforeUpdate=="function";ee||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(y!==a||w!==M)&&Bp(n,p,a,M),fs=!1;var X=n.memoizedState;p.state=X,ba(n,a,p,c),w=n.memoizedState,y!==a||X!==w||gn.current||fs?(typeof J=="function"&&(Ec(n,o,J,a),w=n.memoizedState),(y=fs||Fp(n,o,y,a,X,w,M))?(ee||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(n.flags|=4194308)):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=w),p.props=a,p.state=w,p.context=M,a=y):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{p=n.stateNode,hp(t,n),y=n.memoizedProps,M=n.type===n.elementType?y:lr(n.type,y),p.props=M,ee=n.pendingProps,X=p.context,w=o.contextType,typeof w=="object"&&w!==null?w=Vn(w):(w=xn(o)?Os:rn.current,w=xo(n,w));var xe=o.getDerivedStateFromProps;(J=typeof xe=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(y!==ee||X!==w)&&Bp(n,p,a,w),fs=!1,X=n.memoizedState,p.state=X,ba(n,a,p,c);var je=n.memoizedState;y!==ee||X!==je||gn.current||fs?(typeof xe=="function"&&(Ec(n,o,xe,a),je=n.memoizedState),(M=fs||Fp(n,o,M,a,X,je,w)||!1)?(J||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(a,je,w),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(a,je,w)),typeof p.componentDidUpdate=="function"&&(n.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof p.componentDidUpdate!="function"||y===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=je),p.props=a,p.state=je,p.context=w,a=M):(typeof p.componentDidUpdate!="function"||y===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),a=!1)}return Rc(t,n,o,a,u,c)}function Rc(t,n,o,a,c,u){Xp(t,n);var p=(n.flags&128)!==0;if(!a&&!p)return c&&rp(n,o,!1),Gr(t,n,u);a=n.stateNode,Jg.current=n;var y=p&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&p?(n.child=wo(n,t.child,null,u),n.child=wo(n,null,y,u)):dn(t,n,y,u),n.memoizedState=a.state,c&&rp(n,o,!0),n.child}function Zp(t){var n=t.stateNode;n.pendingContext?tp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&tp(t,n.context,!1),hc(t,n.containerInfo)}function ef(t,n,o,a,c){return vo(),ac(c),n.flags|=256,dn(t,n,o,a),n.child}var Ac={dehydrated:null,treeContext:null,retryLane:0};function Tc(t){return{baseLanes:t,cachePool:null,transitions:null}}function tf(t,n,o){var a=n.pendingProps,c=xt.current,u=!1,p=(n.flags&128)!==0,y;if((y=p)||(y=t!==null&&t.memoizedState===null?!1:(c&2)!==0),y?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),st(xt,c&1),t===null)return ic(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(p=a.children,t=a.fallback,u?(a=n.mode,u=n.child,p={mode:"hidden",children:p},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=p):u=Da(p,a,0,null),t=Ys(t,a,o,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=Tc(o),n.memoizedState=Ac,t):Pc(n,p));if(c=t.memoizedState,c!==null&&(y=c.dehydrated,y!==null))return Zg(t,n,p,a,y,c,o);if(u){u=a.fallback,p=n.mode,c=t.child,y=c.sibling;var w={mode:"hidden",children:a.children};return(p&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=w,n.deletions=null):(a=vs(c,w),a.subtreeFlags=c.subtreeFlags&14680064),y!==null?u=vs(y,u):(u=Ys(u,p,o,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,p=t.child.memoizedState,p=p===null?Tc(o):{baseLanes:p.baseLanes|o,cachePool:null,transitions:p.transitions},u.memoizedState=p,u.childLanes=t.childLanes&~o,n.memoizedState=Ac,a}return u=t.child,t=u.sibling,a=vs(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function Pc(t,n){return n=Da({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function _a(t,n,o,a){return a!==null&&ac(a),wo(n,t.child,null,o),t=Pc(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Zg(t,n,o,a,c,u,p){if(o)return n.flags&256?(n.flags&=-257,a=Cc(Error(i(422))),_a(t,n,p,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=Da({mode:"visible",children:a.children},c,0,null),u=Ys(u,c,p,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&wo(n,t.child,null,p),n.child.memoizedState=Tc(p),n.memoizedState=Ac,u);if((n.mode&1)===0)return _a(t,n,p,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var y=a.dgst;return a=y,u=Error(i(419)),a=Cc(u,a,void 0),_a(t,n,p,a)}if(y=(p&t.childLanes)!==0,yn||y){if(a=Vt,a!==null){switch(p&-p){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|p))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,Wr(t,c),dr(a,t,c,-1))}return Qc(),a=Cc(Error(i(421))),_a(t,n,p,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=px.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Pn=cs(c.nextSibling),Tn=n,pt=!0,ar=null,t!==null&&(Un[Wn++]=Hr,Un[Wn++]=Ur,Un[Wn++]=Fs,Hr=t.id,Ur=t.overflow,Fs=n),n=Pc(n,a.children),n.flags|=4096,n)}function nf(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),dc(t.return,n,o)}function Mc(t,n,o,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=o,u.tailMode=c)}function rf(t,n,o){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(dn(t,n,a.children,o),a=xt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&nf(t,o,n);else if(t.tag===19)nf(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(st(xt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&va(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),Mc(n,!1,c,o,u);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&va(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}Mc(n,!0,o,null,u);break;case"together":Mc(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Ca(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function Gr(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),Ws|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=vs(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=vs(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function ex(t,n,o){switch(n.tag){case 3:Zp(n),vo();break;case 5:xp(n);break;case 1:xn(n.type)&&ua(n);break;case 4:hc(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;st(ga,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(st(xt,xt.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?tf(t,n,o):(st(xt,xt.current&1),t=Gr(t,n,o),t!==null?t.sibling:null);st(xt,xt.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return rf(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),st(xt,xt.current),a)break;return null;case 22:case 23:return n.lanes=0,Qp(t,n,o)}return Gr(t,n,o)}var sf,zc,of,af;sf=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},zc=function(){},of=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,Hs(_r.current);var u=null;switch(o){case"input":c=vt(t,c),a=vt(t,a),u=[];break;case"select":c=K({},c,{value:void 0}),a=K({},a,{value:void 0}),u=[];break;case"textarea":c=Kt(t,c),a=Kt(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=aa)}er(o,a);var p;o=null;for(M in c)if(!a.hasOwnProperty(M)&&c.hasOwnProperty(M)&&c[M]!=null)if(M==="style"){var y=c[M];for(p in y)y.hasOwnProperty(p)&&(o||(o={}),o[p]="")}else M!=="dangerouslySetInnerHTML"&&M!=="children"&&M!=="suppressContentEditableWarning"&&M!=="suppressHydrationWarning"&&M!=="autoFocus"&&(d.hasOwnProperty(M)?u||(u=[]):(u=u||[]).push(M,null));for(M in a){var w=a[M];if(y=c!=null?c[M]:void 0,a.hasOwnProperty(M)&&w!==y&&(w!=null||y!=null))if(M==="style")if(y){for(p in y)!y.hasOwnProperty(p)||w&&w.hasOwnProperty(p)||(o||(o={}),o[p]="");for(p in w)w.hasOwnProperty(p)&&y[p]!==w[p]&&(o||(o={}),o[p]=w[p])}else o||(u||(u=[]),u.push(M,o)),o=w;else M==="dangerouslySetInnerHTML"?(w=w?w.__html:void 0,y=y?y.__html:void 0,w!=null&&y!==w&&(u=u||[]).push(M,w)):M==="children"?typeof w!="string"&&typeof w!="number"||(u=u||[]).push(M,""+w):M!=="suppressContentEditableWarning"&&M!=="suppressHydrationWarning"&&(d.hasOwnProperty(M)?(w!=null&&M==="onScroll"&&lt("scroll",t),u||y===w||(u=[])):(u=u||[]).push(M,w))}o&&(u=u||[]).push("style",o);var M=u;(n.updateQueue=M)&&(n.flags|=4)}},af=function(t,n,o,a){o!==a&&(n.flags|=4)};function gi(t,n){if(!pt)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function on(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function tx(t,n,o){var a=n.pendingProps;switch(sc(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return on(n),null;case 1:return xn(n.type)&&ca(),on(n),null;case 3:return a=n.stateNode,ko(),ct(gn),ct(rn),xc(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ha(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ar!==null&&(qc(ar),ar=null))),zc(t,n),on(n),null;case 5:mc(n);var c=Hs(di.current);if(o=n.type,t!==null&&n.stateNode!=null)of(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return on(n),null}if(t=Hs(_r.current),ha(n)){a=n.stateNode,o=n.type;var u=n.memoizedProps;switch(a[Er]=n,a[ii]=u,t=(n.mode&1)!==0,o){case"dialog":lt("cancel",a),lt("close",a);break;case"iframe":case"object":case"embed":lt("load",a);break;case"video":case"audio":for(c=0;c<ri.length;c++)lt(ri[c],a);break;case"source":lt("error",a);break;case"img":case"image":case"link":lt("error",a),lt("load",a);break;case"details":lt("toggle",a);break;case"input":ot(a,u),lt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},lt("invalid",a);break;case"textarea":jt(a,u),lt("invalid",a)}er(o,u),c=null;for(var p in u)if(u.hasOwnProperty(p)){var y=u[p];p==="children"?typeof y=="string"?a.textContent!==y&&(u.suppressHydrationWarning!==!0&&ia(a.textContent,y,t),c=["children",y]):typeof y=="number"&&a.textContent!==""+y&&(u.suppressHydrationWarning!==!0&&ia(a.textContent,y,t),c=["children",""+y]):d.hasOwnProperty(p)&&y!=null&&p==="onScroll"&&lt("scroll",a)}switch(o){case"input":Te(a),Sn(a,u,!0);break;case"textarea":Te(a),Jn(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=aa)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{p=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=jn(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=p.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=p.createElement(o,{is:a.is}):(t=p.createElement(o),o==="select"&&(p=t,a.multiple?p.multiple=!0:a.size&&(p.size=a.size))):t=p.createElementNS(t,o),t[Er]=n,t[ii]=a,sf(t,n,!1,!1),n.stateNode=t;e:{switch(p=Ln(o,a),o){case"dialog":lt("cancel",t),lt("close",t),c=a;break;case"iframe":case"object":case"embed":lt("load",t),c=a;break;case"video":case"audio":for(c=0;c<ri.length;c++)lt(ri[c],t);c=a;break;case"source":lt("error",t),c=a;break;case"img":case"image":case"link":lt("error",t),lt("load",t),c=a;break;case"details":lt("toggle",t),c=a;break;case"input":ot(t,a),c=vt(t,a),lt("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=K({},a,{value:void 0}),lt("invalid",t);break;case"textarea":jt(t,a),c=Kt(t,a),lt("invalid",t);break;default:c=a}er(o,c),y=c;for(u in y)if(y.hasOwnProperty(u)){var w=y[u];u==="style"?Nn(t,w):u==="dangerouslySetInnerHTML"?(w=w?w.__html:void 0,w!=null&&_t(t,w)):u==="children"?typeof w=="string"?(o!=="textarea"||w!=="")&&mt(t,w):typeof w=="number"&&mt(t,""+w):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?w!=null&&u==="onScroll"&&lt("scroll",t):w!=null&&I(t,u,w,p))}switch(o){case"input":Te(t),Sn(t,a,!1);break;case"textarea":Te(t),Jn(t);break;case"option":a.value!=null&&t.setAttribute("value",""+ge(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?Et(t,!!a.multiple,u,!1):a.defaultValue!=null&&Et(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=aa)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return on(n),null;case 6:if(t&&n.stateNode!=null)af(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=Hs(di.current),Hs(_r.current),ha(n)){if(a=n.stateNode,o=n.memoizedProps,a[Er]=n,(u=a.nodeValue!==o)&&(t=Tn,t!==null))switch(t.tag){case 3:ia(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ia(a.nodeValue,o,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[Er]=n,n.stateNode=a}return on(n),null;case 13:if(ct(xt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(pt&&Pn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)cp(),vo(),n.flags|=98560,u=!1;else if(u=ha(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[Er]=n}else vo(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;on(n),u=!1}else ar!==null&&(qc(ar),ar=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(xt.current&1)!==0?Dt===0&&(Dt=3):Qc())),n.updateQueue!==null&&(n.flags|=4),on(n),null);case 4:return ko(),zc(t,n),t===null&&si(n.stateNode.containerInfo),on(n),null;case 10:return uc(n.type._context),on(n),null;case 17:return xn(n.type)&&ca(),on(n),null;case 19:if(ct(xt),u=n.memoizedState,u===null)return on(n),null;if(a=(n.flags&128)!==0,p=u.rendering,p===null)if(a)gi(u,!1);else{if(Dt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(p=va(t),p!==null){for(n.flags|=128,gi(u,!1),a=p.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)u=o,t=a,u.flags&=14680066,p=u.alternate,p===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=p.childLanes,u.lanes=p.lanes,u.child=p.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=p.memoizedProps,u.memoizedState=p.memoizedState,u.updateQueue=p.updateQueue,u.type=p.type,t=p.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return st(xt,xt.current&1|2),n.child}t=t.sibling}u.tail!==null&&at()>Co&&(n.flags|=128,a=!0,gi(u,!1),n.lanes=4194304)}else{if(!a)if(t=va(p),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),gi(u,!0),u.tail===null&&u.tailMode==="hidden"&&!p.alternate&&!pt)return on(n),null}else 2*at()-u.renderingStartTime>Co&&o!==1073741824&&(n.flags|=128,a=!0,gi(u,!1),n.lanes=4194304);u.isBackwards?(p.sibling=n.child,n.child=p):(o=u.last,o!==null?o.sibling=p:n.child=p,u.last=p)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=at(),n.sibling=null,o=xt.current,st(xt,a?o&1|2:o&1),n):(on(n),null);case 22:case 23:return Kc(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Mn&1073741824)!==0&&(on(n),n.subtreeFlags&6&&(n.flags|=8192)):on(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function nx(t,n){switch(sc(n),n.tag){case 1:return xn(n.type)&&ca(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ko(),ct(gn),ct(rn),xc(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return mc(n),null;case 13:if(ct(xt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));vo()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ct(xt),null;case 4:return ko(),null;case 10:return uc(n.type._context),null;case 22:case 23:return Kc(),null;case 24:return null;default:return null}}var $a=!1,an=!1,rx=typeof WeakSet=="function"?WeakSet:Set,ve=null;function Eo(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){St(t,n,a)}else o.current=null}function Lc(t,n,o){try{o()}catch(a){St(t,n,a)}}var lf=!1;function sx(t,n){if(Kl=Ps,t=Fd(),Bl(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{o.nodeType,u.nodeType}catch{o=null;break e}var p=0,y=-1,w=-1,M=0,J=0,ee=t,X=null;t:for(;;){for(var xe;ee!==o||c!==0&&ee.nodeType!==3||(y=p+c),ee!==u||a!==0&&ee.nodeType!==3||(w=p+a),ee.nodeType===3&&(p+=ee.nodeValue.length),(xe=ee.firstChild)!==null;)X=ee,ee=xe;for(;;){if(ee===t)break t;if(X===o&&++M===c&&(y=p),X===u&&++J===a&&(w=p),(xe=ee.nextSibling)!==null)break;ee=X,X=ee.parentNode}ee=xe}o=y===-1||w===-1?null:{start:y,end:w}}else o=null}o=o||{start:0,end:0}}else o=null;for(Ql={focusedElem:t,selectionRange:o},Ps=!1,ve=n;ve!==null;)if(n=ve,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,ve=t;else for(;ve!==null;){n=ve;try{var je=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var ke=je.memoizedProps,Nt=je.memoizedState,C=n.stateNode,k=C.getSnapshotBeforeUpdate(n.elementType===n.type?ke:lr(n.type,ke),Nt);C.__reactInternalSnapshotBeforeUpdate=k}break;case 3:var A=n.stateNode.containerInfo;A.nodeType===1?A.textContent="":A.nodeType===9&&A.documentElement&&A.removeChild(A.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(re){St(n,n.return,re)}if(t=n.sibling,t!==null){t.return=n.return,ve=t;break}ve=n.return}return je=lf,lf=!1,je}function xi(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&Lc(n,o,u)}c=c.next}while(c!==a)}}function Ia(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function Oc(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function cf(t){var n=t.alternate;n!==null&&(t.alternate=null,cf(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Er],delete n[ii],delete n[ec],delete n[Dg],delete n[Bg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function uf(t){return t.tag===5||t.tag===3||t.tag===4}function df(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||uf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Fc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=aa));else if(a!==4&&(t=t.child,t!==null))for(Fc(t,n,o),t=t.sibling;t!==null;)Fc(t,n,o),t=t.sibling}function Dc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Dc(t,n,o),t=t.sibling;t!==null;)Dc(t,n,o),t=t.sibling}var Jt=null,cr=!1;function ms(t,n,o){for(o=o.child;o!==null;)pf(t,n,o),o=o.sibling}function pf(t,n,o){if(Se&&typeof Se.onCommitFiberUnmount=="function")try{Se.onCommitFiberUnmount(Mr,o)}catch{}switch(o.tag){case 5:an||Eo(o,n);case 6:var a=Jt,c=cr;Jt=null,ms(t,n,o),Jt=a,cr=c,Jt!==null&&(cr?(t=Jt,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Jt.removeChild(o.stateNode));break;case 18:Jt!==null&&(cr?(t=Jt,o=o.stateNode,t.nodeType===8?Zl(t.parentNode,o):t.nodeType===1&&Zl(t,o),Ts(t)):Zl(Jt,o.stateNode));break;case 4:a=Jt,c=cr,Jt=o.stateNode.containerInfo,cr=!0,ms(t,n,o),Jt=a,cr=c;break;case 0:case 11:case 14:case 15:if(!an&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,p=u.destroy;u=u.tag,p!==void 0&&((u&2)!==0||(u&4)!==0)&&Lc(o,n,p),c=c.next}while(c!==a)}ms(t,n,o);break;case 1:if(!an&&(Eo(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(y){St(o,n,y)}ms(t,n,o);break;case 21:ms(t,n,o);break;case 22:o.mode&1?(an=(a=an)||o.memoizedState!==null,ms(t,n,o),an=a):ms(t,n,o);break;default:ms(t,n,o)}}function ff(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new rx),n.forEach(function(a){var c=fx.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function ur(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var u=t,p=n,y=p;e:for(;y!==null;){switch(y.tag){case 5:Jt=y.stateNode,cr=!1;break e;case 3:Jt=y.stateNode.containerInfo,cr=!0;break e;case 4:Jt=y.stateNode.containerInfo,cr=!0;break e}y=y.return}if(Jt===null)throw Error(i(160));pf(u,p,c),Jt=null,cr=!1;var w=c.alternate;w!==null&&(w.return=null),c.return=null}catch(M){St(c,n,M)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)hf(n,t),n=n.sibling}function hf(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ur(n,t),$r(t),a&4){try{xi(3,t,t.return),Ia(3,t)}catch(ke){St(t,t.return,ke)}try{xi(5,t,t.return)}catch(ke){St(t,t.return,ke)}}break;case 1:ur(n,t),$r(t),a&512&&o!==null&&Eo(o,o.return);break;case 5:if(ur(n,t),$r(t),a&512&&o!==null&&Eo(o,o.return),t.flags&32){var c=t.stateNode;try{mt(c,"")}catch(ke){St(t,t.return,ke)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,p=o!==null?o.memoizedProps:u,y=t.type,w=t.updateQueue;if(t.updateQueue=null,w!==null)try{y==="input"&&u.type==="radio"&&u.name!=null&&Yt(c,u),Ln(y,p);var M=Ln(y,u);for(p=0;p<w.length;p+=2){var J=w[p],ee=w[p+1];J==="style"?Nn(c,ee):J==="dangerouslySetInnerHTML"?_t(c,ee):J==="children"?mt(c,ee):I(c,J,ee,M)}switch(y){case"input":dt(c,u);break;case"textarea":ln(c,u);break;case"select":var X=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var xe=u.value;xe!=null?Et(c,!!u.multiple,xe,!1):X!==!!u.multiple&&(u.defaultValue!=null?Et(c,!!u.multiple,u.defaultValue,!0):Et(c,!!u.multiple,u.multiple?[]:"",!1))}c[ii]=u}catch(ke){St(t,t.return,ke)}}break;case 6:if(ur(n,t),$r(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(ke){St(t,t.return,ke)}}break;case 3:if(ur(n,t),$r(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{Ts(n.containerInfo)}catch(ke){St(t,t.return,ke)}break;case 4:ur(n,t),$r(t);break;case 13:ur(n,t),$r(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(Uc=at())),a&4&&ff(t);break;case 22:if(J=o!==null&&o.memoizedState!==null,t.mode&1?(an=(M=an)||J,ur(n,t),an=M):ur(n,t),$r(t),a&8192){if(M=t.memoizedState!==null,(t.stateNode.isHidden=M)&&!J&&(t.mode&1)!==0)for(ve=t,J=t.child;J!==null;){for(ee=ve=J;ve!==null;){switch(X=ve,xe=X.child,X.tag){case 0:case 11:case 14:case 15:xi(4,X,X.return);break;case 1:Eo(X,X.return);var je=X.stateNode;if(typeof je.componentWillUnmount=="function"){a=X,o=X.return;try{n=a,je.props=n.memoizedProps,je.state=n.memoizedState,je.componentWillUnmount()}catch(ke){St(a,o,ke)}}break;case 5:Eo(X,X.return);break;case 22:if(X.memoizedState!==null){xf(ee);continue}}xe!==null?(xe.return=X,ve=xe):xf(ee)}J=J.sibling}e:for(J=null,ee=t;;){if(ee.tag===5){if(J===null){J=ee;try{c=ee.stateNode,M?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(y=ee.stateNode,w=ee.memoizedProps.style,p=w!=null&&w.hasOwnProperty("display")?w.display:null,y.style.display=Zn("display",p))}catch(ke){St(t,t.return,ke)}}}else if(ee.tag===6){if(J===null)try{ee.stateNode.nodeValue=M?"":ee.memoizedProps}catch(ke){St(t,t.return,ke)}}else if((ee.tag!==22&&ee.tag!==23||ee.memoizedState===null||ee===t)&&ee.child!==null){ee.child.return=ee,ee=ee.child;continue}if(ee===t)break e;for(;ee.sibling===null;){if(ee.return===null||ee.return===t)break e;J===ee&&(J=null),ee=ee.return}J===ee&&(J=null),ee.sibling.return=ee.return,ee=ee.sibling}}break;case 19:ur(n,t),$r(t),a&4&&ff(t);break;case 21:break;default:ur(n,t),$r(t)}}function $r(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(uf(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(mt(c,""),a.flags&=-33);var u=df(t);Dc(t,u,c);break;case 3:case 4:var p=a.stateNode.containerInfo,y=df(t);Fc(t,y,p);break;default:throw Error(i(161))}}catch(w){St(t,t.return,w)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function ox(t,n,o){ve=t,mf(t)}function mf(t,n,o){for(var a=(t.mode&1)!==0;ve!==null;){var c=ve,u=c.child;if(c.tag===22&&a){var p=c.memoizedState!==null||$a;if(!p){var y=c.alternate,w=y!==null&&y.memoizedState!==null||an;y=$a;var M=an;if($a=p,(an=w)&&!M)for(ve=c;ve!==null;)p=ve,w=p.child,p.tag===22&&p.memoizedState!==null?yf(c):w!==null?(w.return=p,ve=w):yf(c);for(;u!==null;)ve=u,mf(u),u=u.sibling;ve=c,$a=y,an=M}gf(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,ve=u):gf(t)}}function gf(t){for(;ve!==null;){var n=ve;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:an||Ia(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!an)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:lr(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&gp(n,u,a);break;case 3:var p=n.updateQueue;if(p!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}gp(n,p,o)}break;case 5:var y=n.stateNode;if(o===null&&n.flags&4){o=y;var w=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":w.autoFocus&&o.focus();break;case"img":w.src&&(o.src=w.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var M=n.alternate;if(M!==null){var J=M.memoizedState;if(J!==null){var ee=J.dehydrated;ee!==null&&Ts(ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}an||n.flags&512&&Oc(n)}catch(X){St(n,n.return,X)}}if(n===t){ve=null;break}if(o=n.sibling,o!==null){o.return=n.return,ve=o;break}ve=n.return}}function xf(t){for(;ve!==null;){var n=ve;if(n===t){ve=null;break}var o=n.sibling;if(o!==null){o.return=n.return,ve=o;break}ve=n.return}}function yf(t){for(;ve!==null;){var n=ve;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{Ia(4,n)}catch(w){St(n,o,w)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(w){St(n,c,w)}}var u=n.return;try{Oc(n)}catch(w){St(n,u,w)}break;case 5:var p=n.return;try{Oc(n)}catch(w){St(n,p,w)}}}catch(w){St(n,n.return,w)}if(n===t){ve=null;break}var y=n.sibling;if(y!==null){y.return=n.return,ve=y;break}ve=n.return}}var ix=Math.ceil,Ra=oe.ReactCurrentDispatcher,Bc=oe.ReactCurrentOwner,qn=oe.ReactCurrentBatchConfig,Qe=0,Vt=null,Ct=null,Zt=0,Mn=0,_o=us(0),Dt=0,yi=null,Ws=0,Aa=0,Hc=0,bi=null,bn=null,Uc=0,Co=1/0,qr=null,Ta=!1,Wc=null,gs=null,Pa=!1,xs=null,Ma=0,vi=0,Vc=null,za=-1,La=0;function pn(){return(Qe&6)!==0?at():za!==-1?za:za=at()}function ys(t){return(t.mode&1)===0?1:(Qe&2)!==0&&Zt!==0?Zt&-Zt:Ug.transition!==null?(La===0&&(La=Xt()),La):(t=Be,t!==0||(t=window.event,t=t===void 0?16:g(t.type)),t)}function dr(t,n,o,a){if(50<vi)throw vi=0,Vc=null,Error(i(185));qe(t,o,a),((Qe&2)===0||t!==Vt)&&(t===Vt&&((Qe&2)===0&&(Aa|=o),Dt===4&&bs(t,Zt)),vn(t,a),o===1&&Qe===0&&(n.mode&1)===0&&(Co=at()+500,da&&ps()))}function vn(t,n){var o=t.callbackNode;Mt(t,n);var a=_e(t,t===Vt?Zt:0);if(a===0)o!==null&&Cs(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&Cs(o),n===1)t.tag===0?Hg(vf.bind(null,t)):sp(vf.bind(null,t)),Og(function(){(Qe&6)===0&&ps()}),o=null;else{switch(mn(a)){case 1:o=Rn;break;case 4:o=$s;break;case 16:o=wr;break;case 536870912:o=Pt;break;default:o=wr}o=Cf(o,bf.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function bf(t,n){if(za=-1,La=0,(Qe&6)!==0)throw Error(i(327));var o=t.callbackNode;if($o()&&t.callbackNode!==o)return null;var a=_e(t,t===Vt?Zt:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=Oa(t,a);else{n=a;var c=Qe;Qe|=2;var u=Sf();(Vt!==t||Zt!==n)&&(qr=null,Co=at()+500,Gs(t,n));do try{cx();break}catch(y){wf(t,y)}while(!0);cc(),Ra.current=u,Qe=c,Ct!==null?n=0:(Vt=null,Zt=0,n=Dt)}if(n!==0){if(n===2&&(c=zt(t),c!==0&&(a=c,n=Gc(t,c))),n===1)throw o=yi,Gs(t,0),bs(t,a),vn(t,at()),o;if(n===6)bs(t,a);else{if(c=t.current.alternate,(a&30)===0&&!ax(c)&&(n=Oa(t,a),n===2&&(u=zt(t),u!==0&&(a=u,n=Gc(t,u))),n===1))throw o=yi,Gs(t,0),bs(t,a),vn(t,at()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:qs(t,bn,qr);break;case 3:if(bs(t,a),(a&130023424)===a&&(n=Uc+500-at(),10<n)){if(_e(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){pn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=Jl(qs.bind(null,t,bn,qr),n);break}qs(t,bn,qr);break;case 4:if(bs(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var p=31-Ht(a);u=1<<p,p=n[p],p>c&&(c=p),a&=~u}if(a=c,a=at()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*ix(a/1960))-a,10<a){t.timeoutHandle=Jl(qs.bind(null,t,bn,qr),a);break}qs(t,bn,qr);break;case 5:qs(t,bn,qr);break;default:throw Error(i(329))}}}return vn(t,at()),t.callbackNode===o?bf.bind(null,t):null}function Gc(t,n){var o=bi;return t.current.memoizedState.isDehydrated&&(Gs(t,n).flags|=256),t=Oa(t,n),t!==2&&(n=bn,bn=o,n!==null&&qc(n)),t}function qc(t){bn===null?bn=t:bn.push.apply(bn,t)}function ax(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],u=c.getSnapshot;c=c.value;try{if(!ir(u(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function bs(t,n){for(n&=~Hc,n&=~Aa,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-Ht(n),a=1<<o;t[o]=-1,n&=~a}}function vf(t){if((Qe&6)!==0)throw Error(i(327));$o();var n=_e(t,0);if((n&1)===0)return vn(t,at()),null;var o=Oa(t,n);if(t.tag!==0&&o===2){var a=zt(t);a!==0&&(n=a,o=Gc(t,a))}if(o===1)throw o=yi,Gs(t,0),bs(t,n),vn(t,at()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,qs(t,bn,qr),vn(t,at()),null}function Yc(t,n){var o=Qe;Qe|=1;try{return t(n)}finally{Qe=o,Qe===0&&(Co=at()+500,da&&ps())}}function Vs(t){xs!==null&&xs.tag===0&&(Qe&6)===0&&$o();var n=Qe;Qe|=1;var o=qn.transition,a=Be;try{if(qn.transition=null,Be=1,t)return t()}finally{Be=a,qn.transition=o,Qe=n,(Qe&6)===0&&ps()}}function Kc(){Mn=_o.current,ct(_o)}function Gs(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Lg(o)),Ct!==null)for(o=Ct.return;o!==null;){var a=o;switch(sc(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&ca();break;case 3:ko(),ct(gn),ct(rn),xc();break;case 5:mc(a);break;case 4:ko();break;case 13:ct(xt);break;case 19:ct(xt);break;case 10:uc(a.type._context);break;case 22:case 23:Kc()}o=o.return}if(Vt=t,Ct=t=vs(t.current,null),Zt=Mn=n,Dt=0,yi=null,Hc=Aa=Ws=0,bn=bi=null,Bs!==null){for(n=0;n<Bs.length;n++)if(o=Bs[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,u=o.pending;if(u!==null){var p=u.next;u.next=c,a.next=p}o.pending=a}Bs=null}return t}function wf(t,n){do{var o=Ct;try{if(cc(),wa.current=Na,Sa){for(var a=yt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}Sa=!1}if(Us=0,Wt=Ft=yt=null,pi=!1,fi=0,Bc.current=null,o===null||o.return===null){Dt=1,yi=n,Ct=null;break}e:{var u=t,p=o.return,y=o,w=n;if(n=Zt,y.flags|=32768,w!==null&&typeof w=="object"&&typeof w.then=="function"){var M=w,J=y,ee=J.tag;if((J.mode&1)===0&&(ee===0||ee===11||ee===15)){var X=J.alternate;X?(J.updateQueue=X.updateQueue,J.memoizedState=X.memoizedState,J.lanes=X.lanes):(J.updateQueue=null,J.memoizedState=null)}var xe=Vp(p);if(xe!==null){xe.flags&=-257,Gp(xe,p,y,u,n),xe.mode&1&&Wp(u,M,n),n=xe,w=M;var je=n.updateQueue;if(je===null){var ke=new Set;ke.add(w),n.updateQueue=ke}else je.add(w);break e}else{if((n&1)===0){Wp(u,M,n),Qc();break e}w=Error(i(426))}}else if(pt&&y.mode&1){var Nt=Vp(p);if(Nt!==null){(Nt.flags&65536)===0&&(Nt.flags|=256),Gp(Nt,p,y,u,n),ac(No(w,y));break e}}u=w=No(w,y),Dt!==4&&(Dt=2),bi===null?bi=[u]:bi.push(u),u=p;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var C=Hp(u,w,n);mp(u,C);break e;case 1:y=w;var k=u.type,A=u.stateNode;if((u.flags&128)===0&&(typeof k.getDerivedStateFromError=="function"||A!==null&&typeof A.componentDidCatch=="function"&&(gs===null||!gs.has(A)))){u.flags|=65536,n&=-n,u.lanes|=n;var re=Up(u,y,n);mp(u,re);break e}}u=u.return}while(u!==null)}kf(o)}catch(Ce){n=Ce,Ct===o&&o!==null&&(Ct=o=o.return);continue}break}while(!0)}function Sf(){var t=Ra.current;return Ra.current=Na,t===null?Na:t}function Qc(){(Dt===0||Dt===3||Dt===2)&&(Dt=4),Vt===null||(Ws&268435455)===0&&(Aa&268435455)===0||bs(Vt,Zt)}function Oa(t,n){var o=Qe;Qe|=2;var a=Sf();(Vt!==t||Zt!==n)&&(qr=null,Gs(t,n));do try{lx();break}catch(c){wf(t,c)}while(!0);if(cc(),Qe=o,Ra.current=a,Ct!==null)throw Error(i(261));return Vt=null,Zt=0,Dt}function lx(){for(;Ct!==null;)jf(Ct)}function cx(){for(;Ct!==null&&!vr();)jf(Ct)}function jf(t){var n=_f(t.alternate,t,Mn);t.memoizedProps=t.pendingProps,n===null?kf(t):Ct=n,Bc.current=null}function kf(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=tx(o,n,Mn),o!==null){Ct=o;return}}else{if(o=nx(o,n),o!==null){o.flags&=32767,Ct=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Dt=6,Ct=null;return}}if(n=n.sibling,n!==null){Ct=n;return}Ct=n=t}while(n!==null);Dt===0&&(Dt=5)}function qs(t,n,o){var a=Be,c=qn.transition;try{qn.transition=null,Be=1,ux(t,n,o,a)}finally{qn.transition=c,Be=a}return null}function ux(t,n,o,a){do $o();while(xs!==null);if((Qe&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=o.lanes|o.childLanes;if(tn(t,u),t===Vt&&(Ct=Vt=null,Zt=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Pa||(Pa=!0,Cf(wr,function(){return $o(),null})),u=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||u){u=qn.transition,qn.transition=null;var p=Be;Be=1;var y=Qe;Qe|=4,Bc.current=null,sx(t,o),hf(o,t),Ig(Ql),Ps=!!Kl,Ql=Kl=null,t.current=o,ox(o),or(),Qe=y,Be=p,qn.transition=u}else t.current=o;if(Pa&&(Pa=!1,xs=t,Ma=c),u=t.pendingLanes,u===0&&(gs=null),Fn(o.stateNode),vn(t,at()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(Ta)throw Ta=!1,t=Wc,Wc=null,t;return(Ma&1)!==0&&t.tag!==0&&$o(),u=t.pendingLanes,(u&1)!==0?t===Vc?vi++:(vi=0,Vc=t):vi=0,ps(),null}function $o(){if(xs!==null){var t=mn(Ma),n=qn.transition,o=Be;try{if(qn.transition=null,Be=16>t?16:t,xs===null)var a=!1;else{if(t=xs,xs=null,Ma=0,(Qe&6)!==0)throw Error(i(331));var c=Qe;for(Qe|=4,ve=t.current;ve!==null;){var u=ve,p=u.child;if((ve.flags&16)!==0){var y=u.deletions;if(y!==null){for(var w=0;w<y.length;w++){var M=y[w];for(ve=M;ve!==null;){var J=ve;switch(J.tag){case 0:case 11:case 15:xi(8,J,u)}var ee=J.child;if(ee!==null)ee.return=J,ve=ee;else for(;ve!==null;){J=ve;var X=J.sibling,xe=J.return;if(cf(J),J===M){ve=null;break}if(X!==null){X.return=xe,ve=X;break}ve=xe}}}var je=u.alternate;if(je!==null){var ke=je.child;if(ke!==null){je.child=null;do{var Nt=ke.sibling;ke.sibling=null,ke=Nt}while(ke!==null)}}ve=u}}if((u.subtreeFlags&2064)!==0&&p!==null)p.return=u,ve=p;else e:for(;ve!==null;){if(u=ve,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:xi(9,u,u.return)}var C=u.sibling;if(C!==null){C.return=u.return,ve=C;break e}ve=u.return}}var k=t.current;for(ve=k;ve!==null;){p=ve;var A=p.child;if((p.subtreeFlags&2064)!==0&&A!==null)A.return=p,ve=A;else e:for(p=k;ve!==null;){if(y=ve,(y.flags&2048)!==0)try{switch(y.tag){case 0:case 11:case 15:Ia(9,y)}}catch(Ce){St(y,y.return,Ce)}if(y===p){ve=null;break e}var re=y.sibling;if(re!==null){re.return=y.return,ve=re;break e}ve=y.return}}if(Qe=c,ps(),Se&&typeof Se.onPostCommitFiberRoot=="function")try{Se.onPostCommitFiberRoot(Mr,t)}catch{}a=!0}return a}finally{Be=o,qn.transition=n}}return!1}function Nf(t,n,o){n=No(o,n),n=Hp(t,n,1),t=hs(t,n,1),n=pn(),t!==null&&(qe(t,1,n),vn(t,n))}function St(t,n,o){if(t.tag===3)Nf(t,t,o);else for(;n!==null;){if(n.tag===3){Nf(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(gs===null||!gs.has(a))){t=No(o,t),t=Up(n,t,1),n=hs(n,t,1),t=pn(),n!==null&&(qe(n,1,t),vn(n,t));break}}n=n.return}}function dx(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=pn(),t.pingedLanes|=t.suspendedLanes&o,Vt===t&&(Zt&o)===o&&(Dt===4||Dt===3&&(Zt&130023424)===Zt&&500>at()-Uc?Gs(t,0):Hc|=o),vn(t,n)}function Ef(t,n){n===0&&((t.mode&1)===0?n=1:(n=V,V<<=1,(V&130023424)===0&&(V=4194304)));var o=pn();t=Wr(t,n),t!==null&&(qe(t,n,o),vn(t,o))}function px(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),Ef(t,o)}function fx(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),Ef(t,o)}var _f;_f=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||gn.current)yn=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return yn=!1,ex(t,n,o);yn=(t.flags&131072)!==0}else yn=!1,pt&&(n.flags&1048576)!==0&&op(n,fa,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Ca(t,n),t=n.pendingProps;var c=xo(n,rn.current);jo(n,o),c=vc(null,n,a,t,c,o);var u=wc();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,xn(a)?(u=!0,ua(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,fc(n),c.updater=Ea,n.stateNode=c,c._reactInternals=n,_c(n,a,t,o),n=Rc(null,n,a,!0,u,o)):(n.tag=0,pt&&u&&rc(n),dn(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(Ca(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=mx(a),t=lr(a,t),c){case 0:n=Ic(null,n,a,t,o);break e;case 1:n=Jp(null,n,a,t,o);break e;case 11:n=qp(null,n,a,t,o);break e;case 14:n=Yp(null,n,a,lr(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:lr(a,c),Ic(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:lr(a,c),Jp(t,n,a,c,o);case 3:e:{if(Zp(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,hp(t,n),ba(n,a,null,o);var p=n.memoizedState;if(a=p.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:p.cache,pendingSuspenseBoundaries:p.pendingSuspenseBoundaries,transitions:p.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=No(Error(i(423)),n),n=ef(t,n,a,o,c);break e}else if(a!==c){c=No(Error(i(424)),n),n=ef(t,n,a,o,c);break e}else for(Pn=cs(n.stateNode.containerInfo.firstChild),Tn=n,pt=!0,ar=null,o=pp(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(vo(),a===c){n=Gr(t,n,o);break e}dn(t,n,a,o)}n=n.child}return n;case 5:return xp(n),t===null&&ic(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,p=c.children,Xl(a,c)?p=null:u!==null&&Xl(a,u)&&(n.flags|=32),Xp(t,n),dn(t,n,p,o),n.child;case 6:return t===null&&ic(n),null;case 13:return tf(t,n,o);case 4:return hc(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=wo(n,null,a,o):dn(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:lr(a,c),qp(t,n,a,c,o);case 7:return dn(t,n,n.pendingProps,o),n.child;case 8:return dn(t,n,n.pendingProps.children,o),n.child;case 12:return dn(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,p=c.value,st(ga,a._currentValue),a._currentValue=p,u!==null)if(ir(u.value,p)){if(u.children===c.children&&!gn.current){n=Gr(t,n,o);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var y=u.dependencies;if(y!==null){p=u.child;for(var w=y.firstContext;w!==null;){if(w.context===a){if(u.tag===1){w=Vr(-1,o&-o),w.tag=2;var M=u.updateQueue;if(M!==null){M=M.shared;var J=M.pending;J===null?w.next=w:(w.next=J.next,J.next=w),M.pending=w}}u.lanes|=o,w=u.alternate,w!==null&&(w.lanes|=o),dc(u.return,o,n),y.lanes|=o;break}w=w.next}}else if(u.tag===10)p=u.type===n.type?null:u.child;else if(u.tag===18){if(p=u.return,p===null)throw Error(i(341));p.lanes|=o,y=p.alternate,y!==null&&(y.lanes|=o),dc(p,o,n),p=u.sibling}else p=u.child;if(p!==null)p.return=u;else for(p=u;p!==null;){if(p===n){p=null;break}if(u=p.sibling,u!==null){u.return=p.return,p=u;break}p=p.return}u=p}dn(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,jo(n,o),c=Vn(c),a=a(c),n.flags|=1,dn(t,n,a,o),n.child;case 14:return a=n.type,c=lr(a,n.pendingProps),c=lr(a.type,c),Yp(t,n,a,c,o);case 15:return Kp(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:lr(a,c),Ca(t,n),n.tag=1,xn(a)?(t=!0,ua(n)):t=!1,jo(n,o),Dp(n,a,c),_c(n,a,c,o),Rc(null,n,a,!0,t,o);case 19:return rf(t,n,o);case 22:return Qp(t,n,o)}throw Error(i(156,n.tag))};function Cf(t,n){return br(t,n)}function hx(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,o,a){return new hx(t,n,o,a)}function Xc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function mx(t){if(typeof t=="function")return Xc(t)?1:0;if(t!=null){if(t=t.$$typeof,t===me)return 11;if(t===Re)return 14}return 2}function vs(t,n){var o=t.alternate;return o===null?(o=Yn(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function Fa(t,n,o,a,c,u){var p=2;if(a=t,typeof t=="function")Xc(t)&&(p=1);else if(typeof t=="string")p=5;else e:switch(t){case Y:return Ys(o.children,c,u,n);case ye:p=8,c|=8;break;case m:return t=Yn(12,o,n,c|2),t.elementType=m,t.lanes=u,t;case G:return t=Yn(13,o,n,c),t.elementType=G,t.lanes=u,t;case se:return t=Yn(19,o,n,c),t.elementType=se,t.lanes=u,t;case Ne:return Da(o,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Fe:p=10;break e;case Ee:p=9;break e;case me:p=11;break e;case Re:p=14;break e;case De:p=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=Yn(p,o,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function Ys(t,n,o,a){return t=Yn(7,t,a,n),t.lanes=o,t}function Da(t,n,o,a){return t=Yn(22,t,a,n),t.elementType=Ne,t.lanes=o,t.stateNode={isHidden:!1},t}function Jc(t,n,o){return t=Yn(6,t,null,n),t.lanes=o,t}function Zc(t,n,o){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function gx(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=rt(0),this.expirationTimes=rt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rt(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function eu(t,n,o,a,c,u,p,y,w){return t=new gx(t,n,o,y,w),n===1?(n=1,u===!0&&(n|=8)):n=0,u=Yn(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},fc(u),t}function xx(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ce,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function $f(t){if(!t)return ds;t=t._reactInternals;e:{if(Qt(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(xn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(xn(o))return np(t,o,n)}return n}function If(t,n,o,a,c,u,p,y,w){return t=eu(o,a,!0,t,c,u,p,y,w),t.context=$f(null),o=t.current,a=pn(),c=ys(o),u=Vr(a,c),u.callback=n??null,hs(o,u,c),t.current.lanes=c,qe(t,c,a),vn(t,a),t}function Ba(t,n,o,a){var c=n.current,u=pn(),p=ys(c);return o=$f(o),n.context===null?n.context=o:n.pendingContext=o,n=Vr(u,p),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=hs(c,n,p),t!==null&&(dr(t,c,p,u),ya(t,c,p)),p}function Ha(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Rf(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function tu(t,n){Rf(t,n),(t=t.alternate)&&Rf(t,n)}function yx(){return null}var Af=typeof reportError=="function"?reportError:function(t){console.error(t)};function nu(t){this._internalRoot=t}Ua.prototype.render=nu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));Ba(t,n,null,null)},Ua.prototype.unmount=nu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Vs(function(){Ba(null,t,null,null)}),n[Dr]=null}};function Ua(t){this._internalRoot=t}Ua.prototype.unstable_scheduleHydration=function(t){if(t){var n=ss();t={blockedOn:null,target:t,priority:n};for(var o=0;o<kr.length&&n!==0&&n<kr[o].priority;o++);kr.splice(o,0,t),o===0&&Qi(t)}};function ru(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Wa(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Tf(){}function bx(t,n,o,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var M=Ha(p);u.call(M)}}var p=If(n,a,t,0,null,!1,!1,"",Tf);return t._reactRootContainer=p,t[Dr]=p.current,si(t.nodeType===8?t.parentNode:t),Vs(),p}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var y=a;a=function(){var M=Ha(w);y.call(M)}}var w=eu(t,0,!1,null,null,!1,!1,"",Tf);return t._reactRootContainer=w,t[Dr]=w.current,si(t.nodeType===8?t.parentNode:t),Vs(function(){Ba(n,w,o,a)}),w}function Va(t,n,o,a,c){var u=o._reactRootContainer;if(u){var p=u;if(typeof c=="function"){var y=c;c=function(){var w=Ha(p);y.call(w)}}Ba(n,p,t,c)}else p=bx(o,n,t,c,a);return Ha(p)}rs=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=ie(n.pendingLanes);o!==0&&(Lt(n,o|1),vn(n,at()),(Qe&6)===0&&(Co=at()+500,ps()))}break;case 13:Vs(function(){var a=Wr(t,1);if(a!==null){var c=pn();dr(a,t,1,c)}}),tu(t,1)}},cn=function(t){if(t.tag===13){var n=Wr(t,134217728);if(n!==null){var o=pn();dr(n,t,134217728,o)}tu(t,134217728)}},jr=function(t){if(t.tag===13){var n=ys(t),o=Wr(t,n);if(o!==null){var a=pn();dr(o,t,n,a)}tu(t,n)}},ss=function(){return Be},gt=function(t,n){var o=Be;try{return Be=t,n()}finally{Be=o}},W=function(t,n,o){switch(n){case"input":if(dt(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=la(a);if(!c)throw Error(i(90));Ge(a),dt(a,c)}}}break;case"textarea":ln(t,o);break;case"select":n=o.value,n!=null&&Et(t,!!o.multiple,n,!1)}},Q=Yc,ts=Vs;var vx={usingClientEntryPoint:!1,Events:[ai,mo,la,it,Cn,Yc]},wi={findFiberByHostInstance:Ls,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wx={bundleType:wi.bundleType,version:wi.version,rendererPackageName:wi.rendererPackageName,rendererConfig:wi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:oe.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=On(t),t===null?null:t.stateNode},findFiberByHostInstance:wi.findFiberByHostInstance||yx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ga=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ga.isDisabled&&Ga.supportsFiber)try{Mr=Ga.inject(wx),Se=Ga}catch{}}return wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vx,wn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ru(n))throw Error(i(200));return xx(t,n,null,o)},wn.createRoot=function(t,n){if(!ru(t))throw Error(i(299));var o=!1,a="",c=Af;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=eu(t,1,!1,null,null,o,!1,a,c),t[Dr]=n.current,si(t.nodeType===8?t.parentNode:t),new nu(n)},wn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=On(n),t=t===null?null:t.stateNode,t},wn.flushSync=function(t){return Vs(t)},wn.hydrate=function(t,n,o){if(!Wa(n))throw Error(i(200));return Va(null,t,n,!0,o)},wn.hydrateRoot=function(t,n,o){if(!ru(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,u="",p=Af;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(u=o.identifierPrefix),o.onRecoverableError!==void 0&&(p=o.onRecoverableError)),n=If(n,null,t,1,o??null,c,!1,u,p),t[Dr]=n.current,si(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new Ua(n)},wn.render=function(t,n,o){if(!Wa(n))throw Error(i(200));return Va(null,t,n,!1,o)},wn.unmountComponentAtNode=function(t){if(!Wa(t))throw Error(i(40));return t._reactRootContainer?(Vs(function(){Va(null,null,t,!1,function(){t._reactRootContainer=null,t[Dr]=null})}),!0):!1},wn.unstable_batchedUpdates=Yc,wn.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!Wa(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return Va(t,n,o,!1,a)},wn.version="18.3.1-next-f1338f8080-20240426",wn}var Bf;function Ix(){if(Bf)return iu.exports;Bf=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(s){console.error(s)}}return e(),iu.exports=$x(),iu.exports}var Hf;function Rx(){if(Hf)return qa;Hf=1;var e=Ix();return qa.createRoot=e.createRoot,qa.hydrateRoot=e.hydrateRoot,qa}var Ax=Rx();const Tx="modulepreload",Px=function(e){return"/"+e},Uf={},no=function(s,i,l){let d=Promise.resolve();if(i&&i.length>0){let h=function(F){return Promise.all(F.map(P=>Promise.resolve(P).then(B=>({status:"fulfilled",value:B}),B=>({status:"rejected",reason:B}))))};document.getElementsByTagName("link");const b=document.querySelector("meta[property=csp-nonce]"),v=(b==null?void 0:b.nonce)||(b==null?void 0:b.getAttribute("nonce"));d=h(i.map(F=>{if(F=Px(F),F in Uf)return;Uf[F]=!0;const P=F.endsWith(".css"),B=P?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${F}"]${B}`))return;const z=document.createElement("link");if(z.rel=P?"stylesheet":Tx,P||(z.as="script"),z.crossOrigin="",z.href=F,v&&z.setAttribute("nonce",v),document.head.appendChild(z),P)return new Promise((Z,te)=>{z.addEventListener("load",Z),z.addEventListener("error",()=>te(new Error(`Unable to preload CSS for ${F}`)))})}))}function f(h){const b=new Event("vite:preloadError",{cancelable:!0});if(b.payload=h,window.dispatchEvent(b),!b.defaultPrevented)throw h}return d.then(h=>{for(const b of h||[])b.status==="rejected"&&f(b.reason);return s().catch(f)})};var ut="-ms-",Bi="-moz-",Ze="-webkit-",Xh="comm",_l="rule",rd="decl",Mx="@import",zx="@namespace",Jh="@keyframes",Lx="@layer",Zh=Math.abs,sd=String.fromCharCode,Ou=Object.assign;function Ox(e,s){return Bt(e,0)^45?(((s<<2^Bt(e,0))<<2^Bt(e,1))<<2^Bt(e,2))<<2^Bt(e,3):0}function em(e){return e.trim()}function Jr(e,s){return(e=s.exec(e))?e[0]:e}function Ue(e,s,i){return e.replace(s,i)}function ol(e,s,i){return e.indexOf(s,i)}function Bt(e,s){return e.charCodeAt(s)|0}function eo(e,s,i){return e.slice(s,i)}function fr(e){return e.length}function tm(e){return e.length}function Mi(e,s){return s.push(e),e}function Fx(e,s){return e.map(s).join("")}function Wf(e,s){return e.filter(function(i){return!Jr(i,s)})}var Cl=1,Wo=1,nm=0,Xn=0,$t=0,qo="";function $l(e,s,i,l,d,f,h,b){return{value:e,root:s,parent:i,type:l,props:d,children:f,line:Cl,column:Wo,length:h,return:"",siblings:b}}function Ss(e,s){return Ou($l("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},s)}function Io(e){for(;e.root;)e=Ss(e.root,{children:[e]});Mi(e,e.siblings)}function Dx(){return $t}function Bx(){return $t=Xn>0?Bt(qo,--Xn):0,Wo--,$t===10&&(Wo=1,Cl--),$t}function gr(){return $t=Xn<nm?Bt(qo,Xn++):0,Wo++,$t===10&&(Wo=1,Cl++),$t}function ks(){return Bt(qo,Xn)}function il(){return Xn}function Il(e,s){return eo(qo,e,s)}function Wi(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Hx(e){return Cl=Wo=1,nm=fr(qo=e),Xn=0,[]}function Ux(e){return qo="",e}function cu(e){return em(Il(Xn-1,Fu(e===91?e+2:e===40?e+1:e)))}function Wx(e){for(;($t=ks())&&$t<33;)gr();return Wi(e)>2||Wi($t)>3?"":" "}function Vx(e,s){for(;--s&&gr()&&!($t<48||$t>102||$t>57&&$t<65||$t>70&&$t<97););return Il(e,il()+(s<6&&ks()==32&&gr()==32))}function Fu(e){for(;gr();)switch($t){case e:return Xn;case 34:case 39:e!==34&&e!==39&&Fu($t);break;case 40:e===41&&Fu(e);break;case 92:gr();break}return Xn}function Gx(e,s){for(;gr()&&e+$t!==57;)if(e+$t===84&&ks()===47)break;return"/*"+Il(s,Xn-1)+"*"+sd(e===47?e:gr())}function qx(e){for(;!Wi(ks());)gr();return Il(e,Xn)}function Yx(e){return Ux(al("",null,null,null,[""],e=Hx(e),0,[0],e))}function al(e,s,i,l,d,f,h,b,v){for(var F=0,P=0,B=h,z=0,Z=0,te=0,ne=1,L=1,U=1,E=0,I="",oe=d,q=f,ce=l,Y=I;L;)switch(te=E,E=gr()){case 40:if(te!=108&&Bt(Y,B-1)==58){ol(Y+=Ue(cu(E),"&","&\f"),"&\f",Zh(F?b[F-1]:0))!=-1&&(U=-1);break}case 34:case 39:case 91:Y+=cu(E);break;case 9:case 10:case 13:case 32:Y+=Wx(te);break;case 92:Y+=Vx(il()-1,7);continue;case 47:switch(ks()){case 42:case 47:Mi(Kx(Gx(gr(),il()),s,i,v),v),(Wi(te||1)==5||Wi(ks()||1)==5)&&fr(Y)&&eo(Y,-1,void 0)!==" "&&(Y+=" ");break;default:Y+="/"}break;case 123*ne:b[F++]=fr(Y)*U;case 125*ne:case 59:case 0:switch(E){case 0:case 125:L=0;case 59+P:U==-1&&(Y=Ue(Y,/\f/g,"")),Z>0&&(fr(Y)-B||ne===0&&te===47)&&Mi(Z>32?Gf(Y+";",l,i,B-1,v):Gf(Ue(Y," ","")+";",l,i,B-2,v),v);break;case 59:Y+=";";default:if(Mi(ce=Vf(Y,s,i,F,P,d,b,I,oe=[],q=[],B,f),f),E===123)if(P===0)al(Y,s,ce,ce,oe,f,B,b,q);else{switch(z){case 99:if(Bt(Y,3)===110)break;case 108:if(Bt(Y,2)===97)break;default:P=0;case 100:case 109:case 115:}P?al(e,ce,ce,l&&Mi(Vf(e,ce,ce,0,0,d,b,I,d,oe=[],B,q),q),d,q,B,b,l?oe:q):al(Y,ce,ce,ce,[""],q,0,b,q)}}F=P=Z=0,ne=U=1,I=Y="",B=h;break;case 58:B=1+fr(Y),Z=te;default:if(ne<1){if(E==123)--ne;else if(E==125&&ne++==0&&Bx()==125)continue}switch(Y+=sd(E),E*ne){case 38:U=P>0?1:(Y+="\f",-1);break;case 44:b[F++]=(fr(Y)-1)*U,U=1;break;case 64:ks()===45&&(Y+=cu(gr())),z=ks(),P=B=fr(I=Y+=qx(il())),E++;break;case 45:te===45&&fr(Y)==2&&(ne=0)}}return f}function Vf(e,s,i,l,d,f,h,b,v,F,P,B){for(var z=d-1,Z=d===0?f:[""],te=tm(Z),ne=0,L=0,U=0;ne<l;++ne)for(var E=0,I=eo(e,z+1,z=Zh(L=h[ne])),oe=e;E<te;++E)(oe=em(L>0?Z[E]+" "+I:Ue(I,/&\f/g,Z[E])))&&(v[U++]=oe);return $l(e,s,i,d===0?_l:b,v,F,P,B)}function Kx(e,s,i,l){return $l(e,s,i,Xh,sd(Dx()),eo(e,2,-2),0,l)}function Gf(e,s,i,l,d){return $l(e,s,i,rd,eo(e,0,l),eo(e,l+1,-1),l,d)}function rm(e,s,i){switch(Ox(e,s)){case 5103:return Ze+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Ze+e+e;case 4855:return Ze+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return Bi+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Ze+e+Bi+e+ut+e+e;case 5936:switch(Bt(e,s+11)){case 114:return Ze+e+ut+Ue(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Ze+e+ut+Ue(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Ze+e+ut+Ue(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return Ze+e+ut+e+e;case 6165:return Ze+e+ut+"flex-"+e+e;case 5187:return Ze+e+Ue(e,/(\w+).+(:[^]+)/,Ze+"box-$1$2"+ut+"flex-$1$2")+e;case 5443:return Ze+e+ut+"flex-item-"+Ue(e,/flex-|-self/g,"")+(Jr(e,/flex-|baseline/)?"":ut+"grid-row-"+Ue(e,/flex-|-self/g,""))+e;case 4675:return Ze+e+ut+"flex-line-pack"+Ue(e,/align-content|flex-|-self/g,"")+e;case 5548:return Ze+e+ut+Ue(e,"shrink","negative")+e;case 5292:return Ze+e+ut+Ue(e,"basis","preferred-size")+e;case 6060:return Ze+"box-"+Ue(e,"-grow","")+Ze+e+ut+Ue(e,"grow","positive")+e;case 4554:return Ze+Ue(e,/([^-])(transform)/g,"$1"+Ze+"$2")+e;case 6187:return Ue(Ue(Ue(e,/(zoom-|grab)/,Ze+"$1"),/(image-set)/,Ze+"$1"),e,"")+e;case 5495:case 3959:return Ue(e,/(image-set\([^]*)/,Ze+"$1$`$1");case 4968:return Ue(Ue(e,/(.+:)(flex-)?(.*)/,Ze+"box-pack:$3"+ut+"flex-pack:$3"),/space-between/,"justify")+Ze+e+e;case 4200:if(!Jr(e,/flex-|baseline/))return ut+"grid-column-align"+eo(e,s)+e;break;case 2592:case 3360:return ut+Ue(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return s=d,Jr(l.props,/grid-\w+-end/)})?~ol(e+(i=i[s].value),"span",0)?e:ut+Ue(e,"-start","")+e+ut+"grid-row-span:"+(~ol(i,"span",0)?Jr(i,/\d+/):+Jr(i,/\d+/)-+Jr(e,/\d+/))+";":ut+Ue(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return Jr(l.props,/grid-\w+-start/)})?e:ut+Ue(Ue(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Ue(e,/(.+)-inline(.+)/,Ze+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(fr(e)-1-s>6)switch(Bt(e,s+1)){case 109:if(Bt(e,s+4)!==45)break;case 102:return Ue(e,/(.+:)(.+)-([^]+)/,"$1"+Ze+"$2-$3$1"+Bi+(Bt(e,s+3)==108?"$3":"$2-$3"))+e;case 115:return~ol(e,"stretch",0)?rm(Ue(e,"stretch","fill-available"),s,i)+e:e}break;case 5152:case 5920:return Ue(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,f,h,b,v,F){return ut+d+":"+f+F+(h?ut+d+"-span:"+(b?v:+v-+f)+F:"")+e});case 4949:if(Bt(e,s+6)===121)return Ue(e,":",":"+Ze)+e;break;case 6444:switch(Bt(e,Bt(e,14)===45?18:11)){case 120:return Ue(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Ze+(Bt(e,14)===45?"inline-":"")+"box$3$1"+Ze+"$2$3$1"+ut+"$2box$3")+e;case 100:return Ue(e,":",":"+ut)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ue(e,"scroll-","scroll-snap-")+e}return e}function vl(e,s){for(var i="",l=0;l<e.length;l++)i+=s(e[l],l,e,s)||"";return i}function Qx(e,s,i,l){switch(e.type){case Lx:if(e.children.length)break;case Mx:case zx:case rd:return e.return=e.return||e.value;case Xh:return"";case Jh:return e.return=e.value+"{"+vl(e.children,l)+"}";case _l:if(!fr(e.value=e.props.join(",")))return""}return fr(i=vl(e.children,l))?e.return=e.value+"{"+i+"}":""}function Xx(e){var s=tm(e);return function(i,l,d,f){for(var h="",b=0;b<s;b++)h+=e[b](i,l,d,f)||"";return h}}function Jx(e){return function(s){s.root||(s=s.return)&&e(s)}}function Zx(e,s,i,l){if(e.length>-1&&!e.return)switch(e.type){case rd:e.return=rm(e.value,e.length,i);return;case Jh:return vl([Ss(e,{value:Ue(e.value,"@","@"+Ze)})],l);case _l:if(e.length)return Fx(i=e.props,function(d){switch(Jr(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Io(Ss(e,{props:[Ue(d,/:(read-\w+)/,":"+Bi+"$1")]})),Io(Ss(e,{props:[d]})),Ou(e,{props:Wf(i,l)});break;case"::placeholder":Io(Ss(e,{props:[Ue(d,/:(plac\w+)/,":"+Ze+"input-$1")]})),Io(Ss(e,{props:[Ue(d,/:(plac\w+)/,":"+Bi+"$1")]})),Io(Ss(e,{props:[Ue(d,/:(plac\w+)/,ut+"input-$1")]})),Io(Ss(e,{props:[d]})),Ou(e,{props:Wf(i,l)});break}return""})}}var Bo={};function es(e,...s){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${s.length>0?` Args: ${s.join(", ")}`:""}`)}var uu,du;const Vo=typeof process<"u"&&Bo!==void 0&&(Bo.REACT_APP_SC_ATTR||Bo.SC_ATTR)||"data-styled",sm="active",om="data-styled-version",Rl="6.6.0",od=`/*!sc*/
`,Hi=typeof window<"u"&&typeof document<"u";if(!qt.createContext)throw es(19);function qf(e){if(typeof process<"u"&&Bo!==void 0){const s=Bo[e];if(s!==void 0&&s!=="")return s!=="false"}}const e0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(du=(uu=qf("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&uu!==void 0?uu:qf("SC_DISABLE_SPEEDY"))!==null&&du!==void 0?du:typeof process<"u"&&Bo!==void 0&&!1),im="sc-keyframes-",t0={};let ll=new Map,wl=new Map,cl=1;const zi=e=>{if(ll.has(e))return ll.get(e);for(;wl.has(cl);)cl++;const s=cl++;return ll.set(e,s),wl.set(s,e),s},n0=e=>wl.get(e),r0=(e,s)=>{cl=s+1,ll.set(e,s),wl.set(s,e)},id=Object.freeze([]),Go=Object.freeze({});function am(e,s,i=Go){return e.theme!==i.theme&&e.theme||s||i.theme}const s0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,o0=/(^-|-$)/g;function lm(e){return e.replace(s0,"-").replace(o0,"")}const i0=/(a)(d)/gi,Yf=e=>String.fromCharCode(e+(e>25?39:97));function ad(e){let s,i="";for(s=Math.abs(e);s>52;s=s/52|0)i=Yf(s%52)+i;return(Yf(s%52)+i).replace(i0,"$1-$2")}const Du=5381,Js=(e,s)=>{let i=s.length;for(;i;)e=33*e^s.charCodeAt(--i);return e},cm=e=>Js(Du,e);function ld(e){return ad(cm(e)>>>0)}function a0(e){return e.displayName||e.name||"Component"}function Bu(e){return typeof e=="string"&&!0}function l0(e){return Bu(e)?`styled.${e}`:`Styled(${a0(e)})`}const um=Symbol.for("react.memo"),c0=Symbol.for("react.forward_ref"),u0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},d0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},dm={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},p0={[c0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[um]:dm};function Kf(e){return("type"in(s=e)&&s.type.$$typeof)===um?dm:"$$typeof"in e?p0[e.$$typeof]:u0;var s}const f0=Object.defineProperty,h0=Object.getOwnPropertyNames,m0=Object.getOwnPropertySymbols,g0=Object.getOwnPropertyDescriptor,x0=Object.getPrototypeOf,y0=Object.prototype;function pm(e,s,i){if(typeof s!="string"){const l=x0(s);l&&l!==y0&&pm(e,l,i);const d=h0(s).concat(m0(s)),f=Kf(e),h=Kf(s);for(let b=0;b<d.length;++b){const v=d[b];if(!(v in d0||i&&i[v]||h&&v in h||f&&v in f)){const F=g0(s,v);try{f0(e,v,F)}catch{}}}}return e}function Yo(e){return typeof e=="function"}const b0=Symbol.for("react.forward_ref");function cd(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===b0&&"styledComponentId"in e}function Li(e,s){return e&&s?e+" "+s:e||s||""}function Sl(e,s){return e.join("")}function Vi(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Hu(e,s,i=!1){if(!i&&!Vi(e)&&!Array.isArray(e))return s;if(Array.isArray(s))for(let l=0;l<s.length;l++)e[l]=Hu(e[l],s[l]);else if(Vi(s))for(const l in s)e[l]=Hu(e[l],s[l]);return e}function ud(e,s){Object.defineProperty(e,"toString",{value:s})}const v0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let s=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)s+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)s-=this.groupSizes[i];return this._cGroup=e,this._cIndex=s,s}insertRules(e,s){if(e>=this.groupSizes.length){const d=this.groupSizes,f=d.length;let h=f;for(;e>=h;)if(h<<=1,h<0)throw es(16,`${e}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let b=f;b<h;b++)this.groupSizes[b]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,f=s.length;d<f;d++)this.tag.insertRule(i,s[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const s=this.groupSizes[e],i=this.indexOfGroup(e),l=i+s;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);s>0&&this._cGroup>e&&(this._cIndex-=s)}}getGroup(e){let s="";if(e>=this.length||this.groupSizes[e]===0)return s;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let f=l;f<d;f++)s+=this.tag.getRule(f)+od;return s}},w0=`style[${Vo}][${om}="${Rl}"]`,S0=new RegExp(`^${Vo}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Qf=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Uu=e=>{if(!e)return document;if(Qf(e))return e;if("getRootNode"in e){const s=e.getRootNode();if(Qf(s))return s}return document},j0=(e,s,i)=>{const l=i.split(",");let d;for(let f=0,h=l.length;f<h;f++)(d=l[f])&&e.registerName(s,d)},k0=(e,s)=>{var i;const l=((i=s.textContent)!==null&&i!==void 0?i:"").split(od),d=[];for(let f=0,h=l.length;f<h;f++){const b=l[f].trim();if(!b)continue;const v=b.match(S0);if(v){const F=0|parseInt(v[1],10),P=v[2];F!==0&&(r0(P,F),j0(e,P,v[3]),e.getTag().insertRules(F,d)),d.length=0}else d.push(b)}},pu=e=>{const i=Uu(e.options.target).querySelectorAll(w0);for(let l=0,d=i.length;l<d;l++){const f=i[l];f&&f.getAttribute(Vo)!==sm&&(k0(e,f),f.parentNode&&f.parentNode.removeChild(f))}};let ji=!1;function N0(){if(ji!==!1)return ji;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return ji=e.nonce||e.getAttribute("content")||void 0;const s=document.head.querySelector('meta[name="sc-nonce"]');if(s)return ji=s.getAttribute("content")||void 0}return ji=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const fm=(e,s)=>{if(typeof document>"u")throw es(20);const i=document.head,l=e||i,d=document.createElement("style"),f=(v=>{const F=Array.from(v.querySelectorAll(`style[${Vo}]`));return F[F.length-1]})(l),h=f!==void 0?f.nextSibling:null;d.setAttribute(Vo,sm),d.setAttribute(om,Rl);const b=s||N0();return b&&d.setAttribute("nonce",b),l.insertBefore(d,h),d},E0=class{constructor(e,s){this.element=fm(e,s),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let f=0,h=d.length;f<h;f++){const b=d[f];if(b.ownerNode===i)return b}throw es(17)})(this.element),this.length=0}insertRule(e,s){try{return this.sheet.insertRule(s,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const s=this.sheet.cssRules[e];return s&&s.cssText?s.cssText:""}},_0=class{constructor(e,s){this.element=fm(e,s),this.nodes=this.element.childNodes,this.length=0}insertRule(e,s){if(e<=this.length&&e>=0){const i=document.createTextNode(s);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Xf=Hi;const C0={isServer:!Hi,useCSSOMInjection:!e0};class qi{static registerId(s){return zi(s)}constructor(s=Go,i={},l){this.options=Object.assign(Object.assign({},C0),s),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!s.isServer,!this.server&&Hi&&Xf&&(Xf=!1,pu(this)),ud(this,()=>(d=>{const f=d.getTag(),{length:h}=f;let b="";for(let v=0;v<h;v++){const F=n0(v);if(F===void 0)continue;const P=d.names.get(F);if(P===void 0||!P.size)continue;const B=f.getGroup(v);if(B.length===0)continue;const z=Vo+".g"+v+'[id="'+F+'"]';let Z="";for(const te of P)te.length>0&&(Z+=te+",");b+=B+z+'{content:"'+Z+'"}'+od}return b})(this))}rehydrate(){!this.server&&Hi&&pu(this)}reconstructWithOptions(s,i=!0){const l=new qi(Object.assign(Object.assign({},this.options),s),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&Hi&&s.target!==this.options.target&&Uu(this.options.target)!==Uu(s.target)&&pu(l),l}allocateGSInstance(s){return this.gs[s]=(this.gs[s]||0)+1}getTag(){return this.tag||(this.tag=(s=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new E0(l,d):new _0(l,d))(this.options),new v0(s)));var s}hasNameForId(s,i){var l,d;return(d=(l=this.names.get(s))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(s,i){zi(s),s.startsWith(im)&&this.keyframeIds.add(s);const l=this.names.get(s);l?l.add(i):this.names.set(s,new Set([i]))}insertRules(s,i,l){this.registerName(s,i),this.getTag().insertRules(zi(s),l)}clearNames(s){this.names.has(s)&&this.names.get(s).clear()}clearRules(s){this.getTag().clearGroup(zi(s)),this.clearNames(s)}clearTag(){this.tag=void 0}}const hm=new WeakSet,$0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function I0(e,s){return s==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||e in $0||e.startsWith("--")?String(s).trim():s+"px"}const Xs=47;function Jf(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let s="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);s+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return s.startsWith("ms-")?"-"+s:s}const mm=Symbol.for("sc-keyframes");function R0(e){return typeof e=="object"&&e!==null&&mm in e}function gm(e){return Yo(e)&&!(e.prototype&&e.prototype.isReactComponent)}const xm=e=>e==null||e===!1||e==="",A0=Symbol.for("react.client.reference");function Zf(e){return e.$$typeof===A0}function ym(e,s){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!xm(l)&&(Array.isArray(l)&&hm.has(l)||Yo(l)?s.push(Jf(i)+":",l,";"):Vi(l)?(s.push(i+" {"),ym(l,s),s.push("}")):s.push(Jf(i)+": "+I0(i,l)+";"))}}function Ns(e,s,i,l,d=[]){if(xm(e))return d;const f=typeof e;if(f==="string")return d.push(e),d;if(f==="function"){if(Zf(e))return d;if(gm(e)&&s){const h=e(s);return Ns(h,s,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let h=0;h<e.length;h++)Ns(e[h],s,i,l,d);return d}return cd(e)?(d.push(`.${e.styledComponentId}`),d):R0(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):Zf(e)?d:Vi(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(ym(e,d),d):(d.push(e.toString()),d)}const T0=cm(Rl);class P0{constructor(s,i,l){this.rules=s,this.componentId=i,this.baseHash=Js(T0,i),this.baseStyle=l,qi.registerId(i)}generateAndInjectStyles(s,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(s,i,l):"";{let f="";for(let h=0;h<this.rules.length;h++){const b=this.rules[h];if(typeof b=="string")f+=b;else if(b)if(gm(b)){const v=b(s);typeof v=="string"?f+=v:v!=null&&v!==!1&&(f+=Sl(Ns(v,s,i,l)))}else f+=Sl(Ns(b,s,i,l))}if(f){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+f:f;let b=this.dynamicNameCache.get(h);if(!b){if(b=ad(Js(Js(this.baseHash,l.hash),f)>>>0),this.dynamicNameCache.size>=200){const v=this.dynamicNameCache.keys().next().value;v!==void 0&&this.dynamicNameCache.delete(v)}this.dynamicNameCache.set(h,b)}if(!i.hasNameForId(this.componentId,b)){const v=l(f,"."+b,void 0,this.componentId);i.insertRules(this.componentId,b,v)}d=Li(d,b)}}return d}}const M0=/&/g;function bm(e,s){let i=0;for(;--s>=0&&e.charCodeAt(s)===92;)i++;return!(1&~i)}function fu(e){const s=e.length;let i="",l=0,d=0,f=0,h=!1,b=!1;for(let v=0;v<s;v++){const F=e.charCodeAt(v);if(f!==0||h||F!==Xs||e.charCodeAt(v+1)!==42)if(h)F===42&&e.charCodeAt(v+1)===Xs&&(h=!1,v++);else if(F!==34&&F!==39||bm(e,v)){if(f===0)if(F===123)d++;else if(F===125){if(d--,d<0){b=!0;let P=v+1;for(;P<s;){const B=e.charCodeAt(P);if(B===59||B===10)break;P++}P<s&&e.charCodeAt(P)===59&&P++,d=0,v=P-1,l=P;continue}d===0&&(i+=e.substring(l,v+1),l=v+1)}else F===59&&d===0&&(i+=e.substring(l,v+1),l=v+1)}else f===0?f=F:f===F&&(f=0);else h=!0,v++}return b||d!==0||f!==0?(l<s&&d===0&&f===0&&(i+=e.substring(l)),i):e}function vm(e,s){const i=s+" ",l=","+i;for(let d=0;d<e.length;d++){const f=e[d];if(f.type==="rule"){f.value=(i+f.value).replaceAll(",",l);const h=f.props,b=[];for(let v=0;v<h.length;v++)b[v]=i+h[v];f.props=b}Array.isArray(f.children)&&f.type!=="@keyframes"&&vm(f.children,s)}return e}function z0({options:e=Go,plugins:s=id}=Go){let i,l,d;const f=(z,Z,te)=>te.startsWith(l)&&te.endsWith(l)&&te.replaceAll(l,"").length>0?`.${i}`:z,h=s.slice();h.push(z=>{z.type===_l&&z.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),z.props[0]=z.props[0].replace(M0,l).replace(d,f))}),e.prefix&&h.push(Zx),h.push(Qx);let b=[];const v=Xx(h.concat(Jx(z=>b.push(z)))),F=(z,Z="",te="",ne="&")=>{i=ne,l=Z,d=void 0;const L=(function(E){const I=E.indexOf("//")!==-1,oe=E.indexOf("}")!==-1;if(!I&&!oe)return E;if(!I)return fu(E);const q=E.length;let ce="",Y=0,ye=0,m=0,Fe=0,Ee=0,me=!1;for(;ye<q;){const G=E.charCodeAt(ye);if(G!==34&&G!==39||bm(E,ye))if(m===0)if(G===Xs&&ye+1<q&&E.charCodeAt(ye+1)===42){for(ye+=2;ye+1<q&&(E.charCodeAt(ye)!==42||E.charCodeAt(ye+1)!==Xs);)ye++;ye+=2}else if(G!==40)if(G!==41)if(Fe>0)ye++;else if(G===42&&ye+1<q&&E.charCodeAt(ye+1)===Xs)ce+=E.substring(Y,ye),ye+=2,Y=ye,me=!0;else if(G===Xs&&ye+1<q&&E.charCodeAt(ye+1)===Xs){for(ce+=E.substring(Y,ye);ye<q&&E.charCodeAt(ye)!==10;)ye++;Y=ye,me=!0}else G===123?Ee++:G===125&&Ee--,ye++;else Fe>0&&Fe--,ye++;else Fe++,ye++;else ye++;else m===0?m=G:m===G&&(m=0),ye++}return me?(Y<q&&(ce+=E.substring(Y)),Ee===0?ce:fu(ce)):Ee===0?E:fu(E)})(z);let U=Yx(te||Z?te+" "+Z+" { "+L+" }":L);return e.namespace&&(U=vm(U,e.namespace)),b=[],vl(U,v),b},P=e;let B=Du;for(let z=0;z<s.length;z++)s[z].name||es(15),B=Js(B,s[z].name);return P!=null&&P.namespace&&(B=Js(B,P.namespace)),P!=null&&P.prefix&&(B=Js(B,"p")),F.hash=B!==Du?B.toString():"",F}const L0=new qi,Wu=z0(),wm=qt.createContext({shouldForwardProp:void 0,styleSheet:L0,stylis:Wu,stylisPlugins:void 0});wm.Consumer;function Sm(){return qt.useContext(wm)}const Gi=qt.createContext(void 0);Gi.Consumer;function ul(e){const s=qt.useContext(Gi),i=qt.useMemo(()=>(function(l,d){if(!l)throw es(14);if(Yo(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw es(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,s),[e.theme,s]);return e.children?qt.createElement(Gi.Provider,{value:i},e.children):null}const hu={};function O0(e,s){const i=typeof e!="string"?"sc":lm(e);hu[i]=(hu[i]||0)+1;const l=i+"-"+ld(Rl+i+hu[i]);return s?s+"-"+l:l}function F0(e,s,i){const l=cd(e),d=e,f=!Bu(e),{attrs:h=id,componentId:b=O0(s.displayName,s.parentComponentId),displayName:v=l0(e)}=s,F=s.displayName&&s.componentId?lm(s.displayName)+"-"+s.componentId:s.componentId||b,P=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:B}=s;if(l&&d.shouldForwardProp){const ne=d.shouldForwardProp;if(s.shouldForwardProp){const L=s.shouldForwardProp;B=(U,E)=>ne(U,E)&&L(U,E)}else B=ne}const z=new P0(i,F,l?d.componentStyle:void 0);function Z(ne,L){return(function(U,E,I){const{attrs:oe,componentStyle:q,defaultProps:ce,foldedComponentIds:Y,styledComponentId:ye,target:m}=U,Fe=qt.useContext(Gi),Ee=Sm(),me=U.shouldForwardProp||Ee.shouldForwardProp,G=am(E,Fe,ce)||Go,[se,Re]=(function(x,T,we){const le=Object.assign(Object.assign({},T),{className:void 0,theme:we});let Ae=null;const fe=x.length>1;for(let pe=0;pe<x.length;pe++){const ge=x[pe],Pe=Yo(ge)?ge(fe?Object.assign({},le):le):ge;for(const $ in Pe)$==="className"?le.className=Li(le.className,Pe[$]):$==="style"?le.style=Object.assign(Object.assign({},le.style),Pe[$]):Pe[$]===void 0?$ in le&&(le[$]!==void 0&&(Ae||(Ae=[])).push($),le[$]=void 0):le[$]=Pe[$]}return"className"in T&&typeof T.className=="string"&&(le.className=Li(le.className,T.className)),[le,Ae]})(oe,E,G),De=q.generateAndInjectStyles(se,Ee.styleSheet,Ee.stylis),Ne=se.as||m,R=Bu(Ne),D=(function(x,T,we,le,Ae,fe){const pe={};for(const ge in x)ge[0]==="$"||ge==="as"||ge==="theme"&&x.theme===we||(ge==="forwardedAs"?x.forwardedAs!==void 0&&(pe.as=x.forwardedAs):x[ge]===void 0?ge==="className"||Ae||fe!==null&&fe.indexOf(ge)!==-1||le&&!le(ge,T)||(pe[ge]=void 0):le&&!le(ge,T)||(pe[ge]=x[ge]));return pe})(se,Ne,G,me,R,Re);let K=Li(Y,ye);return De&&(K+=" "+De),se.className&&(K+=" "+se.className),D[R&&Ne.includes("-")?"class":"className"]=K,I&&(D.ref=I),j.createElement(Ne,D)})(te,ne,L)}Z.displayName=v;let te=qt.forwardRef(Z);return te.attrs=P,te.componentStyle=z,te.displayName=v,te.shouldForwardProp=B,te.foldedComponentIds=l?Li(d.foldedComponentIds,d.styledComponentId):"",te.styledComponentId=F,te.target=l?d.target:e,Object.defineProperty(te,"defaultProps",{get(){return this._foldedDefaultProps},set(ne){this._foldedDefaultProps=l?(function(L,...U){for(const E of U)Hu(L,E,!0);return L})({},d.defaultProps,ne):ne}}),ud(te,()=>`.${te.styledComponentId}`),f&&pm(te,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),te}var D0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function eh(e,s){const i=[e[0]];for(let l=0,d=s.length;l<d;l+=1)i.push(s[l],e[l+1]);return i}const th=e=>(hm.add(e),e);function dd(e,...s){if(Yo(e)||Vi(e))return th(Ns(eh(id,[e,...s])));const i=e;return s.length===0&&i.length===1&&typeof i[0]=="string"?Ns(i):th(Ns(eh(i,s)))}function Vu(e,s,i=Go){if(!s)throw es(1,s);const l=(d,...f)=>e(s,i,dd(d,...f));return l.attrs=d=>Vu(e,s,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>Vu(e,s,Object.assign(Object.assign({},i),d)),l}const jm=e=>Vu(F0,e),N=jm;D0.forEach(e=>{N[e]=jm(e)});class B0{constructor(s,i){this.instanceRules=new Map,this.rules=s,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const f=l[d];if(Yo(f)&&!cd(f))return!1}return!0})(s),qi.registerId(this.componentId)}removeStyles(s,i){this.instanceRules.delete(s),this.rebuildGroup(i)}renderStyles(s,i,l,d){const f=this.componentId;if(this.isStatic){if(l.hasNameForId(f,f+s))this.instanceRules.has(s)||this.computeRules(s,i,l,d);else{const b=this.computeRules(s,i,l,d);l.insertRules(f,b.name,b.rules)}return}const h=this.instanceRules.get(s);if(this.computeRules(s,i,l,d),!l.server&&h){const b=h.rules,v=this.instanceRules.get(s).rules;if(b.length===v.length){let F=!0;for(let P=0;P<b.length;P++)if(b[P]!==v[P]){F=!1;break}if(F)return}}this.rebuildGroup(l)}computeRules(s,i,l,d){const f=Sl(Ns(this.rules,i,l,d)),h={name:this.componentId+s,rules:d(f,"")};return this.instanceRules.set(s,h),h}rebuildGroup(s){const i=this.componentId;s.clearRules(i);for(const l of this.instanceRules.values())s.insertRules(i,l.name,l.rules)}}function H0(e,...s){const i=dd(e,...s),l=`sc-global-${ld(JSON.stringify(i))}`,d=new B0(i,l),f=b=>{const v=Sm(),F=qt.useContext(Gi);let P;{const B=qt.useRef(null);B.current===null&&(B.current=v.styleSheet.allocateGSInstance(l)),P=B.current}v.styleSheet.server&&h(P,b,v.styleSheet,F,v.stylis);{const B=d.isStatic?[P,v.styleSheet,d]:[P,b,v.styleSheet,F,v.stylis,d],z=qt.useRef(d);qt.useLayoutEffect(()=>{v.styleSheet.server||(z.current!==d&&(v.styleSheet.clearRules(l),z.current=d),h(P,b,v.styleSheet,F,v.stylis))},B),qt.useLayoutEffect(()=>()=>{v.styleSheet.server||d.removeStyles(P,v.styleSheet)},[P,v.styleSheet,d])}return v.styleSheet.server&&d.instanceRules.delete(P),null};function h(b,v,F,P,B){if(d.isStatic)d.renderStyles(b,t0,F,B);else{const z=Object.assign(Object.assign({},v),{theme:am(v,P,f.defaultProps)});d.renderStyles(b,z,F,B)}}return qt.memo(f)}var km;class U0{constructor(s,i){this[km]=!0,this.inject=(l,d=Wu)=>{const f=this.getName(d);if(!l.hasNameForId(this.id,f)){const h=d(this.rules,f,"@keyframes");l.insertRules(this.id,f,h)}},this.name=s,this.id=im+s,this.rules=i,zi(this.id),ud(this,()=>{throw es(12,String(this.name))})}getName(s=Wu){return s.hash?this.name+ad(+s.hash>>>0):this.name}}function Yi(e,...s){const i=Sl(dd(e,...s)),l=ld(i);return new U0(l,i)}km=mm;const de={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},W0={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function pd(e,s="2.3.0"){if(!e||typeof e!="string")return!1;const i=f=>{const h=String(f).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=i(e),d=i(s);if(!l||!d)return!1;for(let f=0;f<3;f+=1){if(l[f]<d[f])return!0;if(l[f]>d[f])return!1}return!1}function he(e){if(!e||typeof e!="string")return e||"";if(!e.includes("Ã")&&!e.includes("Â"))return e;try{const s=new Uint8Array(e.length);for(let l=0;l<e.length;l++)s[l]=e.charCodeAt(l)&255;const i=new TextDecoder("utf-8",{fatal:!1}).decode(s);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const dl=H0`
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
`,Rr=Object.create(null);Rr.open="0";Rr.close="1";Rr.ping="2";Rr.pong="3";Rr.message="4";Rr.upgrade="5";Rr.noop="6";const pl=Object.create(null);Object.keys(Rr).forEach(e=>{pl[Rr[e]]=e});const Gu={type:"error",data:"parser error"},Nm=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Em=typeof ArrayBuffer=="function",_m=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,fd=({type:e,data:s},i,l)=>Nm&&s instanceof Blob?i?l(s):nh(s,l):Em&&(s instanceof ArrayBuffer||_m(s))?i?l(s):nh(new Blob([s]),l):l(Rr[e]+(s||"")),nh=(e,s)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];s("b"+(l||""))},i.readAsDataURL(e)};function rh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let mu;function V0(e,s){if(Nm&&e.data instanceof Blob)return e.data.arrayBuffer().then(rh).then(s);if(Em&&(e.data instanceof ArrayBuffer||_m(e.data)))return s(rh(e.data));fd(e,!1,i=>{mu||(mu=new TextEncoder),s(mu.encode(i))})}const sh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Oi=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<sh.length;e++)Oi[sh.charCodeAt(e)]=e;const G0=e=>{let s=e.length*.75,i=e.length,l,d=0,f,h,b,v;e[e.length-1]==="="&&(s--,e[e.length-2]==="="&&s--);const F=new ArrayBuffer(s),P=new Uint8Array(F);for(l=0;l<i;l+=4)f=Oi[e.charCodeAt(l)],h=Oi[e.charCodeAt(l+1)],b=Oi[e.charCodeAt(l+2)],v=Oi[e.charCodeAt(l+3)],P[d++]=f<<2|h>>4,P[d++]=(h&15)<<4|b>>2,P[d++]=(b&3)<<6|v&63;return F},q0=typeof ArrayBuffer=="function",hd=(e,s)=>{if(typeof e!="string")return{type:"message",data:Cm(e,s)};const i=e.charAt(0);return i==="b"?{type:"message",data:Y0(e.substring(1),s)}:pl[i]?e.length>1?{type:pl[i],data:e.substring(1)}:{type:pl[i]}:Gu},Y0=(e,s)=>{if(q0){const i=G0(e);return Cm(i,s)}else return{base64:!0,data:e}},Cm=(e,s)=>{switch(s){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},$m="",K0=(e,s)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((f,h)=>{fd(f,!1,b=>{l[h]=b,++d===i&&s(l.join($m))})})},Q0=(e,s)=>{const i=e.split($m),l=[];for(let d=0;d<i.length;d++){const f=hd(i[d],s);if(l.push(f),f.type==="error")break}return l};function X0(){return new TransformStream({transform(e,s){V0(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const f=new DataView(d.buffer);f.setUint8(0,126),f.setUint16(1,l)}else{d=new Uint8Array(9);const f=new DataView(d.buffer);f.setUint8(0,127),f.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),s.enqueue(d),s.enqueue(i)})}})}let gu;function Ya(e){return e.reduce((s,i)=>s+i.length,0)}function Ka(e,s){if(e[0].length===s)return e.shift();const i=new Uint8Array(s);let l=0;for(let d=0;d<s;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function J0(e,s){gu||(gu=new TextDecoder);const i=[];let l=0,d=-1,f=!1;return new TransformStream({transform(h,b){for(i.push(h);;){if(l===0){if(Ya(i)<1)break;const v=Ka(i,1);f=(v[0]&128)===128,d=v[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(Ya(i)<2)break;const v=Ka(i,2);d=new DataView(v.buffer,v.byteOffset,v.length).getUint16(0),l=3}else if(l===2){if(Ya(i)<8)break;const v=Ka(i,8),F=new DataView(v.buffer,v.byteOffset,v.length),P=F.getUint32(0);if(P>Math.pow(2,21)-1){b.enqueue(Gu);break}d=P*Math.pow(2,32)+F.getUint32(4),l=3}else{if(Ya(i)<d)break;const v=Ka(i,d);b.enqueue(hd(f?v:gu.decode(v),s)),l=0}if(d===0||d>e){b.enqueue(Gu);break}}}})}const Im=4;function It(e){if(e)return Z0(e)}function Z0(e){for(var s in It.prototype)e[s]=It.prototype[s];return e}It.prototype.on=It.prototype.addEventListener=function(e,s){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(s),this};It.prototype.once=function(e,s){function i(){this.off(e,i),s.apply(this,arguments)}return i.fn=s,this.on(e,i),this};It.prototype.off=It.prototype.removeListener=It.prototype.removeAllListeners=It.prototype.removeEventListener=function(e,s){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===s||l.fn===s){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};It.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var s=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)s[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,s)}return this};It.prototype.emitReserved=It.prototype.emit;It.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};It.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Al=typeof Promise=="function"&&typeof Promise.resolve=="function"?s=>Promise.resolve().then(s):(s,i)=>i(s,0),Qn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),ey="arraybuffer";function Rm(e,...s){return s.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const ty=Qn.setTimeout,ny=Qn.clearTimeout;function Tl(e,s){s.useNativeTimers?(e.setTimeoutFn=ty.bind(Qn),e.clearTimeoutFn=ny.bind(Qn)):(e.setTimeoutFn=Qn.setTimeout.bind(Qn),e.clearTimeoutFn=Qn.clearTimeout.bind(Qn))}const ry=1.33;function sy(e){return typeof e=="string"?oy(e):Math.ceil((e.byteLength||e.size)*ry)}function oy(e){let s=0,i=0;for(let l=0,d=e.length;l<d;l++)s=e.charCodeAt(l),s<128?i+=1:s<2048?i+=2:s<55296||s>=57344?i+=3:(l++,i+=4);return i}function Am(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function iy(e){let s="";for(let i in e)e.hasOwnProperty(i)&&(s.length&&(s+="&"),s+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return s}function ay(e){let s={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let f=i[l].split("=");s[decodeURIComponent(f[0])]=decodeURIComponent(f[1])}return s}class ly extends Error{constructor(s,i,l){super(s),this.description=i,this.context=l,this.type="TransportError"}}class md extends It{constructor(s){super(),this.writable=!1,Tl(this,s),this.opts=s,this.query=s.query,this.socket=s.socket,this.supportsBinary=!s.forceBase64}onError(s,i,l){return super.emitReserved("error",new ly(s,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(s){this.readyState==="open"&&this.write(s)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(s){const i=hd(s,this.socket.binaryType);this.onPacket(i)}onPacket(s){super.emitReserved("packet",s)}onClose(s){this.readyState="closed",super.emitReserved("close",s)}pause(s){}createUri(s,i={}){return s+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const s=this.opts.hostname;return s.indexOf(":")===-1?s:"["+s+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(s){const i=iy(s);return i.length?"?"+i:""}}class cy extends md{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(s){this.readyState="pausing";const i=()=>{this.readyState="paused",s()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(s){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};Q0(s,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const s=()=>{this.write([{type:"close"}])};this.readyState==="open"?s():this.once("open",s)}write(s){this.writable=!1,K0(s,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const s=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=Am()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(s,i)}}let Tm=!1;try{Tm=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const uy=Tm;function dy(){}class py extends cy{constructor(s){if(super(s),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&s.hostname!==location.hostname||l!==s.port}}doWrite(s,i){const l=this.request({method:"POST",data:s});l.on("success",i),l.on("error",(d,f)=>{this.onError("xhr post error",d,f)})}doPoll(){const s=this.request();s.on("data",this.onData.bind(this)),s.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=s}}class Ir extends It{constructor(s,i,l){super(),this.createRequest=s,Tl(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var s;const i=Rm(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(s=this._opts.cookieJar)===null||s===void 0||s.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Ir.requestsCount++,Ir.requests[this._index]=this)}_onError(s){this.emitReserved("error",s,this._xhr),this._cleanup(!0)}_cleanup(s){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=dy,s)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Ir.requests[this._index],this._xhr=null}}_onLoad(){const s=this._xhr.responseText;s!==null&&(this.emitReserved("data",s),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Ir.requestsCount=0;Ir.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",oh);else if(typeof addEventListener=="function"){const e="onpagehide"in Qn?"pagehide":"unload";addEventListener(e,oh,!1)}}function oh(){for(let e in Ir.requests)Ir.requests.hasOwnProperty(e)&&Ir.requests[e].abort()}const fy=(function(){const e=Pm({xdomain:!1});return e&&e.responseType!==null})();class hy extends py{constructor(s){super(s);const i=s&&s.forceBase64;this.supportsBinary=fy&&!i}request(s={}){return Object.assign(s,{xd:this.xd},this.opts),new Ir(Pm,this.uri(),s)}}function Pm(e){const s=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!s||uy))return new XMLHttpRequest}catch{}if(!s)try{return new Qn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Mm=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class my extends md{get name(){return"websocket"}doOpen(){const s=this.uri(),i=this.opts.protocols,l=Mm?{}:Rm(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(s,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=s=>this.onClose({description:"websocket connection closed",context:s}),this.ws.onmessage=s=>this.onData(s.data),this.ws.onerror=s=>this.onError("websocket error",s)}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;fd(l,this.supportsBinary,f=>{try{this.doWrite(l,f)}catch{}d&&Al(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const s=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=Am()),this.supportsBinary||(i.b64=1),this.createUri(s,i)}}const xu=Qn.WebSocket||Qn.MozWebSocket;class gy extends my{createSocket(s,i,l){return Mm?new xu(s,i,l):i?new xu(s,i):new xu(s)}doWrite(s,i){this.ws.send(i)}}class xy extends md{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(s){return this.emitReserved("error",s)}this._transport.closed.then(()=>{this.onClose()}).catch(s=>{this.onError("webtransport error",s)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(s=>{const i=J0(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=s.readable.pipeThrough(i).getReader(),d=X0();d.readable.pipeTo(s.writable),this._writer=d.writable.getWriter();const f=()=>{l.read().then(({done:b,value:v})=>{b||(this.onPacket(v),f())}).catch(b=>{})};f();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;this._writer.write(l).then(()=>{d&&Al(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var s;(s=this._transport)===null||s===void 0||s.close()}}const yy={websocket:gy,webtransport:xy,polling:hy},by=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,vy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function qu(e){if(e.length>8e3)throw"URI too long";const s=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=by.exec(e||""),f={},h=14;for(;h--;)f[vy[h]]=d[h]||"";return i!=-1&&l!=-1&&(f.source=s,f.host=f.host.substring(1,f.host.length-1).replace(/;/g,":"),f.authority=f.authority.replace("[","").replace("]","").replace(/;/g,":"),f.ipv6uri=!0),f.pathNames=wy(f,f.path),f.queryKey=Sy(f,f.query),f}function wy(e,s){const i=/\/{2,9}/g,l=s.replace(i,"/").split("/");return(s.slice(0,1)=="/"||s.length===0)&&l.splice(0,1),s.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Sy(e,s){const i={};return s.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,f){d&&(i[d]=f)}),i}const Yu=typeof addEventListener=="function"&&typeof removeEventListener=="function",fl=[];Yu&&addEventListener("offline",()=>{fl.forEach(e=>e())},!1);let zm=class Oo extends It{constructor(s,i={}){var l,d;if(super(),this.binaryType=ey,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,s&&typeof s=="object"&&(i=s,s=null),s){const f=qu(s);i.hostname=f.host,i.secure=f.protocol==="https"||f.protocol==="wss",i.port=f.port,f.query&&(i.query=f.query)}else i.host&&(i.hostname=qu(i.host).host);if(Tl(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(f=>{const h=f.prototype.name;this.transports.push(h),this._transportsByName[h]=f})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=yy),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=ay(this.opts.query)),Yu&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},fl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(s){const i=Object.assign({},this.opts.query);i.EIO=Im,i.transport=s,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[s]);return new this._transportsByName[s](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const s=this.opts.rememberUpgrade&&Oo.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(s);i.open(),this.setTransport(i)}setTransport(s){this.transport&&this.transport.removeAllListeners(),this.transport=s,s.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(s){let i=this.createTransport(s),l=!1;Oo.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",B=>{if(!l)if(B.type==="pong"&&B.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;Oo.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(P(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const z=new Error("probe error");z.transport=i.name,this.emitReserved("upgradeError",z)}}))};function f(){l||(l=!0,P(),i.close(),i=null)}const h=B=>{const z=new Error("probe error: "+B);z.transport=i.name,f(),this.emitReserved("upgradeError",z)};function b(){h("transport closed")}function v(){h("socket closed")}function F(B){i&&B.name!==i.name&&f()}const P=()=>{i.removeListener("open",d),i.removeListener("error",h),i.removeListener("close",b),this.off("close",v),this.off("upgrading",F)};i.once("open",d),i.once("error",h),i.once("close",b),this.once("close",v),this.once("upgrading",F),this._upgrades.indexOf("webtransport")!==-1&&s!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",Oo.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let s=0;s<this._upgrades.length;s++)this._probe(this._upgrades[s])}_onPacket(s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",s),this.emitReserved("heartbeat"),s.type){case"open":this.onHandshake(JSON.parse(s.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=s.data,this._onError(i);break;case"message":this.emitReserved("data",s.data),this.emitReserved("message",s.data);break}}onHandshake(s){this.emitReserved("handshake",s),this.id=s.sid,this.transport.query.sid=s.sid,this._upgrades=this._filterUpgrades(s.upgrades),this._pingInterval=s.pingInterval,this._pingTimeout=s.pingTimeout,this._maxPayload=s.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const s=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+s,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},s),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const s=this._getWritablePackets();this.transport.send(s),this._prevBufferLen=s.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=sy(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const s=Date.now()>this._pingTimeoutTime;return s&&(this._pingTimeoutTime=0,Al(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),s}write(s,i,l){return this._sendPacket("message",s,i,l),this}send(s,i,l){return this._sendPacket("message",s,i,l),this}_sendPacket(s,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const f={type:s,data:i,options:l};this.emitReserved("packetCreate",f),this.writeBuffer.push(f),d&&this.once("flush",d),this.flush()}close(){const s=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),s()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():s()}):this.upgrading?l():s()),this}_onError(s){if(Oo.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",s),this._onClose("transport error",s)}_onClose(s,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Yu&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=fl.indexOf(this._offlineEventListener);l!==-1&&fl.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",s,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(s){const i=[];for(let l=0;l<s.length;l++)~this.transports.indexOf(s[l])&&i.push(s[l]);return i}};zm.protocol=Im;function jy(e,s="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=qu(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const f=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+f+":"+l.port+s,l.href=l.protocol+"://"+f+(i&&i.port===l.port?"":":"+l.port),l}const ky=typeof ArrayBuffer=="function",Ny=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Lm=Object.prototype.toString,Ey=typeof Blob=="function"||typeof Blob<"u"&&Lm.call(Blob)==="[object BlobConstructor]",_y=typeof File=="function"||typeof File<"u"&&Lm.call(File)==="[object FileConstructor]";function gd(e){return ky&&(e instanceof ArrayBuffer||Ny(e))||Ey&&e instanceof Blob||_y&&e instanceof File}function hl(e,s){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(hl(e[i]))return!0;return!1}if(gd(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return hl(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&hl(e[i]))return!0;return!1}function Cy(e){const s=[],i=e.data,l=e;return l.data=ml(i,s),l.attachments=s.length,{packet:l,buffers:s}}function ml(e,s,i){if(!e)return e;if(gd(e)){const l={_placeholder:!0,num:s.length};return s.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=ml(e[d],s);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return ml(e.toJSON(),s,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=ml(e[d],s));return l}return e}function $y(e,s){return e.data=Ku(e.data,s),delete e.attachments,e}function Ku(e,s){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<s.length)return s[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=Ku(e[i],s);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=Ku(e[i],s));return e}const Iy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Ke;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(Ke||(Ke={}));class Ry{constructor(s){this.replacer=s}encode(s){return(s.type===Ke.EVENT||s.type===Ke.ACK)&&hl(s)?this.encodeAsBinary({type:s.type===Ke.EVENT?Ke.BINARY_EVENT:Ke.BINARY_ACK,nsp:s.nsp,data:s.data,id:s.id}):[this.encodeAsString(s)]}encodeAsString(s){let i=""+s.type;return(s.type===Ke.BINARY_EVENT||s.type===Ke.BINARY_ACK)&&(i+=s.attachments+"-"),s.nsp&&s.nsp!=="/"&&(i+=s.nsp+","),s.id!=null&&(i+=s.id),s.data!=null&&(i+=JSON.stringify(s.data,this.replacer)),i}encodeAsBinary(s){const i=Cy(s),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class xd extends It{constructor(s){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof s=="function"?{reviver:s}:s)}add(s){let i;if(typeof s=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(s);const l=i.type===Ke.BINARY_EVENT;l||i.type===Ke.BINARY_ACK?(i.type=l?Ke.EVENT:Ke.ACK,this.reconstructor=new Ay(i)):super.emitReserved("decoded",i)}else if(gd(s)||s.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(s),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+s)}decodeString(s){let i=0;const l={type:Number(s.charAt(0))};if(Ke[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Ke.BINARY_EVENT||l.type===Ke.BINARY_ACK){const f=i+1;for(;s.charAt(++i)!=="-"&&i!=s.length;);const h=s.substring(f,i);if(h!=Number(h)||s.charAt(i)!=="-")throw new Error("Illegal attachments");const b=Number(h);if(!Ty(b)||b<1)throw new Error("Illegal attachments");if(b>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=b}if(s.charAt(i+1)==="/"){const f=i+1;for(;++i&&!(s.charAt(i)===","||i===s.length););l.nsp=s.substring(f,i)}else l.nsp="/";const d=s.charAt(i+1);if(d!==""&&Number(d)==d){const f=i+1;for(;++i;){const h=s.charAt(i);if(h==null||Number(h)!=h){--i;break}if(i===s.length)break}l.id=Number(s.substring(f,i+1))}if(s.charAt(++i)){const f=this.tryParse(s.substr(i));if(xd.isPayloadValid(l.type,f))l.data=f;else throw new Error("invalid payload")}return l}tryParse(s){try{return JSON.parse(s,this.opts.reviver)}catch{return!1}}static isPayloadValid(s,i){switch(s){case Ke.CONNECT:return ih(i);case Ke.DISCONNECT:return i===void 0;case Ke.CONNECT_ERROR:return typeof i=="string"||ih(i);case Ke.EVENT:case Ke.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Iy.indexOf(i[0])===-1);case Ke.ACK:case Ke.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Ay{constructor(s){this.packet=s,this.buffers=[],this.reconPack=s}takeBinaryData(s){if(this.buffers.push(s),this.buffers.length===this.reconPack.attachments){const i=$y(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Ty=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function ih(e){return Object.prototype.toString.call(e)==="[object Object]"}const Py=Object.freeze(Object.defineProperty({__proto__:null,Decoder:xd,Encoder:Ry,get PacketType(){return Ke}},Symbol.toStringTag,{value:"Module"}));function hr(e,s,i){return e.on(s,i),function(){e.off(s,i)}}const My=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Om extends It{constructor(s,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=s,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const s=this.io;this.subs=[hr(s,"open",this.onopen.bind(this)),hr(s,"packet",this.onpacket.bind(this)),hr(s,"error",this.onerror.bind(this)),hr(s,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...s){return s.unshift("message"),this.emit.apply(this,s),this}emit(s,...i){var l,d,f;if(My.hasOwnProperty(s))throw new Error('"'+s.toString()+'" is a reserved event name');if(i.unshift(s),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const h={type:Ke.EVENT,data:i};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const P=this.ids++,B=i.pop();this._registerAckCallback(P,B),h.id=P}const b=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,v=this.connected&&!(!((f=this.io.engine)===null||f===void 0)&&f._hasPingExpired());return this.flags.volatile&&!b||(v?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(s,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[s]=i;return}const f=this.io.setTimeoutFn(()=>{delete this.acks[s];for(let b=0;b<this.sendBuffer.length;b++)this.sendBuffer[b].id===s&&this.sendBuffer.splice(b,1);i.call(this,new Error("operation has timed out"))},d),h=(...b)=>{this.io.clearTimeoutFn(f),i.apply(this,b)};h.withError=!0,this.acks[s]=h}emitWithAck(s,...i){return new Promise((l,d)=>{const f=(h,b)=>h?d(h):l(b);f.withError=!0,i.push(f),this.emit(s,...i)})}_addToQueue(s){let i;typeof s[s.length-1]=="function"&&(i=s.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:s,flags:Object.assign({fromQueue:!0},this.flags)};s.push((d,...f)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...f)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(s=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!s||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(s){s.nsp=this.nsp,this.io._packet(s)}onopen(){typeof this.auth=="function"?this.auth(s=>{this._sendConnectPacket(s)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(s){this.packet({type:Ke.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},s):s})}onerror(s){this.connected||this.emitReserved("connect_error",s)}onclose(s,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",s,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(s=>{if(!this.sendBuffer.some(l=>String(l.id)===s)){const l=this.acks[s];delete this.acks[s],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(s){if(s.nsp===this.nsp)switch(s.type){case Ke.CONNECT:s.data&&s.data.sid?this.onconnect(s.data.sid,s.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Ke.EVENT:case Ke.BINARY_EVENT:this.onevent(s);break;case Ke.ACK:case Ke.BINARY_ACK:this.onack(s);break;case Ke.DISCONNECT:this.ondisconnect();break;case Ke.CONNECT_ERROR:this.destroy();const l=new Error(s.data.message);l.data=s.data.data,this.emitReserved("connect_error",l);break}}onevent(s){const i=s.data||[];s.id!=null&&i.push(this.ack(s.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(s){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,s)}super.emit.apply(this,s),this._pid&&s.length&&typeof s[s.length-1]=="string"&&(this._lastOffset=s[s.length-1])}ack(s){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:Ke.ACK,id:s,data:d}))}}onack(s){const i=this.acks[s.id];typeof i=="function"&&(delete this.acks[s.id],i.withError&&s.data.unshift(null),i.apply(this,s.data))}onconnect(s,i){this.id=s,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(s=>this.emitEvent(s)),this.receiveBuffer=[],this.sendBuffer.forEach(s=>{this.notifyOutgoingListeners(s),this.packet(s)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(s=>s()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Ke.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(s){return this.flags.compress=s,this}get volatile(){return this.flags.volatile=!0,this}timeout(s){return this.flags.timeout=s,this}onAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(s),this}prependAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(s),this}offAny(s){if(!this._anyListeners)return this;if(s){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(s),this}prependAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(s),this}offAnyOutgoing(s){if(!this._anyOutgoingListeners)return this;if(s){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(s){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,s.data)}}}function Ko(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}Ko.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var s=Math.random(),i=Math.floor(s*this.jitter*e);e=(Math.floor(s*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};Ko.prototype.reset=function(){this.attempts=0};Ko.prototype.setMin=function(e){this.ms=e};Ko.prototype.setMax=function(e){this.max=e};Ko.prototype.setJitter=function(e){this.jitter=e};class Qu extends It{constructor(s,i){var l;super(),this.nsps={},this.subs=[],s&&typeof s=="object"&&(i=s,s=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,Tl(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new Ko({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=s;const d=i.parser||Py;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(s){return arguments.length?(this._reconnection=!!s,s||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(s){return s===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=s,this)}reconnectionDelay(s){var i;return s===void 0?this._reconnectionDelay:(this._reconnectionDelay=s,(i=this.backoff)===null||i===void 0||i.setMin(s),this)}randomizationFactor(s){var i;return s===void 0?this._randomizationFactor:(this._randomizationFactor=s,(i=this.backoff)===null||i===void 0||i.setJitter(s),this)}reconnectionDelayMax(s){var i;return s===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=s,(i=this.backoff)===null||i===void 0||i.setMax(s),this)}timeout(s){return arguments.length?(this._timeout=s,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(s){if(~this._readyState.indexOf("open"))return this;this.engine=new zm(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=hr(i,"open",function(){l.onopen(),s&&s()}),f=b=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",b),s?s(b):this.maybeReconnectOnOpen()},h=hr(i,"error",f);if(this._timeout!==!1){const b=this._timeout,v=this.setTimeoutFn(()=>{d(),f(new Error("timeout")),i.close()},b);this.opts.autoUnref&&v.unref(),this.subs.push(()=>{this.clearTimeoutFn(v)})}return this.subs.push(d),this.subs.push(h),this}connect(s){return this.open(s)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const s=this.engine;this.subs.push(hr(s,"ping",this.onping.bind(this)),hr(s,"data",this.ondata.bind(this)),hr(s,"error",this.onerror.bind(this)),hr(s,"close",this.onclose.bind(this)),hr(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(s){try{this.decoder.add(s)}catch(i){this.onclose("parse error",i)}}ondecoded(s){Al(()=>{this.emitReserved("packet",s)},this.setTimeoutFn)}onerror(s){this.emitReserved("error",s)}socket(s,i){let l=this.nsps[s];return l?this._autoConnect&&!l.active&&l.connect():(l=new Om(this,s,i),this.nsps[s]=l),l}_destroy(s){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(s){const i=this.encoder.encode(s);for(let l=0;l<i.length;l++)this.engine.write(i[l],s.options)}cleanup(){this.subs.forEach(s=>s()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(s,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",s,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const s=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{s.skipReconnect||(this.emitReserved("reconnect_attempt",s.backoff.attempts),!s.skipReconnect&&s.open(d=>{d?(s._reconnecting=!1,s.reconnect(),this.emitReserved("reconnect_error",d)):s.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const s=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",s)}}const ki={};function gl(e,s){typeof e=="object"&&(s=e,e=void 0),s=s||{};const i=jy(e,s.path||"/socket.io"),l=i.source,d=i.id,f=i.path,h=ki[d]&&f in ki[d].nsps,b=s.forceNew||s["force new connection"]||s.multiplex===!1||h;let v;return b?v=new Qu(l,s):(ki[d]||(ki[d]=new Qu(l,s)),v=ki[d]),i.query&&!s.query&&(s.query=i.queryKey),v.socket(i.path,s)}Object.assign(gl,{Manager:Qu,Socket:Om,io:gl,connect:gl});const xl="";async function ue(e,{method:s="GET",token:i,body:l,headers:d={}}={}){const f=await fetch(`${xl}${e}`,{method:s,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await f.json().catch(()=>({}));if(!f.ok){const b=new Error(h.error||`Falha na requisição (${f.status})`);throw b.status=f.status,b}return h}const Oe={login(e,s){return ue("/api/auth/login",{method:"POST",body:{email:e,password:s}})},getMe(e){return ue("/api/auth/me",{token:e})},logout(e){return e?ue("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:s,newPassword:i}){return ue("/api/auth/change-password",{method:"POST",token:e,body:{current_password:s,new_password:i}})},getUsers(e){return ue("/api/users",{token:e})},createUser(e,{name:s,email:i,password:l,role:d}){return ue("/api/users",{method:"POST",token:e,body:{name:s,email:i,password:l,role:d}})},updateUser(e,s,i){return ue(`/api/users/${s}`,{method:"PUT",token:e,body:i})},deleteUser(e,s){return ue(`/api/users/${s}`,{method:"DELETE",token:e})},getAuditLogs(e){return ue("/api/audit-logs",{token:e})},getInventoryChanges(e,{machineId:s,limit:i=120}={}){const l=new URLSearchParams;s&&l.set("machine_id",s),i&&l.set("limit",i);const d=l.toString();return ue(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},async downloadAgentInstaller(e){const s=await fetch(`${xl}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const f=await s.json().catch(()=>({})),h=new Error(f.error||`Falha ao baixar instalador (${s.status})`);throw h.status=s.status,h}const i=await s.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,s,i=!0,l=""){return ue(`/api/machines/${s}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return ue("/api/units",{token:e})},createUnit(e,s){return ue("/api/units",{method:"POST",token:e,body:s})},updateUnit(e,s,i){return ue(`/api/units/${s}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,s){return ue(`/api/units/${s}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,s,{floorLevel:i=null}={}){return ue(`/api/units/${s}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,s,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ue(`/api/units/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,s,i){return ue(`/api/units/${s}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,s,i){return ue(`/api/sectors/${s}`,{method:"PUT",token:e,body:i})},deleteSector(e,s,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ue(`/api/sectors/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:s,status:i}={}){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("status",i);const d=l.toString();return ue(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,s){return ue(`/api/machines/${s}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,s){return ue(`/api/machines/${s}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,s){return ue(`/api/machines/${s}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return ue("/api/agent/version")},updateMachineAgent(e,s){return ue(`/api/machines/${s}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return ue("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:s,unitId:i,neighborhood:l,q:d,sort:f,limit:h}={}){const b=new URLSearchParams;s&&s!=="ALL"&&b.set("filter",s),i&&b.set("unit_id",String(i)),l&&b.set("neighborhood",l),d&&b.set("q",d),f&&b.set("sort",f),h&&b.set("limit",String(h));const v=b.toString();return ue(`/api/messages/inbox${v?`?${v}`:""}`,{token:e})},getMachineMessages(e,s){return ue(`/api/machines/${s}/messages`,{token:e})},sendMachineMessage(e,s,i){return ue(`/api/machines/${s}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,s){return ue(`/api/machines/${s}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,s,{unitId:i,sectorId:l}){return ue(`/api/machines/${s}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return ue("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,s,i){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return ue(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:s,taskCode:i,parameters:l,reason:d}){return ue("/api/command",{method:"POST",token:e,body:{machine_id:s,task_code:i,parameters:l,reason:d}})},getAlerts(e){return ue("/api/alerts",{token:e})},getPolicyCatalog(e){return ue("/api/policies/catalog",{token:e})},createPolicyCategory(e,s){return ue("/api/policies/categories",{method:"POST",token:e,body:s})},updatePolicyCategory(e,s,i){return ue(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,s){return ue(`/api/policies/categories/${encodeURIComponent(s)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,s){return ue(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"DELETE",token:e})},getPolicies(e){return ue("/api/policies",{token:e})},createPolicy(e,s){return ue("/api/policies",{method:"POST",token:e,body:s})},updatePolicy(e,s,i){return ue(`/api/policies/${s}`,{method:"PUT",token:e,body:i})},deletePolicy(e,s){return ue(`/api/policies/${s}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,s){return ue(`/api/machines/${s}/effective-policy`,{token:e})},getRemoteConfig(e){return ue("/api/remote/config",{token:e})},updateRemoteConfig(e,s){return ue("/api/remote/config",{method:"PUT",token:e,body:s})},async downloadTechnicianSetupScript(e){const s=await fetch(`${xl}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const h=await s.json().catch(()=>({})),b=new Error(h.error||`Falha ao baixar script (${s.status})`);throw b.status=s.status,b}const i=await s.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),f=document.createElement("a");return f.href=d,f.download="pulso-remote-setup.cmd",document.body.appendChild(f),f.click(),f.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:s,limit:i=40}={}){const l=new URLSearchParams;s&&l.set("machine_id",String(s)),i&&l.set("limit",String(i));const d=l.toString();return ue(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,s){return ue(`/api/machines/${s}/remote-status`,{token:e})},startRemoteSession(e,s,{reason:i=""}={}){return ue(`/api/machines/${s}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,s){return ue(`/api/remote/sessions/${encodeURIComponent(s)}/end`,{method:"POST",token:e})},getNetworkDevices(e,{unitId:s,type:i,status:l,search:d}={}){const f=new URLSearchParams;s&&f.set("unitId",String(s)),i&&i!=="ALL"&&f.set("type",i),l&&l!=="ALL"&&f.set("status",l),d&&f.set("search",d);const h=f.toString()?`?${f.toString()}`:"";return ue(`/api/network/devices${h}`,{token:e})},getNetworkDeviceDetail(e,s,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return ue(`/api/network/devices/${s}${l}`,{token:e})},getNetworkDevicePrintAudit(e,s,i=30){return ue(`/api/network/devices/${s}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,s){return ue("/api/network/devices",{method:"POST",token:e,body:s})},updateNetworkDevice(e,s,i){return ue(`/api/network/devices/${s}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,s){return ue(`/api/network/devices/${s}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,s){return ue(`/api/network/devices/${s}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,s){return ue(`/api/network/units/${s}/probe`,{token:e})},updateUnitProbeSettings(e,s,i){return ue(`/api/network/units/${s}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,s){return ue(`/api/network/units/${s}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,s,i={}){return ue(`/api/network/units/${s}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:s,deviceId:i,status:l,limit:d}={}){const f=new URLSearchParams;s&&f.set("unitId",String(s)),i&&f.set("deviceId",String(i)),l&&f.set("status",l),d&&f.set("limit",String(d));const h=f.toString()?`?${f.toString()}`:"";return ue(`/api/network/alerts${h}`,{token:e})},acknowledgeNetworkAlert(e,s){return ue(`/api/network/alerts/${s}/ack`,{method:"POST",token:e})},getEnergyOverview(e,{days:s=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(s)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),ue(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,s,i=30){return ue(`/api/energy/machines/${s}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return ue("/api/energy/settings",{token:e})},updateEnergySettings(e,s){return ue("/api/energy/settings",{method:"PUT",token:e,body:s})},updateUnitEnergySettings(e,s,i){return ue(`/api/energy/units/${s}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,s,i){return ue(`/api/energy/machines/${s}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,s,i){return ue(`/api/machines/${s}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,s,i){return ue(`/api/energy/network-devices/${s}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:f=null}={}){const h=new URLSearchParams;return s&&h.set("preset",s),i&&h.set("start_date",i),l&&h.set("end_date",l),d&&d!=="ALL"&&h.set("unit_id",String(d)),f&&f!=="ALL"&&h.set("neighborhood",String(f)),ue(`/api/reports/executive?${h.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:f=null,sections:h=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const b=new URLSearchParams;s&&b.set("preset",s),i&&b.set("start_date",i),l&&b.set("end_date",l),d&&d!=="ALL"&&b.set("unit_id",String(d)),f&&f!=="ALL"&&b.set("neighborhood",String(f)),Array.isArray(h)&&h.length>0&&b.set("sections",h.join(","));const v=await fetch(`${xl}/api/reports/executive/xlsx?${b.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!v.ok){let Z=`Falha ao gerar planilha Excel (${v.status})`;try{const te=await v.json();te!=null&&te.error&&(Z=te.error)}catch{}throw new Error(Z)}const F=await v.blob(),P=v.headers.get("Content-Disposition")||"",B=/filename="?([^"]+)"?/i.exec(P),z=B?B[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:F,filename:z}},auditExecutiveReportExport(e,s){return ue("/api/reports/executive/audit-export",{method:"POST",token:e,body:s})},getPowerSchedules(e){return ue("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,s){return ue("/api/power/schedules",{method:"POST",token:e,body:s})},updatePowerShutdownSchedule(e,s,i){return ue(`/api/power/schedules/${s}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,s){return ue(`/api/power/schedules/${s}`,{method:"DELETE",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:s,inventory:i,metrics:l}){return ue("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":s},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function zy(e,s={}){const l=gl("/dashboard",{auth:{token:e},reconnection:!0});return s.onMachineUpdated&&l.on("machine:updated",s.onMachineUpdated),s.onMachineDeleted&&l.on("machine:deleted",s.onMachineDeleted),s.onAlertTriggered&&l.on("alert:triggered",s.onAlertTriggered),s.onTaskUpdated&&l.on("task:updated",s.onTaskUpdated),s.onAgentMessage&&l.on("agent:message",s.onAgentMessage),s.onAgentMessagesAck&&l.on("agent:messages_ack",s.onAgentMessagesAck),s.onAgentMessagesDelivered&&l.on("agent:messages_delivered",s.onAgentMessagesDelivered),s.onUnitsUpdated&&l.on("units:updated",s.onUnitsUpdated),s.onAuditCreated&&l.on("audit:created",s.onAuditCreated),s.onPoliciesUpdated&&l.on("policies:updated",s.onPoliciesUpdated),s.onPolicyMachineSynced&&l.on("policy:machine_synced",s.onPolicyMachineSynced),s.onRemoteConfigUpdated&&l.on("remote:config_updated",s.onRemoteConfigUpdated),s.onRemoteSessionUpdated&&l.on("remote:session_updated",s.onRemoteSessionUpdated),s.onRemoteMachineUpdated&&l.on("remote:machine_updated",s.onRemoteMachineUpdated),s.onNetworkDeviceUpdated&&l.on("network:device_updated",s.onNetworkDeviceUpdated),s.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",s.onNetworkDiscoveryCompleted),s.onNetworkAlert&&l.on("network:alert",s.onNetworkAlert),s.onNetworkProbeUpdated&&l.on("network:probe_updated",s.onNetworkProbeUpdated),s.onNetworkPrintUpdated&&l.on("network:print_updated",s.onNetworkPrintUpdated),s.onEnergyUpdated&&l.on("energy:updated",s.onEnergyUpdated),s.onPowerSchedulesUpdated&&l.on("power:schedules_updated",s.onPowerSchedulesUpdated),s.onConnect&&l.on("connect",s.onConnect),s.onDisconnect&&l.on("disconnect",s.onDisconnect),l}function Ie({size:e=15,strokeWidth:s=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:s,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function jl({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function yu(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function yl(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function kl(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Zr(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function bl(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function yd(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function Xu(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function ah(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function lh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function Ju(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function ch(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function Fm(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Ly(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Es(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Nl(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function Ho(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Oy(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function Fy(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function to(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Dy(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function By(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function Hy(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function Dm(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Bm(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function bd(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function Ui(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function Fo(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Kn(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function El(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Qs(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function js(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function vd(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Hm(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function Uy(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Um(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function _s(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function bu(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function vu(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function uh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function dh(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Kv(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Wy(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function Vy(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Qv(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function Gy(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function ph(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function qy(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Qa(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Xv(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Jv(e){return r.jsx(Ie,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Zv(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function ew(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function fh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Yy(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function tw(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function nw(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function rw(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function hh(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const Ky=Yi`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,Qy=N.div`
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
`,Xy=N.section`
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
`,Jy=N.header`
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
`,Zy=N.div`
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
`,e1=N.div`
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
`,t1=N.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,n1=N.div`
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
`,r1=N.svg`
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
    animation: ${Ky} 3.2s linear infinite;
  }
`,s1=N.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,wu=N.div`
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
`,o1=N.div`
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
`,i1=N.main`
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
`,a1=N.header`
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
`,l1=N.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,c1=N.div`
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
`,u1=N.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,mh=N.div`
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
`,d1=N.button`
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
`,p1=N.div`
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
`;const f1=N.footer`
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
`;function h1({onAuthenticated:e,sessionNotice:s=""}){const[i,l]=j.useState(""),[d,f]=j.useState(""),[h,b]=j.useState(!1),[v,F]=j.useState(!1),[P,B]=j.useState(""),[z,Z]=j.useState("checking"),te=!1;j.useEffect(()=>{let U=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(I=>I.ok?I.json():Promise.reject(new Error("HTTP"))).then(I=>{U&&Z((I==null?void 0:I.status)==="ok"?"ok":"down")}).catch(()=>{U&&Z("down")}),()=>{U=!1,E.abort()}},[]);async function ne(U){U.preventDefault(),B("");const E=i.trim();if(!E||!d){B("Informe seu e-mail e senha para continuar.");return}F(!0);try{await e(E,d)}catch(I){B((I==null?void 0:I.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{F(!1)}}const L=z==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:z==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(Qy,{children:[r.jsxs(Xy,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(Jy,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(jl,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(Zy,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(e1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(t1,{children:[r.jsxs(n1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(bd,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(r1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(s1,{children:[r.jsxs(wu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Ui,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(wu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Ui,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(wu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Ui,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(o1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(i1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(a1,{children:[r.jsx(jl,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(l1,{children:[r.jsxs(c1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(P||s)&&r.jsxs(p1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(to,{size:16})}),r.jsx("span",{children:P||s})]}),r.jsxs(u1,{onSubmit:ne,noValidate:!0,children:[r.jsxs(mh,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:U=>l(U.target.value),disabled:v,required:!0})})]}),r.jsxs(mh,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:U=>f(U.target.value),disabled:v,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>b(U=>!U),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:v,children:h?r.jsx(Bm,{size:17}):r.jsx(Dm,{size:17})})]})]}),r.jsx(d1,{type:"submit",disabled:v,children:v?"Validando credenciais...":"Entrar no painel"})]}),te]}),r.jsxs(f1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:L.color}}),r.jsx("span",{children:L.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const gh=86400,m1=180,g1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],bt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},sw="#2563EB",Fi="#0F766E",ow="#475569",Wm={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},x1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function Vm(e={}){const s=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(s&&s!=="UNKNOWN"&&Wm[s])return s;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function xh(e){const s=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):Vm(e);return Wm[s]||"Desktop"}function Su(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return"<1M";const i=Math.floor(s/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function iw(e,s=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=s)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],f=Math.max(5,s-d.length-1);return`${i.slice(0,f)}…${d}`}return`${i.slice(0,s-1)}…`}function Gm(e,s=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,f=Number.isFinite(d),h=l&&f?Math.max(0,Math.floor((s-d)/1e3)):null,b=!!(l&&f&&h>=gh),v=pd(e==null?void 0:e.agent_version,"2.3.0"),F=e==null?void 0:e.idle_seconds,P=!l&&!v&&F!==null&&F!==void 0&&Number.isFinite(Number(F)),B=P?Math.max(0,Math.floor(Number(F))):null,z=!!(P&&B>=m1),Z=!!(P&&B>=gh),te=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),ne=b?"OFFLINE_24H":i,L=bt[ne]||bt.NORMAL;let U="ONLINE",E="ONLINE";if(i==="CRITICAL")U="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")U="ATENÇÃO",E="ATENÇÃO";else if(l)if(f){const oe=Su(h);U=`OFFLINE · ${oe}`,E=b?`OFF · ${oe}`:`OFFLINE · ${oe}`}else U="OFFLINE",E="OFFLINE";else z&&(U="ONLINE · OCIOSO",E="OCIOSO");let I=15;return i==="CRITICAL"?I=90:b?I=72:i==="WARNING"?I=58:l?I=34:z&&(I=24),te>0&&(I+=50+Math.min(20,te*4)),{rawHealth:i,visualKey:ne,visual:L,isOnline:!l,isOffline:l,isOffline24h:b,hasValidLastSeen:f,offlineSeconds:h,offlineDurationShort:l&&f?Su(h):null,hasReliableIdle:P,idleSeconds:B,idleDurationShort:P&&B>=60?Su(B):null,isOnlineIdle:z,isIdle24h:Z,pendingMessages:te,statusLabel:U,compactStatusLabel:E,priority:I}}function y1(e,s="ALL",i=Date.now()){if(!s||s==="ALL")return!0;const l=Gm(e,i);switch(s){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function b1(e=[],s=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=Gm(l,s);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const yh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],v1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Ho},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Hm},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:vd},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:Uy},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Es},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Um},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Nl},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:Ju},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Es},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:js}};function Ni(e){const s=v1[e==null?void 0:e.code];return s||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:he((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:he((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Oy}}const w1=Yi`
  from { opacity: 0; }
  to { opacity: 1; }
`,S1=Yi`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,wd=Yi`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,j1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function bh(e){const s=String(e||"2.3.0").trim(),i=s.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${s}`}function Xa(e,s=80,i=92){return e>=i?de.colors.status.CRITICAL:e>=s?de.colors.status.WARNING:de.colors.textPrimary}function Ja(e,s=80,i=92,l=de.colors.brandPrimary){return e>=i?de.colors.status.CRITICAL:e>=s?de.colors.status.WARNING:l}const vh=N.aside`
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
`,wh=N.header`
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
`,k1=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,N1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,Sh=N.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,jh=N.span`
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
`,E1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,Yr=N.button`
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
`,kh=N.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,Nh=N.div`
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
`,_1=N.button`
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
`,C1=N.select`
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
`,$1=N.div`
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
`,I1=N.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,ju=N.button`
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
`,R1=N.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ku=N.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,A1=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,Za=N.div`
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
`,T1=N.div`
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
`,P1=N.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Kr=N.div`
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
`,Nu=N.button`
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
`,M1=N.div`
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
`,z1=N.button`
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
`,Eh=N.div`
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
`,L1=N.div`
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
`,O1=N.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  label {
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  input {
    width: 100%;
    height: 36px;
    border: 1px solid ${({theme:e})=>e.colors.borderStrong};
    border-radius: 7px;
    background: ${({theme:e})=>e.colors.bgSurface};
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 0.8rem;
    padding: 0 11px;

    &:focus {
      outline: none;
      border-color: ${({theme:e})=>e.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
    }
  }
`,F1=N.div`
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
`,D1=N.div`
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
`,B1=N.div`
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
`,H1=N.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,_h=N.button`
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
`,U1=N.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,W1=N.div`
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
`,V1=N.div`
  display: flex;
  flex-direction: column;
`,G1=N.button`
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
      animation: ${wd} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,q1=N.div`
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
    animation: ${({$pulsing:e})=>e?wd:"none"} 1.2s ease-in-out infinite;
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
`,Y1=N.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,K1=N.div`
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
`,Q1=N.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,X1=N.div`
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
`,J1=N.form`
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
`,Ei=N.div`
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
  animation: ${w1} 160ms ease-out;
`,_i=N.div`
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
  animation: ${S1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ci=N.div`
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
`,$i=N.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:s})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":s.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="warning"?s.colors.status.WARNING:s.colors.brandPrimary};
`,Z1=N.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Eu=N.li`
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
    animation: ${({$state:e})=>e==="active"?wd:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:s})=>e==="error"?s.colors.status.CRITICAL:e==="pending"?s.colors.textMuted:s.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,_u=N.div`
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
`,Ch=N.div`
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
`,eb=N.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,tb=N.div`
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
`,nb=N.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,rb=N.label`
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
`,Ro=N.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="ok"||e==="brand"?s.colors.brandPrimary:s.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,Ao=N.div`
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
`,fn=N.button`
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
`;function Ii(e,s=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return s&&d>0?`${l}m ${d}s`:`${l} min`;const f=Math.floor(l/60),h=l%60;if(f<24)return h>0?`${f}h ${h}m`:`${f}h`;const b=Math.floor(f/24),v=f%24;return v>0?`${b}d ${v}h`:`${b} dia(s)`}function sb(e){const s=he(e||"").trim();if(!s)return{structured:!1,items:[],message:""};const i=s.split("|").map(f=>f.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const f of i){const h=f.indexOf(":");h>0&&h<36&&h<f.length-1?l.push({label:f.slice(0,h).trim(),value:f.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:s}:{structured:!1,items:[],message:s}}function $h(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:de.colors.status.CRITICAL,bg:de.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:de.colors.status.CRITICAL,bg:de.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:de.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:de.colors.status.WARNING,bg:de.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:de.colors.status.NORMAL,bg:de.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function ob({telemetryHistory:e=[]}){const s=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:f}=j.useMemo(()=>{if(!s)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=e.slice(0,14).reverse(),b=400,v=36,F=(b-6)/Math.max(1,h.length-1),P=L=>h.map((U,E)=>{const I=Math.min(100,Math.max(0,Number(U[L]||0)));return{x:Number((E*F+2).toFixed(1)),y:Number((v-I/100*(v-8)-4).toFixed(1))}}),B=P("cpu_usage_pct"),z=P("ram_usage_pct"),Z=L=>L.map((U,E)=>`${E===0?"M":"L"}${U.x},${U.y}`).join(" "),te=Z(B),ne=`${te} L${B[B.length-1].x},${v} L${B[0].x},${v} Z`;return{cpuPath:te,cpuAreaPath:ne,ramPath:Z(z),lastCpuPt:B[B.length-1]}},[s,e]);return r.jsxs(T1,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:de.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:de.colors.status.OFFLINE}})," RAM"]})]})]}),s?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),f&&r.jsx("circle",{cx:f.x,cy:f.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function el(e){const s=String(e||"").replace(/\s+/g,"");return s?/^\d{9}$/.test(s)?`${s.slice(0,3)} ${s.slice(3,6)} ${s.slice(6)}`:s:"—"}function ib({token:e=null,diagnostics:s,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:f,requestedTab:h=null,policySyncNonce:b=0,remoteSyncNonce:v=0,energySyncNonce:F=0,onManageMachinePolicies:P=null,onOpenRemoteSettings:B=null,onDispatchTask:z,onLoadPrinters:Z,onRefreshTelemetryNow:te,onUpdateMachineAgent:ne,onSendMessage:L,onUpdateLocation:U,onDeleteMachine:E,onFocusCamera:I,onClose:oe=null}){var wr,et,Pt,Mr,Se,Fn,Ht,zr,Sr,Dn;const[q,ce]=j.useState(null),[Y,ye]=j.useState(null),[m,Fe]=j.useState(null),[Ee,me]=j.useState(null),[G,se]=j.useState(!1),[Re,De]=j.useState({idle:"",active:""}),[Ne,R]=j.useState(!1),[D,K]=j.useState(!1),[x,T]=j.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[we,le]=j.useState(!1),[Ae,fe]=j.useState(""),[pe,ge]=j.useState(!1),[Pe,$]=j.useState(null),[Te,Ge]=j.useState(null),[ft,vt]=j.useState(null),[ot,Yt]=j.useState("ALL"),[dt,Sn]=j.useState(!1),[tt,Rt]=j.useState("DIAG"),[Et,Kt]=j.useState(!1),[jt,ln]=j.useState(null),[Jn,jn]=j.useState(Date.now()),[Ye,ht]=j.useState(null),[_t,mt]=j.useState({open:!1,task:null}),[At,kn]=j.useState(!1),Zn=j.useRef(null),Nn=j.useRef(null),En=j.useRef(0),er=j.useRef(0);function Ln(){er.current=En.current,Ge(null)}j.useEffect(()=>{const _=setInterval(()=>jn(Date.now()),1e3);return()=>clearInterval(_)},[]);const nt=((wr=s==null?void 0:s.machine)==null?void 0:wr.id)||null;j.useEffect(()=>{if(!e||!nt){ye(null);return}let _=!1;return Oe.getMachineEffectivePolicy(e,nt).then(V=>{_||ye(V||null)}).catch(()=>{_||ye(null)}),()=>{_=!0}},[e,nt,b]),j.useEffect(()=>{if(!e||!nt){me(null),se(!1);return}let _=!1;return Oe.getMachineEnergyDetail(e,nt,30).then(V=>{var ie,_e;_||(me(V||null),De({idle:((ie=V==null?void 0:V.calibration)==null?void 0:ie.custom_idle_watts)!=null?String(V.calibration.custom_idle_watts):"",active:((_e=V==null?void 0:V.calibration)==null?void 0:_e.custom_active_watts)!=null?String(V.calibration.custom_active_watts):""}))}).catch(()=>{_||me(null)}),()=>{_=!0}},[e,nt,F]),j.useEffect(()=>{if(!e||!nt){Fe(null);return}let _=!1;return Oe.getMachineRemoteStatus(e,nt).then(V=>{_||(Fe(V||null),V&&!V.active_session&&T(ie=>ie.open&&ie.step==="ACTIVE"&&!ie.busy?($({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):ie))}).catch(()=>{_||Fe(null)}),()=>{_=!0}},[e,nt,v]),j.useEffect(()=>{T({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[nt]);async function _n(){if(!(!e||!nt))try{const _=await Oe.getMachineRemoteStatus(e,nt);Fe(_||null)}catch{}}async function W(_){var V,ie;if(_&&_.preventDefault&&_.preventDefault(),!(!e||!nt)){T(_e=>({..._e,busy:!0,error:""}));try{const _e=await Oe.startRemoteSession(e,nt,{reason:x.reason.trim()});if(T($e=>({...$e,open:!0,step:"ACTIVE",busy:!1,error:"",session:_e.session||null,connection:_e.connection||null,showPassword:!1,copiedPass:!1})),_n(),(V=_e==null?void 0:_e.connection)!=null&&V.launch_uri&&typeof window<"u"&&!((ie=window.navigator)!=null&&ie.webdriver))try{const $e=document.createElement("iframe");$e.style.display="none",$e.src=_e.connection.launch_uri,document.body.appendChild($e),setTimeout(()=>{try{$e.remove()}catch{}},2500)}catch{}}catch(_e){T($e=>({...$e,busy:!1,error:_e.message}))}}}async function Je(_){if(!(!e||!_)){T(V=>({...V,ending:!0,error:""}));try{await Oe.endRemoteSession(e,_),Fe(V=>V&&{...V,active_session:null}),T({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),$({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),_n()}catch(V){T(ie=>({...ie,ending:!1,error:V.message}))}}}j.useEffect(()=>()=>{Nn.current&&clearTimeout(Nn.current)},[]);const wt=!!(Te||Ye!=null&&Ye.open||_t.open||At||x.open);j.useEffect(()=>{if(!wt)return;function _(V){V.key==="Escape"&&(Te?Ln():x.open?T(ie=>({...ie,open:!1})):Ye!=null&&Ye.open?ht(null):_t.open?mt({open:!1,task:null}):At&&kn(!1))}return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)},[wt,Te,Ye==null?void 0:Ye.open,_t.open,At]),j.useEffect(()=>{tt==="CHAT"&&Zn.current&&(Zn.current.scrollTop=Zn.current.scrollHeight)},[l.length,tt]);const ro=((et=s==null?void 0:s.machine)==null?void 0:et.id)||null;j.useEffect(()=>{Kt(!1),vt(null)},[ro]),j.useEffect(()=>{h!=null&&h.tab&&["DIAG","ACTIONS","CHAT"].includes(h.tab)&&(Rt(h.tab),Sn(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const it=((Pt=s==null?void 0:s.tasks)==null?void 0:Pt[0])||null;j.useEffect(()=>{if(!(!it||!Te)&&(Te.taskId===it.task_id||Te.taskCode===it.task_code&&Te.status==="RUNNING")&&it.output_summary){const _={...Te,taskId:it.task_id,status:it.status||"COMPLETED",summary:he(it.output_summary),timestamp:new Date(it.completed_at||it.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Ge(_),vt(_),$({type:"ok",text:`${Te.title}: ${he(it.output_summary)}`})}},[it==null?void 0:it.task_id,it==null?void 0:it.status,it==null?void 0:it.output_summary]);function Cn(_,V){var _e;const ie=String(V||"").trim();ie&&((_e=navigator==null?void 0:navigator.clipboard)!=null&&_e.writeText&&navigator.clipboard.writeText(ie).catch(()=>{}),ln(_),Nn.current&&clearTimeout(Nn.current),Nn.current=setTimeout(()=>ln(null),1800))}const Q=(s==null?void 0:s.machine)||null;if(!Q)return r.jsx(vh,{$collapsed:dt,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(wh,{style:{borderBottom:"none"},children:[r.jsx(Sh,{children:"Aguardando agentes"}),r.jsx(kh,{children:"Nenhuma estação selecionada"}),r.jsx(Nh,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:ts=[],telemetry:xr=[],telemetryHistory:Ar=[]}=s,tr=xr.length>0?xr:Ar,kt=tr[0]||null,$n=Number(Q.cpu_usage_pct)>0?Number(Q.cpu_usage_pct):Number((kt==null?void 0:kt.cpu_usage_pct)||0),en=Number(Q.ram_usage_pct)>0?Number(Q.ram_usage_pct):Number((kt==null?void 0:kt.ram_usage_pct)||0),In=Number(Q.disk_usage_pct)>0?Number(Q.disk_usage_pct):Number((kt==null?void 0:kt.disk_usage_pct)||0),Tt=Number(Q.temperature_c)>0?Number(Q.temperature_c):Number((kt==null?void 0:kt.temperature_c)||0),nr=de.colors.status[Q.health_status]||de.colors.status.NORMAL,ns=de.colors.statusBg[Q.health_status]||"rgba(30, 36, 32, 0.06)",rr=Math.max(0,Number(Q.idle_seconds||0)),sr=Q.health_status==="OFFLINE",yr=Q.last_seen_at?Math.max(0,Math.floor((Jn-new Date(Q.last_seen_at).getTime())/1e3)):0,Qt=Q.last_seen_at?Math.max(0,Math.floor((Jn-new Date(Q.last_seen_at).getTime())/1e3)):0,Tr=!sr&&rr>0?rr+Math.min(Qt,3):rr,so=pd(Q.agent_version,"2.3.0"),oo=Ii(Q.uptime_seconds||0,!1),On=sr?yr>=86400?{badge:"Inativo >24h",alertIcon:!0,color:de.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Ii(yr)}`}:{badge:"Offline",alertIcon:!1,color:de.colors.status.OFFLINE,bg:de.colors.bgSurfaceSubtle,headline:`Desligado há ${Ii(yr)}`}:Tr>=86400?{badge:"Inativo >24h",alertIcon:!0,color:de.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Ii(Tr)}`}:so?{badge:bh(Q.agent_version||"2.2.0"),alertIcon:!1,color:de.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:Tr<180?{badge:`Ligado ${oo}`,alertIcon:!1,color:de.colors.status.NORMAL,bg:de.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${oo}`,alertIcon:!1,color:de.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Ii(Tr)}`};async function io(){le(!0),$(null);try{const _=await te(Q.id);$({type:"ok",text:_.message||"Telemetria atualizada em tempo real."})}catch(_){$({type:"err",text:`Falha na coleta: ${_.message}`})}finally{le(!1)}}async function br(_){if(_.preventDefault(),!(!Ae.trim()||!L)){ge(!0);try{await L(Q.id,Ae.trim()),$({type:"ok",text:`Mensagem enviada para ${Q.hostname}.`}),fe("")}catch(V){$({type:"err",text:`Falha ao enviar mensagem: ${V.message}`})}finally{ge(!1)}}}async function Cs(_){const V=_.target.value;if(!V||!U)return;const[ie,_e]=V.split(":").map(Number);if(!(!ie||!_e))try{await U(Q.id,{unitId:ie,sectorId:_e}),Kt(!1),$({type:"ok",text:"Localização da estação atualizada."})}catch($e){$({type:"err",text:`Erro ao mover estação: ${$e.message}`})}}async function vr(_){if(_.code==="INSTALL_APPROVED_PRINTER"){at(_);return}if(_.code==="REBOOT_WORKSTATION"){mt({open:!0,task:_});return}await or(_)}async function or(_,V={}){var Xt,rt;const _e=Ni(_).label||he(_.title),$e=++En.current,Mt=qe=>{vt(qe),er.current!==$e&&Ge(qe)};ce(_.code),$({type:"busy",text:`Executando "${_e}" em ${Q.hostname}...`});const zt={taskId:null,taskCode:_.code,title:_e,status:"RUNNING",summary:`Enviando "${_e}" para o Agente Windows (${Q.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:V};Ge(zt),vt(zt);try{if(_.code==="SYNC_TELEMETRY_NOW"&&te){const Be=await te(Q.id),mn=`Estação: ${Q.hostname} | IPv4: ${Q.ip_address} | CPU: ${$n.toFixed(1)}% | RAM: ${en.toFixed(1)}% | Disco: ${In.toFixed(1)}% | Temperatura: ${Tt>0?`${Tt.toFixed(1)}°C`:"N/D"}`;$({type:"ok",text:Be.message||mn}),Mt({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:_.code,title:_e,status:"COMPLETED",summary:mn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:V});return}if(_.code==="UPDATE_AGENT"&&ne){const mn=(await ne(Q.id)).message||"Atualização OTA silenciosa despachada para o computador.";$({type:"ok",text:`${_e}: ${mn}`}),Mt({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:_.code,title:_e,status:"COMPLETED",summary:mn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:V});return}const qe=await z({machineId:Q.id,taskCode:_.code,parameters:V}),tn=((Xt=qe==null?void 0:qe.task)==null?void 0:Xt.status)||"DISPATCHED",Lt=tn==="DISPATCHED"||tn==="PENDING";$({type:Lt?"busy":tn==="FAILED"?"err":"ok",text:Lt?`Ordem enfileirada para ${Q.hostname} (aguardando execução real do agente).`:`Retorno de ${Q.hostname}: ${he(((rt=qe==null?void 0:qe.task)==null?void 0:rt.output_summary)||tn)}`}),qe!=null&&qe.task&&Mt({taskId:qe.task.task_id,taskCode:qe.task.task_code,title:_e,status:tn,summary:he(qe.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(qe.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:V})}catch(qe){$({type:"err",text:`Falha: ${qe.message}`}),Mt({taskId:null,taskCode:_.code,title:_e,status:"FAILED",summary:`Erro ao despachar comando: ${qe.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:V})}finally{ce(null)}}async function at(_){ht({open:!0,task:_,loading:!0,printers:[],selectedId:null,error:null});try{const V=Z?await Z(Q.unit_id,Q.id):[];ht(ie=>{var _e;return ie&&{...ie,loading:!1,printers:V,selectedId:((_e=V[0])==null?void 0:_e.id)??null,error:V.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(V){const ie=String((V==null?void 0:V.message)||""),_e=/Rota n[ãa]o encontrada|404/i.test(ie);ht($e=>$e&&{...$e,loading:!1,error:_e?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ie}`})}}async function Pr(){if(!Ye)return;const _=Ye.printers.find(ie=>ie.id===Ye.selectedId);if(!_)return;const V=Ye.task;ht(null),await or(V,{printer_ip:_.ip_address,printer_name:_.name})}async function Rn(){const _=_t.task;mt({open:!1,task:null}),_&&await or(_)}const $s=i.length>0&&!!U&&(f==null?void 0:f.role)!=="VIEWER";return r.jsxs(r.Fragment,{children:[r.jsxs(vh,{$collapsed:dt,"aria-label":"Painel inspetor do computador",children:[r.jsxs(wh,{children:[r.jsxs(k1,{children:[r.jsxs(N1,{children:[r.jsxs(Sh,{children:["#",Q.id," · ",bh(Q.agent_version)]}),r.jsxs(jh,{$color:nr,$bgColor:ns,children:[r.jsx("span",{className:"dot"}),j1[Q.health_status]||Q.health_status]})]}),r.jsxs(E1,{children:[r.jsx(Yr,{type:"button",onClick:I,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(Ly,{size:15})}),r.jsx(Yr,{type:"button","data-desktop-only-tool":"true",onClick:()=>Sn(_=>!_),title:dt?"Expandir painel":"Recolher painel","aria-label":dt?"Expandir painel":"Recolher painel",children:dt?r.jsx(yd,{size:15}):r.jsx(Xu,{size:15})}),E&&(f==null?void 0:f.role)!=="VIEWER"&&r.jsx(Yr,{type:"button",$danger:!0,onClick:()=>kn(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(kl,{size:15})}),oe&&r.jsx(Yr,{type:"button","data-drawer-close":"true",onClick:oe,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(Zr,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(kh,{children:he(Q.hostname)}),r.jsxs(Nh,{children:[r.jsxs("span",{className:"loc-text",title:`${he(Q.unit_name)} · ${he(Q.sector_name)}`,children:[he(Q.unit_name)," · ",he(Q.sector_name)]}),$s&&!dt&&r.jsxs(_1,{type:"button",$open:Et,onClick:()=>Kt(_=>!_),"aria-expanded":Et,title:"Mover estação para outra unidade ou setor",children:[r.jsx(El,{size:11}),r.jsx("span",{children:Et?"Fechar":"Mover"})]})]})]}),Et&&$s&&!dt&&r.jsx(C1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${Q.unit_id}:${Q.sector_id}`,onChange:Cs,children:i.map(_=>(_.sectors||[]).map(V=>r.jsxs("option",{value:`${_.id}:${V.id}`,children:[he(_.name)," — ",he(V.name)]},`${_.id}:${V.id}`)))}),r.jsxs($1,{$bg:On.bg,$color:On.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:On.headline})]}),r.jsxs("span",{className:"act-right",children:[On.alertIcon&&r.jsx(to,{size:12}),r.jsx("span",{children:On.badge})]})]})]}),!dt&&r.jsxs(I1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(ju,{type:"button",role:"tab","aria-selected":tt==="DIAG",$active:tt==="DIAG",onClick:()=>Rt("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(ju,{type:"button",role:"tab","aria-selected":tt==="ACTIONS",$active:tt==="ACTIONS",onClick:()=>Rt("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:d.length})]}),L&&r.jsxs(ju,{type:"button",role:"tab","aria-selected":tt==="CHAT",$active:tt==="CHAT",$highlight:l.length>0,onClick:()=>Rt("CHAT"),children:[r.jsx("span",{children:"Chat"}),r.jsx("span",{className:"tab-count",children:l.length})]})]}),r.jsxs(R1,{ref:tt==="CHAT"?Zn:null,children:[(dt||tt==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsxs(A1,{children:[r.jsxs(Za,{$tone:Xa($n,80,92),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[$n.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,$n)}%`,background:Ja($n,80,92)}})})]}),r.jsxs(Za,{$tone:Xa(en,80,92),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[en.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,en)}%`,background:Ja(en,80,92,de.colors.brandPrimaryLight)}})})]}),r.jsxs(Za,{$tone:Xa(In,82,92),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[In.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,In)}%`,background:Ja(In,82,92,de.colors.status.OFFLINE)}})})]}),r.jsxs(Za,{$tone:Tt>0?Xa(Tt,75,85):de.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:Tt>0?`${Tt.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Tt>0?Math.min(100,Tt/95*100):0}%`,background:Ja(Tt,75,85,de.colors.brandPrimaryLight)}})})]})]}),sr&&r.jsxs(M1,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",Q.last_seen_at?new Date(Q.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!dt&&r.jsxs(r.Fragment,{children:[r.jsx(ob,{telemetryHistory:tr}),r.jsxs(P1,{children:[r.jsxs(Kr,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(Nu,{type:"button",$copied:jt==="ip",onClick:()=>Cn("ip",Q.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:Q.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:jt==="ip"?r.jsx(Kn,{size:13}):r.jsx(Fo,{size:12})})]})})]}),r.jsxs(Kr,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:Q.mac_address?r.jsxs(Nu,{type:"button",$copied:jt==="mac",onClick:()=>Cn("mac",Q.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:Q.mac_address}),r.jsx("span",{className:"copy-ico",children:jt==="mac"?r.jsx(Kn,{size:13}):r.jsx(Fo,{size:12})})]}):r.jsx("span",{style:{color:de.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Kr,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:Q.spooler_running?de.colors.status.NORMAL:de.colors.status.CRITICAL},children:[r.jsx(Es,{size:13}),r.jsx("span",{children:Q.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(Kr,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[he(Q.manufacturer||"N/D")," ",he(Q.model||"")]})]}),r.jsxs(Kr,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:Q.serial_number?r.jsxs(Nu,{type:"button",$copied:jt==="serial",onClick:()=>Cn("serial",Q.serial_number),title:`Copiar serial (confiança ${Q.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:Q.serial_number}),r.jsx("span",{style:{color:de.colors.textMuted,fontSize:"0.68rem"},children:Q.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:jt==="serial"?r.jsx(Kn,{size:13}):r.jsx(Fo,{size:12})})]}):r.jsx("span",{style:{color:de.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Kr,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(f==null?void 0:f.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:D,value:Vm(Q),onChange:async _=>{const V=_.target.value;if(!(!e||!nt)){K(!0);try{await Oe.updateMachineChassisType(e,nt,V),$({type:"ok",text:`Tipo atualizado para ${xh(V)} (mapa 3D e energia sincronizados).`})}catch(ie){$({type:"err",text:ie.message})}finally{K(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${de.colors.borderStrong}`,background:de.colors.bgSurface,color:de.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:x1.map(_=>r.jsx("option",{value:_.value,children:_.label},_.value))}):r.jsx("span",{children:xh(Q)})})]}),r.jsxs(Kr,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:he(Q.cpu_model||Q.processor||"Não informado")})]}),r.jsxs(Kr,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[(Number(Q.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",Q.disk_total_gb||0," GB ",Q.disk_type||"N/D"]})]}),r.jsxs(Kr,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:he(Q.os_version||"Windows")})]})]}),Ee&&(()=>{var Xt,rt,qe,tn;const _=Ee.live_estimate||{},V=Ee.installed_projection||{},ie=Ee.period_summary||{},_e=Ee.hardware_profile||{},$e=(f==null?void 0:f.role)==="ADMIN_N2",Mt=_e.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":_e.power_plan==="POWER_SAVER"?"Economia":_e.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function zt(Lt=!1){if(!(!e||!nt)){R(!0);try{const Be=await Oe.updateMachineEnergyCalibration(e,nt,Lt?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:Re.idle!==""?Number(Re.idle):null,custom_active_watts:Re.active!==""?Number(Re.active):null});Be!=null&&Be.detail&&me(Be.detail),se(!1),$({type:"ok",text:Lt?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(Be){$({type:"err",text:Be.message})}finally{R(!1)}}}return r.jsxs(Eh,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(js,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:_.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:_.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:_.total_watts>0?`${Math.round(_.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(ie.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ie.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(V.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(V.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:ie.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(ie.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ie.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((Xt=_.breakdown)==null?void 0:Xt.cpu_watts)||0),"W · Plataforma"," ",Math.round((((rt=_.breakdown)==null?void 0:rt.platform_watts)||0)+(((qe=_.breakdown)==null?void 0:qe.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((tn=_.breakdown)==null?void 0:tn.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Mt})]}),Array.isArray(_.warnings)&&_.warnings.length>0&&r.jsx("div",{className:"ps-event",children:_.warnings[0]}),G&&$e?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:Re.idle,onChange:Lt=>De(Be=>({...Be,idle:Lt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:Re.active,onChange:Lt=>De(Be=>({...Be,active:Lt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:Ne,onClick:()=>zt(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:Ne,onClick:()=>se(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:Ne,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>zt(!1),children:Ne?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[Ee.city_name||"Ipojuca - PE"," · R$ ",Number(Ee.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),$e&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>se(!0),children:"Calibrar (W)"})]})]})})()]})]}),!dt&&tt==="ACTIONS"&&(()=>{var Be,mn,rs,cn,jr,ss;const _=yh.map(gt=>({...gt,items:d.filter(Ot=>Ni(Ot).group===gt.id)})).filter(gt=>gt.items.length>0&&(ot==="ALL"||ot===gt.id)),V=((Be=Y==null?void 0:Y.sync)==null?void 0:Be.status)||"NONE",ie=V==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:V==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:V==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},_e=((mn=Y==null?void 0:Y.blocked_domains)==null?void 0:mn.length)||0,$e=((rs=Y==null?void 0:Y.blocked_apps)==null?void 0:rs.length)||0,Mt=((cn=Y==null?void 0:Y.allowed_domains)==null?void 0:cn.length)||0,zt=(f==null?void 0:f.role)==="ADMIN_N2"&&!!P,Xt=(f==null?void 0:f.role)==="ADMIN_N2"||(f==null?void 0:f.role)==="TECH_N1",rt=(m==null?void 0:m.active_session)||null,qe=!!(m!=null&&m.can_connect),tn=!!(m!=null&&m.config_enabled),Lt=rt?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:tn?m!=null&&m.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:qe?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[m&&r.jsxs(L1,{$active:!!rt,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Qa,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":rt?"ACTIVE":tn?qe?"READY":m.last_error?"ERROR":"PENDING":"DISABLED",style:{background:Lt.bg,color:Lt.color},children:Lt.label})]}),r.jsx("div",{className:"ra-meta",children:qe?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:el(m.rustdesk_id)}),m.rustdesk_version?` · v${m.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):tn?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),m.last_error&&r.jsx("div",{className:"ra-error",children:he(m.last_error)}),rt&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:he(rt.user_name||"TI")}),rt.reason?` · ${he(rt.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:Xt?r.jsxs(r.Fragment,{children:[qe?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>T({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(Qa,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):B&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:de.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>B(),children:"Configurar Acesso Remoto"}),rt&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:x.ending,onClick:()=>Je(rt.session_uuid),children:[r.jsx(js,{size:12}),r.jsx("span",{children:x.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:de.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),Y&&r.jsxs(Eh,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[_e+$e>0?r.jsx(Vy,{size:13}):r.jsx(bd,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":V,style:{background:ie.bg,color:ie.color},children:ie.label})]}),r.jsx("div",{className:"ps-counts",children:_e+$e>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:_e})," ",_e===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:$e})," ",$e===1?"programa bloqueado":"programas bloqueados",Mt>0?` · ${Mt} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),V==="ERROR"&&((jr=Y.sync)==null?void 0:jr.last_error)&&r.jsx("div",{className:"ps-error",children:he(Y.sync.last_error)}),((ss=Y.sync)==null?void 0:ss.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",he(Y.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(Y.matched_policies||[]).length>0?`Regras: ${Y.matched_policies.map(gt=>he(gt.name)).slice(0,2).join(", ")}${Y.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),zt&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>P(Q),children:"Gerenciar bloqueios"})]})]}),r.jsxs(B1,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(H1,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(_h,{type:"button",$active:ot==="ALL",onClick:()=>Yt("ALL"),children:["Todas (",d.length,")"]}),yh.map(gt=>r.jsx(_h,{type:"button",$active:ot===gt.id,onClick:()=>Yt(gt.id),children:gt.id==="SYSTEM"?"Sistema":gt.label},gt.id))]}),_.map(gt=>r.jsxs(U1,{children:[r.jsxs(W1,{children:[r.jsx("span",{children:gt.label}),r.jsx("span",{className:"grp-count",children:gt.items.length})]}),r.jsx(V1,{children:gt.items.map(Ot=>{const Lr=Ot.permittedForCurrentUser,An=q===Ot.code,nn=Ni(Ot),un=nn.Icon,Or=Ot.riskLevel==="MEDIUM"||Ot.riskLevel==="HIGH";return r.jsxs(G1,{type:"button",$risk:Ot.riskLevel,disabled:!Lr||An,onClick:()=>vr(Ot),title:he(Ot.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(un,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:nn.label}),r.jsx("span",{className:"act-sub",children:nn.subtitle})]}),r.jsx("span",{className:"act-trail",children:Lr?An?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[Or&&r.jsx("span",{className:"act-risk-pill",children:W0[Ot.riskLevel]||Ot.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(Xu,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},Ot.code)})})]},gt.id))]})})(),!dt&&tt==="CHAT"&&L&&r.jsx(Y1,{children:l.length===0?r.jsxs(K1,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(_=>{const V=_.direction==="SERVER_TO_CLIENT",ie=_.created_at?new Date(_.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(Q1,{$fromTi:V,children:r.jsxs(X1,{$fromTi:V,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:he(_.sender)}),ie&&r.jsx("span",{className:"cb-time",children:ie})]}),r.jsx("div",{children:he(_.message)}),V&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(_.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(Yy,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(_s,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},_.id)})})]}),!dt&&tt==="DIAG"&&r.jsx(ku,{children:r.jsxs(z1,{type:"button",onClick:io,disabled:we,children:[r.jsx(Nl,{size:14}),r.jsx("span",{children:we?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!dt&&tt==="ACTIONS"&&(()=>{const _=ts[0]||null,V=ft||(_?{taskId:_.task_id,taskCode:_.task_code,title:Ni({code:_.task_code,title:_.task_code}).label,status:_.status||"COMPLETED",summary:he(_.output_summary||"Execução registrada no histórico."),timestamp:new Date(_.completed_at||_.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find($e=>$e.code===_.task_code)||null}:null),ie=V?$h(V.status):null,_e=V&&(V.status==="RUNNING"||V.status==="DISPATCHED"||V.status==="PENDING");return r.jsx(ku,{children:r.jsxs(q1,{$tone:ie?ie.color:de.colors.textMuted,$pulsing:!!_e,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:V?`Última ação: ${V.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:V?`${ie.label} · ${V.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),V&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>Ge(V),children:"Ver retorno"})]})})})(),!dt&&tt==="CHAT"&&L&&r.jsx(ku,{children:(f==null?void 0:f.role)!=="VIEWER"?r.jsxs(J1,{onSubmit:br,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:Ae,onChange:_=>fe(_.target.value)}),r.jsxs("button",{type:"submit",disabled:pe||!Ae.trim(),children:[r.jsx(Fy,{size:13}),r.jsx("span",{children:"Enviar"})]})]}):r.jsx("div",{style:{fontSize:"0.74rem",color:de.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(Ye==null?void 0:Ye.open)&&r.jsx(Ei,{onClick:()=>ht(null),children:r.jsxs(_i,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(Ci,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx($i,{$tone:"brand",children:r.jsx(Es,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:he(Q.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Q.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Yr,{type:"button",onClick:()=>ht(null),"aria-label":"Fechar",children:r.jsx(Zr,{size:15})})})]}),Ye.loading&&r.jsxs(Ch,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(_s,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),Ye.error&&r.jsx(Ro,{$tone:"danger",children:Ye.error}),!Ye.loading&&Ye.printers.length>0&&r.jsx(nb,{children:Ye.printers.map(_=>{const V=_.id===Ye.selectedId;return r.jsxs(rb,{$selected:V,$source:_.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:V,onChange:()=>ht(ie=>ie&&{...ie,selectedId:_.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(Es,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:_.name}),r.jsx("span",{className:"pr-tag",children:_.source==="NETWORK"?"Rede":_.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[_.ip_address,_.model?` · ${_.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:V&&r.jsx(Kn,{size:11,strokeWidth:2.4})})]},_.id)})}),r.jsxs(Ao,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(fn,{type:"button",onClick:()=>ht(null),children:"Cancelar"}),r.jsx(fn,{type:"button",$variant:"primary",disabled:!Ye.selectedId,onClick:Pr,children:"Instalar impressora"})]})]})]})}),_t.open&&r.jsx(Ei,{onClick:()=>mt({open:!1,task:null}),children:r.jsxs(_i,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[r.jsxs(Ci,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx($i,{$tone:"danger",children:r.jsx(js,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Requer confirmação"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Yr,{type:"button",onClick:()=>mt({open:!1,task:null}),"aria-label":"Fechar",children:r.jsx(Zr,{size:15})})})]}),r.jsxs(_u,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:he(Q.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:Q.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),r.jsx(Ro,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(Ao,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(fn,{type:"button",onClick:()=>mt({open:!1,task:null}),children:"Cancelar"}),r.jsxs(fn,{type:"button",$variant:"danger",onClick:Rn,children:[r.jsx(js,{size:13}),r.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),Te&&(()=>{const V=Ni({code:Te.taskCode,title:Te.title}).Icon,ie=$h(Te.status),_e=sb(Te.summary),$e=Te.status==="RUNNING"||Te.status==="DISPATCHED"||Te.status==="PENDING",Mt=Te.status==="FAILED"||Te.status==="EXPIRED",zt=Mt?"error":$e?"active":"done",Xt=Mt?"error":$e?"pending":"done";return r.jsx(Ei,{onClick:Ln,children:r.jsxs(_i,{onClick:rt=>rt.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Te.title}`,children:[r.jsxs(Ci,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx($i,{$tone:ie.tone==="danger"?"danger":ie.tone==="warning"?"warning":"brand",children:r.jsx(V,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Te.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:he(Q.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Q.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Te.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(jh,{$color:ie.color,$bgColor:ie.bg,children:[r.jsx("span",{className:"dot"}),ie.label]}),r.jsx(Yr,{type:"button",onClick:Ln,"aria-label":"Fechar",children:r.jsx(Zr,{size:15})})]})]}),r.jsxs(Z1,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Eu,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(Kn,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Eu,{$state:zt,children:[r.jsx("span",{className:"st-mark",children:zt==="done"?r.jsx(Kn,{size:10,strokeWidth:2.5}):zt==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:zt==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Eu,{$state:Xt,children:[r.jsx("span",{className:"st-mark",children:Xt==="done"?r.jsx(Kn,{size:10,strokeWidth:2.5}):Xt==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:Xt==="error"?"Falha / TTL":"Retorno recebido"})]})]}),_e.structured?r.jsx(eb,{children:_e.items.map((rt,qe)=>r.jsxs(tb,{children:[r.jsx("dt",{children:rt.label}),r.jsx("dd",{children:rt.value})]},qe))}):r.jsxs(Ch,{$tone:ie.tone==="danger"?"danger":ie.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Mt?r.jsx(to,{size:16}):$e?r.jsx(_s,{size:16}):r.jsx(Kn,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:ie.lead}),r.jsx("span",{className:"on-msg",children:_e.message})]})]}),r.jsxs(Ao,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(fn,{type:"button",$variant:"ghost",$copied:jt==="report",onClick:()=>Cn("report",_e.message),title:"Copiar saída completa da tarefa",children:[jt==="report"?r.jsx(Kn,{size:13}):r.jsx(Fo,{size:13}),r.jsx("span",{children:jt==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Te.taskRef&&!$e&&r.jsxs(fn,{type:"button",onClick:()=>or(Te.taskRef,Te.paramsRef||{}),children:[r.jsx(Nl,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(fn,{type:"button",$variant:"primary",onClick:Ln,children:"Fechar"})]})]})]})})})(),At&&r.jsx(Ei,{onClick:()=>kn(!1),children:r.jsxs(_i,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(Ci,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx($i,{$tone:"danger",children:r.jsx(kl,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover equipamento do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação permanente"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Registrada na auditoria"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Yr,{type:"button",onClick:()=>kn(!1),"aria-label":"Fechar",children:r.jsx(Zr,{size:15})})})]}),r.jsxs(_u,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:he(Q.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:Q.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:he(Q.sector_name||"N/D")})]})]}),r.jsx(Ro,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),r.jsxs(Ao,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(fn,{type:"button",onClick:()=>kn(!1),children:"Cancelar"}),r.jsx(fn,{type:"button",$variant:"danger",onClick:async()=>{kn(!1),E&&await E(Q.id)},children:"Confirmar remoção"})]})]})]})}),x.open&&r.jsx(Ei,{onClick:()=>!x.busy&&!x.ending&&T(_=>({..._,open:!1})),children:r.jsxs(_i,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(Ci,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx($i,{$tone:"brand",children:r.jsx(Qa,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:x.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:he(Q.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",el(((Mr=x.connection)==null?void 0:Mr.rustdesk_id)||(m==null?void 0:m.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Yr,{type:"button",onClick:()=>T(_=>({..._,open:!1})),"aria-label":"Fechar",children:r.jsx(Zr,{size:15})})})]}),x.error&&r.jsx(Ro,{$tone:"danger",children:x.error}),x.step==="CONFIRM"?r.jsxs("form",{onSubmit:W,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(_u,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:he(Q.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:el(m==null?void 0:m.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(m==null?void 0:m.server_host)||"Self-Hosted"})]})]}),r.jsxs(O1,{children:[r.jsx("label",{htmlFor:"remote-session-reason",children:"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),r.jsx("input",{id:"remote-session-reason",type:"text",maxLength:255,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:x.reason,onChange:_=>T(V=>({...V,reason:_.target.value}))})]}),r.jsx(Ro,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(Ao,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(fn,{type:"button",disabled:x.busy,onClick:()=>T(_=>({..._,open:!1})),children:"Cancelar"}),r.jsx(fn,{type:"submit",$variant:"primary",disabled:x.busy,"data-remote-confirm-connect":"true",children:x.busy?"Abrindo sessão...":"Conectar agora"})]})]})]}):r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Ro,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(D1,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((Se=x.connection)==null?void 0:Se.launch_uri)||"#","data-remote-launch-uri":((Fn=x.connection)==null?void 0:Fn.launch_uri)||"",children:[r.jsx(Qa,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((Ht=x.connection)==null?void 0:Ht.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(F1,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:el((zr=x.connection)==null?void 0:zr.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((Sr=x.connection)==null?void 0:Sr.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(Wy,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:x.showPassword?((Dn=x.connection)==null?void 0:Dn.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(fn,{type:"button",onClick:()=>T(_=>({..._,showPassword:!_.showPassword})),children:[x.showPassword?r.jsx(Bm,{size:13}):r.jsx(Dm,{size:13}),r.jsx("span",{children:x.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(fn,{type:"button",$copied:x.copiedPass,onClick:()=>{var _,V;(_=x.connection)!=null&&_.session_password&&((V=navigator.clipboard)==null||V.writeText(x.connection.session_password).catch(()=>{}),T(ie=>({...ie,copiedPass:!0})),setTimeout(()=>T(ie=>({...ie,copiedPass:!1})),1800))},children:[x.copiedPass?r.jsx(Kn,{size:13}):r.jsx(Fo,{size:13}),r.jsx("span",{children:x.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(Ao,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:de.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(fn,{type:"button",disabled:x.ending,onClick:()=>T(_=>({..._,open:!1})),children:"Manter aberta"}),r.jsxs(fn,{type:"button",$variant:"danger",disabled:x.ending,"data-remote-end-session":"true",onClick:()=>{var _;return Je((_=x.session)==null?void 0:_.session_uuid)},children:[r.jsx(js,{size:13}),r.jsx("span",{children:x.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const Ih={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},Rh={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},Ah={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function ab(e,s=15){switch(e){case"PRINTER":return r.jsx(Es,{size:s});case"SWITCH":return r.jsx(vd,{size:s});case"ROUTER":case"ACCESS_POINT":return r.jsx(Hm,{size:s});case"UPS":return r.jsx(js,{size:s});default:return r.jsx(Ho,{size:s})}}function lb(e){if(e==null||Number.isNaN(Number(e)))return"—";const s=Math.max(0,Math.floor(Number(e))),i=Math.floor(s/86400),l=Math.floor(s%86400/3600),d=Math.floor(s%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const cb=N.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,ub=N.aside`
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
`,db=N.div`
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
`,pb=N.button`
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
`,fb=N.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Th=N.span`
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
`,hb=N.button`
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
`,mb=N.div`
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
`,Qr=N.section`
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
`,Ph=N.div`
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
`,gb=N.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,xb=N.div`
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
`,yb=N.div`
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
`,bb=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Xr=N.button`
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
`,tl=N.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,vb=N.div`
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
`,Mh=N.div`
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
`,wb=N.div`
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
`,Sb=N.div`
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
`,jb=N.table`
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
`,kb=N.div`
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
`;function Nb({token:e,deviceId:s,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:f,onDeletedDevice:h,onUpdatedDevice:b,onOpenUnitInMap:v,onOpenProbeMachine:F}){var le,Ae,fe,pe,ge,Pe;const[P,B]=j.useState(null),[z,Z]=j.useState(30),[te,ne]=j.useState(!0),[L,U]=j.useState(!1),[E,I]=j.useState(!1),[oe,q]=j.useState(null),ce=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",Y=(i==null?void 0:i.role)==="ADMIN_N2",ye=j.useCallback(async()=>{if(!(!e||!s))try{const $=await Oe.getNetworkDeviceDetail(e,s,z);B($)}catch($){q({tone:"danger",text:$.message||"Falha ao carregar ativo de rede."})}finally{ne(!1)}},[e,s,z]);if(j.useEffect(()=>{ne(!0),q(null),ye()},[ye,l]),!s)return null;const m=(P==null?void 0:P.device)||null,Fe=(P==null?void 0:P.snapshots)||[],Ee=(P==null?void 0:P.alerts)||[],me=(P==null?void 0:P.unit_probe)||null,G=(P==null?void 0:P.print_audit)||null,se=(m==null?void 0:m.metrics)||{},Re=Ih[m==null?void 0:m.device_type]||Ih.OTHER,De=m!=null&&m.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:Rh[m==null?void 0:m.health_status]||Rh.UNKNOWN,Ne=()=>{var Te;const $=(m==null?void 0:m.ip_address)||(m==null?void 0:m.hostname);$&&((Te=navigator.clipboard)==null||Te.writeText($).catch(()=>{}),I(!0),setTimeout(()=>I(!1),1800))},R=async()=>{var $;if(!(!m||L)){U(!0),q(null);try{const Te=await Oe.probeNetworkDeviceNow(e,m.id);q({tone:"ok",text:`Sondagem imediata enviada para a sonda ${(($=Te.probe_machine)==null?void 0:$.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Te){q({tone:"danger",text:Te.message})}finally{U(!1)}}},D=async()=>{if(!(!m||L)){U(!0),q(null);try{const $=!m.maintenance_mode,Te=await Oe.updateNetworkDevice(e,m.id,{maintenance_mode:$});q({tone:"ok",text:$?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),b==null||b(Te.device),await ye()}catch($){q({tone:"danger",text:$.message})}finally{U(!1)}}},K=async $=>{try{await Oe.acknowledgeNetworkAlert(e,$),await ye()}catch(Te){q({tone:"danger",text:Te.message})}},x=async($,Te)=>{if(!(!ce||L||!$)){U(!0),q(null);try{await Oe.dispatchAuthorizedTask(e,{machineId:$,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(m==null?void 0:m.name)||(m==null?void 0:m.ip_address)})`}),q({tone:"ok",text:`Reinício do Spooler enviado para ${Te||"a estação"}. A fila deve normalizar em instantes.`})}catch(Ge){q({tone:"danger",text:Ge.message||"Falha ao reiniciar spooler."})}finally{U(!1)}}},T=async()=>{if(!(!m||!Y||L)&&window.confirm(`Remover "${m.name}" (${m.ip_address||m.hostname||"sem IP"}) do monitoramento?`)){U(!0);try{await Oe.deleteNetworkDevice(e,m.id),h==null||h(m.id),d==null||d()}catch($){q({tone:"danger",text:$.message}),U(!1)}}},we=Math.max(20,...Fe.map($=>$.latency_ms!==null&&$.latency_ms!==void 0?Number($.latency_ms):0));return r.jsx(cb,{onClick:d,"data-network-drawer":"true",children:r.jsxs(ub,{onClick:$=>$.stopPropagation(),children:[r.jsxs(db,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[ab(m==null?void 0:m.device_type,13),Re.label,m!=null&&m.unit_name?` · ${m.unit_name}`:""]}),r.jsx("h2",{children:(m==null?void 0:m.name)||(te?"Carregando ativo...":"Ativo de Rede")}),m&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Th,{$bg:De.bg,$fg:De.fg,$dot:De.dot,children:[r.jsx("span",{className:"dot"}),De.label]}),r.jsxs(hb,{type:"button",onClick:Ne,title:m.ip_address?"Copiar endereço IP":"Copiar hostname",children:[m.ip_address||m.hostname||"Aguardando DHCP",E?r.jsx(Kn,{size:12}):r.jsx(Fo,{size:12})]}),m.hostname&&m.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:m.hostname}),m.sector_name&&r.jsx("span",{children:m.sector_name})]})]}),r.jsx(pb,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:r.jsx(Zr,{size:16})})]}),r.jsxs(fb,{children:[te&&!m&&r.jsx(tl,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),oe&&r.jsx(tl,{$tone:oe.tone,children:oe.text}),m&&r.jsxs(r.Fragment,{children:[m.status_reason&&m.health_status!=="ONLINE"&&r.jsxs(tl,{$tone:m.health_status==="OFFLINE"||m.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",m.status_reason]}),r.jsxs(mb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:m.latency_ms!==null&&m.latency_ms!==void 0?`${m.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:m.packet_loss_pct!==null&&m.packet_loss_pct!==void 0?`${m.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:lb(m.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:se.snmp_ok?"Ativo":se.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(Qr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(bd,{size:14})," Ações operacionais"]}),(me==null?void 0:me.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:me.elected_machine.hostname}),me.failover_active?" (failover)":""]})]}),r.jsxs(bb,{children:[ce&&r.jsxs(Xr,{type:"button",$variant:"primary",onClick:R,disabled:L,children:[r.jsx(Nl,{size:14})," Testar agora"]}),(me==null?void 0:me.elected_machine)&&F&&r.jsxs(Xr,{type:"button",onClick:()=>F(me.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(Ui,{size:14}),me.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),m.management_url&&r.jsx(Xr,{type:"button",onClick:()=>window.open(m.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),m.sector_id&&v&&r.jsxs(Xr,{type:"button",onClick:()=>{v(m.unit_id,m.id),d==null||d()},children:[r.jsx(El,{size:14})," Ver no Mapa 3D"]}),ce&&r.jsx(Xr,{type:"button",onClick:D,disabled:L,children:m.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),ce&&f&&r.jsxs(Xr,{type:"button",onClick:()=>f(m),children:[r.jsx(yl,{size:14})," Editar"]}),Y&&r.jsxs(Xr,{type:"button",$variant:"danger",onClick:T,disabled:L,children:[r.jsx(kl,{size:14})," Excluir"]})]})]}),m.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(Qr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Es,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[se.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:se.printer_status}),se.page_count!==null&&se.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(se.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(se.printer_errors)&&se.printer_errors.length>0&&r.jsxs(tl,{$tone:"danger",children:[r.jsx(to,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",se.printer_errors.join(" · ")]}),Array.isArray(se.toners)&&se.toners.length>0?se.toners.map(($,Te)=>{const Ge=$.level_pct,ft=Ge!==null&&Ge<=Number(m.toner_crit_pct??5),vt=Ge!==null&&!ft&&Ge<=Number(m.toner_warn_pct??15),ot=$.color&&$.color.startsWith("#")?$.color:Ah[$.color]||Ah.black;return r.jsxs(Ph,{$color:ot,$warn:vt,$crit:ft,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:$.name}),r.jsx("span",{className:"t-pct",children:Ge!==null?`${Ge}%`:$.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Ge!==null?Ge:100}%`}})})]},`${$.name}-${Te}`)}):r.jsx("span",{className:"sec-sub",children:se.snmp_ok||se.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(Qr,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(_s,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((le=G==null?void 0:G.live_queue)==null?void 0:le.length)||0," na fila das estações",(G==null?void 0:G.ipp_queued_count)!==null&&(G==null?void 0:G.ipp_queued_count)!==void 0?` · ${G.ipp_queued_count} na impressora (IPP)`:""]})]}),G!=null&&G.live_queue&&G.live_queue.length>0?G.live_queue.map($=>r.jsxs(kb,{$err:!!$.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[$.user_name," · ",$.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[$.job_status,$.pages_total>0?` · ${$.pages_printed}/${$.pages_total} pág(s)`:""]})]}),ce&&$.machine_id&&r.jsx(Xr,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:L,onClick:()=>x($.machine_id,$.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${$.machine_id}-${$.spooler_job_id}-${$.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(Qr,{"data-printer-audit":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Ho,{size:14})," Impressões auditadas (por quem)"]}),r.jsx(wb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map($=>r.jsx("button",{type:"button",className:z===$.d?"active":"",onClick:()=>Z($.d),children:$.label},$.d))})]}),r.jsxs(Sb,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((Ae=G==null?void 0:G.totals)==null?void 0:Ae.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs (",z,"d)"]}),r.jsx("span",{className:"mk-val",children:((fe=G==null?void 0:G.totals)==null?void 0:fe.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((pe=G==null?void 0:G.totals)==null?void 0:pe.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((ge=G==null?void 0:G.totals)==null?void 0:ge.errors_period)||0)>0?"#C81E1E":void 0},children:((Pe=G==null?void 0:G.totals)==null?void 0:Pe.errors_period)??0})]})]}),G!=null&&G.by_user&&G.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(jb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:G.by_user.slice(0,8).map($=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:$.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:($.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:$.jobs_count}),r.jsx("td",{className:"num",children:$.pages_total})]},$.user_name))})]}),G.recent_jobs&&G.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),G.recent_jobs.slice(0,6).map($=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:$.user_name})," · ",$.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:$.status==="ERROR"?"#C81E1E":"#334155"},children:[$.status==="ERROR"?"Erro":`${$.pages} pág`," ·"," ",new Date($.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},$.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(m.device_type==="SWITCH"||m.device_type==="ROUTER"||m.device_type==="ACCESS_POINT")&&r.jsxs(Qr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(vd,{size:14})," Interfaces & Portas"]}),se.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:se.ports_up??0})," / ",se.ports_total," UP"]}):null]}),Array.isArray(se.ports)&&se.ports.length>0?r.jsx(gb,{children:se.ports.map($=>r.jsxs(xb,{$up:$.status==="UP",title:`${$.name} — ${$.status}${$.speed_mbps?` (${$.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",$.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:$.name}),r.jsx("span",{className:"p-spd",children:$.status==="UP"?$.speed_mbps>=1e3?`${($.speed_mbps/1e3).toFixed(0)} Gbps`:$.speed_mbps?`${$.speed_mbps} Mbps`:"UP":"DOWN"})]},`${$.index}-${$.name}`))}):r.jsx("span",{className:"sec-sub",children:se.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),m.device_type==="UPS"&&r.jsxs(Qr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(js,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Th,{$bg:se.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:se.on_battery?"#991B1B":"#166534",$dot:se.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),se.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(Ph,{$color:se.battery_pct!==null&&se.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:se.battery_pct!==null&&se.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:se.battery_pct!==null&&se.battery_pct!==void 0?`${se.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${se.battery_pct??0}%`}})})]}),r.jsxs(Mh,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:se.input_voltage!==null&&se.input_voltage!==void 0?`${se.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:se.output_load_pct!==null&&se.output_load_pct!==void 0?`${se.output_load_pct}%`:"—"})]})]}),Fe.length>0&&r.jsxs(Qr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(_s,{size:14})," Últimas ",Fe.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(yb,{children:Fe.map(($,Te)=>{const Ge=$.health_status==="OFFLINE"||$.health_status==="CRITICAL",ft=$.health_status==="WARNING",vt=Ge?100:Math.max(18,Math.min(100,Math.round(($.latency_ms||3)/we*100))),ot=Ge?"#C81E1E":ft?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${vt}%`,background:ot},title:`${$.health_status} · ${$.latency_ms!==null?`${$.latency_ms}ms`:"sem resposta"}`},$.id||Te)})})]}),Ee.length>0&&r.jsxs(Qr,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(to,{size:14})," Histórico de alertas (",Ee.length,")"]})}),Ee.slice(0,6).map($=>r.jsxs(vb,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:$.message}),r.jsxs("div",{className:"a-meta",children:[$.status," · ",$.alert_type,$.acknowledged_by?` · Reconhecido por ${$.acknowledged_by}`:""]})]}),$.status==="OPEN"&&ce&&r.jsxs(Xr,{type:"button",onClick:()=>K($.id),children:[r.jsx(qy,{size:13})," Reconhecer"]})]},$.id))]}),r.jsxs(Qr,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(Mh,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:m.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:m.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:m.hostname||m.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:m.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:m.hostname&&m.mac_address?"Automático (Hostname/DNS + MAC)":m.hostname?"Automático (Hostname/DNS)":m.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(se.open_ports)&&se.open_ports.length>0?se.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:m.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[m.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:m.last_checked_at?`${new Date(m.last_checked_at).toLocaleString("pt-BR")} (${m.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const Do="__NO_NEIGHBORHOOD__",Eb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],zh={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Zs(e){return he(String((e==null?void 0:e.neighborhood)||"").trim())}function Uo(e){return Zs(e)||Do}function nl(e){return e===Do?"Sem bairro":e}function Lh(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const _b=Yi`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Cb=N.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,$b=N.button`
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
    background: ${({$dotColor:e})=>e||bt.CRITICAL.accent};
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
`,Ib=N.div`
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
`,Oh=N.button`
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
`,Rb=N.div`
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
  animation: ${_b} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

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
`,Ab=N.div`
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
`,Tb=N.button`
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
`,Pb=N.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,Fh=N.button`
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
    background: ${bt.CRITICAL.accent};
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
`,Mb=N.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,zb=N.div`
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
`,Lb=N.button`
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
    color: ${bt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${bt.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${Fi};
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
`,Ob=N.div`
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
`,Fb=N.div`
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
`;function Db({units:e=[],selectedUnitId:s=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Re,De,Ne;const[f,h]=j.useState(!1),[b,v]=j.useState(""),[F,P]=j.useState(0),B=j.useRef(null),z=j.useRef(null),Z=j.useMemo(()=>e.find(R=>Number(R.id)===Number(s))||e[0]||null,[e,s]),te=j.useMemo(()=>{var D,K;const R=new Map;for(const x of e){const T=Uo(x),we=R.get(T)||{key:T,label:nl(T),count:0,criticalCount:0,totalMachines:0};we.count+=1,we.criticalCount+=Number(((D=x.summary)==null?void 0:D.CRITICAL)||0),we.totalMachines+=Number(((K=x.summary)==null?void 0:K.total)||0),R.set(T,we)}return[...R.values()].sort((x,T)=>x.key===Do?1:T.key===Do?-1:x.label.localeCompare(T.label,"pt-BR"))},[e]),ne=j.useMemo(()=>i==="ALL"?"ALL":te.some(R=>R.key===i)?i:"ALL",[i,te]),L=j.useMemo(()=>ne==="ALL"?e:e.filter(R=>Uo(R)===ne),[e,ne]),U=j.useMemo(()=>{const R=Lh(b.trim());return R?L.filter(D=>Lh(`${he(D.name)} ${D.code||""} ${Zs(D)} ${zh[D.unit_type]||D.unit_type||""}`).includes(R)):L},[L,b]),E=j.useMemo(()=>{if(!(ne==="ALL"&&!b.trim()&&te.length>1))return[{key:"FLAT",label:null,items:U}];const D=new Map;for(const K of U){const x=Uo(K);D.has(x)||D.set(x,{key:x,label:nl(x),items:[]}),D.get(x).items.push(K)}return[...D.values()].sort((K,x)=>K.key===Do?1:x.key===Do?-1:K.label.localeCompare(x.label,"pt-BR"))},[U,ne,b,te.length]),I=j.useMemo(()=>E.flatMap(R=>R.items),[E]);j.useEffect(()=>{if(!f)return;const R=D=>{B.current&&!B.current.contains(D.target)&&h(!1)};return document.addEventListener("mousedown",R),()=>document.removeEventListener("mousedown",R)},[f]),j.useEffect(()=>{const R=D=>{var K,x;if((D.ctrlKey||D.metaKey)&&D.key.toLowerCase()==="k"){const T=String(((K=document.activeElement)==null?void 0:K.tagName)||"").toLowerCase();if(!!((x=document.activeElement)!=null&&x.closest('[role="dialog"]'))&&(T==="input"||T==="textarea"||T==="select"))return;D.preventDefault(),h(le=>!le)}else D.key==="Escape"&&f&&h(!1)};return window.addEventListener("keydown",R),()=>window.removeEventListener("keydown",R)},[f]),j.useEffect(()=>{if(f){const R=I.findIndex(D=>Number(D.id)===Number(s));P(R>=0?R:0),setTimeout(()=>{var D;return(D=z.current)==null?void 0:D.focus()},20)}else v("")},[f]),j.useEffect(()=>{P(0)},[ne,b]);const oe=R=>{R&&(d&&d(R.id),h(!1))},q=R=>{if(L.length<=1)return;const D=L.findIndex(x=>Number(x.id)===Number(s)),K=D<0?0:(D+R+L.length)%L.length;d&&d(L[K].id)},ce=R=>{if(R.key==="ArrowDown")R.preventDefault(),I.length>0&&P(D=>(D+1)%I.length);else if(R.key==="ArrowUp")R.preventDefault(),I.length>0&&P(D=>(D-1+I.length)%I.length);else if(R.key==="Enter"){R.preventDefault();const D=I[F];D&&oe(D)}else R.key==="Escape"&&(R.preventDefault(),h(!1))},Y=ne!=="ALL"?nl(ne):Zs(Z)||"Todas",ye=he((Z==null?void 0:Z.name)||"Selecionar unidade"),m=Number(((Re=Z==null?void 0:Z.summary)==null?void 0:Re.total)||0),Fe=Number(((De=Z==null?void 0:Z.summary)==null?void 0:De.CRITICAL)||0)>0,Ee=Number(((Ne=Z==null?void 0:Z.summary)==null?void 0:Ne.OFFLINE_24H)||0)>0,me=Fe?bt.CRITICAL.accent:Ee?bt.OFFLINE_24H.accent:null,G=L.findIndex(R=>Number(R.id)===Number(s)),se=ne==="ALL"?"todas as unidades":`bairro ${nl(ne)}`;return r.jsxs(Cb,{ref:B,"data-unit-picker":"root",children:[r.jsxs($b,{type:"button","data-unit-picker":"trigger",$open:f,$hasFilter:ne!=="ALL",$dotColor:me,"aria-haspopup":"listbox","aria-expanded":f,title:`Unidade ativa: ${ye} · ${Y} (${m} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h(R=>!R),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(El,{size:12}),r.jsx("span",{children:Y})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:ye}),r.jsx("span",{className:"p-cnt",children:m}),me&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(bl,{size:13})})]}),L.length>1&&r.jsxs(Ib,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(Oh,{type:"button","data-unit-picker":"prev",onClick:()=>q(-1),title:`Unidade anterior em ${se} (${G>=0?`${G+1}/${L.length}`:L.length})`,"aria-label":`Unidade anterior em ${se}`,children:r.jsx(yd,{size:13})}),r.jsx(Oh,{type:"button","data-unit-picker":"next",onClick:()=>q(1),title:`Próxima unidade em ${se} (${G>=0?`${G+1}/${L.length}`:L.length})`,"aria-label":`Próxima unidade em ${se}`,children:r.jsx(Xu,{size:13})})]}),f&&r.jsxs(Rb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(Ab,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(Fm,{size:14})}),r.jsx("input",{ref:z,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:b,onChange:R=>v(R.target.value),onKeyDown:ce}),b&&r.jsx(Tb,{type:"button",onClick:()=>v(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(Zr,{size:13})})]}),r.jsxs(Pb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(Fh,{type:"button",role:"tab","aria-selected":ne==="ALL","data-neighborhood-chip":"ALL",$active:ne==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),te.map(R=>{const D=ne===R.key;return r.jsxs(Fh,{type:"button",role:"tab","aria-selected":D,"data-neighborhood-chip":R.key,$active:D,onClick:()=>l&&l(D?"ALL":R.key),title:`${R.label}: ${R.count} ${R.count===1?"unidade":"unidades"} (${R.totalMachines} PCs)`,children:[R.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:R.label}),r.jsx("span",{className:"n-cnt",children:R.count})]},R.key)})]}),r.jsx(Mb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:I.length===0?r.jsxs(Ob,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{v(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(R=>r.jsxs(qt.Fragment,{children:[R.label&&r.jsxs(zb,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(El,{size:11}),r.jsx("span",{children:R.label})]}),r.jsxs("span",{className:"g-cnt",children:[R.items.length," ",R.items.length===1?"unidade":"unidades"]})]}),R.items.map(D=>{var $,Te,Ge,ft;const K=I.findIndex(vt=>Number(vt.id)===Number(D.id)),x=Number(D.id)===Number(s),T=K===F,we=he(D.name),le=Zs(D),Ae=zh[D.unit_type]||D.unit_type||"USF",fe=Number((($=D.summary)==null?void 0:$.total)||0),pe=Number(((Te=D.summary)==null?void 0:Te.CRITICAL)||0),ge=Number(((Ge=D.summary)==null?void 0:Ge.OFFLINE_24H)||0),Pe=Number(((ft=D.summary)==null?void 0:ft.pending_messages)||0);return r.jsxs(Lb,{type:"button",role:"option","aria-selected":x,"data-unit-option":D.id,$selected:x,$highlighted:T,onMouseEnter:()=>P(K),onClick:()=>oe(D),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:we})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:Ae}),D.code&&r.jsxs("span",{children:["· ",D.code]}),!R.label&&le&&r.jsxs("span",{children:["· ",le]})]})]}),r.jsxs("div",{className:"u-right",children:[pe>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${pe} em estado crítico`,children:["● ",pe]}),ge>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${ge} offline há mais de 24h`,children:[r.jsx(_s,{size:10}),ge]}),Pe>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${Pe} mensagem(ns) pendente(s)`,children:[r.jsx(Qs,{size:10}),Pe]}),r.jsxs("span",{className:"u-pcs",children:[fe," ",fe===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:x&&r.jsx(Kn,{size:13,strokeWidth:2.4})})]})]},D.id)})]},R.key))}),r.jsxs(Fb,{children:[r.jsxs("span",{children:[I.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",te.length," ",te.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Bb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Cu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Hb=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function Dh(e,s="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||s}function Bh(e,s=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(s||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const Ub=N.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,Wb=N.div`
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
`,Vb=N.div`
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
`,Gb=N.button`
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
`,Hh=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,To=N.button`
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
`,qb=N.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,Po=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,hn=N.div`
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
`,Yb=N.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,Kb=N.button`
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
`,$u=N.label`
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
`,Qb=N.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Xb=N.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,Ri=N.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,Jb=N.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,Uh=N.button`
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
`;function Zb({isOpen:e,initialMode:s="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:f=[],onClose:h,onCreateUnit:b,onUpdateUnit:v,onDeleteUnit:F,onCreateSector:P,onUpdateSector:B,onDeleteSector:z,onApplyCorporateTemplate:Z=null,onReorganizeUnitLayout:te=null,defaultFloorLevel:ne=1}){var _n;const[L,U]=j.useState(s),[E,I]=j.useState(!1),[oe,q]=j.useState(""),[ce,Y]=j.useState(""),[ye,m]=j.useState(""),[Fe,Ee]=j.useState(!1),[me,G]=j.useState("USF"),[se,Re]=j.useState(""),[De,Ne]=j.useState(""),[R,D]=j.useState(!0),[K,x]=j.useState(""),T=j.useMemo(()=>{const W=new Set(Eb);for(const Je of i){const wt=Zs(Je);wt&&W.add(wt)}return[...W].sort((Je,wt)=>Je.localeCompare(wt,"pt-BR"))},[i]),[we,le]=j.useState(""),[Ae,fe]=j.useState(""),[pe,ge]=j.useState(!1),[Pe,$]=j.useState("CONS"),[Te,Ge]=j.useState(1),[ft,vt]=j.useState(!0),[ot,Yt]=j.useState(!0),[dt,Sn]=j.useState(!1),[tt,Rt]=j.useState(""),[Et,Kt]=j.useState(""),[jt,ln]=j.useState("9"),[Jn,jn]=j.useState("5"),[Ye,ht]=j.useState(""),_t=j.useMemo(()=>i.filter(W=>Number(W.id)!==Number(l==null?void 0:l.id)),[i,l]),mt=j.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(W=>Number(W.id)!==Number(d==null?void 0:d.id)),[l,d]),At=j.useMemo(()=>d?f.filter(W=>Number(W.sector_id)===Number(d.id)).length:0,[f,d]),kn=Number(((_n=l==null?void 0:l.summary)==null?void 0:_n.total)??f.length??0),Zn=l==null?void 0:l.id,Nn=d==null?void 0:d.id;if(j.useEffect(()=>{var W,Je;e&&(U(s),q(""),I(!1),s==="CREATE_UNIT"?(Y(""),m(""),Ee(!1),G("USF"),Re(""),Ne(""),D(!0)):s==="EDIT_UNIT"&&l?(Y(he(l.name||"")),m(l.code||""),Ee(!0),G(l.unit_type||"USF"),Re(Zs(l)),Ne(he(l.address||""))):s==="DELETE_UNIT"?x((W=_t[0])!=null&&W.id?String(_t[0].id):""):s==="CREATE_SECTOR"?(le(""),fe(""),ge(!1),$((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ge(Math.max(1,Number(ne||1))),vt(!0),Yt(!0),Sn(!1),Rt(""),Kt(""),ln((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),jn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):s==="EDIT_SECTOR"&&d?(le(he(d.name||"")),fe(d.code||""),ge(!0),$(Bh(d,l==null?void 0:l.unit_type)),Ge(Math.max(1,Number(d.floor_level||1))),vt(!1),Sn(!1),Rt(String(d.bounds_x??0)),Kt(String(d.bounds_z??0)),ln(String(d.width_3d??9)),jn(String(d.depth_3d??5))):s==="DELETE_SECTOR"&&ht((Je=mt[0])!=null&&Je.id?String(mt[0].id):""))},[e,s,Zn,Nn]),!e)return null;const En=W=>{var Je,wt;q(""),U(W),W==="CREATE_UNIT"?(Y(""),m(""),Ee(!1),G("USF"),Re(""),Ne(""),D(!0)):W==="EDIT_UNIT"&&l?(Y(he(l.name||"")),m(l.code||""),Ee(!0),G(l.unit_type||"USF"),Re(Zs(l)),Ne(he(l.address||""))):W==="DELETE_UNIT"?x((Je=_t[0])!=null&&Je.id?String(_t[0].id):""):W==="CREATE_SECTOR"?(le(""),fe(""),ge(!1),$((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ge(Math.max(1,Number(ne||1))),vt(!0),Yt(!0),Sn(!1),Rt(""),Kt(""),ln((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),jn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):W==="EDIT_SECTOR"&&d?(le(he(d.name||"")),fe(d.code||""),ge(!0),$(Bh(d,l==null?void 0:l.unit_type)),Ge(Math.max(1,Number(d.floor_level||1))),vt(!1),Sn(!1),Rt(String(d.bounds_x??0)),Kt(String(d.bounds_z??0)),ln(String(d.width_3d??9)),jn(String(d.depth_3d??5))):W==="DELETE_SECTOR"&&ht((wt=mt[0])!=null&&wt.id?String(mt[0].id):"")},er=async W=>{W.preventDefault(),q(""),I(!0);try{L==="CREATE_UNIT"?await b({name:ce,code:ye,unit_type:me,neighborhood:se,address:De,create_default_sectors:R,corporate_template:me==="SEDE"?R:!1}):L==="EDIT_UNIT"&&l?await v(l.id,{name:ce,code:ye,unit_type:me,neighborhood:se,address:De}):L==="DELETE_UNIT"&&l?await F(l.id,{target_unit_id:K?Number(K):void 0}):L==="CREATE_SECTOR"&&l?await P(l.id,{name:we,code:Ae,room_theme:Pe,floor_level:Number(Te||1),auto_size:ot,...ot?{}:{width_3d:Number(jt||9),depth_3d:Number(Jn||5)},...ft?{}:{bounds_x:tt===""?void 0:Number(tt),bounds_z:Et===""?void 0:Number(Et)}}):L==="EDIT_SECTOR"&&d?await B(d.id,{name:we,code:Ae,room_theme:Pe,floor_level:Number(Te||1),width_3d:Number(jt||9),depth_3d:Number(Jn||5),bounds_x:tt===""?void 0:Number(tt),bounds_z:Et===""?void 0:Number(Et)}):L==="DELETE_SECTOR"&&d&&await z(d.id,{target_sector_id:Ye?Number(Ye):void 0}),h()}catch(Je){q((Je==null?void 0:Je.message)||"Não foi possível concluir a operação.")}finally{I(!1)}},Ln=L==="EDIT_SECTOR"||L==="DELETE_SECTOR",nt={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${he((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${he((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${he((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${he((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${he((d==null?void 0:d.name)||"")}`}[L];return r.jsx(Ub,{onClick:()=>!E&&h(),children:r.jsxs(Wb,{onClick:W=>W.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(Vb,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?he(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:nt})]}),r.jsx(Gb,{type:"button",onClick:()=>!E&&h(),title:"Fechar",children:"✕"})]}),Ln?r.jsxs(Hh,{children:[r.jsx(To,{type:"button",$active:L==="EDIT_SECTOR",onClick:()=>En("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(To,{type:"button",$danger:!0,$active:L==="DELETE_SECTOR",onClick:()=>En("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(Hh,{children:[r.jsx(To,{type:"button",$active:L==="CREATE_UNIT",onClick:()=>En("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(To,{type:"button",$active:L==="CREATE_SECTOR",onClick:()=>En("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(To,{type:"button",$active:L==="EDIT_UNIT",onClick:()=>En("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(To,{type:"button",$danger:!0,$active:L==="DELETE_UNIT",onClick:()=>En("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(qb,{onSubmit:er,children:[oe&&r.jsx(Ri,{$tone:"danger",children:oe}),(L==="CREATE_UNIT"||L==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(Po,{$cols:"2fr 1fr",children:[r.jsxs(hn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:ce,onChange:W=>{const Je=W.target.value;Y(Je),!Fe&&L==="CREATE_UNIT"&&m(Dh(Je,"UNI"))}})]}),r.jsxs(hn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:ye,onChange:W=>{Ee(!0),m(W.target.value.toUpperCase())}})]})]}),r.jsxs(Po,{$cols:"1fr 1fr",children:[r.jsxs(hn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:me,onChange:W=>G(W.target.value),children:Bb.map(W=>r.jsx("option",{value:W.value,children:W.label},W.value))})]}),r.jsxs(hn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:se,onChange:W=>Re(W.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:T.map(W=>r.jsx("option",{value:W},W))})]})]}),r.jsxs(hn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:De,onChange:W=>Ne(W.target.value)})]}),L==="CREATE_UNIT"&&r.jsxs($u,{children:[r.jsx("input",{type:"checkbox",checked:R,onChange:W=>D(W.target.checked)}),r.jsx("span",{children:me==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),L==="EDIT_UNIT"&&l&&Z&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:E,onClick:async()=>{I(!0),q("");try{await Z(l.id),h()}catch(W){q((W==null?void 0:W.message)||"Falha ao aplicar planta empresarial.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),L==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&te&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{I(!0),q("");try{await te(l.id),h()}catch(W){q((W==null?void 0:W.message)||"Falha ao reorganizar corredores da planta.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),L==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[_t.length===0?r.jsxs(Ri,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:he(l.name)}),"."]}):r.jsxs(Ri,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:he(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[kn," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),_t.length>0&&kn>0&&r.jsxs(hn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:K,onChange:W=>x(W.target.value),required:!0,children:_t.map(W=>r.jsxs("option",{value:W.id,children:["[",W.code,"] ",he(W.name)]},W.id))})]})]}),(L==="CREATE_SECTOR"||L==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(Po,{$cols:"2fr 1fr",children:[r.jsxs(hn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:we,onChange:W=>{const Je=W.target.value;le(Je),!pe&&L==="CREATE_SECTOR"&&fe(Dh(Je,"SETOR"))}})]}),r.jsxs(hn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Ae,onChange:W=>{ge(!0),fe(W.target.value.toUpperCase())}})]})]}),r.jsx(Po,{$cols:"1fr",children:r.jsxs(hn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:Te,onChange:W=>Ge(Number(W.target.value)),children:Hb.map(W=>r.jsx("option",{value:W.value,children:W.label},W.value))})]})}),r.jsxs(hn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(Yb,{children:((l==null?void 0:l.unit_type)==="SEDE"?Cu:[...Cu.filter(W=>W.group==="CLINIC"),...Cu.filter(W=>W.group==="CORP")]).map(W=>r.jsxs(Kb,{type:"button",$selected:Pe===W.value,onClick:()=>$(W.value),children:[r.jsx("div",{className:"t-code",children:W.value}),r.jsx("div",{className:"t-name",children:W.label}),r.jsx("div",{className:"t-desc",children:W.desc})]},W.value))})]}),r.jsx(Xb,{type:"button",onClick:()=>Sn(W=>!W),children:dt?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),dt&&r.jsxs(Qb,{children:[L==="CREATE_SECTOR"&&r.jsxs($u,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:ft,onChange:W=>vt(W.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),L==="CREATE_SECTOR"&&r.jsxs($u,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:ot,onChange:W=>Yt(W.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(Po,{$cols:"repeat(2, 1fr)",children:[r.jsxs(hn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:jt,disabled:L==="CREATE_SECTOR"&&ot,onChange:W=>ln(W.target.value)})]}),r.jsxs(hn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:Jn,disabled:L==="CREATE_SECTOR"&&ot,onChange:W=>jn(W.target.value)})]})]}),(!ft||L==="EDIT_SECTOR")&&r.jsxs(Po,{$cols:"repeat(2, 1fr)",children:[r.jsxs(hn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:tt,placeholder:"-4.5, 4.5, 13.5...",onChange:W=>Rt(W.target.value)})]}),r.jsxs(hn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Et,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:W=>Kt(W.target.value)})]})]})]})]}),L==="DELETE_SECTOR"&&d&&r.jsxs(r.Fragment,{children:[mt.length===0&&At>0?r.jsxs(Ri,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:he(d.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[At," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(Ri,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:he(d.name)})," (",d.code,") da unidade ",r.jsx("strong",{children:he((l==null?void 0:l.name)||"")}),"?",At>0?` Os ${At} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),mt.length>0&&At>0&&r.jsxs(hn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:Ye,onChange:W=>ht(W.target.value),required:!0,children:mt.map(W=>r.jsxs("option",{value:W.id,children:["[",W.code,"] ",he(W.name)]},W.id))})]})]}),r.jsxs(Jb,{children:[r.jsx(Uh,{type:"button",onClick:()=>!E&&h(),disabled:E,children:"Cancelar"}),r.jsx(Uh,{type:"submit",$variant:L==="DELETE_UNIT"||L==="DELETE_SECTOR"?"danger":"primary",disabled:E||L==="DELETE_UNIT"&&_t.length===0||L==="DELETE_SECTOR"&&mt.length===0&&At>0,children:E?"Processando...":L==="CREATE_UNIT"?"Criar Unidade":L==="EDIT_UNIT"?"Salvar Unidade":L==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":L==="CREATE_SECTOR"?"Criar Setor 3D":L==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const rl=.38,Wh=.35,qm=1.24,ev=.18,tv=3.25;function mr(e){const s=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(s)||s<1?1:Math.min(5,s)}function Ym(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*tv}function Mo(e=[]){const s=new Set;for(const i of e)s.add(mr(i));return s.size===0?[1]:Array.from(s).sort((i,l)=>i-l)}function Km(e){const s=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),f=l/2,h=d/2,b=mr(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:b,floorY:Ym(b),bx:s,bz:i,w:l,d,hw:f,hd:h,x0:s-f,x1:s+f,z0:i-h,z1:i+h}}function Di(e,s,i,l){return Math.min(s,l)-Math.max(e,i)}function Iu(e,s,i=[]){const l=i.map(([h,b])=>[Math.max(e,h),Math.min(s,b)]).filter(([h,b])=>b-h>.04).sort((h,b)=>h[0]-b[0]),d=[];let f=e;for(const[h,b]of l)h-f>.04&&d.push([f,h]),f=Math.max(f,b);return s-f>.04&&d.push([f,s]),d}function Qm(e=[],s=1){var U;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(Km),l=((U=i[0])==null?void 0:U.floorLevel)||Number(s||1),d=new Map;for(const E of i){let I=!1,oe=!1,q=!1,ce=!1;for(const Y of i)Y.id!==E.id&&(Di(E.x0,E.x1,Y.x0,Y.x1)>Wh&&(Math.abs(Y.z1-E.z0)<rl&&(I=!0),Math.abs(Y.z0-E.z1)<rl&&(oe=!0)),Di(E.z0,E.z1,Y.z0,Y.z1)>Wh&&(Math.abs(Y.x1-E.x0)<rl&&(q=!0),Math.abs(Y.x0-E.x1)<rl&&(ce=!0)));d.set(E.id,{north:I,south:oe,west:q,east:ce})}const f=[...i].sort((E,I)=>E.bz-I.bz||E.bx-I.bx),h=[];for(const E of f){let I=h.find(oe=>Math.abs(oe.bz-E.bz)<.45);I||(I={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},h.push(I)),I.boxes.push(E),I.z0=Math.min(I.z0,E.z0),I.z1=Math.max(I.z1,E.z1),I.x0=Math.min(I.x0,E.x0),I.x1=Math.max(I.x1,E.x1)}h.sort((E,I)=>E.z0-I.z0);const b=i.reduce((E,I)=>Math.min(E,I.x0),1/0),v=[];for(let E=0;E<h.length-1;E+=1){const I=h[E],oe=h[E+1],q=oe.z0-I.z1;q>=.8&&v.push({kind:"horizontal",x0:Math.min(I.x0,oe.x0),x1:Math.max(I.x1,oe.x1),z0:I.z1,z1:oe.z0,width:q,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const F=v.length>0?Math.min(2.8,Math.max(1.8,v[0].width)):i.some(E=>E.w>=10)?2.2:2;if(h.length>=2)for(let E=0;E<h.length;E+=1){const I=h[E];if(v.some(Y=>Math.abs(I.z0-Y.z1)<.55||Math.abs(I.z1-Y.z0)<.55))continue;const q=E>0&&Math.abs(I.z0-h[E-1].z1)<.55,ce=E<h.length-1&&Math.abs(h[E+1].z0-I.z1)<.55;q&&!ce?v.push({kind:"horizontal",x0:Math.min(b,I.x0),x1:I.x1,z0:I.z1,z1:I.z1+F,width:F,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):ce&&!q&&v.push({kind:"horizontal",x0:Math.min(b,I.x0),x1:I.x1,z0:I.z0-F,z1:I.z0,width:F,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}v.sort((E,I)=>E.z0-I.z0),v.forEach((E,I)=>{E.index=I,v.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${I+1} (${l}º Andar)`:`Corredor ${I+1}`});const P=i.some(E=>{const I=d.get(E.id);return(I==null?void 0:I.north)&&(I==null?void 0:I.south)}),B=[];if(v.length>=2||v.length>=1&&P){const E=Math.min(2.5,Math.max(2,F));for(const q of v)q.x0=Math.min(q.x0,b);let I=Math.min(...v.map(q=>q.z0)),oe=Math.max(...v.map(q=>q.z1));if(P)for(const q of i){const ce=d.get(q.id);ce!=null&&ce.north&&(ce!=null&&ce.south)&&(I=Math.min(I,q.z0),oe=Math.max(oe,q.z1))}B.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:b-E,x1:b,z0:I,z1:oe,width:E})}const z=[...v,...B],Z=[],te=new Map;for(const E of i){const I=d.get(E.id)||{north:!1,south:!1,west:!1};let oe=null;for(const q of v)if(!(Di(E.x0,E.x1,q.x0,q.x1)<.5)){if(!I.south){const ce=Math.abs(E.z1-q.z0);ce<.6&&(!oe||ce<oe.distance)&&(oe={distance:ce,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:q.index})}if(!I.north){const ce=Math.abs(E.z0-q.z1);ce<.6&&(!oe||ce<oe.distance)&&(oe={distance:ce,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:q.index})}}if(!oe&&!I.west&&B.length>0){const q=B[0];Math.abs(E.x0-q.x1)<.6&&Di(E.z0,E.z1,q.z0,q.z1)>qm&&(oe={distance:Math.abs(E.x0-q.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(oe){const q={id:E.id,x:oe.x,z:oe.z,side:oe.side,wallSide:oe.wallSide,corridorIndex:oe.corridorIndex};Z.push(q),te.set(E.id,q)}}let ne=!1,L="";if(P)ne=!0,L="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&Z.length<i.length)ne=!0,L="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of v){const I=Z.filter(q=>q.corridorIndex===E.index&&q.wallSide==="south").length,oe=Z.filter(q=>q.corridorIndex===E.index&&q.wallSide==="north").length;if(Math.abs(I-oe)>=2){ne=!0,L="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:v,transversalBands:B,corridorBands:z,doors:Z,doorBySector:te,hasLayoutWarning:ne,layoutWarningReason:L}}function aw(e=[],s=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),f=e.filter(m=>mr(m)===d),h=f.length>0?f:e,b=Ym(d),v=Qm(h,d),{boxes:F,horizontalBands:P,transversalBands:B,corridorBands:z,doors:Z,doorBySector:te}=v,ne=[],L=new Map,U=ev/2,E=qm/2,I=(m,Fe,Ee,me)=>{Fe-m>.04&&me-Ee>.04&&ne.push({minX:m,maxX:Fe,minZ:Ee,maxZ:me})};for(const m of F){const Fe=te.get(m.id)||null,Ee=(Fe==null?void 0:Fe.wallSide)||null,me=Ee==="south",G=Ee==="north",se=Ee==="west";if(G){const K=Fe.x;I(m.x0,K-E,m.z0-U,m.z0+U),I(K+E,m.x1,m.z0-U,m.z0+U)}else I(m.x0,m.x1,m.z0-U,m.z0+U);if(me){const K=Fe.x;I(m.x0,K-E,m.z1-U,m.z1+U),I(K+E,m.x1,m.z1-U,m.z1+U)}else I(m.x0,m.x1,m.z1-U,m.z1+U);if(se){const K=Fe.z;I(m.x0-U,m.x0+U,m.z0,K-E),I(m.x0-U,m.x0+U,K+E,m.z1)}else I(m.x0-U,m.x0+U,m.z0,m.z1);I(m.x1-U,m.x1+U,m.z0,m.z1);const Re=m.roomTheme==="MEET";let De=m.bx,Ne=m.bz,R=m.bx,D=m.bz;se?(De=m.x0+Math.min(1.02,m.w*.2),Ne=m.bz,R=m.bx+m.w*.25,D=m.bz):G?(De=Fe?Fe.x:m.bx,Ne=m.z0+Math.min(1.02,m.d*.22),R=Re?m.bx:De,D=m.bz+m.d*.28):(De=Fe?Fe.x:m.bx,Ne=m.z1-Math.min(1.02,m.d*.22),R=Re?m.bx:De,D=m.bz-m.d*.28),L.set(m.id,{sectorId:m.id,name:m.name,floorLevel:m.floorLevel,floorY:m.floorY,doorWallSide:Ee,entry:[De,m.floorY+1.62,Ne],lookAt:[R,m.floorY+1.32,D],box:m})}const oe=B[0]||null;for(const m of P){!!oe&&Math.abs(m.x0-oe.x1)<.45&&Di(m.z0,m.z1,oe.z0,oe.z1)>.6||I(m.x0-U,m.x0+U,m.z0,m.z1),I(m.x1-U,m.x1+U,m.z0,m.z1);const Ee=F.filter(G=>Math.abs(G.z1-m.z0)<.45).map(G=>[G.x0,G.x1]);for(const[G,se]of Iu(m.x0,m.x1,Ee))I(G,se,m.z0-U,m.z0+U);const me=F.filter(G=>Math.abs(G.z0-m.z1)<.45).map(G=>[G.x0,G.x1]);for(const[G,se]of Iu(m.x0,m.x1,me))I(G,se,m.z1-U,m.z1+U)}for(const m of B){I(m.x0-U,m.x0+U,m.z0,m.z1),I(m.x0,m.x1,m.z0-U,m.z0+U),I(m.x0,m.x1,m.z1-U,m.z1+U);const Fe=[...P.filter(Ee=>Math.abs(Ee.x0-m.x1)<.45).map(Ee=>[Ee.z0,Ee.z1]),...F.filter(Ee=>Math.abs(Ee.x0-m.x1)<.45).map(Ee=>[Ee.z0,Ee.z1])];for(const[Ee,me]of Iu(m.z0,m.z1,Fe))I(m.x1-U,m.x1+U,Ee,me)}let q=1/0,ce=-1/0,Y=1/0,ye=-1/0;for(const m of F)q=Math.min(q,m.x0),ce=Math.max(ce,m.x1),Y=Math.min(Y,m.z0),ye=Math.max(ye,m.z1);for(const m of z)q=Math.min(q,m.x0),ce=Math.max(ce,m.x1),Y=Math.min(Y,m.z0),ye=Math.max(ye,m.z1);return Number.isFinite(q)||(q=-9,ce=9,Y=-6,ye=6),{floorLevel:d,baseY:b,topology:v,horizontalBands:P,transversalBands:B,corridorBands:z,doors:Z,wallColliders:ne,roomEntries:L,roomBoxes:F,walkBounds:{minX:q+.32,maxX:ce-.32,minZ:Y+.32,maxZ:ye-.32}}}function lw(e,s,i=[],l=[],d=null){const f=d!=null?i.filter(h=>mr(h)===Number(d)):i;for(const h of f){const b=Km(h);if(e>=b.x0&&e<=b.x1&&s>=b.z0&&s<=b.z1)return{type:"SECTOR",sectorId:b.id,name:b.name,floorLevel:b.floorLevel}}for(const h of l)if(e>=h.x0&&e<=h.x1&&s>=h.z0&&s<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const nv=j.lazy(()=>no(()=>import("./DigitalTwin3D-CJ8boLlw.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),rv=j.lazy(()=>no(()=>import("./ModelShowcase-DlXaf8oa.js"),__vite__mapDeps([2,1]))),sv=j.lazy(()=>no(()=>import("./InventoryView-ISHYRyNx.js"),[]).then(e=>({default:e.InventoryView}))),ov=j.lazy(()=>no(()=>import("./MonitoringAuditView-S_AIq1pm.js"),[]).then(e=>({default:e.MonitoringAuditView}))),iv=j.lazy(()=>no(()=>import("./SettingsView-DrpwVZxX.js"),[]).then(e=>({default:e.SettingsView}))),av=j.lazy(()=>no(()=>import("./NetworkOverviewView-CvK2zN6M.js"),[]).then(e=>({default:e.NetworkOverviewView}))),lv=j.lazy(()=>no(()=>import("./MessagesInboxView-CwyFqruD.js"),[])),Vh={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function Zu(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function Gh(e){const s=Zu(e).split(/\s+/).filter(Boolean);return s.length===0?"TI":s.length===1?s[0].slice(0,2).toUpperCase():`${s[0][0]}${s[s.length-1][0]}`.toUpperCase()}const cv=N.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,uv=N.header`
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
`,dv=N.nav`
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
`,zo=N.button`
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
`,pv=N.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,fv=N.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,qh=N.div`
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
`,Ru=N.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,hv=N.nav`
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
`;const mv=N.div`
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
`;const Ai=N.button`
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
`,gv=N.div`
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
`,xv=N.button`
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
`,yv=N.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,bv=N.aside`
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
`,pr=N.button`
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
`,vv=N.nav`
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
`,Ti=N.button`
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
`,Ks=N.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,wv=N.div`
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
`,Sv=N.div`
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
`,jv=N.div`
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
`,kv=N.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,Nv=N.button`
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
`,Ev=N.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,_v=N.div`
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
`,Cv=N.button`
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
`,$v=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,Au=N.button`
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
`,Iv=N.div`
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
`,zn=N.button`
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
`,Rv=N.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,Av=N.button`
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
`,Tv=N.aside`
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
`,Tu=N.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Pu=N.div`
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
`,Pv=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,sl=N.div`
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
`,Mu=N.button`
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
`,Pi=N.button`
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
`,Mv=N.div`
  display: flex;
  flex-direction: column;
`,zv=N.div`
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
`,Lv=N.button`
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
`,Yh=N.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,Ov=N.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Fv=N.button`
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
`,Dv=N.footer`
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
`,Bv=N.div`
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
`,Hv=N.button`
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
`,Uv=N.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Wv=N.div`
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
`,Vv=N.button`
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
`,Gv=N.button`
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
`,ed=N.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Kh=86400;function zu(e,s){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((s-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=Kh?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=Kh?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function Lo(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return`${s}s`;const i=Math.floor(s/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const td="rmm.authToken";function Qh(){try{return window.sessionStorage.getItem(td)||null}catch{return null}}function Lu(e){try{e?window.sessionStorage.setItem(td,e):window.sessionStorage.removeItem(td)}catch{}}function qv(){const e=j.useMemo(()=>{const s=new URLSearchParams(window.location.search);return s.get("showcase")!=="1"?null:{angle:s.get("angle")||"iso"}},[]);return e?r.jsxs(ul,{theme:de,children:[r.jsx(dl,{}),r.jsx(j.Suspense,{fallback:r.jsx(ed,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(rv,{angle:e.angle})})]}):r.jsx(Yv,{})}function Yv(){var Fr,Ps,Ji,Zi,ao,Ms,lo;const[e,s]=j.useState({token:null,user:null,checking:!0}),[i,l]=j.useState(""),[d,f]=j.useState({open:!1,busy:!1,resultMsg:""}),[h,b]=j.useState([]),[v,F]=j.useState(1),[P,B]=j.useState([]),[z,Z]=j.useState("MAP"),[te,ne]=j.useState(null),[L,U]=j.useState(null),[E,I]=j.useState(null),[oe,q]=j.useState(null),[ce,Y]=j.useState(null),[ye,m]=j.useState(null),[Fe,Ee]=j.useState(null),[me,G]=j.useState(null),[se,Re]=j.useState(null),[De,Ne]=j.useState(null),[R,D]=j.useState([]),[K,x]=j.useState([]),[T,we]=j.useState([]),[le,Ae]=j.useState(!1),[fe,pe]=j.useState("ISO"),[ge,Pe]=j.useState("ALL"),[$,Te]=j.useState(0),Ge=j.useRef(fe);Ge.current=fe;const[ft,vt]=j.useState(()=>{var g;try{const H=window.localStorage.getItem("rmm.twinQuality");if(H==="FAST"||H==="BALANCED"||H==="HIGH")return H;const S=Number(((g=window.navigator)==null?void 0:g.hardwareConcurrency)||8);return S<=2?"FAST":S<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[ot,Yt]=j.useState("ALL"),[dt,Sn]=j.useState(null),[tt,Rt]=j.useState(0),[Et,Kt]=j.useState(0),[jt,ln]=j.useState([]),[Jn,jn]=j.useState([]),[Ye,ht]=j.useState(0),[_t,mt]=j.useState(0),[At,kn]=j.useState(0),[Zn,Nn]=j.useState("TARIFF"),[En,er]=j.useState({}),[Ln,nt]=j.useState(null),[_n,W]=j.useState(null),[Je,wt]=j.useState(null),[ro,it]=j.useState(null),[Cn,Q]=j.useState(!1),[ts,xr]=j.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[Ar,tr]=j.useState(()=>{try{const g=window.localStorage.getItem("rmm.topControlsCollapsed");return g==="0"||g==="1"?g==="1":window.innerWidth<=767}catch{return!1}}),[kt,$n]=j.useState(""),[en,In]=j.useState(()=>{try{const g=window.localStorage.getItem("rmm.dockCollapsed");return g==="0"||g==="1"?g==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[Tt,nr]=j.useState(()=>{try{const g=window.localStorage.getItem("rmm.leftRailCollapsed");return g==="0"||g==="1"?g==="1":window.innerWidth<=1366}catch{return!1}}),ns=j.useRef(v),rr=j.useRef(me);j.useEffect(()=>{ns.current=v},[v]),j.useEffect(()=>{rr.current=me},[me]);const[sr,yr]=j.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});j.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",sr||"ALL")}catch{}},[sr]),j.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",en?"1":"0")}catch{}},[en]),j.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Ar?"1":"0")}catch{}},[Ar]),j.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Tt?"1":"0")}catch{}},[Tt]);const[Qt,Tr]=j.useState(Date.now()),[so,oo]=j.useState(()=>Date.now()),[On,io]=j.useState({furniture:!0,labels:!0}),[br,Cs]=j.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),vr=j.useCallback((g="")=>{const H=Qh();H&&Oe.logout(H),Lu(null),s({token:null,user:null,checking:!1}),Ae(!1),b([]),B([]),Z("MAP"),Ne(null),D([]),we([]),l(g)},[]),or=j.useCallback(async()=>{if(e.token)try{await Oe.downloadAgentInstaller(e.token)}catch(g){(g==null?void 0:g.status)===401&&vr("Sua sessão expirou. Faça login novamente.")}},[e.token,vr]),at=j.useCallback(async(g,H)=>{const S=await Oe.login(g,H);return Lu(S.token),l(""),s({token:S.token,user:S.user,checking:!1}),S},[]);j.useEffect(()=>{const g=Qh();if(!g){s({token:null,user:null,checking:!1});return}Oe.getMe(g).then(H=>{s({token:g,user:H.user,checking:!1})}).catch(()=>{Lu(null),s({token:null,user:null,checking:!1})})},[]);const Pr=((Fr=e.user)==null?void 0:Fr.role)==="ADMIN_N2"||((Ps=e.user)==null?void 0:Ps.role)==="TECH_N1",Rn=(g,H=null)=>{Cs({isOpen:!0,mode:g,targetSector:H})},$s=()=>{Cs(g=>({...g,isOpen:!1}))};j.useEffect(()=>{const g=setInterval(()=>Tr(Date.now()),1e3),H=setInterval(()=>oo(Date.now()),3e4);return()=>{clearInterval(g),clearInterval(H)}},[]);const wr=g=>{io(H=>({...H,[g]:!H[g]}))},et=j.useCallback(async(g,H,S)=>{var O;try{const[ae,be,Me,Bn,We,Ut]=await Promise.all([Oe.getUnits(g),Oe.getMachines(g),Oe.getTaskCatalog(g),Oe.getAlerts(g),Oe.getNetworkDevices(g).catch(()=>({devices:[],open_alerts:[]})),Oe.getEnergyOverview(g,{days:30}).catch(()=>null)]),is=be.machines||[],Nr=is.filter(Hn=>Number(Hn.unit_id)===Number(H));if(b(ae.units||[]),B(is),x(Me.tasks||[]),we(Bn.alerts||[]),ln(We.devices||[]),jn(We.open_alerts||[]),Ut!=null&&Ut.by_unit){const Hn={};for(const as of Ut.by_unit)Hn[Number(as.unit_id)]=as;er(Hn)}const zs=S&&Nr.some(Hn=>Hn.id===Number(S))?S:((O=Nr[0])==null?void 0:O.id)||null;if(zs){const[Hn,as]=await Promise.all([Oe.getMachineDiagnostics(g,zs),Oe.getMachineMessages(g,zs).catch(()=>({messages:[]}))]);Ne(Hn),D(as.messages||[])}else Ne(null),D([])}catch(ae){if((ae==null?void 0:ae.status)===401){vr("Sua sessão expirou. Faça login novamente.");return}throw ae}},[vr]);j.useEffect(()=>{e.token&&Oe.getAgentVersionInfo().then(g=>ne(g)).catch(()=>{})},[e.token]),j.useEffect(()=>{if(!e.token)return;const g=e.token,H=zy(g,{onConnect:()=>Ae(!0),onDisconnect:()=>Ae(!1),onMachineUpdated:S=>{const O=Number(ns.current),ae=Number(S.unit_id),be=O>0&&ae===O;B(Me=>Me.some(We=>We.id===S.id)?Me.map(We=>We.id===S.id?S:We):[...Me,S]),Ne(Me=>!Me||!Me.machine?Me:Me.machine.id===S.id?be?{...Me,machine:S}:null:Me),Oe.getUnits(g).then(Me=>b(Me.units||[])).catch(()=>{})},onMachineDeleted:({id:S})=>{B(O=>O.filter(ae=>ae.id!==Number(S))),Ne(O=>{var ae;return((ae=O==null?void 0:O.machine)==null?void 0:ae.id)===Number(S)?null:O}),Oe.getUnits(g).then(O=>b(O.units||[])).catch(()=>{})},onAlertTriggered:S=>{we(O=>[S,...O.filter(ae=>ae.id!==S.id).slice(0,99)])},onTaskUpdated:S=>{S&&Ee({event:S,nonce:Date.now()});const O=rr.current;S&&S.machine_id&&Ne(ae=>{var We;if(!ae||Number((We=ae.machine)==null?void 0:We.id)!==Number(S.machine_id))return ae;const be=ae.tasks||[],Bn=be.some(Ut=>Ut.task_id===S.task_id)?be.map(Ut=>Ut.task_id===S.task_id?S:Ut):[S,...be];return{...ae,tasks:Bn}}),S!=null&&S.machine_id&&Number(S.machine_id)===Number(O)&&Oe.getMachineDiagnostics(g,S.machine_id).then(ae=>{Number(rr.current)===Number(S.machine_id)&&Ne(ae)}).catch(()=>{})},onAgentMessage:S=>{if(!S||!S.machine_id)return;const O=Number(S.machine_id);q({event:S,nonce:Date.now()}),B(be=>be.map(Me=>Number(Me.id)!==O?Me:S.direction==="CLIENT_TO_SERVER"?{...Me,pending_messages_count:Math.max(0,Number(Me.pending_messages_count||0))+1,last_client_message_at:S.created_at||new Date().toISOString(),last_client_message_id:S.id||Me.last_client_message_id||null}:S.direction==="SERVER_TO_CLIENT"?{...Me,pending_messages_count:0}:Me)),Oe.getUnits(g).then(be=>b(be.units||[])).catch(()=>{});const ae=Number(rr.current);!ae||O!==ae||D(be=>S.id!==void 0&&be.some(Me=>Me.id===S.id)?be:[...be,S])},onAgentMessagesAck:S=>{if(!S||!S.machine_id)return;const O=Number(S.machine_id);Y({event:S,nonce:Date.now()}),B(ae=>ae.map(be=>Number(be.id)===O?{...be,pending_messages_count:0}:be)),Oe.getUnits(g).then(ae=>b(ae.units||[])).catch(()=>{})},onAgentMessagesDelivered:S=>{if(!S||!S.machine_id)return;const O=Number(S.machine_id);if(m({event:S,nonce:Date.now()}),Number(rr.current)===O&&Array.isArray(S.message_ids)){const ae=new Set(S.message_ids.map(be=>Number(be)));D(be=>be.map(Me=>ae.has(Number(Me.id))?{...Me,delivered_to_agent:1}:Me))}},onUnitsUpdated:S=>{Array.isArray(S==null?void 0:S.units)&&b(S.units)},onAuditCreated:S=>{S&&S.id&&U(S)},onPoliciesUpdated:()=>{Rt(S=>S+1)},onPolicyMachineSynced:()=>{Rt(S=>S+1)},onRemoteConfigUpdated:()=>{Kt(S=>S+1)},onRemoteSessionUpdated:()=>{Kt(S=>S+1)},onRemoteMachineUpdated:()=>{Kt(S=>S+1)},onNetworkDeviceUpdated:S=>{if(ht(O=>O+1),(S==null?void 0:S.action)==="deleted"&&S.device_id){ln(O=>O.filter(ae=>Number(ae.id)!==Number(S.device_id)));return}S!=null&&S.device&&ln(O=>O.some(be=>Number(be.id)===Number(S.device.id))?O.map(be=>Number(be.id)===Number(S.device.id)?S.device:be):[S.device,...O])},onNetworkDiscoveryCompleted:S=>{nt({...S,nonce:Date.now()})},onNetworkAlert:S=>{ht(O=>O+1),S!=null&&S.alert&&jn(O=>{const ae=Number(S.alert.id);return S.action==="resolved"?O.filter(Me=>Number(Me.id)!==ae):O.some(Me=>Number(Me.id)===ae)?O.map(Me=>Number(Me.id)===ae?S.alert:Me):[S.alert,...O]})},onNetworkProbeUpdated:()=>{ht(S=>S+1)},onNetworkPrintUpdated:()=>{ht(S=>S+1)},onEnergyUpdated:()=>{mt(S=>S+1),Oe.getEnergyOverview(g,{days:30}).then(S=>{if(S!=null&&S.by_unit){const O={};for(const ae of S.by_unit)O[Number(ae.unit_id)]=ae;er(O)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{kn(S=>S+1)}});return()=>{H.close()}},[e.token]),j.useEffect(()=>{if(!e.token)return;et(e.token,v,me).catch(()=>{});const g=setInterval(()=>{et(e.token,v,me).catch(()=>{})},12e3);return()=>clearInterval(g)},[e.token,v,me,et]),j.useEffect(()=>{h.length>0&&!h.some(g=>g.id===Number(v))&&(F(h[0].id),Re(null),G(null),Ne(null))},[h,v]);const Pt=j.useMemo(()=>P.filter(g=>Number(g.unit_id)===Number(v)),[P,v]),Mr=j.useMemo(()=>jt.filter(g=>Number(g.unit_id)===Number(v)),[jt,v]),Se=h.find(g=>g.id===Number(v))||h[0],Fn=j.useMemo(()=>Mo((Se==null?void 0:Se.sectors)||[]),[Se==null?void 0:Se.sectors]),Ht=Fn.length>1,zr=j.useRef(Se);zr.current=Se,j.useEffect(()=>{Pe(Fn.length>1?"ALL":Fn[0]||1)},[Se==null?void 0:Se.id,Fn.length]);const Sr=j.useCallback(g=>{var O;if(!(g!=null&&g.sector_id))return;const H=((O=zr.current)==null?void 0:O.sectors)||[];if(Mo(H).length<=1)return;const S=H.find(ae=>Number(ae.id)===Number(g.sector_id));S&&Pe(mr(S))},[]),Dn=Pt.find(g=>g.id===Number(me))||Pt[0]||null,_=j.useMemo(()=>((Se==null?void 0:Se.sectors)||[]).find(g=>g.id===Number(se))||null,[Se,se]),V=j.useMemo(()=>{const g=T.filter(S=>S.status!=="RESOLVED").length,H=P.filter(S=>zu(S,Qt).isInactive24h?!T.some(ae=>Number(ae.machine_id)===Number(S.id)&&ae.metric_name==="INACTIVITY_24H"&&ae.status!=="RESOLVED"):!1).length;return g+H},[T,P,Qt]),ie=j.useMemo(()=>P.reduce((g,H)=>g+Math.max(0,Number(H.pending_messages_count||0)),0),[P]);j.useEffect(()=>{document.title=ie>0?`(${ie}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[ie]);const _e=so,$e=j.useMemo(()=>b1(Pt,_e),[Pt,_e]),Mt=j.useMemo(()=>{let g=Pt;if(ot!=="ALL"&&(g=g.filter(S=>y1(S,ot,_e))),!kt.trim())return g;const H=kt.toLowerCase();return g.filter(S=>String(S.hostname||"").toLowerCase().includes(H)||String(S.ip_address||"").toLowerCase().includes(H)||String(S.sector_name||"").toLowerCase().includes(H))},[Pt,ot,_e,kt]),zt=h.reduce((g,H)=>{var S,O,ae,be,Me;return{total:g.total+(((S=H.summary)==null?void 0:S.total)||0),NORMAL:g.NORMAL+(((O=H.summary)==null?void 0:O.NORMAL)||0),WARNING:g.WARNING+(((ae=H.summary)==null?void 0:ae.WARNING)||0),CRITICAL:g.CRITICAL+(((be=H.summary)==null?void 0:be.CRITICAL)||0),OFFLINE:g.OFFLINE+(((Me=H.summary)==null?void 0:Me.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function Xt(g){const H=await Oe.dispatchAuthorizedTask(e.token,g);return await et(e.token,v,g.machineId),H}async function rt(g,H){return(await Oe.getApprovedPrinters(e.token,g,H)).printers||[]}async function qe(g){const H=await Oe.refreshMachineTelemetryNow(e.token,g);return await et(e.token,v,g),H}async function tn(g){const H=await Oe.updateMachineAgent(e.token,g);return await et(e.token,v,g),H}async function Lt(){f(g=>({...g,busy:!0,resultMsg:""}));try{const g=await Oe.updateAllAgents(e.token);await et(e.token,v,me),f({open:!0,busy:!1,resultMsg:g.message||"Ordem de atualização enviada para todas as máquinas."})}catch(g){f({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${g.message}`})}}async function Be(g,H){const S=await Oe.sendMachineMessage(e.token,g,H);return await et(e.token,v,g),S}async function mn(g,{unitId:H,sectorId:S}){const O=await Oe.updateMachineLocation(e.token,g,{unitId:H,sectorId:S}),ae=z==="MAP"?Number(H):v;return z==="MAP"&&F(Number(H)),await et(e.token,ae,g),O}async function rs(g,H){const S=await Oe.revokeMachine(e.token,g,H,H?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await et(e.token,v,me),S}const cn=j.useCallback(()=>{xr(!0);try{window.innerWidth<=1366&&nr(!0)}catch{}},[]);j.useEffect(()=>{if(!Cn)return;const g=H=>{H.key==="Escape"&&Q(!1)};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[Cn]);function jr(g){if(!g)return;const H=h.find(S=>Number(S.id)===Number(g.unit_id));if(g.unit_id&&F(Number(g.unit_id)),H&&Mo(H.sectors||[]).length>1){const S=(H.sectors||[]).find(O=>Number(O.id)===Number(g.sector_id));S&&setTimeout(()=>Pe(mr(S)),0)}G(Number(g.id)),Re(null),pe("FOCUS"),Z("MAP"),cn()}function ss(g){g&&(F(Number(g.id)),yr(Uo(g)),G(null),Re(null),Yt("ALL"),Ne(null),pe("ISO"),Z("MAP"))}function gt(g,H){!g||!H||(F(Number(g.id)),yr(Uo(g)),G(Number(H.id)),I({machineId:Number(H.id),nonce:Date.now()}),Z("MESSAGES"))}const Ot=j.useCallback(g=>{g&&(G(g.id),Sr(g),cn(),Ge.current!=="FIRST_PERSON"&&(Re(null),pe("FOCUS")))},[Sr,cn]),Lr=j.useCallback(g=>{g&&(G(g.id),Sr(g),cn(),Ge.current!=="FIRST_PERSON"&&(Re(null),pe("FOCUS")),Sn({tab:"CHAT",nonce:Date.now()}))},[Sr,cn]),An=j.useCallback(g=>{var H;g&&(Mo(((H=zr.current)==null?void 0:H.sectors)||[]).length>1&&Pe(mr(g)),Re(Number(g.id)),pe("SECTOR"))},[]),nn=j.useCallback(g=>{var H;g!=null&&g.id&&(Re(Number(g.id)),Mo(((H=zr.current)==null?void 0:H.sectors)||[]).length>1&&Pe(mr(g))),Te(S=>S+1),pe("FIRST_PERSON")},[]),un=j.useCallback(()=>{Re(null),pe("ISO")},[]),Or=j.useCallback(()=>{Ge.current!=="FREE"&&Ge.current!=="FIRST_PERSON"&&pe("FREE")},[]);j.useEffect(()=>{if(z!=="MAP"||fe!=="FIRST_PERSON")return;const g=H=>{var O;if(H.key!=="Escape")return;const S=(((O=document.activeElement)==null?void 0:O.tagName)||"").toUpperCase();S==="INPUT"||S==="TEXTAREA"||S==="SELECT"||br.open||d.open||(H.preventDefault(),un())};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[z,fe,br.open,d.open,un]);async function Is(g){await Oe.deleteMachine(e.token,g),G(null),await et(e.token,v,null)}async function kr(g){var O;const H=await Oe.createUnit(e.token,g);Array.isArray(H.units)&&b(H.units);const S=((O=H.unit)==null?void 0:O.id)||v;if(H.unit&&sr!=="ALL"){const ae=Uo(H.unit);ae!==sr&&yr(ae)}return F(S),G(null),Re(null),Ne(null),pe("ISO"),await et(e.token,S,null),H}async function Pl(g,H){const S=await Oe.updateUnit(e.token,g,H);return Array.isArray(S.units)&&b(S.units),await et(e.token,v,me),S}const[Qo,os]=j.useState(!1),Ki=j.useMemo(()=>{const g=(Se==null?void 0:Se.sectors)||[];if(g.length<2)return{hasWarning:!1,reason:""};const H=Mo(g);for(const S of H){const O=g.filter(be=>mr(be)===S),ae=Qm(O,S);if(ae.hasLayoutWarning)return{hasWarning:!0,reason:ae.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Se]);async function Qi(g){const H=await Oe.applyCorporateTemplate(e.token,g);return Array.isArray(H.units)&&b(H.units),Pe("ALL"),Re(null),pe("ISO"),await et(e.token,Number(g),null),H}async function Rs(g,H=null){os(!0);try{const S=await Oe.reorganizeUnitLayout(e.token,g,{floorLevel:H});return Array.isArray(S.units)&&b(S.units),Re(null),fe==="FIRST_PERSON"&&pe("ISO"),await et(e.token,Number(g),me),S}finally{os(!1)}}async function Xi(g,H){var be;const S=await Oe.deleteUnit(e.token,g,H),O=Array.isArray(S.units)?S.units:[];b(O);const ae=S.target_unit_id||((be=O[0])==null?void 0:be.id)||1;return F(ae),G(null),Re(null),Ne(null),pe("ISO"),await et(e.token,ae,null),S}async function Ml(g,H){var O;const S=await Oe.createSector(e.token,g,H);return Array.isArray(S.units)&&b(S.units),(O=S.sector)!=null&&O.id&&(Re(S.sector.id),pe("SECTOR")),await et(e.token,v,me),S}async function As(g,H){const S=await Oe.updateSector(e.token,g,H);return Array.isArray(S.units)&&b(S.units),await et(e.token,v,me),S}async function Ts(g,H){const S=await Oe.deleteSector(e.token,g,H);return Array.isArray(S.units)&&b(S.units),Number(se)===Number(g)&&(Re(null),pe("ISO")),await et(e.token,v,me),S}return e.checking?r.jsxs(ul,{theme:de,children:[r.jsx(dl,{}),r.jsx(ed,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(ul,{theme:de,children:[r.jsx(dl,{}),r.jsx(h1,{onAuthenticated:at,sessionNotice:i})]}):r.jsxs(ul,{theme:de,children:[r.jsx(dl,{}),z==="MAP"&&r.jsx(j.Suspense,{fallback:r.jsx(ed,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(nv,{activeUnit:Se,machines:Pt,networkDevices:Mr,selectedMachine:Dn,selectedNetworkDeviceId:_n,selectedSector:_,activeFloor:ge,activeFilter:ot,nowTimestamp:_e,cameraMode:fe,fpEntryNonce:$,qualityMode:ft,sceneLayers:On,onUserOrbit:Or,onSelectMachine:Ot,onSelectNetworkDevice:g=>W((g==null?void 0:g.id)||null),onOpenMachineChat:Lr,onSelectSector:An,onEnterSector:nn,onExitToOverview:un})}),r.jsxs(cv,{children:[r.jsxs(uv,{children:[r.jsxs(qh,{children:[r.jsx(jl,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":z==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(Ru,{className:"brand-dot-inline",$color:le?de.colors.status.NORMAL:de.colors.status.WARNING,title:le?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(Ru,{$color:le?de.colors.status.NORMAL:de.colors.status.WARNING}),r.jsx("span",{children:le?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(Ks,{"aria-hidden":"true"}),r.jsxs(dv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(zo,{type:"button",$active:z==="NETWORK","aria-current":z==="NETWORK"?"page":void 0,onClick:()=>Z("NETWORK"),children:[r.jsx(Ho,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(zo,{type:"button",$active:z==="MAP","aria-current":z==="MAP"?"page":void 0,onClick:()=>Z("MAP"),children:[r.jsx(bu,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(zo,{type:"button",$active:z==="MESSAGES","aria-current":z==="MESSAGES"?"page":void 0,onClick:()=>Z("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(Qs,{size:13}),r.jsx("span",{children:"Mensagens"}),ie>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:ie})]}),r.jsxs(zo,{type:"button",$active:z==="INVENTORY","aria-current":z==="INVENTORY"?"page":void 0,onClick:()=>Z("INVENTORY"),children:[r.jsx(vu,{size:13}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(zo,{type:"button",$active:z==="MONITORING","aria-current":z==="MONITORING"?"page":void 0,onClick:()=>Z("MONITORING"),children:[r.jsx(uh,{size:13}),r.jsx("span",{children:"Monitoramento"}),V>0&&r.jsx("span",{className:"m-badge",children:V})]}),r.jsxs(zo,{type:"button",$active:z==="SETTINGS","aria-current":z==="SETTINGS"?"page":void 0,onClick:()=>Z("SETTINGS"),children:[r.jsx(dh,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),z==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(Ks,{"aria-hidden":"true"}),r.jsxs(hv,{"aria-label":"Unidades de Saúde",children:[r.jsx(Db,{units:h,selectedUnitId:v,neighborhoodFilter:sr,onNeighborhoodFilterChange:yr,onSelectUnit:g=>{F(g),G(null),Re(null),Yt("ALL"),Ne(null),pe("ISO")}}),Pr&&r.jsxs(mv,{children:[r.jsx(Ai,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>Rn("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(yu,{size:14})}),Se&&r.jsx(Ai,{type:"button",$iconOnly:!0,onClick:()=>Rn("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(yl,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(gv,{children:[r.jsxs(Ai,{type:"button",onClick:or,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(lh,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Ji=e.user)==null?void 0:Ji.role)==="ADMIN_N2"&&r.jsxs(Ai,{type:"button",$accent:!0,onClick:()=>f({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(Ju,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(Ks,{"aria-hidden":"true"}),r.jsxs(wv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:Gh(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:Zu(e.user.name)}),r.jsx("span",{className:"u-role",children:Vh[e.user.role]||e.user.role})]}),r.jsx(Pi,{type:"button",$danger:!0,onClick:()=>vr(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(ch,{size:14})})]})]}),r.jsxs(xv,{type:"button","data-mobile-menu-btn":"true",$dotColor:V>0?"#C81E1E":"#0F766E",onClick:()=>Q(!0),"aria-label":"Abrir menu de navegação","aria-expanded":Cn,children:[r.jsx(hh,{size:19}),(V>0||ie>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),z==="MAP"?r.jsxs(Sv,{children:[r.jsxs(jv,{children:[r.jsxs(Ev,{children:[r.jsx(Iv,{children:Ar?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:de.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:de.colors.textSecondary,padding:"0 8px"},children:`3D · ${fe}`}),r.jsxs(zn,{type:"button",onClick:()=>tr(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(bl,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(zn,{type:"button",$active:fe==="ISO",onClick:()=>{Re(null),pe("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(zn,{type:"button",$active:fe==="TOP",onClick:()=>pe("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(zn,{type:"button",$active:fe==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(fe==="FIRST_PERSON")un();else{const g=_||((Se==null?void 0:Se.sectors)||[]).find(H=>Number(H.id)===Number(Dn==null?void 0:Dn.sector_id))||((Se==null?void 0:Se.sectors)||[])[0]||null;nn(g)}},title:fe==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(fh,{size:13}),r.jsx("span",{children:fe==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(zn,{type:"button",$active:fe==="FOCUS",onClick:()=>pe("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(zn,{type:"button",$active:fe==="ORBIT",onClick:()=>pe(g=>g==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),Ht&&r.jsxs(r.Fragment,{children:[r.jsx(Ks,{"aria-hidden":"true"}),r.jsxs(zn,{type:"button","data-floor-btn":"ALL",$active:ge==="ALL",onClick:()=>{Pe("ALL"),Re(null),(fe==="FIRST_PERSON"||fe==="SECTOR")&&pe("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",Fn.length,")"]}),Fn.map(g=>r.jsxs(zn,{type:"button","data-floor-btn":String(g),$active:Number(ge)===g,onClick:()=>{Pe(g),Re(null),(fe==="FIRST_PERSON"||fe==="SECTOR")&&pe("ISO")},title:`Exibir ${g}º andar em corte aberto`,children:[g,"º Andar"]},`fl-btn-${g}`))]}),r.jsx(Ks,{"aria-hidden":"true"}),r.jsxs(zn,{type:"button",$active:On.furniture,onClick:()=>wr("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(Dy,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(zn,{type:"button",$active:On.labels,onClick:()=>wr("labels"),title:"Alternar rótulos das estações",children:[r.jsx(By,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsxs(zn,{type:"button","data-quality-toggle":"true",$active:ft==="HIGH",onClick:()=>{vt(g=>{const H=g==="HIGH"?"BALANCED":g==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",H)}catch{}return H})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(Um,{size:13}),r.jsx("span",{children:ft==="HIGH"?"Realista":ft==="BALANCED"?"Equilibrado":"Fluido"})]}),((Zi=e.user)==null?void 0:Zi.role)==="ADMIN_N2"&&Se&&Ki.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(Ks,{"aria-hidden":"true"}),r.jsxs(zn,{type:"button","data-reorganize-layout":"true",disabled:Qo,onClick:()=>Rs(Se.id),title:`${Ki.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(to,{size:13}),r.jsx("span",{children:Qo?"Organizando...":"Organizar corredores"})]})]}),r.jsx(Ks,{"aria-hidden":"true"}),r.jsx(zn,{type:"button",onClick:()=>tr(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(bl,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Ar||ot!=="ALL")&&r.jsxs(_v,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[g1.filter(g=>g.id!=="IDLE"||$e.supportsIdleCount>0||$e.idle>0).map(g=>{const H={ALL:$e.total,ONLINE:$e.online,WARNING:$e.warning,CRITICAL:$e.critical,OFFLINE:$e.offline,OFFLINE_24H:$e.offline24h,IDLE:$e.idle,MESSAGES:$e.withMessages},S={ALL:{dot:de.colors.textSecondary,tone:de.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:bt.NORMAL.accent,tone:bt.NORMAL.text,bg:bt.NORMAL.pillBg},WARNING:{dot:bt.WARNING.accent,tone:bt.WARNING.text,bg:bt.WARNING.pillBg},CRITICAL:{dot:bt.CRITICAL.accent,tone:bt.CRITICAL.text,bg:bt.CRITICAL.pillBg},OFFLINE:{dot:bt.OFFLINE.accent,tone:bt.OFFLINE.text,bg:bt.OFFLINE.pillBg},OFFLINE_24H:{dot:bt.OFFLINE_24H.accent,tone:bt.OFFLINE_24H.text,bg:bt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Fi,tone:Fi,bg:"rgba(15, 118, 110, 0.12)"}},O=S[g.id]||S.ALL,ae=H[g.id]??0,be=ot===g.id;return r.jsxs(Cv,{type:"button","data-map-filter":g.id,$active:be,$zero:ae===0&&g.id!=="ALL",$dot:O.dot,$tone:O.tone,$activeBg:O.bg,"aria-pressed":be,onClick:()=>Yt(Me=>Me===g.id&&g.id!=="ALL"?"ALL":g.id),children:[g.id==="MESSAGES"?r.jsx(Qs,{size:11}):g.id==="OFFLINE_24H"?r.jsx(_s,{size:11}):g.id==="IDLE"?r.jsx(ph,{size:11}):g.id==="CRITICAL"?r.jsx(Gy,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:g.label}),r.jsx("span",{className:"f-cnt",children:ae})]},g.id)}),ot!=="ALL"&&r.jsxs(Mu,{type:"button",onClick:()=>Yt("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(ah,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(Rv,{children:[(()=>{const H=[...Pt.map(O=>({machine:O,info:zu(O,Qt)})).filter(({info:O})=>O.isInactive24h).filter(({machine:O})=>!T.some(ae=>Number(ae.machine_id)===Number(O.id)&&ae.metric_name==="INACTIVITY_24H"&&ae.status!=="RESOLVED")).map(({machine:O,info:ae})=>({id:`live-inact-${O.id}`,machine_id:O.id,hostname:O.hostname,unit_name:O.unit_name||(Se==null?void 0:Se.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:ae.mode==="OFFLINE"?`Sem comunicação há ${Lo(ae.seconds)} (>24h).`:`Ligado sem interação há ${Lo(ae.seconds)} (>24h).`})),...T],S=H.filter(O=>O.status!=="RESOLVED").length;return Tt?r.jsxs(Av,{type:"button",onClick:()=>nr(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(Hy,{size:15}),r.jsx("span",{children:"Painel"}),S>0&&r.jsx("span",{className:"alert-pill",children:S})]}):r.jsxs(Tv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(Tu,{children:[r.jsxs(Pu,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${zt.total} PCs`,children:[$e.total," PCs"]}),r.jsx(Pi,{type:"button",onClick:()=>nr(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(yd,{size:14})})]})]}),r.jsxs(Pv,{children:[r.jsxs(sl,{$color:de.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:$e.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(sl,{$color:de.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:$e.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(sl,{$color:de.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:$e.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(sl,{$color:de.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:$e.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),($e.offline24h>0||$e.totalPendingMessages>0||$e.idle>0)&&r.jsxs($v,{children:[$e.offline24h>0&&r.jsxs(Au,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>Yt(O=>O==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(_s,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:$e.offline24h})]})]}),$e.totalPendingMessages>0&&r.jsxs(Au,{type:"button",$color:Fi,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>Yt(O=>O==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(Qs,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:$e.totalPendingMessages})]})]}),$e.idle>0&&r.jsxs(Au,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>Yt(O=>O==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(ph,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:$e.idle})]})]})]})]}),r.jsxs(Tu,{children:[r.jsxs(Pu,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Se==null?void 0:Se.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[se&&r.jsxs(Mu,{type:"button",onClick:()=>{Re(null),pe("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(ah,{size:12}),r.jsx("span",{children:"Geral"})]}),Pr&&Se&&r.jsxs(Mu,{type:"button",onClick:()=>Rn("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(yu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Se==null?void 0:Se.sectors)||[]).length===0?r.jsxs(Yh,{children:["Nenhum setor cadastrado."," ",Pr&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(Mv,{children:(Ht?Fn:[null]).map(O=>{const ae=O===null?(Se==null?void 0:Se.sectors)||[]:((Se==null?void 0:Se.sectors)||[]).filter(be=>mr(be)===O);return r.jsxs(qt.Fragment,{children:[O!==null&&r.jsxs("button",{type:"button",onClick:()=>{Pe(O),Re(null),pe("ISO")},style:{border:"none",background:Number(ge)===O?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(ge)===O?de.colors.brandPrimary:de.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:O>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:O===1?"1º Andar (Térreo)":`${O}º Andar`}),r.jsxs("span",{children:[ae.length," salas"]})]}),ae.map(be=>{const Me=Pt.filter(We=>Number(We.sector_id)===Number(be.id)),Bn=se===be.id;return r.jsxs(zv,{$selected:Bn,onClick:()=>{Bn?(Re(null),pe("ISO")):(Ht&&Pe(mr(be)),Re(be.id),pe("SECTOR"))},title:`Filtrar e aproximar no setor ${he(be.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:he(be.name)}),r.jsx("div",{className:"s-code",children:be.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:Me.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(Pi,{type:"button",title:`Entrar em ${he(be.name)} (1ª pessoa)`,"aria-label":`Entrar em ${he(be.name)} em primeira pessoa`,onClick:We=>{We.stopPropagation(),nn(be)},children:r.jsx(fh,{size:13})}),Pr&&r.jsxs(r.Fragment,{children:[r.jsx(Pi,{type:"button",title:`Editar setor ${he(be.name)}`,"aria-label":`Editar setor ${he(be.name)}`,onClick:We=>{We.stopPropagation(),Rn("EDIT_SECTOR",be)},children:r.jsx(yl,{size:13})}),r.jsx(Pi,{type:"button",$danger:!0,title:`Excluir setor ${he(be.name)}`,"aria-label":`Excluir setor ${he(be.name)}`,onClick:We=>{We.stopPropagation(),Rn("DELETE_SECTOR",be)},children:r.jsx(kl,{size:13})})]})]})]})]},be.id)})]},`rail-fl-${O??"all"}`)})})]}),r.jsxs(Tu,{children:[r.jsxs(Pu,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[S," ",S===1?"ativo":"ativos"]})]}),H.length===0?r.jsx(Yh,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):H.slice(0,5).map(O=>r.jsxs(Lv,{type:"button",$severity:O.severity,$clickable:!!O.machine_id,onClick:()=>{O.machine_id&&(G(Number(O.machine_id)),pe("FOCUS"),cn())},title:O.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:he(O.hostname||`PC #${O.machine_id}`)}),r.jsx("span",{className:"a-tag",children:O.metric_name==="INACTIVITY_24H"&&O.status!=="RESOLVED"?"Inativo >24h":O.status||O.severity})]}),r.jsx("div",{className:"a-msg",children:he(O.message)}),r.jsxs("div",{className:"a-meta",children:[he(O.unit_name||""),O.external_ticket_id?` · #${O.external_ticket_id}`:""]})]},O.id||O.incident_key))]})]})})(),!ts&&(De==null?void 0:De.machine)&&r.jsxs(Nv,{type:"button","data-drawer-reopen":"true",onClick:()=>cn(),title:`Abrir inspetor de ${he(De.machine.hostname)}`,children:[r.jsx(Ui,{size:14}),r.jsx("span",{children:he(De.machine.hostname)})]})]}),r.jsxs(Ov,{children:[r.jsxs(Fv,{type:"button",$collapsed:en,onClick:()=>In(g=>!g),"aria-expanded":!en,"aria-controls":"rmm-bottom-dock","aria-label":en?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(bl,{size:13})}),r.jsx("span",{children:en?`${Pt.length} ${Pt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(Dv,{id:"rmm-bottom-dock",$collapsed:en,"aria-hidden":en,children:[r.jsxs(Bv,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:he((Se==null?void 0:Se.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[Mt.length," de ",Pt.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(Fm,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:kt,onChange:g=>$n(g.target.value)})]})]}),Mt.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:de.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),r.jsx("button",{type:"button",onClick:or,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:de.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),Mt.map(g=>{const H=de.colors.status[g.health_status]||de.colors.status.NORMAL,S=(Dn==null?void 0:Dn.id)===g.id,O=Math.min(100,Math.max(0,Number(g.cpu_usage_pct||0))),ae=Math.min(100,Math.max(0,Number(g.ram_usage_pct||0))),be=Math.min(100,Math.max(0,Number(g.disk_usage_pct||0))),Me=Math.max(0,Math.floor(Number(g.idle_seconds||0))),Bn=pd(g.agent_version,"2.3.0"),We=zu(g,Qt),Ut=g.last_seen_at?Math.max(0,Math.floor((Qt-new Date(g.last_seen_at).getTime())/1e3)):0,is=We.isInactive24h?`Inativo >24h (${Lo(We.seconds)})`:g.health_status==="OFFLINE"?`Desligado há ${Lo(Ut)}`:Bn?`Ativo (${g.agent_version||"2.2.0"})`:Me<180?`Em uso (${Lo(Me)})`:`Ocioso há ${Lo(Me)}`,Nr=We.isInactive24h?de.colors.status.CRITICAL:g.health_status==="OFFLINE"?de.colors.status.OFFLINE:Me<180?de.colors.status.NORMAL:de.colors.status.WARNING,zs=g.health_status==="NORMAL"?"Online":g.health_status==="WARNING"?"Atenção":g.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(Hv,{type:"button",$selected:S,$inact:We.isInactive24h,$prnOk:!!g.spooler_running,onClick:()=>{G(g.id),Sr(g),pe("FOCUS"),cn()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(Ru,{$color:H}),g.sector_code]}),r.jsx("span",{children:zs})]}),r.jsxs("div",{className:"n-host",children:[r.jsx("span",{children:g.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(g.pending_messages_count||0)>0&&r.jsxs("span",{title:`${g.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Fi,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(Qs,{size:10}),g.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:g.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(Es,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",O.toFixed(0),"% · RAM ",ae.toFixed(0),"% · ",g.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:Nr},children:[We.isInactive24h&&r.jsx(to,{size:12}),r.jsx("span",{children:is})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${O.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${O}%`,background:de.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${ae.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${ae}%`,background:de.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${be.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${be}%`,background:de.colors.status.OFFLINE}})})]})]},g.id)})]})]})]}),(!Tt||ts&&De)&&r.jsx(kv,{onClick:()=>{nr(!0),xr(!1)},"aria-hidden":"true"}),ts&&De&&r.jsx(ib,{token:e.token,diagnostics:De,units:h,chatMessages:R,taskCatalog:K,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:dt,policySyncNonce:tt,remoteSyncNonce:Et,energySyncNonce:_t,onManageMachinePolicies:g=>{wt("POLICIES"),it(g||null),Z("SETTINGS")},onOpenRemoteSettings:()=>{wt("REMOTE"),Z("SETTINGS")},onDispatchTask:Xt,onLoadPrinters:rt,onRefreshTelemetryNow:qe,onUpdateMachineAgent:tn,onSendMessage:Be,onUpdateLocation:mn,onDeleteMachine:Is,onFocusCamera:()=>pe("FOCUS"),onClose:()=>xr(!1)})]}):r.jsx(pv,{$lockScroll:z==="MESSAGES",children:r.jsxs(j.Suspense,{fallback:r.jsx(fv,{children:"Carregando módulo..."}),children:[z==="NETWORK"&&r.jsx(av,{units:h,allMachines:P,networkDevices:jt,energyByUnit:En,nowTimestamp:Qt,socketConnected:le,onOpenUnitInMap:ss,onOpenMachineChatInMap:gt,onRefreshFleet:()=>et(e.token,v,me)}),z==="MESSAGES"&&r.jsx(lv,{token:e.token,currentUser:e.user,units:h,allMachines:P,alerts:T,nowTimestamp:Qt,targetMachineRequest:E,latestMessageEvent:oe,latestAckEvent:ce,latestDeliveredEvent:ye,latestTaskEvent:Fe,onOpenMachineInMap:jr,onRefreshUnits:()=>Oe.getUnits(e.token).then(g=>b(g.units||[])).catch(()=>{})}),z==="INVENTORY"&&r.jsx(sv,{token:e.token,units:h,allMachines:P,networkDevices:jt,networkSyncNonce:Ye,latestDiscoveryEvent:Ln,currentUser:e.user,latestAgentVersion:(te==null?void 0:te.latest_version)||"2.10.0-native-exe",onOpenMachineInMap:jr,onOpenUnitInMap:(g,H)=>{const S=h.find(O=>Number(O.id)===Number(g));S&&ss(S),H&&W(H)},onUpdateLocation:mn,onRevokeMachine:rs,onRefreshFleet:()=>et(e.token,v,me)}),z==="MONITORING"&&r.jsx(ov,{token:e.token,units:h,allMachines:P,alerts:T,networkAlerts:Jn,currentUser:e.user,latestAuditEvent:L,energySyncNonce:_t,onOpenMachineInMap:jr,onOpenEnergySettings:()=>{Nn("TARIFF"),wt("ENERGY"),Z("SETTINGS")},onOpenPowerSchedules:()=>{Nn("SHUTDOWN"),wt("ENERGY"),Z("SETTINGS")},onRefreshFleet:()=>et(e.token,v,me)}),z==="SETTINGS"&&r.jsx(iv,{token:e.token,currentUser:e.user,units:h,allMachines:P,agentInfo:te,onDownloadAgent:or,onRevokeMachine:rs,initialSection:Je,energyInitialSubTab:Zn,policySyncNonce:tt,remoteSyncNonce:Et,powerSyncNonce:At,policyTargetMachine:ro,onClearPolicyTarget:()=>it(null)})]})}),r.jsxs(vv,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(Ti,{type:"button",$active:z==="NETWORK",onClick:()=>{Q(!1),Z("NETWORK")},children:[r.jsx(Ho,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Ti,{type:"button",$active:z==="MAP",onClick:()=>{Q(!1),Z("MAP")},children:[r.jsx(bu,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Ti,{type:"button",$active:z==="MESSAGES",$badgeTone:"msg",onClick:()=>{Q(!1),Z("MESSAGES")},children:[r.jsx(Qs,{size:18}),r.jsx("span",{children:"Mensagens"}),ie>0&&r.jsx("span",{className:"b-badge",children:ie>99?"99+":ie})]}),r.jsxs(Ti,{type:"button",$active:z==="INVENTORY",onClick:()=>{Q(!1),Z("INVENTORY")},children:[r.jsx(vu,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Ti,{type:"button",$active:z==="MONITORING"||z==="SETTINGS"||Cn,onClick:()=>Q(g=>!g),children:[r.jsx(hh,{size:18}),r.jsx("span",{children:"Mais"}),V>0&&r.jsx("span",{className:"b-badge",children:V>99?"99+":V})]})]}),Cn&&r.jsx(yv,{"data-mobile-nav-backdrop":"true",onClick:()=>Q(!1),children:r.jsxs(bv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:g=>g.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(qh,{children:[r.jsx(jl,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:de.colors.textSecondary},children:le?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(Ai,{type:"button",$iconOnly:!0,onClick:()=>Q(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(Zr,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:Gh(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:Zu(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[Vh[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(pr,{type:"button",$active:z==="NETWORK",onClick:()=>{Z("NETWORK"),Q(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ho,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(pr,{type:"button",$active:z==="MAP",onClick:()=>{Z("MAP"),Q(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(bu,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(pr,{type:"button",$active:z==="MESSAGES",onClick:()=>{Z("MESSAGES"),Q(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Qs,{size:17}),r.jsx("span",{children:"Mensagens"})]}),ie>0&&r.jsx("span",{className:"item-badge msg",children:ie})]}),r.jsx(pr,{type:"button",$active:z==="INVENTORY",onClick:()=>{Z("INVENTORY"),Q(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(vu,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(pr,{type:"button",$active:z==="MONITORING",onClick:()=>{Z("MONITORING"),Q(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(uh,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),V>0&&r.jsx("span",{className:"item-badge",children:V})]}),r.jsx(pr,{type:"button",$active:z==="SETTINGS",onClick:()=>{Z("SETTINGS"),Q(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(dh,{size:17}),r.jsx("span",{children:"Configurações"})]})}),Pr&&z==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(pr,{type:"button",onClick:()=>{Q(!1),Rn("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(yu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Se&&r.jsx(pr,{type:"button",onClick:()=>{Q(!1),Rn("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(yl,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[r.jsx(pr,{type:"button",onClick:()=>{Q(!1),or()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(lh,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((ao=e.user)==null?void 0:ao.role)==="ADMIN_N2"&&r.jsx(pr,{type:"button",onClick:()=>{Q(!1),f({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ju,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(pr,{type:"button",$danger:!0,onClick:()=>{Q(!1),vr("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ch,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(Zb,{isOpen:br.isOpen,initialMode:br.mode,units:h,activeUnit:Se,targetSector:br.targetSector,machines:Pt,onClose:$s,onCreateUnit:kr,onUpdateUnit:Pl,onDeleteUnit:Xi,onCreateSector:Ml,onUpdateSector:As,onDeleteSector:Ts,onApplyCorporateTemplate:((Ms=e.user)==null?void 0:Ms.role)==="ADMIN_N2"?Qi:null,onReorganizeUnitLayout:((lo=e.user)==null?void 0:lo.role)==="ADMIN_N2"?Rs:null,defaultFloorLevel:ge!=="ALL"?Number(ge):1}),_n&&z==="MAP"&&r.jsx(Nb,{token:e.token,deviceId:_n,currentUser:e.user,syncNonce:Ye,onClose:()=>W(null),onDeletedDevice:()=>{W(null),et(e.token,v,me)},onUpdatedDevice:()=>et(e.token,v,me),onOpenProbeMachine:g=>{W(null);const H=P.find(S=>Number(S.id)===Number(g));H&&jr(H)}}),d.open&&r.jsx(Uv,{onClick:()=>!d.busy&&f({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(Wv,{onClick:g=>g.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[zt.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&r.jsx("div",{className:"modal-result",children:d.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(Gv,{type:"button",disabled:d.busy,onClick:()=>f({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&r.jsx(Vv,{type:"button",disabled:d.busy,onClick:Lt,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}Ax.createRoot(document.getElementById("root")).render(r.jsx(qt.StrictMode,{children:r.jsx(qv,{})}));export{Dy as $,Oe as A,Fm as B,Ih as C,qm as D,Nl as E,tv as F,Hm as G,dh as H,ph as I,yu as J,Rh as K,ab as L,Fi as M,El as N,Nb as O,Zr as P,Kn as Q,qt as R,sw as S,Uo as T,Do as U,Zs as V,ev as W,pd as X,xh as Y,lh as Z,Qv as _,Vm as a,Fo as a0,yl as a1,bd as a2,Vy as a3,nl as a4,Ho as a5,Ui as a6,Es as a7,vd as a8,vu as a9,kl as aa,Dm as ab,Qa as ac,Oy as ad,Xv as ae,Jv as af,Wy as ag,Kv as ah,Bm as ai,b1 as aj,jl as ak,bt as al,Zv as am,yd as an,Xu as ao,ew as ap,tw as aq,nw as ar,de as as,bu as at,rw as au,Yy as av,Fy as aw,Su as ax,Um as ay,mr as b,iw as c,Gm as d,Qs as e,he as f,Ym as g,N as h,ow as i,r as j,Gy as k,to as l,_s as m,js as n,qy as o,Mo as p,Qm as q,j as r,lw as s,fh as t,ah as u,aw as v,y1 as w,Ax as x,nd as y,jx as z};
