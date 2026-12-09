const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-Dfa-V8Eg.js","assets/assetLoader-W1S-mjdo.js","assets/ModelShowcase-VzSxJ356.js"])))=>i.map(i=>d[i]);
(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const f of d)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function i(d){const f={};return d.integrity&&(f.integrity=d.integrity),d.referrerPolicy&&(f.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?f.credentials="include":d.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function l(d){if(d.ep)return;d.ep=!0;const f=i(d);fetch(d.href,f)}})();function l0(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Xc={exports:{}},xi={},Jc={exports:{}},We={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nf;function c0(){if(Nf)return We;Nf=1;var e=Symbol.for("react.element"),r=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),h=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),b=Symbol.for("react.suspense"),F=Symbol.for("react.memo"),A=Symbol.for("react.lazy"),D=Symbol.iterator;function B(v){return v===null||typeof v!="object"?null:(v=D&&v[D]||v["@@iterator"],typeof v=="function"?v:null)}var ae={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},le=Object.assign,se={};function O(v,z,Se){this.props=v,this.context=z,this.refs=se,this.updater=Se||ae}O.prototype.isReactComponent={},O.prototype.setState=function(v,z){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,z,"setState")},O.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function U(){}U.prototype=O.prototype;function E(v,z,Se){this.props=v,this.context=z,this.refs=se,this.updater=Se||ae}var I=E.prototype=new U;I.constructor=E,le(I,O.prototype),I.isPureReactComponent=!0;var ue=Array.isArray,V=Object.prototype.hasOwnProperty,Q={current:null},te={key:!0,ref:!0,__self:!0,__source:!0};function Z(v,z,Se){var de,Re={},me=null,ne=null;if(z!=null)for(de in z.ref!==void 0&&(ne=z.ref),z.key!==void 0&&(me=""+z.key),z)V.call(z,de)&&!te.hasOwnProperty(de)&&(Re[de]=z[de]);var ee=arguments.length-2;if(ee===1)Re.children=Se;else if(1<ee){for(var Ee=Array(ee),M=0;M<ee;M++)Ee[M]=arguments[M+2];Re.children=Ee}if(v&&v.defaultProps)for(de in ee=v.defaultProps,ee)Re[de]===void 0&&(Re[de]=ee[de]);return{$$typeof:e,type:v,key:me,ref:ne,props:Re,_owner:Q.current}}function m(v,z){return{$$typeof:e,type:v.type,key:z,ref:v.ref,props:v.props,_owner:v._owner}}function Te(v){return typeof v=="object"&&v!==null&&v.$$typeof===e}function Ce(v){var z={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(Se){return z[Se]})}var be=/\/+/g;function W(v,z){return typeof v=="object"&&v!==null&&v.key!=null?Ce(""+v.key):z.toString(36)}function re(v,z,Se,de,Re){var me=typeof v;(me==="undefined"||me==="boolean")&&(v=null);var ne=!1;if(v===null)ne=!0;else switch(me){case"string":case"number":ne=!0;break;case"object":switch(v.$$typeof){case e:case r:ne=!0}}if(ne)return ne=v,Re=Re(ne),v=de===""?"."+W(ne,0):de,ue(Re)?(Se="",v!=null&&(Se=v.replace(be,"$&/")+"/"),re(Re,z,Se,"",function(M){return M})):Re!=null&&(Te(Re)&&(Re=m(Re,Se+(!Re.key||ne&&ne.key===Re.key?"":(""+Re.key).replace(be,"$&/")+"/")+v)),z.push(Re)),1;if(ne=0,de=de===""?".":de+":",ue(v))for(var ee=0;ee<v.length;ee++){me=v[ee];var Ee=de+W(me,ee);ne+=re(me,z,Se,Ee,Re)}else if(Ee=B(v),typeof Ee=="function")for(v=Ee.call(v),ee=0;!(me=v.next()).done;)me=me.value,Ee=de+W(me,ee++),ne+=re(me,z,Se,Ee,Re);else if(me==="object")throw z=String(v),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.");return ne}function Ae(v,z,Se){if(v==null)return v;var de=[],Re=0;return re(v,de,"","",function(me){return z.call(Se,me,Re++)}),de}function De(v){if(v._status===-1){var z=v._result;z=z(),z.then(function(Se){(v._status===0||v._status===-1)&&(v._status=1,v._result=Se)},function(Se){(v._status===0||v._status===-1)&&(v._status=2,v._result=Se)}),v._status===-1&&(v._status=0,v._result=z)}if(v._status===1)return v._result.default;throw v._result}var _e={current:null},N={transition:null},T={ReactCurrentDispatcher:_e,ReactCurrentBatchConfig:N,ReactCurrentOwner:Q};function q(){throw Error("act(...) is not supported in production builds of React.")}return We.Children={map:Ae,forEach:function(v,z,Se){Ae(v,function(){z.apply(this,arguments)},Se)},count:function(v){var z=0;return Ae(v,function(){z++}),z},toArray:function(v){return Ae(v,function(z){return z})||[]},only:function(v){if(!Te(v))throw Error("React.Children.only expected to receive a single React element child.");return v}},We.Component=O,We.Fragment=i,We.Profiler=d,We.PureComponent=E,We.StrictMode=l,We.Suspense=b,We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=T,We.act=q,We.cloneElement=function(v,z,Se){if(v==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+v+".");var de=le({},v.props),Re=v.key,me=v.ref,ne=v._owner;if(z!=null){if(z.ref!==void 0&&(me=z.ref,ne=Q.current),z.key!==void 0&&(Re=""+z.key),v.type&&v.type.defaultProps)var ee=v.type.defaultProps;for(Ee in z)V.call(z,Ee)&&!te.hasOwnProperty(Ee)&&(de[Ee]=z[Ee]===void 0&&ee!==void 0?ee[Ee]:z[Ee])}var Ee=arguments.length-2;if(Ee===1)de.children=Se;else if(1<Ee){ee=Array(Ee);for(var M=0;M<Ee;M++)ee[M]=arguments[M+2];de.children=ee}return{$$typeof:e,type:v.type,key:Re,ref:me,props:de,_owner:ne}},We.createContext=function(v){return v={$$typeof:h,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},v.Provider={$$typeof:f,_context:v},v.Consumer=v},We.createElement=Z,We.createFactory=function(v){var z=Z.bind(null,v);return z.type=v,z},We.createRef=function(){return{current:null}},We.forwardRef=function(v){return{$$typeof:y,render:v}},We.isValidElement=Te,We.lazy=function(v){return{$$typeof:A,_payload:{_status:-1,_result:v},_init:De}},We.memo=function(v,z){return{$$typeof:F,type:v,compare:z===void 0?null:z}},We.startTransition=function(v){var z=N.transition;N.transition={};try{v()}finally{N.transition=z}},We.unstable_act=q,We.useCallback=function(v,z){return _e.current.useCallback(v,z)},We.useContext=function(v){return _e.current.useContext(v)},We.useDebugValue=function(){},We.useDeferredValue=function(v){return _e.current.useDeferredValue(v)},We.useEffect=function(v,z){return _e.current.useEffect(v,z)},We.useId=function(){return _e.current.useId()},We.useImperativeHandle=function(v,z,Se){return _e.current.useImperativeHandle(v,z,Se)},We.useInsertionEffect=function(v,z){return _e.current.useInsertionEffect(v,z)},We.useLayoutEffect=function(v,z){return _e.current.useLayoutEffect(v,z)},We.useMemo=function(v,z){return _e.current.useMemo(v,z)},We.useReducer=function(v,z,Se){return _e.current.useReducer(v,z,Se)},We.useRef=function(v){return _e.current.useRef(v)},We.useState=function(v){return _e.current.useState(v)},We.useSyncExternalStore=function(v,z,Se){return _e.current.useSyncExternalStore(v,z,Se)},We.useTransition=function(){return _e.current.useTransition()},We.version="18.3.1",We}var _f;function Gu(){return _f||(_f=1,Jc.exports=c0()),Jc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ef;function u0(){if(Ef)return xi;Ef=1;var e=Gu(),r=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function h(y,b,F){var A,D={},B=null,ae=null;F!==void 0&&(B=""+F),b.key!==void 0&&(B=""+b.key),b.ref!==void 0&&(ae=b.ref);for(A in b)l.call(b,A)&&!f.hasOwnProperty(A)&&(D[A]=b[A]);if(y&&y.defaultProps)for(A in b=y.defaultProps,b)D[A]===void 0&&(D[A]=b[A]);return{$$typeof:r,type:y,key:B,ref:ae,props:D,_owner:d.current}}return xi.Fragment=i,xi.jsx=h,xi.jsxs=h,xi}var Cf;function d0(){return Cf||(Cf=1,Xc.exports=u0()),Xc.exports}var s=d0(),j=Gu();const Vt=l0(j);var Oa={},Zc={exports:{}},wn={},eu={exports:{}},tu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $f;function p0(){return $f||($f=1,(function(e){function r(N,T){var q=N.length;N.push(T);e:for(;0<q;){var v=q-1>>>1,z=N[v];if(0<d(z,T))N[v]=T,N[q]=z,q=v;else break e}}function i(N){return N.length===0?null:N[0]}function l(N){if(N.length===0)return null;var T=N[0],q=N.pop();if(q!==T){N[0]=q;e:for(var v=0,z=N.length,Se=z>>>1;v<Se;){var de=2*(v+1)-1,Re=N[de],me=de+1,ne=N[me];if(0>d(Re,q))me<z&&0>d(ne,Re)?(N[v]=ne,N[me]=q,v=me):(N[v]=Re,N[de]=q,v=de);else if(me<z&&0>d(ne,q))N[v]=ne,N[me]=q,v=me;else break e}}return T}function d(N,T){var q=N.sortIndex-T.sortIndex;return q!==0?q:N.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;e.unstable_now=function(){return f.now()}}else{var h=Date,y=h.now();e.unstable_now=function(){return h.now()-y}}var b=[],F=[],A=1,D=null,B=3,ae=!1,le=!1,se=!1,O=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(N){for(var T=i(F);T!==null;){if(T.callback===null)l(F);else if(T.startTime<=N)l(F),T.sortIndex=T.expirationTime,r(b,T);else break;T=i(F)}}function ue(N){if(se=!1,I(N),!le)if(i(b)!==null)le=!0,De(V);else{var T=i(F);T!==null&&_e(ue,T.startTime-N)}}function V(N,T){le=!1,se&&(se=!1,U(Z),Z=-1),ae=!0;var q=B;try{for(I(T),D=i(b);D!==null&&(!(D.expirationTime>T)||N&&!Ce());){var v=D.callback;if(typeof v=="function"){D.callback=null,B=D.priorityLevel;var z=v(D.expirationTime<=T);T=e.unstable_now(),typeof z=="function"?D.callback=z:D===i(b)&&l(b),I(T)}else l(b);D=i(b)}if(D!==null)var Se=!0;else{var de=i(F);de!==null&&_e(ue,de.startTime-T),Se=!1}return Se}finally{D=null,B=q,ae=!1}}var Q=!1,te=null,Z=-1,m=5,Te=-1;function Ce(){return!(e.unstable_now()-Te<m)}function be(){if(te!==null){var N=e.unstable_now();Te=N;var T=!0;try{T=te(!0,N)}finally{T?W():(Q=!1,te=null)}}else Q=!1}var W;if(typeof E=="function")W=function(){E(be)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,Ae=re.port2;re.port1.onmessage=be,W=function(){Ae.postMessage(null)}}else W=function(){O(be,0)};function De(N){te=N,Q||(Q=!0,W())}function _e(N,T){Z=O(function(){N(e.unstable_now())},T)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(N){N.callback=null},e.unstable_continueExecution=function(){le||ae||(le=!0,De(V))},e.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):m=0<N?Math.floor(1e3/N):5},e.unstable_getCurrentPriorityLevel=function(){return B},e.unstable_getFirstCallbackNode=function(){return i(b)},e.unstable_next=function(N){switch(B){case 1:case 2:case 3:var T=3;break;default:T=B}var q=B;B=T;try{return N()}finally{B=q}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(N,T){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var q=B;B=N;try{return T()}finally{B=q}},e.unstable_scheduleCallback=function(N,T,q){var v=e.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?v+q:v):q=v,N){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=q+z,N={id:A++,callback:T,priorityLevel:N,startTime:q,expirationTime:z,sortIndex:-1},q>v?(N.sortIndex=q,r(F,N),i(b)===null&&N===i(F)&&(se?(U(Z),Z=-1):se=!0,_e(ue,q-v))):(N.sortIndex=z,r(b,N),le||ae||(le=!0,De(V))),N},e.unstable_shouldYield=Ce,e.unstable_wrapCallback=function(N){var T=B;return function(){var q=B;B=T;try{return N.apply(this,arguments)}finally{B=q}}}})(tu)),tu}var If;function f0(){return If||(If=1,eu.exports=p0()),eu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rf;function h0(){if(Rf)return wn;Rf=1;var e=Gu(),r=f0();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function f(t,n){h(t,n),h(t+"Capture",n)}function h(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var y=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),b=Object.prototype.hasOwnProperty,F=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,A={},D={};function B(t){return b.call(D,t)?!0:b.call(A,t)?!1:F.test(t)?D[t]=!0:(A[t]=!0,!1)}function ae(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function le(t,n,o,a){if(n===null||typeof n>"u"||ae(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function se(t,n,o,a,c,u,p){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=p}var O={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){O[t]=new se(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];O[n]=new se(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){O[t]=new se(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){O[t]=new se(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){O[t]=new se(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){O[t]=new se(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){O[t]=new se(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){O[t]=new se(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){O[t]=new se(t,5,!1,t.toLowerCase(),null,!1,!1)});var U=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(U,E);O[n]=new se(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(U,E);O[n]=new se(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(U,E);O[n]=new se(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){O[t]=new se(t,1,!1,t.toLowerCase(),null,!1,!1)}),O.xlinkHref=new se("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){O[t]=new se(t,1,!1,t.toLowerCase(),null,!0,!0)});function I(t,n,o,a){var c=O.hasOwnProperty(n)?O[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(le(n,o,c,a)&&(o=null),a||c===null?B(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var ue=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,V=Symbol.for("react.element"),Q=Symbol.for("react.portal"),te=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),Te=Symbol.for("react.provider"),Ce=Symbol.for("react.context"),be=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),Ae=Symbol.for("react.memo"),De=Symbol.for("react.lazy"),_e=Symbol.for("react.offscreen"),N=Symbol.iterator;function T(t){return t===null||typeof t!="object"?null:(t=N&&t[N]||t["@@iterator"],typeof t=="function"?t:null)}var q=Object.assign,v;function z(t){if(v===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);v=n&&n[1]||""}return`
`+v+t}var Se=!1;function de(t,n){if(!t||Se)return"";Se=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(P){var a=P}Reflect.construct(t,[],n)}else{try{n.call()}catch(P){a=P}t.call(n.prototype)}else{try{throw Error()}catch(P){a=P}t()}}catch(P){if(P&&a&&typeof P.stack=="string"){for(var c=P.stack.split(`
`),u=a.stack.split(`
`),p=c.length-1,g=u.length-1;1<=p&&0<=g&&c[p]!==u[g];)g--;for(;1<=p&&0<=g;p--,g--)if(c[p]!==u[g]){if(p!==1||g!==1)do if(p--,g--,0>g||c[p]!==u[g]){var w=`
`+c[p].replace(" at new "," at ");return t.displayName&&w.includes("<anonymous>")&&(w=w.replace("<anonymous>",t.displayName)),w}while(1<=p&&0<=g);break}}}finally{Se=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?z(t):""}function Re(t){switch(t.tag){case 5:return z(t.type);case 16:return z("Lazy");case 13:return z("Suspense");case 19:return z("SuspenseList");case 0:case 2:case 15:return t=de(t.type,!1),t;case 11:return t=de(t.type.render,!1),t;case 1:return t=de(t.type,!0),t;default:return""}}function me(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case te:return"Fragment";case Q:return"Portal";case m:return"Profiler";case Z:return"StrictMode";case W:return"Suspense";case re:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ce:return(t.displayName||"Context")+".Consumer";case Te:return(t._context.displayName||"Context")+".Provider";case be:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ae:return n=t.displayName||null,n!==null?n:me(t.type)||"Memo";case De:n=t._payload,t=t._init;try{return me(t(n))}catch{}}return null}function ne(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return me(n);case 8:return n===Z?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ee(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ee(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function M(t){var n=Ee(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,u=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(p){a=""+p,u.call(this,p)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ye(t){t._valueTracker||(t._valueTracker=M(t))}function Ge(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=Ee(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function ut(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Xe(t,n){var o=n.checked;return q({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function mt(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=ee(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function tt(t,n){n=n.checked,n!=null&&I(t,"checked",n,!1)}function Sn(t,n){tt(t,n);var o=ee(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?Jt(t,n.type,o):n.hasOwnProperty("defaultValue")&&Jt(t,n.type,ee(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function an(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function Jt(t,n,o){(n!=="number"||ut(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var dt=Array.isArray;function Ot(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+ee(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Zt(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return q({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function jn(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(dt(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:ee(o)}}function Ve(t,n){var o=ee(n.value),a=ee(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function Ft(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function Gt(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qt(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?Gt(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Dt,wt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(Dt=Dt||document.createElement("div"),Dt.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Dt.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function St(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var Nt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},dr=["Webkit","ms","Moz","O"];Object.keys(Nt).forEach(function(t){dr.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),Nt[n]=Nt[t]})});function Ir(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||Nt.hasOwnProperty(t)&&Nt[t]?(""+n).trim():n+"px"}function Kn(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=Ir(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var nt=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function hn(t,n){if(n){if(nt[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Rr(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pn=null;function Qn(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var G=null,ze=null,bt=null;function oe(t){if(t=ni(t)){if(typeof G!="function")throw Error(i(280));var n=t.stateNode;n&&(n=Zi(n),G(t.stateNode,t.type,n))}}function Ys(t){ze?bt?bt.push(t):bt=[t]:ze=t}function mn(){if(ze){var t=ze,n=bt;if(bt=ze=null,oe(t),n)for(t=0;t<n.length;t++)oe(n[t])}}function Ks(t,n){return t(n)}function Ar(){}var At=!1;function Xn(t,n,o){if(At)return t(n,o);At=!0;try{return Ks(t,n,o)}finally{At=!1,(ze!==null||bt!==null)&&(Ar(),mn())}}function Yt(t,n){var o=t.stateNode;if(o===null)return null;var a=Zi(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var ln=!1;if(y)try{var _t={};Object.defineProperty(_t,"passive",{get:function(){ln=!0}}),window.addEventListener("test",_t,_t),window.removeEventListener("test",_t,_t)}catch{ln=!1}function Jn(t,n,o,a,c,u,p,g,w){var P=Array.prototype.slice.call(arguments,3);try{n.apply(o,P)}catch(K){this.onError(K)}}var Tr=!1,pr=null,fr=!1,Zn=null,Do={onError:function(t){Tr=!0,pr=t}};function Mn(t,n,o,a,c,u,p,g,w){Tr=!1,pr=null,Jn.apply(Do,arguments)}function Qs(t,n,o,a,c,u,p,g,w){if(Mn.apply(this,arguments),Tr){if(Tr){var P=pr;Tr=!1,pr=null}else throw Error(i(198));fr||(fr=!0,Zn=P)}}function en(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function zn(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function Xs(t){if(en(t)!==t)throw Error(i(188))}function Kr(t){var n=t.alternate;if(!n){if(n=en(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===o)return Xs(c),t;if(u===a)return Xs(c),n;u=u.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=u;else{for(var p=!1,g=c.child;g;){if(g===o){p=!0,o=c,a=u;break}if(g===a){p=!0,a=c,o=u;break}g=g.sibling}if(!p){for(g=u.child;g;){if(g===o){p=!0,o=u,a=c;break}if(g===a){p=!0,a=u,o=c;break}g=g.sibling}if(!p)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function hr(t){return t=Kr(t),t!==null?Js(t):null}function Js(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=Js(t);if(n!==null)return n;t=t.sibling}return null}var mr=r.unstable_scheduleCallback,rt=r.unstable_cancelCallback,Kt=r.unstable_shouldYield,Bo=r.unstable_requestPaint,pe=r.unstable_now,Ln=r.unstable_getCurrentPriorityLevel,gr=r.unstable_ImmediatePriority,xr=r.unstable_UserBlockingPriority,kn=r.unstable_NormalPriority,On=r.unstable_LowPriority,Qr=r.unstable_IdlePriority,yr=null,Tt=null;function br(t){if(Tt&&typeof Tt.onCommitFiberRoot=="function")try{Tt.onCommitFiberRoot(yr,t,void 0,(t.current.flags&128)===128)}catch{}}var He=Math.clz32?Math.clz32:ye,$=Math.log,X=Math.LN2;function ye(t){return t>>>=0,t===0?32:31-($(t)/X|0)|0}var Ie=64,Ue=4194304;function jt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Pt(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,p=o&268435455;if(p!==0){var g=p&~c;g!==0?a=jt(g):(u&=p,u!==0&&(a=jt(u)))}else p=o&~c,p!==0?a=jt(p):u!==0&&(a=jt(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-He(n),c=1<<o,a|=t[o],n&=~c;return a}function tn(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function it(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var p=31-He(u),g=1<<p,w=c[p];w===-1?((g&o)===0||(g&a)!==0)&&(c[p]=tn(g,n)):w<=n&&(t.expiredLanes|=g),u&=~g}}function qe(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Et(){var t=Ie;return Ie<<=1,(Ie&4194240)===0&&(Ie=64),t}function Ct(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function pt(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-He(n),t[n]=o}function Fn(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-He(o),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~u}}function Xr(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-He(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var Qe=0;function Pr(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var vr,ft,Bt,ws,Ss,wr=!1,Mr=[],Nn=null,Sr=null,er=null,js=new Map,ks=new Map,jr=[],Nl="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ho(t,n){switch(t){case"focusin":case"focusout":Nn=null;break;case"dragenter":case"dragleave":Sr=null;break;case"mouseover":case"mouseout":er=null;break;case"pointerover":case"pointerout":js.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ks.delete(n.pointerId)}}function Jr(t,n,o,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=ni(n),n!==null&&ft(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function Hi(t,n,o,a,c){switch(n){case"focusin":return Nn=Jr(Nn,t,n,o,a,c),!0;case"dragenter":return Sr=Jr(Sr,t,n,o,a,c),!0;case"mouseover":return er=Jr(er,t,n,o,a,c),!0;case"pointerover":var u=c.pointerId;return js.set(u,Jr(js.get(u)||null,t,n,o,a,c)),!0;case"gotpointercapture":return u=c.pointerId,ks.set(u,Jr(ks.get(u)||null,t,n,o,a,c)),!0}return!1}function Uo(t){var n=Cs(t.target);if(n!==null){var o=en(n);if(o!==null){if(n=o.tag,n===13){if(n=zn(o),n!==null){t.blockedOn=n,Ss(t.priority,function(){Bt(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ns(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=cn(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);Pn=a,o.target.dispatchEvent(a),Pn=null}else return n=ni(o),n!==null&&ft(n),t.blockedOn=o,!1;n.shift()}return!0}function Wo(t,n,o){Ns(t)&&o.delete(n)}function x(){wr=!1,Nn!==null&&Ns(Nn)&&(Nn=null),Sr!==null&&Ns(Sr)&&(Sr=null),er!==null&&Ns(er)&&(er=null),js.forEach(Wo),ks.forEach(Wo)}function H(t,n){t.blockedOn===n&&(t.blockedOn=null,wr||(wr=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,x)))}function S(t){function n(c){return H(c,t)}if(0<Mr.length){H(Mr[0],t);for(var o=1;o<Mr.length;o++){var a=Mr[o];a.blockedOn===t&&(a.blockedOn=null)}}for(Nn!==null&&H(Nn,t),Sr!==null&&H(Sr,t),er!==null&&H(er,t),js.forEach(n),ks.forEach(n),o=0;o<jr.length;o++)a=jr[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<jr.length&&(o=jr[0],o.blockedOn===null);)Uo(o),o.blockedOn===null&&jr.shift()}var L=ue.ReactCurrentBatchConfig,ce=!0;function we(t,n,o,a){var c=Qe,u=L.transition;L.transition=null;try{Qe=1,_n(t,n,o,a)}finally{Qe=c,L.transition=u}}function Le(t,n,o,a){var c=Qe,u=L.transition;L.transition=null;try{Qe=4,_n(t,n,o,a)}finally{Qe=c,L.transition=u}}function _n(t,n,o,a){if(ce){var c=cn(t,n,o,a);if(c===null)Bl(t,n,a,st,o),Ho(t,a);else if(Hi(c,t,n,o,a))a.stopPropagation();else if(Ho(t,a),n&4&&-1<Nl.indexOf(t)){for(;c!==null;){var u=ni(c);if(u!==null&&vr(u),u=cn(t,n,o,a),u===null&&Bl(t,n,a,st,o),u===c)break;c=u}c!==null&&a.stopPropagation()}else Bl(t,n,a,null,o)}}var st=null;function cn(t,n,o,a){if(st=null,t=Qn(a),t=Cs(t),t!==null)if(n=en(t),n===null)t=null;else if(o=n.tag,o===13){if(t=zn(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return st=t,null}function _s(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ln()){case gr:return 1;case xr:return 4;case kn:case On:return 16;case Qr:return 536870912;default:return 16}default:return 16}}var En=null,zr=null,Cn=null;function Es(){if(Cn)return Cn;var t,n=zr,o=n.length,a,c="value"in En?En.value:En.textContent,u=c.length;for(t=0;t<o&&n[t]===c[t];t++);var p=o-t;for(a=1;a<=p&&n[o-a]===c[u-a];a++);return Cn=c.slice(t,1<a?1-a:void 0)}function Ui(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Wi(){return!0}function pd(){return!1}function $n(t){function n(o,a,c,u,p){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=p,this.currentTarget=null;for(var g in t)t.hasOwnProperty(g)&&(o=t[g],this[g]=o?o(u):u[g]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Wi:pd,this.isPropagationStopped=pd,this}return q(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Wi)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Wi)},persist:function(){},isPersistent:Wi}),n}var Zs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_l=$n(Zs),Vo=q({},Zs,{view:0,detail:0}),Mm=$n(Vo),El,Cl,Go,Vi=q({},Vo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Il,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Go&&(Go&&t.type==="mousemove"?(El=t.screenX-Go.screenX,Cl=t.screenY-Go.screenY):Cl=El=0,Go=t),El)},movementY:function(t){return"movementY"in t?t.movementY:Cl}}),fd=$n(Vi),zm=q({},Vi,{dataTransfer:0}),Lm=$n(zm),Om=q({},Vo,{relatedTarget:0}),$l=$n(Om),Fm=q({},Zs,{animationName:0,elapsedTime:0,pseudoElement:0}),Dm=$n(Fm),Bm=q({},Zs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Hm=$n(Bm),Um=q({},Zs,{data:0}),hd=$n(Um),Wm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qm(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Gm[t])?!!n[t]:!1}function Il(){return qm}var Ym=q({},Vo,{key:function(t){if(t.key){var n=Wm[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ui(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Vm[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Il,charCode:function(t){return t.type==="keypress"?Ui(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ui(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Km=$n(Ym),Qm=q({},Vi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),md=$n(Qm),Xm=q({},Vo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Il}),Jm=$n(Xm),Zm=q({},Zs,{propertyName:0,elapsedTime:0,pseudoElement:0}),eg=$n(Zm),tg=q({},Vi,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ng=$n(tg),rg=[9,13,27,32],Rl=y&&"CompositionEvent"in window,qo=null;y&&"documentMode"in document&&(qo=document.documentMode);var sg=y&&"TextEvent"in window&&!qo,gd=y&&(!Rl||qo&&8<qo&&11>=qo),xd=" ",yd=!1;function bd(t,n){switch(t){case"keyup":return rg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function vd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var eo=!1;function og(t,n){switch(t){case"compositionend":return vd(n);case"keypress":return n.which!==32?null:(yd=!0,xd);case"textInput":return t=n.data,t===xd&&yd?null:t;default:return null}}function ig(t,n){if(eo)return t==="compositionend"||!Rl&&bd(t,n)?(t=Es(),Cn=zr=En=null,eo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return gd&&n.locale!=="ko"?null:n.data;default:return null}}var ag={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!ag[t.type]:n==="textarea"}function Sd(t,n,o,a){Ys(a),n=Qi(n,"onChange"),0<n.length&&(o=new _l("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var Yo=null,Ko=null;function lg(t){Dd(t,0)}function Gi(t){var n=oo(t);if(Ge(n))return t}function cg(t,n){if(t==="change")return n}var jd=!1;if(y){var Al;if(y){var Tl="oninput"in document;if(!Tl){var kd=document.createElement("div");kd.setAttribute("oninput","return;"),Tl=typeof kd.oninput=="function"}Al=Tl}else Al=!1;jd=Al&&(!document.documentMode||9<document.documentMode)}function Nd(){Yo&&(Yo.detachEvent("onpropertychange",_d),Ko=Yo=null)}function _d(t){if(t.propertyName==="value"&&Gi(Ko)){var n=[];Sd(n,Ko,t,Qn(t)),Xn(lg,n)}}function ug(t,n,o){t==="focusin"?(Nd(),Yo=n,Ko=o,Yo.attachEvent("onpropertychange",_d)):t==="focusout"&&Nd()}function dg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Gi(Ko)}function pg(t,n){if(t==="click")return Gi(n)}function fg(t,n){if(t==="input"||t==="change")return Gi(n)}function hg(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var tr=typeof Object.is=="function"?Object.is:hg;function Qo(t,n){if(tr(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!b.call(n,c)||!tr(t[c],n[c]))return!1}return!0}function Ed(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Cd(t,n){var o=Ed(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Ed(o)}}function $d(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?$d(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Id(){for(var t=window,n=ut();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=ut(t.document)}return n}function Pl(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function mg(t){var n=Id(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&$d(o.ownerDocument.documentElement,o)){if(a!==null&&Pl(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=Cd(o,u);var p=Cd(o,a);c&&p&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==p.node||t.focusOffset!==p.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(p.node,p.offset)):(n.setEnd(p.node,p.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var gg=y&&"documentMode"in document&&11>=document.documentMode,to=null,Ml=null,Xo=null,zl=!1;function Rd(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;zl||to==null||to!==ut(a)||(a=to,"selectionStart"in a&&Pl(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Xo&&Qo(Xo,a)||(Xo=a,a=Qi(Ml,"onSelect"),0<a.length&&(n=new _l("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=to)))}function qi(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var no={animationend:qi("Animation","AnimationEnd"),animationiteration:qi("Animation","AnimationIteration"),animationstart:qi("Animation","AnimationStart"),transitionend:qi("Transition","TransitionEnd")},Ll={},Ad={};y&&(Ad=document.createElement("div").style,"AnimationEvent"in window||(delete no.animationend.animation,delete no.animationiteration.animation,delete no.animationstart.animation),"TransitionEvent"in window||delete no.transitionend.transition);function Yi(t){if(Ll[t])return Ll[t];if(!no[t])return t;var n=no[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in Ad)return Ll[t]=n[o];return t}var Td=Yi("animationend"),Pd=Yi("animationiteration"),Md=Yi("animationstart"),zd=Yi("transitionend"),Ld=new Map,Od="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zr(t,n){Ld.set(t,n),f(n,[t])}for(var Ol=0;Ol<Od.length;Ol++){var Fl=Od[Ol],xg=Fl.toLowerCase(),yg=Fl[0].toUpperCase()+Fl.slice(1);Zr(xg,"on"+yg)}Zr(Td,"onAnimationEnd"),Zr(Pd,"onAnimationIteration"),Zr(Md,"onAnimationStart"),Zr("dblclick","onDoubleClick"),Zr("focusin","onFocus"),Zr("focusout","onBlur"),Zr(zd,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),bg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Jo));function Fd(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,Qs(a,n,void 0,t),t.currentTarget=null}function Dd(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var p=a.length-1;0<=p;p--){var g=a[p],w=g.instance,P=g.currentTarget;if(g=g.listener,w!==u&&c.isPropagationStopped())break e;Fd(c,g,P),u=w}else for(p=0;p<a.length;p++){if(g=a[p],w=g.instance,P=g.currentTarget,g=g.listener,w!==u&&c.isPropagationStopped())break e;Fd(c,g,P),u=w}}}if(fr)throw t=Zn,fr=!1,Zn=null,t}function at(t,n){var o=n[ql];o===void 0&&(o=n[ql]=new Set);var a=t+"__bubble";o.has(a)||(Bd(n,t,2,!1),o.add(a))}function Dl(t,n,o){var a=0;n&&(a|=4),Bd(o,t,a,n)}var Ki="_reactListening"+Math.random().toString(36).slice(2);function Zo(t){if(!t[Ki]){t[Ki]=!0,l.forEach(function(o){o!=="selectionchange"&&(bg.has(o)||Dl(o,!1,t),Dl(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ki]||(n[Ki]=!0,Dl("selectionchange",!1,n))}}function Bd(t,n,o,a){switch(_s(n)){case 1:var c=we;break;case 4:c=Le;break;default:c=_n}o=c.bind(null,n,o,t),c=void 0,!ln||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function Bl(t,n,o,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var p=a.tag;if(p===3||p===4){var g=a.stateNode.containerInfo;if(g===c||g.nodeType===8&&g.parentNode===c)break;if(p===4)for(p=a.return;p!==null;){var w=p.tag;if((w===3||w===4)&&(w=p.stateNode.containerInfo,w===c||w.nodeType===8&&w.parentNode===c))return;p=p.return}for(;g!==null;){if(p=Cs(g),p===null)return;if(w=p.tag,w===5||w===6){a=u=p;continue e}g=g.parentNode}}a=a.return}Xn(function(){var P=u,K=Qn(o),J=[];e:{var Y=Ld.get(t);if(Y!==void 0){var xe=_l,je=t;switch(t){case"keypress":if(Ui(o)===0)break e;case"keydown":case"keyup":xe=Km;break;case"focusin":je="focus",xe=$l;break;case"focusout":je="blur",xe=$l;break;case"beforeblur":case"afterblur":xe=$l;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":xe=fd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":xe=Lm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":xe=Jm;break;case Td:case Pd:case Md:xe=Dm;break;case zd:xe=eg;break;case"scroll":xe=Mm;break;case"wheel":xe=ng;break;case"copy":case"cut":case"paste":xe=Hm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":xe=md}var ke=(n&4)!==0,kt=!ke&&t==="scroll",C=ke?Y!==null?Y+"Capture":null:Y;ke=[];for(var k=P,R;k!==null;){R=k;var ie=R.stateNode;if(R.tag===5&&ie!==null&&(R=ie,C!==null&&(ie=Yt(k,C),ie!=null&&ke.push(ei(k,ie,R)))),kt)break;k=k.return}0<ke.length&&(Y=new xe(Y,je,null,o,K),J.push({event:Y,listeners:ke}))}}if((n&7)===0){e:{if(Y=t==="mouseover"||t==="pointerover",xe=t==="mouseout"||t==="pointerout",Y&&o!==Pn&&(je=o.relatedTarget||o.fromElement)&&(Cs(je)||je[Lr]))break e;if((xe||Y)&&(Y=K.window===K?K:(Y=K.ownerDocument)?Y.defaultView||Y.parentWindow:window,xe?(je=o.relatedTarget||o.toElement,xe=P,je=je?Cs(je):null,je!==null&&(kt=en(je),je!==kt||je.tag!==5&&je.tag!==6)&&(je=null)):(xe=null,je=P),xe!==je)){if(ke=fd,ie="onMouseLeave",C="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(ke=md,ie="onPointerLeave",C="onPointerEnter",k="pointer"),kt=xe==null?Y:oo(xe),R=je==null?Y:oo(je),Y=new ke(ie,k+"leave",xe,o,K),Y.target=kt,Y.relatedTarget=R,ie=null,Cs(K)===P&&(ke=new ke(C,k+"enter",je,o,K),ke.target=R,ke.relatedTarget=kt,ie=ke),kt=ie,xe&&je)t:{for(ke=xe,C=je,k=0,R=ke;R;R=ro(R))k++;for(R=0,ie=C;ie;ie=ro(ie))R++;for(;0<k-R;)ke=ro(ke),k--;for(;0<R-k;)C=ro(C),R--;for(;k--;){if(ke===C||C!==null&&ke===C.alternate)break t;ke=ro(ke),C=ro(C)}ke=null}else ke=null;xe!==null&&Hd(J,Y,xe,ke,!1),je!==null&&kt!==null&&Hd(J,kt,je,ke,!0)}}e:{if(Y=P?oo(P):window,xe=Y.nodeName&&Y.nodeName.toLowerCase(),xe==="select"||xe==="input"&&Y.type==="file")var Ne=cg;else if(wd(Y))if(jd)Ne=fg;else{Ne=dg;var Pe=ug}else(xe=Y.nodeName)&&xe.toLowerCase()==="input"&&(Y.type==="checkbox"||Y.type==="radio")&&(Ne=pg);if(Ne&&(Ne=Ne(t,P))){Sd(J,Ne,o,K);break e}Pe&&Pe(t,Y,P),t==="focusout"&&(Pe=Y._wrapperState)&&Pe.controlled&&Y.type==="number"&&Jt(Y,"number",Y.value)}switch(Pe=P?oo(P):window,t){case"focusin":(wd(Pe)||Pe.contentEditable==="true")&&(to=Pe,Ml=P,Xo=null);break;case"focusout":Xo=Ml=to=null;break;case"mousedown":zl=!0;break;case"contextmenu":case"mouseup":case"dragend":zl=!1,Rd(J,o,K);break;case"selectionchange":if(gg)break;case"keydown":case"keyup":Rd(J,o,K)}var Me;if(Rl)e:{switch(t){case"compositionstart":var Fe="onCompositionStart";break e;case"compositionend":Fe="onCompositionEnd";break e;case"compositionupdate":Fe="onCompositionUpdate";break e}Fe=void 0}else eo?bd(t,o)&&(Fe="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(Fe="onCompositionStart");Fe&&(gd&&o.locale!=="ko"&&(eo||Fe!=="onCompositionStart"?Fe==="onCompositionEnd"&&eo&&(Me=Es()):(En=K,zr="value"in En?En.value:En.textContent,eo=!0)),Pe=Qi(P,Fe),0<Pe.length&&(Fe=new hd(Fe,t,null,o,K),J.push({event:Fe,listeners:Pe}),Me?Fe.data=Me:(Me=vd(o),Me!==null&&(Fe.data=Me)))),(Me=sg?og(t,o):ig(t,o))&&(P=Qi(P,"onBeforeInput"),0<P.length&&(K=new hd("onBeforeInput","beforeinput",null,o,K),J.push({event:K,listeners:P}),K.data=Me))}Dd(J,n)})}function ei(t,n,o){return{instance:t,listener:n,currentTarget:o}}function Qi(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=Yt(t,o),u!=null&&a.unshift(ei(t,u,c)),u=Yt(t,n),u!=null&&a.push(ei(t,u,c))),t=t.return}return a}function ro(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Hd(t,n,o,a,c){for(var u=n._reactName,p=[];o!==null&&o!==a;){var g=o,w=g.alternate,P=g.stateNode;if(w!==null&&w===a)break;g.tag===5&&P!==null&&(g=P,c?(w=Yt(o,u),w!=null&&p.unshift(ei(o,w,g))):c||(w=Yt(o,u),w!=null&&p.push(ei(o,w,g)))),o=o.return}p.length!==0&&t.push({event:n,listeners:p})}var vg=/\r\n?/g,wg=/\u0000|\uFFFD/g;function Ud(t){return(typeof t=="string"?t:""+t).replace(vg,`
`).replace(wg,"")}function Xi(t,n,o){if(n=Ud(n),Ud(t)!==n&&o)throw Error(i(425))}function Ji(){}var Hl=null,Ul=null;function Wl(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Vl=typeof setTimeout=="function"?setTimeout:void 0,Sg=typeof clearTimeout=="function"?clearTimeout:void 0,Wd=typeof Promise=="function"?Promise:void 0,jg=typeof queueMicrotask=="function"?queueMicrotask:typeof Wd<"u"?function(t){return Wd.resolve(null).then(t).catch(kg)}:Vl;function kg(t){setTimeout(function(){throw t})}function Gl(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),S(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);S(n)}function es(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function Vd(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var so=Math.random().toString(36).slice(2),kr="__reactFiber$"+so,ti="__reactProps$"+so,Lr="__reactContainer$"+so,ql="__reactEvents$"+so,Ng="__reactListeners$"+so,_g="__reactHandles$"+so;function Cs(t){var n=t[kr];if(n)return n;for(var o=t.parentNode;o;){if(n=o[Lr]||o[kr]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=Vd(t);t!==null;){if(o=t[kr])return o;t=Vd(t)}return n}t=o,o=t.parentNode}return null}function ni(t){return t=t[kr]||t[Lr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function oo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function Zi(t){return t[ti]||null}var Yl=[],io=-1;function ts(t){return{current:t}}function lt(t){0>io||(t.current=Yl[io],Yl[io]=null,io--)}function ot(t,n){io++,Yl[io]=t.current,t.current=n}var ns={},nn=ts(ns),gn=ts(!1),$s=ns;function ao(t,n){var o=t.type.contextTypes;if(!o)return ns;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in o)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function xn(t){return t=t.childContextTypes,t!=null}function ea(){lt(gn),lt(nn)}function Gd(t,n,o){if(nn.current!==ns)throw Error(i(168));ot(nn,n),ot(gn,o)}function qd(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,ne(t)||"Unknown",c));return q({},o,a)}function ta(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ns,$s=nn.current,ot(nn,t),ot(gn,gn.current),!0}function Yd(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=qd(t,n,$s),a.__reactInternalMemoizedMergedChildContext=t,lt(gn),lt(nn),ot(nn,t)):lt(gn),ot(gn,o)}var Or=null,na=!1,Kl=!1;function Kd(t){Or===null?Or=[t]:Or.push(t)}function Eg(t){na=!0,Kd(t)}function rs(){if(!Kl&&Or!==null){Kl=!0;var t=0,n=Qe;try{var o=Or;for(Qe=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}Or=null,na=!1}catch(c){throw Or!==null&&(Or=Or.slice(t+1)),mr(gr,rs),c}finally{Qe=n,Kl=!1}}return null}var lo=[],co=0,ra=null,sa=0,Dn=[],Bn=0,Is=null,Fr=1,Dr="";function Rs(t,n){lo[co++]=sa,lo[co++]=ra,ra=t,sa=n}function Qd(t,n,o){Dn[Bn++]=Fr,Dn[Bn++]=Dr,Dn[Bn++]=Is,Is=t;var a=Fr;t=Dr;var c=32-He(a)-1;a&=~(1<<c),o+=1;var u=32-He(n)+c;if(30<u){var p=c-c%5;u=(a&(1<<p)-1).toString(32),a>>=p,c-=p,Fr=1<<32-He(n)+c|o<<c|a,Dr=u+t}else Fr=1<<u|o<<c|a,Dr=t}function Ql(t){t.return!==null&&(Rs(t,1),Qd(t,1,0))}function Xl(t){for(;t===ra;)ra=lo[--co],lo[co]=null,sa=lo[--co],lo[co]=null;for(;t===Is;)Is=Dn[--Bn],Dn[Bn]=null,Dr=Dn[--Bn],Dn[Bn]=null,Fr=Dn[--Bn],Dn[Bn]=null}var In=null,Rn=null,ht=!1,nr=null;function Xd(t,n){var o=Vn(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function Jd(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,In=t,Rn=es(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,In=t,Rn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=Is!==null?{id:Fr,overflow:Dr}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=Vn(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,In=t,Rn=null,!0):!1;default:return!1}}function Jl(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Zl(t){if(ht){var n=Rn;if(n){var o=n;if(!Jd(t,n)){if(Jl(t))throw Error(i(418));n=es(o.nextSibling);var a=In;n&&Jd(t,n)?Xd(a,o):(t.flags=t.flags&-4097|2,ht=!1,In=t)}}else{if(Jl(t))throw Error(i(418));t.flags=t.flags&-4097|2,ht=!1,In=t}}}function Zd(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;In=t}function oa(t){if(t!==In)return!1;if(!ht)return Zd(t),ht=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!Wl(t.type,t.memoizedProps)),n&&(n=Rn)){if(Jl(t))throw ep(),Error(i(418));for(;n;)Xd(t,n),n=es(n.nextSibling)}if(Zd(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){Rn=es(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}Rn=null}}else Rn=In?es(t.stateNode.nextSibling):null;return!0}function ep(){for(var t=Rn;t;)t=es(t.nextSibling)}function uo(){Rn=In=null,ht=!1}function ec(t){nr===null?nr=[t]:nr.push(t)}var Cg=ue.ReactCurrentBatchConfig;function ri(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(p){var g=c.refs;p===null?delete g[u]:g[u]=p},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function ia(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function tp(t){var n=t._init;return n(t._payload)}function np(t){function n(C,k){if(t){var R=C.deletions;R===null?(C.deletions=[k],C.flags|=16):R.push(k)}}function o(C,k){if(!t)return null;for(;k!==null;)n(C,k),k=k.sibling;return null}function a(C,k){for(C=new Map;k!==null;)k.key!==null?C.set(k.key,k):C.set(k.index,k),k=k.sibling;return C}function c(C,k){return C=ds(C,k),C.index=0,C.sibling=null,C}function u(C,k,R){return C.index=R,t?(R=C.alternate,R!==null?(R=R.index,R<k?(C.flags|=2,k):R):(C.flags|=2,k)):(C.flags|=1048576,k)}function p(C){return t&&C.alternate===null&&(C.flags|=2),C}function g(C,k,R,ie){return k===null||k.tag!==6?(k=Vc(R,C.mode,ie),k.return=C,k):(k=c(k,R),k.return=C,k)}function w(C,k,R,ie){var Ne=R.type;return Ne===te?K(C,k,R.props.children,ie,R.key):k!==null&&(k.elementType===Ne||typeof Ne=="object"&&Ne!==null&&Ne.$$typeof===De&&tp(Ne)===k.type)?(ie=c(k,R.props),ie.ref=ri(C,k,R),ie.return=C,ie):(ie=Ia(R.type,R.key,R.props,null,C.mode,ie),ie.ref=ri(C,k,R),ie.return=C,ie)}function P(C,k,R,ie){return k===null||k.tag!==4||k.stateNode.containerInfo!==R.containerInfo||k.stateNode.implementation!==R.implementation?(k=Gc(R,C.mode,ie),k.return=C,k):(k=c(k,R.children||[]),k.return=C,k)}function K(C,k,R,ie,Ne){return k===null||k.tag!==7?(k=Fs(R,C.mode,ie,Ne),k.return=C,k):(k=c(k,R),k.return=C,k)}function J(C,k,R){if(typeof k=="string"&&k!==""||typeof k=="number")return k=Vc(""+k,C.mode,R),k.return=C,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case V:return R=Ia(k.type,k.key,k.props,null,C.mode,R),R.ref=ri(C,null,k),R.return=C,R;case Q:return k=Gc(k,C.mode,R),k.return=C,k;case De:var ie=k._init;return J(C,ie(k._payload),R)}if(dt(k)||T(k))return k=Fs(k,C.mode,R,null),k.return=C,k;ia(C,k)}return null}function Y(C,k,R,ie){var Ne=k!==null?k.key:null;if(typeof R=="string"&&R!==""||typeof R=="number")return Ne!==null?null:g(C,k,""+R,ie);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case V:return R.key===Ne?w(C,k,R,ie):null;case Q:return R.key===Ne?P(C,k,R,ie):null;case De:return Ne=R._init,Y(C,k,Ne(R._payload),ie)}if(dt(R)||T(R))return Ne!==null?null:K(C,k,R,ie,null);ia(C,R)}return null}function xe(C,k,R,ie,Ne){if(typeof ie=="string"&&ie!==""||typeof ie=="number")return C=C.get(R)||null,g(k,C,""+ie,Ne);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case V:return C=C.get(ie.key===null?R:ie.key)||null,w(k,C,ie,Ne);case Q:return C=C.get(ie.key===null?R:ie.key)||null,P(k,C,ie,Ne);case De:var Pe=ie._init;return xe(C,k,R,Pe(ie._payload),Ne)}if(dt(ie)||T(ie))return C=C.get(R)||null,K(k,C,ie,Ne,null);ia(k,ie)}return null}function je(C,k,R,ie){for(var Ne=null,Pe=null,Me=k,Fe=k=0,Wt=null;Me!==null&&Fe<R.length;Fe++){Me.index>Fe?(Wt=Me,Me=null):Wt=Me.sibling;var Ze=Y(C,Me,R[Fe],ie);if(Ze===null){Me===null&&(Me=Wt);break}t&&Me&&Ze.alternate===null&&n(C,Me),k=u(Ze,k,Fe),Pe===null?Ne=Ze:Pe.sibling=Ze,Pe=Ze,Me=Wt}if(Fe===R.length)return o(C,Me),ht&&Rs(C,Fe),Ne;if(Me===null){for(;Fe<R.length;Fe++)Me=J(C,R[Fe],ie),Me!==null&&(k=u(Me,k,Fe),Pe===null?Ne=Me:Pe.sibling=Me,Pe=Me);return ht&&Rs(C,Fe),Ne}for(Me=a(C,Me);Fe<R.length;Fe++)Wt=xe(Me,C,Fe,R[Fe],ie),Wt!==null&&(t&&Wt.alternate!==null&&Me.delete(Wt.key===null?Fe:Wt.key),k=u(Wt,k,Fe),Pe===null?Ne=Wt:Pe.sibling=Wt,Pe=Wt);return t&&Me.forEach(function(ps){return n(C,ps)}),ht&&Rs(C,Fe),Ne}function ke(C,k,R,ie){var Ne=T(R);if(typeof Ne!="function")throw Error(i(150));if(R=Ne.call(R),R==null)throw Error(i(151));for(var Pe=Ne=null,Me=k,Fe=k=0,Wt=null,Ze=R.next();Me!==null&&!Ze.done;Fe++,Ze=R.next()){Me.index>Fe?(Wt=Me,Me=null):Wt=Me.sibling;var ps=Y(C,Me,Ze.value,ie);if(ps===null){Me===null&&(Me=Wt);break}t&&Me&&ps.alternate===null&&n(C,Me),k=u(ps,k,Fe),Pe===null?Ne=ps:Pe.sibling=ps,Pe=ps,Me=Wt}if(Ze.done)return o(C,Me),ht&&Rs(C,Fe),Ne;if(Me===null){for(;!Ze.done;Fe++,Ze=R.next())Ze=J(C,Ze.value,ie),Ze!==null&&(k=u(Ze,k,Fe),Pe===null?Ne=Ze:Pe.sibling=Ze,Pe=Ze);return ht&&Rs(C,Fe),Ne}for(Me=a(C,Me);!Ze.done;Fe++,Ze=R.next())Ze=xe(Me,C,Fe,Ze.value,ie),Ze!==null&&(t&&Ze.alternate!==null&&Me.delete(Ze.key===null?Fe:Ze.key),k=u(Ze,k,Fe),Pe===null?Ne=Ze:Pe.sibling=Ze,Pe=Ze);return t&&Me.forEach(function(a0){return n(C,a0)}),ht&&Rs(C,Fe),Ne}function kt(C,k,R,ie){if(typeof R=="object"&&R!==null&&R.type===te&&R.key===null&&(R=R.props.children),typeof R=="object"&&R!==null){switch(R.$$typeof){case V:e:{for(var Ne=R.key,Pe=k;Pe!==null;){if(Pe.key===Ne){if(Ne=R.type,Ne===te){if(Pe.tag===7){o(C,Pe.sibling),k=c(Pe,R.props.children),k.return=C,C=k;break e}}else if(Pe.elementType===Ne||typeof Ne=="object"&&Ne!==null&&Ne.$$typeof===De&&tp(Ne)===Pe.type){o(C,Pe.sibling),k=c(Pe,R.props),k.ref=ri(C,Pe,R),k.return=C,C=k;break e}o(C,Pe);break}else n(C,Pe);Pe=Pe.sibling}R.type===te?(k=Fs(R.props.children,C.mode,ie,R.key),k.return=C,C=k):(ie=Ia(R.type,R.key,R.props,null,C.mode,ie),ie.ref=ri(C,k,R),ie.return=C,C=ie)}return p(C);case Q:e:{for(Pe=R.key;k!==null;){if(k.key===Pe)if(k.tag===4&&k.stateNode.containerInfo===R.containerInfo&&k.stateNode.implementation===R.implementation){o(C,k.sibling),k=c(k,R.children||[]),k.return=C,C=k;break e}else{o(C,k);break}else n(C,k);k=k.sibling}k=Gc(R,C.mode,ie),k.return=C,C=k}return p(C);case De:return Pe=R._init,kt(C,k,Pe(R._payload),ie)}if(dt(R))return je(C,k,R,ie);if(T(R))return ke(C,k,R,ie);ia(C,R)}return typeof R=="string"&&R!==""||typeof R=="number"?(R=""+R,k!==null&&k.tag===6?(o(C,k.sibling),k=c(k,R),k.return=C,C=k):(o(C,k),k=Vc(R,C.mode,ie),k.return=C,C=k),p(C)):o(C,k)}return kt}var po=np(!0),rp=np(!1),aa=ts(null),la=null,fo=null,tc=null;function nc(){tc=fo=la=null}function rc(t){var n=aa.current;lt(aa),t._currentValue=n}function sc(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function ho(t,n){la=t,tc=fo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(yn=!0),t.firstContext=null)}function Hn(t){var n=t._currentValue;if(tc!==t)if(t={context:t,memoizedValue:n,next:null},fo===null){if(la===null)throw Error(i(308));fo=t,la.dependencies={lanes:0,firstContext:t}}else fo=fo.next=t;return n}var As=null;function oc(t){As===null?As=[t]:As.push(t)}function sp(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,oc(n)):(o.next=c.next,c.next=o),n.interleaved=o,Br(t,a)}function Br(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var ss=!1;function ic(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function op(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Hr(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function os(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(Je&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,Br(t,o)}return c=a.interleaved,c===null?(n.next=n,oc(a)):(n.next=c.next,c.next=n),a.interleaved=n,Br(t,o)}function ca(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Xr(t,o)}}function ip(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,u=null;if(o=o.firstBaseUpdate,o!==null){do{var p={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};u===null?c=u=p:u=u.next=p,o=o.next}while(o!==null);u===null?c=u=n:u=u.next=n}else c=u=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function ua(t,n,o,a){var c=t.updateQueue;ss=!1;var u=c.firstBaseUpdate,p=c.lastBaseUpdate,g=c.shared.pending;if(g!==null){c.shared.pending=null;var w=g,P=w.next;w.next=null,p===null?u=P:p.next=P,p=w;var K=t.alternate;K!==null&&(K=K.updateQueue,g=K.lastBaseUpdate,g!==p&&(g===null?K.firstBaseUpdate=P:g.next=P,K.lastBaseUpdate=w))}if(u!==null){var J=c.baseState;p=0,K=P=w=null,g=u;do{var Y=g.lane,xe=g.eventTime;if((a&Y)===Y){K!==null&&(K=K.next={eventTime:xe,lane:0,tag:g.tag,payload:g.payload,callback:g.callback,next:null});e:{var je=t,ke=g;switch(Y=n,xe=o,ke.tag){case 1:if(je=ke.payload,typeof je=="function"){J=je.call(xe,J,Y);break e}J=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=ke.payload,Y=typeof je=="function"?je.call(xe,J,Y):je,Y==null)break e;J=q({},J,Y);break e;case 2:ss=!0}}g.callback!==null&&g.lane!==0&&(t.flags|=64,Y=c.effects,Y===null?c.effects=[g]:Y.push(g))}else xe={eventTime:xe,lane:Y,tag:g.tag,payload:g.payload,callback:g.callback,next:null},K===null?(P=K=xe,w=J):K=K.next=xe,p|=Y;if(g=g.next,g===null){if(g=c.shared.pending,g===null)break;Y=g,g=Y.next,Y.next=null,c.lastBaseUpdate=Y,c.shared.pending=null}}while(!0);if(K===null&&(w=J),c.baseState=w,c.firstBaseUpdate=P,c.lastBaseUpdate=K,n=c.shared.interleaved,n!==null){c=n;do p|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);Ms|=p,t.lanes=p,t.memoizedState=J}}function ap(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var si={},Nr=ts(si),oi=ts(si),ii=ts(si);function Ts(t){if(t===si)throw Error(i(174));return t}function ac(t,n){switch(ot(ii,n),ot(oi,t),ot(Nr,si),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:qt(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=qt(n,t)}lt(Nr),ot(Nr,n)}function mo(){lt(Nr),lt(oi),lt(ii)}function lp(t){Ts(ii.current);var n=Ts(Nr.current),o=qt(n,t.type);n!==o&&(ot(oi,t),ot(Nr,o))}function lc(t){oi.current===t&&(lt(Nr),lt(oi))}var gt=ts(0);function da(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var cc=[];function uc(){for(var t=0;t<cc.length;t++)cc[t]._workInProgressVersionPrimary=null;cc.length=0}var pa=ue.ReactCurrentDispatcher,dc=ue.ReactCurrentBatchConfig,Ps=0,xt=null,Mt=null,Ht=null,fa=!1,ai=!1,li=0,$g=0;function rn(){throw Error(i(321))}function pc(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!tr(t[o],n[o]))return!1;return!0}function fc(t,n,o,a,c,u){if(Ps=u,xt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,pa.current=t===null||t.memoizedState===null?Tg:Pg,t=o(a,c),ai){u=0;do{if(ai=!1,li=0,25<=u)throw Error(i(301));u+=1,Ht=Mt=null,n.updateQueue=null,pa.current=Mg,t=o(a,c)}while(ai)}if(pa.current=ga,n=Mt!==null&&Mt.next!==null,Ps=0,Ht=Mt=xt=null,fa=!1,n)throw Error(i(300));return t}function hc(){var t=li!==0;return li=0,t}function _r(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ht===null?xt.memoizedState=Ht=t:Ht=Ht.next=t,Ht}function Un(){if(Mt===null){var t=xt.alternate;t=t!==null?t.memoizedState:null}else t=Mt.next;var n=Ht===null?xt.memoizedState:Ht.next;if(n!==null)Ht=n,Mt=t;else{if(t===null)throw Error(i(310));Mt=t,t={memoizedState:Mt.memoizedState,baseState:Mt.baseState,baseQueue:Mt.baseQueue,queue:Mt.queue,next:null},Ht===null?xt.memoizedState=Ht=t:Ht=Ht.next=t}return Ht}function ci(t,n){return typeof n=="function"?n(t):n}function mc(t){var n=Un(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=Mt,c=a.baseQueue,u=o.pending;if(u!==null){if(c!==null){var p=c.next;c.next=u.next,u.next=p}a.baseQueue=c=u,o.pending=null}if(c!==null){u=c.next,a=a.baseState;var g=p=null,w=null,P=u;do{var K=P.lane;if((Ps&K)===K)w!==null&&(w=w.next={lane:0,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null}),a=P.hasEagerState?P.eagerState:t(a,P.action);else{var J={lane:K,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null};w===null?(g=w=J,p=a):w=w.next=J,xt.lanes|=K,Ms|=K}P=P.next}while(P!==null&&P!==u);w===null?p=a:w.next=g,tr(a,n.memoizedState)||(yn=!0),n.memoizedState=a,n.baseState=p,n.baseQueue=w,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do u=c.lane,xt.lanes|=u,Ms|=u,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function gc(t){var n=Un(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,u=n.memoizedState;if(c!==null){o.pending=null;var p=c=c.next;do u=t(u,p.action),p=p.next;while(p!==c);tr(u,n.memoizedState)||(yn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),o.lastRenderedState=u}return[u,a]}function cp(){}function up(t,n){var o=xt,a=Un(),c=n(),u=!tr(a.memoizedState,c);if(u&&(a.memoizedState=c,yn=!0),a=a.queue,xc(fp.bind(null,o,a,t),[t]),a.getSnapshot!==n||u||Ht!==null&&Ht.memoizedState.tag&1){if(o.flags|=2048,ui(9,pp.bind(null,o,a,c,n),void 0,null),Ut===null)throw Error(i(349));(Ps&30)!==0||dp(o,n,c)}return c}function dp(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=xt.updateQueue,n===null?(n={lastEffect:null,stores:null},xt.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function pp(t,n,o,a){n.value=o,n.getSnapshot=a,hp(n)&&mp(t)}function fp(t,n,o){return o(function(){hp(n)&&mp(t)})}function hp(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!tr(t,o)}catch{return!0}}function mp(t){var n=Br(t,1);n!==null&&ir(n,t,1,-1)}function gp(t){var n=_r();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ci,lastRenderedState:t},n.queue=t,t=t.dispatch=Ag.bind(null,xt,t),[n.memoizedState,t]}function ui(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=xt.updateQueue,n===null?(n={lastEffect:null,stores:null},xt.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function xp(){return Un().memoizedState}function ha(t,n,o,a){var c=_r();xt.flags|=t,c.memoizedState=ui(1|n,o,void 0,a===void 0?null:a)}function ma(t,n,o,a){var c=Un();a=a===void 0?null:a;var u=void 0;if(Mt!==null){var p=Mt.memoizedState;if(u=p.destroy,a!==null&&pc(a,p.deps)){c.memoizedState=ui(n,o,u,a);return}}xt.flags|=t,c.memoizedState=ui(1|n,o,u,a)}function yp(t,n){return ha(8390656,8,t,n)}function xc(t,n){return ma(2048,8,t,n)}function bp(t,n){return ma(4,2,t,n)}function vp(t,n){return ma(4,4,t,n)}function wp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Sp(t,n,o){return o=o!=null?o.concat([t]):null,ma(4,4,wp.bind(null,n,t),o)}function yc(){}function jp(t,n){var o=Un();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&pc(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function kp(t,n){var o=Un();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&pc(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function Np(t,n,o){return(Ps&21)===0?(t.baseState&&(t.baseState=!1,yn=!0),t.memoizedState=o):(tr(o,n)||(o=Et(),xt.lanes|=o,Ms|=o,t.baseState=!0),n)}function Ig(t,n){var o=Qe;Qe=o!==0&&4>o?o:4,t(!0);var a=dc.transition;dc.transition={};try{t(!1),n()}finally{Qe=o,dc.transition=a}}function _p(){return Un().memoizedState}function Rg(t,n,o){var a=cs(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},Ep(t))Cp(n,o);else if(o=sp(t,n,o,a),o!==null){var c=dn();ir(o,t,a,c),$p(o,n,a)}}function Ag(t,n,o){var a=cs(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(Ep(t))Cp(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var p=n.lastRenderedState,g=u(p,o);if(c.hasEagerState=!0,c.eagerState=g,tr(g,p)){var w=n.interleaved;w===null?(c.next=c,oc(n)):(c.next=w.next,w.next=c),n.interleaved=c;return}}catch{}finally{}o=sp(t,n,c,a),o!==null&&(c=dn(),ir(o,t,a,c),$p(o,n,a))}}function Ep(t){var n=t.alternate;return t===xt||n!==null&&n===xt}function Cp(t,n){ai=fa=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function $p(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Xr(t,o)}}var ga={readContext:Hn,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useInsertionEffect:rn,useLayoutEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useMutableSource:rn,useSyncExternalStore:rn,useId:rn,unstable_isNewReconciler:!1},Tg={readContext:Hn,useCallback:function(t,n){return _r().memoizedState=[t,n===void 0?null:n],t},useContext:Hn,useEffect:yp,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,ha(4194308,4,wp.bind(null,n,t),o)},useLayoutEffect:function(t,n){return ha(4194308,4,t,n)},useInsertionEffect:function(t,n){return ha(4,2,t,n)},useMemo:function(t,n){var o=_r();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=_r();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=Rg.bind(null,xt,t),[a.memoizedState,t]},useRef:function(t){var n=_r();return t={current:t},n.memoizedState=t},useState:gp,useDebugValue:yc,useDeferredValue:function(t){return _r().memoizedState=t},useTransition:function(){var t=gp(!1),n=t[0];return t=Ig.bind(null,t[1]),_r().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=xt,c=_r();if(ht){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),Ut===null)throw Error(i(349));(Ps&30)!==0||dp(a,n,o)}c.memoizedState=o;var u={value:o,getSnapshot:n};return c.queue=u,yp(fp.bind(null,a,u,t),[t]),a.flags|=2048,ui(9,pp.bind(null,a,u,o,n),void 0,null),o},useId:function(){var t=_r(),n=Ut.identifierPrefix;if(ht){var o=Dr,a=Fr;o=(a&~(1<<32-He(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=li++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=$g++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},Pg={readContext:Hn,useCallback:jp,useContext:Hn,useEffect:xc,useImperativeHandle:Sp,useInsertionEffect:bp,useLayoutEffect:vp,useMemo:kp,useReducer:mc,useRef:xp,useState:function(){return mc(ci)},useDebugValue:yc,useDeferredValue:function(t){var n=Un();return Np(n,Mt.memoizedState,t)},useTransition:function(){var t=mc(ci)[0],n=Un().memoizedState;return[t,n]},useMutableSource:cp,useSyncExternalStore:up,useId:_p,unstable_isNewReconciler:!1},Mg={readContext:Hn,useCallback:jp,useContext:Hn,useEffect:xc,useImperativeHandle:Sp,useInsertionEffect:bp,useLayoutEffect:vp,useMemo:kp,useReducer:gc,useRef:xp,useState:function(){return gc(ci)},useDebugValue:yc,useDeferredValue:function(t){var n=Un();return Mt===null?n.memoizedState=t:Np(n,Mt.memoizedState,t)},useTransition:function(){var t=gc(ci)[0],n=Un().memoizedState;return[t,n]},useMutableSource:cp,useSyncExternalStore:up,useId:_p,unstable_isNewReconciler:!1};function rr(t,n){if(t&&t.defaultProps){n=q({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function bc(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:q({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var xa={isMounted:function(t){return(t=t._reactInternals)?en(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=dn(),c=cs(t),u=Hr(a,c);u.payload=n,o!=null&&(u.callback=o),n=os(t,u,c),n!==null&&(ir(n,t,c,a),ca(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=dn(),c=cs(t),u=Hr(a,c);u.tag=1,u.payload=n,o!=null&&(u.callback=o),n=os(t,u,c),n!==null&&(ir(n,t,c,a),ca(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=dn(),a=cs(t),c=Hr(o,a);c.tag=2,n!=null&&(c.callback=n),n=os(t,c,a),n!==null&&(ir(n,t,a,o),ca(n,t,a))}};function Ip(t,n,o,a,c,u,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,p):n.prototype&&n.prototype.isPureReactComponent?!Qo(o,a)||!Qo(c,u):!0}function Rp(t,n,o){var a=!1,c=ns,u=n.contextType;return typeof u=="object"&&u!==null?u=Hn(u):(c=xn(n)?$s:nn.current,a=n.contextTypes,u=(a=a!=null)?ao(t,c):ns),n=new n(o,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=xa,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function Ap(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&xa.enqueueReplaceState(n,n.state,null)}function vc(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},ic(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Hn(u):(u=xn(n)?$s:nn.current,c.context=ao(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(bc(t,n,u,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&xa.enqueueReplaceState(c,c.state,null),ua(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function go(t,n){try{var o="",a=n;do o+=Re(a),a=a.return;while(a);var c=o}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function wc(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function Sc(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var zg=typeof WeakMap=="function"?WeakMap:Map;function Tp(t,n,o){o=Hr(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){ka||(ka=!0,Lc=a),Sc(t,n)},o}function Pp(t,n,o){o=Hr(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){Sc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(o.callback=function(){Sc(t,n),typeof a!="function"&&(as===null?as=new Set([this]):as.add(this));var p=n.stack;this.componentDidCatch(n.value,{componentStack:p!==null?p:""})}),o}function Mp(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new zg;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=Qg.bind(null,t,n,o),n.then(t,t))}function zp(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function Lp(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=Hr(-1,1),n.tag=2,os(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var Lg=ue.ReactCurrentOwner,yn=!1;function un(t,n,o,a){n.child=t===null?rp(n,null,o,a):po(n,t.child,o,a)}function Op(t,n,o,a,c){o=o.render;var u=n.ref;return ho(n,c),a=fc(t,n,o,a,u,c),o=hc(),t!==null&&!yn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Ur(t,n,c)):(ht&&o&&Ql(n),n.flags|=1,un(t,n,a,c),n.child)}function Fp(t,n,o,a,c){if(t===null){var u=o.type;return typeof u=="function"&&!Wc(u)&&u.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=u,Dp(t,n,u,a,c)):(t=Ia(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var p=u.memoizedProps;if(o=o.compare,o=o!==null?o:Qo,o(p,a)&&t.ref===n.ref)return Ur(t,n,c)}return n.flags|=1,t=ds(u,a),t.ref=n.ref,t.return=n,n.child=t}function Dp(t,n,o,a,c){if(t!==null){var u=t.memoizedProps;if(Qo(u,a)&&t.ref===n.ref)if(yn=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(yn=!0);else return n.lanes=t.lanes,Ur(t,n,c)}return jc(t,n,o,a,c)}function Bp(t,n,o){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},ot(yo,An),An|=o;else{if((o&1073741824)===0)return t=u!==null?u.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,ot(yo,An),An|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:o,ot(yo,An),An|=a}else u!==null?(a=u.baseLanes|o,n.memoizedState=null):a=o,ot(yo,An),An|=a;return un(t,n,c,o),n.child}function Hp(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function jc(t,n,o,a,c){var u=xn(o)?$s:nn.current;return u=ao(n,u),ho(n,c),o=fc(t,n,o,a,u,c),a=hc(),t!==null&&!yn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Ur(t,n,c)):(ht&&a&&Ql(n),n.flags|=1,un(t,n,o,c),n.child)}function Up(t,n,o,a,c){if(xn(o)){var u=!0;ta(n)}else u=!1;if(ho(n,c),n.stateNode===null)ba(t,n),Rp(n,o,a),vc(n,o,a,c),a=!0;else if(t===null){var p=n.stateNode,g=n.memoizedProps;p.props=g;var w=p.context,P=o.contextType;typeof P=="object"&&P!==null?P=Hn(P):(P=xn(o)?$s:nn.current,P=ao(n,P));var K=o.getDerivedStateFromProps,J=typeof K=="function"||typeof p.getSnapshotBeforeUpdate=="function";J||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(g!==a||w!==P)&&Ap(n,p,a,P),ss=!1;var Y=n.memoizedState;p.state=Y,ua(n,a,p,c),w=n.memoizedState,g!==a||Y!==w||gn.current||ss?(typeof K=="function"&&(bc(n,o,K,a),w=n.memoizedState),(g=ss||Ip(n,o,g,a,Y,w,P))?(J||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(n.flags|=4194308)):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=w),p.props=a,p.state=w,p.context=P,a=g):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{p=n.stateNode,op(t,n),g=n.memoizedProps,P=n.type===n.elementType?g:rr(n.type,g),p.props=P,J=n.pendingProps,Y=p.context,w=o.contextType,typeof w=="object"&&w!==null?w=Hn(w):(w=xn(o)?$s:nn.current,w=ao(n,w));var xe=o.getDerivedStateFromProps;(K=typeof xe=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(g!==J||Y!==w)&&Ap(n,p,a,w),ss=!1,Y=n.memoizedState,p.state=Y,ua(n,a,p,c);var je=n.memoizedState;g!==J||Y!==je||gn.current||ss?(typeof xe=="function"&&(bc(n,o,xe,a),je=n.memoizedState),(P=ss||Ip(n,o,P,a,Y,je,w)||!1)?(K||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(a,je,w),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(a,je,w)),typeof p.componentDidUpdate=="function"&&(n.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof p.componentDidUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=je),p.props=a,p.state=je,p.context=w,a=P):(typeof p.componentDidUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),a=!1)}return kc(t,n,o,a,u,c)}function kc(t,n,o,a,c,u){Hp(t,n);var p=(n.flags&128)!==0;if(!a&&!p)return c&&Yd(n,o,!1),Ur(t,n,u);a=n.stateNode,Lg.current=n;var g=p&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&p?(n.child=po(n,t.child,null,u),n.child=po(n,null,g,u)):un(t,n,g,u),n.memoizedState=a.state,c&&Yd(n,o,!0),n.child}function Wp(t){var n=t.stateNode;n.pendingContext?Gd(t,n.pendingContext,n.pendingContext!==n.context):n.context&&Gd(t,n.context,!1),ac(t,n.containerInfo)}function Vp(t,n,o,a,c){return uo(),ec(c),n.flags|=256,un(t,n,o,a),n.child}var Nc={dehydrated:null,treeContext:null,retryLane:0};function _c(t){return{baseLanes:t,cachePool:null,transitions:null}}function Gp(t,n,o){var a=n.pendingProps,c=gt.current,u=!1,p=(n.flags&128)!==0,g;if((g=p)||(g=t!==null&&t.memoizedState===null?!1:(c&2)!==0),g?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),ot(gt,c&1),t===null)return Zl(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(p=a.children,t=a.fallback,u?(a=n.mode,u=n.child,p={mode:"hidden",children:p},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=p):u=Ra(p,a,0,null),t=Fs(t,a,o,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=_c(o),n.memoizedState=Nc,t):Ec(n,p));if(c=t.memoizedState,c!==null&&(g=c.dehydrated,g!==null))return Og(t,n,p,a,g,c,o);if(u){u=a.fallback,p=n.mode,c=t.child,g=c.sibling;var w={mode:"hidden",children:a.children};return(p&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=w,n.deletions=null):(a=ds(c,w),a.subtreeFlags=c.subtreeFlags&14680064),g!==null?u=ds(g,u):(u=Fs(u,p,o,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,p=t.child.memoizedState,p=p===null?_c(o):{baseLanes:p.baseLanes|o,cachePool:null,transitions:p.transitions},u.memoizedState=p,u.childLanes=t.childLanes&~o,n.memoizedState=Nc,a}return u=t.child,t=u.sibling,a=ds(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function Ec(t,n){return n=Ra({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function ya(t,n,o,a){return a!==null&&ec(a),po(n,t.child,null,o),t=Ec(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Og(t,n,o,a,c,u,p){if(o)return n.flags&256?(n.flags&=-257,a=wc(Error(i(422))),ya(t,n,p,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=Ra({mode:"visible",children:a.children},c,0,null),u=Fs(u,c,p,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&po(n,t.child,null,p),n.child.memoizedState=_c(p),n.memoizedState=Nc,u);if((n.mode&1)===0)return ya(t,n,p,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var g=a.dgst;return a=g,u=Error(i(419)),a=wc(u,a,void 0),ya(t,n,p,a)}if(g=(p&t.childLanes)!==0,yn||g){if(a=Ut,a!==null){switch(p&-p){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|p))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,Br(t,c),ir(a,t,c,-1))}return Uc(),a=wc(Error(i(421))),ya(t,n,p,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=Xg.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Rn=es(c.nextSibling),In=n,ht=!0,nr=null,t!==null&&(Dn[Bn++]=Fr,Dn[Bn++]=Dr,Dn[Bn++]=Is,Fr=t.id,Dr=t.overflow,Is=n),n=Ec(n,a.children),n.flags|=4096,n)}function qp(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),sc(t.return,n,o)}function Cc(t,n,o,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=o,u.tailMode=c)}function Yp(t,n,o){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(un(t,n,a.children,o),a=gt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&qp(t,o,n);else if(t.tag===19)qp(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(ot(gt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&da(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),Cc(n,!1,c,o,u);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&da(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}Cc(n,!0,o,null,u);break;case"together":Cc(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function ba(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function Ur(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),Ms|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=ds(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=ds(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function Fg(t,n,o){switch(n.tag){case 3:Wp(n),uo();break;case 5:lp(n);break;case 1:xn(n.type)&&ta(n);break;case 4:ac(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;ot(aa,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(ot(gt,gt.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?Gp(t,n,o):(ot(gt,gt.current&1),t=Ur(t,n,o),t!==null?t.sibling:null);ot(gt,gt.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return Yp(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),ot(gt,gt.current),a)break;return null;case 22:case 23:return n.lanes=0,Bp(t,n,o)}return Ur(t,n,o)}var Kp,$c,Qp,Xp;Kp=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},$c=function(){},Qp=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,Ts(Nr.current);var u=null;switch(o){case"input":c=Xe(t,c),a=Xe(t,a),u=[];break;case"select":c=q({},c,{value:void 0}),a=q({},a,{value:void 0}),u=[];break;case"textarea":c=Zt(t,c),a=Zt(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=Ji)}hn(o,a);var p;o=null;for(P in c)if(!a.hasOwnProperty(P)&&c.hasOwnProperty(P)&&c[P]!=null)if(P==="style"){var g=c[P];for(p in g)g.hasOwnProperty(p)&&(o||(o={}),o[p]="")}else P!=="dangerouslySetInnerHTML"&&P!=="children"&&P!=="suppressContentEditableWarning"&&P!=="suppressHydrationWarning"&&P!=="autoFocus"&&(d.hasOwnProperty(P)?u||(u=[]):(u=u||[]).push(P,null));for(P in a){var w=a[P];if(g=c!=null?c[P]:void 0,a.hasOwnProperty(P)&&w!==g&&(w!=null||g!=null))if(P==="style")if(g){for(p in g)!g.hasOwnProperty(p)||w&&w.hasOwnProperty(p)||(o||(o={}),o[p]="");for(p in w)w.hasOwnProperty(p)&&g[p]!==w[p]&&(o||(o={}),o[p]=w[p])}else o||(u||(u=[]),u.push(P,o)),o=w;else P==="dangerouslySetInnerHTML"?(w=w?w.__html:void 0,g=g?g.__html:void 0,w!=null&&g!==w&&(u=u||[]).push(P,w)):P==="children"?typeof w!="string"&&typeof w!="number"||(u=u||[]).push(P,""+w):P!=="suppressContentEditableWarning"&&P!=="suppressHydrationWarning"&&(d.hasOwnProperty(P)?(w!=null&&P==="onScroll"&&at("scroll",t),u||g===w||(u=[])):(u=u||[]).push(P,w))}o&&(u=u||[]).push("style",o);var P=u;(n.updateQueue=P)&&(n.flags|=4)}},Xp=function(t,n,o,a){o!==a&&(n.flags|=4)};function di(t,n){if(!ht)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function sn(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function Dg(t,n,o){var a=n.pendingProps;switch(Xl(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(n),null;case 1:return xn(n.type)&&ea(),sn(n),null;case 3:return a=n.stateNode,mo(),lt(gn),lt(nn),uc(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(oa(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,nr!==null&&(Dc(nr),nr=null))),$c(t,n),sn(n),null;case 5:lc(n);var c=Ts(ii.current);if(o=n.type,t!==null&&n.stateNode!=null)Qp(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return sn(n),null}if(t=Ts(Nr.current),oa(n)){a=n.stateNode,o=n.type;var u=n.memoizedProps;switch(a[kr]=n,a[ti]=u,t=(n.mode&1)!==0,o){case"dialog":at("cancel",a),at("close",a);break;case"iframe":case"object":case"embed":at("load",a);break;case"video":case"audio":for(c=0;c<Jo.length;c++)at(Jo[c],a);break;case"source":at("error",a);break;case"img":case"image":case"link":at("error",a),at("load",a);break;case"details":at("toggle",a);break;case"input":mt(a,u),at("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},at("invalid",a);break;case"textarea":jn(a,u),at("invalid",a)}hn(o,u),c=null;for(var p in u)if(u.hasOwnProperty(p)){var g=u[p];p==="children"?typeof g=="string"?a.textContent!==g&&(u.suppressHydrationWarning!==!0&&Xi(a.textContent,g,t),c=["children",g]):typeof g=="number"&&a.textContent!==""+g&&(u.suppressHydrationWarning!==!0&&Xi(a.textContent,g,t),c=["children",""+g]):d.hasOwnProperty(p)&&g!=null&&p==="onScroll"&&at("scroll",a)}switch(o){case"input":Ye(a),an(a,u,!0);break;case"textarea":Ye(a),Ft(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=Ji)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{p=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Gt(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=p.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=p.createElement(o,{is:a.is}):(t=p.createElement(o),o==="select"&&(p=t,a.multiple?p.multiple=!0:a.size&&(p.size=a.size))):t=p.createElementNS(t,o),t[kr]=n,t[ti]=a,Kp(t,n,!1,!1),n.stateNode=t;e:{switch(p=Rr(o,a),o){case"dialog":at("cancel",t),at("close",t),c=a;break;case"iframe":case"object":case"embed":at("load",t),c=a;break;case"video":case"audio":for(c=0;c<Jo.length;c++)at(Jo[c],t);c=a;break;case"source":at("error",t),c=a;break;case"img":case"image":case"link":at("error",t),at("load",t),c=a;break;case"details":at("toggle",t),c=a;break;case"input":mt(t,a),c=Xe(t,a),at("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=q({},a,{value:void 0}),at("invalid",t);break;case"textarea":jn(t,a),c=Zt(t,a),at("invalid",t);break;default:c=a}hn(o,c),g=c;for(u in g)if(g.hasOwnProperty(u)){var w=g[u];u==="style"?Kn(t,w):u==="dangerouslySetInnerHTML"?(w=w?w.__html:void 0,w!=null&&wt(t,w)):u==="children"?typeof w=="string"?(o!=="textarea"||w!=="")&&St(t,w):typeof w=="number"&&St(t,""+w):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?w!=null&&u==="onScroll"&&at("scroll",t):w!=null&&I(t,u,w,p))}switch(o){case"input":Ye(t),an(t,a,!1);break;case"textarea":Ye(t),Ft(t);break;case"option":a.value!=null&&t.setAttribute("value",""+ee(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?Ot(t,!!a.multiple,u,!1):a.defaultValue!=null&&Ot(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=Ji)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return sn(n),null;case 6:if(t&&n.stateNode!=null)Xp(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=Ts(ii.current),Ts(Nr.current),oa(n)){if(a=n.stateNode,o=n.memoizedProps,a[kr]=n,(u=a.nodeValue!==o)&&(t=In,t!==null))switch(t.tag){case 3:Xi(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Xi(a.nodeValue,o,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[kr]=n,n.stateNode=a}return sn(n),null;case 13:if(lt(gt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ht&&Rn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)ep(),uo(),n.flags|=98560,u=!1;else if(u=oa(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[kr]=n}else uo(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),u=!1}else nr!==null&&(Dc(nr),nr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(gt.current&1)!==0?zt===0&&(zt=3):Uc())),n.updateQueue!==null&&(n.flags|=4),sn(n),null);case 4:return mo(),$c(t,n),t===null&&Zo(n.stateNode.containerInfo),sn(n),null;case 10:return rc(n.type._context),sn(n),null;case 17:return xn(n.type)&&ea(),sn(n),null;case 19:if(lt(gt),u=n.memoizedState,u===null)return sn(n),null;if(a=(n.flags&128)!==0,p=u.rendering,p===null)if(a)di(u,!1);else{if(zt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(p=da(t),p!==null){for(n.flags|=128,di(u,!1),a=p.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)u=o,t=a,u.flags&=14680066,p=u.alternate,p===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=p.childLanes,u.lanes=p.lanes,u.child=p.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=p.memoizedProps,u.memoizedState=p.memoizedState,u.updateQueue=p.updateQueue,u.type=p.type,t=p.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return ot(gt,gt.current&1|2),n.child}t=t.sibling}u.tail!==null&&pe()>bo&&(n.flags|=128,a=!0,di(u,!1),n.lanes=4194304)}else{if(!a)if(t=da(p),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),di(u,!0),u.tail===null&&u.tailMode==="hidden"&&!p.alternate&&!ht)return sn(n),null}else 2*pe()-u.renderingStartTime>bo&&o!==1073741824&&(n.flags|=128,a=!0,di(u,!1),n.lanes=4194304);u.isBackwards?(p.sibling=n.child,n.child=p):(o=u.last,o!==null?o.sibling=p:n.child=p,u.last=p)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=pe(),n.sibling=null,o=gt.current,ot(gt,a?o&1|2:o&1),n):(sn(n),null);case 22:case 23:return Hc(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(An&1073741824)!==0&&(sn(n),n.subtreeFlags&6&&(n.flags|=8192)):sn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function Bg(t,n){switch(Xl(n),n.tag){case 1:return xn(n.type)&&ea(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return mo(),lt(gn),lt(nn),uc(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return lc(n),null;case 13:if(lt(gt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));uo()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return lt(gt),null;case 4:return mo(),null;case 10:return rc(n.type._context),null;case 22:case 23:return Hc(),null;case 24:return null;default:return null}}var va=!1,on=!1,Hg=typeof WeakSet=="function"?WeakSet:Set,ve=null;function xo(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){vt(t,n,a)}else o.current=null}function Ic(t,n,o){try{o()}catch(a){vt(t,n,a)}}var Jp=!1;function Ug(t,n){if(Hl=ce,t=Id(),Pl(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{o.nodeType,u.nodeType}catch{o=null;break e}var p=0,g=-1,w=-1,P=0,K=0,J=t,Y=null;t:for(;;){for(var xe;J!==o||c!==0&&J.nodeType!==3||(g=p+c),J!==u||a!==0&&J.nodeType!==3||(w=p+a),J.nodeType===3&&(p+=J.nodeValue.length),(xe=J.firstChild)!==null;)Y=J,J=xe;for(;;){if(J===t)break t;if(Y===o&&++P===c&&(g=p),Y===u&&++K===a&&(w=p),(xe=J.nextSibling)!==null)break;J=Y,Y=J.parentNode}J=xe}o=g===-1||w===-1?null:{start:g,end:w}}else o=null}o=o||{start:0,end:0}}else o=null;for(Ul={focusedElem:t,selectionRange:o},ce=!1,ve=n;ve!==null;)if(n=ve,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,ve=t;else for(;ve!==null;){n=ve;try{var je=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var ke=je.memoizedProps,kt=je.memoizedState,C=n.stateNode,k=C.getSnapshotBeforeUpdate(n.elementType===n.type?ke:rr(n.type,ke),kt);C.__reactInternalSnapshotBeforeUpdate=k}break;case 3:var R=n.stateNode.containerInfo;R.nodeType===1?R.textContent="":R.nodeType===9&&R.documentElement&&R.removeChild(R.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(ie){vt(n,n.return,ie)}if(t=n.sibling,t!==null){t.return=n.return,ve=t;break}ve=n.return}return je=Jp,Jp=!1,je}function pi(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&Ic(n,o,u)}c=c.next}while(c!==a)}}function wa(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function Rc(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function Zp(t){var n=t.alternate;n!==null&&(t.alternate=null,Zp(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[kr],delete n[ti],delete n[ql],delete n[Ng],delete n[_g])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ef(t){return t.tag===5||t.tag===3||t.tag===4}function tf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ef(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ac(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=Ji));else if(a!==4&&(t=t.child,t!==null))for(Ac(t,n,o),t=t.sibling;t!==null;)Ac(t,n,o),t=t.sibling}function Tc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Tc(t,n,o),t=t.sibling;t!==null;)Tc(t,n,o),t=t.sibling}var Qt=null,sr=!1;function is(t,n,o){for(o=o.child;o!==null;)nf(t,n,o),o=o.sibling}function nf(t,n,o){if(Tt&&typeof Tt.onCommitFiberUnmount=="function")try{Tt.onCommitFiberUnmount(yr,o)}catch{}switch(o.tag){case 5:on||xo(o,n);case 6:var a=Qt,c=sr;Qt=null,is(t,n,o),Qt=a,sr=c,Qt!==null&&(sr?(t=Qt,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Qt.removeChild(o.stateNode));break;case 18:Qt!==null&&(sr?(t=Qt,o=o.stateNode,t.nodeType===8?Gl(t.parentNode,o):t.nodeType===1&&Gl(t,o),S(t)):Gl(Qt,o.stateNode));break;case 4:a=Qt,c=sr,Qt=o.stateNode.containerInfo,sr=!0,is(t,n,o),Qt=a,sr=c;break;case 0:case 11:case 14:case 15:if(!on&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,p=u.destroy;u=u.tag,p!==void 0&&((u&2)!==0||(u&4)!==0)&&Ic(o,n,p),c=c.next}while(c!==a)}is(t,n,o);break;case 1:if(!on&&(xo(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(g){vt(o,n,g)}is(t,n,o);break;case 21:is(t,n,o);break;case 22:o.mode&1?(on=(a=on)||o.memoizedState!==null,is(t,n,o),on=a):is(t,n,o);break;default:is(t,n,o)}}function rf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new Hg),n.forEach(function(a){var c=Jg.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function or(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var u=t,p=n,g=p;e:for(;g!==null;){switch(g.tag){case 5:Qt=g.stateNode,sr=!1;break e;case 3:Qt=g.stateNode.containerInfo,sr=!0;break e;case 4:Qt=g.stateNode.containerInfo,sr=!0;break e}g=g.return}if(Qt===null)throw Error(i(160));nf(u,p,c),Qt=null,sr=!1;var w=c.alternate;w!==null&&(w.return=null),c.return=null}catch(P){vt(c,n,P)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)sf(n,t),n=n.sibling}function sf(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(or(n,t),Er(t),a&4){try{pi(3,t,t.return),wa(3,t)}catch(ke){vt(t,t.return,ke)}try{pi(5,t,t.return)}catch(ke){vt(t,t.return,ke)}}break;case 1:or(n,t),Er(t),a&512&&o!==null&&xo(o,o.return);break;case 5:if(or(n,t),Er(t),a&512&&o!==null&&xo(o,o.return),t.flags&32){var c=t.stateNode;try{St(c,"")}catch(ke){vt(t,t.return,ke)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,p=o!==null?o.memoizedProps:u,g=t.type,w=t.updateQueue;if(t.updateQueue=null,w!==null)try{g==="input"&&u.type==="radio"&&u.name!=null&&tt(c,u),Rr(g,p);var P=Rr(g,u);for(p=0;p<w.length;p+=2){var K=w[p],J=w[p+1];K==="style"?Kn(c,J):K==="dangerouslySetInnerHTML"?wt(c,J):K==="children"?St(c,J):I(c,K,J,P)}switch(g){case"input":Sn(c,u);break;case"textarea":Ve(c,u);break;case"select":var Y=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var xe=u.value;xe!=null?Ot(c,!!u.multiple,xe,!1):Y!==!!u.multiple&&(u.defaultValue!=null?Ot(c,!!u.multiple,u.defaultValue,!0):Ot(c,!!u.multiple,u.multiple?[]:"",!1))}c[ti]=u}catch(ke){vt(t,t.return,ke)}}break;case 6:if(or(n,t),Er(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(ke){vt(t,t.return,ke)}}break;case 3:if(or(n,t),Er(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{S(n.containerInfo)}catch(ke){vt(t,t.return,ke)}break;case 4:or(n,t),Er(t);break;case 13:or(n,t),Er(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(zc=pe())),a&4&&rf(t);break;case 22:if(K=o!==null&&o.memoizedState!==null,t.mode&1?(on=(P=on)||K,or(n,t),on=P):or(n,t),Er(t),a&8192){if(P=t.memoizedState!==null,(t.stateNode.isHidden=P)&&!K&&(t.mode&1)!==0)for(ve=t,K=t.child;K!==null;){for(J=ve=K;ve!==null;){switch(Y=ve,xe=Y.child,Y.tag){case 0:case 11:case 14:case 15:pi(4,Y,Y.return);break;case 1:xo(Y,Y.return);var je=Y.stateNode;if(typeof je.componentWillUnmount=="function"){a=Y,o=Y.return;try{n=a,je.props=n.memoizedProps,je.state=n.memoizedState,je.componentWillUnmount()}catch(ke){vt(a,o,ke)}}break;case 5:xo(Y,Y.return);break;case 22:if(Y.memoizedState!==null){lf(J);continue}}xe!==null?(xe.return=Y,ve=xe):lf(J)}K=K.sibling}e:for(K=null,J=t;;){if(J.tag===5){if(K===null){K=J;try{c=J.stateNode,P?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(g=J.stateNode,w=J.memoizedProps.style,p=w!=null&&w.hasOwnProperty("display")?w.display:null,g.style.display=Ir("display",p))}catch(ke){vt(t,t.return,ke)}}}else if(J.tag===6){if(K===null)try{J.stateNode.nodeValue=P?"":J.memoizedProps}catch(ke){vt(t,t.return,ke)}}else if((J.tag!==22&&J.tag!==23||J.memoizedState===null||J===t)&&J.child!==null){J.child.return=J,J=J.child;continue}if(J===t)break e;for(;J.sibling===null;){if(J.return===null||J.return===t)break e;K===J&&(K=null),J=J.return}K===J&&(K=null),J.sibling.return=J.return,J=J.sibling}}break;case 19:or(n,t),Er(t),a&4&&rf(t);break;case 21:break;default:or(n,t),Er(t)}}function Er(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(ef(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(St(c,""),a.flags&=-33);var u=tf(t);Tc(t,u,c);break;case 3:case 4:var p=a.stateNode.containerInfo,g=tf(t);Ac(t,g,p);break;default:throw Error(i(161))}}catch(w){vt(t,t.return,w)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Wg(t,n,o){ve=t,of(t)}function of(t,n,o){for(var a=(t.mode&1)!==0;ve!==null;){var c=ve,u=c.child;if(c.tag===22&&a){var p=c.memoizedState!==null||va;if(!p){var g=c.alternate,w=g!==null&&g.memoizedState!==null||on;g=va;var P=on;if(va=p,(on=w)&&!P)for(ve=c;ve!==null;)p=ve,w=p.child,p.tag===22&&p.memoizedState!==null?cf(c):w!==null?(w.return=p,ve=w):cf(c);for(;u!==null;)ve=u,of(u),u=u.sibling;ve=c,va=g,on=P}af(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,ve=u):af(t)}}function af(t){for(;ve!==null;){var n=ve;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:on||wa(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!on)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:rr(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&ap(n,u,a);break;case 3:var p=n.updateQueue;if(p!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}ap(n,p,o)}break;case 5:var g=n.stateNode;if(o===null&&n.flags&4){o=g;var w=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":w.autoFocus&&o.focus();break;case"img":w.src&&(o.src=w.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var P=n.alternate;if(P!==null){var K=P.memoizedState;if(K!==null){var J=K.dehydrated;J!==null&&S(J)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}on||n.flags&512&&Rc(n)}catch(Y){vt(n,n.return,Y)}}if(n===t){ve=null;break}if(o=n.sibling,o!==null){o.return=n.return,ve=o;break}ve=n.return}}function lf(t){for(;ve!==null;){var n=ve;if(n===t){ve=null;break}var o=n.sibling;if(o!==null){o.return=n.return,ve=o;break}ve=n.return}}function cf(t){for(;ve!==null;){var n=ve;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{wa(4,n)}catch(w){vt(n,o,w)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(w){vt(n,c,w)}}var u=n.return;try{Rc(n)}catch(w){vt(n,u,w)}break;case 5:var p=n.return;try{Rc(n)}catch(w){vt(n,p,w)}}}catch(w){vt(n,n.return,w)}if(n===t){ve=null;break}var g=n.sibling;if(g!==null){g.return=n.return,ve=g;break}ve=n.return}}var Vg=Math.ceil,Sa=ue.ReactCurrentDispatcher,Pc=ue.ReactCurrentOwner,Wn=ue.ReactCurrentBatchConfig,Je=0,Ut=null,$t=null,Xt=0,An=0,yo=ts(0),zt=0,fi=null,Ms=0,ja=0,Mc=0,hi=null,bn=null,zc=0,bo=1/0,Wr=null,ka=!1,Lc=null,as=null,Na=!1,ls=null,_a=0,mi=0,Oc=null,Ea=-1,Ca=0;function dn(){return(Je&6)!==0?pe():Ea!==-1?Ea:Ea=pe()}function cs(t){return(t.mode&1)===0?1:(Je&2)!==0&&Xt!==0?Xt&-Xt:Cg.transition!==null?(Ca===0&&(Ca=Et()),Ca):(t=Qe,t!==0||(t=window.event,t=t===void 0?16:_s(t.type)),t)}function ir(t,n,o,a){if(50<mi)throw mi=0,Oc=null,Error(i(185));pt(t,o,a),((Je&2)===0||t!==Ut)&&(t===Ut&&((Je&2)===0&&(ja|=o),zt===4&&us(t,Xt)),vn(t,a),o===1&&Je===0&&(n.mode&1)===0&&(bo=pe()+500,na&&rs()))}function vn(t,n){var o=t.callbackNode;it(t,n);var a=Pt(t,t===Ut?Xt:0);if(a===0)o!==null&&rt(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&rt(o),n===1)t.tag===0?Eg(df.bind(null,t)):Kd(df.bind(null,t)),jg(function(){(Je&6)===0&&rs()}),o=null;else{switch(Pr(a)){case 1:o=gr;break;case 4:o=xr;break;case 16:o=kn;break;case 536870912:o=Qr;break;default:o=kn}o=bf(o,uf.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function uf(t,n){if(Ea=-1,Ca=0,(Je&6)!==0)throw Error(i(327));var o=t.callbackNode;if(vo()&&t.callbackNode!==o)return null;var a=Pt(t,t===Ut?Xt:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=$a(t,a);else{n=a;var c=Je;Je|=2;var u=ff();(Ut!==t||Xt!==n)&&(Wr=null,bo=pe()+500,Ls(t,n));do try{Yg();break}catch(g){pf(t,g)}while(!0);nc(),Sa.current=u,Je=c,$t!==null?n=0:(Ut=null,Xt=0,n=zt)}if(n!==0){if(n===2&&(c=qe(t),c!==0&&(a=c,n=Fc(t,c))),n===1)throw o=fi,Ls(t,0),us(t,a),vn(t,pe()),o;if(n===6)us(t,a);else{if(c=t.current.alternate,(a&30)===0&&!Gg(c)&&(n=$a(t,a),n===2&&(u=qe(t),u!==0&&(a=u,n=Fc(t,u))),n===1))throw o=fi,Ls(t,0),us(t,a),vn(t,pe()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:Os(t,bn,Wr);break;case 3:if(us(t,a),(a&130023424)===a&&(n=zc+500-pe(),10<n)){if(Pt(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){dn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=Vl(Os.bind(null,t,bn,Wr),n);break}Os(t,bn,Wr);break;case 4:if(us(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var p=31-He(a);u=1<<p,p=n[p],p>c&&(c=p),a&=~u}if(a=c,a=pe()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*Vg(a/1960))-a,10<a){t.timeoutHandle=Vl(Os.bind(null,t,bn,Wr),a);break}Os(t,bn,Wr);break;case 5:Os(t,bn,Wr);break;default:throw Error(i(329))}}}return vn(t,pe()),t.callbackNode===o?uf.bind(null,t):null}function Fc(t,n){var o=hi;return t.current.memoizedState.isDehydrated&&(Ls(t,n).flags|=256),t=$a(t,n),t!==2&&(n=bn,bn=o,n!==null&&Dc(n)),t}function Dc(t){bn===null?bn=t:bn.push.apply(bn,t)}function Gg(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],u=c.getSnapshot;c=c.value;try{if(!tr(u(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function us(t,n){for(n&=~Mc,n&=~ja,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-He(n),a=1<<o;t[o]=-1,n&=~a}}function df(t){if((Je&6)!==0)throw Error(i(327));vo();var n=Pt(t,0);if((n&1)===0)return vn(t,pe()),null;var o=$a(t,n);if(t.tag!==0&&o===2){var a=qe(t);a!==0&&(n=a,o=Fc(t,a))}if(o===1)throw o=fi,Ls(t,0),us(t,n),vn(t,pe()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,Os(t,bn,Wr),vn(t,pe()),null}function Bc(t,n){var o=Je;Je|=1;try{return t(n)}finally{Je=o,Je===0&&(bo=pe()+500,na&&rs())}}function zs(t){ls!==null&&ls.tag===0&&(Je&6)===0&&vo();var n=Je;Je|=1;var o=Wn.transition,a=Qe;try{if(Wn.transition=null,Qe=1,t)return t()}finally{Qe=a,Wn.transition=o,Je=n,(Je&6)===0&&rs()}}function Hc(){An=yo.current,lt(yo)}function Ls(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Sg(o)),$t!==null)for(o=$t.return;o!==null;){var a=o;switch(Xl(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&ea();break;case 3:mo(),lt(gn),lt(nn),uc();break;case 5:lc(a);break;case 4:mo();break;case 13:lt(gt);break;case 19:lt(gt);break;case 10:rc(a.type._context);break;case 22:case 23:Hc()}o=o.return}if(Ut=t,$t=t=ds(t.current,null),Xt=An=n,zt=0,fi=null,Mc=ja=Ms=0,bn=hi=null,As!==null){for(n=0;n<As.length;n++)if(o=As[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,u=o.pending;if(u!==null){var p=u.next;u.next=c,a.next=p}o.pending=a}As=null}return t}function pf(t,n){do{var o=$t;try{if(nc(),pa.current=ga,fa){for(var a=xt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}fa=!1}if(Ps=0,Ht=Mt=xt=null,ai=!1,li=0,Pc.current=null,o===null||o.return===null){zt=1,fi=n,$t=null;break}e:{var u=t,p=o.return,g=o,w=n;if(n=Xt,g.flags|=32768,w!==null&&typeof w=="object"&&typeof w.then=="function"){var P=w,K=g,J=K.tag;if((K.mode&1)===0&&(J===0||J===11||J===15)){var Y=K.alternate;Y?(K.updateQueue=Y.updateQueue,K.memoizedState=Y.memoizedState,K.lanes=Y.lanes):(K.updateQueue=null,K.memoizedState=null)}var xe=zp(p);if(xe!==null){xe.flags&=-257,Lp(xe,p,g,u,n),xe.mode&1&&Mp(u,P,n),n=xe,w=P;var je=n.updateQueue;if(je===null){var ke=new Set;ke.add(w),n.updateQueue=ke}else je.add(w);break e}else{if((n&1)===0){Mp(u,P,n),Uc();break e}w=Error(i(426))}}else if(ht&&g.mode&1){var kt=zp(p);if(kt!==null){(kt.flags&65536)===0&&(kt.flags|=256),Lp(kt,p,g,u,n),ec(go(w,g));break e}}u=w=go(w,g),zt!==4&&(zt=2),hi===null?hi=[u]:hi.push(u),u=p;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var C=Tp(u,w,n);ip(u,C);break e;case 1:g=w;var k=u.type,R=u.stateNode;if((u.flags&128)===0&&(typeof k.getDerivedStateFromError=="function"||R!==null&&typeof R.componentDidCatch=="function"&&(as===null||!as.has(R)))){u.flags|=65536,n&=-n,u.lanes|=n;var ie=Pp(u,g,n);ip(u,ie);break e}}u=u.return}while(u!==null)}mf(o)}catch(Ne){n=Ne,$t===o&&o!==null&&($t=o=o.return);continue}break}while(!0)}function ff(){var t=Sa.current;return Sa.current=ga,t===null?ga:t}function Uc(){(zt===0||zt===3||zt===2)&&(zt=4),Ut===null||(Ms&268435455)===0&&(ja&268435455)===0||us(Ut,Xt)}function $a(t,n){var o=Je;Je|=2;var a=ff();(Ut!==t||Xt!==n)&&(Wr=null,Ls(t,n));do try{qg();break}catch(c){pf(t,c)}while(!0);if(nc(),Je=o,Sa.current=a,$t!==null)throw Error(i(261));return Ut=null,Xt=0,zt}function qg(){for(;$t!==null;)hf($t)}function Yg(){for(;$t!==null&&!Kt();)hf($t)}function hf(t){var n=yf(t.alternate,t,An);t.memoizedProps=t.pendingProps,n===null?mf(t):$t=n,Pc.current=null}function mf(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=Dg(o,n,An),o!==null){$t=o;return}}else{if(o=Bg(o,n),o!==null){o.flags&=32767,$t=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{zt=6,$t=null;return}}if(n=n.sibling,n!==null){$t=n;return}$t=n=t}while(n!==null);zt===0&&(zt=5)}function Os(t,n,o){var a=Qe,c=Wn.transition;try{Wn.transition=null,Qe=1,Kg(t,n,o,a)}finally{Wn.transition=c,Qe=a}return null}function Kg(t,n,o,a){do vo();while(ls!==null);if((Je&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=o.lanes|o.childLanes;if(Fn(t,u),t===Ut&&($t=Ut=null,Xt=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Na||(Na=!0,bf(kn,function(){return vo(),null})),u=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||u){u=Wn.transition,Wn.transition=null;var p=Qe;Qe=1;var g=Je;Je|=4,Pc.current=null,Ug(t,o),sf(o,t),mg(Ul),ce=!!Hl,Ul=Hl=null,t.current=o,Wg(o),Bo(),Je=g,Qe=p,Wn.transition=u}else t.current=o;if(Na&&(Na=!1,ls=t,_a=c),u=t.pendingLanes,u===0&&(as=null),br(o.stateNode),vn(t,pe()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(ka)throw ka=!1,t=Lc,Lc=null,t;return(_a&1)!==0&&t.tag!==0&&vo(),u=t.pendingLanes,(u&1)!==0?t===Oc?mi++:(mi=0,Oc=t):mi=0,rs(),null}function vo(){if(ls!==null){var t=Pr(_a),n=Wn.transition,o=Qe;try{if(Wn.transition=null,Qe=16>t?16:t,ls===null)var a=!1;else{if(t=ls,ls=null,_a=0,(Je&6)!==0)throw Error(i(331));var c=Je;for(Je|=4,ve=t.current;ve!==null;){var u=ve,p=u.child;if((ve.flags&16)!==0){var g=u.deletions;if(g!==null){for(var w=0;w<g.length;w++){var P=g[w];for(ve=P;ve!==null;){var K=ve;switch(K.tag){case 0:case 11:case 15:pi(8,K,u)}var J=K.child;if(J!==null)J.return=K,ve=J;else for(;ve!==null;){K=ve;var Y=K.sibling,xe=K.return;if(Zp(K),K===P){ve=null;break}if(Y!==null){Y.return=xe,ve=Y;break}ve=xe}}}var je=u.alternate;if(je!==null){var ke=je.child;if(ke!==null){je.child=null;do{var kt=ke.sibling;ke.sibling=null,ke=kt}while(ke!==null)}}ve=u}}if((u.subtreeFlags&2064)!==0&&p!==null)p.return=u,ve=p;else e:for(;ve!==null;){if(u=ve,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:pi(9,u,u.return)}var C=u.sibling;if(C!==null){C.return=u.return,ve=C;break e}ve=u.return}}var k=t.current;for(ve=k;ve!==null;){p=ve;var R=p.child;if((p.subtreeFlags&2064)!==0&&R!==null)R.return=p,ve=R;else e:for(p=k;ve!==null;){if(g=ve,(g.flags&2048)!==0)try{switch(g.tag){case 0:case 11:case 15:wa(9,g)}}catch(Ne){vt(g,g.return,Ne)}if(g===p){ve=null;break e}var ie=g.sibling;if(ie!==null){ie.return=g.return,ve=ie;break e}ve=g.return}}if(Je=c,rs(),Tt&&typeof Tt.onPostCommitFiberRoot=="function")try{Tt.onPostCommitFiberRoot(yr,t)}catch{}a=!0}return a}finally{Qe=o,Wn.transition=n}}return!1}function gf(t,n,o){n=go(o,n),n=Tp(t,n,1),t=os(t,n,1),n=dn(),t!==null&&(pt(t,1,n),vn(t,n))}function vt(t,n,o){if(t.tag===3)gf(t,t,o);else for(;n!==null;){if(n.tag===3){gf(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(as===null||!as.has(a))){t=go(o,t),t=Pp(n,t,1),n=os(n,t,1),t=dn(),n!==null&&(pt(n,1,t),vn(n,t));break}}n=n.return}}function Qg(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=dn(),t.pingedLanes|=t.suspendedLanes&o,Ut===t&&(Xt&o)===o&&(zt===4||zt===3&&(Xt&130023424)===Xt&&500>pe()-zc?Ls(t,0):Mc|=o),vn(t,n)}function xf(t,n){n===0&&((t.mode&1)===0?n=1:(n=Ue,Ue<<=1,(Ue&130023424)===0&&(Ue=4194304)));var o=dn();t=Br(t,n),t!==null&&(pt(t,n,o),vn(t,o))}function Xg(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),xf(t,o)}function Jg(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),xf(t,o)}var yf;yf=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||gn.current)yn=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return yn=!1,Fg(t,n,o);yn=(t.flags&131072)!==0}else yn=!1,ht&&(n.flags&1048576)!==0&&Qd(n,sa,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;ba(t,n),t=n.pendingProps;var c=ao(n,nn.current);ho(n,o),c=fc(null,n,a,t,c,o);var u=hc();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,xn(a)?(u=!0,ta(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,ic(n),c.updater=xa,n.stateNode=c,c._reactInternals=n,vc(n,a,t,o),n=kc(null,n,a,!0,u,o)):(n.tag=0,ht&&u&&Ql(n),un(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(ba(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=e0(a),t=rr(a,t),c){case 0:n=jc(null,n,a,t,o);break e;case 1:n=Up(null,n,a,t,o);break e;case 11:n=Op(null,n,a,t,o);break e;case 14:n=Fp(null,n,a,rr(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:rr(a,c),jc(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:rr(a,c),Up(t,n,a,c,o);case 3:e:{if(Wp(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,op(t,n),ua(n,a,null,o);var p=n.memoizedState;if(a=p.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:p.cache,pendingSuspenseBoundaries:p.pendingSuspenseBoundaries,transitions:p.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=go(Error(i(423)),n),n=Vp(t,n,a,o,c);break e}else if(a!==c){c=go(Error(i(424)),n),n=Vp(t,n,a,o,c);break e}else for(Rn=es(n.stateNode.containerInfo.firstChild),In=n,ht=!0,nr=null,o=rp(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(uo(),a===c){n=Ur(t,n,o);break e}un(t,n,a,o)}n=n.child}return n;case 5:return lp(n),t===null&&Zl(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,p=c.children,Wl(a,c)?p=null:u!==null&&Wl(a,u)&&(n.flags|=32),Hp(t,n),un(t,n,p,o),n.child;case 6:return t===null&&Zl(n),null;case 13:return Gp(t,n,o);case 4:return ac(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=po(n,null,a,o):un(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:rr(a,c),Op(t,n,a,c,o);case 7:return un(t,n,n.pendingProps,o),n.child;case 8:return un(t,n,n.pendingProps.children,o),n.child;case 12:return un(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,p=c.value,ot(aa,a._currentValue),a._currentValue=p,u!==null)if(tr(u.value,p)){if(u.children===c.children&&!gn.current){n=Ur(t,n,o);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var g=u.dependencies;if(g!==null){p=u.child;for(var w=g.firstContext;w!==null;){if(w.context===a){if(u.tag===1){w=Hr(-1,o&-o),w.tag=2;var P=u.updateQueue;if(P!==null){P=P.shared;var K=P.pending;K===null?w.next=w:(w.next=K.next,K.next=w),P.pending=w}}u.lanes|=o,w=u.alternate,w!==null&&(w.lanes|=o),sc(u.return,o,n),g.lanes|=o;break}w=w.next}}else if(u.tag===10)p=u.type===n.type?null:u.child;else if(u.tag===18){if(p=u.return,p===null)throw Error(i(341));p.lanes|=o,g=p.alternate,g!==null&&(g.lanes|=o),sc(p,o,n),p=u.sibling}else p=u.child;if(p!==null)p.return=u;else for(p=u;p!==null;){if(p===n){p=null;break}if(u=p.sibling,u!==null){u.return=p.return,p=u;break}p=p.return}u=p}un(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,ho(n,o),c=Hn(c),a=a(c),n.flags|=1,un(t,n,a,o),n.child;case 14:return a=n.type,c=rr(a,n.pendingProps),c=rr(a.type,c),Fp(t,n,a,c,o);case 15:return Dp(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:rr(a,c),ba(t,n),n.tag=1,xn(a)?(t=!0,ta(n)):t=!1,ho(n,o),Rp(n,a,c),vc(n,a,c,o),kc(null,n,a,!0,t,o);case 19:return Yp(t,n,o);case 22:return Bp(t,n,o)}throw Error(i(156,n.tag))};function bf(t,n){return mr(t,n)}function Zg(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,n,o,a){return new Zg(t,n,o,a)}function Wc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function e0(t){if(typeof t=="function")return Wc(t)?1:0;if(t!=null){if(t=t.$$typeof,t===be)return 11;if(t===Ae)return 14}return 2}function ds(t,n){var o=t.alternate;return o===null?(o=Vn(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function Ia(t,n,o,a,c,u){var p=2;if(a=t,typeof t=="function")Wc(t)&&(p=1);else if(typeof t=="string")p=5;else e:switch(t){case te:return Fs(o.children,c,u,n);case Z:p=8,c|=8;break;case m:return t=Vn(12,o,n,c|2),t.elementType=m,t.lanes=u,t;case W:return t=Vn(13,o,n,c),t.elementType=W,t.lanes=u,t;case re:return t=Vn(19,o,n,c),t.elementType=re,t.lanes=u,t;case _e:return Ra(o,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Te:p=10;break e;case Ce:p=9;break e;case be:p=11;break e;case Ae:p=14;break e;case De:p=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=Vn(p,o,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function Fs(t,n,o,a){return t=Vn(7,t,a,n),t.lanes=o,t}function Ra(t,n,o,a){return t=Vn(22,t,a,n),t.elementType=_e,t.lanes=o,t.stateNode={isHidden:!1},t}function Vc(t,n,o){return t=Vn(6,t,null,n),t.lanes=o,t}function Gc(t,n,o){return n=Vn(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function t0(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ct(0),this.expirationTimes=Ct(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ct(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function qc(t,n,o,a,c,u,p,g,w){return t=new t0(t,n,o,g,w),n===1?(n=1,u===!0&&(n|=8)):n=0,u=Vn(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},ic(u),t}function n0(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Q,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function vf(t){if(!t)return ns;t=t._reactInternals;e:{if(en(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(xn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(xn(o))return qd(t,o,n)}return n}function wf(t,n,o,a,c,u,p,g,w){return t=qc(o,a,!0,t,c,u,p,g,w),t.context=vf(null),o=t.current,a=dn(),c=cs(o),u=Hr(a,c),u.callback=n??null,os(o,u,c),t.current.lanes=c,pt(t,c,a),vn(t,a),t}function Aa(t,n,o,a){var c=n.current,u=dn(),p=cs(c);return o=vf(o),n.context===null?n.context=o:n.pendingContext=o,n=Hr(u,p),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=os(c,n,p),t!==null&&(ir(t,c,p,u),ca(t,c,p)),p}function Ta(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Sf(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function Yc(t,n){Sf(t,n),(t=t.alternate)&&Sf(t,n)}function r0(){return null}var jf=typeof reportError=="function"?reportError:function(t){console.error(t)};function Kc(t){this._internalRoot=t}Pa.prototype.render=Kc.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));Aa(t,n,null,null)},Pa.prototype.unmount=Kc.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;zs(function(){Aa(null,t,null,null)}),n[Lr]=null}};function Pa(t){this._internalRoot=t}Pa.prototype.unstable_scheduleHydration=function(t){if(t){var n=ws();t={blockedOn:null,target:t,priority:n};for(var o=0;o<jr.length&&n!==0&&n<jr[o].priority;o++);jr.splice(o,0,t),o===0&&Uo(t)}};function Qc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ma(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function kf(){}function s0(t,n,o,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var P=Ta(p);u.call(P)}}var p=wf(n,a,t,0,null,!1,!1,"",kf);return t._reactRootContainer=p,t[Lr]=p.current,Zo(t.nodeType===8?t.parentNode:t),zs(),p}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var g=a;a=function(){var P=Ta(w);g.call(P)}}var w=qc(t,0,!1,null,null,!1,!1,"",kf);return t._reactRootContainer=w,t[Lr]=w.current,Zo(t.nodeType===8?t.parentNode:t),zs(function(){Aa(n,w,o,a)}),w}function za(t,n,o,a,c){var u=o._reactRootContainer;if(u){var p=u;if(typeof c=="function"){var g=c;c=function(){var w=Ta(p);g.call(w)}}Aa(n,p,t,c)}else p=s0(o,n,t,c,a);return Ta(p)}vr=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=jt(n.pendingLanes);o!==0&&(Xr(n,o|1),vn(n,pe()),(Je&6)===0&&(bo=pe()+500,rs()))}break;case 13:zs(function(){var a=Br(t,1);if(a!==null){var c=dn();ir(a,t,1,c)}}),Yc(t,1)}},ft=function(t){if(t.tag===13){var n=Br(t,134217728);if(n!==null){var o=dn();ir(n,t,134217728,o)}Yc(t,134217728)}},Bt=function(t){if(t.tag===13){var n=cs(t),o=Br(t,n);if(o!==null){var a=dn();ir(o,t,n,a)}Yc(t,n)}},ws=function(){return Qe},Ss=function(t,n){var o=Qe;try{return Qe=t,n()}finally{Qe=o}},G=function(t,n,o){switch(n){case"input":if(Sn(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=Zi(a);if(!c)throw Error(i(90));Ge(a),Sn(a,c)}}}break;case"textarea":Ve(t,o);break;case"select":n=o.value,n!=null&&Ot(t,!!o.multiple,n,!1)}},Ks=Bc,Ar=zs;var o0={usingClientEntryPoint:!1,Events:[ni,oo,Zi,Ys,mn,Bc]},gi={findFiberByHostInstance:Cs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},i0={bundleType:gi.bundleType,version:gi.version,rendererPackageName:gi.rendererPackageName,rendererConfig:gi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ue.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=hr(t),t===null?null:t.stateNode},findFiberByHostInstance:gi.findFiberByHostInstance||r0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var La=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!La.isDisabled&&La.supportsFiber)try{yr=La.inject(i0),Tt=La}catch{}}return wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=o0,wn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qc(n))throw Error(i(200));return n0(t,n,null,o)},wn.createRoot=function(t,n){if(!Qc(t))throw Error(i(299));var o=!1,a="",c=jf;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=qc(t,1,!1,null,null,o,!1,a,c),t[Lr]=n.current,Zo(t.nodeType===8?t.parentNode:t),new Kc(n)},wn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=hr(n),t=t===null?null:t.stateNode,t},wn.flushSync=function(t){return zs(t)},wn.hydrate=function(t,n,o){if(!Ma(n))throw Error(i(200));return za(null,t,n,!0,o)},wn.hydrateRoot=function(t,n,o){if(!Qc(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,u="",p=jf;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(u=o.identifierPrefix),o.onRecoverableError!==void 0&&(p=o.onRecoverableError)),n=wf(n,null,t,1,o??null,c,!1,u,p),t[Lr]=n.current,Zo(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new Pa(n)},wn.render=function(t,n,o){if(!Ma(n))throw Error(i(200));return za(null,t,n,!1,o)},wn.unmountComponentAtNode=function(t){if(!Ma(t))throw Error(i(40));return t._reactRootContainer?(zs(function(){za(null,null,t,!1,function(){t._reactRootContainer=null,t[Lr]=null})}),!0):!1},wn.unstable_batchedUpdates=Bc,wn.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!Ma(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return za(t,n,o,!1,a)},wn.version="18.3.1-next-f1338f8080-20240426",wn}var Af;function m0(){if(Af)return Zc.exports;Af=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(r){console.error(r)}}return e(),Zc.exports=h0(),Zc.exports}var Tf;function g0(){if(Tf)return Oa;Tf=1;var e=m0();return Oa.createRoot=e.createRoot,Oa.hydrateRoot=e.hydrateRoot,Oa}var x0=g0();const y0="modulepreload",b0=function(e){return"/"+e},Pf={},qs=function(r,i,l){let d=Promise.resolve();if(i&&i.length>0){let h=function(F){return Promise.all(F.map(A=>Promise.resolve(A).then(D=>({status:"fulfilled",value:D}),D=>({status:"rejected",reason:D}))))};document.getElementsByTagName("link");const y=document.querySelector("meta[property=csp-nonce]"),b=(y==null?void 0:y.nonce)||(y==null?void 0:y.getAttribute("nonce"));d=h(i.map(F=>{if(F=b0(F),F in Pf)return;Pf[F]=!0;const A=F.endsWith(".css"),D=A?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${F}"]${D}`))return;const B=document.createElement("link");if(B.rel=A?"stylesheet":y0,A||(B.as="script"),B.crossOrigin="",B.href=F,b&&B.setAttribute("nonce",b),document.head.appendChild(B),A)return new Promise((ae,le)=>{B.addEventListener("load",ae),B.addEventListener("error",()=>le(new Error(`Unable to preload CSS for ${F}`)))})}))}function f(h){const y=new Event("vite:preloadError",{cancelable:!0});if(y.payload=h,window.dispatchEvent(y),!y.defaultPrevented)throw h}return d.then(h=>{for(const y of h||[])y.status==="rejected"&&f(y.reason);return r().catch(f)})};var ct="-ms-",Mi="-moz-",et="-webkit-",Mh="comm",xl="rule",qu="decl",v0="@import",w0="@namespace",zh="@keyframes",S0="@layer",Lh=Math.abs,Yu=String.fromCharCode,Eu=Object.assign;function j0(e,r){return Lt(e,0)^45?(((r<<2^Lt(e,0))<<2^Lt(e,1))<<2^Lt(e,2))<<2^Lt(e,3):0}function Oh(e){return e.trim()}function qr(e,r){return(e=r.exec(e))?e[0]:e}function Be(e,r,i){return e.replace(r,i)}function Xa(e,r,i){return e.indexOf(r,i)}function Lt(e,r){return e.charCodeAt(r)|0}function Vs(e,r,i){return e.slice(r,i)}function ar(e){return e.length}function Fh(e){return e.length}function Ci(e,r){return r.push(e),e}function k0(e,r){return e.map(r).join("")}function Mf(e,r){return e.filter(function(i){return!qr(i,r)})}var yl=1,Po=1,Dh=0,Yn=0,It=0,Lo="";function bl(e,r,i,l,d,f,h,y){return{value:e,root:r,parent:i,type:l,props:d,children:f,line:yl,column:Po,length:h,return:"",siblings:y}}function ms(e,r){return Eu(bl("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},r)}function wo(e){for(;e.root;)e=ms(e.root,{children:[e]});Ci(e,e.siblings)}function N0(){return It}function _0(){return It=Yn>0?Lt(Lo,--Yn):0,Po--,It===10&&(Po=1,yl--),It}function ur(){return It=Yn<Dh?Lt(Lo,Yn++):0,Po++,It===10&&(Po=1,yl++),It}function xs(){return Lt(Lo,Yn)}function Ja(){return Yn}function vl(e,r){return Vs(Lo,e,r)}function Li(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function E0(e){return yl=Po=1,Dh=ar(Lo=e),Yn=0,[]}function C0(e){return Lo="",e}function nu(e){return Oh(vl(Yn-1,Cu(e===91?e+2:e===40?e+1:e)))}function $0(e){for(;(It=xs())&&It<33;)ur();return Li(e)>2||Li(It)>3?"":" "}function I0(e,r){for(;--r&&ur()&&!(It<48||It>102||It>57&&It<65||It>70&&It<97););return vl(e,Ja()+(r<6&&xs()==32&&ur()==32))}function Cu(e){for(;ur();)switch(It){case e:return Yn;case 34:case 39:e!==34&&e!==39&&Cu(It);break;case 40:e===41&&Cu(e);break;case 92:ur();break}return Yn}function R0(e,r){for(;ur()&&e+It!==57;)if(e+It===84&&xs()===47)break;return"/*"+vl(r,Yn-1)+"*"+Yu(e===47?e:ur())}function A0(e){for(;!Li(xs());)ur();return vl(e,Yn)}function T0(e){return C0(Za("",null,null,null,[""],e=E0(e),0,[0],e))}function Za(e,r,i,l,d,f,h,y,b){for(var F=0,A=0,D=h,B=0,ae=0,le=0,se=1,O=1,U=1,E=0,I="",ue=d,V=f,Q=l,te=I;O;)switch(le=E,E=ur()){case 40:if(le!=108&&Lt(te,D-1)==58){Xa(te+=Be(nu(E),"&","&\f"),"&\f",Lh(F?y[F-1]:0))!=-1&&(U=-1);break}case 34:case 39:case 91:te+=nu(E);break;case 9:case 10:case 13:case 32:te+=$0(le);break;case 92:te+=I0(Ja()-1,7);continue;case 47:switch(xs()){case 42:case 47:Ci(P0(R0(ur(),Ja()),r,i,b),b),(Li(le||1)==5||Li(xs()||1)==5)&&ar(te)&&Vs(te,-1,void 0)!==" "&&(te+=" ");break;default:te+="/"}break;case 123*se:y[F++]=ar(te)*U;case 125*se:case 59:case 0:switch(E){case 0:case 125:O=0;case 59+A:U==-1&&(te=Be(te,/\f/g,"")),ae>0&&(ar(te)-D||se===0&&le===47)&&Ci(ae>32?Lf(te+";",l,i,D-1,b):Lf(Be(te," ","")+";",l,i,D-2,b),b);break;case 59:te+=";";default:if(Ci(Q=zf(te,r,i,F,A,d,y,I,ue=[],V=[],D,f),f),E===123)if(A===0)Za(te,r,Q,Q,ue,f,D,y,V);else{switch(B){case 99:if(Lt(te,3)===110)break;case 108:if(Lt(te,2)===97)break;default:A=0;case 100:case 109:case 115:}A?Za(e,Q,Q,l&&Ci(zf(e,Q,Q,0,0,d,y,I,d,ue=[],D,V),V),d,V,D,y,l?ue:V):Za(te,Q,Q,Q,[""],V,0,y,V)}}F=A=ae=0,se=U=1,I=te="",D=h;break;case 58:D=1+ar(te),ae=le;default:if(se<1){if(E==123)--se;else if(E==125&&se++==0&&_0()==125)continue}switch(te+=Yu(E),E*se){case 38:U=A>0?1:(te+="\f",-1);break;case 44:y[F++]=(ar(te)-1)*U,U=1;break;case 64:xs()===45&&(te+=nu(ur())),B=xs(),A=D=ar(I=te+=A0(Ja())),E++;break;case 45:le===45&&ar(te)==2&&(se=0)}}return f}function zf(e,r,i,l,d,f,h,y,b,F,A,D){for(var B=d-1,ae=d===0?f:[""],le=Fh(ae),se=0,O=0,U=0;se<l;++se)for(var E=0,I=Vs(e,B+1,B=Lh(O=h[se])),ue=e;E<le;++E)(ue=Oh(O>0?ae[E]+" "+I:Be(I,/&\f/g,ae[E])))&&(b[U++]=ue);return bl(e,r,i,d===0?xl:y,b,F,A,D)}function P0(e,r,i,l){return bl(e,r,i,Mh,Yu(N0()),Vs(e,2,-2),0,l)}function Lf(e,r,i,l,d){return bl(e,r,i,qu,Vs(e,0,l),Vs(e,l+1,-1),l,d)}function Bh(e,r,i){switch(j0(e,r)){case 5103:return et+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return et+e+e;case 4855:return et+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return Mi+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return et+e+Mi+e+ct+e+e;case 5936:switch(Lt(e,r+11)){case 114:return et+e+ct+Be(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return et+e+ct+Be(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return et+e+ct+Be(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return et+e+ct+e+e;case 6165:return et+e+ct+"flex-"+e+e;case 5187:return et+e+Be(e,/(\w+).+(:[^]+)/,et+"box-$1$2"+ct+"flex-$1$2")+e;case 5443:return et+e+ct+"flex-item-"+Be(e,/flex-|-self/g,"")+(qr(e,/flex-|baseline/)?"":ct+"grid-row-"+Be(e,/flex-|-self/g,""))+e;case 4675:return et+e+ct+"flex-line-pack"+Be(e,/align-content|flex-|-self/g,"")+e;case 5548:return et+e+ct+Be(e,"shrink","negative")+e;case 5292:return et+e+ct+Be(e,"basis","preferred-size")+e;case 6060:return et+"box-"+Be(e,"-grow","")+et+e+ct+Be(e,"grow","positive")+e;case 4554:return et+Be(e,/([^-])(transform)/g,"$1"+et+"$2")+e;case 6187:return Be(Be(Be(e,/(zoom-|grab)/,et+"$1"),/(image-set)/,et+"$1"),e,"")+e;case 5495:case 3959:return Be(e,/(image-set\([^]*)/,et+"$1$`$1");case 4968:return Be(Be(e,/(.+:)(flex-)?(.*)/,et+"box-pack:$3"+ct+"flex-pack:$3"),/space-between/,"justify")+et+e+e;case 4200:if(!qr(e,/flex-|baseline/))return ct+"grid-column-align"+Vs(e,r)+e;break;case 2592:case 3360:return ct+Be(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return r=d,qr(l.props,/grid-\w+-end/)})?~Xa(e+(i=i[r].value),"span",0)?e:ct+Be(e,"-start","")+e+ct+"grid-row-span:"+(~Xa(i,"span",0)?qr(i,/\d+/):+qr(i,/\d+/)-+qr(e,/\d+/))+";":ct+Be(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return qr(l.props,/grid-\w+-start/)})?e:ct+Be(Be(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Be(e,/(.+)-inline(.+)/,et+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ar(e)-1-r>6)switch(Lt(e,r+1)){case 109:if(Lt(e,r+4)!==45)break;case 102:return Be(e,/(.+:)(.+)-([^]+)/,"$1"+et+"$2-$3$1"+Mi+(Lt(e,r+3)==108?"$3":"$2-$3"))+e;case 115:return~Xa(e,"stretch",0)?Bh(Be(e,"stretch","fill-available"),r,i)+e:e}break;case 5152:case 5920:return Be(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,f,h,y,b,F){return ct+d+":"+f+F+(h?ct+d+"-span:"+(y?b:+b-+f)+F:"")+e});case 4949:if(Lt(e,r+6)===121)return Be(e,":",":"+et)+e;break;case 6444:switch(Lt(e,Lt(e,14)===45?18:11)){case 120:return Be(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+et+(Lt(e,14)===45?"inline-":"")+"box$3$1"+et+"$2$3$1"+ct+"$2box$3")+e;case 100:return Be(e,":",":"+ct)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Be(e,"scroll-","scroll-snap-")+e}return e}function dl(e,r){for(var i="",l=0;l<e.length;l++)i+=r(e[l],l,e,r)||"";return i}function M0(e,r,i,l){switch(e.type){case S0:if(e.children.length)break;case v0:case w0:case qu:return e.return=e.return||e.value;case Mh:return"";case zh:return e.return=e.value+"{"+dl(e.children,l)+"}";case xl:if(!ar(e.value=e.props.join(",")))return""}return ar(i=dl(e.children,l))?e.return=e.value+"{"+i+"}":""}function z0(e){var r=Fh(e);return function(i,l,d,f){for(var h="",y=0;y<r;y++)h+=e[y](i,l,d,f)||"";return h}}function L0(e){return function(r){r.root||(r=r.return)&&e(r)}}function O0(e,r,i,l){if(e.length>-1&&!e.return)switch(e.type){case qu:e.return=Bh(e.value,e.length,i);return;case zh:return dl([ms(e,{value:Be(e.value,"@","@"+et)})],l);case xl:if(e.length)return k0(i=e.props,function(d){switch(qr(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":wo(ms(e,{props:[Be(d,/:(read-\w+)/,":"+Mi+"$1")]})),wo(ms(e,{props:[d]})),Eu(e,{props:Mf(i,l)});break;case"::placeholder":wo(ms(e,{props:[Be(d,/:(plac\w+)/,":"+et+"input-$1")]})),wo(ms(e,{props:[Be(d,/:(plac\w+)/,":"+Mi+"$1")]})),wo(ms(e,{props:[Be(d,/:(plac\w+)/,ct+"input-$1")]})),wo(ms(e,{props:[d]})),Eu(e,{props:Mf(i,l)});break}return""})}}var Ao={};function Yr(e,...r){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${r.length>0?` Args: ${r.join(", ")}`:""}`)}var ru,su;const Mo=typeof process<"u"&&Ao!==void 0&&(Ao.REACT_APP_SC_ATTR||Ao.SC_ATTR)||"data-styled",Hh="active",Uh="data-styled-version",wl="6.6.0",Ku=`/*!sc*/
`,zi=typeof window<"u"&&typeof document<"u";if(!Vt.createContext)throw Yr(19);function Of(e){if(typeof process<"u"&&Ao!==void 0){const r=Ao[e];if(r!==void 0&&r!=="")return r!=="false"}}const F0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(su=(ru=Of("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&ru!==void 0?ru:Of("SC_DISABLE_SPEEDY"))!==null&&su!==void 0?su:typeof process<"u"&&Ao!==void 0&&!1),Wh="sc-keyframes-",D0={};let el=new Map,pl=new Map,tl=1;const $i=e=>{if(el.has(e))return el.get(e);for(;pl.has(tl);)tl++;const r=tl++;return el.set(e,r),pl.set(r,e),r},B0=e=>pl.get(e),H0=(e,r)=>{tl=r+1,el.set(e,r),pl.set(r,e)},Qu=Object.freeze([]),zo=Object.freeze({});function Vh(e,r,i=zo){return e.theme!==i.theme&&e.theme||r||i.theme}const U0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,W0=/(^-|-$)/g;function Gh(e){return e.replace(U0,"-").replace(W0,"")}const V0=/(a)(d)/gi,Ff=e=>String.fromCharCode(e+(e>25?39:97));function Xu(e){let r,i="";for(r=Math.abs(e);r>52;r=r/52|0)i=Ff(r%52)+i;return(Ff(r%52)+i).replace(V0,"$1-$2")}const $u=5381,Us=(e,r)=>{let i=r.length;for(;i;)e=33*e^r.charCodeAt(--i);return e},qh=e=>Us($u,e);function Ju(e){return Xu(qh(e)>>>0)}function G0(e){return e.displayName||e.name||"Component"}function Iu(e){return typeof e=="string"&&!0}function q0(e){return Iu(e)?`styled.${e}`:`Styled(${G0(e)})`}const Yh=Symbol.for("react.memo"),Y0=Symbol.for("react.forward_ref"),K0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Q0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Kh={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},X0={[Y0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Yh]:Kh};function Df(e){return("type"in(r=e)&&r.type.$$typeof)===Yh?Kh:"$$typeof"in e?X0[e.$$typeof]:K0;var r}const J0=Object.defineProperty,Z0=Object.getOwnPropertyNames,ex=Object.getOwnPropertySymbols,tx=Object.getOwnPropertyDescriptor,nx=Object.getPrototypeOf,rx=Object.prototype;function Qh(e,r,i){if(typeof r!="string"){const l=nx(r);l&&l!==rx&&Qh(e,l,i);const d=Z0(r).concat(ex(r)),f=Df(e),h=Df(r);for(let y=0;y<d.length;++y){const b=d[y];if(!(b in Q0||i&&i[b]||h&&b in h||f&&b in f)){const F=tx(r,b);try{J0(e,b,F)}catch{}}}}return e}function Oo(e){return typeof e=="function"}const sx=Symbol.for("react.forward_ref");function Zu(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===sx&&"styledComponentId"in e}function Ii(e,r){return e&&r?e+" "+r:e||r||""}function fl(e,r){return e.join("")}function Oi(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Ru(e,r,i=!1){if(!i&&!Oi(e)&&!Array.isArray(e))return r;if(Array.isArray(r))for(let l=0;l<r.length;l++)e[l]=Ru(e[l],r[l]);else if(Oi(r))for(const l in r)e[l]=Ru(e[l],r[l]);return e}function ed(e,r){Object.defineProperty(e,"toString",{value:r})}const ox=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let r=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)r+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)r-=this.groupSizes[i];return this._cGroup=e,this._cIndex=r,r}insertRules(e,r){if(e>=this.groupSizes.length){const d=this.groupSizes,f=d.length;let h=f;for(;e>=h;)if(h<<=1,h<0)throw Yr(16,`${e}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let y=f;y<h;y++)this.groupSizes[y]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,f=r.length;d<f;d++)this.tag.insertRule(i,r[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const r=this.groupSizes[e],i=this.indexOfGroup(e),l=i+r;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);r>0&&this._cGroup>e&&(this._cIndex-=r)}}getGroup(e){let r="";if(e>=this.length||this.groupSizes[e]===0)return r;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let f=l;f<d;f++)r+=this.tag.getRule(f)+Ku;return r}},ix=`style[${Mo}][${Uh}="${wl}"]`,ax=new RegExp(`^${Mo}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Bf=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Au=e=>{if(!e)return document;if(Bf(e))return e;if("getRootNode"in e){const r=e.getRootNode();if(Bf(r))return r}return document},lx=(e,r,i)=>{const l=i.split(",");let d;for(let f=0,h=l.length;f<h;f++)(d=l[f])&&e.registerName(r,d)},cx=(e,r)=>{var i;const l=((i=r.textContent)!==null&&i!==void 0?i:"").split(Ku),d=[];for(let f=0,h=l.length;f<h;f++){const y=l[f].trim();if(!y)continue;const b=y.match(ax);if(b){const F=0|parseInt(b[1],10),A=b[2];F!==0&&(H0(A,F),lx(e,A,b[3]),e.getTag().insertRules(F,d)),d.length=0}else d.push(y)}},ou=e=>{const i=Au(e.options.target).querySelectorAll(ix);for(let l=0,d=i.length;l<d;l++){const f=i[l];f&&f.getAttribute(Mo)!==Hh&&(cx(e,f),f.parentNode&&f.parentNode.removeChild(f))}};let yi=!1;function ux(){if(yi!==!1)return yi;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return yi=e.nonce||e.getAttribute("content")||void 0;const r=document.head.querySelector('meta[name="sc-nonce"]');if(r)return yi=r.getAttribute("content")||void 0}return yi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Xh=(e,r)=>{if(typeof document>"u")throw Yr(20);const i=document.head,l=e||i,d=document.createElement("style"),f=(b=>{const F=Array.from(b.querySelectorAll(`style[${Mo}]`));return F[F.length-1]})(l),h=f!==void 0?f.nextSibling:null;d.setAttribute(Mo,Hh),d.setAttribute(Uh,wl);const y=r||ux();return y&&d.setAttribute("nonce",y),l.insertBefore(d,h),d},dx=class{constructor(e,r){this.element=Xh(e,r),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let f=0,h=d.length;f<h;f++){const y=d[f];if(y.ownerNode===i)return y}throw Yr(17)})(this.element),this.length=0}insertRule(e,r){try{return this.sheet.insertRule(r,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const r=this.sheet.cssRules[e];return r&&r.cssText?r.cssText:""}},px=class{constructor(e,r){this.element=Xh(e,r),this.nodes=this.element.childNodes,this.length=0}insertRule(e,r){if(e<=this.length&&e>=0){const i=document.createTextNode(r);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Hf=zi;const fx={isServer:!zi,useCSSOMInjection:!F0};class Di{static registerId(r){return $i(r)}constructor(r=zo,i={},l){this.options=Object.assign(Object.assign({},fx),r),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!r.isServer,!this.server&&zi&&Hf&&(Hf=!1,ou(this)),ed(this,()=>(d=>{const f=d.getTag(),{length:h}=f;let y="";for(let b=0;b<h;b++){const F=B0(b);if(F===void 0)continue;const A=d.names.get(F);if(A===void 0||!A.size)continue;const D=f.getGroup(b);if(D.length===0)continue;const B=Mo+".g"+b+'[id="'+F+'"]';let ae="";for(const le of A)le.length>0&&(ae+=le+",");y+=D+B+'{content:"'+ae+'"}'+Ku}return y})(this))}rehydrate(){!this.server&&zi&&ou(this)}reconstructWithOptions(r,i=!0){const l=new Di(Object.assign(Object.assign({},this.options),r),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&zi&&r.target!==this.options.target&&Au(this.options.target)!==Au(r.target)&&ou(l),l}allocateGSInstance(r){return this.gs[r]=(this.gs[r]||0)+1}getTag(){return this.tag||(this.tag=(r=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new dx(l,d):new px(l,d))(this.options),new ox(r)));var r}hasNameForId(r,i){var l,d;return(d=(l=this.names.get(r))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(r,i){$i(r),r.startsWith(Wh)&&this.keyframeIds.add(r);const l=this.names.get(r);l?l.add(i):this.names.set(r,new Set([i]))}insertRules(r,i,l){this.registerName(r,i),this.getTag().insertRules($i(r),l)}clearNames(r){this.names.has(r)&&this.names.get(r).clear()}clearRules(r){this.getTag().clearGroup($i(r)),this.clearNames(r)}clearTag(){this.tag=void 0}}const Jh=new WeakSet,hx={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function mx(e,r){return r==null||typeof r=="boolean"||r===""?"":typeof r!="number"||r===0||e in hx||e.startsWith("--")?String(r).trim():r+"px"}const Bs=47;function Uf(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let r="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);r+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return r.startsWith("ms-")?"-"+r:r}const Zh=Symbol.for("sc-keyframes");function gx(e){return typeof e=="object"&&e!==null&&Zh in e}function em(e){return Oo(e)&&!(e.prototype&&e.prototype.isReactComponent)}const tm=e=>e==null||e===!1||e==="",xx=Symbol.for("react.client.reference");function Wf(e){return e.$$typeof===xx}function nm(e,r){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!tm(l)&&(Array.isArray(l)&&Jh.has(l)||Oo(l)?r.push(Uf(i)+":",l,";"):Oi(l)?(r.push(i+" {"),nm(l,r),r.push("}")):r.push(Uf(i)+": "+mx(i,l)+";"))}}function ys(e,r,i,l,d=[]){if(tm(e))return d;const f=typeof e;if(f==="string")return d.push(e),d;if(f==="function"){if(Wf(e))return d;if(em(e)&&r){const h=e(r);return ys(h,r,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let h=0;h<e.length;h++)ys(e[h],r,i,l,d);return d}return Zu(e)?(d.push(`.${e.styledComponentId}`),d):gx(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):Wf(e)?d:Oi(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(nm(e,d),d):(d.push(e.toString()),d)}const yx=qh(wl);class bx{constructor(r,i,l){this.rules=r,this.componentId=i,this.baseHash=Us(yx,i),this.baseStyle=l,Di.registerId(i)}generateAndInjectStyles(r,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(r,i,l):"";{let f="";for(let h=0;h<this.rules.length;h++){const y=this.rules[h];if(typeof y=="string")f+=y;else if(y)if(em(y)){const b=y(r);typeof b=="string"?f+=b:b!=null&&b!==!1&&(f+=fl(ys(b,r,i,l)))}else f+=fl(ys(y,r,i,l))}if(f){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+f:f;let y=this.dynamicNameCache.get(h);if(!y){if(y=Xu(Us(Us(this.baseHash,l.hash),f)>>>0),this.dynamicNameCache.size>=200){const b=this.dynamicNameCache.keys().next().value;b!==void 0&&this.dynamicNameCache.delete(b)}this.dynamicNameCache.set(h,y)}if(!i.hasNameForId(this.componentId,y)){const b=l(f,"."+y,void 0,this.componentId);i.insertRules(this.componentId,y,b)}d=Ii(d,y)}}return d}}const vx=/&/g;function rm(e,r){let i=0;for(;--r>=0&&e.charCodeAt(r)===92;)i++;return!(1&~i)}function iu(e){const r=e.length;let i="",l=0,d=0,f=0,h=!1,y=!1;for(let b=0;b<r;b++){const F=e.charCodeAt(b);if(f!==0||h||F!==Bs||e.charCodeAt(b+1)!==42)if(h)F===42&&e.charCodeAt(b+1)===Bs&&(h=!1,b++);else if(F!==34&&F!==39||rm(e,b)){if(f===0)if(F===123)d++;else if(F===125){if(d--,d<0){y=!0;let A=b+1;for(;A<r;){const D=e.charCodeAt(A);if(D===59||D===10)break;A++}A<r&&e.charCodeAt(A)===59&&A++,d=0,b=A-1,l=A;continue}d===0&&(i+=e.substring(l,b+1),l=b+1)}else F===59&&d===0&&(i+=e.substring(l,b+1),l=b+1)}else f===0?f=F:f===F&&(f=0);else h=!0,b++}return y||d!==0||f!==0?(l<r&&d===0&&f===0&&(i+=e.substring(l)),i):e}function sm(e,r){const i=r+" ",l=","+i;for(let d=0;d<e.length;d++){const f=e[d];if(f.type==="rule"){f.value=(i+f.value).replaceAll(",",l);const h=f.props,y=[];for(let b=0;b<h.length;b++)y[b]=i+h[b];f.props=y}Array.isArray(f.children)&&f.type!=="@keyframes"&&sm(f.children,r)}return e}function wx({options:e=zo,plugins:r=Qu}=zo){let i,l,d;const f=(B,ae,le)=>le.startsWith(l)&&le.endsWith(l)&&le.replaceAll(l,"").length>0?`.${i}`:B,h=r.slice();h.push(B=>{B.type===xl&&B.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),B.props[0]=B.props[0].replace(vx,l).replace(d,f))}),e.prefix&&h.push(O0),h.push(M0);let y=[];const b=z0(h.concat(L0(B=>y.push(B)))),F=(B,ae="",le="",se="&")=>{i=se,l=ae,d=void 0;const O=(function(E){const I=E.indexOf("//")!==-1,ue=E.indexOf("}")!==-1;if(!I&&!ue)return E;if(!I)return iu(E);const V=E.length;let Q="",te=0,Z=0,m=0,Te=0,Ce=0,be=!1;for(;Z<V;){const W=E.charCodeAt(Z);if(W!==34&&W!==39||rm(E,Z))if(m===0)if(W===Bs&&Z+1<V&&E.charCodeAt(Z+1)===42){for(Z+=2;Z+1<V&&(E.charCodeAt(Z)!==42||E.charCodeAt(Z+1)!==Bs);)Z++;Z+=2}else if(W!==40)if(W!==41)if(Te>0)Z++;else if(W===42&&Z+1<V&&E.charCodeAt(Z+1)===Bs)Q+=E.substring(te,Z),Z+=2,te=Z,be=!0;else if(W===Bs&&Z+1<V&&E.charCodeAt(Z+1)===Bs){for(Q+=E.substring(te,Z);Z<V&&E.charCodeAt(Z)!==10;)Z++;te=Z,be=!0}else W===123?Ce++:W===125&&Ce--,Z++;else Te>0&&Te--,Z++;else Te++,Z++;else Z++;else m===0?m=W:m===W&&(m=0),Z++}return be?(te<V&&(Q+=E.substring(te)),Ce===0?Q:iu(Q)):Ce===0?E:iu(E)})(B);let U=T0(le||ae?le+" "+ae+" { "+O+" }":O);return e.namespace&&(U=sm(U,e.namespace)),y=[],dl(U,b),y},A=e;let D=$u;for(let B=0;B<r.length;B++)r[B].name||Yr(15),D=Us(D,r[B].name);return A!=null&&A.namespace&&(D=Us(D,A.namespace)),A!=null&&A.prefix&&(D=Us(D,"p")),F.hash=D!==$u?D.toString():"",F}const Sx=new Di,Tu=wx(),om=Vt.createContext({shouldForwardProp:void 0,styleSheet:Sx,stylis:Tu,stylisPlugins:void 0});om.Consumer;function im(){return Vt.useContext(om)}const Fi=Vt.createContext(void 0);Fi.Consumer;function nl(e){const r=Vt.useContext(Fi),i=Vt.useMemo(()=>(function(l,d){if(!l)throw Yr(14);if(Oo(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw Yr(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,r),[e.theme,r]);return e.children?Vt.createElement(Fi.Provider,{value:i},e.children):null}const au={};function jx(e,r){const i=typeof e!="string"?"sc":Gh(e);au[i]=(au[i]||0)+1;const l=i+"-"+Ju(wl+i+au[i]);return r?r+"-"+l:l}function kx(e,r,i){const l=Zu(e),d=e,f=!Iu(e),{attrs:h=Qu,componentId:y=jx(r.displayName,r.parentComponentId),displayName:b=q0(e)}=r,F=r.displayName&&r.componentId?Gh(r.displayName)+"-"+r.componentId:r.componentId||y,A=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:D}=r;if(l&&d.shouldForwardProp){const se=d.shouldForwardProp;if(r.shouldForwardProp){const O=r.shouldForwardProp;D=(U,E)=>se(U,E)&&O(U,E)}else D=se}const B=new bx(i,F,l?d.componentStyle:void 0);function ae(se,O){return(function(U,E,I){const{attrs:ue,componentStyle:V,defaultProps:Q,foldedComponentIds:te,styledComponentId:Z,target:m}=U,Te=Vt.useContext(Fi),Ce=im(),be=U.shouldForwardProp||Ce.shouldForwardProp,W=Vh(E,Te,Q)||zo,[re,Ae]=(function(v,z,Se){const de=Object.assign(Object.assign({},z),{className:void 0,theme:Se});let Re=null;const me=v.length>1;for(let ne=0;ne<v.length;ne++){const ee=v[ne],Ee=Oo(ee)?ee(me?Object.assign({},de):de):ee;for(const M in Ee)M==="className"?de.className=Ii(de.className,Ee[M]):M==="style"?de.style=Object.assign(Object.assign({},de.style),Ee[M]):Ee[M]===void 0?M in de&&(de[M]!==void 0&&(Re||(Re=[])).push(M),de[M]=void 0):de[M]=Ee[M]}return"className"in z&&typeof z.className=="string"&&(de.className=Ii(de.className,z.className)),[de,Re]})(ue,E,W),De=V.generateAndInjectStyles(re,Ce.styleSheet,Ce.stylis),_e=re.as||m,N=Iu(_e),T=(function(v,z,Se,de,Re,me){const ne={};for(const ee in v)ee[0]==="$"||ee==="as"||ee==="theme"&&v.theme===Se||(ee==="forwardedAs"?v.forwardedAs!==void 0&&(ne.as=v.forwardedAs):v[ee]===void 0?ee==="className"||Re||me!==null&&me.indexOf(ee)!==-1||de&&!de(ee,z)||(ne[ee]=void 0):de&&!de(ee,z)||(ne[ee]=v[ee]));return ne})(re,_e,W,be,N,Ae);let q=Ii(te,Z);return De&&(q+=" "+De),re.className&&(q+=" "+re.className),T[N&&_e.includes("-")?"class":"className"]=q,I&&(T.ref=I),j.createElement(_e,T)})(le,se,O)}ae.displayName=b;let le=Vt.forwardRef(ae);return le.attrs=A,le.componentStyle=B,le.displayName=b,le.shouldForwardProp=D,le.foldedComponentIds=l?Ii(d.foldedComponentIds,d.styledComponentId):"",le.styledComponentId=F,le.target=l?d.target:e,Object.defineProperty(le,"defaultProps",{get(){return this._foldedDefaultProps},set(se){this._foldedDefaultProps=l?(function(O,...U){for(const E of U)Ru(O,E,!0);return O})({},d.defaultProps,se):se}}),ed(le,()=>`.${le.styledComponentId}`),f&&Qh(le,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),le}var Nx=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Vf(e,r){const i=[e[0]];for(let l=0,d=r.length;l<d;l+=1)i.push(r[l],e[l+1]);return i}const Gf=e=>(Jh.add(e),e);function td(e,...r){if(Oo(e)||Oi(e))return Gf(ys(Vf(Qu,[e,...r])));const i=e;return r.length===0&&i.length===1&&typeof i[0]=="string"?ys(i):Gf(ys(Vf(i,r)))}function Pu(e,r,i=zo){if(!r)throw Yr(1,r);const l=(d,...f)=>e(r,i,td(d,...f));return l.attrs=d=>Pu(e,r,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>Pu(e,r,Object.assign(Object.assign({},i),d)),l}const am=e=>Pu(kx,e),_=am;Nx.forEach(e=>{_[e]=am(e)});class _x{constructor(r,i){this.instanceRules=new Map,this.rules=r,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const f=l[d];if(Oo(f)&&!Zu(f))return!1}return!0})(r),Di.registerId(this.componentId)}removeStyles(r,i){this.instanceRules.delete(r),this.rebuildGroup(i)}renderStyles(r,i,l,d){const f=this.componentId;if(this.isStatic){if(l.hasNameForId(f,f+r))this.instanceRules.has(r)||this.computeRules(r,i,l,d);else{const y=this.computeRules(r,i,l,d);l.insertRules(f,y.name,y.rules)}return}const h=this.instanceRules.get(r);if(this.computeRules(r,i,l,d),!l.server&&h){const y=h.rules,b=this.instanceRules.get(r).rules;if(y.length===b.length){let F=!0;for(let A=0;A<y.length;A++)if(y[A]!==b[A]){F=!1;break}if(F)return}}this.rebuildGroup(l)}computeRules(r,i,l,d){const f=fl(ys(this.rules,i,l,d)),h={name:this.componentId+r,rules:d(f,"")};return this.instanceRules.set(r,h),h}rebuildGroup(r){const i=this.componentId;r.clearRules(i);for(const l of this.instanceRules.values())r.insertRules(i,l.name,l.rules)}}function Ex(e,...r){const i=td(e,...r),l=`sc-global-${Ju(JSON.stringify(i))}`,d=new _x(i,l),f=y=>{const b=im(),F=Vt.useContext(Fi);let A;{const D=Vt.useRef(null);D.current===null&&(D.current=b.styleSheet.allocateGSInstance(l)),A=D.current}b.styleSheet.server&&h(A,y,b.styleSheet,F,b.stylis);{const D=d.isStatic?[A,b.styleSheet,d]:[A,y,b.styleSheet,F,b.stylis,d],B=Vt.useRef(d);Vt.useLayoutEffect(()=>{b.styleSheet.server||(B.current!==d&&(b.styleSheet.clearRules(l),B.current=d),h(A,y,b.styleSheet,F,b.stylis))},D),Vt.useLayoutEffect(()=>()=>{b.styleSheet.server||d.removeStyles(A,b.styleSheet)},[A,b.styleSheet,d])}return b.styleSheet.server&&d.instanceRules.delete(A),null};function h(y,b,F,A,D){if(d.isStatic)d.renderStyles(y,D0,F,D);else{const B=Object.assign(Object.assign({},b),{theme:Vh(b,A,f.defaultProps)});d.renderStyles(y,B,F,D)}}return Vt.memo(f)}var lm;class Cx{constructor(r,i){this[lm]=!0,this.inject=(l,d=Tu)=>{const f=this.getName(d);if(!l.hasNameForId(this.id,f)){const h=d(this.rules,f,"@keyframes");l.insertRules(this.id,f,h)}},this.name=r,this.id=Wh+r,this.rules=i,$i(this.id),ed(this,()=>{throw Yr(12,String(this.name))})}getName(r=Tu){return r.hash?this.name+Xu(+r.hash>>>0):this.name}}function Bi(e,...r){const i=fl(td(e,...r)),l=Ju(i);return new Cx(l,i)}lm=Zh;const he={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},$x={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function nd(e,r="2.3.0"){if(!e||typeof e!="string")return!1;const i=f=>{const h=String(f).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=i(e),d=i(r);if(!l||!d)return!1;for(let f=0;f<3;f+=1){if(l[f]<d[f])return!0;if(l[f]>d[f])return!1}return!1}function ge(e){if(!e||typeof e!="string")return e||"";if(!e.includes("Ã")&&!e.includes("Â"))return e;try{const r=new Uint8Array(e.length);for(let l=0;l<e.length;l++)r[l]=e.charCodeAt(l)&255;const i=new TextDecoder("utf-8",{fatal:!1}).decode(r);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const rl=Ex`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body, #root {
    width: 100vw;
    height: 100vh;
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
`,$r=Object.create(null);$r.open="0";$r.close="1";$r.ping="2";$r.pong="3";$r.message="4";$r.upgrade="5";$r.noop="6";const sl=Object.create(null);Object.keys($r).forEach(e=>{sl[$r[e]]=e});const Mu={type:"error",data:"parser error"},cm=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",um=typeof ArrayBuffer=="function",dm=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,rd=({type:e,data:r},i,l)=>cm&&r instanceof Blob?i?l(r):qf(r,l):um&&(r instanceof ArrayBuffer||dm(r))?i?l(r):qf(new Blob([r]),l):l($r[e]+(r||"")),qf=(e,r)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];r("b"+(l||""))},i.readAsDataURL(e)};function Yf(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let lu;function Ix(e,r){if(cm&&e.data instanceof Blob)return e.data.arrayBuffer().then(Yf).then(r);if(um&&(e.data instanceof ArrayBuffer||dm(e.data)))return r(Yf(e.data));rd(e,!1,i=>{lu||(lu=new TextEncoder),r(lu.encode(i))})}const Kf="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ri=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<Kf.length;e++)Ri[Kf.charCodeAt(e)]=e;const Rx=e=>{let r=e.length*.75,i=e.length,l,d=0,f,h,y,b;e[e.length-1]==="="&&(r--,e[e.length-2]==="="&&r--);const F=new ArrayBuffer(r),A=new Uint8Array(F);for(l=0;l<i;l+=4)f=Ri[e.charCodeAt(l)],h=Ri[e.charCodeAt(l+1)],y=Ri[e.charCodeAt(l+2)],b=Ri[e.charCodeAt(l+3)],A[d++]=f<<2|h>>4,A[d++]=(h&15)<<4|y>>2,A[d++]=(y&3)<<6|b&63;return F},Ax=typeof ArrayBuffer=="function",sd=(e,r)=>{if(typeof e!="string")return{type:"message",data:pm(e,r)};const i=e.charAt(0);return i==="b"?{type:"message",data:Tx(e.substring(1),r)}:sl[i]?e.length>1?{type:sl[i],data:e.substring(1)}:{type:sl[i]}:Mu},Tx=(e,r)=>{if(Ax){const i=Rx(e);return pm(i,r)}else return{base64:!0,data:e}},pm=(e,r)=>{switch(r){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},fm="",Px=(e,r)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((f,h)=>{rd(f,!1,y=>{l[h]=y,++d===i&&r(l.join(fm))})})},Mx=(e,r)=>{const i=e.split(fm),l=[];for(let d=0;d<i.length;d++){const f=sd(i[d],r);if(l.push(f),f.type==="error")break}return l};function zx(){return new TransformStream({transform(e,r){Ix(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const f=new DataView(d.buffer);f.setUint8(0,126),f.setUint16(1,l)}else{d=new Uint8Array(9);const f=new DataView(d.buffer);f.setUint8(0,127),f.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),r.enqueue(d),r.enqueue(i)})}})}let cu;function Fa(e){return e.reduce((r,i)=>r+i.length,0)}function Da(e,r){if(e[0].length===r)return e.shift();const i=new Uint8Array(r);let l=0;for(let d=0;d<r;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function Lx(e,r){cu||(cu=new TextDecoder);const i=[];let l=0,d=-1,f=!1;return new TransformStream({transform(h,y){for(i.push(h);;){if(l===0){if(Fa(i)<1)break;const b=Da(i,1);f=(b[0]&128)===128,d=b[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(Fa(i)<2)break;const b=Da(i,2);d=new DataView(b.buffer,b.byteOffset,b.length).getUint16(0),l=3}else if(l===2){if(Fa(i)<8)break;const b=Da(i,8),F=new DataView(b.buffer,b.byteOffset,b.length),A=F.getUint32(0);if(A>Math.pow(2,21)-1){y.enqueue(Mu);break}d=A*Math.pow(2,32)+F.getUint32(4),l=3}else{if(Fa(i)<d)break;const b=Da(i,d);y.enqueue(sd(f?b:cu.decode(b),r)),l=0}if(d===0||d>e){y.enqueue(Mu);break}}}})}const hm=4;function Rt(e){if(e)return Ox(e)}function Ox(e){for(var r in Rt.prototype)e[r]=Rt.prototype[r];return e}Rt.prototype.on=Rt.prototype.addEventListener=function(e,r){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(r),this};Rt.prototype.once=function(e,r){function i(){this.off(e,i),r.apply(this,arguments)}return i.fn=r,this.on(e,i),this};Rt.prototype.off=Rt.prototype.removeListener=Rt.prototype.removeAllListeners=Rt.prototype.removeEventListener=function(e,r){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===r||l.fn===r){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Rt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var r=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)r[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,r)}return this};Rt.prototype.emitReserved=Rt.prototype.emit;Rt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Rt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Sl=typeof Promise=="function"&&typeof Promise.resolve=="function"?r=>Promise.resolve().then(r):(r,i)=>i(r,0),qn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),Fx="arraybuffer";function mm(e,...r){return r.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const Dx=qn.setTimeout,Bx=qn.clearTimeout;function jl(e,r){r.useNativeTimers?(e.setTimeoutFn=Dx.bind(qn),e.clearTimeoutFn=Bx.bind(qn)):(e.setTimeoutFn=qn.setTimeout.bind(qn),e.clearTimeoutFn=qn.clearTimeout.bind(qn))}const Hx=1.33;function Ux(e){return typeof e=="string"?Wx(e):Math.ceil((e.byteLength||e.size)*Hx)}function Wx(e){let r=0,i=0;for(let l=0,d=e.length;l<d;l++)r=e.charCodeAt(l),r<128?i+=1:r<2048?i+=2:r<55296||r>=57344?i+=3:(l++,i+=4);return i}function gm(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Vx(e){let r="";for(let i in e)e.hasOwnProperty(i)&&(r.length&&(r+="&"),r+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return r}function Gx(e){let r={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let f=i[l].split("=");r[decodeURIComponent(f[0])]=decodeURIComponent(f[1])}return r}class qx extends Error{constructor(r,i,l){super(r),this.description=i,this.context=l,this.type="TransportError"}}class od extends Rt{constructor(r){super(),this.writable=!1,jl(this,r),this.opts=r,this.query=r.query,this.socket=r.socket,this.supportsBinary=!r.forceBase64}onError(r,i,l){return super.emitReserved("error",new qx(r,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(r){this.readyState==="open"&&this.write(r)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(r){const i=sd(r,this.socket.binaryType);this.onPacket(i)}onPacket(r){super.emitReserved("packet",r)}onClose(r){this.readyState="closed",super.emitReserved("close",r)}pause(r){}createUri(r,i={}){return r+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const r=this.opts.hostname;return r.indexOf(":")===-1?r:"["+r+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(r){const i=Vx(r);return i.length?"?"+i:""}}class Yx extends od{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(r){this.readyState="pausing";const i=()=>{this.readyState="paused",r()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(r){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};Mx(r,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const r=()=>{this.write([{type:"close"}])};this.readyState==="open"?r():this.once("open",r)}write(r){this.writable=!1,Px(r,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const r=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=gm()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(r,i)}}let xm=!1;try{xm=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Kx=xm;function Qx(){}class Xx extends Yx{constructor(r){if(super(r),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&r.hostname!==location.hostname||l!==r.port}}doWrite(r,i){const l=this.request({method:"POST",data:r});l.on("success",i),l.on("error",(d,f)=>{this.onError("xhr post error",d,f)})}doPoll(){const r=this.request();r.on("data",this.onData.bind(this)),r.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=r}}class Cr extends Rt{constructor(r,i,l){super(),this.createRequest=r,jl(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var r;const i=mm(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(r=this._opts.cookieJar)===null||r===void 0||r.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Cr.requestsCount++,Cr.requests[this._index]=this)}_onError(r){this.emitReserved("error",r,this._xhr),this._cleanup(!0)}_cleanup(r){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Qx,r)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Cr.requests[this._index],this._xhr=null}}_onLoad(){const r=this._xhr.responseText;r!==null&&(this.emitReserved("data",r),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Cr.requestsCount=0;Cr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Qf);else if(typeof addEventListener=="function"){const e="onpagehide"in qn?"pagehide":"unload";addEventListener(e,Qf,!1)}}function Qf(){for(let e in Cr.requests)Cr.requests.hasOwnProperty(e)&&Cr.requests[e].abort()}const Jx=(function(){const e=ym({xdomain:!1});return e&&e.responseType!==null})();class Zx extends Xx{constructor(r){super(r);const i=r&&r.forceBase64;this.supportsBinary=Jx&&!i}request(r={}){return Object.assign(r,{xd:this.xd},this.opts),new Cr(ym,this.uri(),r)}}function ym(e){const r=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!r||Kx))return new XMLHttpRequest}catch{}if(!r)try{return new qn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const bm=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class ey extends od{get name(){return"websocket"}doOpen(){const r=this.uri(),i=this.opts.protocols,l=bm?{}:mm(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(r,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=r=>this.onClose({description:"websocket connection closed",context:r}),this.ws.onmessage=r=>this.onData(r.data),this.ws.onerror=r=>this.onError("websocket error",r)}write(r){this.writable=!1;for(let i=0;i<r.length;i++){const l=r[i],d=i===r.length-1;rd(l,this.supportsBinary,f=>{try{this.doWrite(l,f)}catch{}d&&Sl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const r=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=gm()),this.supportsBinary||(i.b64=1),this.createUri(r,i)}}const uu=qn.WebSocket||qn.MozWebSocket;class ty extends ey{createSocket(r,i,l){return bm?new uu(r,i,l):i?new uu(r,i):new uu(r)}doWrite(r,i){this.ws.send(i)}}class ny extends od{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(r){return this.emitReserved("error",r)}this._transport.closed.then(()=>{this.onClose()}).catch(r=>{this.onError("webtransport error",r)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(r=>{const i=Lx(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=r.readable.pipeThrough(i).getReader(),d=zx();d.readable.pipeTo(r.writable),this._writer=d.writable.getWriter();const f=()=>{l.read().then(({done:y,value:b})=>{y||(this.onPacket(b),f())}).catch(y=>{})};f();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(r){this.writable=!1;for(let i=0;i<r.length;i++){const l=r[i],d=i===r.length-1;this._writer.write(l).then(()=>{d&&Sl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var r;(r=this._transport)===null||r===void 0||r.close()}}const ry={websocket:ty,webtransport:ny,polling:Zx},sy=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,oy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function zu(e){if(e.length>8e3)throw"URI too long";const r=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=sy.exec(e||""),f={},h=14;for(;h--;)f[oy[h]]=d[h]||"";return i!=-1&&l!=-1&&(f.source=r,f.host=f.host.substring(1,f.host.length-1).replace(/;/g,":"),f.authority=f.authority.replace("[","").replace("]","").replace(/;/g,":"),f.ipv6uri=!0),f.pathNames=iy(f,f.path),f.queryKey=ay(f,f.query),f}function iy(e,r){const i=/\/{2,9}/g,l=r.replace(i,"/").split("/");return(r.slice(0,1)=="/"||r.length===0)&&l.splice(0,1),r.slice(-1)=="/"&&l.splice(l.length-1,1),l}function ay(e,r){const i={};return r.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,f){d&&(i[d]=f)}),i}const Lu=typeof addEventListener=="function"&&typeof removeEventListener=="function",ol=[];Lu&&addEventListener("offline",()=>{ol.forEach(e=>e())},!1);let vm=class $o extends Rt{constructor(r,i={}){var l,d;if(super(),this.binaryType=Fx,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,r&&typeof r=="object"&&(i=r,r=null),r){const f=zu(r);i.hostname=f.host,i.secure=f.protocol==="https"||f.protocol==="wss",i.port=f.port,f.query&&(i.query=f.query)}else i.host&&(i.hostname=zu(i.host).host);if(jl(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(f=>{const h=f.prototype.name;this.transports.push(h),this._transportsByName[h]=f})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=ry),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Gx(this.opts.query)),Lu&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},ol.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(r){const i=Object.assign({},this.opts.query);i.EIO=hm,i.transport=r,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[r]);return new this._transportsByName[r](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const r=this.opts.rememberUpgrade&&$o.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(r);i.open(),this.setTransport(i)}setTransport(r){this.transport&&this.transport.removeAllListeners(),this.transport=r,r.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(r){let i=this.createTransport(r),l=!1;$o.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",D=>{if(!l)if(D.type==="pong"&&D.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;$o.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(A(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const B=new Error("probe error");B.transport=i.name,this.emitReserved("upgradeError",B)}}))};function f(){l||(l=!0,A(),i.close(),i=null)}const h=D=>{const B=new Error("probe error: "+D);B.transport=i.name,f(),this.emitReserved("upgradeError",B)};function y(){h("transport closed")}function b(){h("socket closed")}function F(D){i&&D.name!==i.name&&f()}const A=()=>{i.removeListener("open",d),i.removeListener("error",h),i.removeListener("close",y),this.off("close",b),this.off("upgrading",F)};i.once("open",d),i.once("error",h),i.once("close",y),this.once("close",b),this.once("upgrading",F),this._upgrades.indexOf("webtransport")!==-1&&r!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",$o.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let r=0;r<this._upgrades.length;r++)this._probe(this._upgrades[r])}_onPacket(r){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",r),this.emitReserved("heartbeat"),r.type){case"open":this.onHandshake(JSON.parse(r.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=r.data,this._onError(i);break;case"message":this.emitReserved("data",r.data),this.emitReserved("message",r.data);break}}onHandshake(r){this.emitReserved("handshake",r),this.id=r.sid,this.transport.query.sid=r.sid,this._upgrades=this._filterUpgrades(r.upgrades),this._pingInterval=r.pingInterval,this._pingTimeout=r.pingTimeout,this._maxPayload=r.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const r=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+r,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},r),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const r=this._getWritablePackets();this.transport.send(r),this._prevBufferLen=r.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=Ux(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const r=Date.now()>this._pingTimeoutTime;return r&&(this._pingTimeoutTime=0,Sl(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),r}write(r,i,l){return this._sendPacket("message",r,i,l),this}send(r,i,l){return this._sendPacket("message",r,i,l),this}_sendPacket(r,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const f={type:r,data:i,options:l};this.emitReserved("packetCreate",f),this.writeBuffer.push(f),d&&this.once("flush",d),this.flush()}close(){const r=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),r()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():r()}):this.upgrading?l():r()),this}_onError(r){if($o.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",r),this._onClose("transport error",r)}_onClose(r,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Lu&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=ol.indexOf(this._offlineEventListener);l!==-1&&ol.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",r,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(r){const i=[];for(let l=0;l<r.length;l++)~this.transports.indexOf(r[l])&&i.push(r[l]);return i}};vm.protocol=hm;function ly(e,r="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=zu(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const f=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+f+":"+l.port+r,l.href=l.protocol+"://"+f+(i&&i.port===l.port?"":":"+l.port),l}const cy=typeof ArrayBuffer=="function",uy=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,wm=Object.prototype.toString,dy=typeof Blob=="function"||typeof Blob<"u"&&wm.call(Blob)==="[object BlobConstructor]",py=typeof File=="function"||typeof File<"u"&&wm.call(File)==="[object FileConstructor]";function id(e){return cy&&(e instanceof ArrayBuffer||uy(e))||dy&&e instanceof Blob||py&&e instanceof File}function il(e,r){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(il(e[i]))return!0;return!1}if(id(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return il(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&il(e[i]))return!0;return!1}function fy(e){const r=[],i=e.data,l=e;return l.data=al(i,r),l.attachments=r.length,{packet:l,buffers:r}}function al(e,r,i){if(!e)return e;if(id(e)){const l={_placeholder:!0,num:r.length};return r.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=al(e[d],r);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return al(e.toJSON(),r,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=al(e[d],r));return l}return e}function hy(e,r){return e.data=Ou(e.data,r),delete e.attachments,e}function Ou(e,r){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<r.length)return r[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=Ou(e[i],r);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=Ou(e[i],r));return e}const my=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Ke;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(Ke||(Ke={}));class gy{constructor(r){this.replacer=r}encode(r){return(r.type===Ke.EVENT||r.type===Ke.ACK)&&il(r)?this.encodeAsBinary({type:r.type===Ke.EVENT?Ke.BINARY_EVENT:Ke.BINARY_ACK,nsp:r.nsp,data:r.data,id:r.id}):[this.encodeAsString(r)]}encodeAsString(r){let i=""+r.type;return(r.type===Ke.BINARY_EVENT||r.type===Ke.BINARY_ACK)&&(i+=r.attachments+"-"),r.nsp&&r.nsp!=="/"&&(i+=r.nsp+","),r.id!=null&&(i+=r.id),r.data!=null&&(i+=JSON.stringify(r.data,this.replacer)),i}encodeAsBinary(r){const i=fy(r),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class ad extends Rt{constructor(r){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof r=="function"?{reviver:r}:r)}add(r){let i;if(typeof r=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(r);const l=i.type===Ke.BINARY_EVENT;l||i.type===Ke.BINARY_ACK?(i.type=l?Ke.EVENT:Ke.ACK,this.reconstructor=new xy(i)):super.emitReserved("decoded",i)}else if(id(r)||r.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(r),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+r)}decodeString(r){let i=0;const l={type:Number(r.charAt(0))};if(Ke[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Ke.BINARY_EVENT||l.type===Ke.BINARY_ACK){const f=i+1;for(;r.charAt(++i)!=="-"&&i!=r.length;);const h=r.substring(f,i);if(h!=Number(h)||r.charAt(i)!=="-")throw new Error("Illegal attachments");const y=Number(h);if(!yy(y)||y<1)throw new Error("Illegal attachments");if(y>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=y}if(r.charAt(i+1)==="/"){const f=i+1;for(;++i&&!(r.charAt(i)===","||i===r.length););l.nsp=r.substring(f,i)}else l.nsp="/";const d=r.charAt(i+1);if(d!==""&&Number(d)==d){const f=i+1;for(;++i;){const h=r.charAt(i);if(h==null||Number(h)!=h){--i;break}if(i===r.length)break}l.id=Number(r.substring(f,i+1))}if(r.charAt(++i)){const f=this.tryParse(r.substr(i));if(ad.isPayloadValid(l.type,f))l.data=f;else throw new Error("invalid payload")}return l}tryParse(r){try{return JSON.parse(r,this.opts.reviver)}catch{return!1}}static isPayloadValid(r,i){switch(r){case Ke.CONNECT:return Xf(i);case Ke.DISCONNECT:return i===void 0;case Ke.CONNECT_ERROR:return typeof i=="string"||Xf(i);case Ke.EVENT:case Ke.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&my.indexOf(i[0])===-1);case Ke.ACK:case Ke.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class xy{constructor(r){this.packet=r,this.buffers=[],this.reconPack=r}takeBinaryData(r){if(this.buffers.push(r),this.buffers.length===this.reconPack.attachments){const i=hy(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const yy=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function Xf(e){return Object.prototype.toString.call(e)==="[object Object]"}const by=Object.freeze(Object.defineProperty({__proto__:null,Decoder:ad,Encoder:gy,get PacketType(){return Ke}},Symbol.toStringTag,{value:"Module"}));function lr(e,r,i){return e.on(r,i),function(){e.off(r,i)}}const vy=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Sm extends Rt{constructor(r,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=r,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const r=this.io;this.subs=[lr(r,"open",this.onopen.bind(this)),lr(r,"packet",this.onpacket.bind(this)),lr(r,"error",this.onerror.bind(this)),lr(r,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...r){return r.unshift("message"),this.emit.apply(this,r),this}emit(r,...i){var l,d,f;if(vy.hasOwnProperty(r))throw new Error('"'+r.toString()+'" is a reserved event name');if(i.unshift(r),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const h={type:Ke.EVENT,data:i};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const A=this.ids++,D=i.pop();this._registerAckCallback(A,D),h.id=A}const y=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,b=this.connected&&!(!((f=this.io.engine)===null||f===void 0)&&f._hasPingExpired());return this.flags.volatile&&!y||(b?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(r,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[r]=i;return}const f=this.io.setTimeoutFn(()=>{delete this.acks[r];for(let y=0;y<this.sendBuffer.length;y++)this.sendBuffer[y].id===r&&this.sendBuffer.splice(y,1);i.call(this,new Error("operation has timed out"))},d),h=(...y)=>{this.io.clearTimeoutFn(f),i.apply(this,y)};h.withError=!0,this.acks[r]=h}emitWithAck(r,...i){return new Promise((l,d)=>{const f=(h,y)=>h?d(h):l(y);f.withError=!0,i.push(f),this.emit(r,...i)})}_addToQueue(r){let i;typeof r[r.length-1]=="function"&&(i=r.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:r,flags:Object.assign({fromQueue:!0},this.flags)};r.push((d,...f)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...f)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(r=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!r||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(r){r.nsp=this.nsp,this.io._packet(r)}onopen(){typeof this.auth=="function"?this.auth(r=>{this._sendConnectPacket(r)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(r){this.packet({type:Ke.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},r):r})}onerror(r){this.connected||this.emitReserved("connect_error",r)}onclose(r,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",r,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(r=>{if(!this.sendBuffer.some(l=>String(l.id)===r)){const l=this.acks[r];delete this.acks[r],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(r){if(r.nsp===this.nsp)switch(r.type){case Ke.CONNECT:r.data&&r.data.sid?this.onconnect(r.data.sid,r.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Ke.EVENT:case Ke.BINARY_EVENT:this.onevent(r);break;case Ke.ACK:case Ke.BINARY_ACK:this.onack(r);break;case Ke.DISCONNECT:this.ondisconnect();break;case Ke.CONNECT_ERROR:this.destroy();const l=new Error(r.data.message);l.data=r.data.data,this.emitReserved("connect_error",l);break}}onevent(r){const i=r.data||[];r.id!=null&&i.push(this.ack(r.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(r){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,r)}super.emit.apply(this,r),this._pid&&r.length&&typeof r[r.length-1]=="string"&&(this._lastOffset=r[r.length-1])}ack(r){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:Ke.ACK,id:r,data:d}))}}onack(r){const i=this.acks[r.id];typeof i=="function"&&(delete this.acks[r.id],i.withError&&r.data.unshift(null),i.apply(this,r.data))}onconnect(r,i){this.id=r,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(r=>this.emitEvent(r)),this.receiveBuffer=[],this.sendBuffer.forEach(r=>{this.notifyOutgoingListeners(r),this.packet(r)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(r=>r()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Ke.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(r){return this.flags.compress=r,this}get volatile(){return this.flags.volatile=!0,this}timeout(r){return this.flags.timeout=r,this}onAny(r){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(r),this}prependAny(r){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(r),this}offAny(r){if(!this._anyListeners)return this;if(r){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(r===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(r){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(r),this}prependAnyOutgoing(r){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(r),this}offAnyOutgoing(r){if(!this._anyOutgoingListeners)return this;if(r){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(r===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(r){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,r.data)}}}function Fo(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}Fo.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var r=Math.random(),i=Math.floor(r*this.jitter*e);e=(Math.floor(r*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};Fo.prototype.reset=function(){this.attempts=0};Fo.prototype.setMin=function(e){this.ms=e};Fo.prototype.setMax=function(e){this.max=e};Fo.prototype.setJitter=function(e){this.jitter=e};class Fu extends Rt{constructor(r,i){var l;super(),this.nsps={},this.subs=[],r&&typeof r=="object"&&(i=r,r=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,jl(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new Fo({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=r;const d=i.parser||by;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(r){return arguments.length?(this._reconnection=!!r,r||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(r){return r===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=r,this)}reconnectionDelay(r){var i;return r===void 0?this._reconnectionDelay:(this._reconnectionDelay=r,(i=this.backoff)===null||i===void 0||i.setMin(r),this)}randomizationFactor(r){var i;return r===void 0?this._randomizationFactor:(this._randomizationFactor=r,(i=this.backoff)===null||i===void 0||i.setJitter(r),this)}reconnectionDelayMax(r){var i;return r===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=r,(i=this.backoff)===null||i===void 0||i.setMax(r),this)}timeout(r){return arguments.length?(this._timeout=r,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(r){if(~this._readyState.indexOf("open"))return this;this.engine=new vm(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=lr(i,"open",function(){l.onopen(),r&&r()}),f=y=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",y),r?r(y):this.maybeReconnectOnOpen()},h=lr(i,"error",f);if(this._timeout!==!1){const y=this._timeout,b=this.setTimeoutFn(()=>{d(),f(new Error("timeout")),i.close()},y);this.opts.autoUnref&&b.unref(),this.subs.push(()=>{this.clearTimeoutFn(b)})}return this.subs.push(d),this.subs.push(h),this}connect(r){return this.open(r)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const r=this.engine;this.subs.push(lr(r,"ping",this.onping.bind(this)),lr(r,"data",this.ondata.bind(this)),lr(r,"error",this.onerror.bind(this)),lr(r,"close",this.onclose.bind(this)),lr(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(r){try{this.decoder.add(r)}catch(i){this.onclose("parse error",i)}}ondecoded(r){Sl(()=>{this.emitReserved("packet",r)},this.setTimeoutFn)}onerror(r){this.emitReserved("error",r)}socket(r,i){let l=this.nsps[r];return l?this._autoConnect&&!l.active&&l.connect():(l=new Sm(this,r,i),this.nsps[r]=l),l}_destroy(r){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(r){const i=this.encoder.encode(r);for(let l=0;l<i.length;l++)this.engine.write(i[l],r.options)}cleanup(){this.subs.forEach(r=>r()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(r,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",r,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const r=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{r.skipReconnect||(this.emitReserved("reconnect_attempt",r.backoff.attempts),!r.skipReconnect&&r.open(d=>{d?(r._reconnecting=!1,r.reconnect(),this.emitReserved("reconnect_error",d)):r.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const r=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",r)}}const bi={};function ll(e,r){typeof e=="object"&&(r=e,e=void 0),r=r||{};const i=ly(e,r.path||"/socket.io"),l=i.source,d=i.id,f=i.path,h=bi[d]&&f in bi[d].nsps,y=r.forceNew||r["force new connection"]||r.multiplex===!1||h;let b;return y?b=new Fu(l,r):(bi[d]||(bi[d]=new Fu(l,r)),b=bi[d]),i.query&&!r.query&&(r.query=i.queryKey),b.socket(i.path,r)}Object.assign(ll,{Manager:Fu,Socket:Sm,io:ll,connect:ll});const Du="";async function fe(e,{method:r="GET",token:i,body:l,headers:d={}}={}){const f=await fetch(`${Du}${e}`,{method:r,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await f.json().catch(()=>({}));if(!f.ok){const y=new Error(h.error||`Falha na requisição (${f.status})`);throw y.status=f.status,y}return h}const Oe={login(e,r){return fe("/api/auth/login",{method:"POST",body:{email:e,password:r}})},getMe(e){return fe("/api/auth/me",{token:e})},logout(e){return e?fe("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:r,newPassword:i}){return fe("/api/auth/change-password",{method:"POST",token:e,body:{current_password:r,new_password:i}})},getUsers(e){return fe("/api/users",{token:e})},createUser(e,{name:r,email:i,password:l,role:d}){return fe("/api/users",{method:"POST",token:e,body:{name:r,email:i,password:l,role:d}})},updateUser(e,r,i){return fe(`/api/users/${r}`,{method:"PUT",token:e,body:i})},deleteUser(e,r){return fe(`/api/users/${r}`,{method:"DELETE",token:e})},getAuditLogs(e){return fe("/api/audit-logs",{token:e})},getInventoryChanges(e,{machineId:r,limit:i=120}={}){const l=new URLSearchParams;r&&l.set("machine_id",r),i&&l.set("limit",i);const d=l.toString();return fe(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},async downloadAgentInstaller(e){const r=await fetch(`${Du}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!r.ok){const f=await r.json().catch(()=>({})),h=new Error(f.error||`Falha ao baixar instalador (${r.status})`);throw h.status=r.status,h}const i=await r.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,r,i=!0,l=""){return fe(`/api/machines/${r}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return fe("/api/units",{token:e})},createUnit(e,r){return fe("/api/units",{method:"POST",token:e,body:r})},updateUnit(e,r,i){return fe(`/api/units/${r}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,r){return fe(`/api/units/${r}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,r,{floorLevel:i=null}={}){return fe(`/api/units/${r}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,r,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return fe(`/api/units/${r}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,r,i){return fe(`/api/units/${r}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,r,i){return fe(`/api/sectors/${r}`,{method:"PUT",token:e,body:i})},deleteSector(e,r,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return fe(`/api/sectors/${r}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:r,status:i}={}){const l=new URLSearchParams;r&&l.set("unit_id",r),i&&l.set("status",i);const d=l.toString();return fe(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,r){return fe(`/api/machines/${r}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,r){return fe(`/api/machines/${r}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,r){return fe(`/api/machines/${r}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return fe("/api/agent/version")},updateMachineAgent(e,r){return fe(`/api/machines/${r}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return fe("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:r,unitId:i,neighborhood:l,q:d,sort:f,limit:h}={}){const y=new URLSearchParams;r&&r!=="ALL"&&y.set("filter",r),i&&y.set("unit_id",String(i)),l&&y.set("neighborhood",l),d&&y.set("q",d),f&&y.set("sort",f),h&&y.set("limit",String(h));const b=y.toString();return fe(`/api/messages/inbox${b?`?${b}`:""}`,{token:e})},getMachineMessages(e,r){return fe(`/api/machines/${r}/messages`,{token:e})},sendMachineMessage(e,r,i){return fe(`/api/machines/${r}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,r){return fe(`/api/machines/${r}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,r,{unitId:i,sectorId:l}){return fe(`/api/machines/${r}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return fe("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,r,i){const l=new URLSearchParams;r&&l.set("unit_id",r),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return fe(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:r,taskCode:i,parameters:l,reason:d}){return fe("/api/command",{method:"POST",token:e,body:{machine_id:r,task_code:i,parameters:l,reason:d}})},getAlerts(e){return fe("/api/alerts",{token:e})},getPolicyCatalog(e){return fe("/api/policies/catalog",{token:e})},createPolicyCategory(e,r){return fe("/api/policies/categories",{method:"POST",token:e,body:r})},updatePolicyCategory(e,r,i){return fe(`/api/policies/categories/${encodeURIComponent(r)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,r){return fe(`/api/policies/categories/${encodeURIComponent(r)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,r){return fe(`/api/policies/categories/${encodeURIComponent(r)}`,{method:"DELETE",token:e})},getPolicies(e){return fe("/api/policies",{token:e})},createPolicy(e,r){return fe("/api/policies",{method:"POST",token:e,body:r})},updatePolicy(e,r,i){return fe(`/api/policies/${r}`,{method:"PUT",token:e,body:i})},deletePolicy(e,r){return fe(`/api/policies/${r}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,r){return fe(`/api/machines/${r}/effective-policy`,{token:e})},getRemoteConfig(e){return fe("/api/remote/config",{token:e})},updateRemoteConfig(e,r){return fe("/api/remote/config",{method:"PUT",token:e,body:r})},async downloadTechnicianSetupScript(e){const r=await fetch(`${Du}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!r.ok){const h=await r.json().catch(()=>({})),y=new Error(h.error||`Falha ao baixar script (${r.status})`);throw y.status=r.status,y}const i=await r.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),f=document.createElement("a");return f.href=d,f.download="pulso-remote-setup.cmd",document.body.appendChild(f),f.click(),f.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:r,limit:i=40}={}){const l=new URLSearchParams;r&&l.set("machine_id",String(r)),i&&l.set("limit",String(i));const d=l.toString();return fe(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,r){return fe(`/api/machines/${r}/remote-status`,{token:e})},startRemoteSession(e,r,{reason:i=""}={}){return fe(`/api/machines/${r}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,r){return fe(`/api/remote/sessions/${encodeURIComponent(r)}/end`,{method:"POST",token:e})},getNetworkDevices(e,{unitId:r,type:i,status:l,search:d}={}){const f=new URLSearchParams;r&&f.set("unitId",String(r)),i&&i!=="ALL"&&f.set("type",i),l&&l!=="ALL"&&f.set("status",l),d&&f.set("search",d);const h=f.toString()?`?${f.toString()}`:"";return fe(`/api/network/devices${h}`,{token:e})},getNetworkDeviceDetail(e,r,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return fe(`/api/network/devices/${r}${l}`,{token:e})},getNetworkDevicePrintAudit(e,r,i=30){return fe(`/api/network/devices/${r}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,r){return fe("/api/network/devices",{method:"POST",token:e,body:r})},updateNetworkDevice(e,r,i){return fe(`/api/network/devices/${r}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,r){return fe(`/api/network/devices/${r}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,r){return fe(`/api/network/devices/${r}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,r){return fe(`/api/network/units/${r}/probe`,{token:e})},updateUnitProbeSettings(e,r,i){return fe(`/api/network/units/${r}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,r){return fe(`/api/network/units/${r}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,r,i={}){return fe(`/api/network/units/${r}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:r,deviceId:i,status:l,limit:d}={}){const f=new URLSearchParams;r&&f.set("unitId",String(r)),i&&f.set("deviceId",String(i)),l&&f.set("status",l),d&&f.set("limit",String(d));const h=f.toString()?`?${f.toString()}`:"";return fe(`/api/network/alerts${h}`,{token:e})},acknowledgeNetworkAlert(e,r){return fe(`/api/network/alerts/${r}/ack`,{method:"POST",token:e})},getEnergyOverview(e,{days:r=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(r)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),fe(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,r,i=30){return fe(`/api/energy/machines/${r}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return fe("/api/energy/settings",{token:e})},updateEnergySettings(e,r){return fe("/api/energy/settings",{method:"PUT",token:e,body:r})},updateUnitEnergySettings(e,r,i){return fe(`/api/energy/units/${r}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,r,i){return fe(`/api/energy/machines/${r}/calibration`,{method:"PUT",token:e,body:i})},updateNetworkDeviceEnergyCalibration(e,r,i){return fe(`/api/energy/network-devices/${r}/calibration`,{method:"PUT",token:e,body:i})},simulateAgentHeartbeat({agentUuid:e,agentToken:r,inventory:i,metrics:l}){return fe("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":r},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function wy(e,r={}){const l=ll("/dashboard",{auth:{token:e},reconnection:!0});return r.onMachineUpdated&&l.on("machine:updated",r.onMachineUpdated),r.onMachineDeleted&&l.on("machine:deleted",r.onMachineDeleted),r.onAlertTriggered&&l.on("alert:triggered",r.onAlertTriggered),r.onTaskUpdated&&l.on("task:updated",r.onTaskUpdated),r.onAgentMessage&&l.on("agent:message",r.onAgentMessage),r.onAgentMessagesAck&&l.on("agent:messages_ack",r.onAgentMessagesAck),r.onAgentMessagesDelivered&&l.on("agent:messages_delivered",r.onAgentMessagesDelivered),r.onUnitsUpdated&&l.on("units:updated",r.onUnitsUpdated),r.onAuditCreated&&l.on("audit:created",r.onAuditCreated),r.onPoliciesUpdated&&l.on("policies:updated",r.onPoliciesUpdated),r.onPolicyMachineSynced&&l.on("policy:machine_synced",r.onPolicyMachineSynced),r.onRemoteConfigUpdated&&l.on("remote:config_updated",r.onRemoteConfigUpdated),r.onRemoteSessionUpdated&&l.on("remote:session_updated",r.onRemoteSessionUpdated),r.onRemoteMachineUpdated&&l.on("remote:machine_updated",r.onRemoteMachineUpdated),r.onNetworkDeviceUpdated&&l.on("network:device_updated",r.onNetworkDeviceUpdated),r.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",r.onNetworkDiscoveryCompleted),r.onNetworkAlert&&l.on("network:alert",r.onNetworkAlert),r.onNetworkProbeUpdated&&l.on("network:probe_updated",r.onNetworkProbeUpdated),r.onNetworkPrintUpdated&&l.on("network:print_updated",r.onNetworkPrintUpdated),r.onEnergyUpdated&&l.on("energy:updated",r.onEnergyUpdated),r.onConnect&&l.on("connect",r.onConnect),r.onDisconnect&&l.on("disconnect",r.onDisconnect),l}function $e({size:e=15,strokeWidth:r=1.65,children:i,...l}){return s.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Bu({size:e=24}){return s.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[s.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),s.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Jf(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M12 5v14M5 12h14"})})}function Hu(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 20h9"}),s.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function hl(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M8 6V4h8v2"}),s.jsx("path",{d:"M19 6l-1 14H6L5 6"}),s.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Hs(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function cl(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M6 9l6 6 6-6"})})}function ld(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M15 18l-6-6 6-6"})})}function Uu(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M9 18l6-6-6-6"})})}function Zf(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),s.jsx("path",{d:"M3 3v5h5"})]})}function Sy(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 3v12"}),s.jsx("path",{d:"M7 10l5 5 5-5"}),s.jsx("path",{d:"M5 20h14"})]})}function jm(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 16V7"}),s.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),s.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function jy(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),s.jsx("path",{d:"M16 17l5-5-5-5"}),s.jsx("path",{d:"M21 12H9"})]})}function km(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"11",cy:"11",r:"7"}),s.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function ky(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"7"}),s.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function bs(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M6 9V3h12v6"}),s.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),s.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function ml(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),s.jsx("path",{d:"M3 3v5h5"}),s.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),s.jsx("path",{d:"M21 21v-5h-5"})]})}function kl(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Ny(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M4 17l6-6-6-6"}),s.jsx("path",{d:"M12 19h8"})]})}function _y(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M22 2L11 13"}),s.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function Gs(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),s.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Ey(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),s.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),s.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function Cy(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),s.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function $y(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M9 4v16"})]})}function Nm(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function _m(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),s.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),s.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),s.jsx("path",{d:"M2 2l20 20"})]})}function cd(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),s.jsx("path",{d:"M9 12l2 2 4-4"})]})}function ul(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),s.jsx("path",{d:"M8 21h8M12 17v4"})]})}function Io(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),s.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Gn(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M20 6L9 17l-5-5"})})}function gl(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),s.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Ai(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function gs(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 2v10"}),s.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function ud(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M22 12H2"}),s.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),s.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),s.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Em(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),s.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),s.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function Iy(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),s.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),s.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Cm(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),s.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function vs(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M12 7v5l3 2"})]})}function Ry(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),s.jsx("path",{d:"M9 4v14M15 6v14"})]})}function Ay(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),s.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),s.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function Ty(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),s.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Py(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"3"}),s.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Mv(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"9",cy:"7",r:"4"}),s.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),s.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function My(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),s.jsx("path",{d:"M21 2l-9.6 9.6"}),s.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function zy(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function zv(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),s.jsx("path",{d:"M9 21v-4h6v4"}),s.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function Ly(e){return s.jsxs($e,{...e,children:[s.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),s.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function eh(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function Oy(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Ba(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),s.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Lv(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),s.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Ov(e){return s.jsx($e,{...e,children:s.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Fv(e){return s.jsxs($e,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"4"}),s.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function Dv(e){return s.jsx($e,{...e,children:s.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function th(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),s.jsx("path",{d:"M2 20h20"}),s.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),s.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Fy(e){return s.jsxs($e,{...e,children:[s.jsx("path",{d:"M18 6L7 17l-5-5"}),s.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function Bv(e){return s.jsxs($e,{...e,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),s.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Hv(e){return s.jsxs($e,{...e,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function Uv(e){return s.jsxs($e,{...e,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M15 4v16"})]})}const Dy=Bi`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,By=_.div`
  min-height: 100vh;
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
`,Hy=_.section`
  background: ${({theme:e})=>e.colors.bgCanvas};
  padding: 36px 52px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  min-width: 0;

  @media (max-width: 1180px) {
    padding: 32px 36px;
  }

  @media (max-width: 960px) {
    display: none;
  }
`,Uy=_.header`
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
`,Wy=_.div`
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
`,Vy=_.div`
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
`,Gy=_.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,qy=_.div`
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
`,Yy=_.svg`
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
    animation: ${Dy} 3.2s linear infinite;
  }
`,Ky=_.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,du=_.div`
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
`,Qy=_.div`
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
`,Xy=_.main`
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
`,Jy=_.header`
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
`,Zy=_.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,e1=_.div`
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
`,t1=_.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,nh=_.div`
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
`,n1=_.button`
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
`,r1=_.div`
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
`;const s1=_.footer`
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
`;function o1({onAuthenticated:e,sessionNotice:r=""}){const[i,l]=j.useState(""),[d,f]=j.useState(""),[h,y]=j.useState(!1),[b,F]=j.useState(!1),[A,D]=j.useState(""),[B,ae]=j.useState("checking"),le=!1;j.useEffect(()=>{let U=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(I=>I.ok?I.json():Promise.reject(new Error("HTTP"))).then(I=>{U&&ae((I==null?void 0:I.status)==="ok"?"ok":"down")}).catch(()=>{U&&ae("down")}),()=>{U=!1,E.abort()}},[]);async function se(U){U.preventDefault(),D("");const E=i.trim();if(!E||!d){D("Informe seu e-mail e senha para continuar.");return}F(!0);try{await e(E,d)}catch(I){D((I==null?void 0:I.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{F(!1)}}const O=B==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:B==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return s.jsxs(By,{children:[s.jsxs(Hy,{"aria-label":"Visão geral do Pulso RMM",children:[s.jsxs(Uy,{children:[s.jsxs("div",{className:"brand-left",children:[s.jsx(Bu,{size:28}),s.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),s.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),s.jsxs(Wy,{children:[s.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",s.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),s.jsxs(Vy,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[s.jsxs("div",{className:"topo-head",children:[s.jsx("span",{children:"Arquitetura de comunicação autenticada"}),s.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),s.jsxs(Gy,{children:[s.jsxs(qy,{children:[s.jsx("span",{className:"hub-icon",children:s.jsx(cd,{size:17})}),s.jsx("div",{className:"hub-title",children:"Central TI"}),s.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),s.jsxs(Yy,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),s.jsxs(Ky,{children:[s.jsxs(du,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(ul,{size:14})}),s.jsx("span",{children:"Recepção"})]}),s.jsx("span",{className:"ep-tag",children:"REC"})]}),s.jsxs(du,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(ul,{size:14})}),s.jsx("span",{children:"Consultórios"})]}),s.jsx("span",{className:"ep-tag",children:"CONS"})]}),s.jsxs(du,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(ul,{size:14})}),s.jsx("span",{children:"Farmácia"})]}),s.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),s.jsxs(Qy,{children:[s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Telemetria contínua"}),s.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Manutenção homologada"}),s.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),s.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),s.jsxs(Xy,{"aria-label":"Autenticação do painel Pulso RMM",children:[s.jsxs(Jy,{children:[s.jsx(Bu,{size:28}),s.jsxs("div",{children:[s.jsx("div",{className:"m-title",children:"Pulso RMM"}),s.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),s.jsxs(Zy,{children:[s.jsxs(e1,{children:[s.jsx("h2",{children:"Entrar no painel"}),s.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(A||r)&&s.jsxs(r1,{role:"alert",children:[s.jsx("span",{className:"err-icon",children:s.jsx(Gs,{size:16})}),s.jsx("span",{children:A||r})]}),s.jsxs(t1,{onSubmit:se,noValidate:!0,children:[s.jsxs(nh,{children:[s.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),s.jsx("div",{className:"input-box",children:s.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:U=>l(U.target.value),disabled:b,required:!0})})]}),s.jsxs(nh,{$hasToggle:!0,children:[s.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),s.jsxs("div",{className:"input-box",children:[s.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:U=>f(U.target.value),disabled:b,required:!0}),s.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>y(U=>!U),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:b,children:h?s.jsx(_m,{size:17}):s.jsx(Nm,{size:17})})]})]}),s.jsx(n1,{type:"submit",disabled:b,children:b?"Validando credenciais...":"Entrar no painel"})]}),le]}),s.jsxs(s1,{children:[s.jsxs("div",{className:"health-row",children:[s.jsx("span",{className:"health-dot",style:{background:O.color}}),s.jsx("span",{children:O.label})]}),s.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const rh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],i1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:kl},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Em},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:ud},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:Iy},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:bs},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Cm},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:ml},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:jm},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:bs},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:gs}};function vi(e){const r=i1[e==null?void 0:e.code];return r||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:ge((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:ge((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Ny}}const a1=Bi`
  from { opacity: 0; }
  to { opacity: 1; }
`,l1=Bi`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,dd=Bi`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,c1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function sh(e){const r=String(e||"2.3.0").trim(),i=r.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${r}`}function Ha(e,r=80,i=92){return e>=i?he.colors.status.CRITICAL:e>=r?he.colors.status.WARNING:he.colors.textPrimary}function Ua(e,r=80,i=92,l=he.colors.brandPrimary){return e>=i?he.colors.status.CRITICAL:e>=r?he.colors.status.WARNING:l}const oh=_.aside`
  width: ${({$collapsed:e})=>e?"296px":"436px"};
  max-height: 100%;
  min-height: 0;
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.lg};
  box-shadow: ${({theme:e})=>e.shadows.sm};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  pointer-events: auto;
  transition: width 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (max-width: 1120px) {
    width: ${({$collapsed:e})=>e?"268px":"384px"};
  }
`,ih=_.header`
  flex-shrink: 0;
  padding: 11px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,u1=_.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,d1=_.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,ah=_.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,lh=_.span`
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
`,p1=_.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,fs=_.button`
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: ${({$danger:e,$active:r,theme:i})=>e?i.colors.status.CRITICAL:r?i.colors.brandPrimary:i.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({$danger:e,theme:r})=>e?"rgba(200, 30, 30, 0.08)":r.colors.bgSurfaceHover};
    color: ${({$danger:e,theme:r})=>e?r.colors.status.CRITICAL:r.colors.textPrimary};
  }

  &:active {
    transform: scale(0.95);
  }
`,ch=_.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;
`,uh=_.div`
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
`,f1=_.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid
    ${({$open:e,theme:r})=>e?"rgba(45, 106, 79, 0.3)":r.colors.borderSubtle};
  background: ${({$open:e,theme:r})=>e?r.colors.brandPrimarySubtle:"transparent"};
  color: ${({$open:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textSecondary};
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
`,h1=_.select`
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
`,m1=_.div`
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
`,g1=_.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,pu=_.button`
  position: relative;
  height: 34px;
  padding: 0 2px;
  border: none;
  background: transparent;
  color: ${({$active:e,theme:r})=>e?r.colors.textPrimary:r.colors.textSecondary};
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
    background: ${({$active:e,theme:r})=>e?r.colors.brandPrimary:"transparent"};
    transition: background 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .tab-count {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.66rem;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${({$active:e,$highlight:r})=>e||r?"rgba(45, 106, 79, 0.11)":"rgba(30, 36, 32, 0.06)"};
    color: ${({$active:e,$highlight:r,theme:i})=>e||r?i.colors.brandPrimary:i.colors.textSecondary};
  }
`,x1=_.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,fu=_.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,y1=_.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,Wa=_.div`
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
`,b1=_.div`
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
`,v1=_.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,hs=_.div`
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
`,hu=_.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 5px;
  margin: -2px -5px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: ${({$copied:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textPrimary};
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  .copy-ico {
    display: inline-flex;
    color: ${({$copied:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textMuted};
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
`,w1=_.div`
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
`,S1=_.button`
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
`,dh=_.div`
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
`,j1=_.div`
  border: 1px solid ${({$active:e,theme:r})=>e?"rgba(37, 99, 235, 0.36)":r.colors.borderSubtle};
  background: ${({$active:e,theme:r})=>e?"rgba(37, 99, 235, 0.04)":r.colors.bgSurfaceSubtle};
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
`,k1=_.div`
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
`,N1=_.div`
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
`,_1=_.div`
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
`,E1=_.div`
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
`,C1=_.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,ph=_.button`
  height: 25px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid
    ${({$active:e,theme:r})=>e?"rgba(45, 106, 79, 0.28)":r.colors.borderSubtle};
  background: ${({$active:e,theme:r})=>e?r.colors.brandPrimarySubtle:r.colors.bgSurface};
  color: ${({$active:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease;

  &:hover {
    color: ${({$active:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textPrimary};
    border-color: ${({$active:e,theme:r})=>e?"rgba(45, 106, 79, 0.35)":r.colors.borderStrong};
  }
`,$1=_.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,I1=_.div`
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
`,R1=_.div`
  display: flex;
  flex-direction: column;
`,A1=_.button`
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
  color: ${({disabled:e,theme:r})=>e?r.colors.textMuted:r.colors.textPrimary};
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
    background: ${({$risk:e,theme:r})=>e==="HIGH"?"rgba(200, 30, 30, 0.12)":e==="MEDIUM"?"rgba(180, 83, 9, 0.12)":r.colors.brandPrimarySubtle};
    color: ${({$risk:e,theme:r})=>e==="HIGH"?r.colors.status.CRITICAL:e==="MEDIUM"?r.colors.status.WARNING:r.colors.brandPrimary};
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
    background: ${({$risk:e,theme:r})=>e==="HIGH"?"rgba(200, 30, 30, 0.07)":e==="MEDIUM"?"rgba(180, 83, 9, 0.07)":r.colors.bgSurfaceSubtle};
    color: ${({$risk:e,theme:r})=>e==="HIGH"?r.colors.status.CRITICAL:e==="MEDIUM"?r.colors.status.WARNING:r.colors.textSecondary};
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
    color: ${({$risk:e,theme:r})=>e==="HIGH"?r.colors.status.CRITICAL:r.colors.status.WARNING};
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
      animation: ${dd} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,T1=_.div`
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
    animation: ${({$pulsing:e})=>e?dd:"none"} 1.2s ease-in-out infinite;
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
`,P1=_.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,M1=_.div`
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
`,z1=_.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,L1=_.div`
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
    color: ${({$fromTi:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textPrimary};
  }

  .cb-time {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-size: 0.64rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }
`,O1=_.form`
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
`,wi=_.div`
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
  animation: ${a1} 160ms ease-out;
`,Si=_.div`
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
  animation: ${l1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ji=_.div`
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
`,ki=_.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:r})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":r.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:r})=>e==="danger"?r.colors.status.CRITICAL:e==="warning"?r.colors.status.WARNING:r.colors.brandPrimary};
`,F1=_.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,mu=_.li`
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
    background: ${({$state:e,theme:r})=>e==="done"?r.colors.brandPrimary:e==="error"?r.colors.status.CRITICAL:e==="active"?"rgba(45, 106, 79, 0.15)":"rgba(30, 36, 32, 0.08)"};
    color: ${({$state:e,theme:r})=>e==="done"||e==="error"?"#FFFFFF":e==="active"?r.colors.brandPrimary:r.colors.textMuted};
    animation: ${({$state:e})=>e==="active"?dd:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:r})=>e==="error"?r.colors.status.CRITICAL:e==="pending"?r.colors.textMuted:r.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,gu=_.div`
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
`,fh=_.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-left: 3px solid
    ${({$tone:e,theme:r})=>e==="danger"?r.colors.status.CRITICAL:e==="warning"?r.colors.status.WARNING:r.colors.brandPrimary};
  background: ${({$tone:e,theme:r})=>e==="danger"?"rgba(200, 30, 30, 0.05)":e==="warning"?"rgba(180, 83, 9, 0.06)":r.colors.bgSurfaceSubtle};

  .on-ico {
    margin-top: 1px;
    flex-shrink: 0;
    color: ${({$tone:e,theme:r})=>e==="danger"?r.colors.status.CRITICAL:e==="warning"?r.colors.status.WARNING:r.colors.brandPrimary};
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
`,D1=_.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,B1=_.div`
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
`,H1=_.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,U1=_.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 9px;
  border: 1px solid
    ${({$selected:e,theme:r})=>e?r.colors.brandPrimary:r.colors.borderSubtle};
  background: ${({$selected:e,theme:r})=>e?"rgba(45, 106, 79, 0.06)":r.colors.bgSurface};
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;

  &:hover {
    border-color: ${({$selected:e,theme:r})=>e?r.colors.brandPrimary:r.colors.borderStrong};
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
    background: ${({$selected:e,theme:r})=>e?r.colors.brandPrimarySubtle:r.colors.bgSurfaceSubtle};
    color: ${({$selected:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textSecondary};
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
      ${({$selected:e,theme:r})=>e?r.colors.brandPrimary:r.colors.borderStrong};
    background: ${({$selected:e,theme:r})=>e?r.colors.brandPrimary:"transparent"};
    color: #ffffff;
  }
`,So=_.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:r})=>e==="danger"?r.colors.status.CRITICAL:e==="ok"||e==="brand"?r.colors.brandPrimary:r.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,jo=_.div`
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
`,pn=_.button`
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
    ${({$variant:e,theme:r})=>e==="primary"?r.colors.brandPrimary:e==="danger"?r.colors.status.CRITICAL:e==="ghost"?"transparent":r.colors.borderStrong};
  background: ${({$variant:e,theme:r})=>e==="primary"?r.colors.brandPrimary:e==="danger"?r.colors.status.CRITICAL:e==="ghost"?"transparent":r.colors.bgSurface};
  color: ${({$variant:e,$copied:r,theme:i})=>e==="primary"||e==="danger"?"#FFFFFF":r?i.colors.brandPrimary:i.colors.textPrimary};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms ease,
    color 150ms ease,
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$variant:e,theme:r})=>e==="primary"?r.colors.brandPrimaryHover:e==="danger"?"#B41A1A":r.colors.bgSurfaceSubtle};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.45;
  }
`;function Ni(e,r=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return r&&d>0?`${l}m ${d}s`:`${l} min`;const f=Math.floor(l/60),h=l%60;if(f<24)return h>0?`${f}h ${h}m`:`${f}h`;const y=Math.floor(f/24),b=f%24;return b>0?`${y}d ${b}h`:`${y} dia(s)`}function W1(e){const r=ge(e||"").trim();if(!r)return{structured:!1,items:[],message:""};const i=r.split("|").map(f=>f.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const f of i){const h=f.indexOf(":");h>0&&h<36&&h<f.length-1?l.push({label:f.slice(0,h).trim(),value:f.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:r}:{structured:!1,items:[],message:r}}function hh(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:he.colors.status.CRITICAL,bg:he.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:he.colors.status.CRITICAL,bg:he.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:he.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:he.colors.status.WARNING,bg:he.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:he.colors.status.NORMAL,bg:he.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function V1({telemetryHistory:e=[]}){const r=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:f}=j.useMemo(()=>{if(!r)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=e.slice(0,14).reverse(),y=400,b=36,F=(y-6)/Math.max(1,h.length-1),A=O=>h.map((U,E)=>{const I=Math.min(100,Math.max(0,Number(U[O]||0)));return{x:Number((E*F+2).toFixed(1)),y:Number((b-I/100*(b-8)-4).toFixed(1))}}),D=A("cpu_usage_pct"),B=A("ram_usage_pct"),ae=O=>O.map((U,E)=>`${E===0?"M":"L"}${U.x},${U.y}`).join(" "),le=ae(D),se=`${le} L${D[D.length-1].x},${b} L${D[0].x},${b} Z`;return{cpuPath:le,cpuAreaPath:se,ramPath:ae(B),lastCpuPt:D[D.length-1]}},[r,e]);return s.jsxs(b1,{children:[s.jsxs("div",{className:"spark-head",children:[s.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),s.jsxs("div",{className:"spark-legend",children:[s.jsxs("span",{children:[s.jsx("i",{style:{background:he.colors.brandPrimary}})," CPU"]}),s.jsxs("span",{children:[s.jsx("i",{style:{background:he.colors.status.OFFLINE}})," RAM"]})]})]}),r?s.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),s.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),s.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),s.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),s.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),s.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),s.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),f&&s.jsx("circle",{cx:f.x,cy:f.y,r:"3",fill:"#2D6A4F"})]}):s.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function Va(e){const r=String(e||"").replace(/\s+/g,"");return r?/^\d{9}$/.test(r)?`${r.slice(0,3)} ${r.slice(3,6)} ${r.slice(6)}`:r:"—"}function G1({token:e=null,diagnostics:r,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:f,requestedTab:h=null,policySyncNonce:y=0,remoteSyncNonce:b=0,energySyncNonce:F=0,onManageMachinePolicies:A=null,onOpenRemoteSettings:D=null,onDispatchTask:B,onLoadPrinters:ae,onRefreshTelemetryNow:le,onUpdateMachineAgent:se,onSendMessage:O,onUpdateLocation:U,onDeleteMachine:E,onFocusCamera:I}){var Ln,gr,xr,kn,On,Qr,yr,Tt,br,He;const[ue,V]=j.useState(null),[Q,te]=j.useState(null),[Z,m]=j.useState(null),[Te,Ce]=j.useState(null),[be,W]=j.useState(!1),[re,Ae]=j.useState({idle:"",active:""}),[De,_e]=j.useState(!1),[N,T]=j.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[q,v]=j.useState(!1),[z,Se]=j.useState(""),[de,Re]=j.useState(!1),[me,ne]=j.useState(null),[ee,Ee]=j.useState(null),[M,Ye]=j.useState(null),[Ge,ut]=j.useState("ALL"),[Xe,mt]=j.useState(!1),[tt,Sn]=j.useState("DIAG"),[an,Jt]=j.useState(!1),[dt,Ot]=j.useState(null),[Zt,jn]=j.useState(Date.now()),[Ve,Ft]=j.useState(null),[Gt,qt]=j.useState({open:!1,task:null}),[Dt,wt]=j.useState(!1),St=j.useRef(null),Nt=j.useRef(null),dr=j.useRef(0),Ir=j.useRef(0);function Kn(){Ir.current=dr.current,Ee(null)}j.useEffect(()=>{const $=setInterval(()=>jn(Date.now()),1e3);return()=>clearInterval($)},[]);const nt=((Ln=r==null?void 0:r.machine)==null?void 0:Ln.id)||null;j.useEffect(()=>{if(!e||!nt){te(null);return}let $=!1;return Oe.getMachineEffectivePolicy(e,nt).then(X=>{$||te(X||null)}).catch(()=>{$||te(null)}),()=>{$=!0}},[e,nt,y]),j.useEffect(()=>{if(!e||!nt){Ce(null),W(!1);return}let $=!1;return Oe.getMachineEnergyDetail(e,nt,30).then(X=>{var ye,Ie;$||(Ce(X||null),Ae({idle:((ye=X==null?void 0:X.calibration)==null?void 0:ye.custom_idle_watts)!=null?String(X.calibration.custom_idle_watts):"",active:((Ie=X==null?void 0:X.calibration)==null?void 0:Ie.custom_active_watts)!=null?String(X.calibration.custom_active_watts):""}))}).catch(()=>{$||Ce(null)}),()=>{$=!0}},[e,nt,F]),j.useEffect(()=>{if(!e||!nt){m(null);return}let $=!1;return Oe.getMachineRemoteStatus(e,nt).then(X=>{$||(m(X||null),X&&!X.active_session&&T(ye=>ye.open&&ye.step==="ACTIVE"&&!ye.busy?(ne({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):ye))}).catch(()=>{$||m(null)}),()=>{$=!0}},[e,nt,b]),j.useEffect(()=>{T({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[nt]);async function hn(){if(!(!e||!nt))try{const $=await Oe.getMachineRemoteStatus(e,nt);m($||null)}catch{}}async function Rr($){var X,ye;if($&&$.preventDefault&&$.preventDefault(),!(!e||!nt)){T(Ie=>({...Ie,busy:!0,error:""}));try{const Ie=await Oe.startRemoteSession(e,nt,{reason:N.reason.trim()});if(T(Ue=>({...Ue,open:!0,step:"ACTIVE",busy:!1,error:"",session:Ie.session||null,connection:Ie.connection||null,showPassword:!1,copiedPass:!1})),hn(),(X=Ie==null?void 0:Ie.connection)!=null&&X.launch_uri&&typeof window<"u"&&!((ye=window.navigator)!=null&&ye.webdriver))try{const Ue=document.createElement("iframe");Ue.style.display="none",Ue.src=Ie.connection.launch_uri,document.body.appendChild(Ue),setTimeout(()=>{try{Ue.remove()}catch{}},2500)}catch{}}catch(Ie){T(Ue=>({...Ue,busy:!1,error:Ie.message}))}}}async function Pn($){if(!(!e||!$)){T(X=>({...X,ending:!0,error:""}));try{await Oe.endRemoteSession(e,$),m(X=>X&&{...X,active_session:null}),T({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),ne({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),hn()}catch(X){T(ye=>({...ye,ending:!1,error:X.message}))}}}j.useEffect(()=>()=>{Nt.current&&clearTimeout(Nt.current)},[]);const Qn=!!(ee||Ve!=null&&Ve.open||Gt.open||Dt||N.open);j.useEffect(()=>{if(!Qn)return;function $(X){X.key==="Escape"&&(ee?Kn():N.open?T(ye=>({...ye,open:!1})):Ve!=null&&Ve.open?Ft(null):Gt.open?qt({open:!1,task:null}):Dt&&wt(!1))}return window.addEventListener("keydown",$),()=>window.removeEventListener("keydown",$)},[Qn,ee,Ve==null?void 0:Ve.open,Gt.open,Dt]),j.useEffect(()=>{tt==="CHAT"&&St.current&&(St.current.scrollTop=St.current.scrollHeight)},[l.length,tt]);const G=((gr=r==null?void 0:r.machine)==null?void 0:gr.id)||null;j.useEffect(()=>{Jt(!1),Ye(null)},[G]),j.useEffect(()=>{h!=null&&h.tab&&["DIAG","ACTIONS","CHAT"].includes(h.tab)&&(Sn(h.tab),mt(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const ze=((xr=r==null?void 0:r.tasks)==null?void 0:xr[0])||null;j.useEffect(()=>{if(!(!ze||!ee)&&(ee.taskId===ze.task_id||ee.taskCode===ze.task_code&&ee.status==="RUNNING")&&ze.output_summary){const $={...ee,taskId:ze.task_id,status:ze.status||"COMPLETED",summary:ge(ze.output_summary),timestamp:new Date(ze.completed_at||ze.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Ee($),Ye($),ne({type:"ok",text:`${ee.title}: ${ge(ze.output_summary)}`})}},[ze==null?void 0:ze.task_id,ze==null?void 0:ze.status,ze==null?void 0:ze.output_summary]);function bt($,X){var Ie;const ye=String(X||"").trim();ye&&((Ie=navigator==null?void 0:navigator.clipboard)!=null&&Ie.writeText&&navigator.clipboard.writeText(ye).catch(()=>{}),Ot($),Nt.current&&clearTimeout(Nt.current),Nt.current=setTimeout(()=>Ot(null),1800))}const oe=(r==null?void 0:r.machine)||null;if(!oe)return s.jsx(oh,{$collapsed:Xe,"aria-label":"Painel de diagnóstico da estação",children:s.jsxs(ih,{style:{borderBottom:"none"},children:[s.jsx(ah,{children:"Aguardando agentes"}),s.jsx(ch,{children:"Nenhuma estação selecionada"}),s.jsx(uh,{children:s.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:Ys=[],telemetry:mn=[],telemetryHistory:Ks=[]}=r,Ar=mn.length>0?mn:Ks,At=Ar[0]||null,Xn=Number(oe.cpu_usage_pct)>0?Number(oe.cpu_usage_pct):Number((At==null?void 0:At.cpu_usage_pct)||0),Yt=Number(oe.ram_usage_pct)>0?Number(oe.ram_usage_pct):Number((At==null?void 0:At.ram_usage_pct)||0),ln=Number(oe.disk_usage_pct)>0?Number(oe.disk_usage_pct):Number((At==null?void 0:At.disk_usage_pct)||0),_t=Number(oe.temperature_c)>0?Number(oe.temperature_c):Number((At==null?void 0:At.temperature_c)||0),Jn=he.colors.status[oe.health_status]||he.colors.status.NORMAL,Tr=he.colors.statusBg[oe.health_status]||"rgba(30, 36, 32, 0.06)",pr=Math.max(0,Number(oe.idle_seconds||0)),fr=oe.health_status==="OFFLINE",Zn=oe.last_seen_at?Math.max(0,Math.floor((Zt-new Date(oe.last_seen_at).getTime())/1e3)):0,Do=oe.last_seen_at?Math.max(0,Math.floor((Zt-new Date(oe.last_seen_at).getTime())/1e3)):0,Mn=!fr&&pr>0?pr+Math.min(Do,3):pr,Qs=nd(oe.agent_version,"2.3.0"),en=Ni(oe.uptime_seconds||0,!1),zn=fr?Zn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:he.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Ni(Zn)}`}:{badge:"Offline",alertIcon:!1,color:he.colors.status.OFFLINE,bg:he.colors.bgSurfaceSubtle,headline:`Desligado há ${Ni(Zn)}`}:Mn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:he.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Ni(Mn)}`}:Qs?{badge:sh(oe.agent_version||"2.2.0"),alertIcon:!1,color:he.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:Mn<180?{badge:`Ligado ${en}`,alertIcon:!1,color:he.colors.status.NORMAL,bg:he.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${en}`,alertIcon:!1,color:he.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Ni(Mn)}`};async function Xs(){v(!0),ne(null);try{const $=await le(oe.id);ne({type:"ok",text:$.message||"Telemetria atualizada em tempo real."})}catch($){ne({type:"err",text:`Falha na coleta: ${$.message}`})}finally{v(!1)}}async function Kr($){if($.preventDefault(),!(!z.trim()||!O)){Re(!0);try{await O(oe.id,z.trim()),ne({type:"ok",text:`Mensagem enviada para ${oe.hostname}.`}),Se("")}catch(X){ne({type:"err",text:`Falha ao enviar mensagem: ${X.message}`})}finally{Re(!1)}}}async function hr($){const X=$.target.value;if(!X||!U)return;const[ye,Ie]=X.split(":").map(Number);if(!(!ye||!Ie))try{await U(oe.id,{unitId:ye,sectorId:Ie}),Jt(!1),ne({type:"ok",text:"Localização da estação atualizada."})}catch(Ue){ne({type:"err",text:`Erro ao mover estação: ${Ue.message}`})}}async function Js($){if($.code==="INSTALL_APPROVED_PRINTER"){rt($);return}if($.code==="REBOOT_WORKSTATION"){qt({open:!0,task:$});return}await mr($)}async function mr($,X={}){var tn,it;const Ie=vi($).label||ge($.title),Ue=++dr.current,jt=qe=>{Ye(qe),Ir.current!==Ue&&Ee(qe)};V($.code),ne({type:"busy",text:`Executando "${Ie}" em ${oe.hostname}...`});const Pt={taskId:null,taskCode:$.code,title:Ie,status:"RUNNING",summary:`Enviando "${Ie}" para o Agente Windows (${oe.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:$,paramsRef:X};Ee(Pt),Ye(Pt);try{if($.code==="SYNC_TELEMETRY_NOW"&&le){const pt=await le(oe.id),Fn=`Estação: ${oe.hostname} | IPv4: ${oe.ip_address} | CPU: ${Xn.toFixed(1)}% | RAM: ${Yt.toFixed(1)}% | Disco: ${ln.toFixed(1)}% | Temperatura: ${_t>0?`${_t.toFixed(1)}°C`:"N/D"}`;ne({type:"ok",text:pt.message||Fn}),jt({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:$.code,title:Ie,status:"COMPLETED",summary:Fn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:$,paramsRef:X});return}if($.code==="UPDATE_AGENT"&&se){const Fn=(await se(oe.id)).message||"Atualização OTA silenciosa despachada para o computador.";ne({type:"ok",text:`${Ie}: ${Fn}`}),jt({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:$.code,title:Ie,status:"COMPLETED",summary:Fn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:$,paramsRef:X});return}const qe=await B({machineId:oe.id,taskCode:$.code,parameters:X}),Et=((tn=qe==null?void 0:qe.task)==null?void 0:tn.status)||"DISPATCHED",Ct=Et==="DISPATCHED"||Et==="PENDING";ne({type:Ct?"busy":Et==="FAILED"?"err":"ok",text:Ct?`Ordem enfileirada para ${oe.hostname} (aguardando execução real do agente).`:`Retorno de ${oe.hostname}: ${ge(((it=qe==null?void 0:qe.task)==null?void 0:it.output_summary)||Et)}`}),qe!=null&&qe.task&&jt({taskId:qe.task.task_id,taskCode:qe.task.task_code,title:Ie,status:Et,summary:ge(qe.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(qe.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:$,paramsRef:X})}catch(qe){ne({type:"err",text:`Falha: ${qe.message}`}),jt({taskId:null,taskCode:$.code,title:Ie,status:"FAILED",summary:`Erro ao despachar comando: ${qe.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:$,paramsRef:X})}finally{V(null)}}async function rt($){Ft({open:!0,task:$,loading:!0,printers:[],selectedId:null,error:null});try{const X=ae?await ae(oe.unit_id,oe.id):[];Ft(ye=>{var Ie;return ye&&{...ye,loading:!1,printers:X,selectedId:((Ie=X[0])==null?void 0:Ie.id)??null,error:X.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(X){const ye=String((X==null?void 0:X.message)||""),Ie=/Rota n[ãa]o encontrada|404/i.test(ye);Ft(Ue=>Ue&&{...Ue,loading:!1,error:Ie?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ye}`})}}async function Kt(){if(!Ve)return;const $=Ve.printers.find(ye=>ye.id===Ve.selectedId);if(!$)return;const X=Ve.task;Ft(null),await mr(X,{printer_ip:$.ip_address,printer_name:$.name})}async function Bo(){const $=Gt.task;qt({open:!1,task:null}),$&&await mr($)}const pe=i.length>0&&!!U&&(f==null?void 0:f.role)!=="VIEWER";return s.jsxs(s.Fragment,{children:[s.jsxs(oh,{$collapsed:Xe,"aria-label":"Painel inspetor do computador",children:[s.jsxs(ih,{children:[s.jsxs(u1,{children:[s.jsxs(d1,{children:[s.jsxs(ah,{children:["#",oe.id," · ",sh(oe.agent_version)]}),s.jsxs(lh,{$color:Jn,$bgColor:Tr,children:[s.jsx("span",{className:"dot"}),c1[oe.health_status]||oe.health_status]})]}),s.jsxs(p1,{children:[s.jsx(fs,{type:"button",onClick:I,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:s.jsx(ky,{size:15})}),s.jsx(fs,{type:"button",onClick:()=>mt($=>!$),title:Xe?"Expandir painel":"Recolher painel","aria-label":Xe?"Expandir painel":"Recolher painel",children:Xe?s.jsx(ld,{size:15}):s.jsx(Uu,{size:15})}),E&&(f==null?void 0:f.role)!=="VIEWER"&&s.jsx(fs,{type:"button",$danger:!0,onClick:()=>wt(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:s.jsx(hl,{size:15})})]})]}),s.jsxs("div",{children:[s.jsx(ch,{children:ge(oe.hostname)}),s.jsxs(uh,{children:[s.jsxs("span",{className:"loc-text",title:`${ge(oe.unit_name)} · ${ge(oe.sector_name)}`,children:[ge(oe.unit_name)," · ",ge(oe.sector_name)]}),pe&&!Xe&&s.jsxs(f1,{type:"button",$open:an,onClick:()=>Jt($=>!$),"aria-expanded":an,title:"Mover estação para outra unidade ou setor",children:[s.jsx(gl,{size:11}),s.jsx("span",{children:an?"Fechar":"Mover"})]})]})]}),an&&pe&&!Xe&&s.jsx(h1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${oe.unit_id}:${oe.sector_id}`,onChange:hr,children:i.map($=>($.sectors||[]).map(X=>s.jsxs("option",{value:`${$.id}:${X.id}`,children:[ge($.name)," — ",ge(X.name)]},`${$.id}:${X.id}`)))}),s.jsxs(m1,{$bg:zn.bg,$color:zn.color,children:[s.jsxs("span",{className:"act-left",children:[s.jsx("span",{className:"act-dot"}),s.jsx("span",{className:"act-headline",children:zn.headline})]}),s.jsxs("span",{className:"act-right",children:[zn.alertIcon&&s.jsx(Gs,{size:12}),s.jsx("span",{children:zn.badge})]})]})]}),!Xe&&s.jsxs(g1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[s.jsx(pu,{type:"button",role:"tab","aria-selected":tt==="DIAG",$active:tt==="DIAG",onClick:()=>Sn("DIAG"),children:s.jsx("span",{children:"Visão geral"})}),s.jsxs(pu,{type:"button",role:"tab","aria-selected":tt==="ACTIONS",$active:tt==="ACTIONS",onClick:()=>Sn("ACTIONS"),children:[s.jsx("span",{children:"Ações"}),s.jsx("span",{className:"tab-count",children:d.length})]}),O&&s.jsxs(pu,{type:"button",role:"tab","aria-selected":tt==="CHAT",$active:tt==="CHAT",$highlight:l.length>0,onClick:()=>Sn("CHAT"),children:[s.jsx("span",{children:"Chat"}),s.jsx("span",{className:"tab-count",children:l.length})]})]}),s.jsxs(x1,{ref:tt==="CHAT"?St:null,children:[(Xe||tt==="DIAG")&&s.jsxs(s.Fragment,{children:[s.jsxs(y1,{children:[s.jsxs(Wa,{$tone:Ha(Xn,80,92),children:[s.jsx("span",{className:"m-lbl",children:"CPU"}),s.jsxs("span",{className:"m-val",children:[Xn.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,Xn)}%`,background:Ua(Xn,80,92)}})})]}),s.jsxs(Wa,{$tone:Ha(Yt,80,92),children:[s.jsx("span",{className:"m-lbl",children:"RAM"}),s.jsxs("span",{className:"m-val",children:[Yt.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,Yt)}%`,background:Ua(Yt,80,92,he.colors.brandPrimaryLight)}})})]}),s.jsxs(Wa,{$tone:Ha(ln,82,92),children:[s.jsx("span",{className:"m-lbl",children:"Disco"}),s.jsxs("span",{className:"m-val",children:[ln.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,ln)}%`,background:Ua(ln,82,92,he.colors.status.OFFLINE)}})})]}),s.jsxs(Wa,{$tone:_t>0?Ha(_t,75,85):he.colors.textMuted,children:[s.jsx("span",{className:"m-lbl",children:"Temp."}),s.jsx("span",{className:"m-val",children:_t>0?`${_t.toFixed(0)}°C`:"N/D"}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${_t>0?Math.min(100,_t/95*100):0}%`,background:Ua(_t,75,85,he.colors.brandPrimaryLight)}})})]})]}),fr&&s.jsxs(w1,{children:[s.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",oe.last_seen_at?new Date(oe.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!Xe&&s.jsxs(s.Fragment,{children:[s.jsx(V1,{telemetryHistory:Ar}),s.jsxs(v1,{children:[s.jsxs(hs,{children:[s.jsx("dt",{children:"Endereço IP"}),s.jsx("dd",{className:"mono",children:s.jsxs(hu,{type:"button",$copied:dt==="ip",onClick:()=>bt("ip",oe.ip_address),title:"Copiar endereço IPv4",children:[s.jsx("span",{children:oe.ip_address||"0.0.0.0"}),s.jsx("span",{className:"copy-ico",children:dt==="ip"?s.jsx(Gn,{size:13}):s.jsx(Io,{size:12})})]})})]}),s.jsxs(hs,{children:[s.jsx("dt",{children:"Endereço MAC"}),s.jsx("dd",{className:"mono",children:oe.mac_address?s.jsxs(hu,{type:"button",$copied:dt==="mac",onClick:()=>bt("mac",oe.mac_address),title:"Copiar endereço MAC",children:[s.jsx("span",{children:oe.mac_address}),s.jsx("span",{className:"copy-ico",children:dt==="mac"?s.jsx(Gn,{size:13}):s.jsx(Io,{size:12})})]}):s.jsx("span",{style:{color:he.colors.textMuted},children:"Não informado"})})]}),s.jsxs(hs,{children:[s.jsx("dt",{children:"Spooler de impressão"}),s.jsxs("dd",{style:{color:oe.spooler_running?he.colors.status.NORMAL:he.colors.status.CRITICAL},children:[s.jsx(bs,{size:13}),s.jsx("span",{children:oe.spooler_running?"Ativo":"Parado"})]})]}),s.jsxs(hs,{children:[s.jsx("dt",{children:"Equipamento"}),s.jsxs("dd",{children:[ge(oe.manufacturer||"N/D")," ",ge(oe.model||"")]})]}),s.jsxs(hs,{children:[s.jsx("dt",{children:"Serial"}),s.jsx("dd",{className:"mono",children:oe.serial_number?s.jsxs(hu,{type:"button",$copied:dt==="serial",onClick:()=>bt("serial",oe.serial_number),title:`Copiar serial (confiança ${oe.identity_confidence||"LOW"})`,children:[s.jsx("span",{children:oe.serial_number}),s.jsx("span",{style:{color:he.colors.textMuted,fontSize:"0.68rem"},children:oe.identity_confidence||"LOW"}),s.jsx("span",{className:"copy-ico",children:dt==="serial"?s.jsx(Gn,{size:13}):s.jsx(Io,{size:12})})]}):s.jsx("span",{style:{color:he.colors.textMuted},children:"Não informado"})})]}),s.jsxs(hs,{children:[s.jsx("dt",{children:"Processador"}),s.jsx("dd",{children:ge(oe.cpu_model||oe.processor||"Não informado")})]}),s.jsxs(hs,{children:[s.jsx("dt",{children:"Memória e disco"}),s.jsxs("dd",{className:"mono",children:[(Number(oe.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",oe.disk_total_gb||0," GB ",oe.disk_type||"N/D"]})]}),s.jsxs(hs,{children:[s.jsx("dt",{children:"Sistema"}),s.jsx("dd",{children:ge(oe.os_version||"Windows")})]})]}),Te&&(()=>{var tn,it,qe,Et;const $=Te.live_estimate||{},X=Te.installed_projection||{},ye=Te.period_summary||{},Ie=Te.hardware_profile||{},Ue=(f==null?void 0:f.role)==="ADMIN_N2",jt=Ie.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Ie.power_plan==="POWER_SAVER"?"Economia":Ie.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function Pt(Ct=!1){if(!(!e||!nt)){_e(!0);try{const pt=await Oe.updateMachineEnergyCalibration(e,nt,Ct?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:re.idle!==""?Number(re.idle):null,custom_active_watts:re.active!==""?Number(re.active):null});pt!=null&&pt.detail&&Ce(pt.detail),W(!1),ne({type:"ok",text:Ct?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(pt){ne({type:"err",text:pt.message})}finally{_e(!1)}}}return s.jsxs(dh,{"data-machine-energy-card":"true",style:{marginTop:10},children:[s.jsxs("div",{className:"ps-top",children:[s.jsxs("span",{className:"ps-title",children:[s.jsx(gs,{size:13}),s.jsx("span",{children:"Consumo de energia"})]}),s.jsx("span",{className:"ps-pill",style:{background:$.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:$.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:$.total_watts>0?`${Math.round($.total_watts)} W agora`:"0 W (offline)"})]}),s.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[s.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[s.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),s.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(ye.cost_brl||0).toFixed(2).replace(".",",")]}),s.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ye.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),s.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[s.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),s.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(X.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),s.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(X.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),s.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[s.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),s.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:ye.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(ye.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),s.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ye.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),s.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((tn=$.breakdown)==null?void 0:tn.cpu_watts)||0),"W · Plataforma"," ",Math.round((((it=$.breakdown)==null?void 0:it.platform_watts)||0)+(((qe=$.breakdown)==null?void 0:qe.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((Et=$.breakdown)==null?void 0:Et.monitors_watts)||0),"W · Plano: ",s.jsx("strong",{children:jt})]}),Array.isArray($.warnings)&&$.warnings.length>0&&s.jsx("div",{className:"ps-event",children:$.warnings[0]}),be&&Ue?s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[s.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[s.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",s.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:re.idle,onChange:Ct=>Ae(pt=>({...pt,idle:Ct.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),s.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",s.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:re.active,onChange:Ct=>Ae(pt=>({...pt,active:Ct.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),s.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[s.jsx("button",{type:"button",className:"ps-link",disabled:De,onClick:()=>Pt(!0),children:"Restaurar auto"}),s.jsx("button",{type:"button",className:"ps-link",disabled:De,onClick:()=>W(!1),children:"Cancelar"}),s.jsx("button",{type:"button",className:"ps-link",disabled:De,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>Pt(!1),children:De?"Salvando...":"Salvar"})]})]}):s.jsxs("div",{className:"ps-foot",children:[s.jsxs("span",{children:[Te.city_name||"Ipojuca - PE"," · R$ ",Number(Te.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),Ue&&s.jsx("button",{type:"button",className:"ps-link",onClick:()=>W(!0),children:"Calibrar (W)"})]})]})})()]})]}),!Xe&&tt==="ACTIONS"&&(()=>{var pt,Fn,Xr,Qe,Pr,vr;const $=rh.map(ft=>({...ft,items:d.filter(Bt=>vi(Bt).group===ft.id)})).filter(ft=>ft.items.length>0&&(Ge==="ALL"||Ge===ft.id)),X=((pt=Q==null?void 0:Q.sync)==null?void 0:pt.status)||"NONE",ye=X==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:X==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:X==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Ie=((Fn=Q==null?void 0:Q.blocked_domains)==null?void 0:Fn.length)||0,Ue=((Xr=Q==null?void 0:Q.blocked_apps)==null?void 0:Xr.length)||0,jt=((Qe=Q==null?void 0:Q.allowed_domains)==null?void 0:Qe.length)||0,Pt=(f==null?void 0:f.role)==="ADMIN_N2"&&!!A,tn=(f==null?void 0:f.role)==="ADMIN_N2"||(f==null?void 0:f.role)==="TECH_N1",it=(Z==null?void 0:Z.active_session)||null,qe=!!(Z!=null&&Z.can_connect),Et=!!(Z!=null&&Z.config_enabled),Ct=it?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:Et?Z!=null&&Z.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:qe?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return s.jsxs(s.Fragment,{children:[Z&&s.jsxs(j1,{$active:!!it,"data-machine-remote-card":"true",children:[s.jsxs("div",{className:"ra-top",children:[s.jsxs("span",{className:"ra-title",children:[s.jsx(Ba,{size:13}),s.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),s.jsx("span",{className:"ra-pill","data-machine-remote-state":it?"ACTIVE":Et?qe?"READY":Z.last_error?"ERROR":"PENDING":"DISABLED",style:{background:Ct.bg,color:Ct.color},children:Ct.label})]}),s.jsx("div",{className:"ra-meta",children:qe?s.jsxs(s.Fragment,{children:[s.jsxs("span",{children:["ID:"," ",s.jsx("span",{className:"ra-id",children:Va(Z.rustdesk_id)}),Z.rustdesk_version?` · v${Z.rustdesk_version}`:""]}),s.jsx("span",{children:"Cofre AES-256-GCM"})]}):Et?s.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):s.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),Z.last_error&&s.jsx("div",{className:"ra-error",children:ge(Z.last_error)}),it&&s.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",s.jsx("strong",{children:ge(it.user_name||"TI")}),it.reason?` · ${ge(it.reason)}`:""]}),s.jsx("div",{className:"ra-actions",children:tn?s.jsxs(s.Fragment,{children:[qe?s.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>T({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[s.jsx(Ba,{size:13}),s.jsx("span",{children:"Acesso Remoto"})]}):D&&s.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:he.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>D(),children:"Configurar Acesso Remoto"}),it&&s.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:N.ending,onClick:()=>Pn(it.session_uuid),children:[s.jsx(gs,{size:12}),s.jsx("span",{children:N.ending?"Encerrando...":"Encerrar sessão"})]})]}):s.jsx("span",{style:{fontSize:"0.69rem",color:he.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),Q&&s.jsxs(dh,{"data-machine-policy-card":"true",children:[s.jsxs("div",{className:"ps-top",children:[s.jsxs("span",{className:"ps-title",children:[Ie+Ue>0?s.jsx(zy,{size:13}):s.jsx(cd,{size:13}),s.jsx("span",{children:"Bloqueios nesta estação"})]}),s.jsx("span",{className:"ps-pill","data-machine-policy-sync":X,style:{background:ye.bg,color:ye.color},children:ye.label})]}),s.jsx("div",{className:"ps-counts",children:Ie+Ue>0?s.jsxs(s.Fragment,{children:[s.jsx("strong",{children:Ie})," ",Ie===1?"site bloqueado":"sites bloqueados"," ·"," ",s.jsx("strong",{children:Ue})," ",Ue===1?"programa bloqueado":"programas bloqueados",jt>0?` · ${jt} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),X==="ERROR"&&((Pr=Q.sync)==null?void 0:Pr.last_error)&&s.jsx("div",{className:"ps-error",children:ge(Q.sync.last_error)}),((vr=Q.sync)==null?void 0:vr.last_blocked_event)&&s.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",ge(Q.sync.last_blocked_event)]}),s.jsxs("div",{className:"ps-foot",children:[s.jsx("span",{children:(Q.matched_policies||[]).length>0?`Regras: ${Q.matched_policies.map(ft=>ge(ft.name)).slice(0,2).join(", ")}${Q.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),Pt&&s.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>A(oe),children:"Gerenciar bloqueios"})]})]}),s.jsxs(E1,{children:[s.jsx("span",{children:"Catálogo homologado"}),s.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),s.jsxs(C1,{role:"group","aria-label":"Filtrar ações por categoria",children:[s.jsxs(ph,{type:"button",$active:Ge==="ALL",onClick:()=>ut("ALL"),children:["Todas (",d.length,")"]}),rh.map(ft=>s.jsx(ph,{type:"button",$active:Ge===ft.id,onClick:()=>ut(ft.id),children:ft.id==="SYSTEM"?"Sistema":ft.label},ft.id))]}),$.map(ft=>s.jsxs($1,{children:[s.jsxs(I1,{children:[s.jsx("span",{children:ft.label}),s.jsx("span",{className:"grp-count",children:ft.items.length})]}),s.jsx(R1,{children:ft.items.map(Bt=>{const ws=Bt.permittedForCurrentUser,Ss=ue===Bt.code,wr=vi(Bt),Mr=wr.Icon,Nn=Bt.riskLevel==="MEDIUM"||Bt.riskLevel==="HIGH";return s.jsxs(A1,{type:"button",$risk:Bt.riskLevel,disabled:!ws||Ss,onClick:()=>Js(Bt),title:ge(Bt.description),children:[s.jsx("span",{className:"act-ico",children:s.jsx(Mr,{size:15})}),s.jsxs("span",{className:"act-copy",children:[s.jsx("span",{className:"act-title",children:wr.label}),s.jsx("span",{className:"act-sub",children:wr.subtitle})]}),s.jsx("span",{className:"act-trail",children:ws?Ss?s.jsxs("span",{className:"act-busy",children:[s.jsx("i",{}),"Enviando"]}):s.jsxs(s.Fragment,{children:[Nn&&s.jsx("span",{className:"act-risk-pill",children:$x[Bt.riskLevel]||Bt.riskLevel}),s.jsx("span",{className:"act-chev",children:s.jsx(Uu,{size:14})})]}):s.jsx("span",{className:"act-locked",children:"Restrito"})})]},Bt.code)})})]},ft.id))]})})(),!Xe&&tt==="CHAT"&&O&&s.jsx(P1,{children:l.length===0?s.jsxs(M1,{children:[s.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map($=>{const X=$.direction==="SERVER_TO_CLIENT",ye=$.created_at?new Date($.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return s.jsx(z1,{$fromTi:X,children:s.jsxs(L1,{$fromTi:X,children:[s.jsxs("div",{className:"cb-head",children:[s.jsx("span",{className:"cb-sender",children:ge($.sender)}),ye&&s.jsx("span",{className:"cb-time",children:ye})]}),s.jsx("div",{children:ge($.message)}),X&&s.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number($.delivered_to_agent)?s.jsxs(s.Fragment,{children:[s.jsx(Fy,{size:11}),s.jsx("span",{children:"Entregue no PC"})]}):s.jsxs(s.Fragment,{children:[s.jsx(vs,{size:10}),s.jsx("span",{children:"Na fila do agente"})]})})]})},$.id)})})]}),!Xe&&tt==="DIAG"&&s.jsx(fu,{children:s.jsxs(S1,{type:"button",onClick:Xs,disabled:q,children:[s.jsx(ml,{size:14}),s.jsx("span",{children:q?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!Xe&&tt==="ACTIONS"&&(()=>{const $=Ys[0]||null,X=M||($?{taskId:$.task_id,taskCode:$.task_code,title:vi({code:$.task_code,title:$.task_code}).label,status:$.status||"COMPLETED",summary:ge($.output_summary||"Execução registrada no histórico."),timestamp:new Date($.completed_at||$.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(Ue=>Ue.code===$.task_code)||null}:null),ye=X?hh(X.status):null,Ie=X&&(X.status==="RUNNING"||X.status==="DISPATCHED"||X.status==="PENDING");return s.jsx(fu,{children:s.jsxs(T1,{$tone:ye?ye.color:he.colors.textMuted,$pulsing:!!Ie,children:[s.jsxs("div",{className:"le-left",children:[s.jsx("span",{className:"le-dot"}),s.jsxs("div",{className:"le-text",children:[s.jsx("span",{className:"le-title",children:X?`Última ação: ${X.title}`:"Pronto para executar ações"}),s.jsx("span",{className:"le-meta",children:X?`${ye.label} · ${X.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),X&&s.jsx("button",{type:"button",className:"le-btn",onClick:()=>Ee(X),children:"Ver retorno"})]})})})(),!Xe&&tt==="CHAT"&&O&&s.jsx(fu,{children:(f==null?void 0:f.role)!=="VIEWER"?s.jsxs(O1,{onSubmit:Kr,children:[s.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:z,onChange:$=>Se($.target.value)}),s.jsxs("button",{type:"submit",disabled:de||!z.trim(),children:[s.jsx(_y,{size:13}),s.jsx("span",{children:"Enviar"})]})]}):s.jsx("div",{style:{fontSize:"0.74rem",color:he.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(Ve==null?void 0:Ve.open)&&s.jsx(wi,{onClick:()=>Ft(null),children:s.jsxs(Si,{onClick:$=>$.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[s.jsxs(ji,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ki,{$tone:"brand",children:s.jsx(bs,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Instalar impressora homologada"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ge(oe.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:oe.ip_address})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(fs,{type:"button",onClick:()=>Ft(null),"aria-label":"Fechar",children:s.jsx(Hs,{size:15})})})]}),Ve.loading&&s.jsxs(fh,{$tone:"warning",children:[s.jsx("span",{className:"on-ico",children:s.jsx(vs,{size:15})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),s.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),Ve.error&&s.jsx(So,{$tone:"danger",children:Ve.error}),!Ve.loading&&Ve.printers.length>0&&s.jsx(H1,{children:Ve.printers.map($=>{const X=$.id===Ve.selectedId;return s.jsxs(U1,{$selected:X,$source:$.source,children:[s.jsx("input",{type:"radio",name:"approved_printer",checked:X,onChange:()=>Ft(ye=>ye&&{...ye,selectedId:$.id})}),s.jsxs("span",{className:"pr-left",children:[s.jsx("span",{className:"pr-ico",children:s.jsx(bs,{size:15})}),s.jsxs("span",{className:"pr-info",children:[s.jsxs("span",{className:"pr-name",children:[s.jsx("span",{children:$.name}),s.jsx("span",{className:"pr-tag",children:$.source==="NETWORK"?"Rede":$.source==="INSTALLED"?"Instalada":"Homologada"})]}),s.jsxs("span",{className:"pr-ip",children:[$.ip_address,$.model?` · ${$.model}`:""]})]})]}),s.jsx("span",{className:"pr-check",children:X&&s.jsx(Gn,{size:11,strokeWidth:2.4})})]},$.id)})}),s.jsxs(jo,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Risco Alto · Admin N2"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(pn,{type:"button",onClick:()=>Ft(null),children:"Cancelar"}),s.jsx(pn,{type:"button",$variant:"primary",disabled:!Ve.selectedId,onClick:Kt,children:"Instalar impressora"})]})]})]})}),Gt.open&&s.jsx(wi,{onClick:()=>qt({open:!1,task:null}),children:s.jsxs(Si,{onClick:$=>$.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[s.jsxs(ji,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ki,{$tone:"danger",children:s.jsx(gs,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Reiniciar estação de trabalho"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação de alto impacto"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Requer confirmação"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(fs,{type:"button",onClick:()=>qt({open:!1,task:null}),"aria-label":"Fechar",children:s.jsx(Hs,{size:15})})})]}),s.jsxs(gu,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ge(oe.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:oe.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Aviso na tela"}),s.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),s.jsx(So,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),s.jsxs(jo,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(pn,{type:"button",onClick:()=>qt({open:!1,task:null}),children:"Cancelar"}),s.jsxs(pn,{type:"button",$variant:"danger",onClick:Bo,children:[s.jsx(gs,{size:13}),s.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),ee&&(()=>{const X=vi({code:ee.taskCode,title:ee.title}).Icon,ye=hh(ee.status),Ie=W1(ee.summary),Ue=ee.status==="RUNNING"||ee.status==="DISPATCHED"||ee.status==="PENDING",jt=ee.status==="FAILED"||ee.status==="EXPIRED",Pt=jt?"error":Ue?"active":"done",tn=jt?"error":Ue?"pending":"done";return s.jsx(wi,{onClick:Kn,children:s.jsxs(Si,{onClick:it=>it.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${ee.title}`,children:[s.jsxs(ji,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ki,{$tone:ye.tone==="danger"?"danger":ye.tone==="warning"?"warning":"brand",children:s.jsx(X,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:ee.title}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ge(oe.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:oe.ip_address}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:ee.timestamp})]})]})]}),s.jsxs("div",{className:"mh-right",children:[s.jsxs(lh,{$color:ye.color,$bgColor:ye.bg,children:[s.jsx("span",{className:"dot"}),ye.label]}),s.jsx(fs,{type:"button",onClick:Kn,"aria-label":"Fechar",children:s.jsx(Hs,{size:15})})]})]}),s.jsxs(F1,{"aria-label":"Etapas da execução remota",children:[s.jsxs(mu,{$state:"done",children:[s.jsx("span",{className:"st-mark",children:s.jsx(Gn,{size:10,strokeWidth:2.5})}),s.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),s.jsxs(mu,{$state:Pt,children:[s.jsx("span",{className:"st-mark",children:Pt==="done"?s.jsx(Gn,{size:10,strokeWidth:2.5}):Pt==="error"?"!":"2"}),s.jsx("span",{className:"st-lbl",children:Pt==="active"?"Na fila do agente":"Enviada ao agente"})]}),s.jsxs(mu,{$state:tn,children:[s.jsx("span",{className:"st-mark",children:tn==="done"?s.jsx(Gn,{size:10,strokeWidth:2.5}):tn==="error"?"!":"3"}),s.jsx("span",{className:"st-lbl",children:tn==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ie.structured?s.jsx(D1,{children:Ie.items.map((it,qe)=>s.jsxs(B1,{children:[s.jsx("dt",{children:it.label}),s.jsx("dd",{children:it.value})]},qe))}):s.jsxs(fh,{$tone:ye.tone==="danger"?"danger":ye.tone==="warning"?"warning":"brand",children:[s.jsx("span",{className:"on-ico",children:jt?s.jsx(Gs,{size:16}):Ue?s.jsx(vs,{size:16}):s.jsx(Gn,{size:16})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:ye.lead}),s.jsx("span",{className:"on-msg",children:Ie.message})]})]}),s.jsxs(jo,{children:[s.jsx("div",{className:"mf-left",children:s.jsxs(pn,{type:"button",$variant:"ghost",$copied:dt==="report",onClick:()=>bt("report",Ie.message),title:"Copiar saída completa da tarefa",children:[dt==="report"?s.jsx(Gn,{size:13}):s.jsx(Io,{size:13}),s.jsx("span",{children:dt==="report"?"Copiado":"Copiar resultado"})]})}),s.jsxs("div",{className:"mf-right",children:[ee.taskRef&&!Ue&&s.jsxs(pn,{type:"button",onClick:()=>mr(ee.taskRef,ee.paramsRef||{}),children:[s.jsx(ml,{size:13}),s.jsx("span",{children:"Executar novamente"})]}),s.jsx(pn,{type:"button",$variant:"primary",onClick:Kn,children:"Fechar"})]})]})]})})})(),Dt&&s.jsx(wi,{onClick:()=>wt(!1),children:s.jsxs(Si,{onClick:$=>$.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[s.jsxs(ji,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ki,{$tone:"danger",children:s.jsx(hl,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Remover equipamento do painel"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação permanente"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Registrada na auditoria"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(fs,{type:"button",onClick:()=>wt(!1),"aria-label":"Fechar",children:s.jsx(Hs,{size:15})})})]}),s.jsxs(gu,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ge(oe.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:oe.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Setor"}),s.jsx("span",{className:"ts-v",children:ge(oe.sector_name||"N/D")})]})]}),s.jsx(So,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),s.jsxs(jo,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(pn,{type:"button",onClick:()=>wt(!1),children:"Cancelar"}),s.jsx(pn,{type:"button",$variant:"danger",onClick:async()=>{wt(!1),E&&await E(oe.id)},children:"Confirmar remoção"})]})]})]})}),N.open&&s.jsx(wi,{onClick:()=>!N.busy&&!N.ending&&T($=>({...$,open:!1})),children:s.jsxs(Si,{onClick:$=>$.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[s.jsxs(ji,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ki,{$tone:"brand",children:s.jsx(Ba,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:N.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ge(oe.hostname)}),s.jsx("span",{children:"·"}),s.jsxs("span",{className:"m-mono",children:["ID ",Va(((kn=N.connection)==null?void 0:kn.rustdesk_id)||(Z==null?void 0:Z.rustdesk_id))]})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(fs,{type:"button",onClick:()=>T($=>({...$,open:!1})),"aria-label":"Fechar",children:s.jsx(Hs,{size:15})})})]}),N.error&&s.jsx(So,{$tone:"danger",children:N.error}),N.step==="CONFIRM"?s.jsxs("form",{onSubmit:Rr,style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsxs(gu,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ge(oe.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"RustDesk ID"}),s.jsx("span",{className:"ts-v",children:Va(Z==null?void 0:Z.rustdesk_id)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Servidor"}),s.jsx("span",{className:"ts-v",children:(Z==null?void 0:Z.server_host)||"Self-Hosted"})]})]}),s.jsxs(k1,{children:[s.jsx("label",{htmlFor:"remote-session-reason",children:"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),s.jsx("input",{id:"remote-session-reason",type:"text",maxLength:255,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:N.reason,onChange:$=>T(X=>({...X,reason:$.target.value}))})]}),s.jsx(So,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),s.jsxs(jo,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(pn,{type:"button",disabled:N.busy,onClick:()=>T($=>({...$,open:!1})),children:"Cancelar"}),s.jsx(pn,{type:"submit",$variant:"primary",disabled:N.busy,"data-remote-confirm-connect":"true",children:N.busy?"Abrindo sessão...":"Conectar agora"})]})]})]}):s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsx(So,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),s.jsxs(_1,{children:[s.jsxs("a",{className:"ra-launch-primary",href:((On=N.connection)==null?void 0:On.launch_uri)||"#","data-remote-launch-uri":((Qr=N.connection)==null?void 0:Qr.launch_uri)||"",children:[s.jsx(Ba,{size:14}),s.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),s.jsx("a",{className:"ra-launch-secondary",href:((yr=N.connection)==null?void 0:yr.fallback_uri)||"#",children:s.jsx("span",{children:"Abrir rustdesk://"})})]}),s.jsxs(N1,{children:[s.jsxs("div",{className:"rc-row",children:[s.jsxs("div",{children:[s.jsx("div",{className:"rc-k",children:"ID da estação"}),s.jsx("div",{className:"rc-v",children:Va((Tt=N.connection)==null?void 0:Tt.rustdesk_id)})]}),s.jsxs("div",{children:[s.jsx("div",{className:"rc-k",children:"Servidor institucional"}),s.jsx("div",{className:"rc-v",children:((br=N.connection)==null?void 0:br.server_host)||"—"})]})]}),s.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[s.jsxs("div",{children:[s.jsxs("div",{className:"rc-k",children:[s.jsx(My,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),s.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:N.showPassword?((He=N.connection)==null?void 0:He.session_password)||"—":"••••••••••••••••••••"})]}),s.jsxs("div",{className:"rc-btns",children:[s.jsxs(pn,{type:"button",onClick:()=>T($=>({...$,showPassword:!$.showPassword})),children:[N.showPassword?s.jsx(_m,{size:13}):s.jsx(Nm,{size:13}),s.jsx("span",{children:N.showPassword?"Ocultar":"Mostrar"})]}),s.jsxs(pn,{type:"button",$copied:N.copiedPass,onClick:()=>{var $,X;($=N.connection)!=null&&$.session_password&&((X=navigator.clipboard)==null||X.writeText(N.connection.session_password).catch(()=>{}),T(ye=>({...ye,copiedPass:!0})),setTimeout(()=>T(ye=>({...ye,copiedPass:!1})),1800))},children:[N.copiedPass?s.jsx(Gn,{size:13}):s.jsx(Io,{size:13}),s.jsx("span",{children:N.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),s.jsxs(jo,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(pn,{type:"button",disabled:N.ending,onClick:()=>T($=>({...$,open:!1})),children:"Manter aberta"}),s.jsxs(pn,{type:"button",$variant:"danger",disabled:N.ending,"data-remote-end-session":"true",onClick:()=>{var $;return Pn(($=N.session)==null?void 0:$.session_uuid)},children:[s.jsx(gs,{size:13}),s.jsx("span",{children:N.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const mh={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},gh={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},xh={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function q1(e,r=15){switch(e){case"PRINTER":return s.jsx(bs,{size:r});case"SWITCH":return s.jsx(ud,{size:r});case"ROUTER":case"ACCESS_POINT":return s.jsx(Em,{size:r});case"UPS":return s.jsx(gs,{size:r});default:return s.jsx(kl,{size:r})}}function Y1(e){if(e==null||Number.isNaN(Number(e)))return"—";const r=Math.max(0,Math.floor(Number(e))),i=Math.floor(r/86400),l=Math.floor(r%86400/3600),d=Math.floor(r%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const K1=_.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Q1=_.aside`
  width: min(470px, 96vw);
  height: 100vh;
  background: ${({theme:e})=>e.colors.bgSurface};
  border-left: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  box-shadow: -8px 0 28px rgba(15, 23, 42, 0.14);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: ${({theme:e})=>e.colors.textPrimary};
`,X1=_.div`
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
`,J1=_.button`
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

  &:hover {
    color: ${({theme:e})=>e.colors.textPrimary};
    border-color: ${({theme:e})=>e.colors.borderStrong};
  }
`,Z1=_.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,yh=_.span`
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
`,eb=_.button`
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
`,tb=_.div`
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
`,Vr=_.section`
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
`,bh=_.div`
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
    color: ${({$warn:e,$crit:r})=>r?"#C81E1E":e?"#B45309":"#1E2420"};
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
`,nb=_.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,rb=_.div`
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
`,sb=_.div`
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
`,ob=_.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Gr=_.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 33px;
  padding: 0 11px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$variant:e,theme:r})=>e==="primary"?r.colors.brandPrimary:e==="danger"?"rgba(200, 30, 30, 0.35)":r.colors.borderStrong};
  background: ${({$variant:e,theme:r})=>e==="primary"?r.colors.brandPrimary:e==="danger"?"rgba(200, 30, 30, 0.06)":r.colors.bgSurface};
  color: ${({$variant:e,theme:r})=>e==="primary"?"#FFFFFF":e==="danger"?"#B91C1C":r.colors.textPrimary};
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
`,Ga=_.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,ib=_.div`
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
`,vh=_.div`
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
`,ab=_.div`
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
`,lb=_.div`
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
`,cb=_.table`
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
`,ub=_.div`
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid ${({$err:e,theme:r})=>e?"rgba(200,30,30,0.28)":r.colors.borderSubtle};
  background: ${({$err:e,theme:r})=>e?"rgba(200,30,30,0.06)":r.colors.bgSurfaceSubtle};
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
    color: ${({$err:e,theme:r})=>e?"#991B1B":r.colors.textMuted};
  }
`;function db({token:e,deviceId:r,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:f,onDeletedDevice:h,onUpdatedDevice:y,onOpenUnitInMap:b,onOpenProbeMachine:F}){var de,Re,me,ne,ee,Ee;const[A,D]=j.useState(null),[B,ae]=j.useState(30),[le,se]=j.useState(!0),[O,U]=j.useState(!1),[E,I]=j.useState(!1),[ue,V]=j.useState(null),Q=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",te=(i==null?void 0:i.role)==="ADMIN_N2",Z=j.useCallback(async()=>{if(!(!e||!r))try{const M=await Oe.getNetworkDeviceDetail(e,r,B);D(M)}catch(M){V({tone:"danger",text:M.message||"Falha ao carregar ativo de rede."})}finally{se(!1)}},[e,r,B]);if(j.useEffect(()=>{se(!0),V(null),Z()},[Z,l]),!r)return null;const m=(A==null?void 0:A.device)||null,Te=(A==null?void 0:A.snapshots)||[],Ce=(A==null?void 0:A.alerts)||[],be=(A==null?void 0:A.unit_probe)||null,W=(A==null?void 0:A.print_audit)||null,re=(m==null?void 0:m.metrics)||{},Ae=mh[m==null?void 0:m.device_type]||mh.OTHER,De=m!=null&&m.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:gh[m==null?void 0:m.health_status]||gh.UNKNOWN,_e=()=>{var Ye;const M=(m==null?void 0:m.ip_address)||(m==null?void 0:m.hostname);M&&((Ye=navigator.clipboard)==null||Ye.writeText(M).catch(()=>{}),I(!0),setTimeout(()=>I(!1),1800))},N=async()=>{var M;if(!(!m||O)){U(!0),V(null);try{const Ye=await Oe.probeNetworkDeviceNow(e,m.id);V({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((M=Ye.probe_machine)==null?void 0:M.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Ye){V({tone:"danger",text:Ye.message})}finally{U(!1)}}},T=async()=>{if(!(!m||O)){U(!0),V(null);try{const M=!m.maintenance_mode,Ye=await Oe.updateNetworkDevice(e,m.id,{maintenance_mode:M});V({tone:"ok",text:M?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),y==null||y(Ye.device),await Z()}catch(M){V({tone:"danger",text:M.message})}finally{U(!1)}}},q=async M=>{try{await Oe.acknowledgeNetworkAlert(e,M),await Z()}catch(Ye){V({tone:"danger",text:Ye.message})}},v=async(M,Ye)=>{if(!(!Q||O||!M)){U(!0),V(null);try{await Oe.dispatchAuthorizedTask(e,{machineId:M,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(m==null?void 0:m.name)||(m==null?void 0:m.ip_address)})`}),V({tone:"ok",text:`Reinício do Spooler enviado para ${Ye||"a estação"}. A fila deve normalizar em instantes.`})}catch(Ge){V({tone:"danger",text:Ge.message||"Falha ao reiniciar spooler."})}finally{U(!1)}}},z=async()=>{if(!(!m||!te||O)&&window.confirm(`Remover "${m.name}" (${m.ip_address||m.hostname||"sem IP"}) do monitoramento?`)){U(!0);try{await Oe.deleteNetworkDevice(e,m.id),h==null||h(m.id),d==null||d()}catch(M){V({tone:"danger",text:M.message}),U(!1)}}},Se=Math.max(20,...Te.map(M=>M.latency_ms!==null&&M.latency_ms!==void 0?Number(M.latency_ms):0));return s.jsx(K1,{onClick:d,"data-network-drawer":"true",children:s.jsxs(Q1,{onClick:M=>M.stopPropagation(),children:[s.jsxs(X1,{children:[s.jsxs("div",{className:"title-wrap",children:[s.jsxs("span",{className:"eyebrow",children:[q1(m==null?void 0:m.device_type,13),Ae.label,m!=null&&m.unit_name?` · ${m.unit_name}`:""]}),s.jsx("h2",{children:(m==null?void 0:m.name)||(le?"Carregando ativo...":"Ativo de Rede")}),m&&s.jsxs("div",{className:"sub-meta",children:[s.jsxs(yh,{$bg:De.bg,$fg:De.fg,$dot:De.dot,children:[s.jsx("span",{className:"dot"}),De.label]}),s.jsxs(eb,{type:"button",onClick:_e,title:m.ip_address?"Copiar endereço IP":"Copiar hostname",children:[m.ip_address||m.hostname||"Aguardando DHCP",E?s.jsx(Gn,{size:12}):s.jsx(Io,{size:12})]}),m.hostname&&m.ip_address&&s.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:m.hostname}),m.sector_name&&s.jsx("span",{children:m.sector_name})]})]}),s.jsx(J1,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:s.jsx(Hs,{size:16})})]}),s.jsxs(Z1,{children:[le&&!m&&s.jsx(Ga,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ue&&s.jsx(Ga,{$tone:ue.tone,children:ue.text}),m&&s.jsxs(s.Fragment,{children:[m.status_reason&&m.health_status!=="ONLINE"&&s.jsxs(Ga,{$tone:m.health_status==="OFFLINE"||m.health_status==="CRITICAL"?"danger":"warn",children:[s.jsx("strong",{children:"Diagnóstico:"})," ",m.status_reason]}),s.jsxs(tb,{children:[s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"Latência"}),s.jsx("span",{className:"val",children:m.latency_ms!==null&&m.latency_ms!==void 0?`${m.latency_ms} ms`:"—"})]}),s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"Perda"}),s.jsx("span",{className:"val",children:m.packet_loss_pct!==null&&m.packet_loss_pct!==void 0?`${m.packet_loss_pct}%`:"—"})]}),s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"Uptime"}),s.jsx("span",{className:"val",children:Y1(m.uptime_seconds)})]}),s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"SNMP"}),s.jsx("span",{className:"val",children:re.snmp_ok?"Ativo":re.ipp_ok?"IPP":"ICMP/TCP"})]})]}),s.jsxs(Vr,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(cd,{size:14})," Ações operacionais"]}),(be==null?void 0:be.elected_machine)&&s.jsxs("span",{className:"sec-sub",children:["Sonda: ",s.jsx("strong",{children:be.elected_machine.hostname}),be.failover_active?" (failover)":""]})]}),s.jsxs(ob,{children:[Q&&s.jsxs(Gr,{type:"button",$variant:"primary",onClick:N,disabled:O,children:[s.jsx(ml,{size:14})," Testar agora"]}),(be==null?void 0:be.elected_machine)&&F&&s.jsxs(Gr,{type:"button",onClick:()=>F(be.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[s.jsx(ul,{size:14}),be.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),m.management_url&&s.jsx(Gr,{type:"button",onClick:()=>window.open(m.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),m.sector_id&&b&&s.jsxs(Gr,{type:"button",onClick:()=>{b(m.unit_id,m.id),d==null||d()},children:[s.jsx(gl,{size:14})," Ver no Mapa 3D"]}),Q&&s.jsx(Gr,{type:"button",onClick:T,disabled:O,children:m.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),Q&&f&&s.jsxs(Gr,{type:"button",onClick:()=>f(m),children:[s.jsx(Hu,{size:14})," Editar"]}),te&&s.jsxs(Gr,{type:"button",$variant:"danger",onClick:z,disabled:O,children:[s.jsx(hl,{size:14})," Excluir"]})]})]}),m.device_type==="PRINTER"&&s.jsxs(s.Fragment,{children:[s.jsxs(Vr,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(bs,{size:14})," Tinta / Toner & Status de Hardware"]}),s.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[re.printer_status&&s.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:re.printer_status}),re.page_count!==null&&re.page_count!==void 0&&s.jsxs("span",{className:"sec-sub",children:[s.jsx("strong",{children:Number(re.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(re.printer_errors)&&re.printer_errors.length>0&&s.jsxs(Ga,{$tone:"danger",children:[s.jsx(Gs,{size:13,style:{verticalAlign:"middle",marginRight:5}}),s.jsx("strong",{children:"Erros detectados:"})," ",re.printer_errors.join(" · ")]}),Array.isArray(re.toners)&&re.toners.length>0?re.toners.map((M,Ye)=>{const Ge=M.level_pct,ut=Ge!==null&&Ge<=Number(m.toner_crit_pct??5),Xe=Ge!==null&&!ut&&Ge<=Number(m.toner_warn_pct??15),mt=M.color&&M.color.startsWith("#")?M.color:xh[M.color]||xh.black;return s.jsxs(bh,{$color:mt,$warn:Xe,$crit:ut,children:[s.jsxs("div",{className:"t-top",children:[s.jsx("span",{className:"t-name",children:M.name}),s.jsx("span",{className:"t-pct",children:Ge!==null?`${Ge}%`:M.supply_status||"OK"})]}),s.jsx("div",{className:"t-bar",children:s.jsx("div",{className:"t-fill",style:{width:`${Ge!==null?Ge:100}%`}})})]},`${M.name}-${Ye}`)}):s.jsx("span",{className:"sec-sub",children:re.snmp_ok||re.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),s.jsxs(Vr,{"data-printer-queue":"true",children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(vs,{size:14})," Fila de impressão ao vivo"]}),s.jsxs("span",{className:"sec-sub",children:[((de=W==null?void 0:W.live_queue)==null?void 0:de.length)||0," na fila das estações",(W==null?void 0:W.ipp_queued_count)!==null&&(W==null?void 0:W.ipp_queued_count)!==void 0?` · ${W.ipp_queued_count} na impressora (IPP)`:""]})]}),W!=null&&W.live_queue&&W.live_queue.length>0?W.live_queue.map(M=>s.jsxs(ub,{$err:!!M.is_error,children:[s.jsxs("div",{className:"q-main",children:[s.jsxs("span",{className:"q-title",children:[M.user_name," · ",M.machine_hostname]}),s.jsxs("span",{className:"q-sub",children:[M.job_status,M.pages_total>0?` · ${M.pages_printed}/${M.pages_total} pág(s)`:""]})]}),Q&&M.machine_id&&s.jsx(Gr,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:O,onClick:()=>v(M.machine_id,M.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${M.machine_id}-${M.spooler_job_id}-${M.id}`)):s.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),s.jsxs(Vr,{"data-printer-audit":"true",children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(kl,{size:14})," Impressões auditadas (por quem)"]}),s.jsx(ab,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(M=>s.jsx("button",{type:"button",className:B===M.d?"active":"",onClick:()=>ae(M.d),children:M.label},M.d))})]}),s.jsxs(lb,{children:[s.jsxs("div",{className:"mk",children:[s.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),s.jsx("span",{className:"mk-val",children:((Re=W==null?void 0:W.totals)==null?void 0:Re.pages_today)??0})]}),s.jsxs("div",{className:"mk",children:[s.jsxs("span",{className:"mk-lbl",children:["Págs (",B,"d)"]}),s.jsx("span",{className:"mk-val",children:((me=W==null?void 0:W.totals)==null?void 0:me.pages_period)??0})]}),s.jsxs("div",{className:"mk",children:[s.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),s.jsx("span",{className:"mk-val",children:((ne=W==null?void 0:W.totals)==null?void 0:ne.jobs_period)??0})]}),s.jsxs("div",{className:"mk",children:[s.jsx("span",{className:"mk-lbl",children:"Erros"}),s.jsx("span",{className:"mk-val",style:{color:(((ee=W==null?void 0:W.totals)==null?void 0:ee.errors_period)||0)>0?"#C81E1E":void 0},children:((Ee=W==null?void 0:W.totals)==null?void 0:Ee.errors_period)??0})]})]}),W!=null&&W.by_user&&W.by_user.length>0?s.jsxs(s.Fragment,{children:[s.jsxs(cb,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Usuário"}),s.jsx("th",{children:"Estação"}),s.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),s.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),s.jsx("tbody",{children:W.by_user.slice(0,8).map(M=>s.jsxs("tr",{children:[s.jsx("td",{style:{fontWeight:600},children:M.user_name}),s.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(M.machines||[]).join(", ")||"—"}),s.jsx("td",{className:"num",children:M.jobs_count}),s.jsx("td",{className:"num",children:M.pages_total})]},M.user_name))})]}),W.recent_jobs&&W.recent_jobs.length>0&&s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[s.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),W.recent_jobs.slice(0,6).map(M=>s.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[s.jsxs("span",{children:[s.jsx("strong",{children:M.user_name})," · ",M.machine_hostname]}),s.jsxs("span",{style:{fontFamily:"monospace",color:M.status==="ERROR"?"#C81E1E":"#334155"},children:[M.status==="ERROR"?"Erro":`${M.pages} pág`," ·"," ",new Date(M.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},M.id))]})]}):s.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(m.device_type==="SWITCH"||m.device_type==="ROUTER"||m.device_type==="ACCESS_POINT")&&s.jsxs(Vr,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(ud,{size:14})," Interfaces & Portas"]}),re.ports_total?s.jsxs("span",{className:"sec-sub",children:[s.jsx("strong",{children:re.ports_up??0})," / ",re.ports_total," UP"]}):null]}),Array.isArray(re.ports)&&re.ports.length>0?s.jsx(nb,{children:re.ports.map(M=>s.jsxs(rb,{$up:M.status==="UP",title:`${M.name} — ${M.status}${M.speed_mbps?` (${M.speed_mbps} Mbps)`:""}`,children:[s.jsxs("div",{className:"p-top",children:[s.jsxs("span",{children:["#",M.index]}),s.jsx("span",{className:"p-dot"})]}),s.jsx("span",{className:"p-name",children:M.name}),s.jsx("span",{className:"p-spd",children:M.status==="UP"?M.speed_mbps>=1e3?`${(M.speed_mbps/1e3).toFixed(0)} Gbps`:M.speed_mbps?`${M.speed_mbps} Mbps`:"UP":"DOWN"})]},`${M.index}-${M.name}`))}):s.jsx("span",{className:"sec-sub",children:re.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),m.device_type==="UPS"&&s.jsxs(Vr,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(gs,{size:14})," Energia & Bateria (UPS-MIB)"]}),s.jsxs(yh,{$bg:re.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:re.on_battery?"#991B1B":"#166534",$dot:re.on_battery?"#C81E1E":"#1F7A54",children:[s.jsx("span",{className:"dot"}),re.on_battery?"Em bateria":"Rede elétrica"]})]}),s.jsxs(bh,{$color:re.battery_pct!==null&&re.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:re.battery_pct!==null&&re.battery_pct<=25,children:[s.jsxs("div",{className:"t-top",children:[s.jsx("span",{className:"t-name",children:"Carga da bateria"}),s.jsx("span",{className:"t-pct",children:re.battery_pct!==null&&re.battery_pct!==void 0?`${re.battery_pct}%`:"—"})]}),s.jsx("div",{className:"t-bar",children:s.jsx("div",{className:"t-fill",style:{width:`${re.battery_pct??0}%`}})})]}),s.jsxs(vh,{children:[s.jsx("span",{className:"k",children:"Tensão entrada"}),s.jsx("span",{className:"v mono",children:re.input_voltage!==null&&re.input_voltage!==void 0?`${re.input_voltage} V`:"—"}),s.jsx("span",{className:"k",children:"Carga saída"}),s.jsx("span",{className:"v mono",children:re.output_load_pct!==null&&re.output_load_pct!==void 0?`${re.output_load_pct}%`:"—"})]})]}),Te.length>0&&s.jsxs(Vr,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(vs,{size:14})," Últimas ",Te.length," sondagens"]}),s.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),s.jsx(sb,{children:Te.map((M,Ye)=>{const Ge=M.health_status==="OFFLINE"||M.health_status==="CRITICAL",ut=M.health_status==="WARNING",Xe=Ge?100:Math.max(18,Math.min(100,Math.round((M.latency_ms||3)/Se*100))),mt=Ge?"#C81E1E":ut?"#D97706":"#1F7A54";return s.jsx("div",{className:"bar",style:{height:`${Xe}%`,background:mt},title:`${M.health_status} · ${M.latency_ms!==null?`${M.latency_ms}ms`:"sem resposta"}`},M.id||Ye)})})]}),Ce.length>0&&s.jsxs(Vr,{children:[s.jsx("div",{className:"sec-head",children:s.jsxs("span",{className:"sec-title",children:[s.jsx(Gs,{size:14})," Histórico de alertas (",Ce.length,")"]})}),Ce.slice(0,6).map(M=>s.jsxs(ib,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"a-msg",children:M.message}),s.jsxs("div",{className:"a-meta",children:[M.status," · ",M.alert_type,M.acknowledged_by?` · Reconhecido por ${M.acknowledged_by}`:""]})]}),M.status==="OPEN"&&Q&&s.jsxs(Gr,{type:"button",onClick:()=>q(M.id),children:[s.jsx(Oy,{size:13})," Reconhecer"]})]},M.id))]}),s.jsxs(Vr,{children:[s.jsx("div",{className:"sec-head",children:s.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),s.jsxs(vh,{children:[s.jsx("span",{className:"k",children:"Fabricante"}),s.jsx("span",{className:"v",children:m.vendor||"—"}),s.jsx("span",{className:"k",children:"Modelo"}),s.jsx("span",{className:"v",children:m.model||"—"}),s.jsx("span",{className:"k",children:"Hostname (DHCP)"}),s.jsx("span",{className:"v mono",children:m.hostname||m.sys_name||"—"}),s.jsx("span",{className:"k",children:"MAC Address"}),s.jsx("span",{className:"v mono",children:m.mac_address||"—"}),s.jsx("span",{className:"k",children:"Rastreio DHCP"}),s.jsx("span",{className:"v",children:m.hostname&&m.mac_address?"Automático (Hostname/DNS + MAC)":m.hostname?"Automático (Hostname/DNS)":m.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),s.jsx("span",{className:"k",children:"Portas abertas"}),s.jsx("span",{className:"v mono",children:Array.isArray(re.open_ports)&&re.open_ports.length>0?re.open_ports.join(", "):"—"}),s.jsx("span",{className:"k",children:"sysDescr"}),s.jsx("span",{className:"v",children:m.sys_descr||"—"}),s.jsx("span",{className:"k",children:"Intervalo"}),s.jsxs("span",{className:"v mono",children:[m.poll_interval_sec,"s"]}),s.jsx("span",{className:"k",children:"Última sonda"}),s.jsx("span",{className:"v",children:m.last_checked_at?`${new Date(m.last_checked_at).toLocaleString("pt-BR")} (${m.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const wh=86400,pb=180,fb=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],yt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Wv="#2563EB",Ti="#0F766E",Vv="#475569";function xu(e){const r=Math.max(0,Math.floor(Number(e||0)));if(r<60)return"<1M";const i=Math.floor(r/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function Gv(e,r=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=r)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],f=Math.max(5,r-d.length-1);return`${i.slice(0,f)}…${d}`}return`${i.slice(0,r-1)}…`}function $m(e,r=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,f=Number.isFinite(d),h=l&&f?Math.max(0,Math.floor((r-d)/1e3)):null,y=!!(l&&f&&h>=wh),b=nd(e==null?void 0:e.agent_version,"2.3.0"),F=e==null?void 0:e.idle_seconds,A=!l&&!b&&F!==null&&F!==void 0&&Number.isFinite(Number(F)),D=A?Math.max(0,Math.floor(Number(F))):null,B=!!(A&&D>=pb),ae=!!(A&&D>=wh),le=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),se=y?"OFFLINE_24H":i,O=yt[se]||yt.NORMAL;let U="ONLINE",E="ONLINE";if(i==="CRITICAL")U="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")U="ATENÇÃO",E="ATENÇÃO";else if(l)if(f){const ue=xu(h);U=`OFFLINE · ${ue}`,E=y?`OFF · ${ue}`:`OFFLINE · ${ue}`}else U="OFFLINE",E="OFFLINE";else B&&(U="ONLINE · OCIOSO",E="OCIOSO");let I=15;return i==="CRITICAL"?I=90:y?I=72:i==="WARNING"?I=58:l?I=34:B&&(I=24),le>0&&(I+=50+Math.min(20,le*4)),{rawHealth:i,visualKey:se,visual:O,isOnline:!l,isOffline:l,isOffline24h:y,hasValidLastSeen:f,offlineSeconds:h,offlineDurationShort:l&&f?xu(h):null,hasReliableIdle:A,idleSeconds:D,idleDurationShort:A&&D>=60?xu(D):null,isOnlineIdle:B,isIdle24h:ae,pendingMessages:le,statusLabel:U,compactStatusLabel:E,priority:I}}function hb(e,r="ALL",i=Date.now()){if(!r||r==="ALL")return!0;const l=$m(e,i);switch(r){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function mb(e=[],r=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=$m(l,r);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const Ro="__NO_NEIGHBORHOOD__",gb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Sh={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Ws(e){return ge(String((e==null?void 0:e.neighborhood)||"").trim())}function To(e){return Ws(e)||Ro}function qa(e){return e===Ro?"Sem bairro":e}function jh(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const xb=Bi`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,yb=_.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1;
`,bb=_.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 9px;
  max-width: min(410px, 100%);
  min-width: 0;
  overflow: hidden;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$open:e,$hasFilter:r,theme:i})=>e?i.colors.brandPrimary:r?"rgba(45, 106, 79, 0.34)":i.colors.borderStrong};
  background: ${({$open:e,theme:r})=>e?r.colors.bgSurfaceSubtle:r.colors.bgSurface};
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
    border-color: ${({$open:e,theme:r})=>e?r.colors.brandPrimary:"rgba(30, 36, 32, 0.28)"};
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
    color: ${({$hasFilter:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textSecondary};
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
    background: ${({$dotColor:e})=>e||yt.CRITICAL.accent};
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

  @media (max-width: 1380px) {
    gap: 5px;
    padding: 0 8px;
    .p-bairro,
    .p-sep {
      display: none;
    }
    .p-unit {
      max-width: 155px;
    }
  }
`,vb=_.div`
  display: inline-flex;
  align-items: center;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: ${({theme:e})=>e.radius.sm};
  background: ${({theme:e})=>e.colors.bgSurface};
  flex-shrink: 0;

  @media (max-width: 1340px) {
    display: none;
  }
  flex-shrink: 0;
`,kh=_.button`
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
`,wb=_.div`
  position: absolute;
  top: calc(100% + 7px);
  left: 0;
  width: min(448px, calc(100vw - 32px));
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderStrong};
  border-radius: ${({theme:e})=>e.radius.lg};
  box-shadow: ${({theme:e})=>e.shadows.lg};
  z-index: 90;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  pointer-events: auto;
  animation: ${xb} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Sb=_.div`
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
`,jb=_.button`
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
`,kb=_.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,Nh=_.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,theme:r})=>e?"rgba(45, 106, 79, 0.48)":r.colors.borderSubtle};
  background: ${({$active:e,theme:r})=>e?"rgba(45, 106, 79, 0.11)":r.colors.bgSurface};
  color: ${({$active:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textSecondary};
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
    background: ${({$active:e,theme:r})=>e?"rgba(45, 106, 79, 0.15)":r.colors.bgSurfaceHover};
    color: ${({$active:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textPrimary};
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
    background: ${yt.CRITICAL.accent};
    flex-shrink: 0;
  }

  .n-cnt {
    font-family: ${({theme:e})=>e.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.67rem;
    font-weight: 600;
    color: ${({$active:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textSecondary};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:active {
      transform: none;
    }
  }
`,Nb=_.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,_b=_.div`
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
`,Eb=_.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 40px;
  padding: 7px 12px;
  border: none;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({$highlighted:e,$selected:r,theme:i})=>r?"rgba(45, 106, 79, 0.08)":e?i.colors.bgSurfaceHover:i.colors.bgSurface};
  color: ${({theme:e})=>e.colors.textPrimary};
  text-align: left;
  cursor: pointer;
  transition: background 120ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$selected:e,theme:r})=>e?"rgba(45, 106, 79, 0.12)":r.colors.bgSurfaceHover};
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
    color: ${({$selected:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textPrimary};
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
    color: ${yt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${yt.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${Ti};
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
`,Cb=_.div`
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
`,$b=_.div`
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
`;function Ib({units:e=[],selectedUnitId:r=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Ae,De,_e;const[f,h]=j.useState(!1),[y,b]=j.useState(""),[F,A]=j.useState(0),D=j.useRef(null),B=j.useRef(null),ae=j.useMemo(()=>e.find(N=>Number(N.id)===Number(r))||e[0]||null,[e,r]),le=j.useMemo(()=>{var T,q;const N=new Map;for(const v of e){const z=To(v),Se=N.get(z)||{key:z,label:qa(z),count:0,criticalCount:0,totalMachines:0};Se.count+=1,Se.criticalCount+=Number(((T=v.summary)==null?void 0:T.CRITICAL)||0),Se.totalMachines+=Number(((q=v.summary)==null?void 0:q.total)||0),N.set(z,Se)}return[...N.values()].sort((v,z)=>v.key===Ro?1:z.key===Ro?-1:v.label.localeCompare(z.label,"pt-BR"))},[e]),se=j.useMemo(()=>i==="ALL"?"ALL":le.some(N=>N.key===i)?i:"ALL",[i,le]),O=j.useMemo(()=>se==="ALL"?e:e.filter(N=>To(N)===se),[e,se]),U=j.useMemo(()=>{const N=jh(y.trim());return N?O.filter(T=>jh(`${ge(T.name)} ${T.code||""} ${Ws(T)} ${Sh[T.unit_type]||T.unit_type||""}`).includes(N)):O},[O,y]),E=j.useMemo(()=>{if(!(se==="ALL"&&!y.trim()&&le.length>1))return[{key:"FLAT",label:null,items:U}];const T=new Map;for(const q of U){const v=To(q);T.has(v)||T.set(v,{key:v,label:qa(v),items:[]}),T.get(v).items.push(q)}return[...T.values()].sort((q,v)=>q.key===Ro?1:v.key===Ro?-1:q.label.localeCompare(v.label,"pt-BR"))},[U,se,y,le.length]),I=j.useMemo(()=>E.flatMap(N=>N.items),[E]);j.useEffect(()=>{if(!f)return;const N=T=>{D.current&&!D.current.contains(T.target)&&h(!1)};return document.addEventListener("mousedown",N),()=>document.removeEventListener("mousedown",N)},[f]),j.useEffect(()=>{const N=T=>{var q,v;if((T.ctrlKey||T.metaKey)&&T.key.toLowerCase()==="k"){const z=String(((q=document.activeElement)==null?void 0:q.tagName)||"").toLowerCase();if(!!((v=document.activeElement)!=null&&v.closest('[role="dialog"]'))&&(z==="input"||z==="textarea"||z==="select"))return;T.preventDefault(),h(de=>!de)}else T.key==="Escape"&&f&&h(!1)};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[f]),j.useEffect(()=>{if(f){const N=I.findIndex(T=>Number(T.id)===Number(r));A(N>=0?N:0),setTimeout(()=>{var T;return(T=B.current)==null?void 0:T.focus()},20)}else b("")},[f]),j.useEffect(()=>{A(0)},[se,y]);const ue=N=>{N&&(d&&d(N.id),h(!1))},V=N=>{if(O.length<=1)return;const T=O.findIndex(v=>Number(v.id)===Number(r)),q=T<0?0:(T+N+O.length)%O.length;d&&d(O[q].id)},Q=N=>{if(N.key==="ArrowDown")N.preventDefault(),I.length>0&&A(T=>(T+1)%I.length);else if(N.key==="ArrowUp")N.preventDefault(),I.length>0&&A(T=>(T-1+I.length)%I.length);else if(N.key==="Enter"){N.preventDefault();const T=I[F];T&&ue(T)}else N.key==="Escape"&&(N.preventDefault(),h(!1))},te=se!=="ALL"?qa(se):Ws(ae)||"Todas",Z=ge((ae==null?void 0:ae.name)||"Selecionar unidade"),m=Number(((Ae=ae==null?void 0:ae.summary)==null?void 0:Ae.total)||0),Te=Number(((De=ae==null?void 0:ae.summary)==null?void 0:De.CRITICAL)||0)>0,Ce=Number(((_e=ae==null?void 0:ae.summary)==null?void 0:_e.OFFLINE_24H)||0)>0,be=Te?yt.CRITICAL.accent:Ce?yt.OFFLINE_24H.accent:null,W=O.findIndex(N=>Number(N.id)===Number(r)),re=se==="ALL"?"todas as unidades":`bairro ${qa(se)}`;return s.jsxs(yb,{ref:D,"data-unit-picker":"root",children:[s.jsxs(bb,{type:"button","data-unit-picker":"trigger",$open:f,$hasFilter:se!=="ALL",$dotColor:be,"aria-haspopup":"listbox","aria-expanded":f,title:`Unidade ativa: ${Z} · ${te} (${m} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h(N=>!N),children:[s.jsxs("span",{className:"p-bairro",children:[s.jsx(gl,{size:12}),s.jsx("span",{children:te})]}),s.jsx("span",{className:"p-sep","aria-hidden":"true"}),s.jsx("span",{className:"p-unit",children:Z}),s.jsx("span",{className:"p-cnt",children:m}),be&&s.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),s.jsx("span",{className:"p-chev","aria-hidden":"true",children:s.jsx(cl,{size:13})})]}),O.length>1&&s.jsxs(vb,{"aria-label":"Alternar rapidamente entre unidades",children:[s.jsx(kh,{type:"button","data-unit-picker":"prev",onClick:()=>V(-1),title:`Unidade anterior em ${re} (${W>=0?`${W+1}/${O.length}`:O.length})`,"aria-label":`Unidade anterior em ${re}`,children:s.jsx(ld,{size:13})}),s.jsx(kh,{type:"button","data-unit-picker":"next",onClick:()=>V(1),title:`Próxima unidade em ${re} (${W>=0?`${W+1}/${O.length}`:O.length})`,"aria-label":`Próxima unidade em ${re}`,children:s.jsx(Uu,{size:13})})]}),f&&s.jsxs(wb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[s.jsxs(Sb,{children:[s.jsx("span",{className:"s-ico","aria-hidden":"true",children:s.jsx(km,{size:14})}),s.jsx("input",{ref:B,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:y,onChange:N=>b(N.target.value),onKeyDown:Q}),y&&s.jsx(jb,{type:"button",onClick:()=>b(""),title:"Limpar busca","aria-label":"Limpar busca",children:s.jsx(Hs,{size:13})})]}),s.jsxs(kb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[s.jsxs(Nh,{type:"button",role:"tab","aria-selected":se==="ALL","data-neighborhood-chip":"ALL",$active:se==="ALL",onClick:()=>l&&l("ALL"),children:[s.jsx("span",{children:"Todos"}),s.jsx("span",{className:"n-cnt",children:e.length})]}),le.map(N=>{const T=se===N.key;return s.jsxs(Nh,{type:"button",role:"tab","aria-selected":T,"data-neighborhood-chip":N.key,$active:T,onClick:()=>l&&l(T?"ALL":N.key),title:`${N.label}: ${N.count} ${N.count===1?"unidade":"unidades"} (${N.totalMachines} PCs)`,children:[N.criticalCount>0&&s.jsx("span",{className:"n-dot","aria-hidden":"true"}),s.jsx("span",{children:N.label}),s.jsx("span",{className:"n-cnt",children:N.count})]},N.key)})]}),s.jsx(Nb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:I.length===0?s.jsxs(Cb,{children:[s.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),s.jsx("button",{type:"button",onClick:()=>{b(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(N=>s.jsxs(Vt.Fragment,{children:[N.label&&s.jsxs(_b,{children:[s.jsxs("span",{className:"g-left",children:[s.jsx(gl,{size:11}),s.jsx("span",{children:N.label})]}),s.jsxs("span",{className:"g-cnt",children:[N.items.length," ",N.items.length===1?"unidade":"unidades"]})]}),N.items.map(T=>{var M,Ye,Ge,ut;const q=I.findIndex(Xe=>Number(Xe.id)===Number(T.id)),v=Number(T.id)===Number(r),z=q===F,Se=ge(T.name),de=Ws(T),Re=Sh[T.unit_type]||T.unit_type||"USF",me=Number(((M=T.summary)==null?void 0:M.total)||0),ne=Number(((Ye=T.summary)==null?void 0:Ye.CRITICAL)||0),ee=Number(((Ge=T.summary)==null?void 0:Ge.OFFLINE_24H)||0),Ee=Number(((ut=T.summary)==null?void 0:ut.pending_messages)||0);return s.jsxs(Eb,{type:"button",role:"option","aria-selected":v,"data-unit-option":T.id,$selected:v,$highlighted:z,onMouseEnter:()=>A(q),onClick:()=>ue(T),children:[s.jsxs("div",{className:"u-main",children:[s.jsx("div",{className:"u-title",children:s.jsx("span",{className:"u-name-txt",children:Se})}),s.jsxs("div",{className:"u-sub",children:[s.jsx("span",{children:Re}),T.code&&s.jsxs("span",{children:["· ",T.code]}),!N.label&&de&&s.jsxs("span",{children:["· ",de]})]})]}),s.jsxs("div",{className:"u-right",children:[ne>0&&s.jsxs("span",{className:"u-stat u-stat-crit",title:`${ne} em estado crítico`,children:["● ",ne]}),ee>0&&s.jsxs("span",{className:"u-stat u-stat-off24",title:`${ee} offline há mais de 24h`,children:[s.jsx(vs,{size:10}),ee]}),Ee>0&&s.jsxs("span",{className:"u-stat u-stat-msg",title:`${Ee} mensagem(ns) pendente(s)`,children:[s.jsx(Ai,{size:10}),Ee]}),s.jsxs("span",{className:"u-pcs",children:[me," ",me===1?"PC":"PCs"]}),s.jsx("span",{className:"u-check","aria-hidden":"true",children:v&&s.jsx(Gn,{size:13,strokeWidth:2.4})})]})]},T.id)})]},N.key))}),s.jsxs($b,{children:[s.jsxs("span",{children:[I.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",le.length," ",le.length===1?"bairro":"bairros"]}),s.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Rb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],yu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Ab=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function _h(e,r="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||r}function Eh(e,r=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(r||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const Tb=_.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,Pb=_.div`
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
`,Mb=_.div`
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
`,zb=_.button`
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
`,Ch=_.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,ko=_.button`
  padding: 7px 12px;
  border: 1px solid ${({$active:e,$danger:r})=>e?r?"#DC2626":"#52796B":"transparent"};
  border-bottom: none;
  border-radius: 6px 6px 0 0;
  background: ${({$active:e})=>e?"#FFFFFF":"transparent"};
  color: ${({$active:e,$danger:r})=>r?"#DC2626":e?"#242925":"#737B75"};
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  margin-bottom: -1px;

  &:hover {
    color: ${({$danger:e})=>e?"#B91C1C":"#242925"};
  }
`,Lb=_.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,No=_.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,fn=_.div`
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
`,Ob=_.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,Fb=_.button`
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
`,bu=_.label`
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
`,Db=_.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Bb=_.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,_i=_.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,Hb=_.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,$h=_.button`
  height: 36px;
  padding: 0 16px;
  border-radius: 7px;
  font-family: ${({theme:e})=>e.fonts.sans};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${({$variant:e,theme:r})=>e==="primary"?r.colors.brandPrimary:e==="danger"?r.colors.status.CRITICAL:r.colors.borderStrong};
  background: ${({$variant:e,theme:r})=>e==="primary"?r.colors.brandPrimary:e==="danger"?r.colors.status.CRITICAL:r.colors.bgSurface};
  color: ${({$variant:e,theme:r})=>e==="primary"||e==="danger"?"#FFFFFF":r.colors.textPrimary};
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
`;function Ub({isOpen:e,initialMode:r="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:f=[],onClose:h,onCreateUnit:y,onUpdateUnit:b,onDeleteUnit:F,onCreateSector:A,onUpdateSector:D,onDeleteSector:B,onApplyCorporateTemplate:ae=null,onReorganizeUnitLayout:le=null,defaultFloorLevel:se=1}){var Qn;const[O,U]=j.useState(r),[E,I]=j.useState(!1),[ue,V]=j.useState(""),[Q,te]=j.useState(""),[Z,m]=j.useState(""),[Te,Ce]=j.useState(!1),[be,W]=j.useState("USF"),[re,Ae]=j.useState(""),[De,_e]=j.useState(""),[N,T]=j.useState(!0),[q,v]=j.useState(""),z=j.useMemo(()=>{const G=new Set(gb);for(const ze of i){const bt=Ws(ze);bt&&G.add(bt)}return[...G].sort((ze,bt)=>ze.localeCompare(bt,"pt-BR"))},[i]),[Se,de]=j.useState(""),[Re,me]=j.useState(""),[ne,ee]=j.useState(!1),[Ee,M]=j.useState("CONS"),[Ye,Ge]=j.useState(1),[ut,Xe]=j.useState(!0),[mt,tt]=j.useState(!0),[Sn,an]=j.useState(!1),[Jt,dt]=j.useState(""),[Ot,Zt]=j.useState(""),[jn,Ve]=j.useState("9"),[Ft,Gt]=j.useState("5"),[qt,Dt]=j.useState(""),wt=j.useMemo(()=>i.filter(G=>Number(G.id)!==Number(l==null?void 0:l.id)),[i,l]),St=j.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(G=>Number(G.id)!==Number(d==null?void 0:d.id)),[l,d]),Nt=j.useMemo(()=>d?f.filter(G=>Number(G.sector_id)===Number(d.id)).length:0,[f,d]),dr=Number(((Qn=l==null?void 0:l.summary)==null?void 0:Qn.total)??f.length??0),Ir=l==null?void 0:l.id,Kn=d==null?void 0:d.id;if(j.useEffect(()=>{var G,ze;e&&(U(r),V(""),I(!1),r==="CREATE_UNIT"?(te(""),m(""),Ce(!1),W("USF"),Ae(""),_e(""),T(!0)):r==="EDIT_UNIT"&&l?(te(ge(l.name||"")),m(l.code||""),Ce(!0),W(l.unit_type||"USF"),Ae(Ws(l)),_e(ge(l.address||""))):r==="DELETE_UNIT"?v((G=wt[0])!=null&&G.id?String(wt[0].id):""):r==="CREATE_SECTOR"?(de(""),me(""),ee(!1),M((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ge(Math.max(1,Number(se||1))),Xe(!0),tt(!0),an(!1),dt(""),Zt(""),Ve((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Gt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):r==="EDIT_SECTOR"&&d?(de(ge(d.name||"")),me(d.code||""),ee(!0),M(Eh(d,l==null?void 0:l.unit_type)),Ge(Math.max(1,Number(d.floor_level||1))),Xe(!1),an(!1),dt(String(d.bounds_x??0)),Zt(String(d.bounds_z??0)),Ve(String(d.width_3d??9)),Gt(String(d.depth_3d??5))):r==="DELETE_SECTOR"&&Dt((ze=St[0])!=null&&ze.id?String(St[0].id):""))},[e,r,Ir,Kn]),!e)return null;const nt=G=>{var ze,bt;V(""),U(G),G==="CREATE_UNIT"?(te(""),m(""),Ce(!1),W("USF"),Ae(""),_e(""),T(!0)):G==="EDIT_UNIT"&&l?(te(ge(l.name||"")),m(l.code||""),Ce(!0),W(l.unit_type||"USF"),Ae(Ws(l)),_e(ge(l.address||""))):G==="DELETE_UNIT"?v((ze=wt[0])!=null&&ze.id?String(wt[0].id):""):G==="CREATE_SECTOR"?(de(""),me(""),ee(!1),M((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ge(Math.max(1,Number(se||1))),Xe(!0),tt(!0),an(!1),dt(""),Zt(""),Ve((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Gt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):G==="EDIT_SECTOR"&&d?(de(ge(d.name||"")),me(d.code||""),ee(!0),M(Eh(d,l==null?void 0:l.unit_type)),Ge(Math.max(1,Number(d.floor_level||1))),Xe(!1),an(!1),dt(String(d.bounds_x??0)),Zt(String(d.bounds_z??0)),Ve(String(d.width_3d??9)),Gt(String(d.depth_3d??5))):G==="DELETE_SECTOR"&&Dt((bt=St[0])!=null&&bt.id?String(St[0].id):"")},hn=async G=>{G.preventDefault(),V(""),I(!0);try{O==="CREATE_UNIT"?await y({name:Q,code:Z,unit_type:be,neighborhood:re,address:De,create_default_sectors:N,corporate_template:be==="SEDE"?N:!1}):O==="EDIT_UNIT"&&l?await b(l.id,{name:Q,code:Z,unit_type:be,neighborhood:re,address:De}):O==="DELETE_UNIT"&&l?await F(l.id,{target_unit_id:q?Number(q):void 0}):O==="CREATE_SECTOR"&&l?await A(l.id,{name:Se,code:Re,room_theme:Ee,floor_level:Number(Ye||1),auto_size:mt,...mt?{}:{width_3d:Number(jn||9),depth_3d:Number(Ft||5)},...ut?{}:{bounds_x:Jt===""?void 0:Number(Jt),bounds_z:Ot===""?void 0:Number(Ot)}}):O==="EDIT_SECTOR"&&d?await D(d.id,{name:Se,code:Re,room_theme:Ee,floor_level:Number(Ye||1),width_3d:Number(jn||9),depth_3d:Number(Ft||5),bounds_x:Jt===""?void 0:Number(Jt),bounds_z:Ot===""?void 0:Number(Ot)}):O==="DELETE_SECTOR"&&d&&await B(d.id,{target_sector_id:qt?Number(qt):void 0}),h()}catch(ze){V((ze==null?void 0:ze.message)||"Não foi possível concluir a operação.")}finally{I(!1)}},Rr=O==="EDIT_SECTOR"||O==="DELETE_SECTOR",Pn={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${ge((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${ge((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${ge((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${ge((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${ge((d==null?void 0:d.name)||"")}`}[O];return s.jsx(Tb,{onClick:()=>!E&&h(),children:s.jsxs(Pb,{onClick:G=>G.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsxs(Mb,{children:[s.jsxs("div",{children:[s.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?ge(l.code):"RMM"]}),s.jsx("div",{className:"m-title",children:Pn})]}),s.jsx(zb,{type:"button",onClick:()=>!E&&h(),title:"Fechar",children:"✕"})]}),Rr?s.jsxs(Ch,{children:[s.jsx(ko,{type:"button",$active:O==="EDIT_SECTOR",onClick:()=>nt("EDIT_SECTOR"),children:"Editar Setor"}),s.jsx(ko,{type:"button",$danger:!0,$active:O==="DELETE_SECTOR",onClick:()=>nt("DELETE_SECTOR"),children:"Excluir Setor"})]}):s.jsxs(Ch,{children:[s.jsx(ko,{type:"button",$active:O==="CREATE_UNIT",onClick:()=>nt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&s.jsxs(s.Fragment,{children:[s.jsx(ko,{type:"button",$active:O==="CREATE_SECTOR",onClick:()=>nt("CREATE_SECTOR"),children:"+ Novo Setor"}),s.jsx(ko,{type:"button",$active:O==="EDIT_UNIT",onClick:()=>nt("EDIT_UNIT"),children:"Editar Unidade"}),s.jsx(ko,{type:"button",$danger:!0,$active:O==="DELETE_UNIT",onClick:()=>nt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),s.jsxs(Lb,{onSubmit:hn,children:[ue&&s.jsx(_i,{$tone:"danger",children:ue}),(O==="CREATE_UNIT"||O==="EDIT_UNIT")&&s.jsxs(s.Fragment,{children:[s.jsxs(No,{$cols:"2fr 1fr",children:[s.jsxs(fn,{children:[s.jsx("label",{children:"Nome da Unidade de Saúde *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:Q,onChange:G=>{const ze=G.target.value;te(ze),!Te&&O==="CREATE_UNIT"&&m(_h(ze,"UNI"))}})]}),s.jsxs(fn,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única"})]}),s.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:Z,onChange:G=>{Ce(!0),m(G.target.value.toUpperCase())}})]})]}),s.jsxs(No,{$cols:"1fr 1fr",children:[s.jsxs(fn,{children:[s.jsx("label",{children:"Tipo de Estabelecimento"}),s.jsx("select",{value:be,onChange:G=>W(G.target.value),children:Rb.map(G=>s.jsx("option",{value:G.value,children:G.label},G.value))})]}),s.jsxs(fn,{children:[s.jsxs("label",{children:["Bairro / Distrito",s.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),s.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:re,onChange:G=>Ae(G.target.value)}),s.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:z.map(G=>s.jsx("option",{value:G},G))})]})]}),s.jsxs(fn,{children:[s.jsx("label",{children:"Endereço / Referência"}),s.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:De,onChange:G=>_e(G.target.value)})]}),O==="CREATE_UNIT"&&s.jsxs(bu,{children:[s.jsx("input",{type:"checkbox",checked:N,onChange:G=>T(G.target.checked)}),s.jsx("span",{children:be==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),O==="EDIT_UNIT"&&l&&ae&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",s.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),s.jsx("button",{type:"button",disabled:E,onClick:async()=>{I(!0),V("");try{await ae(l.id),h()}catch(G){V((G==null?void 0:G.message)||"Falha ao aplicar planta empresarial.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),O==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&le&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),s.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{I(!0),V("");try{await le(l.id),h()}catch(G){V((G==null?void 0:G.message)||"Falha ao reorganizar corredores da planta.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),O==="DELETE_UNIT"&&l&&s.jsxs(s.Fragment,{children:[wt.length===0?s.jsxs(_i,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",s.jsx("strong",{children:ge(l.name)}),"."]}):s.jsxs(_i,{$tone:"warning",children:["A unidade ",s.jsx("strong",{children:ge(l.name)})," possui"," ",s.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",s.jsxs("strong",{children:[dr," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),wt.length>0&&dr>0&&s.jsxs(fn,{children:[s.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),s.jsx("select",{value:q,onChange:G=>v(G.target.value),required:!0,children:wt.map(G=>s.jsxs("option",{value:G.id,children:["[",G.code,"] ",ge(G.name)]},G.id))})]})]}),(O==="CREATE_SECTOR"||O==="EDIT_SECTOR")&&s.jsxs(s.Fragment,{children:[s.jsxs(No,{$cols:"2fr 1fr",children:[s.jsxs(fn,{children:[s.jsx("label",{children:"Nome do Setor *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:Se,onChange:G=>{const ze=G.target.value;de(ze),!ne&&O==="CREATE_SECTOR"&&me(_h(ze,"SETOR"))}})]}),s.jsxs(fn,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única na unidade"})]}),s.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Re,onChange:G=>{ee(!0),me(G.target.value.toUpperCase())}})]})]}),s.jsx(No,{$cols:"1fr",children:s.jsxs(fn,{children:[s.jsxs("label",{children:["Pavimento (Andar)",s.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),s.jsx("select",{value:Ye,onChange:G=>Ge(Number(G.target.value)),children:Ab.map(G=>s.jsx("option",{value:G.value,children:G.label},G.value))})]})}),s.jsxs(fn,{children:[s.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",s.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),s.jsx(Ob,{children:((l==null?void 0:l.unit_type)==="SEDE"?yu:[...yu.filter(G=>G.group==="CLINIC"),...yu.filter(G=>G.group==="CORP")]).map(G=>s.jsxs(Fb,{type:"button",$selected:Ee===G.value,onClick:()=>M(G.value),children:[s.jsx("div",{className:"t-code",children:G.value}),s.jsx("div",{className:"t-name",children:G.label}),s.jsx("div",{className:"t-desc",children:G.desc})]},G.value))})]}),s.jsx(Bb,{type:"button",onClick:()=>an(G=>!G),children:Sn?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Sn&&s.jsxs(Db,{children:[O==="CREATE_SECTOR"&&s.jsxs(bu,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:ut,onChange:G=>Xe(G.target.checked)}),s.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),O==="CREATE_SECTOR"&&s.jsxs(bu,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:mt,onChange:G=>tt(G.target.checked)}),s.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),s.jsxs(No,{$cols:"repeat(2, 1fr)",children:[s.jsxs(fn,{children:[s.jsx("label",{children:"Largura da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:jn,disabled:O==="CREATE_SECTOR"&&mt,onChange:G=>Ve(G.target.value)})]}),s.jsxs(fn,{children:[s.jsx("label",{children:"Profundidade da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:Ft,disabled:O==="CREATE_SECTOR"&&mt,onChange:G=>Gt(G.target.value)})]})]}),(!ut||O==="EDIT_SECTOR")&&s.jsxs(No,{$cols:"repeat(2, 1fr)",children:[s.jsxs(fn,{children:[s.jsx("label",{children:"Posição X Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:Jt,placeholder:"-4.5, 4.5, 13.5...",onChange:G=>dt(G.target.value)})]}),s.jsxs(fn,{children:[s.jsx("label",{children:"Posição Z Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:Ot,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:G=>Zt(G.target.value)})]})]})]})]}),O==="DELETE_SECTOR"&&d&&s.jsxs(s.Fragment,{children:[St.length===0&&Nt>0?s.jsxs(_i,{$tone:"danger",children:["O setor ",s.jsx("strong",{children:ge(d.name)})," é o único setor desta unidade e contém ",s.jsxs("strong",{children:[Nt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):s.jsxs(_i,{$tone:"warning",children:["Confirma a exclusão do setor"," ",s.jsx("strong",{children:ge(d.name)})," (",d.code,") da unidade ",s.jsx("strong",{children:ge((l==null?void 0:l.name)||"")}),"?",Nt>0?` Os ${Nt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),St.length>0&&Nt>0&&s.jsxs(fn,{children:[s.jsx("label",{children:"Transferir computadores deste setor para:"}),s.jsx("select",{value:qt,onChange:G=>Dt(G.target.value),required:!0,children:St.map(G=>s.jsxs("option",{value:G.id,children:["[",G.code,"] ",ge(G.name)]},G.id))})]})]}),s.jsxs(Hb,{children:[s.jsx($h,{type:"button",onClick:()=>!E&&h(),disabled:E,children:"Cancelar"}),s.jsx($h,{type:"submit",$variant:O==="DELETE_UNIT"||O==="DELETE_SECTOR"?"danger":"primary",disabled:E||O==="DELETE_UNIT"&&wt.length===0||O==="DELETE_SECTOR"&&St.length===0&&Nt>0,children:E?"Processando...":O==="CREATE_UNIT"?"Criar Unidade":O==="EDIT_UNIT"?"Salvar Unidade":O==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":O==="CREATE_SECTOR"?"Criar Setor 3D":O==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Ya=.38,Ih=.35,Im=1.24,Wb=.18,Vb=3.25;function cr(e){const r=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(r)||r<1?1:Math.min(5,r)}function Rm(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*Vb}function _o(e=[]){const r=new Set;for(const i of e)r.add(cr(i));return r.size===0?[1]:Array.from(r).sort((i,l)=>i-l)}function Am(e){const r=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),f=l/2,h=d/2,y=cr(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:y,floorY:Rm(y),bx:r,bz:i,w:l,d,hw:f,hd:h,x0:r-f,x1:r+f,z0:i-h,z1:i+h}}function Pi(e,r,i,l){return Math.min(r,l)-Math.max(e,i)}function vu(e,r,i=[]){const l=i.map(([h,y])=>[Math.max(e,h),Math.min(r,y)]).filter(([h,y])=>y-h>.04).sort((h,y)=>h[0]-y[0]),d=[];let f=e;for(const[h,y]of l)h-f>.04&&d.push([f,h]),f=Math.max(f,y);return r-f>.04&&d.push([f,r]),d}function Tm(e=[],r=1){var U;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(Am),l=((U=i[0])==null?void 0:U.floorLevel)||Number(r||1),d=new Map;for(const E of i){let I=!1,ue=!1,V=!1,Q=!1;for(const te of i)te.id!==E.id&&(Pi(E.x0,E.x1,te.x0,te.x1)>Ih&&(Math.abs(te.z1-E.z0)<Ya&&(I=!0),Math.abs(te.z0-E.z1)<Ya&&(ue=!0)),Pi(E.z0,E.z1,te.z0,te.z1)>Ih&&(Math.abs(te.x1-E.x0)<Ya&&(V=!0),Math.abs(te.x0-E.x1)<Ya&&(Q=!0)));d.set(E.id,{north:I,south:ue,west:V,east:Q})}const f=[...i].sort((E,I)=>E.bz-I.bz||E.bx-I.bx),h=[];for(const E of f){let I=h.find(ue=>Math.abs(ue.bz-E.bz)<.45);I||(I={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},h.push(I)),I.boxes.push(E),I.z0=Math.min(I.z0,E.z0),I.z1=Math.max(I.z1,E.z1),I.x0=Math.min(I.x0,E.x0),I.x1=Math.max(I.x1,E.x1)}h.sort((E,I)=>E.z0-I.z0);const y=i.reduce((E,I)=>Math.min(E,I.x0),1/0),b=[];for(let E=0;E<h.length-1;E+=1){const I=h[E],ue=h[E+1],V=ue.z0-I.z1;V>=.8&&b.push({kind:"horizontal",x0:Math.min(I.x0,ue.x0),x1:Math.max(I.x1,ue.x1),z0:I.z1,z1:ue.z0,width:V,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const F=b.length>0?Math.min(2.8,Math.max(1.8,b[0].width)):i.some(E=>E.w>=10)?2.2:2;if(h.length>=2)for(let E=0;E<h.length;E+=1){const I=h[E];if(b.some(te=>Math.abs(I.z0-te.z1)<.55||Math.abs(I.z1-te.z0)<.55))continue;const V=E>0&&Math.abs(I.z0-h[E-1].z1)<.55,Q=E<h.length-1&&Math.abs(h[E+1].z0-I.z1)<.55;V&&!Q?b.push({kind:"horizontal",x0:Math.min(y,I.x0),x1:I.x1,z0:I.z1,z1:I.z1+F,width:F,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):Q&&!V&&b.push({kind:"horizontal",x0:Math.min(y,I.x0),x1:I.x1,z0:I.z0-F,z1:I.z0,width:F,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}b.sort((E,I)=>E.z0-I.z0),b.forEach((E,I)=>{E.index=I,b.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${I+1} (${l}º Andar)`:`Corredor ${I+1}`});const A=i.some(E=>{const I=d.get(E.id);return(I==null?void 0:I.north)&&(I==null?void 0:I.south)}),D=[];if(b.length>=2||b.length>=1&&A){const E=Math.min(2.5,Math.max(2,F));for(const V of b)V.x0=Math.min(V.x0,y);let I=Math.min(...b.map(V=>V.z0)),ue=Math.max(...b.map(V=>V.z1));if(A)for(const V of i){const Q=d.get(V.id);Q!=null&&Q.north&&(Q!=null&&Q.south)&&(I=Math.min(I,V.z0),ue=Math.max(ue,V.z1))}D.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:y-E,x1:y,z0:I,z1:ue,width:E})}const B=[...b,...D],ae=[],le=new Map;for(const E of i){const I=d.get(E.id)||{north:!1,south:!1,west:!1};let ue=null;for(const V of b)if(!(Pi(E.x0,E.x1,V.x0,V.x1)<.5)){if(!I.south){const Q=Math.abs(E.z1-V.z0);Q<.6&&(!ue||Q<ue.distance)&&(ue={distance:Q,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:V.index})}if(!I.north){const Q=Math.abs(E.z0-V.z1);Q<.6&&(!ue||Q<ue.distance)&&(ue={distance:Q,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:V.index})}}if(!ue&&!I.west&&D.length>0){const V=D[0];Math.abs(E.x0-V.x1)<.6&&Pi(E.z0,E.z1,V.z0,V.z1)>Im&&(ue={distance:Math.abs(E.x0-V.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(ue){const V={id:E.id,x:ue.x,z:ue.z,side:ue.side,wallSide:ue.wallSide,corridorIndex:ue.corridorIndex};ae.push(V),le.set(E.id,V)}}let se=!1,O="";if(A)se=!0,O="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&ae.length<i.length)se=!0,O="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of b){const I=ae.filter(V=>V.corridorIndex===E.index&&V.wallSide==="south").length,ue=ae.filter(V=>V.corridorIndex===E.index&&V.wallSide==="north").length;if(Math.abs(I-ue)>=2){se=!0,O="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:b,transversalBands:D,corridorBands:B,doors:ae,doorBySector:le,hasLayoutWarning:se,layoutWarningReason:O}}function qv(e=[],r=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),f=e.filter(m=>cr(m)===d),h=f.length>0?f:e,y=Rm(d),b=Tm(h,d),{boxes:F,horizontalBands:A,transversalBands:D,corridorBands:B,doors:ae,doorBySector:le}=b,se=[],O=new Map,U=Wb/2,E=Im/2,I=(m,Te,Ce,be)=>{Te-m>.04&&be-Ce>.04&&se.push({minX:m,maxX:Te,minZ:Ce,maxZ:be})};for(const m of F){const Te=le.get(m.id)||null,Ce=(Te==null?void 0:Te.wallSide)||null,be=Ce==="south",W=Ce==="north",re=Ce==="west";if(W){const q=Te.x;I(m.x0,q-E,m.z0-U,m.z0+U),I(q+E,m.x1,m.z0-U,m.z0+U)}else I(m.x0,m.x1,m.z0-U,m.z0+U);if(be){const q=Te.x;I(m.x0,q-E,m.z1-U,m.z1+U),I(q+E,m.x1,m.z1-U,m.z1+U)}else I(m.x0,m.x1,m.z1-U,m.z1+U);if(re){const q=Te.z;I(m.x0-U,m.x0+U,m.z0,q-E),I(m.x0-U,m.x0+U,q+E,m.z1)}else I(m.x0-U,m.x0+U,m.z0,m.z1);I(m.x1-U,m.x1+U,m.z0,m.z1);const Ae=m.roomTheme==="MEET";let De=m.bx,_e=m.bz,N=m.bx,T=m.bz;re?(De=m.x0+Math.min(1.02,m.w*.2),_e=m.bz,N=m.bx+m.w*.25,T=m.bz):W?(De=Te?Te.x:m.bx,_e=m.z0+Math.min(1.02,m.d*.22),N=Ae?m.bx:De,T=m.bz+m.d*.28):(De=Te?Te.x:m.bx,_e=m.z1-Math.min(1.02,m.d*.22),N=Ae?m.bx:De,T=m.bz-m.d*.28),O.set(m.id,{sectorId:m.id,name:m.name,floorLevel:m.floorLevel,floorY:m.floorY,doorWallSide:Ce,entry:[De,m.floorY+1.62,_e],lookAt:[N,m.floorY+1.32,T],box:m})}const ue=D[0]||null;for(const m of A){!!ue&&Math.abs(m.x0-ue.x1)<.45&&Pi(m.z0,m.z1,ue.z0,ue.z1)>.6||I(m.x0-U,m.x0+U,m.z0,m.z1),I(m.x1-U,m.x1+U,m.z0,m.z1);const Ce=F.filter(W=>Math.abs(W.z1-m.z0)<.45).map(W=>[W.x0,W.x1]);for(const[W,re]of vu(m.x0,m.x1,Ce))I(W,re,m.z0-U,m.z0+U);const be=F.filter(W=>Math.abs(W.z0-m.z1)<.45).map(W=>[W.x0,W.x1]);for(const[W,re]of vu(m.x0,m.x1,be))I(W,re,m.z1-U,m.z1+U)}for(const m of D){I(m.x0-U,m.x0+U,m.z0,m.z1),I(m.x0,m.x1,m.z0-U,m.z0+U),I(m.x0,m.x1,m.z1-U,m.z1+U);const Te=[...A.filter(Ce=>Math.abs(Ce.x0-m.x1)<.45).map(Ce=>[Ce.z0,Ce.z1]),...F.filter(Ce=>Math.abs(Ce.x0-m.x1)<.45).map(Ce=>[Ce.z0,Ce.z1])];for(const[Ce,be]of vu(m.z0,m.z1,Te))I(m.x1-U,m.x1+U,Ce,be)}let V=1/0,Q=-1/0,te=1/0,Z=-1/0;for(const m of F)V=Math.min(V,m.x0),Q=Math.max(Q,m.x1),te=Math.min(te,m.z0),Z=Math.max(Z,m.z1);for(const m of B)V=Math.min(V,m.x0),Q=Math.max(Q,m.x1),te=Math.min(te,m.z0),Z=Math.max(Z,m.z1);return Number.isFinite(V)||(V=-9,Q=9,te=-6,Z=6),{floorLevel:d,baseY:y,topology:b,horizontalBands:A,transversalBands:D,corridorBands:B,doors:ae,wallColliders:se,roomEntries:O,roomBoxes:F,walkBounds:{minX:V+.32,maxX:Q-.32,minZ:te+.32,maxZ:Z-.32}}}function Yv(e,r,i=[],l=[],d=null){const f=d!=null?i.filter(h=>cr(h)===Number(d)):i;for(const h of f){const y=Am(h);if(e>=y.x0&&e<=y.x1&&r>=y.z0&&r<=y.z1)return{type:"SECTOR",sectorId:y.id,name:y.name,floorLevel:y.floorLevel}}for(const h of l)if(e>=h.x0&&e<=h.x1&&r>=h.z0&&r<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const Gb=j.lazy(()=>qs(()=>import("./DigitalTwin3D-Dfa-V8Eg.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),qb=j.lazy(()=>qs(()=>import("./ModelShowcase-VzSxJ356.js"),__vite__mapDeps([2,1]))),Yb=j.lazy(()=>qs(()=>import("./InventoryView-MqeG4TqH.js"),[]).then(e=>({default:e.InventoryView}))),Kb=j.lazy(()=>qs(()=>import("./MonitoringAuditView-QbPcFYmd.js"),[]).then(e=>({default:e.MonitoringAuditView}))),Qb=j.lazy(()=>qs(()=>import("./SettingsView-CwXb3hqS.js"),[]).then(e=>({default:e.SettingsView}))),Xb=j.lazy(()=>qs(()=>import("./NetworkOverviewView-CKfTLGE4.js"),[]).then(e=>({default:e.NetworkOverviewView}))),Jb=j.lazy(()=>qs(()=>import("./MessagesInboxView-CLjqq321.js"),[])),Zb={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function Pm(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function ev(e){const r=Pm(e).split(/\s+/).filter(Boolean);return r.length===0?"TI":r.length===1?r[0].slice(0,2).toUpperCase():`${r[0][0]}${r[r.length-1][0]}`.toUpperCase()}const tv=_.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,nv=_.header`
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
`,rv=_.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  flex-shrink: 0;
`,Eo=_.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,theme:r})=>e?r.colors.borderSubtle:"transparent"};
  background: ${({$active:e,theme:r})=>e?r.colors.bgSurface:"transparent"};
  box-shadow: ${({$active:e,theme:r})=>e?r.shadows.sm:"none"};
  color: ${({$active:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    color: ${({$active:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textPrimary};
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
`,sv=_.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  background: ${({theme:e})=>e.colors.bgCanvas};
`,ov=_.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,iv=_.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;

  .brand-copy {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
  }

  .brand-title {
    font-size: 0.9rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
    letter-spacing: -0.02em;
    white-space: nowrap;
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
`,Rh=_.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,av=_.nav`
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
`;const lv=_.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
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
    ${({$active:e,theme:r})=>e?r.colors.borderStrong:"transparent"};
  background: ${({$active:e,theme:r})=>e?r.colors.bgSurfaceSubtle:"transparent"};
  color: ${({$active:e,theme:r})=>e?r.colors.textPrimary:r.colors.textSecondary};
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
    color: ${({$active:e,theme:r})=>e?r.colors.brandPrimary:r.colors.textMuted};
    background: ${({$active:e})=>e?"rgba(45, 106, 79, 0.1)":"rgba(30, 36, 32, 0.05)"};
    padding: 1px 6px;
    border-radius: 999px;
  }

  @media (max-width: 1360px) {
    max-width: 165px;
    padding: 0 8px;
  }
`;const Ka=_.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 32px;
  padding: ${({$iconOnly:e})=>e?"0 8px":"0 10px"};
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid
    ${({$accent:e,theme:r})=>e?"rgba(45, 106, 79, 0.26)":r.colors.borderSubtle};
  background: ${({$accent:e,theme:r})=>e?r.colors.brandPrimarySubtle:r.colors.bgSurface};
  color: ${({$accent:e,$danger:r,theme:i})=>r?i.colors.status.CRITICAL:e?i.colors.brandPrimary:i.colors.textSecondary};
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
    background: ${({$accent:e,$danger:r,theme:i})=>r?"rgba(200, 30, 30, 0.08)":e?"rgba(45, 106, 79, 0.16)":i.colors.bgSurfaceHover};
    border-color: ${({$danger:e,theme:r})=>e?"rgba(200, 30, 30, 0.35)":r.colors.borderStrong};
    color: ${({$danger:e,$accent:r,theme:i})=>e?i.colors.status.CRITICAL:r?i.colors.brandPrimaryHover:i.colors.textPrimary};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,cv=_.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }
`,Ds=_.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;
`,uv=_.div`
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
`,dv=_.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 16px 14px;
  gap: 8px;
  pointer-events: none;
`,pv=_.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,fv=_.div`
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
  max-width: min(96vw, 980px);
`,hv=_.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,$tone:r})=>e?r||"rgba(45, 106, 79, 0.44)":"transparent"};
  background: ${({$active:e,$activeBg:r})=>e?r||"rgba(45, 106, 79, 0.09)":"transparent"};
  color: ${({$active:e,$tone:r,theme:i})=>e?r||i.colors.textPrimary:i.colors.textSecondary};
  opacity: ${({$zero:e,$active:r})=>e&&!r?.46:1};
  font-size: 0.7rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease, opacity 140ms ease;

  &:hover {
    opacity: 1;
    background: ${({$active:e,$activeBg:r,theme:i})=>e?r||"rgba(45, 106, 79, 0.14)":i.colors.bgSurfaceHover};
    color: ${({$tone:e,theme:r})=>e||r.colors.textPrimary};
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
    color: ${({$active:e,$tone:r,theme:i})=>e?r||i.colors.textPrimary:i.colors.textSecondary};
    margin-left: 1px;
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }
`,mv=_.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,wu=_.button`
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
`,gv=_.div`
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
`,Tn=_.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid
    ${({$active:e,theme:r})=>e?r.colors.borderStrong:"transparent"};
  background: ${({$active:e,theme:r})=>e?r.colors.bgSurfaceSubtle:"transparent"};
  color: ${({$active:e,theme:r})=>e?r.colors.textPrimary:r.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:e})=>e?600:500};
  cursor: pointer;
  white-space: nowrap;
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
`,xv=_.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,yv=_.button`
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

  @media (max-width: 960px) {
    display: none;
  }
`,bv=_.aside`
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

  @media (max-width: 960px) {
    display: none;
  }
`,Su=_.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,ju=_.div`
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
`,vv=_.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,Qa=_.div`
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
`,ku=_.button`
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
`,Ei=_.button`
  width: 24px;
  height: 24px;
  border-radius: 5px;
  border: 1px solid transparent;
  background: transparent;
  color: ${({$danger:e,theme:r})=>e?r.colors.status.CRITICAL:r.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({$danger:e,theme:r})=>e?"rgba(200, 30, 30, 0.08)":r.colors.bgSurfaceHover};
    color: ${({$danger:e,theme:r})=>e?r.colors.status.CRITICAL:r.colors.textPrimary};
  }
`,wv=_.div`
  display: flex;
  flex-direction: column;
`,Sv=_.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 8px 8px 8px 10px;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);
  border-radius: 6px;
  background: ${({$selected:e,theme:r})=>e?r.colors.brandPrimarySubtle:"transparent"};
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
    background: ${({$selected:e,theme:r})=>e?r.colors.brandPrimary:"transparent"};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$selected:e,theme:r})=>e?"rgba(45, 106, 79, 0.13)":r.colors.bgSurfaceSubtle};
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
`,jv=_.button`
  width: 100%;
  text-align: left;
  padding: 8px 10px;
  border: none;
  border-left: 2.5px solid
    ${({$severity:e,theme:r})=>e==="CRITICAL"?r.colors.status.CRITICAL:r.colors.status.WARNING};
  border-radius: 0 6px 6px 0;
  background: ${({$severity:e})=>e==="CRITICAL"?"rgba(200, 30, 30, 0.05)":"rgba(180, 83, 9, 0.05)"};
  margin-bottom: 6px;
  cursor: ${({$clickable:e})=>e?"pointer":"default"};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    background: ${({$severity:e,$clickable:r})=>r?e==="CRITICAL"?"rgba(200, 30, 30, 0.09)":"rgba(180, 83, 9, 0.09)":void 0};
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
    color: ${({$severity:e,theme:r})=>e==="CRITICAL"?r.colors.status.CRITICAL:r.colors.status.WARNING};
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
`,Ah=_.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,kv=_.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Nv=_.button`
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
  border-bottom: ${({$collapsed:e,theme:r})=>e?`1px solid ${r.colors.borderSubtle}`:"1px solid transparent"};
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
`,_v=_.footer`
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
`,Ev=_.div`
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
`,Cv=_.button`
  min-width: 188px;
  flex-shrink: 0;
  padding: 9px 12px;
  background: ${({$selected:e,$inact:r})=>e?"#F1F7F4":r?"#FFFDF5":"#FFFFFF"};
  border: 1px solid
    ${({$selected:e,$inact:r,theme:i})=>e?i.colors.brandPrimary:r?"rgba(180, 83, 9, 0.45)":i.colors.borderSubtle};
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
    color: ${({$prnOk:e,theme:r})=>e?r.colors.brandPrimary:r.colors.status.CRITICAL};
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
`,$v=_.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Iv=_.div`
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
`,Rv=_.button`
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
`,Av=_.button`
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
`,Wu=_.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Th=86400;function Nu(e,r){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((r-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=Th?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=Th?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function Co(e){const r=Math.max(0,Math.floor(Number(e||0)));if(r<60)return`${r}s`;const i=Math.floor(r/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const Vu="rmm.authToken";function Ph(){try{return window.sessionStorage.getItem(Vu)||null}catch{return null}}function _u(e){try{e?window.sessionStorage.setItem(Vu,e):window.sessionStorage.removeItem(Vu)}catch{}}function Tv(){const e=j.useMemo(()=>{const r=new URLSearchParams(window.location.search);return r.get("showcase")!=="1"?null:{angle:r.get("angle")||"iso"}},[]);return e?s.jsxs(nl,{theme:he,children:[s.jsx(rl,{}),s.jsx(j.Suspense,{fallback:s.jsx(Wu,{children:"Carregando cena de homologação 3D..."}),children:s.jsx(qb,{angle:e.angle})})]}):s.jsx(Pv,{})}function Pv(){var Ho,Jr,Hi,Uo,Ns,Wo;const[e,r]=j.useState({token:null,user:null,checking:!0}),[i,l]=j.useState(""),[d,f]=j.useState({open:!1,busy:!1,resultMsg:""}),[h,y]=j.useState([]),[b,F]=j.useState(1),[A,D]=j.useState([]),[B,ae]=j.useState("MAP"),[le,se]=j.useState(null),[O,U]=j.useState(null),[E,I]=j.useState(null),[ue,V]=j.useState(null),[Q,te]=j.useState(null),[Z,m]=j.useState(null),[Te,Ce]=j.useState(null),[be,W]=j.useState(null),[re,Ae]=j.useState(null),[De,_e]=j.useState(null),[N,T]=j.useState([]),[q,v]=j.useState([]),[z,Se]=j.useState([]),[de,Re]=j.useState(!1),[me,ne]=j.useState("ISO"),[ee,Ee]=j.useState("ALL"),[M,Ye]=j.useState(0),Ge=j.useRef(me);Ge.current=me;const[ut,Xe]=j.useState(()=>{var x;try{const H=window.localStorage.getItem("rmm.twinQuality");if(H==="FAST"||H==="BALANCED"||H==="HIGH")return H;const S=Number(((x=window.navigator)==null?void 0:x.hardwareConcurrency)||8);return S<=2?"FAST":S<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[mt,tt]=j.useState("ALL"),[Sn,an]=j.useState(null),[Jt,dt]=j.useState(0),[Ot,Zt]=j.useState(0),[jn,Ve]=j.useState([]),[Ft,Gt]=j.useState([]),[qt,Dt]=j.useState(0),[wt,St]=j.useState(0),[Nt,dr]=j.useState({}),[Ir,Kn]=j.useState(null),[nt,hn]=j.useState(null),[Rr,Pn]=j.useState(null),[Qn,G]=j.useState(null),[ze,bt]=j.useState(()=>{try{return window.localStorage.getItem("rmm.topControlsCollapsed")==="1"}catch{return!1}}),[oe,Ys]=j.useState(""),[mn,Ks]=j.useState(()=>{try{return window.localStorage.getItem("rmm.dockCollapsed")==="1"}catch{return!1}}),[Ar,At]=j.useState(()=>{try{return window.localStorage.getItem("rmm.leftRailCollapsed")==="1"}catch{return!1}}),Xn=j.useRef(b),Yt=j.useRef(be);j.useEffect(()=>{Xn.current=b},[b]),j.useEffect(()=>{Yt.current=be},[be]);const[ln,_t]=j.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});j.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",ln||"ALL")}catch{}},[ln]),j.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",mn?"1":"0")}catch{}},[mn]),j.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",ze?"1":"0")}catch{}},[ze]),j.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Ar?"1":"0")}catch{}},[Ar]);const[Jn,Tr]=j.useState(Date.now()),[pr,fr]=j.useState(()=>Date.now()),[Zn,Do]=j.useState({furniture:!0,labels:!0}),[Mn,Qs]=j.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),en=j.useCallback((x="")=>{const H=Ph();H&&Oe.logout(H),_u(null),r({token:null,user:null,checking:!1}),Re(!1),y([]),D([]),ae("MAP"),_e(null),T([]),Se([]),l(x)},[]),zn=j.useCallback(async()=>{if(e.token)try{await Oe.downloadAgentInstaller(e.token)}catch(x){(x==null?void 0:x.status)===401&&en("Sua sessão expirou. Faça login novamente.")}},[e.token,en]),Xs=j.useCallback(async(x,H)=>{const S=await Oe.login(x,H);return _u(S.token),l(""),r({token:S.token,user:S.user,checking:!1}),S},[]);j.useEffect(()=>{const x=Ph();if(!x){r({token:null,user:null,checking:!1});return}Oe.getMe(x).then(H=>{r({token:x,user:H.user,checking:!1})}).catch(()=>{_u(null),r({token:null,user:null,checking:!1})})},[]);const Kr=((Ho=e.user)==null?void 0:Ho.role)==="ADMIN_N2"||((Jr=e.user)==null?void 0:Jr.role)==="TECH_N1",hr=(x,H=null)=>{Qs({isOpen:!0,mode:x,targetSector:H})},Js=()=>{Qs(x=>({...x,isOpen:!1}))};j.useEffect(()=>{const x=setInterval(()=>Tr(Date.now()),1e3),H=setInterval(()=>fr(Date.now()),3e4);return()=>{clearInterval(x),clearInterval(H)}},[]);const mr=x=>{Do(H=>({...H,[x]:!H[x]}))},rt=j.useCallback(async(x,H,S)=>{var L;try{const[ce,we,Le,_n,st,cn]=await Promise.all([Oe.getUnits(x),Oe.getMachines(x),Oe.getTaskCatalog(x),Oe.getAlerts(x),Oe.getNetworkDevices(x).catch(()=>({devices:[],open_alerts:[]})),Oe.getEnergyOverview(x,{days:30}).catch(()=>null)]),_s=we.machines||[],En=_s.filter(Cn=>Number(Cn.unit_id)===Number(H));if(y(ce.units||[]),D(_s),v(Le.tasks||[]),Se(_n.alerts||[]),Ve(st.devices||[]),Gt(st.open_alerts||[]),cn!=null&&cn.by_unit){const Cn={};for(const Es of cn.by_unit)Cn[Number(Es.unit_id)]=Es;dr(Cn)}const zr=S&&En.some(Cn=>Cn.id===Number(S))?S:((L=En[0])==null?void 0:L.id)||null;if(zr){const[Cn,Es]=await Promise.all([Oe.getMachineDiagnostics(x,zr),Oe.getMachineMessages(x,zr).catch(()=>({messages:[]}))]);_e(Cn),T(Es.messages||[])}else _e(null),T([])}catch(ce){if((ce==null?void 0:ce.status)===401){en("Sua sessão expirou. Faça login novamente.");return}throw ce}},[en]);j.useEffect(()=>{e.token&&Oe.getAgentVersionInfo().then(x=>se(x)).catch(()=>{})},[e.token]),j.useEffect(()=>{if(!e.token)return;const x=e.token,H=wy(x,{onConnect:()=>Re(!0),onDisconnect:()=>Re(!1),onMachineUpdated:S=>{const L=Number(Xn.current),ce=Number(S.unit_id),we=L>0&&ce===L;D(Le=>Le.some(st=>st.id===S.id)?Le.map(st=>st.id===S.id?S:st):[...Le,S]),_e(Le=>!Le||!Le.machine?Le:Le.machine.id===S.id?we?{...Le,machine:S}:null:Le),Oe.getUnits(x).then(Le=>y(Le.units||[])).catch(()=>{})},onMachineDeleted:({id:S})=>{D(L=>L.filter(ce=>ce.id!==Number(S))),_e(L=>{var ce;return((ce=L==null?void 0:L.machine)==null?void 0:ce.id)===Number(S)?null:L}),Oe.getUnits(x).then(L=>y(L.units||[])).catch(()=>{})},onAlertTriggered:S=>{Se(L=>[S,...L.filter(ce=>ce.id!==S.id).slice(0,99)])},onTaskUpdated:S=>{S&&Ce({event:S,nonce:Date.now()});const L=Yt.current;S&&S.machine_id&&_e(ce=>{var st;if(!ce||Number((st=ce.machine)==null?void 0:st.id)!==Number(S.machine_id))return ce;const we=ce.tasks||[],_n=we.some(cn=>cn.task_id===S.task_id)?we.map(cn=>cn.task_id===S.task_id?S:cn):[S,...we];return{...ce,tasks:_n}}),S!=null&&S.machine_id&&Number(S.machine_id)===Number(L)&&Oe.getMachineDiagnostics(x,S.machine_id).then(ce=>{Number(Yt.current)===Number(S.machine_id)&&_e(ce)}).catch(()=>{})},onAgentMessage:S=>{if(!S||!S.machine_id)return;const L=Number(S.machine_id);V({event:S,nonce:Date.now()}),D(we=>we.map(Le=>Number(Le.id)!==L?Le:S.direction==="CLIENT_TO_SERVER"?{...Le,pending_messages_count:Math.max(0,Number(Le.pending_messages_count||0))+1,last_client_message_at:S.created_at||new Date().toISOString(),last_client_message_id:S.id||Le.last_client_message_id||null}:S.direction==="SERVER_TO_CLIENT"?{...Le,pending_messages_count:0}:Le)),Oe.getUnits(x).then(we=>y(we.units||[])).catch(()=>{});const ce=Number(Yt.current);!ce||L!==ce||T(we=>S.id!==void 0&&we.some(Le=>Le.id===S.id)?we:[...we,S])},onAgentMessagesAck:S=>{if(!S||!S.machine_id)return;const L=Number(S.machine_id);te({event:S,nonce:Date.now()}),D(ce=>ce.map(we=>Number(we.id)===L?{...we,pending_messages_count:0}:we)),Oe.getUnits(x).then(ce=>y(ce.units||[])).catch(()=>{})},onAgentMessagesDelivered:S=>{if(!S||!S.machine_id)return;const L=Number(S.machine_id);if(m({event:S,nonce:Date.now()}),Number(Yt.current)===L&&Array.isArray(S.message_ids)){const ce=new Set(S.message_ids.map(we=>Number(we)));T(we=>we.map(Le=>ce.has(Number(Le.id))?{...Le,delivered_to_agent:1}:Le))}},onUnitsUpdated:S=>{Array.isArray(S==null?void 0:S.units)&&y(S.units)},onAuditCreated:S=>{S&&S.id&&U(S)},onPoliciesUpdated:()=>{dt(S=>S+1)},onPolicyMachineSynced:()=>{dt(S=>S+1)},onRemoteConfigUpdated:()=>{Zt(S=>S+1)},onRemoteSessionUpdated:()=>{Zt(S=>S+1)},onRemoteMachineUpdated:()=>{Zt(S=>S+1)},onNetworkDeviceUpdated:S=>{if(Dt(L=>L+1),(S==null?void 0:S.action)==="deleted"&&S.device_id){Ve(L=>L.filter(ce=>Number(ce.id)!==Number(S.device_id)));return}S!=null&&S.device&&Ve(L=>L.some(we=>Number(we.id)===Number(S.device.id))?L.map(we=>Number(we.id)===Number(S.device.id)?S.device:we):[S.device,...L])},onNetworkDiscoveryCompleted:S=>{Kn({...S,nonce:Date.now()})},onNetworkAlert:S=>{Dt(L=>L+1),S!=null&&S.alert&&Gt(L=>{const ce=Number(S.alert.id);return S.action==="resolved"?L.filter(Le=>Number(Le.id)!==ce):L.some(Le=>Number(Le.id)===ce)?L.map(Le=>Number(Le.id)===ce?S.alert:Le):[S.alert,...L]})},onNetworkProbeUpdated:()=>{Dt(S=>S+1)},onNetworkPrintUpdated:()=>{Dt(S=>S+1)},onEnergyUpdated:()=>{St(S=>S+1),Oe.getEnergyOverview(x,{days:30}).then(S=>{if(S!=null&&S.by_unit){const L={};for(const ce of S.by_unit)L[Number(ce.unit_id)]=ce;dr(L)}}).catch(()=>{})}});return()=>{H.close()}},[e.token]),j.useEffect(()=>{if(!e.token)return;rt(e.token,b,be).catch(()=>{});const x=setInterval(()=>{rt(e.token,b,be).catch(()=>{})},12e3);return()=>clearInterval(x)},[e.token,b,be,rt]),j.useEffect(()=>{h.length>0&&!h.some(x=>x.id===Number(b))&&(F(h[0].id),Ae(null),W(null),_e(null))},[h,b]);const Kt=j.useMemo(()=>A.filter(x=>Number(x.unit_id)===Number(b)),[A,b]),Bo=j.useMemo(()=>jn.filter(x=>Number(x.unit_id)===Number(b)),[jn,b]),pe=h.find(x=>x.id===Number(b))||h[0],Ln=j.useMemo(()=>_o((pe==null?void 0:pe.sectors)||[]),[pe==null?void 0:pe.sectors]),gr=Ln.length>1,xr=j.useRef(pe);xr.current=pe,j.useEffect(()=>{Ee(Ln.length>1?"ALL":Ln[0]||1)},[pe==null?void 0:pe.id,Ln.length]);const kn=j.useCallback(x=>{var L;if(!(x!=null&&x.sector_id))return;const H=((L=xr.current)==null?void 0:L.sectors)||[];if(_o(H).length<=1)return;const S=H.find(ce=>Number(ce.id)===Number(x.sector_id));S&&Ee(cr(S))},[]),On=Kt.find(x=>x.id===Number(be))||Kt[0]||null,Qr=j.useMemo(()=>((pe==null?void 0:pe.sectors)||[]).find(x=>x.id===Number(re))||null,[pe,re]),yr=j.useMemo(()=>{const x=z.filter(S=>S.status!=="RESOLVED").length,H=A.filter(S=>Nu(S,Jn).isInactive24h?!z.some(ce=>Number(ce.machine_id)===Number(S.id)&&ce.metric_name==="INACTIVITY_24H"&&ce.status!=="RESOLVED"):!1).length;return x+H},[z,A,Jn]),Tt=j.useMemo(()=>A.reduce((x,H)=>x+Math.max(0,Number(H.pending_messages_count||0)),0),[A]);j.useEffect(()=>{document.title=Tt>0?`(${Tt}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[Tt]);const br=pr,He=j.useMemo(()=>mb(Kt,br),[Kt,br]),$=j.useMemo(()=>{let x=Kt;if(mt!=="ALL"&&(x=x.filter(S=>hb(S,mt,br))),!oe.trim())return x;const H=oe.toLowerCase();return x.filter(S=>String(S.hostname||"").toLowerCase().includes(H)||String(S.ip_address||"").toLowerCase().includes(H)||String(S.sector_name||"").toLowerCase().includes(H))},[Kt,mt,br,oe]),X=h.reduce((x,H)=>{var S,L,ce,we,Le;return{total:x.total+(((S=H.summary)==null?void 0:S.total)||0),NORMAL:x.NORMAL+(((L=H.summary)==null?void 0:L.NORMAL)||0),WARNING:x.WARNING+(((ce=H.summary)==null?void 0:ce.WARNING)||0),CRITICAL:x.CRITICAL+(((we=H.summary)==null?void 0:we.CRITICAL)||0),OFFLINE:x.OFFLINE+(((Le=H.summary)==null?void 0:Le.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function ye(x){const H=await Oe.dispatchAuthorizedTask(e.token,x);return await rt(e.token,b,x.machineId),H}async function Ie(x,H){return(await Oe.getApprovedPrinters(e.token,x,H)).printers||[]}async function Ue(x){const H=await Oe.refreshMachineTelemetryNow(e.token,x);return await rt(e.token,b,x),H}async function jt(x){const H=await Oe.updateMachineAgent(e.token,x);return await rt(e.token,b,x),H}async function Pt(){f(x=>({...x,busy:!0,resultMsg:""}));try{const x=await Oe.updateAllAgents(e.token);await rt(e.token,b,be),f({open:!0,busy:!1,resultMsg:x.message||"Ordem de atualização enviada para todas as máquinas."})}catch(x){f({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${x.message}`})}}async function tn(x,H){const S=await Oe.sendMachineMessage(e.token,x,H);return await rt(e.token,b,x),S}async function it(x,{unitId:H,sectorId:S}){const L=await Oe.updateMachineLocation(e.token,x,{unitId:H,sectorId:S}),ce=B==="MAP"?Number(H):b;return B==="MAP"&&F(Number(H)),await rt(e.token,ce,x),L}async function qe(x,H){const S=await Oe.revokeMachine(e.token,x,H,H?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await rt(e.token,b,be),S}function Et(x){if(!x)return;const H=h.find(S=>Number(S.id)===Number(x.unit_id));if(x.unit_id&&F(Number(x.unit_id)),H&&_o(H.sectors||[]).length>1){const S=(H.sectors||[]).find(L=>Number(L.id)===Number(x.sector_id));S&&setTimeout(()=>Ee(cr(S)),0)}W(Number(x.id)),Ae(null),ne("FOCUS"),ae("MAP")}function Ct(x){x&&(F(Number(x.id)),_t(To(x)),W(null),Ae(null),tt("ALL"),_e(null),ne("ISO"),ae("MAP"))}function pt(x,H){!x||!H||(F(Number(x.id)),_t(To(x)),W(Number(H.id)),I({machineId:Number(H.id),nonce:Date.now()}),ae("MESSAGES"))}const Fn=j.useCallback(x=>{x&&(W(x.id),kn(x),Ge.current!=="FIRST_PERSON"&&(Ae(null),ne("FOCUS")))},[kn]),Xr=j.useCallback(x=>{x&&(W(x.id),kn(x),Ge.current!=="FIRST_PERSON"&&(Ae(null),ne("FOCUS")),an({tab:"CHAT",nonce:Date.now()}))},[kn]),Qe=j.useCallback(x=>{var H;x&&(_o(((H=xr.current)==null?void 0:H.sectors)||[]).length>1&&Ee(cr(x)),Ae(Number(x.id)),ne("SECTOR"))},[]),Pr=j.useCallback(x=>{var H;x!=null&&x.id&&(Ae(Number(x.id)),_o(((H=xr.current)==null?void 0:H.sectors)||[]).length>1&&Ee(cr(x))),Ye(S=>S+1),ne("FIRST_PERSON")},[]),vr=j.useCallback(()=>{Ae(null),ne("ISO")},[]),ft=j.useCallback(()=>{Ge.current!=="FREE"&&Ge.current!=="FIRST_PERSON"&&ne("FREE")},[]);j.useEffect(()=>{if(B!=="MAP"||me!=="FIRST_PERSON")return;const x=H=>{var L;if(H.key!=="Escape")return;const S=(((L=document.activeElement)==null?void 0:L.tagName)||"").toUpperCase();S==="INPUT"||S==="TEXTAREA"||S==="SELECT"||Mn.open||d.open||(H.preventDefault(),vr())};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[B,me,Mn.open,d.open,vr]);async function Bt(x){await Oe.deleteMachine(e.token,x),W(null),await rt(e.token,b,null)}async function ws(x){var L;const H=await Oe.createUnit(e.token,x);Array.isArray(H.units)&&y(H.units);const S=((L=H.unit)==null?void 0:L.id)||b;if(H.unit&&ln!=="ALL"){const ce=To(H.unit);ce!==ln&&_t(ce)}return F(S),W(null),Ae(null),_e(null),ne("ISO"),await rt(e.token,S,null),H}async function Ss(x,H){const S=await Oe.updateUnit(e.token,x,H);return Array.isArray(S.units)&&y(S.units),await rt(e.token,b,be),S}const[wr,Mr]=j.useState(!1),Nn=j.useMemo(()=>{const x=(pe==null?void 0:pe.sectors)||[];if(x.length<2)return{hasWarning:!1,reason:""};const H=_o(x);for(const S of H){const L=x.filter(we=>cr(we)===S),ce=Tm(L,S);if(ce.hasLayoutWarning)return{hasWarning:!0,reason:ce.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[pe]);async function Sr(x){const H=await Oe.applyCorporateTemplate(e.token,x);return Array.isArray(H.units)&&y(H.units),Ee("ALL"),Ae(null),ne("ISO"),await rt(e.token,Number(x),null),H}async function er(x,H=null){Mr(!0);try{const S=await Oe.reorganizeUnitLayout(e.token,x,{floorLevel:H});return Array.isArray(S.units)&&y(S.units),Ae(null),me==="FIRST_PERSON"&&ne("ISO"),await rt(e.token,Number(x),be),S}finally{Mr(!1)}}async function js(x,H){var we;const S=await Oe.deleteUnit(e.token,x,H),L=Array.isArray(S.units)?S.units:[];y(L);const ce=S.target_unit_id||((we=L[0])==null?void 0:we.id)||1;return F(ce),W(null),Ae(null),_e(null),ne("ISO"),await rt(e.token,ce,null),S}async function ks(x,H){var L;const S=await Oe.createSector(e.token,x,H);return Array.isArray(S.units)&&y(S.units),(L=S.sector)!=null&&L.id&&(Ae(S.sector.id),ne("SECTOR")),await rt(e.token,b,be),S}async function jr(x,H){const S=await Oe.updateSector(e.token,x,H);return Array.isArray(S.units)&&y(S.units),await rt(e.token,b,be),S}async function Nl(x,H){const S=await Oe.deleteSector(e.token,x,H);return Array.isArray(S.units)&&y(S.units),Number(re)===Number(x)&&(Ae(null),ne("ISO")),await rt(e.token,b,be),S}return e.checking?s.jsxs(nl,{theme:he,children:[s.jsx(rl,{}),s.jsx(Wu,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?s.jsxs(nl,{theme:he,children:[s.jsx(rl,{}),s.jsx(o1,{onAuthenticated:Xs,sessionNotice:i})]}):s.jsxs(nl,{theme:he,children:[s.jsx(rl,{}),B==="MAP"&&s.jsx(j.Suspense,{fallback:s.jsx(Wu,{children:"Carregando Gêmeo Digital 3D..."}),children:s.jsx(Gb,{activeUnit:pe,machines:Kt,networkDevices:Bo,selectedMachine:On,selectedNetworkDeviceId:nt,selectedSector:Qr,activeFloor:ee,activeFilter:mt,nowTimestamp:br,cameraMode:me,fpEntryNonce:M,qualityMode:ut,sceneLayers:Zn,onUserOrbit:ft,onSelectMachine:Fn,onSelectNetworkDevice:x=>hn((x==null?void 0:x.id)||null),onOpenMachineChat:Xr,onSelectSector:Qe,onEnterSector:Pr,onExitToOverview:vr})}),s.jsxs(tv,{children:[s.jsxs(nv,{children:[s.jsxs(iv,{children:[s.jsx(Bu,{size:26}),s.jsxs("div",{className:"brand-copy",children:[s.jsx("span",{className:"brand-title",children:"Pulso RMM"}),s.jsxs("span",{className:"brand-status",children:[s.jsx(Rh,{$color:de?he.colors.status.NORMAL:he.colors.status.WARNING}),s.jsx("span",{children:de?"Tempo real ativo":"Reconectando"})]})]})]}),s.jsx(Ds,{"aria-hidden":"true"}),s.jsxs(rv,{"aria-label":"Módulos do Pulso RMM",children:[s.jsxs(Eo,{type:"button",$active:B==="NETWORK","aria-current":B==="NETWORK"?"page":void 0,onClick:()=>ae("NETWORK"),children:[s.jsx(kl,{size:13}),s.jsx("span",{children:"Rede"})]}),s.jsxs(Eo,{type:"button",$active:B==="MAP","aria-current":B==="MAP"?"page":void 0,onClick:()=>ae("MAP"),children:[s.jsx(Ry,{size:13}),s.jsx("span",{children:"Mapa"})]}),s.jsxs(Eo,{type:"button",$active:B==="MESSAGES","aria-current":B==="MESSAGES"?"page":void 0,onClick:()=>ae("MESSAGES"),"data-testid":"nav-messages-tab",children:[s.jsx(Ai,{size:13}),s.jsx("span",{children:"Mensagens"}),Tt>0&&s.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:Tt})]}),s.jsxs(Eo,{type:"button",$active:B==="INVENTORY","aria-current":B==="INVENTORY"?"page":void 0,onClick:()=>ae("INVENTORY"),children:[s.jsx(Ay,{size:13}),s.jsx("span",{children:"Inventário"})]}),s.jsxs(Eo,{type:"button",$active:B==="MONITORING","aria-current":B==="MONITORING"?"page":void 0,onClick:()=>ae("MONITORING"),children:[s.jsx(Ty,{size:13}),s.jsx("span",{children:"Monitoramento"}),yr>0&&s.jsx("span",{className:"m-badge",children:yr})]}),s.jsxs(Eo,{type:"button",$active:B==="SETTINGS","aria-current":B==="SETTINGS"?"page":void 0,onClick:()=>ae("SETTINGS"),children:[s.jsx(Py,{size:13}),s.jsx("span",{children:"Configurações"})]})]}),B==="MAP"?s.jsxs(s.Fragment,{children:[s.jsx(Ds,{"aria-hidden":"true"}),s.jsxs(av,{"aria-label":"Unidades de Saúde",children:[s.jsx(Ib,{units:h,selectedUnitId:b,neighborhoodFilter:ln,onNeighborhoodFilterChange:_t,onSelectUnit:x=>{F(x),W(null),Ae(null),tt("ALL"),_e(null),ne("ISO")}}),Kr&&s.jsxs(lv,{children:[s.jsx(Ka,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>hr("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:s.jsx(Jf,{size:14})}),pe&&s.jsx(Ka,{type:"button",$iconOnly:!0,onClick:()=>hr("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:s.jsx(Hu,{size:14})})]})]})]}):s.jsx("div",{style:{flex:1}}),s.jsxs(cv,{children:[s.jsxs(Ka,{type:"button",onClick:zn,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[s.jsx(Sy,{size:14}),s.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Hi=e.user)==null?void 0:Hi.role)==="ADMIN_N2"&&s.jsxs(Ka,{type:"button",$accent:!0,onClick:()=>f({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[s.jsx(jm,{size:14}),s.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),s.jsx(Ds,{"aria-hidden":"true"}),s.jsxs(uv,{title:e.user.email,children:[s.jsx("span",{className:"u-avatar",children:ev(e.user.name)}),s.jsxs("div",{className:"u-meta",children:[s.jsx("span",{className:"u-name",children:Pm(e.user.name)}),s.jsx("span",{className:"u-role",children:Zb[e.user.role]||e.user.role})]}),s.jsx(Ei,{type:"button",$danger:!0,onClick:()=>en(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:s.jsx(jy,{size:14})})]})]})]}),B==="MAP"?s.jsxs(dv,{children:[s.jsxs(pv,{children:[s.jsx(gv,{children:ze?s.jsxs(s.Fragment,{children:[s.jsx("span",{style:{fontFamily:he.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:he.colors.textSecondary,padding:"0 8px"},children:`3D · ${me}`}),s.jsxs(Tn,{type:"button",onClick:()=>bt(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[s.jsx(cl,{size:14}),s.jsx("span",{children:"Visualização"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(Tn,{type:"button",$active:me==="ISO",onClick:()=>{Ae(null),ne("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),s.jsx(Tn,{type:"button",$active:me==="TOP",onClick:()=>ne("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),s.jsxs(Tn,{type:"button",$active:me==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(me==="FIRST_PERSON")vr();else{const x=Qr||((pe==null?void 0:pe.sectors)||[]).find(H=>Number(H.id)===Number(On==null?void 0:On.sector_id))||((pe==null?void 0:pe.sectors)||[])[0]||null;Pr(x)}},title:me==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[s.jsx(th,{size:13}),s.jsx("span",{children:me==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),s.jsx(Tn,{type:"button",$active:me==="FOCUS",onClick:()=>ne("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),s.jsx(Tn,{type:"button",$active:me==="ORBIT",onClick:()=>ne(x=>x==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),gr&&s.jsxs(s.Fragment,{children:[s.jsx(Ds,{"aria-hidden":"true"}),s.jsxs(Tn,{type:"button","data-floor-btn":"ALL",$active:ee==="ALL",onClick:()=>{Ee("ALL"),Ae(null),(me==="FIRST_PERSON"||me==="SECTOR")&&ne("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",Ln.length,")"]}),Ln.map(x=>s.jsxs(Tn,{type:"button","data-floor-btn":String(x),$active:Number(ee)===x,onClick:()=>{Ee(x),Ae(null),(me==="FIRST_PERSON"||me==="SECTOR")&&ne("ISO")},title:`Exibir ${x}º andar em corte aberto`,children:[x,"º Andar"]},`fl-btn-${x}`))]}),s.jsx(Ds,{"aria-hidden":"true"}),s.jsxs(Tn,{type:"button",$active:Zn.furniture,onClick:()=>mr("furniture"),title:"Alternar mobiliário 3D",children:[s.jsx(Ey,{size:13}),s.jsx("span",{children:"Mobiliário"})]}),s.jsxs(Tn,{type:"button",$active:Zn.labels,onClick:()=>mr("labels"),title:"Alternar rótulos das estações",children:[s.jsx(Cy,{size:13}),s.jsx("span",{children:"Rótulos"})]}),s.jsxs(Tn,{type:"button","data-quality-toggle":"true",$active:ut==="HIGH",onClick:()=>{Xe(x=>{const H=x==="HIGH"?"BALANCED":x==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",H)}catch{}return H})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[s.jsx(Cm,{size:13}),s.jsx("span",{children:ut==="HIGH"?"Realista":ut==="BALANCED"?"Equilibrado":"Fluido"})]}),((Uo=e.user)==null?void 0:Uo.role)==="ADMIN_N2"&&pe&&Nn.hasWarning&&s.jsxs(s.Fragment,{children:[s.jsx(Ds,{"aria-hidden":"true"}),s.jsxs(Tn,{type:"button","data-reorganize-layout":"true",disabled:wr,onClick:()=>er(pe.id),title:`${Nn.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[s.jsx(Gs,{size:13}),s.jsx("span",{children:wr?"Organizando...":"Organizar corredores"})]})]}),s.jsx(Ds,{"aria-hidden":"true"}),s.jsx(Tn,{type:"button",onClick:()=>bt(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:s.jsx(cl,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!ze||mt!=="ALL")&&s.jsxs(fv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[fb.filter(x=>x.id!=="IDLE"||He.supportsIdleCount>0||He.idle>0).map(x=>{const H={ALL:He.total,ONLINE:He.online,WARNING:He.warning,CRITICAL:He.critical,OFFLINE:He.offline,OFFLINE_24H:He.offline24h,IDLE:He.idle,MESSAGES:He.withMessages},S={ALL:{dot:he.colors.textSecondary,tone:he.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:yt.NORMAL.accent,tone:yt.NORMAL.text,bg:yt.NORMAL.pillBg},WARNING:{dot:yt.WARNING.accent,tone:yt.WARNING.text,bg:yt.WARNING.pillBg},CRITICAL:{dot:yt.CRITICAL.accent,tone:yt.CRITICAL.text,bg:yt.CRITICAL.pillBg},OFFLINE:{dot:yt.OFFLINE.accent,tone:yt.OFFLINE.text,bg:yt.OFFLINE.pillBg},OFFLINE_24H:{dot:yt.OFFLINE_24H.accent,tone:yt.OFFLINE_24H.text,bg:yt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Ti,tone:Ti,bg:"rgba(15, 118, 110, 0.12)"}},L=S[x.id]||S.ALL,ce=H[x.id]??0,we=mt===x.id;return s.jsxs(hv,{type:"button","data-map-filter":x.id,$active:we,$zero:ce===0&&x.id!=="ALL",$dot:L.dot,$tone:L.tone,$activeBg:L.bg,"aria-pressed":we,onClick:()=>tt(Le=>Le===x.id&&x.id!=="ALL"?"ALL":x.id),children:[x.id==="MESSAGES"?s.jsx(Ai,{size:11}):x.id==="OFFLINE_24H"?s.jsx(vs,{size:11}):x.id==="IDLE"?s.jsx(eh,{size:11}):x.id==="CRITICAL"?s.jsx(Ly,{size:11}):s.jsx("span",{className:"f-dot"}),s.jsx("span",{children:x.label}),s.jsx("span",{className:"f-cnt",children:ce})]},x.id)}),mt!=="ALL"&&s.jsxs(ku,{type:"button",onClick:()=>tt("ALL"),title:"Limpar filtro e voltar à visão geral",children:[s.jsx(Zf,{size:11}),s.jsx("span",{children:"Limpar"})]})]})]}),s.jsxs(xv,{children:[(()=>{const H=[...Kt.map(L=>({machine:L,info:Nu(L,Jn)})).filter(({info:L})=>L.isInactive24h).filter(({machine:L})=>!z.some(ce=>Number(ce.machine_id)===Number(L.id)&&ce.metric_name==="INACTIVITY_24H"&&ce.status!=="RESOLVED")).map(({machine:L,info:ce})=>({id:`live-inact-${L.id}`,machine_id:L.id,hostname:L.hostname,unit_name:L.unit_name||(pe==null?void 0:pe.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:ce.mode==="OFFLINE"?`Sem comunicação há ${Co(ce.seconds)} (>24h).`:`Ligado sem interação há ${Co(ce.seconds)} (>24h).`})),...z],S=H.filter(L=>L.status!=="RESOLVED").length;return Ar?s.jsxs(yv,{type:"button",onClick:()=>At(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[s.jsx($y,{size:15}),s.jsx("span",{children:"Painel"}),S>0&&s.jsx("span",{className:"alert-pill",children:S})]}):s.jsxs(bv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[s.jsxs(Su,{children:[s.jsxs(ju,{children:[s.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),s.jsxs("div",{className:"sec-actions",children:[s.jsxs("span",{className:"sec-meta",title:`Total global: ${X.total} PCs`,children:[He.total," PCs"]}),s.jsx(Ei,{type:"button",onClick:()=>At(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:s.jsx(ld,{size:14})})]})]}),s.jsxs(vv,{children:[s.jsxs(Qa,{$color:he.colors.status.NORMAL,children:[s.jsx("span",{className:"num",children:He.online}),s.jsx("span",{className:"lbl",children:"Online"})]}),s.jsxs(Qa,{$color:he.colors.status.WARNING,children:[s.jsx("span",{className:"num",children:He.warning}),s.jsx("span",{className:"lbl",children:"Atenção"})]}),s.jsxs(Qa,{$color:he.colors.status.CRITICAL,children:[s.jsx("span",{className:"num",children:He.critical}),s.jsx("span",{className:"lbl",children:"Crítico"})]}),s.jsxs(Qa,{$color:he.colors.status.OFFLINE,children:[s.jsx("span",{className:"num",children:He.offline}),s.jsx("span",{className:"lbl",children:"Offline"})]})]}),(He.offline24h>0||He.totalPendingMessages>0||He.idle>0)&&s.jsxs(mv,{children:[He.offline24h>0&&s.jsxs(wu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>tt(L=>L==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[s.jsx(vs,{size:11}),s.jsxs("span",{children:["Offline >24h: ",s.jsx("strong",{children:He.offline24h})]})]}),He.totalPendingMessages>0&&s.jsxs(wu,{type:"button",$color:Ti,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>tt(L=>L==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[s.jsx(Ai,{size:11}),s.jsxs("span",{children:["Mensagens: ",s.jsx("strong",{children:He.totalPendingMessages})]})]}),He.idle>0&&s.jsxs(wu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>tt(L=>L==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[s.jsx(eh,{size:11}),s.jsxs("span",{children:["Ociosos: ",s.jsx("strong",{children:He.idle})]})]})]})]}),s.jsxs(Su,{children:[s.jsxs(ju,{children:[s.jsxs("span",{className:"sec-title",children:["Setores",s.jsxs("span",{className:"sec-meta",children:["(",((pe==null?void 0:pe.sectors)||[]).length,")"]})]}),s.jsxs("div",{className:"sec-actions",children:[re&&s.jsxs(ku,{type:"button",onClick:()=>{Ae(null),ne("ISO")},title:"Voltar para a visão geral da maquete",children:[s.jsx(Zf,{size:12}),s.jsx("span",{children:"Geral"})]}),Kr&&pe&&s.jsxs(ku,{type:"button",onClick:()=>hr("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[s.jsx(Jf,{size:12}),s.jsx("span",{children:"Setor"})]})]})]}),((pe==null?void 0:pe.sectors)||[]).length===0?s.jsxs(Ah,{children:["Nenhum setor cadastrado."," ",Kr&&'Use "+ Setor" para adicionar uma sala.']}):s.jsx(wv,{children:(gr?Ln:[null]).map(L=>{const ce=L===null?(pe==null?void 0:pe.sectors)||[]:((pe==null?void 0:pe.sectors)||[]).filter(we=>cr(we)===L);return s.jsxs(Vt.Fragment,{children:[L!==null&&s.jsxs("button",{type:"button",onClick:()=>{Ee(L),Ae(null),ne("ISO")},style:{border:"none",background:Number(ee)===L?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(ee)===L?he.colors.brandPrimary:he.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:L>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[s.jsx("span",{children:L===1?"1º Andar (Térreo)":`${L}º Andar`}),s.jsxs("span",{children:[ce.length," salas"]})]}),ce.map(we=>{const Le=Kt.filter(st=>Number(st.sector_id)===Number(we.id)),_n=re===we.id;return s.jsxs(Sv,{$selected:_n,onClick:()=>{_n?(Ae(null),ne("ISO")):(gr&&Ee(cr(we)),Ae(we.id),ne("SECTOR"))},title:`Filtrar e aproximar no setor ${ge(we.name)}`,children:[s.jsxs("div",{className:"s-info",children:[s.jsx("div",{className:"s-name",children:ge(we.name)}),s.jsx("div",{className:"s-code",children:we.code})]}),s.jsxs("div",{className:"s-right",children:[s.jsx("span",{className:"s-count",children:Le.length}),s.jsxs("div",{className:"s-controls",children:[s.jsx(Ei,{type:"button",title:`Entrar em ${ge(we.name)} (1ª pessoa)`,"aria-label":`Entrar em ${ge(we.name)} em primeira pessoa`,onClick:st=>{st.stopPropagation(),Pr(we)},children:s.jsx(th,{size:13})}),Kr&&s.jsxs(s.Fragment,{children:[s.jsx(Ei,{type:"button",title:`Editar setor ${ge(we.name)}`,"aria-label":`Editar setor ${ge(we.name)}`,onClick:st=>{st.stopPropagation(),hr("EDIT_SECTOR",we)},children:s.jsx(Hu,{size:13})}),s.jsx(Ei,{type:"button",$danger:!0,title:`Excluir setor ${ge(we.name)}`,"aria-label":`Excluir setor ${ge(we.name)}`,onClick:st=>{st.stopPropagation(),hr("DELETE_SECTOR",we)},children:s.jsx(hl,{size:13})})]})]})]})]},we.id)})]},`rail-fl-${L??"all"}`)})})]}),s.jsxs(Su,{children:[s.jsxs(ju,{children:[s.jsx("span",{className:"sec-title",children:"Alertas recentes"}),s.jsxs("span",{className:"sec-meta",children:[S," ",S===1?"ativo":"ativos"]})]}),H.length===0?s.jsx(Ah,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):H.slice(0,5).map(L=>s.jsxs(jv,{type:"button",$severity:L.severity,$clickable:!!L.machine_id,onClick:()=>{L.machine_id&&(W(Number(L.machine_id)),ne("FOCUS"))},title:L.machine_id?"Clique para focar esta estação":void 0,children:[s.jsxs("div",{className:"a-top",children:[s.jsx("span",{children:ge(L.hostname||`PC #${L.machine_id}`)}),s.jsx("span",{className:"a-tag",children:L.metric_name==="INACTIVITY_24H"&&L.status!=="RESOLVED"?"Inativo >24h":L.status||L.severity})]}),s.jsx("div",{className:"a-msg",children:ge(L.message)}),s.jsxs("div",{className:"a-meta",children:[ge(L.unit_name||""),L.external_ticket_id?` · #${L.external_ticket_id}`:""]})]},L.id||L.incident_key))]})]})})(),s.jsx(G1,{token:e.token,diagnostics:De,units:h,chatMessages:N,taskCatalog:q,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:Sn,policySyncNonce:Jt,remoteSyncNonce:Ot,energySyncNonce:wt,onManageMachinePolicies:x=>{Pn("POLICIES"),G(x||null),ae("SETTINGS")},onOpenRemoteSettings:()=>{Pn("REMOTE"),ae("SETTINGS")},onDispatchTask:ye,onLoadPrinters:Ie,onRefreshTelemetryNow:Ue,onUpdateMachineAgent:jt,onSendMessage:tn,onUpdateLocation:it,onDeleteMachine:Bt,onFocusCamera:()=>ne("FOCUS")})]}),s.jsxs(kv,{children:[s.jsxs(Nv,{type:"button",$collapsed:mn,onClick:()=>Ks(x=>!x),"aria-expanded":!mn,"aria-controls":"rmm-bottom-dock","aria-label":mn?"Expandir lista de computadores":"Recolher lista de computadores",children:[s.jsx("span",{className:"arrow","aria-hidden":"true",children:s.jsx(cl,{size:13})}),s.jsx("span",{children:mn?`${Kt.length} ${Kt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),s.jsxs(_v,{id:"rmm-bottom-dock",$collapsed:mn,"aria-hidden":mn,children:[s.jsxs(Ev,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"dock-title",children:ge((pe==null?void 0:pe.name)||"Unidade")}),s.jsxs("div",{className:"dock-sub",children:[$.length," de ",Kt.length," estações"]})]}),s.jsxs("div",{className:"search-wrap",children:[s.jsx("span",{className:"search-icon",children:s.jsx(km,{size:13})}),s.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:oe,onChange:x=>Ys(x.target.value)})]})]}),$.length===0&&s.jsxs("div",{style:{fontSize:"0.78rem",color:he.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[s.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),s.jsx("button",{type:"button",onClick:zn,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:he.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),$.map(x=>{const H=he.colors.status[x.health_status]||he.colors.status.NORMAL,S=(On==null?void 0:On.id)===x.id,L=Math.min(100,Math.max(0,Number(x.cpu_usage_pct||0))),ce=Math.min(100,Math.max(0,Number(x.ram_usage_pct||0))),we=Math.min(100,Math.max(0,Number(x.disk_usage_pct||0))),Le=Math.max(0,Math.floor(Number(x.idle_seconds||0))),_n=nd(x.agent_version,"2.3.0"),st=Nu(x,Jn),cn=x.last_seen_at?Math.max(0,Math.floor((Jn-new Date(x.last_seen_at).getTime())/1e3)):0,_s=st.isInactive24h?`Inativo >24h (${Co(st.seconds)})`:x.health_status==="OFFLINE"?`Desligado há ${Co(cn)}`:_n?`Ativo (${x.agent_version||"2.2.0"})`:Le<180?`Em uso (${Co(Le)})`:`Ocioso há ${Co(Le)}`,En=st.isInactive24h?he.colors.status.CRITICAL:x.health_status==="OFFLINE"?he.colors.status.OFFLINE:Le<180?he.colors.status.NORMAL:he.colors.status.WARNING,zr=x.health_status==="NORMAL"?"Online":x.health_status==="WARNING"?"Atenção":x.health_status==="CRITICAL"?"Crítico":"Offline";return s.jsxs(Cv,{type:"button",$selected:S,$inact:st.isInactive24h,$prnOk:!!x.spooler_running,onClick:()=>{W(x.id),kn(x),ne("FOCUS")},children:[s.jsxs("div",{className:"n-top",children:[s.jsxs("span",{className:"n-sector",children:[s.jsx(Rh,{$color:H}),x.sector_code]}),s.jsx("span",{children:zr})]}),s.jsxs("div",{className:"n-host",children:[s.jsx("span",{children:x.hostname}),s.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(x.pending_messages_count||0)>0&&s.jsxs("span",{title:`${x.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Ti,fontSize:"0.64rem",fontWeight:700},children:[s.jsx(Ai,{size:10}),x.pending_messages_count]}),s.jsx("span",{className:"n-prn",title:x.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:s.jsx(bs,{size:13})})]})]}),s.jsxs("div",{className:"n-metrics",children:["CPU ",L.toFixed(0),"% · RAM ",ce.toFixed(0),"% · ",x.ip_address]}),s.jsxs("div",{className:"n-activity",style:{color:En},children:[st.isInactive24h&&s.jsx(Gs,{size:12}),s.jsx("span",{children:_s})]}),s.jsxs("div",{className:"n-bars",children:[s.jsx("div",{className:"bar-track",title:`CPU: ${L.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${L}%`,background:he.colors.status.NORMAL}})}),s.jsx("div",{className:"bar-track",title:`RAM: ${ce.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${ce}%`,background:he.colors.brandPrimaryLight}})}),s.jsx("div",{className:"bar-track",title:`Disco: ${we.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${we}%`,background:he.colors.status.OFFLINE}})})]})]},x.id)})]})]})]}):s.jsx(sv,{$lockScroll:B==="MESSAGES",children:s.jsxs(j.Suspense,{fallback:s.jsx(ov,{children:"Carregando módulo..."}),children:[B==="NETWORK"&&s.jsx(Xb,{units:h,allMachines:A,networkDevices:jn,energyByUnit:Nt,nowTimestamp:Jn,socketConnected:de,onOpenUnitInMap:Ct,onOpenMachineChatInMap:pt,onRefreshFleet:()=>rt(e.token,b,be)}),B==="MESSAGES"&&s.jsx(Jb,{token:e.token,currentUser:e.user,units:h,allMachines:A,alerts:z,nowTimestamp:Jn,targetMachineRequest:E,latestMessageEvent:ue,latestAckEvent:Q,latestDeliveredEvent:Z,latestTaskEvent:Te,onOpenMachineInMap:Et,onRefreshUnits:()=>Oe.getUnits(e.token).then(x=>y(x.units||[])).catch(()=>{})}),B==="INVENTORY"&&s.jsx(Yb,{token:e.token,units:h,allMachines:A,networkDevices:jn,networkSyncNonce:qt,latestDiscoveryEvent:Ir,currentUser:e.user,latestAgentVersion:(le==null?void 0:le.latest_version)||"2.10.0-native-exe",onOpenMachineInMap:Et,onOpenUnitInMap:(x,H)=>{const S=h.find(L=>Number(L.id)===Number(x));S&&Ct(S),H&&hn(H)},onUpdateLocation:it,onRevokeMachine:qe,onRefreshFleet:()=>rt(e.token,b,be)}),B==="MONITORING"&&s.jsx(Kb,{token:e.token,units:h,allMachines:A,alerts:z,networkAlerts:Ft,currentUser:e.user,latestAuditEvent:O,energySyncNonce:wt,onOpenMachineInMap:Et,onOpenEnergySettings:()=>{Pn("ENERGY"),ae("SETTINGS")},onRefreshFleet:()=>rt(e.token,b,be)}),B==="SETTINGS"&&s.jsx(Qb,{token:e.token,currentUser:e.user,units:h,allMachines:A,agentInfo:le,onDownloadAgent:zn,onRevokeMachine:qe,initialSection:Rr,policySyncNonce:Jt,remoteSyncNonce:Ot,policyTargetMachine:Qn,onClearPolicyTarget:()=>G(null)})]})})]}),s.jsx(Ub,{isOpen:Mn.isOpen,initialMode:Mn.mode,units:h,activeUnit:pe,targetSector:Mn.targetSector,machines:Kt,onClose:Js,onCreateUnit:ws,onUpdateUnit:Ss,onDeleteUnit:js,onCreateSector:ks,onUpdateSector:jr,onDeleteSector:Nl,onApplyCorporateTemplate:((Ns=e.user)==null?void 0:Ns.role)==="ADMIN_N2"?Sr:null,onReorganizeUnitLayout:((Wo=e.user)==null?void 0:Wo.role)==="ADMIN_N2"?er:null,defaultFloorLevel:ee!=="ALL"?Number(ee):1}),nt&&B==="MAP"&&s.jsx(db,{token:e.token,deviceId:nt,currentUser:e.user,syncNonce:qt,onClose:()=>hn(null),onDeletedDevice:()=>{hn(null),rt(e.token,b,be)},onUpdatedDevice:()=>rt(e.token,b,be),onOpenProbeMachine:x=>{hn(null);const H=A.find(S=>Number(S.id)===Number(x));H&&Et(H)}}),d.open&&s.jsx($v,{onClick:()=>!d.busy&&f({open:!1,busy:!1,resultMsg:""}),children:s.jsxs(Iv,{onClick:x=>x.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsx("h3",{children:"Confirmar atualização global de agentes"}),s.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",s.jsxs("strong",{children:[X.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&s.jsx("div",{className:"modal-result",children:d.resultMsg}),s.jsxs("div",{className:"modal-actions",children:[s.jsx(Av,{type:"button",disabled:d.busy,onClick:()=>f({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&s.jsx(Rv,{type:"button",disabled:d.busy,onClick:Pt,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}x0.createRoot(document.getElementById("root")).render(s.jsx(Vt.StrictMode,{children:s.jsx(Tv,{})}));export{Hu as $,km as A,mh as B,ml as C,Im as D,Em as E,Vb as F,Py as G,Jf as H,eh as I,gh as J,q1 as K,gl as L,Ti as M,db as N,Hs as O,Gn as P,To as Q,Vt as R,Wv as S,Ro as T,Ws as U,nd as V,Wb as W,Sy as X,zv as Y,Ey as Z,Io as _,cr as a,cd as a0,zy as a1,qa as a2,kl as a3,ul as a4,bs as a5,ud as a6,hl as a7,Nm as a8,Ba as a9,Ny as aa,My as ab,Mv as ac,_m as ad,mb as ae,Bu as af,yt as ag,Fv as ah,ld as ai,Ov as aj,Lv as ak,Uu as al,Dv as am,Bv as an,Hv as ao,he as ap,Ry as aq,Uv as ar,Fy as as,_y as at,xu as au,Cm as av,Gv as b,Ai as c,$m as d,_ as e,ge as f,Rm as g,Vv as h,Ly as i,s as j,Gs as k,vs as l,gs as m,Oy as n,_o as o,Tm as p,Yv as q,j as r,th as s,Zf as t,qv as u,hb as v,x0 as w,Gu as x,l0 as y,Oe as z};
