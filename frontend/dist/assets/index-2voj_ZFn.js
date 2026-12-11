const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-DBGZmkef.js","assets/assetLoader-RRoxZHiF.js","assets/ModelShowcase-kotjcL_n.js","assets/MonitoringAuditView-Cj3OTpzU.js","assets/RemoteRecordingPlayerModal-BTrXMT0K.js","assets/SettingsView-CdYb5Erh.js"])))=>i.map(i=>d[i]);
(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const h of p.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function i(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=i(d);fetch(d.href,p)}})();function Nx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var gu={exports:{}},Oi={},xu={exports:{}},Ge={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uf;function _x(){if(Uf)return Ge;Uf=1;var e=Symbol.for("react.element"),s=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),h=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),F=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),D=Symbol.iterator;function M(v){return v===null||typeof v!="object"?null:(v=D&&v[D]||v["@@iterator"],typeof v=="function"?v:null)}var Q={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},re=Object.assign,ne={};function H(v,L,ke){this.props=v,this.context=L,this.refs=ne,this.updater=ke||Q}H.prototype.isReactComponent={},H.prototype.setState=function(v,L){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,L,"setState")},H.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function U(){}U.prototype=H.prototype;function _(v,L,ke){this.props=v,this.context=L,this.refs=ne,this.updater=ke||Q}var I=_.prototype=new U;I.constructor=_,re(I,H.prototype),I.isPureReactComponent=!0;var ue=Array.isArray,q=Object.prototype.hasOwnProperty,fe={current:null},ie={key:!0,ref:!0,__self:!0,__source:!0};function we(v,L,ke){var pe,le={},oe=null,me=null;if(L!=null)for(pe in L.ref!==void 0&&(me=L.ref),L.key!==void 0&&(oe=""+L.key),L)q.call(L,pe)&&!ie.hasOwnProperty(pe)&&(le[pe]=L[pe]);var ye=arguments.length-2;if(ye===1)le.children=ke;else if(1<ye){for(var Ae=Array(ye),z=0;z<ye;z++)Ae[z]=arguments[z+2];le.children=Ae}if(v&&v.defaultProps)for(pe in ye=v.defaultProps,ye)le[pe]===void 0&&(le[pe]=ye[pe]);return{$$typeof:e,type:v,key:oe,ref:me,props:le,_owner:fe.current}}function g(v,L){return{$$typeof:e,type:v.type,key:L,ref:v.ref,props:v.props,_owner:v._owner}}function De(v){return typeof v=="object"&&v!==null&&v.$$typeof===e}function Z(v){var L={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(ke){return L[ke]})}var xe=/\/+/g;function G(v,L){return typeof v=="object"&&v!==null&&v.key!=null?Z(""+v.key):L.toString(36)}function se(v,L,ke,pe,le){var oe=typeof v;(oe==="undefined"||oe==="boolean")&&(v=null);var me=!1;if(v===null)me=!0;else switch(oe){case"string":case"number":me=!0;break;case"object":switch(v.$$typeof){case e:case s:me=!0}}if(me)return me=v,le=le(me),v=pe===""?"."+G(me,0):pe,ue(le)?(ke="",v!=null&&(ke=v.replace(xe,"$&/")+"/"),se(le,L,ke,"",function(z){return z})):le!=null&&(De(le)&&(le=g(le,ke+(!le.key||me&&me.key===le.key?"":(""+le.key).replace(xe,"$&/")+"/")+v)),L.push(le)),1;if(me=0,pe=pe===""?".":pe+":",ue(v))for(var ye=0;ye<v.length;ye++){oe=v[ye];var Ae=pe+G(oe,ye);me+=se(oe,L,ke,Ae,le)}else if(Ae=M(v),typeof Ae=="function")for(v=Ae.call(v),ye=0;!(oe=v.next()).done;)oe=oe.value,Ae=pe+G(oe,ye++),me+=se(oe,L,ke,Ae,le);else if(oe==="object")throw L=String(v),Error("Objects are not valid as a React child (found: "+(L==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":L)+"). If you meant to render a collection of children, use an array instead.");return me}function Ie(v,L,ke){if(v==null)return v;var pe=[],le=0;return se(v,pe,"","",function(oe){return L.call(ke,oe,le++)}),pe}function Re(v){if(v._status===-1){var L=v._result;L=L(),L.then(function(ke){(v._status===0||v._status===-1)&&(v._status=1,v._result=ke)},function(ke){(v._status===0||v._status===-1)&&(v._status=2,v._result=ke)}),v._status===-1&&(v._status=0,v._result=L)}if(v._status===1)return v._result.default;throw v._result}var _e={current:null},R={transition:null},B={ReactCurrentDispatcher:_e,ReactCurrentBatchConfig:R,ReactCurrentOwner:fe};function K(){throw Error("act(...) is not supported in production builds of React.")}return Ge.Children={map:Ie,forEach:function(v,L,ke){Ie(v,function(){L.apply(this,arguments)},ke)},count:function(v){var L=0;return Ie(v,function(){L++}),L},toArray:function(v){return Ie(v,function(L){return L})||[]},only:function(v){if(!De(v))throw Error("React.Children.only expected to receive a single React element child.");return v}},Ge.Component=H,Ge.Fragment=i,Ge.Profiler=d,Ge.PureComponent=_,Ge.StrictMode=l,Ge.Suspense=y,Ge.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=B,Ge.act=K,Ge.cloneElement=function(v,L,ke){if(v==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+v+".");var pe=re({},v.props),le=v.key,oe=v.ref,me=v._owner;if(L!=null){if(L.ref!==void 0&&(oe=L.ref,me=fe.current),L.key!==void 0&&(le=""+L.key),v.type&&v.type.defaultProps)var ye=v.type.defaultProps;for(Ae in L)q.call(L,Ae)&&!ie.hasOwnProperty(Ae)&&(pe[Ae]=L[Ae]===void 0&&ye!==void 0?ye[Ae]:L[Ae])}var Ae=arguments.length-2;if(Ae===1)pe.children=ke;else if(1<Ae){ye=Array(Ae);for(var z=0;z<Ae;z++)ye[z]=arguments[z+2];pe.children=ye}return{$$typeof:e,type:v.type,key:le,ref:oe,props:pe,_owner:me}},Ge.createContext=function(v){return v={$$typeof:h,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},v.Provider={$$typeof:p,_context:v},v.Consumer=v},Ge.createElement=we,Ge.createFactory=function(v){var L=we.bind(null,v);return L.type=v,L},Ge.createRef=function(){return{current:null}},Ge.forwardRef=function(v){return{$$typeof:x,render:v}},Ge.isValidElement=De,Ge.lazy=function(v){return{$$typeof:C,_payload:{_status:-1,_result:v},_init:Re}},Ge.memo=function(v,L){return{$$typeof:F,type:v,compare:L===void 0?null:L}},Ge.startTransition=function(v){var L=R.transition;R.transition={};try{v()}finally{R.transition=L}},Ge.unstable_act=K,Ge.useCallback=function(v,L){return _e.current.useCallback(v,L)},Ge.useContext=function(v){return _e.current.useContext(v)},Ge.useDebugValue=function(){},Ge.useDeferredValue=function(v){return _e.current.useDeferredValue(v)},Ge.useEffect=function(v,L){return _e.current.useEffect(v,L)},Ge.useId=function(){return _e.current.useId()},Ge.useImperativeHandle=function(v,L,ke){return _e.current.useImperativeHandle(v,L,ke)},Ge.useInsertionEffect=function(v,L){return _e.current.useInsertionEffect(v,L)},Ge.useLayoutEffect=function(v,L){return _e.current.useLayoutEffect(v,L)},Ge.useMemo=function(v,L){return _e.current.useMemo(v,L)},Ge.useReducer=function(v,L,ke){return _e.current.useReducer(v,L,ke)},Ge.useRef=function(v){return _e.current.useRef(v)},Ge.useState=function(v){return _e.current.useState(v)},Ge.useSyncExternalStore=function(v,L,ke){return _e.current.useSyncExternalStore(v,L,ke)},Ge.useTransition=function(){return _e.current.useTransition()},Ge.version="18.3.1",Ge}var Wf;function hd(){return Wf||(Wf=1,xu.exports=_x()),xu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vf;function Ex(){if(Vf)return Oi;Vf=1;var e=hd(),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function h(x,y,F){var C,D={},M=null,Q=null;F!==void 0&&(M=""+F),y.key!==void 0&&(M=""+y.key),y.ref!==void 0&&(Q=y.ref);for(C in y)l.call(y,C)&&!p.hasOwnProperty(C)&&(D[C]=y[C]);if(x&&x.defaultProps)for(C in y=x.defaultProps,y)D[C]===void 0&&(D[C]=y[C]);return{$$typeof:s,type:x,key:M,ref:Q,props:D,_owner:d.current}}return Oi.Fragment=i,Oi.jsx=h,Oi.jsxs=h,Oi}var Gf;function Cx(){return Gf||(Gf=1,gu.exports=Ex()),gu.exports}var r=Cx(),w=hd();const Ut=Nx(w);var ll={},yu={exports:{}},Cn={},bu={exports:{}},vu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qf;function $x(){return qf||(qf=1,(function(e){function s(R,B){var K=R.length;R.push(B);e:for(;0<K;){var v=K-1>>>1,L=R[v];if(0<d(L,B))R[v]=B,R[K]=L,K=v;else break e}}function i(R){return R.length===0?null:R[0]}function l(R){if(R.length===0)return null;var B=R[0],K=R.pop();if(K!==B){R[0]=K;e:for(var v=0,L=R.length,ke=L>>>1;v<ke;){var pe=2*(v+1)-1,le=R[pe],oe=pe+1,me=R[oe];if(0>d(le,K))oe<L&&0>d(me,le)?(R[v]=me,R[oe]=K,v=oe):(R[v]=le,R[pe]=K,v=pe);else if(oe<L&&0>d(me,K))R[v]=me,R[oe]=K,v=oe;else break e}}return B}function d(R,B){var K=R.sortIndex-B.sortIndex;return K!==0?K:R.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;e.unstable_now=function(){return p.now()}}else{var h=Date,x=h.now();e.unstable_now=function(){return h.now()-x}}var y=[],F=[],C=1,D=null,M=3,Q=!1,re=!1,ne=!1,H=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(R){for(var B=i(F);B!==null;){if(B.callback===null)l(F);else if(B.startTime<=R)l(F),B.sortIndex=B.expirationTime,s(y,B);else break;B=i(F)}}function ue(R){if(ne=!1,I(R),!re)if(i(y)!==null)re=!0,Re(q);else{var B=i(F);B!==null&&_e(ue,B.startTime-R)}}function q(R,B){re=!1,ne&&(ne=!1,U(we),we=-1),Q=!0;var K=M;try{for(I(B),D=i(y);D!==null&&(!(D.expirationTime>B)||R&&!Z());){var v=D.callback;if(typeof v=="function"){D.callback=null,M=D.priorityLevel;var L=v(D.expirationTime<=B);B=e.unstable_now(),typeof L=="function"?D.callback=L:D===i(y)&&l(y),I(B)}else l(y);D=i(y)}if(D!==null)var ke=!0;else{var pe=i(F);pe!==null&&_e(ue,pe.startTime-B),ke=!1}return ke}finally{D=null,M=K,Q=!1}}var fe=!1,ie=null,we=-1,g=5,De=-1;function Z(){return!(e.unstable_now()-De<g)}function xe(){if(ie!==null){var R=e.unstable_now();De=R;var B=!0;try{B=ie(!0,R)}finally{B?G():(fe=!1,ie=null)}}else fe=!1}var G;if(typeof _=="function")G=function(){_(xe)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,Ie=se.port2;se.port1.onmessage=xe,G=function(){Ie.postMessage(null)}}else G=function(){H(xe,0)};function Re(R){ie=R,fe||(fe=!0,G())}function _e(R,B){we=H(function(){R(e.unstable_now())},B)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(R){R.callback=null},e.unstable_continueExecution=function(){re||Q||(re=!0,Re(q))},e.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):g=0<R?Math.floor(1e3/R):5},e.unstable_getCurrentPriorityLevel=function(){return M},e.unstable_getFirstCallbackNode=function(){return i(y)},e.unstable_next=function(R){switch(M){case 1:case 2:case 3:var B=3;break;default:B=M}var K=M;M=B;try{return R()}finally{M=K}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(R,B){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var K=M;M=R;try{return B()}finally{M=K}},e.unstable_scheduleCallback=function(R,B,K){var v=e.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?v+K:v):K=v,R){case 1:var L=-1;break;case 2:L=250;break;case 5:L=1073741823;break;case 4:L=1e4;break;default:L=5e3}return L=K+L,R={id:C++,callback:B,priorityLevel:R,startTime:K,expirationTime:L,sortIndex:-1},K>v?(R.sortIndex=K,s(F,R),i(y)===null&&R===i(F)&&(ne?(U(we),we=-1):ne=!0,_e(ue,K-v))):(R.sortIndex=L,s(y,R),re||Q||(re=!0,Re(q))),R},e.unstable_shouldYield=Z,e.unstable_wrapCallback=function(R){var B=M;return function(){var K=M;M=B;try{return R.apply(this,arguments)}finally{M=K}}}})(vu)),vu}var Kf;function Ix(){return Kf||(Kf=1,bu.exports=$x()),bu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yf;function Rx(){if(Yf)return Cn;Yf=1;var e=hd(),s=Ix();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function p(t,n){h(t,n),h(t+"Capture",n)}function h(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var x=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),y=Object.prototype.hasOwnProperty,F=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,C={},D={};function M(t){return y.call(D,t)?!0:y.call(C,t)?!1:F.test(t)?D[t]=!0:(C[t]=!0,!1)}function Q(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function re(t,n,o,a){if(n===null||typeof n>"u"||Q(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function ne(t,n,o,a,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var H={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){H[t]=new ne(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];H[n]=new ne(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){H[t]=new ne(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){H[t]=new ne(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){H[t]=new ne(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){H[t]=new ne(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){H[t]=new ne(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){H[t]=new ne(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){H[t]=new ne(t,5,!1,t.toLowerCase(),null,!1,!1)});var U=/[\-:]([a-z])/g;function _(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(U,_);H[n]=new ne(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(U,_);H[n]=new ne(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(U,_);H[n]=new ne(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){H[t]=new ne(t,1,!1,t.toLowerCase(),null,!1,!1)}),H.xlinkHref=new ne("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){H[t]=new ne(t,1,!1,t.toLowerCase(),null,!0,!0)});function I(t,n,o,a){var c=H.hasOwnProperty(n)?H[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(re(n,o,c,a)&&(o=null),a||c===null?M(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var ue=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,q=Symbol.for("react.element"),fe=Symbol.for("react.portal"),ie=Symbol.for("react.fragment"),we=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),De=Symbol.for("react.provider"),Z=Symbol.for("react.context"),xe=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),Ie=Symbol.for("react.memo"),Re=Symbol.for("react.lazy"),_e=Symbol.for("react.offscreen"),R=Symbol.iterator;function B(t){return t===null||typeof t!="object"?null:(t=R&&t[R]||t["@@iterator"],typeof t=="function"?t:null)}var K=Object.assign,v;function L(t){if(v===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);v=n&&n[1]||""}return`
`+v+t}var ke=!1;function pe(t,n){if(!t||ke)return"";ke=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(T){var a=T}Reflect.construct(t,[],n)}else{try{n.call()}catch(T){a=T}t.call(n.prototype)}else{try{throw Error()}catch(T){a=T}t()}}catch(T){if(T&&a&&typeof T.stack=="string"){for(var c=T.stack.split(`
`),u=a.stack.split(`
`),f=c.length-1,b=u.length-1;1<=f&&0<=b&&c[f]!==u[b];)b--;for(;1<=f&&0<=b;f--,b--)if(c[f]!==u[b]){if(f!==1||b!==1)do if(f--,b--,0>b||c[f]!==u[b]){var j=`
`+c[f].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=f&&0<=b);break}}}finally{ke=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?L(t):""}function le(t){switch(t.tag){case 5:return L(t.type);case 16:return L("Lazy");case 13:return L("Suspense");case 19:return L("SuspenseList");case 0:case 2:case 15:return t=pe(t.type,!1),t;case 11:return t=pe(t.type.render,!1),t;case 1:return t=pe(t.type,!0),t;default:return""}}function oe(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ie:return"Fragment";case fe:return"Portal";case g:return"Profiler";case we:return"StrictMode";case G:return"Suspense";case se:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Z:return(t.displayName||"Context")+".Consumer";case De:return(t._context.displayName||"Context")+".Provider";case xe:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ie:return n=t.displayName||null,n!==null?n:oe(t.type)||"Memo";case Re:n=t._payload,t=t._init;try{return oe(t(n))}catch{}}return null}function me(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return oe(n);case 8:return n===we?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ye(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ae(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function z(t){var n=Ae(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,u=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){a=""+f,u.call(this,f)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(f){a=""+f},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function tt(t){t._valueTracker||(t._valueTracker=z(t))}function Qe(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=Ae(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function wt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function qe(t,n){var o=n.checked;return K({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function He(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=ye(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Nt(t,n){n=n.checked,n!=null&&I(t,"checked",n,!1)}function yr(t,n){Nt(t,n);var o=ye(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?Wt(t,n.type,o):n.hasOwnProperty("defaultValue")&&Wt(t,n.type,ye(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function cn(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function Wt(t,n,o){(n!=="number"||wt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Vt=Array.isArray;function Je(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+ye(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Jt(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return K({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function at(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(Vt(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:ye(o)}}function Gt(t,n){var o=ye(n.value),a=ye(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function un(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function dn(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function _t(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?dn(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Zt,qt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(Zt=Zt||document.createElement("div"),Zt.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Zt.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function Ot(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var We={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},en=["Webkit","ms","Moz","O"];Object.keys(We).forEach(function(t){en.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),We[n]=We[t]})});function Hn(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||We.hasOwnProperty(t)&&We[t]?(""+n).trim():n+"px"}function bn(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=Hn(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var pn=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function fn(t,n){if(n){if(pn[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Un(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var $n=null;function In(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var V=null,Ze=null,Ve=null;function rs(t){if(t=ji(t)){if(typeof V!="function")throw Error(i(280));var n=t.stateNode;n&&(n=ja(n),V(t.stateNode,t.type,n))}}function Rs(t){Ze?Ve?Ve.push(t):Ve=[t]:Ze=t}function As(){if(Ze){var t=Ze,n=Ve;if(Ve=Ze=null,rs(t),n)for(t=0;t<n.length;t++)rs(n[t])}}function ss(t,n){return t(n)}function vn(){}var st=!1;function br(t,n,o){if(st)return t(n,o);st=!0;try{return ss(t,n,o)}finally{st=!1,(Ze!==null||Ve!==null)&&(vn(),As())}}function lt(t,n){var o=t.stateNode;if(o===null)return null;var a=ja(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var Rn=!1;if(x)try{var te={};Object.defineProperty(te,"passive",{get:function(){Rn=!0}}),window.addEventListener("test",te,te),window.removeEventListener("test",te,te)}catch{Rn=!1}function os(t,n,o,a,c,u,f,b,j){var T=Array.prototype.slice.call(arguments,3);try{n.apply(o,T)}catch(J){this.onError(J)}}var vr=!1,hn=null,Lr=!1,jt=null,Wn={onError:function(t){vr=!0,hn=t}};function wr(t,n,o,a,c,u,f,b,j){vr=!1,hn=null,os.apply(Wn,arguments)}function An(t,n,o,a,c,u,f,b,j){if(wr.apply(this,arguments),vr){if(vr){var T=hn;vr=!1,hn=null}else throw Error(i(198));Lr||(Lr=!0,jt=T)}}function Et(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function Sr(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function Or(t){if(Et(t)!==t)throw Error(i(188))}function Tn(t){var n=t.alternate;if(!n){if(n=Et(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===o)return Or(c),t;if(u===a)return Or(c),n;u=u.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=u;else{for(var f=!1,b=c.child;b;){if(b===o){f=!0,o=c,a=u;break}if(b===a){f=!0,a=c,o=u;break}b=b.sibling}if(!f){for(b=u.child;b;){if(b===o){f=!0,o=u,a=c;break}if(b===a){f=!0,a=u,o=c;break}b=b.sibling}if(!f)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function is(t){return t=Tn(t),t!==null?as(t):null}function as(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=as(t);if(n!==null)return n;t=t.sibling}return null}var fo=s.unstable_scheduleCallback,rr=s.unstable_cancelCallback,li=s.unstable_shouldYield,jr=s.unstable_requestPaint,it=s.unstable_now,kr=s.unstable_getCurrentPriorityLevel,Nr=s.unstable_ImmediatePriority,ho=s.unstable_UserBlockingPriority,Vn=s.unstable_NormalPriority,wn=s.unstable_LowPriority,mo=s.unstable_IdlePriority,Fr=null,Ke=null;function Rt(t){if(Ke&&typeof Ke.onCommitFiberRoot=="function")try{Ke.onCommitFiberRoot(Fr,t,void 0,(t.current.flags&128)===128)}catch{}}var tn=Math.clz32?Math.clz32:ls,Pe=Math.log,Gn=Math.LN2;function ls(t){return t>>>=0,t===0?32:31-(Pe(t)/Gn|0)|0}var qn=64,Pn=4194304;function nn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function _r(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,f=o&268435455;if(f!==0){var b=f&~c;b!==0?a=nn(b):(u&=f,u!==0&&(a=nn(u)))}else f=o&~c,f!==0?a=nn(f):u!==0&&(a=nn(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-tn(n),c=1<<o,a|=t[o],n&=~c;return a}function Dr(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ts(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var f=31-tn(u),b=1<<f,j=c[f];j===-1?((b&o)===0||(b&a)!==0)&&(c[f]=Dr(b,n)):j<=n&&(t.expiredLanes|=b),u&=~b}}function Er(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function sr(){var t=qn;return qn<<=1,(qn&4194240)===0&&(qn=64),t}function E(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function W(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-tn(n),t[n]=o}function be(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-tn(o),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~u}}function Te(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-tn(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var Ee=0;function Me(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var ct,At,pt,Xe,Kt,Tt=!1,xt=[],Pt=null,Mn=null,Sn=null,or=new Map,Yt=new Map,nt=[],Ft="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ps(t,n){switch(t){case"focusin":case"focusout":Pt=null;break;case"dragenter":case"dragleave":Mn=null;break;case"mouseover":case"mouseout":Sn=null;break;case"pointerover":case"pointerout":or.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Yt.delete(n.pointerId)}}function Cr(t,n,o,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=ji(n),n!==null&&At(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function Ms(t,n,o,a,c){switch(n){case"focusin":return Pt=Cr(Pt,t,n,o,a,c),!0;case"dragenter":return Mn=Cr(Mn,t,n,o,a,c),!0;case"mouseover":return Sn=Cr(Sn,t,n,o,a,c),!0;case"pointerover":var u=c.pointerId;return or.set(u,Cr(or.get(u)||null,t,n,o,a,c)),!0;case"gotpointercapture":return u=c.pointerId,Yt.set(u,Cr(Yt.get(u)||null,t,n,o,a,c)),!0}return!1}function go(t){var n=Vs(t.target);if(n!==null){var o=Et(n);if(o!==null){if(n=o.tag,n===13){if(n=Sr(o),n!==null){t.blockedOn=n,Kt(t.priority,function(){pt(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function $r(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=ui(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);$n=a,o.target.dispatchEvent(a),$n=null}else return n=ji(o),n!==null&&At(n),t.blockedOn=o,!1;n.shift()}return!0}function zs(t,n,o){$r(t)&&o.delete(n)}function Kl(){Tt=!1,Pt!==null&&$r(Pt)&&(Pt=null),Mn!==null&&$r(Mn)&&(Mn=null),Sn!==null&&$r(Sn)&&(Sn=null),or.forEach(zs),Yt.forEach(zs)}function Ls(t,n){t.blockedOn===n&&(t.blockedOn=null,Tt||(Tt=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,Kl)))}function Os(t){function n(c){return Ls(c,t)}if(0<xt.length){Ls(xt[0],t);for(var o=1;o<xt.length;o++){var a=xt[o];a.blockedOn===t&&(a.blockedOn=null)}}for(Pt!==null&&Ls(Pt,t),Mn!==null&&Ls(Mn,t),Sn!==null&&Ls(Sn,t),or.forEach(n),Yt.forEach(n),o=0;o<nt.length;o++)a=nt[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<nt.length&&(o=nt[0],o.blockedOn===null);)go(o),o.blockedOn===null&&nt.shift()}var cs=ue.ReactCurrentBatchConfig,Fs=!0;function pa(t,n,o,a){var c=Ee,u=cs.transition;cs.transition=null;try{Ee=1,ci(t,n,o,a)}finally{Ee=c,cs.transition=u}}function fa(t,n,o,a){var c=Ee,u=cs.transition;cs.transition=null;try{Ee=4,ci(t,n,o,a)}finally{Ee=c,cs.transition=u}}function ci(t,n,o,a){if(Fs){var c=ui(t,n,o,a);if(c===null)ic(t,n,a,Ds,o),Ps(t,a);else if(Ms(c,t,n,o,a))a.stopPropagation();else if(Ps(t,a),n&4&&-1<Ft.indexOf(t)){for(;c!==null;){var u=ji(c);if(u!==null&&ct(u),u=ui(t,n,o,a),u===null&&ic(t,n,a,Ds,o),u===c)break;c=u}c!==null&&a.stopPropagation()}else ic(t,n,a,null,o)}}var Ds=null;function ui(t,n,o,a){if(Ds=null,t=In(a),t=Vs(t),t!==null)if(n=Et(t),n===null)t=null;else if(o=n.tag,o===13){if(t=Sr(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return Ds=t,null}function ha(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(kr()){case Nr:return 1;case ho:return 4;case Vn:case wn:return 16;case mo:return 536870912;default:return 16}default:return 16}}var Ir=null,di=null,Bs=null;function pi(){if(Bs)return Bs;var t,n=di,o=n.length,a,c="value"in Ir?Ir.value:Ir.textContent,u=c.length;for(t=0;t<o&&n[t]===c[t];t++);var f=o-t;for(a=1;a<=f&&n[o-a]===c[u-a];a++);return Bs=c.slice(t,1<a?1-a:void 0)}function Hs(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Us(){return!0}function fi(){return!1}function rn(t){function n(o,a,c,u,f){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(o=t[b],this[b]=o?o(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Us:fi,this.isPropagationStopped=fi,this}return K(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Us)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Us)},persist:function(){},isPersistent:Us}),n}var Br={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xo=rn(Br),us=K({},Br,{view:0,detail:0}),ma=rn(us),yo,m,P,S=K({},us,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yl,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==P&&(P&&t.type==="mousemove"?(yo=t.screenX-P.screenX,m=t.screenY-P.screenY):m=yo=0,P=t),yo)},movementY:function(t){return"movementY"in t?t.movementY:m}}),O=rn(S),Y=K({},S,{dataTransfer:0}),de=rn(Y),Fe=K({},us,{relatedTarget:0}),zn=rn(Fe),ut=K({},Br,{animationName:0,elapsedTime:0,pseudoElement:0}),Ln=rn(ut),bo=K({},Br,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),vo=rn(bo),Ws=K({},Br,{data:0}),ir=rn(Ws),wo={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ug(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=cg[t])?!!n[t]:!1}function Yl(){return ug}var dg=K({},us,{key:function(t){if(t.key){var n=wo[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Hs(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?lg[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yl,charCode:function(t){return t.type==="keypress"?Hs(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hs(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),pg=rn(dg),fg=K({},S,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Td=rn(fg),hg=K({},us,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yl}),mg=rn(hg),gg=K({},Br,{propertyName:0,elapsedTime:0,pseudoElement:0}),xg=rn(gg),yg=K({},S,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),bg=rn(yg),vg=[9,13,27,32],Ql=x&&"CompositionEvent"in window,hi=null;x&&"documentMode"in document&&(hi=document.documentMode);var wg=x&&"TextEvent"in window&&!hi,Pd=x&&(!Ql||hi&&8<hi&&11>=hi),Md=" ",zd=!1;function Ld(t,n){switch(t){case"keyup":return vg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Od(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var So=!1;function Sg(t,n){switch(t){case"compositionend":return Od(n);case"keypress":return n.which!==32?null:(zd=!0,Md);case"textInput":return t=n.data,t===Md&&zd?null:t;default:return null}}function jg(t,n){if(So)return t==="compositionend"||!Ql&&Ld(t,n)?(t=pi(),Bs=di=Ir=null,So=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Pd&&n.locale!=="ko"?null:n.data;default:return null}}var kg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Fd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!kg[t.type]:n==="textarea"}function Dd(t,n,o,a){Rs(a),n=va(n,"onChange"),0<n.length&&(o=new xo("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var mi=null,gi=null;function Ng(t){sp(t,0)}function ga(t){var n=Eo(t);if(Qe(n))return t}function _g(t,n){if(t==="change")return n}var Bd=!1;if(x){var Xl;if(x){var Jl="oninput"in document;if(!Jl){var Hd=document.createElement("div");Hd.setAttribute("oninput","return;"),Jl=typeof Hd.oninput=="function"}Xl=Jl}else Xl=!1;Bd=Xl&&(!document.documentMode||9<document.documentMode)}function Ud(){mi&&(mi.detachEvent("onpropertychange",Wd),gi=mi=null)}function Wd(t){if(t.propertyName==="value"&&ga(gi)){var n=[];Dd(n,gi,t,In(t)),br(Ng,n)}}function Eg(t,n,o){t==="focusin"?(Ud(),mi=n,gi=o,mi.attachEvent("onpropertychange",Wd)):t==="focusout"&&Ud()}function Cg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ga(gi)}function $g(t,n){if(t==="click")return ga(n)}function Ig(t,n){if(t==="input"||t==="change")return ga(n)}function Rg(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ar=typeof Object.is=="function"?Object.is:Rg;function xi(t,n){if(ar(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!y.call(n,c)||!ar(t[c],n[c]))return!1}return!0}function Vd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Gd(t,n){var o=Vd(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Vd(o)}}function qd(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?qd(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Kd(){for(var t=window,n=wt();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=wt(t.document)}return n}function Zl(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Ag(t){var n=Kd(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&qd(o.ownerDocument.documentElement,o)){if(a!==null&&Zl(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=Gd(o,u);var f=Gd(o,a);c&&f&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==f.node||t.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Tg=x&&"documentMode"in document&&11>=document.documentMode,jo=null,ec=null,yi=null,tc=!1;function Yd(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;tc||jo==null||jo!==wt(a)||(a=jo,"selectionStart"in a&&Zl(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),yi&&xi(yi,a)||(yi=a,a=va(ec,"onSelect"),0<a.length&&(n=new xo("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=jo)))}function xa(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var ko={animationend:xa("Animation","AnimationEnd"),animationiteration:xa("Animation","AnimationIteration"),animationstart:xa("Animation","AnimationStart"),transitionend:xa("Transition","TransitionEnd")},nc={},Qd={};x&&(Qd=document.createElement("div").style,"AnimationEvent"in window||(delete ko.animationend.animation,delete ko.animationiteration.animation,delete ko.animationstart.animation),"TransitionEvent"in window||delete ko.transitionend.transition);function ya(t){if(nc[t])return nc[t];if(!ko[t])return t;var n=ko[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in Qd)return nc[t]=n[o];return t}var Xd=ya("animationend"),Jd=ya("animationiteration"),Zd=ya("animationstart"),ep=ya("transitionend"),tp=new Map,np="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ds(t,n){tp.set(t,n),p(n,[t])}for(var rc=0;rc<np.length;rc++){var sc=np[rc],Pg=sc.toLowerCase(),Mg=sc[0].toUpperCase()+sc.slice(1);ds(Pg,"on"+Mg)}ds(Xd,"onAnimationEnd"),ds(Jd,"onAnimationIteration"),ds(Zd,"onAnimationStart"),ds("dblclick","onDoubleClick"),ds("focusin","onFocus"),ds("focusout","onBlur"),ds(ep,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zg=new Set("cancel close invalid load scroll toggle".split(" ").concat(bi));function rp(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,An(a,n,void 0,t),t.currentTarget=null}function sp(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var f=a.length-1;0<=f;f--){var b=a[f],j=b.instance,T=b.currentTarget;if(b=b.listener,j!==u&&c.isPropagationStopped())break e;rp(c,b,T),u=j}else for(f=0;f<a.length;f++){if(b=a[f],j=b.instance,T=b.currentTarget,b=b.listener,j!==u&&c.isPropagationStopped())break e;rp(c,b,T),u=j}}}if(Lr)throw t=jt,Lr=!1,jt=null,t}function ft(t,n){var o=n[pc];o===void 0&&(o=n[pc]=new Set);var a=t+"__bubble";o.has(a)||(op(n,t,2,!1),o.add(a))}function oc(t,n,o){var a=0;n&&(a|=4),op(o,t,a,n)}var ba="_reactListening"+Math.random().toString(36).slice(2);function vi(t){if(!t[ba]){t[ba]=!0,l.forEach(function(o){o!=="selectionchange"&&(zg.has(o)||oc(o,!1,t),oc(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ba]||(n[ba]=!0,oc("selectionchange",!1,n))}}function op(t,n,o,a){switch(ha(n)){case 1:var c=pa;break;case 4:c=fa;break;default:c=ci}o=c.bind(null,n,o,t),c=void 0,!Rn||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function ic(t,n,o,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var b=a.stateNode.containerInfo;if(b===c||b.nodeType===8&&b.parentNode===c)break;if(f===4)for(f=a.return;f!==null;){var j=f.tag;if((j===3||j===4)&&(j=f.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;f=f.return}for(;b!==null;){if(f=Vs(b),f===null)return;if(j=f.tag,j===5||j===6){a=u=f;continue e}b=b.parentNode}}a=a.return}br(function(){var T=u,J=In(o),ee=[];e:{var X=tp.get(t);if(X!==void 0){var ve=xo,je=t;switch(t){case"keypress":if(Hs(o)===0)break e;case"keydown":case"keyup":ve=pg;break;case"focusin":je="focus",ve=zn;break;case"focusout":je="blur",ve=zn;break;case"beforeblur":case"afterblur":ve=zn;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ve=O;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ve=de;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ve=mg;break;case Xd:case Jd:case Zd:ve=Ln;break;case ep:ve=xg;break;case"scroll":ve=ma;break;case"wheel":ve=bg;break;case"copy":case"cut":case"paste":ve=vo;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ve=Td}var Ne=(n&4)!==0,kt=!Ne&&t==="scroll",$=Ne?X!==null?X+"Capture":null:X;Ne=[];for(var k=T,A;k!==null;){A=k;var ae=A.stateNode;if(A.tag===5&&ae!==null&&(A=ae,$!==null&&(ae=lt(k,$),ae!=null&&Ne.push(wi(k,ae,A)))),kt)break;k=k.return}0<Ne.length&&(X=new ve(X,je,null,o,J),ee.push({event:X,listeners:Ne}))}}if((n&7)===0){e:{if(X=t==="mouseover"||t==="pointerover",ve=t==="mouseout"||t==="pointerout",X&&o!==$n&&(je=o.relatedTarget||o.fromElement)&&(Vs(je)||je[Hr]))break e;if((ve||X)&&(X=J.window===J?J:(X=J.ownerDocument)?X.defaultView||X.parentWindow:window,ve?(je=o.relatedTarget||o.toElement,ve=T,je=je?Vs(je):null,je!==null&&(kt=Et(je),je!==kt||je.tag!==5&&je.tag!==6)&&(je=null)):(ve=null,je=T),ve!==je)){if(Ne=O,ae="onMouseLeave",$="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Ne=Td,ae="onPointerLeave",$="onPointerEnter",k="pointer"),kt=ve==null?X:Eo(ve),A=je==null?X:Eo(je),X=new Ne(ae,k+"leave",ve,o,J),X.target=kt,X.relatedTarget=A,ae=null,Vs(J)===T&&(Ne=new Ne($,k+"enter",je,o,J),Ne.target=A,Ne.relatedTarget=kt,ae=Ne),kt=ae,ve&&je)t:{for(Ne=ve,$=je,k=0,A=Ne;A;A=No(A))k++;for(A=0,ae=$;ae;ae=No(ae))A++;for(;0<k-A;)Ne=No(Ne),k--;for(;0<A-k;)$=No($),A--;for(;k--;){if(Ne===$||$!==null&&Ne===$.alternate)break t;Ne=No(Ne),$=No($)}Ne=null}else Ne=null;ve!==null&&ip(ee,X,ve,Ne,!1),je!==null&&kt!==null&&ip(ee,kt,je,Ne,!0)}}e:{if(X=T?Eo(T):window,ve=X.nodeName&&X.nodeName.toLowerCase(),ve==="select"||ve==="input"&&X.type==="file")var Ce=_g;else if(Fd(X))if(Bd)Ce=Ig;else{Ce=Cg;var Le=Eg}else(ve=X.nodeName)&&ve.toLowerCase()==="input"&&(X.type==="checkbox"||X.type==="radio")&&(Ce=$g);if(Ce&&(Ce=Ce(t,T))){Dd(ee,Ce,o,J);break e}Le&&Le(t,X,T),t==="focusout"&&(Le=X._wrapperState)&&Le.controlled&&X.type==="number"&&Wt(X,"number",X.value)}switch(Le=T?Eo(T):window,t){case"focusin":(Fd(Le)||Le.contentEditable==="true")&&(jo=Le,ec=T,yi=null);break;case"focusout":yi=ec=jo=null;break;case"mousedown":tc=!0;break;case"contextmenu":case"mouseup":case"dragend":tc=!1,Yd(ee,o,J);break;case"selectionchange":if(Tg)break;case"keydown":case"keyup":Yd(ee,o,J)}var Oe;if(Ql)e:{switch(t){case"compositionstart":var Be="onCompositionStart";break e;case"compositionend":Be="onCompositionEnd";break e;case"compositionupdate":Be="onCompositionUpdate";break e}Be=void 0}else So?Ld(t,o)&&(Be="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(Be="onCompositionStart");Be&&(Pd&&o.locale!=="ko"&&(So||Be!=="onCompositionStart"?Be==="onCompositionEnd"&&So&&(Oe=pi()):(Ir=J,di="value"in Ir?Ir.value:Ir.textContent,So=!0)),Le=va(T,Be),0<Le.length&&(Be=new ir(Be,t,null,o,J),ee.push({event:Be,listeners:Le}),Oe?Be.data=Oe:(Oe=Od(o),Oe!==null&&(Be.data=Oe)))),(Oe=wg?Sg(t,o):jg(t,o))&&(T=va(T,"onBeforeInput"),0<T.length&&(J=new ir("onBeforeInput","beforeinput",null,o,J),ee.push({event:J,listeners:T}),J.data=Oe))}sp(ee,n)})}function wi(t,n,o){return{instance:t,listener:n,currentTarget:o}}function va(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=lt(t,o),u!=null&&a.unshift(wi(t,u,c)),u=lt(t,n),u!=null&&a.push(wi(t,u,c))),t=t.return}return a}function No(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function ip(t,n,o,a,c){for(var u=n._reactName,f=[];o!==null&&o!==a;){var b=o,j=b.alternate,T=b.stateNode;if(j!==null&&j===a)break;b.tag===5&&T!==null&&(b=T,c?(j=lt(o,u),j!=null&&f.unshift(wi(o,j,b))):c||(j=lt(o,u),j!=null&&f.push(wi(o,j,b)))),o=o.return}f.length!==0&&t.push({event:n,listeners:f})}var Lg=/\r\n?/g,Og=/\u0000|\uFFFD/g;function ap(t){return(typeof t=="string"?t:""+t).replace(Lg,`
`).replace(Og,"")}function wa(t,n,o){if(n=ap(n),ap(t)!==n&&o)throw Error(i(425))}function Sa(){}var ac=null,lc=null;function cc(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var uc=typeof setTimeout=="function"?setTimeout:void 0,Fg=typeof clearTimeout=="function"?clearTimeout:void 0,lp=typeof Promise=="function"?Promise:void 0,Dg=typeof queueMicrotask=="function"?queueMicrotask:typeof lp<"u"?function(t){return lp.resolve(null).then(t).catch(Bg)}:uc;function Bg(t){setTimeout(function(){throw t})}function dc(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),Os(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);Os(n)}function ps(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function cp(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var _o=Math.random().toString(36).slice(2),Rr="__reactFiber$"+_o,Si="__reactProps$"+_o,Hr="__reactContainer$"+_o,pc="__reactEvents$"+_o,Hg="__reactListeners$"+_o,Ug="__reactHandles$"+_o;function Vs(t){var n=t[Rr];if(n)return n;for(var o=t.parentNode;o;){if(n=o[Hr]||o[Rr]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=cp(t);t!==null;){if(o=t[Rr])return o;t=cp(t)}return n}t=o,o=t.parentNode}return null}function ji(t){return t=t[Rr]||t[Hr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Eo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function ja(t){return t[Si]||null}var fc=[],Co=-1;function fs(t){return{current:t}}function ht(t){0>Co||(t.current=fc[Co],fc[Co]=null,Co--)}function dt(t,n){Co++,fc[Co]=t.current,t.current=n}var hs={},sn=fs(hs),jn=fs(!1),Gs=hs;function $o(t,n){var o=t.type.contextTypes;if(!o)return hs;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in o)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function kn(t){return t=t.childContextTypes,t!=null}function ka(){ht(jn),ht(sn)}function up(t,n,o){if(sn.current!==hs)throw Error(i(168));dt(sn,n),dt(jn,o)}function dp(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,me(t)||"Unknown",c));return K({},o,a)}function Na(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||hs,Gs=sn.current,dt(sn,t),dt(jn,jn.current),!0}function pp(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=dp(t,n,Gs),a.__reactInternalMemoizedMergedChildContext=t,ht(jn),ht(sn),dt(sn,t)):ht(jn),dt(jn,o)}var Ur=null,_a=!1,hc=!1;function fp(t){Ur===null?Ur=[t]:Ur.push(t)}function Wg(t){_a=!0,fp(t)}function ms(){if(!hc&&Ur!==null){hc=!0;var t=0,n=Ee;try{var o=Ur;for(Ee=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}Ur=null,_a=!1}catch(c){throw Ur!==null&&(Ur=Ur.slice(t+1)),fo(Nr,ms),c}finally{Ee=n,hc=!1}}return null}var Io=[],Ro=0,Ea=null,Ca=0,Kn=[],Yn=0,qs=null,Wr=1,Vr="";function Ks(t,n){Io[Ro++]=Ca,Io[Ro++]=Ea,Ea=t,Ca=n}function hp(t,n,o){Kn[Yn++]=Wr,Kn[Yn++]=Vr,Kn[Yn++]=qs,qs=t;var a=Wr;t=Vr;var c=32-tn(a)-1;a&=~(1<<c),o+=1;var u=32-tn(n)+c;if(30<u){var f=c-c%5;u=(a&(1<<f)-1).toString(32),a>>=f,c-=f,Wr=1<<32-tn(n)+c|o<<c|a,Vr=u+t}else Wr=1<<u|o<<c|a,Vr=t}function mc(t){t.return!==null&&(Ks(t,1),hp(t,1,0))}function gc(t){for(;t===Ea;)Ea=Io[--Ro],Io[Ro]=null,Ca=Io[--Ro],Io[Ro]=null;for(;t===qs;)qs=Kn[--Yn],Kn[Yn]=null,Vr=Kn[--Yn],Kn[Yn]=null,Wr=Kn[--Yn],Kn[Yn]=null}var On=null,Fn=null,gt=!1,lr=null;function mp(t,n){var o=Zn(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function gp(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,On=t,Fn=ps(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,On=t,Fn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=qs!==null?{id:Wr,overflow:Vr}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=Zn(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,On=t,Fn=null,!0):!1;default:return!1}}function xc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function yc(t){if(gt){var n=Fn;if(n){var o=n;if(!gp(t,n)){if(xc(t))throw Error(i(418));n=ps(o.nextSibling);var a=On;n&&gp(t,n)?mp(a,o):(t.flags=t.flags&-4097|2,gt=!1,On=t)}}else{if(xc(t))throw Error(i(418));t.flags=t.flags&-4097|2,gt=!1,On=t}}}function xp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;On=t}function $a(t){if(t!==On)return!1;if(!gt)return xp(t),gt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!cc(t.type,t.memoizedProps)),n&&(n=Fn)){if(xc(t))throw yp(),Error(i(418));for(;n;)mp(t,n),n=ps(n.nextSibling)}if(xp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){Fn=ps(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}Fn=null}}else Fn=On?ps(t.stateNode.nextSibling):null;return!0}function yp(){for(var t=Fn;t;)t=ps(t.nextSibling)}function Ao(){Fn=On=null,gt=!1}function bc(t){lr===null?lr=[t]:lr.push(t)}var Vg=ue.ReactCurrentBatchConfig;function ki(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var b=c.refs;f===null?delete b[u]:b[u]=f},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function Ia(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function bp(t){var n=t._init;return n(t._payload)}function vp(t){function n($,k){if(t){var A=$.deletions;A===null?($.deletions=[k],$.flags|=16):A.push(k)}}function o($,k){if(!t)return null;for(;k!==null;)n($,k),k=k.sibling;return null}function a($,k){for($=new Map;k!==null;)k.key!==null?$.set(k.key,k):$.set(k.index,k),k=k.sibling;return $}function c($,k){return $=js($,k),$.index=0,$.sibling=null,$}function u($,k,A){return $.index=A,t?(A=$.alternate,A!==null?(A=A.index,A<k?($.flags|=2,k):A):($.flags|=2,k)):($.flags|=1048576,k)}function f($){return t&&$.alternate===null&&($.flags|=2),$}function b($,k,A,ae){return k===null||k.tag!==6?(k=uu(A,$.mode,ae),k.return=$,k):(k=c(k,A),k.return=$,k)}function j($,k,A,ae){var Ce=A.type;return Ce===ie?J($,k,A.props.children,ae,A.key):k!==null&&(k.elementType===Ce||typeof Ce=="object"&&Ce!==null&&Ce.$$typeof===Re&&bp(Ce)===k.type)?(ae=c(k,A.props),ae.ref=ki($,k,A),ae.return=$,ae):(ae=el(A.type,A.key,A.props,null,$.mode,ae),ae.ref=ki($,k,A),ae.return=$,ae)}function T($,k,A,ae){return k===null||k.tag!==4||k.stateNode.containerInfo!==A.containerInfo||k.stateNode.implementation!==A.implementation?(k=du(A,$.mode,ae),k.return=$,k):(k=c(k,A.children||[]),k.return=$,k)}function J($,k,A,ae,Ce){return k===null||k.tag!==7?(k=no(A,$.mode,ae,Ce),k.return=$,k):(k=c(k,A),k.return=$,k)}function ee($,k,A){if(typeof k=="string"&&k!==""||typeof k=="number")return k=uu(""+k,$.mode,A),k.return=$,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case q:return A=el(k.type,k.key,k.props,null,$.mode,A),A.ref=ki($,null,k),A.return=$,A;case fe:return k=du(k,$.mode,A),k.return=$,k;case Re:var ae=k._init;return ee($,ae(k._payload),A)}if(Vt(k)||B(k))return k=no(k,$.mode,A,null),k.return=$,k;Ia($,k)}return null}function X($,k,A,ae){var Ce=k!==null?k.key:null;if(typeof A=="string"&&A!==""||typeof A=="number")return Ce!==null?null:b($,k,""+A,ae);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case q:return A.key===Ce?j($,k,A,ae):null;case fe:return A.key===Ce?T($,k,A,ae):null;case Re:return Ce=A._init,X($,k,Ce(A._payload),ae)}if(Vt(A)||B(A))return Ce!==null?null:J($,k,A,ae,null);Ia($,A)}return null}function ve($,k,A,ae,Ce){if(typeof ae=="string"&&ae!==""||typeof ae=="number")return $=$.get(A)||null,b(k,$,""+ae,Ce);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case q:return $=$.get(ae.key===null?A:ae.key)||null,j(k,$,ae,Ce);case fe:return $=$.get(ae.key===null?A:ae.key)||null,T(k,$,ae,Ce);case Re:var Le=ae._init;return ve($,k,A,Le(ae._payload),Ce)}if(Vt(ae)||B(ae))return $=$.get(A)||null,J(k,$,ae,Ce,null);Ia(k,ae)}return null}function je($,k,A,ae){for(var Ce=null,Le=null,Oe=k,Be=k=0,Ht=null;Oe!==null&&Be<A.length;Be++){Oe.index>Be?(Ht=Oe,Oe=null):Ht=Oe.sibling;var rt=X($,Oe,A[Be],ae);if(rt===null){Oe===null&&(Oe=Ht);break}t&&Oe&&rt.alternate===null&&n($,Oe),k=u(rt,k,Be),Le===null?Ce=rt:Le.sibling=rt,Le=rt,Oe=Ht}if(Be===A.length)return o($,Oe),gt&&Ks($,Be),Ce;if(Oe===null){for(;Be<A.length;Be++)Oe=ee($,A[Be],ae),Oe!==null&&(k=u(Oe,k,Be),Le===null?Ce=Oe:Le.sibling=Oe,Le=Oe);return gt&&Ks($,Be),Ce}for(Oe=a($,Oe);Be<A.length;Be++)Ht=ve(Oe,$,Be,A[Be],ae),Ht!==null&&(t&&Ht.alternate!==null&&Oe.delete(Ht.key===null?Be:Ht.key),k=u(Ht,k,Be),Le===null?Ce=Ht:Le.sibling=Ht,Le=Ht);return t&&Oe.forEach(function(ks){return n($,ks)}),gt&&Ks($,Be),Ce}function Ne($,k,A,ae){var Ce=B(A);if(typeof Ce!="function")throw Error(i(150));if(A=Ce.call(A),A==null)throw Error(i(151));for(var Le=Ce=null,Oe=k,Be=k=0,Ht=null,rt=A.next();Oe!==null&&!rt.done;Be++,rt=A.next()){Oe.index>Be?(Ht=Oe,Oe=null):Ht=Oe.sibling;var ks=X($,Oe,rt.value,ae);if(ks===null){Oe===null&&(Oe=Ht);break}t&&Oe&&ks.alternate===null&&n($,Oe),k=u(ks,k,Be),Le===null?Ce=ks:Le.sibling=ks,Le=ks,Oe=Ht}if(rt.done)return o($,Oe),gt&&Ks($,Be),Ce;if(Oe===null){for(;!rt.done;Be++,rt=A.next())rt=ee($,rt.value,ae),rt!==null&&(k=u(rt,k,Be),Le===null?Ce=rt:Le.sibling=rt,Le=rt);return gt&&Ks($,Be),Ce}for(Oe=a($,Oe);!rt.done;Be++,rt=A.next())rt=ve(Oe,$,Be,rt.value,ae),rt!==null&&(t&&rt.alternate!==null&&Oe.delete(rt.key===null?Be:rt.key),k=u(rt,k,Be),Le===null?Ce=rt:Le.sibling=rt,Le=rt);return t&&Oe.forEach(function(kx){return n($,kx)}),gt&&Ks($,Be),Ce}function kt($,k,A,ae){if(typeof A=="object"&&A!==null&&A.type===ie&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case q:e:{for(var Ce=A.key,Le=k;Le!==null;){if(Le.key===Ce){if(Ce=A.type,Ce===ie){if(Le.tag===7){o($,Le.sibling),k=c(Le,A.props.children),k.return=$,$=k;break e}}else if(Le.elementType===Ce||typeof Ce=="object"&&Ce!==null&&Ce.$$typeof===Re&&bp(Ce)===Le.type){o($,Le.sibling),k=c(Le,A.props),k.ref=ki($,Le,A),k.return=$,$=k;break e}o($,Le);break}else n($,Le);Le=Le.sibling}A.type===ie?(k=no(A.props.children,$.mode,ae,A.key),k.return=$,$=k):(ae=el(A.type,A.key,A.props,null,$.mode,ae),ae.ref=ki($,k,A),ae.return=$,$=ae)}return f($);case fe:e:{for(Le=A.key;k!==null;){if(k.key===Le)if(k.tag===4&&k.stateNode.containerInfo===A.containerInfo&&k.stateNode.implementation===A.implementation){o($,k.sibling),k=c(k,A.children||[]),k.return=$,$=k;break e}else{o($,k);break}else n($,k);k=k.sibling}k=du(A,$.mode,ae),k.return=$,$=k}return f($);case Re:return Le=A._init,kt($,k,Le(A._payload),ae)}if(Vt(A))return je($,k,A,ae);if(B(A))return Ne($,k,A,ae);Ia($,A)}return typeof A=="string"&&A!==""||typeof A=="number"?(A=""+A,k!==null&&k.tag===6?(o($,k.sibling),k=c(k,A),k.return=$,$=k):(o($,k),k=uu(A,$.mode,ae),k.return=$,$=k),f($)):o($,k)}return kt}var To=vp(!0),wp=vp(!1),Ra=fs(null),Aa=null,Po=null,vc=null;function wc(){vc=Po=Aa=null}function Sc(t){var n=Ra.current;ht(Ra),t._currentValue=n}function jc(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function Mo(t,n){Aa=t,vc=Po=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(Nn=!0),t.firstContext=null)}function Qn(t){var n=t._currentValue;if(vc!==t)if(t={context:t,memoizedValue:n,next:null},Po===null){if(Aa===null)throw Error(i(308));Po=t,Aa.dependencies={lanes:0,firstContext:t}}else Po=Po.next=t;return n}var Ys=null;function kc(t){Ys===null?Ys=[t]:Ys.push(t)}function Sp(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,kc(n)):(o.next=c.next,c.next=o),n.interleaved=o,Gr(t,a)}function Gr(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var gs=!1;function Nc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function jp(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function qr(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function xs(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(et&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,Gr(t,o)}return c=a.interleaved,c===null?(n.next=n,kc(a)):(n.next=c.next,c.next=n),a.interleaved=n,Gr(t,o)}function Ta(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Te(t,o)}}function kp(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,u=null;if(o=o.firstBaseUpdate,o!==null){do{var f={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};u===null?c=u=f:u=u.next=f,o=o.next}while(o!==null);u===null?c=u=n:u=u.next=n}else c=u=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function Pa(t,n,o,a){var c=t.updateQueue;gs=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var j=b,T=j.next;j.next=null,f===null?u=T:f.next=T,f=j;var J=t.alternate;J!==null&&(J=J.updateQueue,b=J.lastBaseUpdate,b!==f&&(b===null?J.firstBaseUpdate=T:b.next=T,J.lastBaseUpdate=j))}if(u!==null){var ee=c.baseState;f=0,J=T=j=null,b=u;do{var X=b.lane,ve=b.eventTime;if((a&X)===X){J!==null&&(J=J.next={eventTime:ve,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var je=t,Ne=b;switch(X=n,ve=o,Ne.tag){case 1:if(je=Ne.payload,typeof je=="function"){ee=je.call(ve,ee,X);break e}ee=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ne.payload,X=typeof je=="function"?je.call(ve,ee,X):je,X==null)break e;ee=K({},ee,X);break e;case 2:gs=!0}}b.callback!==null&&b.lane!==0&&(t.flags|=64,X=c.effects,X===null?c.effects=[b]:X.push(b))}else ve={eventTime:ve,lane:X,tag:b.tag,payload:b.payload,callback:b.callback,next:null},J===null?(T=J=ve,j=ee):J=J.next=ve,f|=X;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;X=b,b=X.next,X.next=null,c.lastBaseUpdate=X,c.shared.pending=null}}while(!0);if(J===null&&(j=ee),c.baseState=j,c.firstBaseUpdate=T,c.lastBaseUpdate=J,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);Js|=f,t.lanes=f,t.memoizedState=ee}}function Np(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var Ni={},Ar=fs(Ni),_i=fs(Ni),Ei=fs(Ni);function Qs(t){if(t===Ni)throw Error(i(174));return t}function _c(t,n){switch(dt(Ei,n),dt(_i,t),dt(Ar,Ni),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:_t(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=_t(n,t)}ht(Ar),dt(Ar,n)}function zo(){ht(Ar),ht(_i),ht(Ei)}function _p(t){Qs(Ei.current);var n=Qs(Ar.current),o=_t(n,t.type);n!==o&&(dt(_i,t),dt(Ar,o))}function Ec(t){_i.current===t&&(ht(Ar),ht(_i))}var yt=fs(0);function Ma(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Cc=[];function $c(){for(var t=0;t<Cc.length;t++)Cc[t]._workInProgressVersionPrimary=null;Cc.length=0}var za=ue.ReactCurrentDispatcher,Ic=ue.ReactCurrentBatchConfig,Xs=0,bt=null,Mt=null,Dt=null,La=!1,Ci=!1,$i=0,Gg=0;function on(){throw Error(i(321))}function Rc(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!ar(t[o],n[o]))return!1;return!0}function Ac(t,n,o,a,c,u){if(Xs=u,bt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,za.current=t===null||t.memoizedState===null?Qg:Xg,t=o(a,c),Ci){u=0;do{if(Ci=!1,$i=0,25<=u)throw Error(i(301));u+=1,Dt=Mt=null,n.updateQueue=null,za.current=Jg,t=o(a,c)}while(Ci)}if(za.current=Da,n=Mt!==null&&Mt.next!==null,Xs=0,Dt=Mt=bt=null,La=!1,n)throw Error(i(300));return t}function Tc(){var t=$i!==0;return $i=0,t}function Tr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Dt===null?bt.memoizedState=Dt=t:Dt=Dt.next=t,Dt}function Xn(){if(Mt===null){var t=bt.alternate;t=t!==null?t.memoizedState:null}else t=Mt.next;var n=Dt===null?bt.memoizedState:Dt.next;if(n!==null)Dt=n,Mt=t;else{if(t===null)throw Error(i(310));Mt=t,t={memoizedState:Mt.memoizedState,baseState:Mt.baseState,baseQueue:Mt.baseQueue,queue:Mt.queue,next:null},Dt===null?bt.memoizedState=Dt=t:Dt=Dt.next=t}return Dt}function Ii(t,n){return typeof n=="function"?n(t):n}function Pc(t){var n=Xn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=Mt,c=a.baseQueue,u=o.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}a.baseQueue=c=u,o.pending=null}if(c!==null){u=c.next,a=a.baseState;var b=f=null,j=null,T=u;do{var J=T.lane;if((Xs&J)===J)j!==null&&(j=j.next={lane:0,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),a=T.hasEagerState?T.eagerState:t(a,T.action);else{var ee={lane:J,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null};j===null?(b=j=ee,f=a):j=j.next=ee,bt.lanes|=J,Js|=J}T=T.next}while(T!==null&&T!==u);j===null?f=a:j.next=b,ar(a,n.memoizedState)||(Nn=!0),n.memoizedState=a,n.baseState=f,n.baseQueue=j,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do u=c.lane,bt.lanes|=u,Js|=u,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function Mc(t){var n=Xn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,u=n.memoizedState;if(c!==null){o.pending=null;var f=c=c.next;do u=t(u,f.action),f=f.next;while(f!==c);ar(u,n.memoizedState)||(Nn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),o.lastRenderedState=u}return[u,a]}function Ep(){}function Cp(t,n){var o=bt,a=Xn(),c=n(),u=!ar(a.memoizedState,c);if(u&&(a.memoizedState=c,Nn=!0),a=a.queue,zc(Rp.bind(null,o,a,t),[t]),a.getSnapshot!==n||u||Dt!==null&&Dt.memoizedState.tag&1){if(o.flags|=2048,Ri(9,Ip.bind(null,o,a,c,n),void 0,null),Bt===null)throw Error(i(349));(Xs&30)!==0||$p(o,n,c)}return c}function $p(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=bt.updateQueue,n===null?(n={lastEffect:null,stores:null},bt.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function Ip(t,n,o,a){n.value=o,n.getSnapshot=a,Ap(n)&&Tp(t)}function Rp(t,n,o){return o(function(){Ap(n)&&Tp(t)})}function Ap(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!ar(t,o)}catch{return!0}}function Tp(t){var n=Gr(t,1);n!==null&&pr(n,t,1,-1)}function Pp(t){var n=Tr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ii,lastRenderedState:t},n.queue=t,t=t.dispatch=Yg.bind(null,bt,t),[n.memoizedState,t]}function Ri(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=bt.updateQueue,n===null?(n={lastEffect:null,stores:null},bt.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function Mp(){return Xn().memoizedState}function Oa(t,n,o,a){var c=Tr();bt.flags|=t,c.memoizedState=Ri(1|n,o,void 0,a===void 0?null:a)}function Fa(t,n,o,a){var c=Xn();a=a===void 0?null:a;var u=void 0;if(Mt!==null){var f=Mt.memoizedState;if(u=f.destroy,a!==null&&Rc(a,f.deps)){c.memoizedState=Ri(n,o,u,a);return}}bt.flags|=t,c.memoizedState=Ri(1|n,o,u,a)}function zp(t,n){return Oa(8390656,8,t,n)}function zc(t,n){return Fa(2048,8,t,n)}function Lp(t,n){return Fa(4,2,t,n)}function Op(t,n){return Fa(4,4,t,n)}function Fp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Dp(t,n,o){return o=o!=null?o.concat([t]):null,Fa(4,4,Fp.bind(null,n,t),o)}function Lc(){}function Bp(t,n){var o=Xn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&Rc(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function Hp(t,n){var o=Xn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&Rc(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function Up(t,n,o){return(Xs&21)===0?(t.baseState&&(t.baseState=!1,Nn=!0),t.memoizedState=o):(ar(o,n)||(o=sr(),bt.lanes|=o,Js|=o,t.baseState=!0),n)}function qg(t,n){var o=Ee;Ee=o!==0&&4>o?o:4,t(!0);var a=Ic.transition;Ic.transition={};try{t(!1),n()}finally{Ee=o,Ic.transition=a}}function Wp(){return Xn().memoizedState}function Kg(t,n,o){var a=ws(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},Vp(t))Gp(n,o);else if(o=Sp(t,n,o,a),o!==null){var c=gn();pr(o,t,a,c),qp(o,n,a)}}function Yg(t,n,o){var a=ws(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(Vp(t))Gp(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,b=u(f,o);if(c.hasEagerState=!0,c.eagerState=b,ar(b,f)){var j=n.interleaved;j===null?(c.next=c,kc(n)):(c.next=j.next,j.next=c),n.interleaved=c;return}}catch{}finally{}o=Sp(t,n,c,a),o!==null&&(c=gn(),pr(o,t,a,c),qp(o,n,a))}}function Vp(t){var n=t.alternate;return t===bt||n!==null&&n===bt}function Gp(t,n){Ci=La=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function qp(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Te(t,o)}}var Da={readContext:Qn,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},Qg={readContext:Qn,useCallback:function(t,n){return Tr().memoizedState=[t,n===void 0?null:n],t},useContext:Qn,useEffect:zp,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,Oa(4194308,4,Fp.bind(null,n,t),o)},useLayoutEffect:function(t,n){return Oa(4194308,4,t,n)},useInsertionEffect:function(t,n){return Oa(4,2,t,n)},useMemo:function(t,n){var o=Tr();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=Tr();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=Kg.bind(null,bt,t),[a.memoizedState,t]},useRef:function(t){var n=Tr();return t={current:t},n.memoizedState=t},useState:Pp,useDebugValue:Lc,useDeferredValue:function(t){return Tr().memoizedState=t},useTransition:function(){var t=Pp(!1),n=t[0];return t=qg.bind(null,t[1]),Tr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=bt,c=Tr();if(gt){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),Bt===null)throw Error(i(349));(Xs&30)!==0||$p(a,n,o)}c.memoizedState=o;var u={value:o,getSnapshot:n};return c.queue=u,zp(Rp.bind(null,a,u,t),[t]),a.flags|=2048,Ri(9,Ip.bind(null,a,u,o,n),void 0,null),o},useId:function(){var t=Tr(),n=Bt.identifierPrefix;if(gt){var o=Vr,a=Wr;o=(a&~(1<<32-tn(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=$i++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=Gg++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},Xg={readContext:Qn,useCallback:Bp,useContext:Qn,useEffect:zc,useImperativeHandle:Dp,useInsertionEffect:Lp,useLayoutEffect:Op,useMemo:Hp,useReducer:Pc,useRef:Mp,useState:function(){return Pc(Ii)},useDebugValue:Lc,useDeferredValue:function(t){var n=Xn();return Up(n,Mt.memoizedState,t)},useTransition:function(){var t=Pc(Ii)[0],n=Xn().memoizedState;return[t,n]},useMutableSource:Ep,useSyncExternalStore:Cp,useId:Wp,unstable_isNewReconciler:!1},Jg={readContext:Qn,useCallback:Bp,useContext:Qn,useEffect:zc,useImperativeHandle:Dp,useInsertionEffect:Lp,useLayoutEffect:Op,useMemo:Hp,useReducer:Mc,useRef:Mp,useState:function(){return Mc(Ii)},useDebugValue:Lc,useDeferredValue:function(t){var n=Xn();return Mt===null?n.memoizedState=t:Up(n,Mt.memoizedState,t)},useTransition:function(){var t=Mc(Ii)[0],n=Xn().memoizedState;return[t,n]},useMutableSource:Ep,useSyncExternalStore:Cp,useId:Wp,unstable_isNewReconciler:!1};function cr(t,n){if(t&&t.defaultProps){n=K({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function Oc(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:K({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Ba={isMounted:function(t){return(t=t._reactInternals)?Et(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=gn(),c=ws(t),u=qr(a,c);u.payload=n,o!=null&&(u.callback=o),n=xs(t,u,c),n!==null&&(pr(n,t,c,a),Ta(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=gn(),c=ws(t),u=qr(a,c);u.tag=1,u.payload=n,o!=null&&(u.callback=o),n=xs(t,u,c),n!==null&&(pr(n,t,c,a),Ta(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=gn(),a=ws(t),c=qr(o,a);c.tag=2,n!=null&&(c.callback=n),n=xs(t,c,a),n!==null&&(pr(n,t,a,o),Ta(n,t,a))}};function Kp(t,n,o,a,c,u,f){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,f):n.prototype&&n.prototype.isPureReactComponent?!xi(o,a)||!xi(c,u):!0}function Yp(t,n,o){var a=!1,c=hs,u=n.contextType;return typeof u=="object"&&u!==null?u=Qn(u):(c=kn(n)?Gs:sn.current,a=n.contextTypes,u=(a=a!=null)?$o(t,c):hs),n=new n(o,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ba,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function Qp(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&Ba.enqueueReplaceState(n,n.state,null)}function Fc(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},Nc(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Qn(u):(u=kn(n)?Gs:sn.current,c.context=$o(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Oc(t,n,u,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Ba.enqueueReplaceState(c,c.state,null),Pa(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function Lo(t,n){try{var o="",a=n;do o+=le(a),a=a.return;while(a);var c=o}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function Dc(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function Bc(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var Zg=typeof WeakMap=="function"?WeakMap:Map;function Xp(t,n,o){o=qr(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){Ka||(Ka=!0,nu=a),Bc(t,n)},o}function Jp(t,n,o){o=qr(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){Bc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(o.callback=function(){Bc(t,n),typeof a!="function"&&(bs===null?bs=new Set([this]):bs.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),o}function Zp(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new Zg;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=fx.bind(null,t,n,o),n.then(t,t))}function ef(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function tf(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=qr(-1,1),n.tag=2,xs(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var ex=ue.ReactCurrentOwner,Nn=!1;function mn(t,n,o,a){n.child=t===null?wp(n,null,o,a):To(n,t.child,o,a)}function nf(t,n,o,a,c){o=o.render;var u=n.ref;return Mo(n,c),a=Ac(t,n,o,a,u,c),o=Tc(),t!==null&&!Nn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Kr(t,n,c)):(gt&&o&&mc(n),n.flags|=1,mn(t,n,a,c),n.child)}function rf(t,n,o,a,c){if(t===null){var u=o.type;return typeof u=="function"&&!cu(u)&&u.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=u,sf(t,n,u,a,c)):(t=el(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var f=u.memoizedProps;if(o=o.compare,o=o!==null?o:xi,o(f,a)&&t.ref===n.ref)return Kr(t,n,c)}return n.flags|=1,t=js(u,a),t.ref=n.ref,t.return=n,n.child=t}function sf(t,n,o,a,c){if(t!==null){var u=t.memoizedProps;if(xi(u,a)&&t.ref===n.ref)if(Nn=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Nn=!0);else return n.lanes=t.lanes,Kr(t,n,c)}return Hc(t,n,o,a,c)}function of(t,n,o){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},dt(Fo,Dn),Dn|=o;else{if((o&1073741824)===0)return t=u!==null?u.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,dt(Fo,Dn),Dn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:o,dt(Fo,Dn),Dn|=a}else u!==null?(a=u.baseLanes|o,n.memoizedState=null):a=o,dt(Fo,Dn),Dn|=a;return mn(t,n,c,o),n.child}function af(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function Hc(t,n,o,a,c){var u=kn(o)?Gs:sn.current;return u=$o(n,u),Mo(n,c),o=Ac(t,n,o,a,u,c),a=Tc(),t!==null&&!Nn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Kr(t,n,c)):(gt&&a&&mc(n),n.flags|=1,mn(t,n,o,c),n.child)}function lf(t,n,o,a,c){if(kn(o)){var u=!0;Na(n)}else u=!1;if(Mo(n,c),n.stateNode===null)Ua(t,n),Yp(n,o,a),Fc(n,o,a,c),a=!0;else if(t===null){var f=n.stateNode,b=n.memoizedProps;f.props=b;var j=f.context,T=o.contextType;typeof T=="object"&&T!==null?T=Qn(T):(T=kn(o)?Gs:sn.current,T=$o(n,T));var J=o.getDerivedStateFromProps,ee=typeof J=="function"||typeof f.getSnapshotBeforeUpdate=="function";ee||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==a||j!==T)&&Qp(n,f,a,T),gs=!1;var X=n.memoizedState;f.state=X,Pa(n,a,f,c),j=n.memoizedState,b!==a||X!==j||jn.current||gs?(typeof J=="function"&&(Oc(n,o,J,a),j=n.memoizedState),(b=gs||Kp(n,o,b,a,X,j,T))?(ee||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=j),f.props=a,f.state=j,f.context=T,a=b):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{f=n.stateNode,jp(t,n),b=n.memoizedProps,T=n.type===n.elementType?b:cr(n.type,b),f.props=T,ee=n.pendingProps,X=f.context,j=o.contextType,typeof j=="object"&&j!==null?j=Qn(j):(j=kn(o)?Gs:sn.current,j=$o(n,j));var ve=o.getDerivedStateFromProps;(J=typeof ve=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==ee||X!==j)&&Qp(n,f,a,j),gs=!1,X=n.memoizedState,f.state=X,Pa(n,a,f,c);var je=n.memoizedState;b!==ee||X!==je||jn.current||gs?(typeof ve=="function"&&(Oc(n,o,ve,a),je=n.memoizedState),(T=gs||Kp(n,o,T,a,X,je,j)||!1)?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(a,je,j),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(a,je,j)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=je),f.props=a,f.state=je,f.context=j,a=T):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),a=!1)}return Uc(t,n,o,a,u,c)}function Uc(t,n,o,a,c,u){af(t,n);var f=(n.flags&128)!==0;if(!a&&!f)return c&&pp(n,o,!1),Kr(t,n,u);a=n.stateNode,ex.current=n;var b=f&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&f?(n.child=To(n,t.child,null,u),n.child=To(n,null,b,u)):mn(t,n,b,u),n.memoizedState=a.state,c&&pp(n,o,!0),n.child}function cf(t){var n=t.stateNode;n.pendingContext?up(t,n.pendingContext,n.pendingContext!==n.context):n.context&&up(t,n.context,!1),_c(t,n.containerInfo)}function uf(t,n,o,a,c){return Ao(),bc(c),n.flags|=256,mn(t,n,o,a),n.child}var Wc={dehydrated:null,treeContext:null,retryLane:0};function Vc(t){return{baseLanes:t,cachePool:null,transitions:null}}function df(t,n,o){var a=n.pendingProps,c=yt.current,u=!1,f=(n.flags&128)!==0,b;if((b=f)||(b=t!==null&&t.memoizedState===null?!1:(c&2)!==0),b?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),dt(yt,c&1),t===null)return yc(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=a.children,t=a.fallback,u?(a=n.mode,u=n.child,f={mode:"hidden",children:f},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=tl(f,a,0,null),t=no(t,a,o,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=Vc(o),n.memoizedState=Wc,t):Gc(n,f));if(c=t.memoizedState,c!==null&&(b=c.dehydrated,b!==null))return tx(t,n,f,a,b,c,o);if(u){u=a.fallback,f=n.mode,c=t.child,b=c.sibling;var j={mode:"hidden",children:a.children};return(f&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=j,n.deletions=null):(a=js(c,j),a.subtreeFlags=c.subtreeFlags&14680064),b!==null?u=js(b,u):(u=no(u,f,o,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,f=t.child.memoizedState,f=f===null?Vc(o):{baseLanes:f.baseLanes|o,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=t.childLanes&~o,n.memoizedState=Wc,a}return u=t.child,t=u.sibling,a=js(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function Gc(t,n){return n=tl({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function Ha(t,n,o,a){return a!==null&&bc(a),To(n,t.child,null,o),t=Gc(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function tx(t,n,o,a,c,u,f){if(o)return n.flags&256?(n.flags&=-257,a=Dc(Error(i(422))),Ha(t,n,f,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=tl({mode:"visible",children:a.children},c,0,null),u=no(u,c,f,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&To(n,t.child,null,f),n.child.memoizedState=Vc(f),n.memoizedState=Wc,u);if((n.mode&1)===0)return Ha(t,n,f,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var b=a.dgst;return a=b,u=Error(i(419)),a=Dc(u,a,void 0),Ha(t,n,f,a)}if(b=(f&t.childLanes)!==0,Nn||b){if(a=Bt,a!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,Gr(t,c),pr(a,t,c,-1))}return lu(),a=Dc(Error(i(421))),Ha(t,n,f,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=hx.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Fn=ps(c.nextSibling),On=n,gt=!0,lr=null,t!==null&&(Kn[Yn++]=Wr,Kn[Yn++]=Vr,Kn[Yn++]=qs,Wr=t.id,Vr=t.overflow,qs=n),n=Gc(n,a.children),n.flags|=4096,n)}function pf(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),jc(t.return,n,o)}function qc(t,n,o,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=o,u.tailMode=c)}function ff(t,n,o){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(mn(t,n,a.children,o),a=yt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&pf(t,o,n);else if(t.tag===19)pf(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(dt(yt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&Ma(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),qc(n,!1,c,o,u);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Ma(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}qc(n,!0,o,null,u);break;case"together":qc(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Ua(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function Kr(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),Js|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=js(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=js(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function nx(t,n,o){switch(n.tag){case 3:cf(n),Ao();break;case 5:_p(n);break;case 1:kn(n.type)&&Na(n);break;case 4:_c(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;dt(Ra,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(dt(yt,yt.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?df(t,n,o):(dt(yt,yt.current&1),t=Kr(t,n,o),t!==null?t.sibling:null);dt(yt,yt.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return ff(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),dt(yt,yt.current),a)break;return null;case 22:case 23:return n.lanes=0,of(t,n,o)}return Kr(t,n,o)}var hf,Kc,mf,gf;hf=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Kc=function(){},mf=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,Qs(Ar.current);var u=null;switch(o){case"input":c=qe(t,c),a=qe(t,a),u=[];break;case"select":c=K({},c,{value:void 0}),a=K({},a,{value:void 0}),u=[];break;case"textarea":c=Jt(t,c),a=Jt(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=Sa)}fn(o,a);var f;o=null;for(T in c)if(!a.hasOwnProperty(T)&&c.hasOwnProperty(T)&&c[T]!=null)if(T==="style"){var b=c[T];for(f in b)b.hasOwnProperty(f)&&(o||(o={}),o[f]="")}else T!=="dangerouslySetInnerHTML"&&T!=="children"&&T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&T!=="autoFocus"&&(d.hasOwnProperty(T)?u||(u=[]):(u=u||[]).push(T,null));for(T in a){var j=a[T];if(b=c!=null?c[T]:void 0,a.hasOwnProperty(T)&&j!==b&&(j!=null||b!=null))if(T==="style")if(b){for(f in b)!b.hasOwnProperty(f)||j&&j.hasOwnProperty(f)||(o||(o={}),o[f]="");for(f in j)j.hasOwnProperty(f)&&b[f]!==j[f]&&(o||(o={}),o[f]=j[f])}else o||(u||(u=[]),u.push(T,o)),o=j;else T==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,b=b?b.__html:void 0,j!=null&&b!==j&&(u=u||[]).push(T,j)):T==="children"?typeof j!="string"&&typeof j!="number"||(u=u||[]).push(T,""+j):T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&(d.hasOwnProperty(T)?(j!=null&&T==="onScroll"&&ft("scroll",t),u||b===j||(u=[])):(u=u||[]).push(T,j))}o&&(u=u||[]).push("style",o);var T=u;(n.updateQueue=T)&&(n.flags|=4)}},gf=function(t,n,o,a){o!==a&&(n.flags|=4)};function Ai(t,n){if(!gt)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function an(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function rx(t,n,o){var a=n.pendingProps;switch(gc(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(n),null;case 1:return kn(n.type)&&ka(),an(n),null;case 3:return a=n.stateNode,zo(),ht(jn),ht(sn),$c(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&($a(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,lr!==null&&(ou(lr),lr=null))),Kc(t,n),an(n),null;case 5:Ec(n);var c=Qs(Ei.current);if(o=n.type,t!==null&&n.stateNode!=null)mf(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return an(n),null}if(t=Qs(Ar.current),$a(n)){a=n.stateNode,o=n.type;var u=n.memoizedProps;switch(a[Rr]=n,a[Si]=u,t=(n.mode&1)!==0,o){case"dialog":ft("cancel",a),ft("close",a);break;case"iframe":case"object":case"embed":ft("load",a);break;case"video":case"audio":for(c=0;c<bi.length;c++)ft(bi[c],a);break;case"source":ft("error",a);break;case"img":case"image":case"link":ft("error",a),ft("load",a);break;case"details":ft("toggle",a);break;case"input":He(a,u),ft("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},ft("invalid",a);break;case"textarea":at(a,u),ft("invalid",a)}fn(o,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var b=u[f];f==="children"?typeof b=="string"?a.textContent!==b&&(u.suppressHydrationWarning!==!0&&wa(a.textContent,b,t),c=["children",b]):typeof b=="number"&&a.textContent!==""+b&&(u.suppressHydrationWarning!==!0&&wa(a.textContent,b,t),c=["children",""+b]):d.hasOwnProperty(f)&&b!=null&&f==="onScroll"&&ft("scroll",a)}switch(o){case"input":tt(a),cn(a,u,!0);break;case"textarea":tt(a),un(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=Sa)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=dn(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=f.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=f.createElement(o,{is:a.is}):(t=f.createElement(o),o==="select"&&(f=t,a.multiple?f.multiple=!0:a.size&&(f.size=a.size))):t=f.createElementNS(t,o),t[Rr]=n,t[Si]=a,hf(t,n,!1,!1),n.stateNode=t;e:{switch(f=Un(o,a),o){case"dialog":ft("cancel",t),ft("close",t),c=a;break;case"iframe":case"object":case"embed":ft("load",t),c=a;break;case"video":case"audio":for(c=0;c<bi.length;c++)ft(bi[c],t);c=a;break;case"source":ft("error",t),c=a;break;case"img":case"image":case"link":ft("error",t),ft("load",t),c=a;break;case"details":ft("toggle",t),c=a;break;case"input":He(t,a),c=qe(t,a),ft("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=K({},a,{value:void 0}),ft("invalid",t);break;case"textarea":at(t,a),c=Jt(t,a),ft("invalid",t);break;default:c=a}fn(o,c),b=c;for(u in b)if(b.hasOwnProperty(u)){var j=b[u];u==="style"?bn(t,j):u==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&qt(t,j)):u==="children"?typeof j=="string"?(o!=="textarea"||j!=="")&&Ot(t,j):typeof j=="number"&&Ot(t,""+j):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?j!=null&&u==="onScroll"&&ft("scroll",t):j!=null&&I(t,u,j,f))}switch(o){case"input":tt(t),cn(t,a,!1);break;case"textarea":tt(t),un(t);break;case"option":a.value!=null&&t.setAttribute("value",""+ye(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?Je(t,!!a.multiple,u,!1):a.defaultValue!=null&&Je(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=Sa)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return an(n),null;case 6:if(t&&n.stateNode!=null)gf(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=Qs(Ei.current),Qs(Ar.current),$a(n)){if(a=n.stateNode,o=n.memoizedProps,a[Rr]=n,(u=a.nodeValue!==o)&&(t=On,t!==null))switch(t.tag){case 3:wa(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&wa(a.nodeValue,o,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[Rr]=n,n.stateNode=a}return an(n),null;case 13:if(ht(yt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(gt&&Fn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)yp(),Ao(),n.flags|=98560,u=!1;else if(u=$a(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[Rr]=n}else Ao(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;an(n),u=!1}else lr!==null&&(ou(lr),lr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(yt.current&1)!==0?zt===0&&(zt=3):lu())),n.updateQueue!==null&&(n.flags|=4),an(n),null);case 4:return zo(),Kc(t,n),t===null&&vi(n.stateNode.containerInfo),an(n),null;case 10:return Sc(n.type._context),an(n),null;case 17:return kn(n.type)&&ka(),an(n),null;case 19:if(ht(yt),u=n.memoizedState,u===null)return an(n),null;if(a=(n.flags&128)!==0,f=u.rendering,f===null)if(a)Ai(u,!1);else{if(zt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Ma(t),f!==null){for(n.flags|=128,Ai(u,!1),a=f.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)u=o,t=a,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,t=f.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return dt(yt,yt.current&1|2),n.child}t=t.sibling}u.tail!==null&&it()>Do&&(n.flags|=128,a=!0,Ai(u,!1),n.lanes=4194304)}else{if(!a)if(t=Ma(f),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),Ai(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!gt)return an(n),null}else 2*it()-u.renderingStartTime>Do&&o!==1073741824&&(n.flags|=128,a=!0,Ai(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(o=u.last,o!==null?o.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=it(),n.sibling=null,o=yt.current,dt(yt,a?o&1|2:o&1),n):(an(n),null);case 22:case 23:return au(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Dn&1073741824)!==0&&(an(n),n.subtreeFlags&6&&(n.flags|=8192)):an(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function sx(t,n){switch(gc(n),n.tag){case 1:return kn(n.type)&&ka(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return zo(),ht(jn),ht(sn),$c(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return Ec(n),null;case 13:if(ht(yt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));Ao()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ht(yt),null;case 4:return zo(),null;case 10:return Sc(n.type._context),null;case 22:case 23:return au(),null;case 24:return null;default:return null}}var Wa=!1,ln=!1,ox=typeof WeakSet=="function"?WeakSet:Set,Se=null;function Oo(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){St(t,n,a)}else o.current=null}function Yc(t,n,o){try{o()}catch(a){St(t,n,a)}}var xf=!1;function ix(t,n){if(ac=Fs,t=Kd(),Zl(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{o.nodeType,u.nodeType}catch{o=null;break e}var f=0,b=-1,j=-1,T=0,J=0,ee=t,X=null;t:for(;;){for(var ve;ee!==o||c!==0&&ee.nodeType!==3||(b=f+c),ee!==u||a!==0&&ee.nodeType!==3||(j=f+a),ee.nodeType===3&&(f+=ee.nodeValue.length),(ve=ee.firstChild)!==null;)X=ee,ee=ve;for(;;){if(ee===t)break t;if(X===o&&++T===c&&(b=f),X===u&&++J===a&&(j=f),(ve=ee.nextSibling)!==null)break;ee=X,X=ee.parentNode}ee=ve}o=b===-1||j===-1?null:{start:b,end:j}}else o=null}o=o||{start:0,end:0}}else o=null;for(lc={focusedElem:t,selectionRange:o},Fs=!1,Se=n;Se!==null;)if(n=Se,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Se=t;else for(;Se!==null;){n=Se;try{var je=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var Ne=je.memoizedProps,kt=je.memoizedState,$=n.stateNode,k=$.getSnapshotBeforeUpdate(n.elementType===n.type?Ne:cr(n.type,Ne),kt);$.__reactInternalSnapshotBeforeUpdate=k}break;case 3:var A=n.stateNode.containerInfo;A.nodeType===1?A.textContent="":A.nodeType===9&&A.documentElement&&A.removeChild(A.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(ae){St(n,n.return,ae)}if(t=n.sibling,t!==null){t.return=n.return,Se=t;break}Se=n.return}return je=xf,xf=!1,je}function Ti(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&Yc(n,o,u)}c=c.next}while(c!==a)}}function Va(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function Qc(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function yf(t){var n=t.alternate;n!==null&&(t.alternate=null,yf(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Rr],delete n[Si],delete n[pc],delete n[Hg],delete n[Ug])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function bf(t){return t.tag===5||t.tag===3||t.tag===4}function vf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||bf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Xc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=Sa));else if(a!==4&&(t=t.child,t!==null))for(Xc(t,n,o),t=t.sibling;t!==null;)Xc(t,n,o),t=t.sibling}function Jc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Jc(t,n,o),t=t.sibling;t!==null;)Jc(t,n,o),t=t.sibling}var Qt=null,ur=!1;function ys(t,n,o){for(o=o.child;o!==null;)wf(t,n,o),o=o.sibling}function wf(t,n,o){if(Ke&&typeof Ke.onCommitFiberUnmount=="function")try{Ke.onCommitFiberUnmount(Fr,o)}catch{}switch(o.tag){case 5:ln||Oo(o,n);case 6:var a=Qt,c=ur;Qt=null,ys(t,n,o),Qt=a,ur=c,Qt!==null&&(ur?(t=Qt,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Qt.removeChild(o.stateNode));break;case 18:Qt!==null&&(ur?(t=Qt,o=o.stateNode,t.nodeType===8?dc(t.parentNode,o):t.nodeType===1&&dc(t,o),Os(t)):dc(Qt,o.stateNode));break;case 4:a=Qt,c=ur,Qt=o.stateNode.containerInfo,ur=!0,ys(t,n,o),Qt=a,ur=c;break;case 0:case 11:case 14:case 15:if(!ln&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&Yc(o,n,f),c=c.next}while(c!==a)}ys(t,n,o);break;case 1:if(!ln&&(Oo(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(b){St(o,n,b)}ys(t,n,o);break;case 21:ys(t,n,o);break;case 22:o.mode&1?(ln=(a=ln)||o.memoizedState!==null,ys(t,n,o),ln=a):ys(t,n,o);break;default:ys(t,n,o)}}function Sf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new ox),n.forEach(function(a){var c=mx.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function dr(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var u=t,f=n,b=f;e:for(;b!==null;){switch(b.tag){case 5:Qt=b.stateNode,ur=!1;break e;case 3:Qt=b.stateNode.containerInfo,ur=!0;break e;case 4:Qt=b.stateNode.containerInfo,ur=!0;break e}b=b.return}if(Qt===null)throw Error(i(160));wf(u,f,c),Qt=null,ur=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(T){St(c,n,T)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)jf(n,t),n=n.sibling}function jf(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(dr(n,t),Pr(t),a&4){try{Ti(3,t,t.return),Va(3,t)}catch(Ne){St(t,t.return,Ne)}try{Ti(5,t,t.return)}catch(Ne){St(t,t.return,Ne)}}break;case 1:dr(n,t),Pr(t),a&512&&o!==null&&Oo(o,o.return);break;case 5:if(dr(n,t),Pr(t),a&512&&o!==null&&Oo(o,o.return),t.flags&32){var c=t.stateNode;try{Ot(c,"")}catch(Ne){St(t,t.return,Ne)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,f=o!==null?o.memoizedProps:u,b=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{b==="input"&&u.type==="radio"&&u.name!=null&&Nt(c,u),Un(b,f);var T=Un(b,u);for(f=0;f<j.length;f+=2){var J=j[f],ee=j[f+1];J==="style"?bn(c,ee):J==="dangerouslySetInnerHTML"?qt(c,ee):J==="children"?Ot(c,ee):I(c,J,ee,T)}switch(b){case"input":yr(c,u);break;case"textarea":Gt(c,u);break;case"select":var X=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var ve=u.value;ve!=null?Je(c,!!u.multiple,ve,!1):X!==!!u.multiple&&(u.defaultValue!=null?Je(c,!!u.multiple,u.defaultValue,!0):Je(c,!!u.multiple,u.multiple?[]:"",!1))}c[Si]=u}catch(Ne){St(t,t.return,Ne)}}break;case 6:if(dr(n,t),Pr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(Ne){St(t,t.return,Ne)}}break;case 3:if(dr(n,t),Pr(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{Os(n.containerInfo)}catch(Ne){St(t,t.return,Ne)}break;case 4:dr(n,t),Pr(t);break;case 13:dr(n,t),Pr(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(tu=it())),a&4&&Sf(t);break;case 22:if(J=o!==null&&o.memoizedState!==null,t.mode&1?(ln=(T=ln)||J,dr(n,t),ln=T):dr(n,t),Pr(t),a&8192){if(T=t.memoizedState!==null,(t.stateNode.isHidden=T)&&!J&&(t.mode&1)!==0)for(Se=t,J=t.child;J!==null;){for(ee=Se=J;Se!==null;){switch(X=Se,ve=X.child,X.tag){case 0:case 11:case 14:case 15:Ti(4,X,X.return);break;case 1:Oo(X,X.return);var je=X.stateNode;if(typeof je.componentWillUnmount=="function"){a=X,o=X.return;try{n=a,je.props=n.memoizedProps,je.state=n.memoizedState,je.componentWillUnmount()}catch(Ne){St(a,o,Ne)}}break;case 5:Oo(X,X.return);break;case 22:if(X.memoizedState!==null){_f(ee);continue}}ve!==null?(ve.return=X,Se=ve):_f(ee)}J=J.sibling}e:for(J=null,ee=t;;){if(ee.tag===5){if(J===null){J=ee;try{c=ee.stateNode,T?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(b=ee.stateNode,j=ee.memoizedProps.style,f=j!=null&&j.hasOwnProperty("display")?j.display:null,b.style.display=Hn("display",f))}catch(Ne){St(t,t.return,Ne)}}}else if(ee.tag===6){if(J===null)try{ee.stateNode.nodeValue=T?"":ee.memoizedProps}catch(Ne){St(t,t.return,Ne)}}else if((ee.tag!==22&&ee.tag!==23||ee.memoizedState===null||ee===t)&&ee.child!==null){ee.child.return=ee,ee=ee.child;continue}if(ee===t)break e;for(;ee.sibling===null;){if(ee.return===null||ee.return===t)break e;J===ee&&(J=null),ee=ee.return}J===ee&&(J=null),ee.sibling.return=ee.return,ee=ee.sibling}}break;case 19:dr(n,t),Pr(t),a&4&&Sf(t);break;case 21:break;default:dr(n,t),Pr(t)}}function Pr(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(bf(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(Ot(c,""),a.flags&=-33);var u=vf(t);Jc(t,u,c);break;case 3:case 4:var f=a.stateNode.containerInfo,b=vf(t);Xc(t,b,f);break;default:throw Error(i(161))}}catch(j){St(t,t.return,j)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function ax(t,n,o){Se=t,kf(t)}function kf(t,n,o){for(var a=(t.mode&1)!==0;Se!==null;){var c=Se,u=c.child;if(c.tag===22&&a){var f=c.memoizedState!==null||Wa;if(!f){var b=c.alternate,j=b!==null&&b.memoizedState!==null||ln;b=Wa;var T=ln;if(Wa=f,(ln=j)&&!T)for(Se=c;Se!==null;)f=Se,j=f.child,f.tag===22&&f.memoizedState!==null?Ef(c):j!==null?(j.return=f,Se=j):Ef(c);for(;u!==null;)Se=u,kf(u),u=u.sibling;Se=c,Wa=b,ln=T}Nf(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,Se=u):Nf(t)}}function Nf(t){for(;Se!==null;){var n=Se;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:ln||Va(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!ln)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:cr(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&Np(n,u,a);break;case 3:var f=n.updateQueue;if(f!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}Np(n,f,o)}break;case 5:var b=n.stateNode;if(o===null&&n.flags&4){o=b;var j=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&o.focus();break;case"img":j.src&&(o.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var T=n.alternate;if(T!==null){var J=T.memoizedState;if(J!==null){var ee=J.dehydrated;ee!==null&&Os(ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}ln||n.flags&512&&Qc(n)}catch(X){St(n,n.return,X)}}if(n===t){Se=null;break}if(o=n.sibling,o!==null){o.return=n.return,Se=o;break}Se=n.return}}function _f(t){for(;Se!==null;){var n=Se;if(n===t){Se=null;break}var o=n.sibling;if(o!==null){o.return=n.return,Se=o;break}Se=n.return}}function Ef(t){for(;Se!==null;){var n=Se;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{Va(4,n)}catch(j){St(n,o,j)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(j){St(n,c,j)}}var u=n.return;try{Qc(n)}catch(j){St(n,u,j)}break;case 5:var f=n.return;try{Qc(n)}catch(j){St(n,f,j)}}}catch(j){St(n,n.return,j)}if(n===t){Se=null;break}var b=n.sibling;if(b!==null){b.return=n.return,Se=b;break}Se=n.return}}var lx=Math.ceil,Ga=ue.ReactCurrentDispatcher,Zc=ue.ReactCurrentOwner,Jn=ue.ReactCurrentBatchConfig,et=0,Bt=null,Ct=null,Xt=0,Dn=0,Fo=fs(0),zt=0,Pi=null,Js=0,qa=0,eu=0,Mi=null,_n=null,tu=0,Do=1/0,Yr=null,Ka=!1,nu=null,bs=null,Ya=!1,vs=null,Qa=0,zi=0,ru=null,Xa=-1,Ja=0;function gn(){return(et&6)!==0?it():Xa!==-1?Xa:Xa=it()}function ws(t){return(t.mode&1)===0?1:(et&2)!==0&&Xt!==0?Xt&-Xt:Vg.transition!==null?(Ja===0&&(Ja=sr()),Ja):(t=Ee,t!==0||(t=window.event,t=t===void 0?16:ha(t.type)),t)}function pr(t,n,o,a){if(50<zi)throw zi=0,ru=null,Error(i(185));W(t,o,a),((et&2)===0||t!==Bt)&&(t===Bt&&((et&2)===0&&(qa|=o),zt===4&&Ss(t,Xt)),En(t,a),o===1&&et===0&&(n.mode&1)===0&&(Do=it()+500,_a&&ms()))}function En(t,n){var o=t.callbackNode;Ts(t,n);var a=_r(t,t===Bt?Xt:0);if(a===0)o!==null&&rr(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&rr(o),n===1)t.tag===0?Wg($f.bind(null,t)):fp($f.bind(null,t)),Dg(function(){(et&6)===0&&ms()}),o=null;else{switch(Me(a)){case 1:o=Nr;break;case 4:o=ho;break;case 16:o=Vn;break;case 536870912:o=mo;break;default:o=Vn}o=Lf(o,Cf.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function Cf(t,n){if(Xa=-1,Ja=0,(et&6)!==0)throw Error(i(327));var o=t.callbackNode;if(Bo()&&t.callbackNode!==o)return null;var a=_r(t,t===Bt?Xt:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=Za(t,a);else{n=a;var c=et;et|=2;var u=Rf();(Bt!==t||Xt!==n)&&(Yr=null,Do=it()+500,eo(t,n));do try{dx();break}catch(b){If(t,b)}while(!0);wc(),Ga.current=u,et=c,Ct!==null?n=0:(Bt=null,Xt=0,n=zt)}if(n!==0){if(n===2&&(c=Er(t),c!==0&&(a=c,n=su(t,c))),n===1)throw o=Pi,eo(t,0),Ss(t,a),En(t,it()),o;if(n===6)Ss(t,a);else{if(c=t.current.alternate,(a&30)===0&&!cx(c)&&(n=Za(t,a),n===2&&(u=Er(t),u!==0&&(a=u,n=su(t,u))),n===1))throw o=Pi,eo(t,0),Ss(t,a),En(t,it()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:to(t,_n,Yr);break;case 3:if(Ss(t,a),(a&130023424)===a&&(n=tu+500-it(),10<n)){if(_r(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){gn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=uc(to.bind(null,t,_n,Yr),n);break}to(t,_n,Yr);break;case 4:if(Ss(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var f=31-tn(a);u=1<<f,f=n[f],f>c&&(c=f),a&=~u}if(a=c,a=it()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*lx(a/1960))-a,10<a){t.timeoutHandle=uc(to.bind(null,t,_n,Yr),a);break}to(t,_n,Yr);break;case 5:to(t,_n,Yr);break;default:throw Error(i(329))}}}return En(t,it()),t.callbackNode===o?Cf.bind(null,t):null}function su(t,n){var o=Mi;return t.current.memoizedState.isDehydrated&&(eo(t,n).flags|=256),t=Za(t,n),t!==2&&(n=_n,_n=o,n!==null&&ou(n)),t}function ou(t){_n===null?_n=t:_n.push.apply(_n,t)}function cx(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],u=c.getSnapshot;c=c.value;try{if(!ar(u(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ss(t,n){for(n&=~eu,n&=~qa,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-tn(n),a=1<<o;t[o]=-1,n&=~a}}function $f(t){if((et&6)!==0)throw Error(i(327));Bo();var n=_r(t,0);if((n&1)===0)return En(t,it()),null;var o=Za(t,n);if(t.tag!==0&&o===2){var a=Er(t);a!==0&&(n=a,o=su(t,a))}if(o===1)throw o=Pi,eo(t,0),Ss(t,n),En(t,it()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,to(t,_n,Yr),En(t,it()),null}function iu(t,n){var o=et;et|=1;try{return t(n)}finally{et=o,et===0&&(Do=it()+500,_a&&ms())}}function Zs(t){vs!==null&&vs.tag===0&&(et&6)===0&&Bo();var n=et;et|=1;var o=Jn.transition,a=Ee;try{if(Jn.transition=null,Ee=1,t)return t()}finally{Ee=a,Jn.transition=o,et=n,(et&6)===0&&ms()}}function au(){Dn=Fo.current,ht(Fo)}function eo(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Fg(o)),Ct!==null)for(o=Ct.return;o!==null;){var a=o;switch(gc(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&ka();break;case 3:zo(),ht(jn),ht(sn),$c();break;case 5:Ec(a);break;case 4:zo();break;case 13:ht(yt);break;case 19:ht(yt);break;case 10:Sc(a.type._context);break;case 22:case 23:au()}o=o.return}if(Bt=t,Ct=t=js(t.current,null),Xt=Dn=n,zt=0,Pi=null,eu=qa=Js=0,_n=Mi=null,Ys!==null){for(n=0;n<Ys.length;n++)if(o=Ys[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,u=o.pending;if(u!==null){var f=u.next;u.next=c,a.next=f}o.pending=a}Ys=null}return t}function If(t,n){do{var o=Ct;try{if(wc(),za.current=Da,La){for(var a=bt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}La=!1}if(Xs=0,Dt=Mt=bt=null,Ci=!1,$i=0,Zc.current=null,o===null||o.return===null){zt=1,Pi=n,Ct=null;break}e:{var u=t,f=o.return,b=o,j=n;if(n=Xt,b.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var T=j,J=b,ee=J.tag;if((J.mode&1)===0&&(ee===0||ee===11||ee===15)){var X=J.alternate;X?(J.updateQueue=X.updateQueue,J.memoizedState=X.memoizedState,J.lanes=X.lanes):(J.updateQueue=null,J.memoizedState=null)}var ve=ef(f);if(ve!==null){ve.flags&=-257,tf(ve,f,b,u,n),ve.mode&1&&Zp(u,T,n),n=ve,j=T;var je=n.updateQueue;if(je===null){var Ne=new Set;Ne.add(j),n.updateQueue=Ne}else je.add(j);break e}else{if((n&1)===0){Zp(u,T,n),lu();break e}j=Error(i(426))}}else if(gt&&b.mode&1){var kt=ef(f);if(kt!==null){(kt.flags&65536)===0&&(kt.flags|=256),tf(kt,f,b,u,n),bc(Lo(j,b));break e}}u=j=Lo(j,b),zt!==4&&(zt=2),Mi===null?Mi=[u]:Mi.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var $=Xp(u,j,n);kp(u,$);break e;case 1:b=j;var k=u.type,A=u.stateNode;if((u.flags&128)===0&&(typeof k.getDerivedStateFromError=="function"||A!==null&&typeof A.componentDidCatch=="function"&&(bs===null||!bs.has(A)))){u.flags|=65536,n&=-n,u.lanes|=n;var ae=Jp(u,b,n);kp(u,ae);break e}}u=u.return}while(u!==null)}Tf(o)}catch(Ce){n=Ce,Ct===o&&o!==null&&(Ct=o=o.return);continue}break}while(!0)}function Rf(){var t=Ga.current;return Ga.current=Da,t===null?Da:t}function lu(){(zt===0||zt===3||zt===2)&&(zt=4),Bt===null||(Js&268435455)===0&&(qa&268435455)===0||Ss(Bt,Xt)}function Za(t,n){var o=et;et|=2;var a=Rf();(Bt!==t||Xt!==n)&&(Yr=null,eo(t,n));do try{ux();break}catch(c){If(t,c)}while(!0);if(wc(),et=o,Ga.current=a,Ct!==null)throw Error(i(261));return Bt=null,Xt=0,zt}function ux(){for(;Ct!==null;)Af(Ct)}function dx(){for(;Ct!==null&&!li();)Af(Ct)}function Af(t){var n=zf(t.alternate,t,Dn);t.memoizedProps=t.pendingProps,n===null?Tf(t):Ct=n,Zc.current=null}function Tf(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=rx(o,n,Dn),o!==null){Ct=o;return}}else{if(o=sx(o,n),o!==null){o.flags&=32767,Ct=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{zt=6,Ct=null;return}}if(n=n.sibling,n!==null){Ct=n;return}Ct=n=t}while(n!==null);zt===0&&(zt=5)}function to(t,n,o){var a=Ee,c=Jn.transition;try{Jn.transition=null,Ee=1,px(t,n,o,a)}finally{Jn.transition=c,Ee=a}return null}function px(t,n,o,a){do Bo();while(vs!==null);if((et&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=o.lanes|o.childLanes;if(be(t,u),t===Bt&&(Ct=Bt=null,Xt=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Ya||(Ya=!0,Lf(Vn,function(){return Bo(),null})),u=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||u){u=Jn.transition,Jn.transition=null;var f=Ee;Ee=1;var b=et;et|=4,Zc.current=null,ix(t,o),jf(o,t),Ag(lc),Fs=!!ac,lc=ac=null,t.current=o,ax(o),jr(),et=b,Ee=f,Jn.transition=u}else t.current=o;if(Ya&&(Ya=!1,vs=t,Qa=c),u=t.pendingLanes,u===0&&(bs=null),Rt(o.stateNode),En(t,it()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(Ka)throw Ka=!1,t=nu,nu=null,t;return(Qa&1)!==0&&t.tag!==0&&Bo(),u=t.pendingLanes,(u&1)!==0?t===ru?zi++:(zi=0,ru=t):zi=0,ms(),null}function Bo(){if(vs!==null){var t=Me(Qa),n=Jn.transition,o=Ee;try{if(Jn.transition=null,Ee=16>t?16:t,vs===null)var a=!1;else{if(t=vs,vs=null,Qa=0,(et&6)!==0)throw Error(i(331));var c=et;for(et|=4,Se=t.current;Se!==null;){var u=Se,f=u.child;if((Se.flags&16)!==0){var b=u.deletions;if(b!==null){for(var j=0;j<b.length;j++){var T=b[j];for(Se=T;Se!==null;){var J=Se;switch(J.tag){case 0:case 11:case 15:Ti(8,J,u)}var ee=J.child;if(ee!==null)ee.return=J,Se=ee;else for(;Se!==null;){J=Se;var X=J.sibling,ve=J.return;if(yf(J),J===T){Se=null;break}if(X!==null){X.return=ve,Se=X;break}Se=ve}}}var je=u.alternate;if(je!==null){var Ne=je.child;if(Ne!==null){je.child=null;do{var kt=Ne.sibling;Ne.sibling=null,Ne=kt}while(Ne!==null)}}Se=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,Se=f;else e:for(;Se!==null;){if(u=Se,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Ti(9,u,u.return)}var $=u.sibling;if($!==null){$.return=u.return,Se=$;break e}Se=u.return}}var k=t.current;for(Se=k;Se!==null;){f=Se;var A=f.child;if((f.subtreeFlags&2064)!==0&&A!==null)A.return=f,Se=A;else e:for(f=k;Se!==null;){if(b=Se,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:Va(9,b)}}catch(Ce){St(b,b.return,Ce)}if(b===f){Se=null;break e}var ae=b.sibling;if(ae!==null){ae.return=b.return,Se=ae;break e}Se=b.return}}if(et=c,ms(),Ke&&typeof Ke.onPostCommitFiberRoot=="function")try{Ke.onPostCommitFiberRoot(Fr,t)}catch{}a=!0}return a}finally{Ee=o,Jn.transition=n}}return!1}function Pf(t,n,o){n=Lo(o,n),n=Xp(t,n,1),t=xs(t,n,1),n=gn(),t!==null&&(W(t,1,n),En(t,n))}function St(t,n,o){if(t.tag===3)Pf(t,t,o);else for(;n!==null;){if(n.tag===3){Pf(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(bs===null||!bs.has(a))){t=Lo(o,t),t=Jp(n,t,1),n=xs(n,t,1),t=gn(),n!==null&&(W(n,1,t),En(n,t));break}}n=n.return}}function fx(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=gn(),t.pingedLanes|=t.suspendedLanes&o,Bt===t&&(Xt&o)===o&&(zt===4||zt===3&&(Xt&130023424)===Xt&&500>it()-tu?eo(t,0):eu|=o),En(t,n)}function Mf(t,n){n===0&&((t.mode&1)===0?n=1:(n=Pn,Pn<<=1,(Pn&130023424)===0&&(Pn=4194304)));var o=gn();t=Gr(t,n),t!==null&&(W(t,n,o),En(t,o))}function hx(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),Mf(t,o)}function mx(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),Mf(t,o)}var zf;zf=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||jn.current)Nn=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return Nn=!1,nx(t,n,o);Nn=(t.flags&131072)!==0}else Nn=!1,gt&&(n.flags&1048576)!==0&&hp(n,Ca,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Ua(t,n),t=n.pendingProps;var c=$o(n,sn.current);Mo(n,o),c=Ac(null,n,a,t,c,o);var u=Tc();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,kn(a)?(u=!0,Na(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Nc(n),c.updater=Ba,n.stateNode=c,c._reactInternals=n,Fc(n,a,t,o),n=Uc(null,n,a,!0,u,o)):(n.tag=0,gt&&u&&mc(n),mn(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(Ua(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=xx(a),t=cr(a,t),c){case 0:n=Hc(null,n,a,t,o);break e;case 1:n=lf(null,n,a,t,o);break e;case 11:n=nf(null,n,a,t,o);break e;case 14:n=rf(null,n,a,cr(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:cr(a,c),Hc(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:cr(a,c),lf(t,n,a,c,o);case 3:e:{if(cf(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,jp(t,n),Pa(n,a,null,o);var f=n.memoizedState;if(a=f.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Lo(Error(i(423)),n),n=uf(t,n,a,o,c);break e}else if(a!==c){c=Lo(Error(i(424)),n),n=uf(t,n,a,o,c);break e}else for(Fn=ps(n.stateNode.containerInfo.firstChild),On=n,gt=!0,lr=null,o=wp(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ao(),a===c){n=Kr(t,n,o);break e}mn(t,n,a,o)}n=n.child}return n;case 5:return _p(n),t===null&&yc(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,f=c.children,cc(a,c)?f=null:u!==null&&cc(a,u)&&(n.flags|=32),af(t,n),mn(t,n,f,o),n.child;case 6:return t===null&&yc(n),null;case 13:return df(t,n,o);case 4:return _c(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=To(n,null,a,o):mn(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:cr(a,c),nf(t,n,a,c,o);case 7:return mn(t,n,n.pendingProps,o),n.child;case 8:return mn(t,n,n.pendingProps.children,o),n.child;case 12:return mn(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,dt(Ra,a._currentValue),a._currentValue=f,u!==null)if(ar(u.value,f)){if(u.children===c.children&&!jn.current){n=Kr(t,n,o);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var b=u.dependencies;if(b!==null){f=u.child;for(var j=b.firstContext;j!==null;){if(j.context===a){if(u.tag===1){j=qr(-1,o&-o),j.tag=2;var T=u.updateQueue;if(T!==null){T=T.shared;var J=T.pending;J===null?j.next=j:(j.next=J.next,J.next=j),T.pending=j}}u.lanes|=o,j=u.alternate,j!==null&&(j.lanes|=o),jc(u.return,o,n),b.lanes|=o;break}j=j.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(i(341));f.lanes|=o,b=f.alternate,b!==null&&(b.lanes|=o),jc(f,o,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}mn(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,Mo(n,o),c=Qn(c),a=a(c),n.flags|=1,mn(t,n,a,o),n.child;case 14:return a=n.type,c=cr(a,n.pendingProps),c=cr(a.type,c),rf(t,n,a,c,o);case 15:return sf(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:cr(a,c),Ua(t,n),n.tag=1,kn(a)?(t=!0,Na(n)):t=!1,Mo(n,o),Yp(n,a,c),Fc(n,a,c,o),Uc(null,n,a,!0,t,o);case 19:return ff(t,n,o);case 22:return of(t,n,o)}throw Error(i(156,n.tag))};function Lf(t,n){return fo(t,n)}function gx(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,o,a){return new gx(t,n,o,a)}function cu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function xx(t){if(typeof t=="function")return cu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===xe)return 11;if(t===Ie)return 14}return 2}function js(t,n){var o=t.alternate;return o===null?(o=Zn(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function el(t,n,o,a,c,u){var f=2;if(a=t,typeof t=="function")cu(t)&&(f=1);else if(typeof t=="string")f=5;else e:switch(t){case ie:return no(o.children,c,u,n);case we:f=8,c|=8;break;case g:return t=Zn(12,o,n,c|2),t.elementType=g,t.lanes=u,t;case G:return t=Zn(13,o,n,c),t.elementType=G,t.lanes=u,t;case se:return t=Zn(19,o,n,c),t.elementType=se,t.lanes=u,t;case _e:return tl(o,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case De:f=10;break e;case Z:f=9;break e;case xe:f=11;break e;case Ie:f=14;break e;case Re:f=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=Zn(f,o,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function no(t,n,o,a){return t=Zn(7,t,a,n),t.lanes=o,t}function tl(t,n,o,a){return t=Zn(22,t,a,n),t.elementType=_e,t.lanes=o,t.stateNode={isHidden:!1},t}function uu(t,n,o){return t=Zn(6,t,null,n),t.lanes=o,t}function du(t,n,o){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function yx(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=E(0),this.expirationTimes=E(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=E(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function pu(t,n,o,a,c,u,f,b,j){return t=new yx(t,n,o,b,j),n===1?(n=1,u===!0&&(n|=8)):n=0,u=Zn(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Nc(u),t}function bx(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:fe,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function Of(t){if(!t)return hs;t=t._reactInternals;e:{if(Et(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(kn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(kn(o))return dp(t,o,n)}return n}function Ff(t,n,o,a,c,u,f,b,j){return t=pu(o,a,!0,t,c,u,f,b,j),t.context=Of(null),o=t.current,a=gn(),c=ws(o),u=qr(a,c),u.callback=n??null,xs(o,u,c),t.current.lanes=c,W(t,c,a),En(t,a),t}function nl(t,n,o,a){var c=n.current,u=gn(),f=ws(c);return o=Of(o),n.context===null?n.context=o:n.pendingContext=o,n=qr(u,f),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=xs(c,n,f),t!==null&&(pr(t,c,f,u),Ta(t,c,f)),f}function rl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Df(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function fu(t,n){Df(t,n),(t=t.alternate)&&Df(t,n)}function vx(){return null}var Bf=typeof reportError=="function"?reportError:function(t){console.error(t)};function hu(t){this._internalRoot=t}sl.prototype.render=hu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));nl(t,n,null,null)},sl.prototype.unmount=hu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Zs(function(){nl(null,t,null,null)}),n[Hr]=null}};function sl(t){this._internalRoot=t}sl.prototype.unstable_scheduleHydration=function(t){if(t){var n=Xe();t={blockedOn:null,target:t,priority:n};for(var o=0;o<nt.length&&n!==0&&n<nt[o].priority;o++);nt.splice(o,0,t),o===0&&go(t)}};function mu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ol(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Hf(){}function wx(t,n,o,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var T=rl(f);u.call(T)}}var f=Ff(n,a,t,0,null,!1,!1,"",Hf);return t._reactRootContainer=f,t[Hr]=f.current,vi(t.nodeType===8?t.parentNode:t),Zs(),f}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var b=a;a=function(){var T=rl(j);b.call(T)}}var j=pu(t,0,!1,null,null,!1,!1,"",Hf);return t._reactRootContainer=j,t[Hr]=j.current,vi(t.nodeType===8?t.parentNode:t),Zs(function(){nl(n,j,o,a)}),j}function il(t,n,o,a,c){var u=o._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var b=c;c=function(){var j=rl(f);b.call(j)}}nl(n,f,t,c)}else f=wx(o,n,t,c,a);return rl(f)}ct=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=nn(n.pendingLanes);o!==0&&(Te(n,o|1),En(n,it()),(et&6)===0&&(Do=it()+500,ms()))}break;case 13:Zs(function(){var a=Gr(t,1);if(a!==null){var c=gn();pr(a,t,1,c)}}),fu(t,1)}},At=function(t){if(t.tag===13){var n=Gr(t,134217728);if(n!==null){var o=gn();pr(n,t,134217728,o)}fu(t,134217728)}},pt=function(t){if(t.tag===13){var n=ws(t),o=Gr(t,n);if(o!==null){var a=gn();pr(o,t,n,a)}fu(t,n)}},Xe=function(){return Ee},Kt=function(t,n){var o=Ee;try{return Ee=t,n()}finally{Ee=o}},V=function(t,n,o){switch(n){case"input":if(yr(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=ja(a);if(!c)throw Error(i(90));Qe(a),yr(a,c)}}}break;case"textarea":Gt(t,o);break;case"select":n=o.value,n!=null&&Je(t,!!o.multiple,n,!1)}},ss=iu,vn=Zs;var Sx={usingClientEntryPoint:!1,Events:[ji,Eo,ja,Rs,As,iu]},Li={findFiberByHostInstance:Vs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},jx={bundleType:Li.bundleType,version:Li.version,rendererPackageName:Li.rendererPackageName,rendererConfig:Li.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ue.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=is(t),t===null?null:t.stateNode},findFiberByHostInstance:Li.findFiberByHostInstance||vx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!al.isDisabled&&al.supportsFiber)try{Fr=al.inject(jx),Ke=al}catch{}}return Cn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Sx,Cn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!mu(n))throw Error(i(200));return bx(t,n,null,o)},Cn.createRoot=function(t,n){if(!mu(t))throw Error(i(299));var o=!1,a="",c=Bf;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=pu(t,1,!1,null,null,o,!1,a,c),t[Hr]=n.current,vi(t.nodeType===8?t.parentNode:t),new hu(n)},Cn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=is(n),t=t===null?null:t.stateNode,t},Cn.flushSync=function(t){return Zs(t)},Cn.hydrate=function(t,n,o){if(!ol(n))throw Error(i(200));return il(null,t,n,!0,o)},Cn.hydrateRoot=function(t,n,o){if(!mu(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,u="",f=Bf;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(u=o.identifierPrefix),o.onRecoverableError!==void 0&&(f=o.onRecoverableError)),n=Ff(n,null,t,1,o??null,c,!1,u,f),t[Hr]=n.current,vi(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new sl(n)},Cn.render=function(t,n,o){if(!ol(n))throw Error(i(200));return il(null,t,n,!1,o)},Cn.unmountComponentAtNode=function(t){if(!ol(t))throw Error(i(40));return t._reactRootContainer?(Zs(function(){il(null,null,t,!1,function(){t._reactRootContainer=null,t[Hr]=null})}),!0):!1},Cn.unstable_batchedUpdates=iu,Cn.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!ol(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return il(t,n,o,!1,a)},Cn.version="18.3.1-next-f1338f8080-20240426",Cn}var Qf;function Ax(){if(Qf)return yu.exports;Qf=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(s){console.error(s)}}return e(),yu.exports=Rx(),yu.exports}var Xf;function Tx(){if(Xf)return ll;Xf=1;var e=Ax();return ll.createRoot=e.createRoot,ll.hydrateRoot=e.hydrateRoot,ll}var Px=Tx();const Mx="modulepreload",zx=function(e){return"/"+e},Jf={},po=function(s,i,l){let d=Promise.resolve();if(i&&i.length>0){let h=function(F){return Promise.all(F.map(C=>Promise.resolve(C).then(D=>({status:"fulfilled",value:D}),D=>({status:"rejected",reason:D}))))};document.getElementsByTagName("link");const x=document.querySelector("meta[property=csp-nonce]"),y=(x==null?void 0:x.nonce)||(x==null?void 0:x.getAttribute("nonce"));d=h(i.map(F=>{if(F=zx(F),F in Jf)return;Jf[F]=!0;const C=F.endsWith(".css"),D=C?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${F}"]${D}`))return;const M=document.createElement("link");if(M.rel=C?"stylesheet":Mx,C||(M.as="script"),M.crossOrigin="",M.href=F,y&&M.setAttribute("nonce",y),document.head.appendChild(M),C)return new Promise((Q,re)=>{M.addEventListener("load",Q),M.addEventListener("error",()=>re(new Error(`Unable to preload CSS for ${F}`)))})}))}function p(h){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=h,window.dispatchEvent(x),!x.defaultPrevented)throw h}return d.then(h=>{for(const x of h||[])x.status==="rejected"&&p(x.reason);return s().catch(p)})};var mt="-ms-",sa="-moz-",ot="-webkit-",lm="comm",Bl="rule",md="decl",Lx="@import",Ox="@namespace",cm="@keyframes",Fx="@layer",um=Math.abs,gd=String.fromCharCode,Qu=Object.assign;function Dx(e,s){return Lt(e,0)^45?(((s<<2^Lt(e,0))<<2^Lt(e,1))<<2^Lt(e,2))<<2^Lt(e,3):0}function dm(e){return e.trim()}function es(e,s){return(e=s.exec(e))?e[0]:e}function Ue(e,s,i){return e.replace(s,i)}function bl(e,s,i){return e.indexOf(s,i)}function Lt(e,s){return e.charCodeAt(s)|0}function co(e,s,i){return e.slice(s,i)}function hr(e){return e.length}function pm(e){return e.length}function Ji(e,s){return s.push(e),e}function Bx(e,s){return e.map(s).join("")}function Zf(e,s){return e.filter(function(i){return!es(i,s)})}var Hl=1,ni=1,fm=0,nr=0,$t=0,oi="";function Ul(e,s,i,l,d,p,h,x){return{value:e,root:s,parent:i,type:l,props:d,children:p,line:Hl,column:ni,length:h,return:"",siblings:x}}function Ns(e,s){return Qu(Ul("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},s)}function Ho(e){for(;e.root;)e=Ns(e.root,{children:[e]});Ji(e,e.siblings)}function Hx(){return $t}function Ux(){return $t=nr>0?Lt(oi,--nr):0,ni--,$t===10&&(ni=1,Hl--),$t}function xr(){return $t=nr<fm?Lt(oi,nr++):0,ni++,$t===10&&(ni=1,Hl++),$t}function Es(){return Lt(oi,nr)}function vl(){return nr}function Wl(e,s){return co(oi,e,s)}function aa(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Wx(e){return Hl=ni=1,fm=hr(oi=e),nr=0,[]}function Vx(e){return oi="",e}function wu(e){return dm(Wl(nr-1,Xu(e===91?e+2:e===40?e+1:e)))}function Gx(e){for(;($t=Es())&&$t<33;)xr();return aa(e)>2||aa($t)>3?"":" "}function qx(e,s){for(;--s&&xr()&&!($t<48||$t>102||$t>57&&$t<65||$t>70&&$t<97););return Wl(e,vl()+(s<6&&Es()==32&&xr()==32))}function Xu(e){for(;xr();)switch($t){case e:return nr;case 34:case 39:e!==34&&e!==39&&Xu($t);break;case 40:e===41&&Xu(e);break;case 92:xr();break}return nr}function Kx(e,s){for(;xr()&&e+$t!==57;)if(e+$t===84&&Es()===47)break;return"/*"+Wl(s,nr-1)+"*"+gd(e===47?e:xr())}function Yx(e){for(;!aa(Es());)xr();return Wl(e,nr)}function Qx(e){return Vx(wl("",null,null,null,[""],e=Wx(e),0,[0],e))}function wl(e,s,i,l,d,p,h,x,y){for(var F=0,C=0,D=h,M=0,Q=0,re=0,ne=1,H=1,U=1,_=0,I="",ue=d,q=p,fe=l,ie=I;H;)switch(re=_,_=xr()){case 40:if(re!=108&&Lt(ie,D-1)==58){bl(ie+=Ue(wu(_),"&","&\f"),"&\f",um(F?x[F-1]:0))!=-1&&(U=-1);break}case 34:case 39:case 91:ie+=wu(_);break;case 9:case 10:case 13:case 32:ie+=Gx(re);break;case 92:ie+=qx(vl()-1,7);continue;case 47:switch(Es()){case 42:case 47:Ji(Xx(Kx(xr(),vl()),s,i,y),y),(aa(re||1)==5||aa(Es()||1)==5)&&hr(ie)&&co(ie,-1,void 0)!==" "&&(ie+=" ");break;default:ie+="/"}break;case 123*ne:x[F++]=hr(ie)*U;case 125*ne:case 59:case 0:switch(_){case 0:case 125:H=0;case 59+C:U==-1&&(ie=Ue(ie,/\f/g,"")),Q>0&&(hr(ie)-D||ne===0&&re===47)&&Ji(Q>32?th(ie+";",l,i,D-1,y):th(Ue(ie," ","")+";",l,i,D-2,y),y);break;case 59:ie+=";";default:if(Ji(fe=eh(ie,s,i,F,C,d,x,I,ue=[],q=[],D,p),p),_===123)if(C===0)wl(ie,s,fe,fe,ue,p,D,x,q);else{switch(M){case 99:if(Lt(ie,3)===110)break;case 108:if(Lt(ie,2)===97)break;default:C=0;case 100:case 109:case 115:}C?wl(e,fe,fe,l&&Ji(eh(e,fe,fe,0,0,d,x,I,d,ue=[],D,q),q),d,q,D,x,l?ue:q):wl(ie,fe,fe,fe,[""],q,0,x,q)}}F=C=Q=0,ne=U=1,I=ie="",D=h;break;case 58:D=1+hr(ie),Q=re;default:if(ne<1){if(_==123)--ne;else if(_==125&&ne++==0&&Ux()==125)continue}switch(ie+=gd(_),_*ne){case 38:U=C>0?1:(ie+="\f",-1);break;case 44:x[F++]=(hr(ie)-1)*U,U=1;break;case 64:Es()===45&&(ie+=wu(xr())),M=Es(),C=D=hr(I=ie+=Yx(vl())),_++;break;case 45:re===45&&hr(ie)==2&&(ne=0)}}return p}function eh(e,s,i,l,d,p,h,x,y,F,C,D){for(var M=d-1,Q=d===0?p:[""],re=pm(Q),ne=0,H=0,U=0;ne<l;++ne)for(var _=0,I=co(e,M+1,M=um(H=h[ne])),ue=e;_<re;++_)(ue=dm(H>0?Q[_]+" "+I:Ue(I,/&\f/g,Q[_])))&&(y[U++]=ue);return Ul(e,s,i,d===0?Bl:x,y,F,C,D)}function Xx(e,s,i,l){return Ul(e,s,i,lm,gd(Hx()),co(e,2,-2),0,l)}function th(e,s,i,l,d){return Ul(e,s,i,md,co(e,0,l),co(e,l+1,-1),l,d)}function hm(e,s,i){switch(Dx(e,s)){case 5103:return ot+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return ot+e+e;case 4855:return ot+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return sa+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return ot+e+sa+e+mt+e+e;case 5936:switch(Lt(e,s+11)){case 114:return ot+e+mt+Ue(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return ot+e+mt+Ue(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return ot+e+mt+Ue(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return ot+e+mt+e+e;case 6165:return ot+e+mt+"flex-"+e+e;case 5187:return ot+e+Ue(e,/(\w+).+(:[^]+)/,ot+"box-$1$2"+mt+"flex-$1$2")+e;case 5443:return ot+e+mt+"flex-item-"+Ue(e,/flex-|-self/g,"")+(es(e,/flex-|baseline/)?"":mt+"grid-row-"+Ue(e,/flex-|-self/g,""))+e;case 4675:return ot+e+mt+"flex-line-pack"+Ue(e,/align-content|flex-|-self/g,"")+e;case 5548:return ot+e+mt+Ue(e,"shrink","negative")+e;case 5292:return ot+e+mt+Ue(e,"basis","preferred-size")+e;case 6060:return ot+"box-"+Ue(e,"-grow","")+ot+e+mt+Ue(e,"grow","positive")+e;case 4554:return ot+Ue(e,/([^-])(transform)/g,"$1"+ot+"$2")+e;case 6187:return Ue(Ue(Ue(e,/(zoom-|grab)/,ot+"$1"),/(image-set)/,ot+"$1"),e,"")+e;case 5495:case 3959:return Ue(e,/(image-set\([^]*)/,ot+"$1$`$1");case 4968:return Ue(Ue(e,/(.+:)(flex-)?(.*)/,ot+"box-pack:$3"+mt+"flex-pack:$3"),/space-between/,"justify")+ot+e+e;case 4200:if(!es(e,/flex-|baseline/))return mt+"grid-column-align"+co(e,s)+e;break;case 2592:case 3360:return mt+Ue(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return s=d,es(l.props,/grid-\w+-end/)})?~bl(e+(i=i[s].value),"span",0)?e:mt+Ue(e,"-start","")+e+mt+"grid-row-span:"+(~bl(i,"span",0)?es(i,/\d+/):+es(i,/\d+/)-+es(e,/\d+/))+";":mt+Ue(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return es(l.props,/grid-\w+-start/)})?e:mt+Ue(Ue(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Ue(e,/(.+)-inline(.+)/,ot+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(hr(e)-1-s>6)switch(Lt(e,s+1)){case 109:if(Lt(e,s+4)!==45)break;case 102:return Ue(e,/(.+:)(.+)-([^]+)/,"$1"+ot+"$2-$3$1"+sa+(Lt(e,s+3)==108?"$3":"$2-$3"))+e;case 115:return~bl(e,"stretch",0)?hm(Ue(e,"stretch","fill-available"),s,i)+e:e}break;case 5152:case 5920:return Ue(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,p,h,x,y,F){return mt+d+":"+p+F+(h?mt+d+"-span:"+(x?y:+y-+p)+F:"")+e});case 4949:if(Lt(e,s+6)===121)return Ue(e,":",":"+ot)+e;break;case 6444:switch(Lt(e,Lt(e,14)===45?18:11)){case 120:return Ue(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+ot+(Lt(e,14)===45?"inline-":"")+"box$3$1"+ot+"$2$3$1"+mt+"$2box$3")+e;case 100:return Ue(e,":",":"+mt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ue(e,"scroll-","scroll-snap-")+e}return e}function Tl(e,s){for(var i="",l=0;l<e.length;l++)i+=s(e[l],l,e,s)||"";return i}function Jx(e,s,i,l){switch(e.type){case Fx:if(e.children.length)break;case Lx:case Ox:case md:return e.return=e.return||e.value;case lm:return"";case cm:return e.return=e.value+"{"+Tl(e.children,l)+"}";case Bl:if(!hr(e.value=e.props.join(",")))return""}return hr(i=Tl(e.children,l))?e.return=e.value+"{"+i+"}":""}function Zx(e){var s=pm(e);return function(i,l,d,p){for(var h="",x=0;x<s;x++)h+=e[x](i,l,d,p)||"";return h}}function e0(e){return function(s){s.root||(s=s.return)&&e(s)}}function t0(e,s,i,l){if(e.length>-1&&!e.return)switch(e.type){case md:e.return=hm(e.value,e.length,i);return;case cm:return Tl([Ns(e,{value:Ue(e.value,"@","@"+ot)})],l);case Bl:if(e.length)return Bx(i=e.props,function(d){switch(es(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Ho(Ns(e,{props:[Ue(d,/:(read-\w+)/,":"+sa+"$1")]})),Ho(Ns(e,{props:[d]})),Qu(e,{props:Zf(i,l)});break;case"::placeholder":Ho(Ns(e,{props:[Ue(d,/:(plac\w+)/,":"+ot+"input-$1")]})),Ho(Ns(e,{props:[Ue(d,/:(plac\w+)/,":"+sa+"$1")]})),Ho(Ns(e,{props:[Ue(d,/:(plac\w+)/,mt+"input-$1")]})),Ho(Ns(e,{props:[d]})),Qu(e,{props:Zf(i,l)});break}return""})}}var Zo={};function ns(e,...s){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${s.length>0?` Args: ${s.join(", ")}`:""}`)}var Su,ju;const ri=typeof process<"u"&&Zo!==void 0&&(Zo.REACT_APP_SC_ATTR||Zo.SC_ATTR)||"data-styled",mm="active",gm="data-styled-version",Vl="6.6.0",xd=`/*!sc*/
`,oa=typeof window<"u"&&typeof document<"u";if(!Ut.createContext)throw ns(19);function nh(e){if(typeof process<"u"&&Zo!==void 0){const s=Zo[e];if(s!==void 0&&s!=="")return s!=="false"}}const n0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(ju=(Su=nh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Su!==void 0?Su:nh("SC_DISABLE_SPEEDY"))!==null&&ju!==void 0?ju:typeof process<"u"&&Zo!==void 0&&!1),xm="sc-keyframes-",r0={};let Sl=new Map,Pl=new Map,jl=1;const Zi=e=>{if(Sl.has(e))return Sl.get(e);for(;Pl.has(jl);)jl++;const s=jl++;return Sl.set(e,s),Pl.set(s,e),s},s0=e=>Pl.get(e),o0=(e,s)=>{jl=s+1,Sl.set(e,s),Pl.set(s,e)},yd=Object.freeze([]),si=Object.freeze({});function ym(e,s,i=si){return e.theme!==i.theme&&e.theme||s||i.theme}const i0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,a0=/(^-|-$)/g;function bm(e){return e.replace(i0,"-").replace(a0,"")}const l0=/(a)(d)/gi,rh=e=>String.fromCharCode(e+(e>25?39:97));function bd(e){let s,i="";for(s=Math.abs(e);s>52;s=s/52|0)i=rh(s%52)+i;return(rh(s%52)+i).replace(l0,"$1-$2")}const Ju=5381,ao=(e,s)=>{let i=s.length;for(;i;)e=33*e^s.charCodeAt(--i);return e},vm=e=>ao(Ju,e);function vd(e){return bd(vm(e)>>>0)}function c0(e){return e.displayName||e.name||"Component"}function Zu(e){return typeof e=="string"&&!0}function u0(e){return Zu(e)?`styled.${e}`:`Styled(${c0(e)})`}const wm=Symbol.for("react.memo"),d0=Symbol.for("react.forward_ref"),p0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},f0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Sm={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},h0={[d0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[wm]:Sm};function sh(e){return("type"in(s=e)&&s.type.$$typeof)===wm?Sm:"$$typeof"in e?h0[e.$$typeof]:p0;var s}const m0=Object.defineProperty,g0=Object.getOwnPropertyNames,x0=Object.getOwnPropertySymbols,y0=Object.getOwnPropertyDescriptor,b0=Object.getPrototypeOf,v0=Object.prototype;function jm(e,s,i){if(typeof s!="string"){const l=b0(s);l&&l!==v0&&jm(e,l,i);const d=g0(s).concat(x0(s)),p=sh(e),h=sh(s);for(let x=0;x<d.length;++x){const y=d[x];if(!(y in f0||i&&i[y]||h&&y in h||p&&y in p)){const F=y0(s,y);try{m0(e,y,F)}catch{}}}}return e}function ii(e){return typeof e=="function"}const w0=Symbol.for("react.forward_ref");function wd(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===w0&&"styledComponentId"in e}function ea(e,s){return e&&s?e+" "+s:e||s||""}function Ml(e,s){return e.join("")}function la(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function ed(e,s,i=!1){if(!i&&!la(e)&&!Array.isArray(e))return s;if(Array.isArray(s))for(let l=0;l<s.length;l++)e[l]=ed(e[l],s[l]);else if(la(s))for(const l in s)e[l]=ed(e[l],s[l]);return e}function Sd(e,s){Object.defineProperty(e,"toString",{value:s})}const S0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let s=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)s+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)s-=this.groupSizes[i];return this._cGroup=e,this._cIndex=s,s}insertRules(e,s){if(e>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let h=p;for(;e>=h;)if(h<<=1,h<0)throw ns(16,`${e}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let x=p;x<h;x++)this.groupSizes[x]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,p=s.length;d<p;d++)this.tag.insertRule(i,s[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const s=this.groupSizes[e],i=this.indexOfGroup(e),l=i+s;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);s>0&&this._cGroup>e&&(this._cIndex-=s)}}getGroup(e){let s="";if(e>=this.length||this.groupSizes[e]===0)return s;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let p=l;p<d;p++)s+=this.tag.getRule(p)+xd;return s}},j0=`style[${ri}][${gm}="${Vl}"]`,k0=new RegExp(`^${ri}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),oh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,td=e=>{if(!e)return document;if(oh(e))return e;if("getRootNode"in e){const s=e.getRootNode();if(oh(s))return s}return document},N0=(e,s,i)=>{const l=i.split(",");let d;for(let p=0,h=l.length;p<h;p++)(d=l[p])&&e.registerName(s,d)},_0=(e,s)=>{var i;const l=((i=s.textContent)!==null&&i!==void 0?i:"").split(xd),d=[];for(let p=0,h=l.length;p<h;p++){const x=l[p].trim();if(!x)continue;const y=x.match(k0);if(y){const F=0|parseInt(y[1],10),C=y[2];F!==0&&(o0(C,F),N0(e,C,y[3]),e.getTag().insertRules(F,d)),d.length=0}else d.push(x)}},ku=e=>{const i=td(e.options.target).querySelectorAll(j0);for(let l=0,d=i.length;l<d;l++){const p=i[l];p&&p.getAttribute(ri)!==mm&&(_0(e,p),p.parentNode&&p.parentNode.removeChild(p))}};let Fi=!1;function E0(){if(Fi!==!1)return Fi;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Fi=e.nonce||e.getAttribute("content")||void 0;const s=document.head.querySelector('meta[name="sc-nonce"]');if(s)return Fi=s.getAttribute("content")||void 0}return Fi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const km=(e,s)=>{if(typeof document>"u")throw ns(20);const i=document.head,l=e||i,d=document.createElement("style"),p=(y=>{const F=Array.from(y.querySelectorAll(`style[${ri}]`));return F[F.length-1]})(l),h=p!==void 0?p.nextSibling:null;d.setAttribute(ri,mm),d.setAttribute(gm,Vl);const x=s||E0();return x&&d.setAttribute("nonce",x),l.insertBefore(d,h),d},C0=class{constructor(e,s){this.element=km(e,s),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,h=d.length;p<h;p++){const x=d[p];if(x.ownerNode===i)return x}throw ns(17)})(this.element),this.length=0}insertRule(e,s){try{return this.sheet.insertRule(s,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const s=this.sheet.cssRules[e];return s&&s.cssText?s.cssText:""}},$0=class{constructor(e,s){this.element=km(e,s),this.nodes=this.element.childNodes,this.length=0}insertRule(e,s){if(e<=this.length&&e>=0){const i=document.createTextNode(s);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let ih=oa;const I0={isServer:!oa,useCSSOMInjection:!n0};class ua{static registerId(s){return Zi(s)}constructor(s=si,i={},l){this.options=Object.assign(Object.assign({},I0),s),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!s.isServer,!this.server&&oa&&ih&&(ih=!1,ku(this)),Sd(this,()=>(d=>{const p=d.getTag(),{length:h}=p;let x="";for(let y=0;y<h;y++){const F=s0(y);if(F===void 0)continue;const C=d.names.get(F);if(C===void 0||!C.size)continue;const D=p.getGroup(y);if(D.length===0)continue;const M=ri+".g"+y+'[id="'+F+'"]';let Q="";for(const re of C)re.length>0&&(Q+=re+",");x+=D+M+'{content:"'+Q+'"}'+xd}return x})(this))}rehydrate(){!this.server&&oa&&ku(this)}reconstructWithOptions(s,i=!0){const l=new ua(Object.assign(Object.assign({},this.options),s),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&oa&&s.target!==this.options.target&&td(this.options.target)!==td(s.target)&&ku(l),l}allocateGSInstance(s){return this.gs[s]=(this.gs[s]||0)+1}getTag(){return this.tag||(this.tag=(s=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new C0(l,d):new $0(l,d))(this.options),new S0(s)));var s}hasNameForId(s,i){var l,d;return(d=(l=this.names.get(s))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(s,i){Zi(s),s.startsWith(xm)&&this.keyframeIds.add(s);const l=this.names.get(s);l?l.add(i):this.names.set(s,new Set([i]))}insertRules(s,i,l){this.registerName(s,i),this.getTag().insertRules(Zi(s),l)}clearNames(s){this.names.has(s)&&this.names.get(s).clear()}clearRules(s){this.getTag().clearGroup(Zi(s)),this.clearNames(s)}clearTag(){this.tag=void 0}}const Nm=new WeakSet,R0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function A0(e,s){return s==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||e in R0||e.startsWith("--")?String(s).trim():s+"px"}const io=47;function ah(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let s="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);s+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return s.startsWith("ms-")?"-"+s:s}const _m=Symbol.for("sc-keyframes");function T0(e){return typeof e=="object"&&e!==null&&_m in e}function Em(e){return ii(e)&&!(e.prototype&&e.prototype.isReactComponent)}const Cm=e=>e==null||e===!1||e==="",P0=Symbol.for("react.client.reference");function lh(e){return e.$$typeof===P0}function $m(e,s){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!Cm(l)&&(Array.isArray(l)&&Nm.has(l)||ii(l)?s.push(ah(i)+":",l,";"):la(l)?(s.push(i+" {"),$m(l,s),s.push("}")):s.push(ah(i)+": "+A0(i,l)+";"))}}function Cs(e,s,i,l,d=[]){if(Cm(e))return d;const p=typeof e;if(p==="string")return d.push(e),d;if(p==="function"){if(lh(e))return d;if(Em(e)&&s){const h=e(s);return Cs(h,s,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let h=0;h<e.length;h++)Cs(e[h],s,i,l,d);return d}return wd(e)?(d.push(`.${e.styledComponentId}`),d):T0(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):lh(e)?d:la(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):($m(e,d),d):(d.push(e.toString()),d)}const M0=vm(Vl);class z0{constructor(s,i,l){this.rules=s,this.componentId=i,this.baseHash=ao(M0,i),this.baseStyle=l,ua.registerId(i)}generateAndInjectStyles(s,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(s,i,l):"";{let p="";for(let h=0;h<this.rules.length;h++){const x=this.rules[h];if(typeof x=="string")p+=x;else if(x)if(Em(x)){const y=x(s);typeof y=="string"?p+=y:y!=null&&y!==!1&&(p+=Ml(Cs(y,s,i,l)))}else p+=Ml(Cs(x,s,i,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+p:p;let x=this.dynamicNameCache.get(h);if(!x){if(x=bd(ao(ao(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const y=this.dynamicNameCache.keys().next().value;y!==void 0&&this.dynamicNameCache.delete(y)}this.dynamicNameCache.set(h,x)}if(!i.hasNameForId(this.componentId,x)){const y=l(p,"."+x,void 0,this.componentId);i.insertRules(this.componentId,x,y)}d=ea(d,x)}}return d}}const L0=/&/g;function Im(e,s){let i=0;for(;--s>=0&&e.charCodeAt(s)===92;)i++;return!(1&~i)}function Nu(e){const s=e.length;let i="",l=0,d=0,p=0,h=!1,x=!1;for(let y=0;y<s;y++){const F=e.charCodeAt(y);if(p!==0||h||F!==io||e.charCodeAt(y+1)!==42)if(h)F===42&&e.charCodeAt(y+1)===io&&(h=!1,y++);else if(F!==34&&F!==39||Im(e,y)){if(p===0)if(F===123)d++;else if(F===125){if(d--,d<0){x=!0;let C=y+1;for(;C<s;){const D=e.charCodeAt(C);if(D===59||D===10)break;C++}C<s&&e.charCodeAt(C)===59&&C++,d=0,y=C-1,l=C;continue}d===0&&(i+=e.substring(l,y+1),l=y+1)}else F===59&&d===0&&(i+=e.substring(l,y+1),l=y+1)}else p===0?p=F:p===F&&(p=0);else h=!0,y++}return x||d!==0||p!==0?(l<s&&d===0&&p===0&&(i+=e.substring(l)),i):e}function Rm(e,s){const i=s+" ",l=","+i;for(let d=0;d<e.length;d++){const p=e[d];if(p.type==="rule"){p.value=(i+p.value).replaceAll(",",l);const h=p.props,x=[];for(let y=0;y<h.length;y++)x[y]=i+h[y];p.props=x}Array.isArray(p.children)&&p.type!=="@keyframes"&&Rm(p.children,s)}return e}function O0({options:e=si,plugins:s=yd}=si){let i,l,d;const p=(M,Q,re)=>re.startsWith(l)&&re.endsWith(l)&&re.replaceAll(l,"").length>0?`.${i}`:M,h=s.slice();h.push(M=>{M.type===Bl&&M.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),M.props[0]=M.props[0].replace(L0,l).replace(d,p))}),e.prefix&&h.push(t0),h.push(Jx);let x=[];const y=Zx(h.concat(e0(M=>x.push(M)))),F=(M,Q="",re="",ne="&")=>{i=ne,l=Q,d=void 0;const H=(function(_){const I=_.indexOf("//")!==-1,ue=_.indexOf("}")!==-1;if(!I&&!ue)return _;if(!I)return Nu(_);const q=_.length;let fe="",ie=0,we=0,g=0,De=0,Z=0,xe=!1;for(;we<q;){const G=_.charCodeAt(we);if(G!==34&&G!==39||Im(_,we))if(g===0)if(G===io&&we+1<q&&_.charCodeAt(we+1)===42){for(we+=2;we+1<q&&(_.charCodeAt(we)!==42||_.charCodeAt(we+1)!==io);)we++;we+=2}else if(G!==40)if(G!==41)if(De>0)we++;else if(G===42&&we+1<q&&_.charCodeAt(we+1)===io)fe+=_.substring(ie,we),we+=2,ie=we,xe=!0;else if(G===io&&we+1<q&&_.charCodeAt(we+1)===io){for(fe+=_.substring(ie,we);we<q&&_.charCodeAt(we)!==10;)we++;ie=we,xe=!0}else G===123?Z++:G===125&&Z--,we++;else De>0&&De--,we++;else De++,we++;else we++;else g===0?g=G:g===G&&(g=0),we++}return xe?(ie<q&&(fe+=_.substring(ie)),Z===0?fe:Nu(fe)):Z===0?_:Nu(_)})(M);let U=Qx(re||Q?re+" "+Q+" { "+H+" }":H);return e.namespace&&(U=Rm(U,e.namespace)),x=[],Tl(U,y),x},C=e;let D=Ju;for(let M=0;M<s.length;M++)s[M].name||ns(15),D=ao(D,s[M].name);return C!=null&&C.namespace&&(D=ao(D,C.namespace)),C!=null&&C.prefix&&(D=ao(D,"p")),F.hash=D!==Ju?D.toString():"",F}const F0=new ua,nd=O0(),Am=Ut.createContext({shouldForwardProp:void 0,styleSheet:F0,stylis:nd,stylisPlugins:void 0});Am.Consumer;function Tm(){return Ut.useContext(Am)}const ca=Ut.createContext(void 0);ca.Consumer;function kl(e){const s=Ut.useContext(ca),i=Ut.useMemo(()=>(function(l,d){if(!l)throw ns(14);if(ii(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw ns(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,s),[e.theme,s]);return e.children?Ut.createElement(ca.Provider,{value:i},e.children):null}const _u={};function D0(e,s){const i=typeof e!="string"?"sc":bm(e);_u[i]=(_u[i]||0)+1;const l=i+"-"+vd(Vl+i+_u[i]);return s?s+"-"+l:l}function B0(e,s,i){const l=wd(e),d=e,p=!Zu(e),{attrs:h=yd,componentId:x=D0(s.displayName,s.parentComponentId),displayName:y=u0(e)}=s,F=s.displayName&&s.componentId?bm(s.displayName)+"-"+s.componentId:s.componentId||x,C=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:D}=s;if(l&&d.shouldForwardProp){const ne=d.shouldForwardProp;if(s.shouldForwardProp){const H=s.shouldForwardProp;D=(U,_)=>ne(U,_)&&H(U,_)}else D=ne}const M=new z0(i,F,l?d.componentStyle:void 0);function Q(ne,H){return(function(U,_,I){const{attrs:ue,componentStyle:q,defaultProps:fe,foldedComponentIds:ie,styledComponentId:we,target:g}=U,De=Ut.useContext(ca),Z=Tm(),xe=U.shouldForwardProp||Z.shouldForwardProp,G=ym(_,De,fe)||si,[se,Ie]=(function(v,L,ke){const pe=Object.assign(Object.assign({},L),{className:void 0,theme:ke});let le=null;const oe=v.length>1;for(let me=0;me<v.length;me++){const ye=v[me],Ae=ii(ye)?ye(oe?Object.assign({},pe):pe):ye;for(const z in Ae)z==="className"?pe.className=ea(pe.className,Ae[z]):z==="style"?pe.style=Object.assign(Object.assign({},pe.style),Ae[z]):Ae[z]===void 0?z in pe&&(pe[z]!==void 0&&(le||(le=[])).push(z),pe[z]=void 0):pe[z]=Ae[z]}return"className"in L&&typeof L.className=="string"&&(pe.className=ea(pe.className,L.className)),[pe,le]})(ue,_,G),Re=q.generateAndInjectStyles(se,Z.styleSheet,Z.stylis),_e=se.as||g,R=Zu(_e),B=(function(v,L,ke,pe,le,oe){const me={};for(const ye in v)ye[0]==="$"||ye==="as"||ye==="theme"&&v.theme===ke||(ye==="forwardedAs"?v.forwardedAs!==void 0&&(me.as=v.forwardedAs):v[ye]===void 0?ye==="className"||le||oe!==null&&oe.indexOf(ye)!==-1||pe&&!pe(ye,L)||(me[ye]=void 0):pe&&!pe(ye,L)||(me[ye]=v[ye]));return me})(se,_e,G,xe,R,Ie);let K=ea(ie,we);return Re&&(K+=" "+Re),se.className&&(K+=" "+se.className),B[R&&_e.includes("-")?"class":"className"]=K,I&&(B.ref=I),w.createElement(_e,B)})(re,ne,H)}Q.displayName=y;let re=Ut.forwardRef(Q);return re.attrs=C,re.componentStyle=M,re.displayName=y,re.shouldForwardProp=D,re.foldedComponentIds=l?ea(d.foldedComponentIds,d.styledComponentId):"",re.styledComponentId=F,re.target=l?d.target:e,Object.defineProperty(re,"defaultProps",{get(){return this._foldedDefaultProps},set(ne){this._foldedDefaultProps=l?(function(H,...U){for(const _ of U)ed(H,_,!0);return H})({},d.defaultProps,ne):ne}}),Sd(re,()=>`.${re.styledComponentId}`),p&&jm(re,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),re}var H0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function ch(e,s){const i=[e[0]];for(let l=0,d=s.length;l<d;l+=1)i.push(s[l],e[l+1]);return i}const uh=e=>(Nm.add(e),e);function jd(e,...s){if(ii(e)||la(e))return uh(Cs(ch(yd,[e,...s])));const i=e;return s.length===0&&i.length===1&&typeof i[0]=="string"?Cs(i):uh(Cs(ch(i,s)))}function rd(e,s,i=si){if(!s)throw ns(1,s);const l=(d,...p)=>e(s,i,jd(d,...p));return l.attrs=d=>rd(e,s,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>rd(e,s,Object.assign(Object.assign({},i),d)),l}const Pm=e=>rd(B0,e),N=Pm;H0.forEach(e=>{N[e]=Pm(e)});class U0{constructor(s,i){this.instanceRules=new Map,this.rules=s,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const p=l[d];if(ii(p)&&!wd(p))return!1}return!0})(s),ua.registerId(this.componentId)}removeStyles(s,i){this.instanceRules.delete(s),this.rebuildGroup(i)}renderStyles(s,i,l,d){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+s))this.instanceRules.has(s)||this.computeRules(s,i,l,d);else{const x=this.computeRules(s,i,l,d);l.insertRules(p,x.name,x.rules)}return}const h=this.instanceRules.get(s);if(this.computeRules(s,i,l,d),!l.server&&h){const x=h.rules,y=this.instanceRules.get(s).rules;if(x.length===y.length){let F=!0;for(let C=0;C<x.length;C++)if(x[C]!==y[C]){F=!1;break}if(F)return}}this.rebuildGroup(l)}computeRules(s,i,l,d){const p=Ml(Cs(this.rules,i,l,d)),h={name:this.componentId+s,rules:d(p,"")};return this.instanceRules.set(s,h),h}rebuildGroup(s){const i=this.componentId;s.clearRules(i);for(const l of this.instanceRules.values())s.insertRules(i,l.name,l.rules)}}function W0(e,...s){const i=jd(e,...s),l=`sc-global-${vd(JSON.stringify(i))}`,d=new U0(i,l),p=x=>{const y=Tm(),F=Ut.useContext(ca);let C;{const D=Ut.useRef(null);D.current===null&&(D.current=y.styleSheet.allocateGSInstance(l)),C=D.current}y.styleSheet.server&&h(C,x,y.styleSheet,F,y.stylis);{const D=d.isStatic?[C,y.styleSheet,d]:[C,x,y.styleSheet,F,y.stylis,d],M=Ut.useRef(d);Ut.useLayoutEffect(()=>{y.styleSheet.server||(M.current!==d&&(y.styleSheet.clearRules(l),M.current=d),h(C,x,y.styleSheet,F,y.stylis))},D),Ut.useLayoutEffect(()=>()=>{y.styleSheet.server||d.removeStyles(C,y.styleSheet)},[C,y.styleSheet,d])}return y.styleSheet.server&&d.instanceRules.delete(C),null};function h(x,y,F,C,D){if(d.isStatic)d.renderStyles(x,r0,F,D);else{const M=Object.assign(Object.assign({},y),{theme:ym(y,C,p.defaultProps)});d.renderStyles(x,M,F,D)}}return Ut.memo(p)}var Mm;class V0{constructor(s,i){this[Mm]=!0,this.inject=(l,d=nd)=>{const p=this.getName(d);if(!l.hasNameForId(this.id,p)){const h=d(this.rules,p,"@keyframes");l.insertRules(this.id,p,h)}},this.name=s,this.id=xm+s,this.rules=i,Zi(this.id),Sd(this,()=>{throw ns(12,String(this.name))})}getName(s=nd){return s.hash?this.name+bd(+s.hash>>>0):this.name}}function da(e,...s){const i=Ml(jd(e,...s)),l=vd(i);return new V0(l,i)}Mm=_m;const he={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},G0={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function kd(e,s="2.3.0"){if(!e||typeof e!="string")return!1;const i=p=>{const h=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=i(e),d=i(s);if(!l||!d)return!1;for(let p=0;p<3;p+=1){if(l[p]<d[p])return!0;if(l[p]>d[p])return!1}return!1}function ge(e){if(!e||typeof e!="string")return e||"";if(!e.includes("Ã")&&!e.includes("Â"))return e;try{const s=new Uint8Array(e.length);for(let l=0;l<e.length;l++)s[l]=e.charCodeAt(l)&255;const i=new TextDecoder("utf-8",{fatal:!1}).decode(s);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Nl=W0`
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
`,zr=Object.create(null);zr.open="0";zr.close="1";zr.ping="2";zr.pong="3";zr.message="4";zr.upgrade="5";zr.noop="6";const _l=Object.create(null);Object.keys(zr).forEach(e=>{_l[zr[e]]=e});const sd={type:"error",data:"parser error"},zm=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Lm=typeof ArrayBuffer=="function",Om=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,Nd=({type:e,data:s},i,l)=>zm&&s instanceof Blob?i?l(s):dh(s,l):Lm&&(s instanceof ArrayBuffer||Om(s))?i?l(s):dh(new Blob([s]),l):l(zr[e]+(s||"")),dh=(e,s)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];s("b"+(l||""))},i.readAsDataURL(e)};function ph(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let Eu;function q0(e,s){if(zm&&e.data instanceof Blob)return e.data.arrayBuffer().then(ph).then(s);if(Lm&&(e.data instanceof ArrayBuffer||Om(e.data)))return s(ph(e.data));Nd(e,!1,i=>{Eu||(Eu=new TextEncoder),s(Eu.encode(i))})}const fh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",ta=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<fh.length;e++)ta[fh.charCodeAt(e)]=e;const K0=e=>{let s=e.length*.75,i=e.length,l,d=0,p,h,x,y;e[e.length-1]==="="&&(s--,e[e.length-2]==="="&&s--);const F=new ArrayBuffer(s),C=new Uint8Array(F);for(l=0;l<i;l+=4)p=ta[e.charCodeAt(l)],h=ta[e.charCodeAt(l+1)],x=ta[e.charCodeAt(l+2)],y=ta[e.charCodeAt(l+3)],C[d++]=p<<2|h>>4,C[d++]=(h&15)<<4|x>>2,C[d++]=(x&3)<<6|y&63;return F},Y0=typeof ArrayBuffer=="function",_d=(e,s)=>{if(typeof e!="string")return{type:"message",data:Fm(e,s)};const i=e.charAt(0);return i==="b"?{type:"message",data:Q0(e.substring(1),s)}:_l[i]?e.length>1?{type:_l[i],data:e.substring(1)}:{type:_l[i]}:sd},Q0=(e,s)=>{if(Y0){const i=K0(e);return Fm(i,s)}else return{base64:!0,data:e}},Fm=(e,s)=>{switch(s){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},Dm="",X0=(e,s)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((p,h)=>{Nd(p,!1,x=>{l[h]=x,++d===i&&s(l.join(Dm))})})},J0=(e,s)=>{const i=e.split(Dm),l=[];for(let d=0;d<i.length;d++){const p=_d(i[d],s);if(l.push(p),p.type==="error")break}return l};function Z0(){return new TransformStream({transform(e,s){q0(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),s.enqueue(d),s.enqueue(i)})}})}let Cu;function cl(e){return e.reduce((s,i)=>s+i.length,0)}function ul(e,s){if(e[0].length===s)return e.shift();const i=new Uint8Array(s);let l=0;for(let d=0;d<s;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function ey(e,s){Cu||(Cu=new TextDecoder);const i=[];let l=0,d=-1,p=!1;return new TransformStream({transform(h,x){for(i.push(h);;){if(l===0){if(cl(i)<1)break;const y=ul(i,1);p=(y[0]&128)===128,d=y[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(cl(i)<2)break;const y=ul(i,2);d=new DataView(y.buffer,y.byteOffset,y.length).getUint16(0),l=3}else if(l===2){if(cl(i)<8)break;const y=ul(i,8),F=new DataView(y.buffer,y.byteOffset,y.length),C=F.getUint32(0);if(C>Math.pow(2,21)-1){x.enqueue(sd);break}d=C*Math.pow(2,32)+F.getUint32(4),l=3}else{if(cl(i)<d)break;const y=ul(i,d);x.enqueue(_d(p?y:Cu.decode(y),s)),l=0}if(d===0||d>e){x.enqueue(sd);break}}}})}const Bm=4;function It(e){if(e)return ty(e)}function ty(e){for(var s in It.prototype)e[s]=It.prototype[s];return e}It.prototype.on=It.prototype.addEventListener=function(e,s){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(s),this};It.prototype.once=function(e,s){function i(){this.off(e,i),s.apply(this,arguments)}return i.fn=s,this.on(e,i),this};It.prototype.off=It.prototype.removeListener=It.prototype.removeAllListeners=It.prototype.removeEventListener=function(e,s){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===s||l.fn===s){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};It.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var s=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)s[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,s)}return this};It.prototype.emitReserved=It.prototype.emit;It.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};It.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Gl=typeof Promise=="function"&&typeof Promise.resolve=="function"?s=>Promise.resolve().then(s):(s,i)=>i(s,0),tr=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),ny="arraybuffer";function Hm(e,...s){return s.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const ry=tr.setTimeout,sy=tr.clearTimeout;function ql(e,s){s.useNativeTimers?(e.setTimeoutFn=ry.bind(tr),e.clearTimeoutFn=sy.bind(tr)):(e.setTimeoutFn=tr.setTimeout.bind(tr),e.clearTimeoutFn=tr.clearTimeout.bind(tr))}const oy=1.33;function iy(e){return typeof e=="string"?ay(e):Math.ceil((e.byteLength||e.size)*oy)}function ay(e){let s=0,i=0;for(let l=0,d=e.length;l<d;l++)s=e.charCodeAt(l),s<128?i+=1:s<2048?i+=2:s<55296||s>=57344?i+=3:(l++,i+=4);return i}function Um(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function ly(e){let s="";for(let i in e)e.hasOwnProperty(i)&&(s.length&&(s+="&"),s+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return s}function cy(e){let s={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let p=i[l].split("=");s[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return s}class uy extends Error{constructor(s,i,l){super(s),this.description=i,this.context=l,this.type="TransportError"}}class Ed extends It{constructor(s){super(),this.writable=!1,ql(this,s),this.opts=s,this.query=s.query,this.socket=s.socket,this.supportsBinary=!s.forceBase64}onError(s,i,l){return super.emitReserved("error",new uy(s,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(s){this.readyState==="open"&&this.write(s)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(s){const i=_d(s,this.socket.binaryType);this.onPacket(i)}onPacket(s){super.emitReserved("packet",s)}onClose(s){this.readyState="closed",super.emitReserved("close",s)}pause(s){}createUri(s,i={}){return s+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const s=this.opts.hostname;return s.indexOf(":")===-1?s:"["+s+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(s){const i=ly(s);return i.length?"?"+i:""}}class dy extends Ed{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(s){this.readyState="pausing";const i=()=>{this.readyState="paused",s()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(s){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};J0(s,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const s=()=>{this.write([{type:"close"}])};this.readyState==="open"?s():this.once("open",s)}write(s){this.writable=!1,X0(s,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const s=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=Um()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(s,i)}}let Wm=!1;try{Wm=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const py=Wm;function fy(){}class hy extends dy{constructor(s){if(super(s),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&s.hostname!==location.hostname||l!==s.port}}doWrite(s,i){const l=this.request({method:"POST",data:s});l.on("success",i),l.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const s=this.request();s.on("data",this.onData.bind(this)),s.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=s}}class Mr extends It{constructor(s,i,l){super(),this.createRequest=s,ql(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var s;const i=Hm(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(s=this._opts.cookieJar)===null||s===void 0||s.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Mr.requestsCount++,Mr.requests[this._index]=this)}_onError(s){this.emitReserved("error",s,this._xhr),this._cleanup(!0)}_cleanup(s){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=fy,s)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Mr.requests[this._index],this._xhr=null}}_onLoad(){const s=this._xhr.responseText;s!==null&&(this.emitReserved("data",s),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Mr.requestsCount=0;Mr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",hh);else if(typeof addEventListener=="function"){const e="onpagehide"in tr?"pagehide":"unload";addEventListener(e,hh,!1)}}function hh(){for(let e in Mr.requests)Mr.requests.hasOwnProperty(e)&&Mr.requests[e].abort()}const my=(function(){const e=Vm({xdomain:!1});return e&&e.responseType!==null})();class gy extends hy{constructor(s){super(s);const i=s&&s.forceBase64;this.supportsBinary=my&&!i}request(s={}){return Object.assign(s,{xd:this.xd},this.opts),new Mr(Vm,this.uri(),s)}}function Vm(e){const s=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!s||py))return new XMLHttpRequest}catch{}if(!s)try{return new tr[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Gm=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class xy extends Ed{get name(){return"websocket"}doOpen(){const s=this.uri(),i=this.opts.protocols,l=Gm?{}:Hm(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(s,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=s=>this.onClose({description:"websocket connection closed",context:s}),this.ws.onmessage=s=>this.onData(s.data),this.ws.onerror=s=>this.onError("websocket error",s)}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;Nd(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}d&&Gl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const s=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=Um()),this.supportsBinary||(i.b64=1),this.createUri(s,i)}}const $u=tr.WebSocket||tr.MozWebSocket;class yy extends xy{createSocket(s,i,l){return Gm?new $u(s,i,l):i?new $u(s,i):new $u(s)}doWrite(s,i){this.ws.send(i)}}class by extends Ed{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(s){return this.emitReserved("error",s)}this._transport.closed.then(()=>{this.onClose()}).catch(s=>{this.onError("webtransport error",s)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(s=>{const i=ey(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=s.readable.pipeThrough(i).getReader(),d=Z0();d.readable.pipeTo(s.writable),this._writer=d.writable.getWriter();const p=()=>{l.read().then(({done:x,value:y})=>{x||(this.onPacket(y),p())}).catch(x=>{})};p();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;this._writer.write(l).then(()=>{d&&Gl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var s;(s=this._transport)===null||s===void 0||s.close()}}const vy={websocket:yy,webtransport:by,polling:gy},wy=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Sy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function od(e){if(e.length>8e3)throw"URI too long";const s=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=wy.exec(e||""),p={},h=14;for(;h--;)p[Sy[h]]=d[h]||"";return i!=-1&&l!=-1&&(p.source=s,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=jy(p,p.path),p.queryKey=ky(p,p.query),p}function jy(e,s){const i=/\/{2,9}/g,l=s.replace(i,"/").split("/");return(s.slice(0,1)=="/"||s.length===0)&&l.splice(0,1),s.slice(-1)=="/"&&l.splice(l.length-1,1),l}function ky(e,s){const i={};return s.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,p){d&&(i[d]=p)}),i}const id=typeof addEventListener=="function"&&typeof removeEventListener=="function",El=[];id&&addEventListener("offline",()=>{El.forEach(e=>e())},!1);let qm=class Qo extends It{constructor(s,i={}){var l,d;if(super(),this.binaryType=ny,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,s&&typeof s=="object"&&(i=s,s=null),s){const p=od(s);i.hostname=p.host,i.secure=p.protocol==="https"||p.protocol==="wss",i.port=p.port,p.query&&(i.query=p.query)}else i.host&&(i.hostname=od(i.host).host);if(ql(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(p=>{const h=p.prototype.name;this.transports.push(h),this._transportsByName[h]=p})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=vy),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=cy(this.opts.query)),id&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},El.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(s){const i=Object.assign({},this.opts.query);i.EIO=Bm,i.transport=s,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[s]);return new this._transportsByName[s](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const s=this.opts.rememberUpgrade&&Qo.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(s);i.open(),this.setTransport(i)}setTransport(s){this.transport&&this.transport.removeAllListeners(),this.transport=s,s.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(s){let i=this.createTransport(s),l=!1;Qo.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",D=>{if(!l)if(D.type==="pong"&&D.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;Qo.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(C(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const M=new Error("probe error");M.transport=i.name,this.emitReserved("upgradeError",M)}}))};function p(){l||(l=!0,C(),i.close(),i=null)}const h=D=>{const M=new Error("probe error: "+D);M.transport=i.name,p(),this.emitReserved("upgradeError",M)};function x(){h("transport closed")}function y(){h("socket closed")}function F(D){i&&D.name!==i.name&&p()}const C=()=>{i.removeListener("open",d),i.removeListener("error",h),i.removeListener("close",x),this.off("close",y),this.off("upgrading",F)};i.once("open",d),i.once("error",h),i.once("close",x),this.once("close",y),this.once("upgrading",F),this._upgrades.indexOf("webtransport")!==-1&&s!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",Qo.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let s=0;s<this._upgrades.length;s++)this._probe(this._upgrades[s])}_onPacket(s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",s),this.emitReserved("heartbeat"),s.type){case"open":this.onHandshake(JSON.parse(s.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=s.data,this._onError(i);break;case"message":this.emitReserved("data",s.data),this.emitReserved("message",s.data);break}}onHandshake(s){this.emitReserved("handshake",s),this.id=s.sid,this.transport.query.sid=s.sid,this._upgrades=this._filterUpgrades(s.upgrades),this._pingInterval=s.pingInterval,this._pingTimeout=s.pingTimeout,this._maxPayload=s.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const s=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+s,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},s),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const s=this._getWritablePackets();this.transport.send(s),this._prevBufferLen=s.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=iy(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const s=Date.now()>this._pingTimeoutTime;return s&&(this._pingTimeoutTime=0,Gl(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),s}write(s,i,l){return this._sendPacket("message",s,i,l),this}send(s,i,l){return this._sendPacket("message",s,i,l),this}_sendPacket(s,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:s,data:i,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const s=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),s()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():s()}):this.upgrading?l():s()),this}_onError(s){if(Qo.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",s),this._onClose("transport error",s)}_onClose(s,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),id&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=El.indexOf(this._offlineEventListener);l!==-1&&El.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",s,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(s){const i=[];for(let l=0;l<s.length;l++)~this.transports.indexOf(s[l])&&i.push(s[l]);return i}};qm.protocol=Bm;function Ny(e,s="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=od(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+s,l.href=l.protocol+"://"+p+(i&&i.port===l.port?"":":"+l.port),l}const _y=typeof ArrayBuffer=="function",Ey=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Km=Object.prototype.toString,Cy=typeof Blob=="function"||typeof Blob<"u"&&Km.call(Blob)==="[object BlobConstructor]",$y=typeof File=="function"||typeof File<"u"&&Km.call(File)==="[object FileConstructor]";function Cd(e){return _y&&(e instanceof ArrayBuffer||Ey(e))||Cy&&e instanceof Blob||$y&&e instanceof File}function Cl(e,s){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(Cl(e[i]))return!0;return!1}if(Cd(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return Cl(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&Cl(e[i]))return!0;return!1}function Iy(e){const s=[],i=e.data,l=e;return l.data=$l(i,s),l.attachments=s.length,{packet:l,buffers:s}}function $l(e,s,i){if(!e)return e;if(Cd(e)){const l={_placeholder:!0,num:s.length};return s.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=$l(e[d],s);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return $l(e.toJSON(),s,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=$l(e[d],s));return l}return e}function Ry(e,s){return e.data=ad(e.data,s),delete e.attachments,e}function ad(e,s){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<s.length)return s[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=ad(e[i],s);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=ad(e[i],s));return e}const Ay=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Ye;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(Ye||(Ye={}));class Ty{constructor(s){this.replacer=s}encode(s){return(s.type===Ye.EVENT||s.type===Ye.ACK)&&Cl(s)?this.encodeAsBinary({type:s.type===Ye.EVENT?Ye.BINARY_EVENT:Ye.BINARY_ACK,nsp:s.nsp,data:s.data,id:s.id}):[this.encodeAsString(s)]}encodeAsString(s){let i=""+s.type;return(s.type===Ye.BINARY_EVENT||s.type===Ye.BINARY_ACK)&&(i+=s.attachments+"-"),s.nsp&&s.nsp!=="/"&&(i+=s.nsp+","),s.id!=null&&(i+=s.id),s.data!=null&&(i+=JSON.stringify(s.data,this.replacer)),i}encodeAsBinary(s){const i=Iy(s),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class $d extends It{constructor(s){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof s=="function"?{reviver:s}:s)}add(s){let i;if(typeof s=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(s);const l=i.type===Ye.BINARY_EVENT;l||i.type===Ye.BINARY_ACK?(i.type=l?Ye.EVENT:Ye.ACK,this.reconstructor=new Py(i)):super.emitReserved("decoded",i)}else if(Cd(s)||s.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(s),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+s)}decodeString(s){let i=0;const l={type:Number(s.charAt(0))};if(Ye[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Ye.BINARY_EVENT||l.type===Ye.BINARY_ACK){const p=i+1;for(;s.charAt(++i)!=="-"&&i!=s.length;);const h=s.substring(p,i);if(h!=Number(h)||s.charAt(i)!=="-")throw new Error("Illegal attachments");const x=Number(h);if(!My(x)||x<1)throw new Error("Illegal attachments");if(x>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=x}if(s.charAt(i+1)==="/"){const p=i+1;for(;++i&&!(s.charAt(i)===","||i===s.length););l.nsp=s.substring(p,i)}else l.nsp="/";const d=s.charAt(i+1);if(d!==""&&Number(d)==d){const p=i+1;for(;++i;){const h=s.charAt(i);if(h==null||Number(h)!=h){--i;break}if(i===s.length)break}l.id=Number(s.substring(p,i+1))}if(s.charAt(++i)){const p=this.tryParse(s.substr(i));if($d.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(s){try{return JSON.parse(s,this.opts.reviver)}catch{return!1}}static isPayloadValid(s,i){switch(s){case Ye.CONNECT:return mh(i);case Ye.DISCONNECT:return i===void 0;case Ye.CONNECT_ERROR:return typeof i=="string"||mh(i);case Ye.EVENT:case Ye.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Ay.indexOf(i[0])===-1);case Ye.ACK:case Ye.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Py{constructor(s){this.packet=s,this.buffers=[],this.reconPack=s}takeBinaryData(s){if(this.buffers.push(s),this.buffers.length===this.reconPack.attachments){const i=Ry(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const My=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function mh(e){return Object.prototype.toString.call(e)==="[object Object]"}const zy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:$d,Encoder:Ty,get PacketType(){return Ye}},Symbol.toStringTag,{value:"Module"}));function mr(e,s,i){return e.on(s,i),function(){e.off(s,i)}}const Ly=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Ym extends It{constructor(s,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=s,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const s=this.io;this.subs=[mr(s,"open",this.onopen.bind(this)),mr(s,"packet",this.onpacket.bind(this)),mr(s,"error",this.onerror.bind(this)),mr(s,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...s){return s.unshift("message"),this.emit.apply(this,s),this}emit(s,...i){var l,d,p;if(Ly.hasOwnProperty(s))throw new Error('"'+s.toString()+'" is a reserved event name');if(i.unshift(s),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const h={type:Ye.EVENT,data:i};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const C=this.ids++,D=i.pop();this._registerAckCallback(C,D),h.id=C}const x=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,y=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!x||(y?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(s,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[s]=i;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[s];for(let x=0;x<this.sendBuffer.length;x++)this.sendBuffer[x].id===s&&this.sendBuffer.splice(x,1);i.call(this,new Error("operation has timed out"))},d),h=(...x)=>{this.io.clearTimeoutFn(p),i.apply(this,x)};h.withError=!0,this.acks[s]=h}emitWithAck(s,...i){return new Promise((l,d)=>{const p=(h,x)=>h?d(h):l(x);p.withError=!0,i.push(p),this.emit(s,...i)})}_addToQueue(s){let i;typeof s[s.length-1]=="function"&&(i=s.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:s,flags:Object.assign({fromQueue:!0},this.flags)};s.push((d,...p)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(s=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!s||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(s){s.nsp=this.nsp,this.io._packet(s)}onopen(){typeof this.auth=="function"?this.auth(s=>{this._sendConnectPacket(s)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(s){this.packet({type:Ye.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},s):s})}onerror(s){this.connected||this.emitReserved("connect_error",s)}onclose(s,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",s,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(s=>{if(!this.sendBuffer.some(l=>String(l.id)===s)){const l=this.acks[s];delete this.acks[s],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(s){if(s.nsp===this.nsp)switch(s.type){case Ye.CONNECT:s.data&&s.data.sid?this.onconnect(s.data.sid,s.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Ye.EVENT:case Ye.BINARY_EVENT:this.onevent(s);break;case Ye.ACK:case Ye.BINARY_ACK:this.onack(s);break;case Ye.DISCONNECT:this.ondisconnect();break;case Ye.CONNECT_ERROR:this.destroy();const l=new Error(s.data.message);l.data=s.data.data,this.emitReserved("connect_error",l);break}}onevent(s){const i=s.data||[];s.id!=null&&i.push(this.ack(s.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(s){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,s)}super.emit.apply(this,s),this._pid&&s.length&&typeof s[s.length-1]=="string"&&(this._lastOffset=s[s.length-1])}ack(s){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:Ye.ACK,id:s,data:d}))}}onack(s){const i=this.acks[s.id];typeof i=="function"&&(delete this.acks[s.id],i.withError&&s.data.unshift(null),i.apply(this,s.data))}onconnect(s,i){this.id=s,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(s=>this.emitEvent(s)),this.receiveBuffer=[],this.sendBuffer.forEach(s=>{this.notifyOutgoingListeners(s),this.packet(s)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(s=>s()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Ye.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(s){return this.flags.compress=s,this}get volatile(){return this.flags.volatile=!0,this}timeout(s){return this.flags.timeout=s,this}onAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(s),this}prependAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(s),this}offAny(s){if(!this._anyListeners)return this;if(s){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(s),this}prependAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(s),this}offAnyOutgoing(s){if(!this._anyOutgoingListeners)return this;if(s){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(s){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,s.data)}}}function ai(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}ai.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var s=Math.random(),i=Math.floor(s*this.jitter*e);e=(Math.floor(s*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};ai.prototype.reset=function(){this.attempts=0};ai.prototype.setMin=function(e){this.ms=e};ai.prototype.setMax=function(e){this.max=e};ai.prototype.setJitter=function(e){this.jitter=e};class ld extends It{constructor(s,i){var l;super(),this.nsps={},this.subs=[],s&&typeof s=="object"&&(i=s,s=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,ql(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new ai({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=s;const d=i.parser||zy;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(s){return arguments.length?(this._reconnection=!!s,s||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(s){return s===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=s,this)}reconnectionDelay(s){var i;return s===void 0?this._reconnectionDelay:(this._reconnectionDelay=s,(i=this.backoff)===null||i===void 0||i.setMin(s),this)}randomizationFactor(s){var i;return s===void 0?this._randomizationFactor:(this._randomizationFactor=s,(i=this.backoff)===null||i===void 0||i.setJitter(s),this)}reconnectionDelayMax(s){var i;return s===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=s,(i=this.backoff)===null||i===void 0||i.setMax(s),this)}timeout(s){return arguments.length?(this._timeout=s,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(s){if(~this._readyState.indexOf("open"))return this;this.engine=new qm(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=mr(i,"open",function(){l.onopen(),s&&s()}),p=x=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",x),s?s(x):this.maybeReconnectOnOpen()},h=mr(i,"error",p);if(this._timeout!==!1){const x=this._timeout,y=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),i.close()},x);this.opts.autoUnref&&y.unref(),this.subs.push(()=>{this.clearTimeoutFn(y)})}return this.subs.push(d),this.subs.push(h),this}connect(s){return this.open(s)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const s=this.engine;this.subs.push(mr(s,"ping",this.onping.bind(this)),mr(s,"data",this.ondata.bind(this)),mr(s,"error",this.onerror.bind(this)),mr(s,"close",this.onclose.bind(this)),mr(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(s){try{this.decoder.add(s)}catch(i){this.onclose("parse error",i)}}ondecoded(s){Gl(()=>{this.emitReserved("packet",s)},this.setTimeoutFn)}onerror(s){this.emitReserved("error",s)}socket(s,i){let l=this.nsps[s];return l?this._autoConnect&&!l.active&&l.connect():(l=new Ym(this,s,i),this.nsps[s]=l),l}_destroy(s){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(s){const i=this.encoder.encode(s);for(let l=0;l<i.length;l++)this.engine.write(i[l],s.options)}cleanup(){this.subs.forEach(s=>s()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(s,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",s,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const s=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{s.skipReconnect||(this.emitReserved("reconnect_attempt",s.backoff.attempts),!s.skipReconnect&&s.open(d=>{d?(s._reconnecting=!1,s.reconnect(),this.emitReserved("reconnect_error",d)):s.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const s=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",s)}}const Di={};function Il(e,s){typeof e=="object"&&(s=e,e=void 0),s=s||{};const i=Ny(e,s.path||"/socket.io"),l=i.source,d=i.id,p=i.path,h=Di[d]&&p in Di[d].nsps,x=s.forceNew||s["force new connection"]||s.multiplex===!1||h;let y;return x?y=new ld(l,s):(Di[d]||(Di[d]=new ld(l,s)),y=Di[d]),i.query&&!s.query&&(s.query=i.queryKey),y.socket(i.path,s)}Object.assign(Il,{Manager:ld,Socket:Ym,io:Il,connect:Il});const so="";async function ce(e,{method:s="GET",token:i,body:l,headers:d={}}={}){const p=await fetch(`${so}${e}`,{method:s,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await p.json().catch(()=>({}));if(!p.ok){const x=new Error(h.error||`Falha na requisição (${p.status})`);throw x.status=p.status,x}return h}const ze={login(e,s){return ce("/api/auth/login",{method:"POST",body:{email:e,password:s}})},getMe(e){return ce("/api/auth/me",{token:e})},logout(e){return e?ce("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:s,newPassword:i}){return ce("/api/auth/change-password",{method:"POST",token:e,body:{current_password:s,new_password:i}})},getUsers(e){return ce("/api/users",{token:e})},createUser(e,{name:s,email:i,password:l,role:d}){return ce("/api/users",{method:"POST",token:e,body:{name:s,email:i,password:l,role:d}})},updateUser(e,s,i){return ce(`/api/users/${s}`,{method:"PUT",token:e,body:i})},deleteUser(e,s){return ce(`/api/users/${s}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:s="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:h="",dateTo:x="",limit:y=100,offset:F=0}={}){const C=new URLSearchParams;s&&s!=="ALL"&&C.set("category",String(s)),i&&String(i).trim()&&C.set("q",String(i).trim()),l&&C.set("machine_id",String(l)),d&&C.set("user_id",String(d)),p&&String(p).trim()&&C.set("actor_email",String(p).trim()),h&&String(h).trim()&&C.set("date_from",String(h).trim()),x&&String(x).trim()&&C.set("date_to",String(x).trim()),y&&C.set("limit",String(y)),F>0&&C.set("offset",String(F));const D=C.toString();return ce(`/api/audit-logs${D?`?${D}`:""}`,{token:e})},getAuditActors(e){return ce("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return ce("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:s="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:h="",dateTo:x=""}={}){const y=new URLSearchParams;s&&s!=="ALL"&&y.set("category",String(s)),i&&String(i).trim()&&y.set("q",String(i).trim()),l&&y.set("machine_id",String(l)),d&&y.set("user_id",String(d)),p&&String(p).trim()&&y.set("actor_email",String(p).trim()),h&&String(h).trim()&&y.set("date_from",String(h).trim()),x&&String(x).trim()&&y.set("date_to",String(x).trim());const F=y.toString(),C=await fetch(`${so}/api/audit-logs/export${F?`?${F}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!C.ok){const H=await C.json().catch(()=>({})),U=new Error(H.error||`Falha ao exportar trilha (${C.status})`);throw U.status=C.status,U}const D=await C.blob(),M=C.headers.get("Content-Disposition")||"",Q=/filename="?([^"]+)"?/i.exec(M),re=Q?Q[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,ne=C.headers.get("X-Export-SHA256")||"";return{blob:D,filename:re,sha256:ne}},auditReportPrint(e,s){return ce("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:s})},getInventoryChanges(e,{machineId:s,limit:i=120}={}){const l=new URLSearchParams;s&&l.set("machine_id",s),i&&l.set("limit",i);const d=l.toString();return ce(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},async downloadAgentInstaller(e){const s=await fetch(`${so}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const p=await s.json().catch(()=>({})),h=new Error(p.error||`Falha ao baixar instalador (${s.status})`);throw h.status=s.status,h}const i=await s.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,s,i=!0,l=""){return ce(`/api/machines/${s}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return ce("/api/units",{token:e})},createUnit(e,s){return ce("/api/units",{method:"POST",token:e,body:s})},updateUnit(e,s,i){return ce(`/api/units/${s}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,s){return ce(`/api/units/${s}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,s,{floorLevel:i=null}={}){return ce(`/api/units/${s}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,s,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ce(`/api/units/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,s,i){return ce(`/api/units/${s}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,s,i){return ce(`/api/sectors/${s}`,{method:"PUT",token:e,body:i})},deleteSector(e,s,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ce(`/api/sectors/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:s,status:i}={}){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("status",i);const d=l.toString();return ce(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,s){return ce(`/api/machines/${s}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,s){return ce(`/api/machines/${s}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,s){return ce(`/api/machines/${s}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return ce("/api/agent/version")},updateMachineAgent(e,s){return ce(`/api/machines/${s}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return ce("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:s,unitId:i,neighborhood:l,q:d,sort:p,limit:h}={}){const x=new URLSearchParams;s&&s!=="ALL"&&x.set("filter",s),i&&x.set("unit_id",String(i)),l&&x.set("neighborhood",l),d&&x.set("q",d),p&&x.set("sort",p),h&&x.set("limit",String(h));const y=x.toString();return ce(`/api/messages/inbox${y?`?${y}`:""}`,{token:e})},getMachineMessages(e,s){return ce(`/api/machines/${s}/messages`,{token:e})},sendMachineMessage(e,s,i){return ce(`/api/machines/${s}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,s){return ce(`/api/machines/${s}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,s,{unitId:i,sectorId:l}){return ce(`/api/machines/${s}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return ce("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,s,i){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return ce(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:s,taskCode:i,parameters:l,reason:d}){return ce("/api/command",{method:"POST",token:e,body:{machine_id:s,task_code:i,parameters:l,reason:d}})},getAlerts(e){return ce("/api/alerts",{token:e})},getPolicyCatalog(e){return ce("/api/policies/catalog",{token:e})},createPolicyCategory(e,s){return ce("/api/policies/categories",{method:"POST",token:e,body:s})},updatePolicyCategory(e,s,i){return ce(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,s){return ce(`/api/policies/categories/${encodeURIComponent(s)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,s){return ce(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"DELETE",token:e})},getPolicies(e){return ce("/api/policies",{token:e})},createPolicy(e,s){return ce("/api/policies",{method:"POST",token:e,body:s})},updatePolicy(e,s,i){return ce(`/api/policies/${s}`,{method:"PUT",token:e,body:i})},deletePolicy(e,s){return ce(`/api/policies/${s}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,s){return ce(`/api/machines/${s}/effective-policy`,{token:e})},getRemoteConfig(e){return ce("/api/remote/config",{token:e})},updateRemoteConfig(e,s){return ce("/api/remote/config",{method:"PUT",token:e,body:s})},async downloadTechnicianSetupScript(e){const s=await fetch(`${so}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const h=await s.json().catch(()=>({})),x=new Error(h.error||`Falha ao baixar script (${s.status})`);throw x.status=s.status,x}const i=await s.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),p=document.createElement("a");return p.href=d,p.download="pulso-remote-setup.cmd",document.body.appendChild(p),p.click(),p.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:s,limit:i=40}={}){const l=new URLSearchParams;s&&l.set("machine_id",String(s)),i&&l.set("limit",String(i));const d=l.toString();return ce(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,s){return ce(`/api/machines/${s}/remote-status`,{token:e})},startRemoteSession(e,s,{reason:i=""}={}){return ce(`/api/machines/${s}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,s){return ce(`/api/remote/sessions/${encodeURIComponent(s)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return ce("/api/remote/recordings/storage",{token:e})},getRemoteSessionRecording(e,s){return ce(`/api/remote/sessions/${encodeURIComponent(s)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,s,i){const l=await fetch(`${so}/api/remote/sessions/${encodeURIComponent(s)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const d=await l.json().catch(()=>({})),p=new Error(d.error||`Falha ao carregar quadro #${i} (${l.status})`);throw p.status=l.status,p}return l.blob()},async fetchRemoteRecordingVideoBlob(e,s){const i=await fetch(`${so}/api/remote/sessions/${encodeURIComponent(s)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),d=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw d.status=i.status,d}return i.blob()},verifyRemoteSessionRecording(e,s){return ce(`/api/remote/sessions/${encodeURIComponent(s)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,s,i="webm"){return ce(`/api/remote/sessions/${encodeURIComponent(s)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:s,type:i,status:l,search:d}={}){const p=new URLSearchParams;s&&p.set("unitId",String(s)),i&&i!=="ALL"&&p.set("type",i),l&&l!=="ALL"&&p.set("status",l),d&&p.set("search",d);const h=p.toString()?`?${p.toString()}`:"";return ce(`/api/network/devices${h}`,{token:e})},getNetworkDeviceDetail(e,s,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return ce(`/api/network/devices/${s}${l}`,{token:e})},getNetworkDevicePrintAudit(e,s,i=30){return ce(`/api/network/devices/${s}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,s){return ce("/api/network/devices",{method:"POST",token:e,body:s})},updateNetworkDevice(e,s,i){return ce(`/api/network/devices/${s}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,s){return ce(`/api/network/devices/${s}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,s){return ce(`/api/network/devices/${s}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,s){return ce(`/api/network/units/${s}/probe`,{token:e})},updateUnitProbeSettings(e,s,i){return ce(`/api/network/units/${s}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,s){return ce(`/api/network/units/${s}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,s,i={}){return ce(`/api/network/units/${s}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:s,deviceId:i,status:l,limit:d}={}){const p=new URLSearchParams;s&&p.set("unitId",String(s)),i&&p.set("deviceId",String(i)),l&&p.set("status",l),d&&p.set("limit",String(d));const h=p.toString()?`?${p.toString()}`:"";return ce(`/api/network/alerts${h}`,{token:e})},acknowledgeNetworkAlert(e,s){return ce(`/api/network/alerts/${s}/ack`,{method:"POST",token:e})},getEnergyOverview(e,{days:s=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(s)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),ce(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,s,i=30){return ce(`/api/energy/machines/${s}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return ce("/api/energy/settings",{token:e})},updateEnergySettings(e,s){return ce("/api/energy/settings",{method:"PUT",token:e,body:s})},updateUnitEnergySettings(e,s,i){return ce(`/api/energy/units/${s}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,s,i){return ce(`/api/energy/machines/${s}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,s,i){return ce(`/api/machines/${s}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,s,i){return ce(`/api/energy/network-devices/${s}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null}={}){const h=new URLSearchParams;return s&&h.set("preset",s),i&&h.set("start_date",i),l&&h.set("end_date",l),d&&d!=="ALL"&&h.set("unit_id",String(d)),p&&p!=="ALL"&&h.set("neighborhood",String(p)),ce(`/api/reports/executive?${h.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null,sections:h=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const x=new URLSearchParams;s&&x.set("preset",s),i&&x.set("start_date",i),l&&x.set("end_date",l),d&&d!=="ALL"&&x.set("unit_id",String(d)),p&&p!=="ALL"&&x.set("neighborhood",String(p)),Array.isArray(h)&&h.length>0&&x.set("sections",h.join(","));const y=await fetch(`${so}/api/reports/executive/xlsx?${x.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!y.ok){let Q=`Falha ao gerar planilha Excel (${y.status})`;try{const re=await y.json();re!=null&&re.error&&(Q=re.error)}catch{}throw new Error(Q)}const F=await y.blob(),C=y.headers.get("Content-Disposition")||"",D=/filename="?([^"]+)"?/i.exec(C),M=D?D[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:F,filename:M}},auditExecutiveReportExport(e,s){return ce("/api/reports/executive/audit-export",{method:"POST",token:e,body:s})},getPowerSchedules(e){return ce("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,s){return ce("/api/power/schedules",{method:"POST",token:e,body:s})},updatePowerShutdownSchedule(e,s,i){return ce(`/api/power/schedules/${s}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,s){return ce(`/api/power/schedules/${s}`,{method:"DELETE",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:s,inventory:i,metrics:l}){return ce("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":s},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function Oy(e,s={}){const l=Il("/dashboard",{auth:{token:e},reconnection:!0});return s.onMachineUpdated&&l.on("machine:updated",s.onMachineUpdated),s.onMachineDeleted&&l.on("machine:deleted",s.onMachineDeleted),s.onAlertTriggered&&l.on("alert:triggered",s.onAlertTriggered),s.onTaskUpdated&&l.on("task:updated",s.onTaskUpdated),s.onAgentMessage&&l.on("agent:message",s.onAgentMessage),s.onAgentMessagesAck&&l.on("agent:messages_ack",s.onAgentMessagesAck),s.onAgentMessagesDelivered&&l.on("agent:messages_delivered",s.onAgentMessagesDelivered),s.onUnitsUpdated&&l.on("units:updated",s.onUnitsUpdated),s.onAuditCreated&&l.on("audit:created",s.onAuditCreated),s.onPoliciesUpdated&&l.on("policies:updated",s.onPoliciesUpdated),s.onPolicyMachineSynced&&l.on("policy:machine_synced",s.onPolicyMachineSynced),s.onRemoteConfigUpdated&&l.on("remote:config_updated",s.onRemoteConfigUpdated),s.onRemoteSessionUpdated&&l.on("remote:session_updated",s.onRemoteSessionUpdated),s.onRemoteMachineUpdated&&l.on("remote:machine_updated",s.onRemoteMachineUpdated),s.onNetworkDeviceUpdated&&l.on("network:device_updated",s.onNetworkDeviceUpdated),s.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",s.onNetworkDiscoveryCompleted),s.onNetworkAlert&&l.on("network:alert",s.onNetworkAlert),s.onNetworkProbeUpdated&&l.on("network:probe_updated",s.onNetworkProbeUpdated),s.onNetworkPrintUpdated&&l.on("network:print_updated",s.onNetworkPrintUpdated),s.onEnergyUpdated&&l.on("energy:updated",s.onEnergyUpdated),s.onPowerSchedulesUpdated&&l.on("power:schedules_updated",s.onPowerSchedulesUpdated),s.onConnect&&l.on("connect",s.onConnect),s.onDisconnect&&l.on("disconnect",s.onDisconnect),l}function $e({size:e=15,strokeWidth:s=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:s,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function zl({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Iu(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function Rl(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function Ll(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function ts(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Al(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function Id(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function cd(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function gh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function xh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function ud(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function yh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function Qm(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Fy(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function $s(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Ol(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function ei(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Dy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function By(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function uo(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Hy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function Uy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function Wy(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function Xm(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Jm(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function Fl(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function ia(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function Xo(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function er(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Dl(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function oo(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function _s(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Rd(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Zm(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function Vy(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function eg(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function Is(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function Ru(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function Au(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function bh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function vh(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Yv(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Gy(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function qy(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Qv(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function Ky(e){return r.jsxs($e,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function wh(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function Yy(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Bi(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Xv(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Jv(e){return r.jsx($e,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Zv(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function ew(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Sh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Qy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function tw(e){return r.jsxs($e,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function nw(e){return r.jsxs($e,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function rw(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function jh(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const Xy=da`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,Jy=N.div`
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
`,Zy=N.section`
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
`,e1=N.header`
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
`,t1=N.div`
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
`,n1=N.div`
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
`,r1=N.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,s1=N.div`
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
`,o1=N.svg`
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
    animation: ${Xy} 3.2s linear infinite;
  }
`,i1=N.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Tu=N.div`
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
`,a1=N.div`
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
`,l1=N.main`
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
`,c1=N.header`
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
`,u1=N.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,d1=N.div`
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
`,p1=N.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,kh=N.div`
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
`,f1=N.button`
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
`,h1=N.div`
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
`;const m1=N.footer`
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
`;function g1({onAuthenticated:e,sessionNotice:s=""}){const[i,l]=w.useState(""),[d,p]=w.useState(""),[h,x]=w.useState(!1),[y,F]=w.useState(!1),[C,D]=w.useState(""),[M,Q]=w.useState("checking"),re=!1;w.useEffect(()=>{let U=!0;const _=new AbortController;return fetch("/api/health",{signal:_.signal}).then(I=>I.ok?I.json():Promise.reject(new Error("HTTP"))).then(I=>{U&&Q((I==null?void 0:I.status)==="ok"?"ok":"down")}).catch(()=>{U&&Q("down")}),()=>{U=!1,_.abort()}},[]);async function ne(U){U.preventDefault(),D("");const _=i.trim();if(!_||!d){D("Informe seu e-mail e senha para continuar.");return}F(!0);try{await e(_,d)}catch(I){D((I==null?void 0:I.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{F(!1)}}const H=M==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:M==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(Jy,{children:[r.jsxs(Zy,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(e1,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(zl,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(t1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(n1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(r1,{children:[r.jsxs(s1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(Fl,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(o1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(i1,{children:[r.jsxs(Tu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ia,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(Tu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ia,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(Tu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ia,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(a1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(l1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(c1,{children:[r.jsx(zl,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(u1,{children:[r.jsxs(d1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(C||s)&&r.jsxs(h1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(uo,{size:16})}),r.jsx("span",{children:C||s})]}),r.jsxs(p1,{onSubmit:ne,noValidate:!0,children:[r.jsxs(kh,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:U=>l(U.target.value),disabled:y,required:!0})})]}),r.jsxs(kh,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:U=>p(U.target.value),disabled:y,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>x(U=>!U),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:y,children:h?r.jsx(Jm,{size:17}):r.jsx(Xm,{size:17})})]})]}),r.jsx(f1,{type:"submit",disabled:y,children:y?"Validando credenciais...":"Entrar no painel"})]}),re]}),r.jsxs(m1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:H.color}}),r.jsx("span",{children:H.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const Nh=86400,x1=180,y1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],vt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},sw="#2563EB",na="#0F766E",ow="#475569",tg={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},b1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function ng(e={}){const s=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(s&&s!=="UNKNOWN"&&tg[s])return s;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function _h(e){const s=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):ng(e);return tg[s]||"Desktop"}function Pu(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return"<1M";const i=Math.floor(s/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function iw(e,s=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=s)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],p=Math.max(5,s-d.length-1);return`${i.slice(0,p)}…${d}`}return`${i.slice(0,s-1)}…`}function rg(e,s=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,p=Number.isFinite(d),h=l&&p?Math.max(0,Math.floor((s-d)/1e3)):null,x=!!(l&&p&&h>=Nh),y=kd(e==null?void 0:e.agent_version,"2.3.0"),F=e==null?void 0:e.idle_seconds,C=!l&&!y&&F!==null&&F!==void 0&&Number.isFinite(Number(F)),D=C?Math.max(0,Math.floor(Number(F))):null,M=!!(C&&D>=x1),Q=!!(C&&D>=Nh),re=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),ne=x?"OFFLINE_24H":i,H=vt[ne]||vt.NORMAL;let U="ONLINE",_="ONLINE";if(i==="CRITICAL")U="CRÍTICO",_="CRÍTICO";else if(i==="WARNING")U="ATENÇÃO",_="ATENÇÃO";else if(l)if(p){const ue=Pu(h);U=`OFFLINE · ${ue}`,_=x?`OFF · ${ue}`:`OFFLINE · ${ue}`}else U="OFFLINE",_="OFFLINE";else M&&(U="ONLINE · OCIOSO",_="OCIOSO");let I=15;return i==="CRITICAL"?I=90:x?I=72:i==="WARNING"?I=58:l?I=34:M&&(I=24),re>0&&(I+=50+Math.min(20,re*4)),{rawHealth:i,visualKey:ne,visual:H,isOnline:!l,isOffline:l,isOffline24h:x,hasValidLastSeen:p,offlineSeconds:h,offlineDurationShort:l&&p?Pu(h):null,hasReliableIdle:C,idleSeconds:D,idleDurationShort:C&&D>=60?Pu(D):null,isOnlineIdle:M,isIdle24h:Q,pendingMessages:re,statusLabel:U,compactStatusLabel:_,priority:I}}function v1(e,s="ALL",i=Date.now()){if(!s||s==="ALL")return!0;const l=rg(e,i);switch(s){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function w1(e=[],s=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=rg(l,s);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const Eh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],S1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:ei},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Zm},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Rd},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:Vy},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:$s},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:eg},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Ol},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:ud},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:$s},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:_s}};function Hi(e){const s=S1[e==null?void 0:e.code];return s||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:ge((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:ge((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Dy}}const j1=da`
  from { opacity: 0; }
  to { opacity: 1; }
`,k1=da`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Ad=da`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,N1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Ch(e){const s=String(e||"2.3.0").trim(),i=s.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${s}`}function dl(e,s=80,i=92){return e>=i?he.colors.status.CRITICAL:e>=s?he.colors.status.WARNING:he.colors.textPrimary}function pl(e,s=80,i=92,l=he.colors.brandPrimary){return e>=i?he.colors.status.CRITICAL:e>=s?he.colors.status.WARNING:l}const $h=N.aside`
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
`,Ih=N.header`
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
`,_1=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,E1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,Rh=N.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,Ah=N.span`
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
`,C1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,Qr=N.button`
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
`,Th=N.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,Ph=N.div`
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
`,Mh=N.button`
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
`,$1=N.select`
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
`,I1=N.div`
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
`,R1=N.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,Mu=N.button`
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
`,A1=N.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,zu=N.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,T1=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,fl=N.div`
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
`,P1=N.div`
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
`,M1=N.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Xr=N.div`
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
`,Lu=N.button`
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
`,z1=N.div`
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
`,L1=N.button`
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
`,zh=N.div`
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
`,Lh=N.div`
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
`,Oh=N.button`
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
      animation: ${Ad} 1.1s ease-in-out infinite;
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
    animation: ${({$pulsing:e})=>e?Ad:"none"} 1.2s ease-in-out infinite;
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
`,K1=N.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,Y1=N.div`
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
`,Ui=N.div`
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
  animation: ${j1} 160ms ease-out;
`,Wi=N.div`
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
  animation: ${k1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Vi=N.div`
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
`,Gi=N.div`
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
`,Ou=N.li`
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
    animation: ${({$state:e})=>e==="active"?Ad:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:s})=>e==="error"?s.colors.status.CRITICAL:e==="pending"?s.colors.textMuted:s.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Fu=N.div`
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
`,Fh=N.div`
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
`,Uo=N.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="ok"||e==="brand"?s.colors.brandPrimary:s.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,Wo=N.div`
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
`,xn=N.button`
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
`;function qi(e,s=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return s&&d>0?`${l}m ${d}s`:`${l} min`;const p=Math.floor(l/60),h=l%60;if(p<24)return h>0?`${p}h ${h}m`:`${p}h`;const x=Math.floor(p/24),y=p%24;return y>0?`${x}d ${y}h`:`${x} dia(s)`}function sb(e){const s=ge(e||"").trim();if(!s)return{structured:!1,items:[],message:""};const i=s.split("|").map(p=>p.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const p of i){const h=p.indexOf(":");h>0&&h<36&&h<p.length-1?l.push({label:p.slice(0,h).trim(),value:p.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:s}:{structured:!1,items:[],message:s}}function Dh(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:he.colors.status.CRITICAL,bg:he.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:he.colors.status.CRITICAL,bg:he.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:he.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:he.colors.status.WARNING,bg:he.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:he.colors.status.NORMAL,bg:he.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function ob({telemetryHistory:e=[]}){const s=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:p}=w.useMemo(()=>{if(!s)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=e.slice(0,14).reverse(),x=400,y=36,F=(x-6)/Math.max(1,h.length-1),C=H=>h.map((U,_)=>{const I=Math.min(100,Math.max(0,Number(U[H]||0)));return{x:Number((_*F+2).toFixed(1)),y:Number((y-I/100*(y-8)-4).toFixed(1))}}),D=C("cpu_usage_pct"),M=C("ram_usage_pct"),Q=H=>H.map((U,_)=>`${_===0?"M":"L"}${U.x},${U.y}`).join(" "),re=Q(D),ne=`${re} L${D[D.length-1].x},${y} L${D[0].x},${y} Z`;return{cpuPath:re,cpuAreaPath:ne,ramPath:Q(M),lastCpuPt:D[D.length-1]}},[s,e]);return r.jsxs(P1,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:he.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:he.colors.status.OFFLINE}})," RAM"]})]})]}),s?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&r.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function hl(e){const s=String(e||"").replace(/\s+/g,"");return s?/^\d{9}$/.test(s)?`${s.slice(0,3)} ${s.slice(3,6)} ${s.slice(6)}`:s:"—"}function ib({token:e=null,diagnostics:s,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:p,requestedTab:h=null,policySyncNonce:x=0,remoteSyncNonce:y=0,energySyncNonce:F=0,onManageMachinePolicies:C=null,onOpenRemoteSettings:D=null,onOpenMachineAudit:M=null,onDispatchTask:Q,onLoadPrinters:re,onRefreshTelemetryNow:ne,onUpdateMachineAgent:H,onSendMessage:U,onAckMessages:_=null,onUpdateLocation:I,onDeleteMachine:ue,onFocusCamera:q,onClose:fe=null}){var Pe,Gn,ls,qn,Pn,nn,_r,Dr,Ts,Er,sr;const[ie,we]=w.useState(null),[g,De]=w.useState(null),[Z,xe]=w.useState(null),[G,se]=w.useState(""),[Ie,Re]=w.useState(null),[_e,R]=w.useState(!1),[B,K]=w.useState({idle:"",active:""}),[v,L]=w.useState(!1),[ke,pe]=w.useState(!1),[le,oe]=w.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[me,ye]=w.useState(!1),[Ae,z]=w.useState(""),[tt,Qe]=w.useState(!1),[wt,qe]=w.useState(null),[He,Nt]=w.useState(null),[yr,cn]=w.useState(null),[Wt,Vt]=w.useState("ALL"),[Je,Jt]=w.useState(!1),[at,Gt]=w.useState("DIAG"),[un,dn]=w.useState(!1),[_t,Zt]=w.useState(null),[qt,Ot]=w.useState(Date.now()),[We,en]=w.useState(null),[Hn,bn]=w.useState({open:!1,task:null}),[pn,fn]=w.useState(!1),Un=w.useRef(null),$n=w.useRef(null),In=w.useRef(0),V=w.useRef(0);function Ze(){V.current=In.current,Nt(null)}w.useEffect(()=>{const E=setInterval(()=>Ot(Date.now()),1e3);return()=>clearInterval(E)},[]);const Ve=((Pe=s==null?void 0:s.machine)==null?void 0:Pe.id)||null;w.useEffect(()=>{if(!e||!Ve){De(null);return}let E=!1;return ze.getMachineEffectivePolicy(e,Ve).then(W=>{E||De(W||null)}).catch(()=>{E||De(null)}),()=>{E=!0}},[e,Ve,x]),w.useEffect(()=>{if(!e||!Ve){Re(null),R(!1);return}let E=!1;return ze.getMachineEnergyDetail(e,Ve,30).then(W=>{var be,Te;E||(Re(W||null),K({idle:((be=W==null?void 0:W.calibration)==null?void 0:be.custom_idle_watts)!=null?String(W.calibration.custom_idle_watts):"",active:((Te=W==null?void 0:W.calibration)==null?void 0:Te.custom_active_watts)!=null?String(W.calibration.custom_active_watts):""}))}).catch(()=>{E||Re(null)}),()=>{E=!0}},[e,Ve,F]),w.useEffect(()=>{if(!e||!Ve){xe(null),se("");return}let E=!1;return se(""),ze.getMachineRemoteStatus(e,Ve).then(W=>{E||(xe(W||null),se(""),W&&!W.active_session&&oe(be=>be.open&&be.step==="ACTIVE"&&!be.busy?(qe({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):be))}).catch(W=>{E||(xe(null),se((W==null?void 0:W.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{E=!0}},[e,Ve,y]),w.useEffect(()=>{oe({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[Ve]);async function rs(){if(!(!e||!Ve))try{const E=await ze.getMachineRemoteStatus(e,Ve);xe(E||null),se("")}catch(E){se((E==null?void 0:E.message)||"Não foi possível consultar o status do acesso remoto.")}}async function Rs(E){var Te,Ee;if(E&&E.preventDefault&&E.preventDefault(),!e||!Ve)return;const W=(Z==null?void 0:Z.require_session_reason)!==!1,be=le.reason.trim();if(W&&be.length<5){oe(Me=>({...Me,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto."}));return}oe(Me=>({...Me,busy:!0,error:""}));try{const Me=await ze.startRemoteSession(e,Ve,{reason:be});if(oe(ct=>({...ct,open:!0,step:"ACTIVE",busy:!1,error:"",session:Me.session||null,connection:Me.connection||null,showPassword:!1,copiedPass:!1})),rs(),(Te=Me==null?void 0:Me.connection)!=null&&Te.launch_uri&&typeof window<"u"&&!((Ee=window.navigator)!=null&&Ee.webdriver))try{const ct=document.createElement("iframe");ct.style.display="none",ct.src=Me.connection.launch_uri,document.body.appendChild(ct),setTimeout(()=>{try{ct.remove()}catch{}},2500)}catch{}}catch(Me){oe(ct=>({...ct,busy:!1,error:Me.message}))}}async function As(E){if(!(!e||!E)){oe(W=>({...W,ending:!0,error:""}));try{await ze.endRemoteSession(e,E),xe(W=>W&&{...W,active_session:null}),oe({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),qe({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),rs()}catch(W){oe(be=>({...be,ending:!1,error:W.message}))}}}w.useEffect(()=>()=>{$n.current&&clearTimeout($n.current)},[]);const ss=!!(He||We!=null&&We.open||Hn.open||pn||le.open);w.useEffect(()=>{if(!ss)return;function E(W){W.key==="Escape"&&(He?Ze():le.open?oe(be=>({...be,open:!1})):We!=null&&We.open?en(null):Hn.open?bn({open:!1,task:null}):pn&&fn(!1))}return window.addEventListener("keydown",E),()=>window.removeEventListener("keydown",E)},[ss,He,We==null?void 0:We.open,Hn.open,pn]),w.useEffect(()=>{at==="CHAT"&&Un.current&&(Un.current.scrollTop=Un.current.scrollHeight)},[l.length,at]);const vn=((Gn=s==null?void 0:s.machine)==null?void 0:Gn.id)||null,st=Math.max(0,Number(((ls=s==null?void 0:s.machine)==null?void 0:ls.pending_messages_count)||0)),br=w.useRef("");w.useEffect(()=>{dn(!1),cn(null),br.current=""},[vn]),w.useEffect(()=>{if(at!=="CHAT"||Je||!vn||st<=0||!_||(p==null?void 0:p.role)==="VIEWER")return;const E=`${vn}:${st}:${l.length}`;br.current!==E&&(br.current=E,_(vn))},[at,Je,vn,st,l.length,_,p==null?void 0:p.role]),w.useEffect(()=>{h!=null&&h.tab&&["DIAG","ACTIONS","CHAT"].includes(h.tab)&&(Gt(h.tab),Jt(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const lt=((qn=s==null?void 0:s.tasks)==null?void 0:qn[0])||null;w.useEffect(()=>{if(!(!lt||!He)&&(He.taskId===lt.task_id||He.taskCode===lt.task_code&&He.status==="RUNNING")&&lt.output_summary){const E={...He,taskId:lt.task_id,status:lt.status||"COMPLETED",summary:ge(lt.output_summary),timestamp:new Date(lt.completed_at||lt.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Nt(E),cn(E),qe({type:"ok",text:`${He.title}: ${ge(lt.output_summary)}`})}},[lt==null?void 0:lt.task_id,lt==null?void 0:lt.status,lt==null?void 0:lt.output_summary]);function Rn(E,W){var Te;const be=String(W||"").trim();be&&((Te=navigator==null?void 0:navigator.clipboard)!=null&&Te.writeText&&navigator.clipboard.writeText(be).catch(()=>{}),Zt(E),$n.current&&clearTimeout($n.current),$n.current=setTimeout(()=>Zt(null),1800))}const te=(s==null?void 0:s.machine)||null;if(!te)return r.jsx($h,{$collapsed:Je,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(Ih,{style:{borderBottom:"none"},children:[r.jsx(Rh,{children:"Aguardando agentes"}),r.jsx(Th,{children:"Nenhuma estação selecionada"}),r.jsx(Ph,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:os=[],telemetry:vr=[],telemetryHistory:hn=[]}=s,Lr=vr.length>0?vr:hn,jt=Lr[0]||null,Wn=Number(te.cpu_usage_pct)>0?Number(te.cpu_usage_pct):Number((jt==null?void 0:jt.cpu_usage_pct)||0),wr=Number(te.ram_usage_pct)>0?Number(te.ram_usage_pct):Number((jt==null?void 0:jt.ram_usage_pct)||0),An=Number(te.disk_usage_pct)>0?Number(te.disk_usage_pct):Number((jt==null?void 0:jt.disk_usage_pct)||0),Et=Number(te.temperature_c)>0?Number(te.temperature_c):Number((jt==null?void 0:jt.temperature_c)||0),Sr=he.colors.status[te.health_status]||he.colors.status.NORMAL,Or=he.colors.statusBg[te.health_status]||"rgba(30, 36, 32, 0.06)",Tn=Math.max(0,Number(te.idle_seconds||0)),is=te.health_status==="OFFLINE",as=te.last_seen_at?Math.max(0,Math.floor((qt-new Date(te.last_seen_at).getTime())/1e3)):0,fo=te.last_seen_at?Math.max(0,Math.floor((qt-new Date(te.last_seen_at).getTime())/1e3)):0,rr=!is&&Tn>0?Tn+Math.min(fo,3):Tn,li=kd(te.agent_version,"2.3.0"),jr=qi(te.uptime_seconds||0,!1),it=is?as>=86400?{badge:"Inativo >24h",alertIcon:!0,color:he.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${qi(as)}`}:{badge:"Offline",alertIcon:!1,color:he.colors.status.OFFLINE,bg:he.colors.bgSurfaceSubtle,headline:`Desligado há ${qi(as)}`}:rr>=86400?{badge:"Inativo >24h",alertIcon:!0,color:he.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${qi(rr)}`}:li?{badge:Ch(te.agent_version||"2.2.0"),alertIcon:!1,color:he.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:rr<180?{badge:`Ligado ${jr}`,alertIcon:!1,color:he.colors.status.NORMAL,bg:he.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${jr}`,alertIcon:!1,color:he.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${qi(rr)}`};async function kr(){ye(!0),qe(null);try{const E=await ne(te.id);qe({type:"ok",text:E.message||"Telemetria atualizada em tempo real."})}catch(E){qe({type:"err",text:`Falha na coleta: ${E.message}`})}finally{ye(!1)}}async function Nr(E){if(E.preventDefault(),!(!Ae.trim()||!U)){Qe(!0);try{await U(te.id,Ae.trim()),qe({type:"ok",text:`Mensagem enviada para ${te.hostname}.`}),z("")}catch(W){qe({type:"err",text:`Falha ao enviar mensagem: ${W.message}`})}finally{Qe(!1)}}}async function ho(E){const W=E.target.value;if(!W||!I)return;const[be,Te]=W.split(":").map(Number);if(!(!be||!Te))try{await I(te.id,{unitId:be,sectorId:Te}),dn(!1),qe({type:"ok",text:"Localização da estação atualizada."})}catch(Ee){qe({type:"err",text:`Erro ao mover estação: ${Ee.message}`})}}async function Vn(E){if(E.code==="INSTALL_APPROVED_PRINTER"){mo(E);return}if(E.code==="REBOOT_WORKSTATION"){bn({open:!0,task:E});return}await wn(E)}async function wn(E,W={}){var At,pt;const Te=Hi(E).label||ge(E.title),Ee=++In.current,Me=Xe=>{cn(Xe),V.current!==Ee&&Nt(Xe)};we(E.code),qe({type:"busy",text:`Executando "${Te}" em ${te.hostname}...`});const ct={taskId:null,taskCode:E.code,title:Te,status:"RUNNING",summary:`Enviando "${Te}" para o Agente Windows (${te.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:E,paramsRef:W};Nt(ct),cn(ct);try{if(E.code==="SYNC_TELEMETRY_NOW"&&ne){const xt=await ne(te.id),Pt=`Estação: ${te.hostname} | IPv4: ${te.ip_address} | CPU: ${Wn.toFixed(1)}% | RAM: ${wr.toFixed(1)}% | Disco: ${An.toFixed(1)}% | Temperatura: ${Et>0?`${Et.toFixed(1)}°C`:"N/D"}`;qe({type:"ok",text:xt.message||Pt}),Me({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:E.code,title:Te,status:"COMPLETED",summary:Pt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:E,paramsRef:W});return}if(E.code==="UPDATE_AGENT"&&H){const Pt=(await H(te.id)).message||"Atualização OTA silenciosa despachada para o computador.";qe({type:"ok",text:`${Te}: ${Pt}`}),Me({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:E.code,title:Te,status:"COMPLETED",summary:Pt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:E,paramsRef:W});return}const Xe=await Q({machineId:te.id,taskCode:E.code,parameters:W}),Kt=((At=Xe==null?void 0:Xe.task)==null?void 0:At.status)||"DISPATCHED",Tt=Kt==="DISPATCHED"||Kt==="PENDING";qe({type:Tt?"busy":Kt==="FAILED"?"err":"ok",text:Tt?`Ordem enfileirada para ${te.hostname} (aguardando execução real do agente).`:`Retorno de ${te.hostname}: ${ge(((pt=Xe==null?void 0:Xe.task)==null?void 0:pt.output_summary)||Kt)}`}),Xe!=null&&Xe.task&&Me({taskId:Xe.task.task_id,taskCode:Xe.task.task_code,title:Te,status:Kt,summary:ge(Xe.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Xe.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:E,paramsRef:W})}catch(Xe){qe({type:"err",text:`Falha: ${Xe.message}`}),Me({taskId:null,taskCode:E.code,title:Te,status:"FAILED",summary:`Erro ao despachar comando: ${Xe.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:E,paramsRef:W})}finally{we(null)}}async function mo(E){en({open:!0,task:E,loading:!0,printers:[],selectedId:null,error:null});try{const W=re?await re(te.unit_id,te.id):[];en(be=>{var Te;return be&&{...be,loading:!1,printers:W,selectedId:((Te=W[0])==null?void 0:Te.id)??null,error:W.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(W){const be=String((W==null?void 0:W.message)||""),Te=/Rota n[ãa]o encontrada|404/i.test(be);en(Ee=>Ee&&{...Ee,loading:!1,error:Te?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${be}`})}}async function Fr(){if(!We)return;const E=We.printers.find(be=>be.id===We.selectedId);if(!E)return;const W=We.task;en(null),await wn(W,{printer_ip:E.ip_address,printer_name:E.name})}async function Ke(){const E=Hn.task;bn({open:!1,task:null}),E&&await wn(E)}const Rt=i.length>0&&!!I&&(p==null?void 0:p.role)!=="VIEWER",tn=!!M&&(p==null?void 0:p.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs($h,{$collapsed:Je,"aria-label":"Painel inspetor do computador",children:[r.jsxs(Ih,{children:[r.jsxs(_1,{children:[r.jsxs(E1,{children:[r.jsxs(Rh,{children:["#",te.id," · ",Ch(te.agent_version)]}),r.jsxs(Ah,{$color:Sr,$bgColor:Or,children:[r.jsx("span",{className:"dot"}),N1[te.health_status]||te.health_status]})]}),r.jsxs(C1,{children:[r.jsx(Qr,{type:"button",onClick:q,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(Fy,{size:15})}),r.jsx(Qr,{type:"button","data-desktop-only-tool":"true",onClick:()=>Jt(E=>!E),title:Je?"Expandir painel":"Recolher painel","aria-label":Je?"Expandir painel":"Recolher painel",children:Je?r.jsx(Id,{size:15}):r.jsx(cd,{size:15})}),ue&&(p==null?void 0:p.role)!=="VIEWER"&&r.jsx(Qr,{type:"button",$danger:!0,onClick:()=>fn(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(Ll,{size:15})}),fe&&r.jsx(Qr,{type:"button","data-drawer-close":"true",onClick:fe,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(ts,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(Th,{children:ge(te.hostname)}),r.jsxs(Ph,{children:[r.jsxs("span",{className:"loc-text",title:`${ge(te.unit_name)} · ${ge(te.sector_name)}`,children:[ge(te.unit_name)," · ",ge(te.sector_name)]}),!Je&&(Rt||tn)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[Rt&&r.jsxs(Mh,{type:"button",$open:un,onClick:()=>dn(E=>!E),"aria-expanded":un,title:"Mover estação para outra unidade ou setor",children:[r.jsx(Dl,{size:11}),r.jsx("span",{children:un?"Fechar":"Mover"})]}),tn&&r.jsxs(Mh,{type:"button","data-drawer-open-audit":"true",onClick:()=>M(te),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(Fl,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),un&&Rt&&!Je&&r.jsx($1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${te.unit_id}:${te.sector_id}`,onChange:ho,children:i.map(E=>(E.sectors||[]).map(W=>r.jsxs("option",{value:`${E.id}:${W.id}`,children:[ge(E.name)," — ",ge(W.name)]},`${E.id}:${W.id}`)))}),r.jsxs(I1,{$bg:it.bg,$color:it.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:it.headline})]}),r.jsxs("span",{className:"act-right",children:[it.alertIcon&&r.jsx(uo,{size:12}),r.jsx("span",{children:it.badge})]})]})]}),!Je&&r.jsxs(R1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(Mu,{type:"button",role:"tab","aria-selected":at==="DIAG",$active:at==="DIAG",onClick:()=>Gt("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(Mu,{type:"button",role:"tab","aria-selected":at==="ACTIONS",$active:at==="ACTIONS",onClick:()=>Gt("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:d.length})]}),U&&r.jsxs(Mu,{type:"button",role:"tab","aria-selected":at==="CHAT",$active:at==="CHAT",$highlight:st>0,"data-drawer-chat-tab":"true",onClick:()=>Gt("CHAT"),children:[r.jsx("span",{children:"Chat"}),st>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:st})]})]}),r.jsxs(A1,{ref:at==="CHAT"?Un:null,children:[(Je||at==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsxs(T1,{children:[r.jsxs(fl,{$tone:dl(Wn,80,92),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[Wn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Wn)}%`,background:pl(Wn,80,92)}})})]}),r.jsxs(fl,{$tone:dl(wr,80,92),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[wr.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,wr)}%`,background:pl(wr,80,92,he.colors.brandPrimaryLight)}})})]}),r.jsxs(fl,{$tone:dl(An,82,92),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[An.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,An)}%`,background:pl(An,82,92,he.colors.status.OFFLINE)}})})]}),r.jsxs(fl,{$tone:Et>0?dl(Et,75,85):he.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:Et>0?`${Et.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Et>0?Math.min(100,Et/95*100):0}%`,background:pl(Et,75,85,he.colors.brandPrimaryLight)}})})]})]}),is&&r.jsxs(z1,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",te.last_seen_at?new Date(te.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!Je&&r.jsxs(r.Fragment,{children:[r.jsx(ob,{telemetryHistory:Lr}),r.jsxs(M1,{children:[r.jsxs(Xr,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(Lu,{type:"button",$copied:_t==="ip",onClick:()=>Rn("ip",te.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:te.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:_t==="ip"?r.jsx(er,{size:13}):r.jsx(Xo,{size:12})})]})})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:te.mac_address?r.jsxs(Lu,{type:"button",$copied:_t==="mac",onClick:()=>Rn("mac",te.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:te.mac_address}),r.jsx("span",{className:"copy-ico",children:_t==="mac"?r.jsx(er,{size:13}):r.jsx(Xo,{size:12})})]}):r.jsx("span",{style:{color:he.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:te.spooler_running?he.colors.status.NORMAL:he.colors.status.CRITICAL},children:[r.jsx($s,{size:13}),r.jsx("span",{children:te.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[ge(te.manufacturer||"N/D")," ",ge(te.model||"")]})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:te.serial_number?r.jsxs(Lu,{type:"button",$copied:_t==="serial",onClick:()=>Rn("serial",te.serial_number),title:`Copiar serial (confiança ${te.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:te.serial_number}),r.jsx("span",{style:{color:he.colors.textMuted,fontSize:"0.68rem"},children:te.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:_t==="serial"?r.jsx(er,{size:13}):r.jsx(Xo,{size:12})})]}):r.jsx("span",{style:{color:he.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(p==null?void 0:p.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:ke,value:ng(te),onChange:async E=>{const W=E.target.value;if(!(!e||!Ve)){pe(!0);try{await ze.updateMachineChassisType(e,Ve,W),qe({type:"ok",text:`Tipo atualizado para ${_h(W)} (mapa 3D e energia sincronizados).`})}catch(be){qe({type:"err",text:be.message})}finally{pe(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${he.colors.borderStrong}`,background:he.colors.bgSurface,color:he.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:b1.map(E=>r.jsx("option",{value:E.value,children:E.label},E.value))}):r.jsx("span",{children:_h(te)})})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:ge(te.cpu_model||te.processor||"Não informado")})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[(Number(te.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",te.disk_total_gb||0," GB ",te.disk_type||"N/D"]})]}),r.jsxs(Xr,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:ge(te.os_version||"Windows")})]})]}),Ie&&(()=>{var At,pt,Xe,Kt;const E=Ie.live_estimate||{},W=Ie.installed_projection||{},be=Ie.period_summary||{},Te=Ie.hardware_profile||{},Ee=(p==null?void 0:p.role)==="ADMIN_N2",Me=Te.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Te.power_plan==="POWER_SAVER"?"Economia":Te.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function ct(Tt=!1){if(!(!e||!Ve)){L(!0);try{const xt=await ze.updateMachineEnergyCalibration(e,Ve,Tt?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:B.idle!==""?Number(B.idle):null,custom_active_watts:B.active!==""?Number(B.active):null});xt!=null&&xt.detail&&Re(xt.detail),R(!1),qe({type:"ok",text:Tt?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(xt){qe({type:"err",text:xt.message})}finally{L(!1)}}}return r.jsxs(zh,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(_s,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:E.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:E.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:E.total_watts>0?`${Math.round(E.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(be.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(be.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(W.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(W.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:be.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(be.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(be.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((At=E.breakdown)==null?void 0:At.cpu_watts)||0),"W · Plataforma"," ",Math.round((((pt=E.breakdown)==null?void 0:pt.platform_watts)||0)+(((Xe=E.breakdown)==null?void 0:Xe.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((Kt=E.breakdown)==null?void 0:Kt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Me})]}),Array.isArray(E.warnings)&&E.warnings.length>0&&r.jsx("div",{className:"ps-event",children:E.warnings[0]}),_e&&Ee?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:B.idle,onChange:Tt=>K(xt=>({...xt,idle:Tt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:B.active,onChange:Tt=>K(xt=>({...xt,active:Tt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:v,onClick:()=>ct(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:v,onClick:()=>R(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:v,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>ct(!1),children:v?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[Ie.city_name||"Ipojuca - PE"," · R$ ",Number(Ie.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),Ee&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>R(!0),children:"Calibrar (W)"})]})]})})()]})]}),!Je&&at==="ACTIONS"&&(()=>{var xt,Pt,Mn,Sn,or,Yt;const E=Eh.map(nt=>({...nt,items:d.filter(Ft=>Hi(Ft).group===nt.id)})).filter(nt=>nt.items.length>0&&(Wt==="ALL"||Wt===nt.id)),W=((xt=g==null?void 0:g.sync)==null?void 0:xt.status)||"NONE",be=W==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:W==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:W==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Te=((Pt=g==null?void 0:g.blocked_domains)==null?void 0:Pt.length)||0,Ee=((Mn=g==null?void 0:g.blocked_apps)==null?void 0:Mn.length)||0,Me=((Sn=g==null?void 0:g.allowed_domains)==null?void 0:Sn.length)||0,ct=(p==null?void 0:p.role)==="ADMIN_N2"&&!!C,At=(p==null?void 0:p.role)==="ADMIN_N2"||(p==null?void 0:p.role)==="TECH_N1",pt=(Z==null?void 0:Z.active_session)||null,Xe=!!(Z!=null&&Z.can_connect),Kt=!!(Z!=null&&Z.config_enabled),Tt=pt?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:Kt?Z!=null&&Z.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Xe?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!Z&&G&&r.jsxs(Lh,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Bi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:G}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>rs(),children:"Tentar novamente"})})]}),Z&&r.jsxs(Lh,{$active:!!pt,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Bi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":pt?"ACTIVE":Kt?Xe?"READY":Z.last_error?"ERROR":"PENDING":"DISABLED",style:{background:Tt.bg,color:Tt.color},children:Tt.label})]}),r.jsx("div",{className:"ra-meta",children:Xe?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:hl(Z.rustdesk_id)}),Z.rustdesk_version?` · v${Z.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):Kt?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),Z.last_error&&r.jsx("div",{className:"ra-error",children:ge(Z.last_error)}),pt&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:ge(pt.user_name||"TI")}),pt.reason?` · ${ge(pt.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:At?r.jsxs(r.Fragment,{children:[Xe?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>oe({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(Bi,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):D&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:he.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>D(),children:"Configurar Acesso Remoto"}),pt&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:le.ending,onClick:()=>As(pt.session_uuid),children:[r.jsx(_s,{size:12}),r.jsx("span",{children:le.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:he.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),g&&r.jsxs(zh,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[Te+Ee>0?r.jsx(qy,{size:13}):r.jsx(Fl,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":W,style:{background:be.bg,color:be.color},children:be.label})]}),r.jsx("div",{className:"ps-counts",children:Te+Ee>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:Te})," ",Te===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:Ee})," ",Ee===1?"programa bloqueado":"programas bloqueados",Me>0?` · ${Me} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),W==="ERROR"&&((or=g.sync)==null?void 0:or.last_error)&&r.jsx("div",{className:"ps-error",children:ge(g.sync.last_error)}),((Yt=g.sync)==null?void 0:Yt.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",ge(g.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(g.matched_policies||[]).length>0?`Regras: ${g.matched_policies.map(nt=>ge(nt.name)).slice(0,2).join(", ")}${g.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),ct&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>C(te),children:"Gerenciar bloqueios"})]})]}),r.jsxs(B1,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(H1,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(Oh,{type:"button",$active:Wt==="ALL",onClick:()=>Vt("ALL"),children:["Todas (",d.length,")"]}),Eh.map(nt=>r.jsx(Oh,{type:"button",$active:Wt===nt.id,onClick:()=>Vt(nt.id),children:nt.id==="SYSTEM"?"Sistema":nt.label},nt.id))]}),E.map(nt=>r.jsxs(U1,{children:[r.jsxs(W1,{children:[r.jsx("span",{children:nt.label}),r.jsx("span",{className:"grp-count",children:nt.items.length})]}),r.jsx(V1,{children:nt.items.map(Ft=>{const Ps=Ft.permittedForCurrentUser,Cr=ie===Ft.code,Ms=Hi(Ft),go=Ms.Icon,$r=Ft.riskLevel==="MEDIUM"||Ft.riskLevel==="HIGH";return r.jsxs(G1,{type:"button",$risk:Ft.riskLevel,disabled:!Ps||Cr,onClick:()=>Vn(Ft),title:ge(Ft.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(go,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:Ms.label}),r.jsx("span",{className:"act-sub",children:Ms.subtitle})]}),r.jsx("span",{className:"act-trail",children:Ps?Cr?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[$r&&r.jsx("span",{className:"act-risk-pill",children:G0[Ft.riskLevel]||Ft.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(cd,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},Ft.code)})})]},nt.id))]})})(),!Je&&at==="CHAT"&&U&&r.jsx(K1,{children:l.length===0?r.jsxs(Y1,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(E=>{const W=E.direction==="SERVER_TO_CLIENT",be=E.created_at?new Date(E.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(Q1,{$fromTi:W,children:r.jsxs(X1,{$fromTi:W,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:ge(E.sender)}),be&&r.jsx("span",{className:"cb-time",children:be})]}),r.jsx("div",{children:ge(E.message)}),W&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(E.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(Qy,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(Is,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},E.id)})})]}),!Je&&at==="DIAG"&&r.jsx(zu,{children:r.jsxs(L1,{type:"button",onClick:kr,disabled:me,children:[r.jsx(Ol,{size:14}),r.jsx("span",{children:me?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!Je&&at==="ACTIONS"&&(()=>{const E=os[0]||null,W=yr||(E?{taskId:E.task_id,taskCode:E.task_code,title:Hi({code:E.task_code,title:E.task_code}).label,status:E.status||"COMPLETED",summary:ge(E.output_summary||"Execução registrada no histórico."),timestamp:new Date(E.completed_at||E.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(Ee=>Ee.code===E.task_code)||null}:null),be=W?Dh(W.status):null,Te=W&&(W.status==="RUNNING"||W.status==="DISPATCHED"||W.status==="PENDING");return r.jsx(zu,{children:r.jsxs(q1,{$tone:be?be.color:he.colors.textMuted,$pulsing:!!Te,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:W?`Última ação: ${W.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:W?`${be.label} · ${W.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),W&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>Nt(W),children:"Ver retorno"})]})})})(),!Je&&at==="CHAT"&&U&&r.jsx(zu,{children:(p==null?void 0:p.role)!=="VIEWER"?r.jsxs(J1,{onSubmit:Nr,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:Ae,onChange:E=>z(E.target.value)}),r.jsxs("button",{type:"submit",disabled:tt||!Ae.trim(),children:[r.jsx(By,{size:13}),r.jsx("span",{children:"Enviar"})]})]}):r.jsx("div",{style:{fontSize:"0.74rem",color:he.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(We==null?void 0:We.open)&&r.jsx(Ui,{onClick:()=>en(null),children:r.jsxs(Wi,{onClick:E=>E.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(Vi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Gi,{$tone:"brand",children:r.jsx($s,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ge(te.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:te.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Qr,{type:"button",onClick:()=>en(null),"aria-label":"Fechar",children:r.jsx(ts,{size:15})})})]}),We.loading&&r.jsxs(Fh,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(Is,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),We.error&&r.jsx(Uo,{$tone:"danger",children:We.error}),!We.loading&&We.printers.length>0&&r.jsx(nb,{children:We.printers.map(E=>{const W=E.id===We.selectedId;return r.jsxs(rb,{$selected:W,$source:E.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:W,onChange:()=>en(be=>be&&{...be,selectedId:E.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx($s,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:E.name}),r.jsx("span",{className:"pr-tag",children:E.source==="NETWORK"?"Rede":E.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[E.ip_address,E.model?` · ${E.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:W&&r.jsx(er,{size:11,strokeWidth:2.4})})]},E.id)})}),r.jsxs(Wo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(xn,{type:"button",onClick:()=>en(null),children:"Cancelar"}),r.jsx(xn,{type:"button",$variant:"primary",disabled:!We.selectedId,onClick:Fr,children:"Instalar impressora"})]})]})]})}),Hn.open&&r.jsx(Ui,{onClick:()=>bn({open:!1,task:null}),children:r.jsxs(Wi,{onClick:E=>E.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[r.jsxs(Vi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Gi,{$tone:"danger",children:r.jsx(_s,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Requer confirmação"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Qr,{type:"button",onClick:()=>bn({open:!1,task:null}),"aria-label":"Fechar",children:r.jsx(ts,{size:15})})})]}),r.jsxs(Fu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ge(te.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:te.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),r.jsx(Uo,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(Wo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(xn,{type:"button",onClick:()=>bn({open:!1,task:null}),children:"Cancelar"}),r.jsxs(xn,{type:"button",$variant:"danger",onClick:Ke,children:[r.jsx(_s,{size:13}),r.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),He&&(()=>{const W=Hi({code:He.taskCode,title:He.title}).Icon,be=Dh(He.status),Te=sb(He.summary),Ee=He.status==="RUNNING"||He.status==="DISPATCHED"||He.status==="PENDING",Me=He.status==="FAILED"||He.status==="EXPIRED",ct=Me?"error":Ee?"active":"done",At=Me?"error":Ee?"pending":"done";return r.jsx(Ui,{onClick:Ze,children:r.jsxs(Wi,{onClick:pt=>pt.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${He.title}`,children:[r.jsxs(Vi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Gi,{$tone:be.tone==="danger"?"danger":be.tone==="warning"?"warning":"brand",children:r.jsx(W,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:He.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ge(te.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:te.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:He.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(Ah,{$color:be.color,$bgColor:be.bg,children:[r.jsx("span",{className:"dot"}),be.label]}),r.jsx(Qr,{type:"button",onClick:Ze,"aria-label":"Fechar",children:r.jsx(ts,{size:15})})]})]}),r.jsxs(Z1,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Ou,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(er,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Ou,{$state:ct,children:[r.jsx("span",{className:"st-mark",children:ct==="done"?r.jsx(er,{size:10,strokeWidth:2.5}):ct==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:ct==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Ou,{$state:At,children:[r.jsx("span",{className:"st-mark",children:At==="done"?r.jsx(er,{size:10,strokeWidth:2.5}):At==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:At==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Te.structured?r.jsx(eb,{children:Te.items.map((pt,Xe)=>r.jsxs(tb,{children:[r.jsx("dt",{children:pt.label}),r.jsx("dd",{children:pt.value})]},Xe))}):r.jsxs(Fh,{$tone:be.tone==="danger"?"danger":be.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Me?r.jsx(uo,{size:16}):Ee?r.jsx(Is,{size:16}):r.jsx(er,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:be.lead}),r.jsx("span",{className:"on-msg",children:Te.message})]})]}),r.jsxs(Wo,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(xn,{type:"button",$variant:"ghost",$copied:_t==="report",onClick:()=>Rn("report",Te.message),title:"Copiar saída completa da tarefa",children:[_t==="report"?r.jsx(er,{size:13}):r.jsx(Xo,{size:13}),r.jsx("span",{children:_t==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[He.taskRef&&!Ee&&r.jsxs(xn,{type:"button",onClick:()=>wn(He.taskRef,He.paramsRef||{}),children:[r.jsx(Ol,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(xn,{type:"button",$variant:"primary",onClick:Ze,children:"Fechar"})]})]})]})})})(),pn&&r.jsx(Ui,{onClick:()=>fn(!1),children:r.jsxs(Wi,{onClick:E=>E.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(Vi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Gi,{$tone:"danger",children:r.jsx(Ll,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover equipamento do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação permanente"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Registrada na auditoria"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Qr,{type:"button",onClick:()=>fn(!1),"aria-label":"Fechar",children:r.jsx(ts,{size:15})})})]}),r.jsxs(Fu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ge(te.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:te.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:ge(te.sector_name||"N/D")})]})]}),r.jsx(Uo,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),r.jsxs(Wo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(xn,{type:"button",onClick:()=>fn(!1),children:"Cancelar"}),r.jsx(xn,{type:"button",$variant:"danger",onClick:async()=>{fn(!1),ue&&await ue(te.id)},children:"Confirmar remoção"})]})]})]})}),le.open&&r.jsx(Ui,{onClick:()=>!le.busy&&!le.ending&&oe(E=>({...E,open:!1})),children:r.jsxs(Wi,{onClick:E=>E.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(Vi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Gi,{$tone:"brand",children:r.jsx(Bi,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:le.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ge(te.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",hl(((Pn=le.connection)==null?void 0:Pn.rustdesk_id)||(Z==null?void 0:Z.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Qr,{type:"button",onClick:()=>oe(E=>({...E,open:!1})),"aria-label":"Fechar",children:r.jsx(ts,{size:15})})})]}),le.error&&r.jsx(Uo,{$tone:"danger",children:le.error}),le.step==="CONFIRM"?r.jsxs("form",{onSubmit:Rs,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(Fu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ge(te.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:hl(Z==null?void 0:Z.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(Z==null?void 0:Z.server_host)||"Self-Hosted"})]})]}),r.jsxs(O1,{children:[r.jsx("label",{htmlFor:"remote-session-reason",children:(Z==null?void 0:Z.require_session_reason)!==!1?"Motivo ou nº do chamado * (obrigatório — mín. 5 caracteres)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),r.jsx("input",{id:"remote-session-reason",type:"text",maxLength:255,required:(Z==null?void 0:Z.require_session_reason)!==!1,minLength:(Z==null?void 0:Z.require_session_reason)!==!1?5:void 0,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:le.reason,onChange:E=>oe(W=>({...W,reason:E.target.value,error:""}))})]}),r.jsx(Uo,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(Wo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(xn,{type:"button",disabled:le.busy,onClick:()=>oe(E=>({...E,open:!1})),children:"Cancelar"}),r.jsx(xn,{type:"submit",$variant:"primary",disabled:le.busy||(Z==null?void 0:Z.require_session_reason)!==!1&&le.reason.trim().length<5,"data-remote-confirm-connect":"true",children:le.busy?"Abrindo sessão...":"Conectar agora"})]})]})]}):r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Uo,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(D1,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((nn=le.connection)==null?void 0:nn.launch_uri)||"#","data-remote-launch-uri":((_r=le.connection)==null?void 0:_r.launch_uri)||"",children:[r.jsx(Bi,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((Dr=le.connection)==null?void 0:Dr.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(F1,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:hl((Ts=le.connection)==null?void 0:Ts.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((Er=le.connection)==null?void 0:Er.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(Gy,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:le.showPassword?((sr=le.connection)==null?void 0:sr.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(xn,{type:"button",onClick:()=>oe(E=>({...E,showPassword:!E.showPassword})),children:[le.showPassword?r.jsx(Jm,{size:13}):r.jsx(Xm,{size:13}),r.jsx("span",{children:le.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(xn,{type:"button",$copied:le.copiedPass,onClick:()=>{var E,W;(E=le.connection)!=null&&E.session_password&&((W=navigator.clipboard)==null||W.writeText(le.connection.session_password).catch(()=>{}),oe(be=>({...be,copiedPass:!0})),setTimeout(()=>oe(be=>({...be,copiedPass:!1})),1800))},children:[le.copiedPass?r.jsx(er,{size:13}):r.jsx(Xo,{size:13}),r.jsx("span",{children:le.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(Wo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:he.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(xn,{type:"button",disabled:le.ending,onClick:()=>oe(E=>({...E,open:!1})),children:"Manter aberta"}),r.jsxs(xn,{type:"button",$variant:"danger",disabled:le.ending,"data-remote-end-session":"true",onClick:()=>{var E;return As((E=le.session)==null?void 0:E.session_uuid)},children:[r.jsx(_s,{size:13}),r.jsx("span",{children:le.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const Bh={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},Hh={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},Uh={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function ab(e,s=15){switch(e){case"PRINTER":return r.jsx($s,{size:s});case"SWITCH":return r.jsx(Rd,{size:s});case"ROUTER":case"ACCESS_POINT":return r.jsx(Zm,{size:s});case"UPS":return r.jsx(_s,{size:s});default:return r.jsx(ei,{size:s})}}function lb(e){if(e==null||Number.isNaN(Number(e)))return"—";const s=Math.max(0,Math.floor(Number(e))),i=Math.floor(s/86400),l=Math.floor(s%86400/3600),d=Math.floor(s%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const cb=N.div`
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
`,Wh=N.span`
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
`,Jr=N.section`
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
`,Vh=N.div`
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
`,Zr=N.button`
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
`,ml=N.div`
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
`,Gh=N.div`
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
`;function Nb({token:e,deviceId:s,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:p,onDeletedDevice:h,onUpdatedDevice:x,onOpenUnitInMap:y,onOpenProbeMachine:F}){var pe,le,oe,me,ye,Ae;const[C,D]=w.useState(null),[M,Q]=w.useState(30),[re,ne]=w.useState(!0),[H,U]=w.useState(!1),[_,I]=w.useState(!1),[ue,q]=w.useState(null),fe=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ie=(i==null?void 0:i.role)==="ADMIN_N2",we=w.useCallback(async()=>{if(!(!e||!s))try{const z=await ze.getNetworkDeviceDetail(e,s,M);D(z)}catch(z){q({tone:"danger",text:z.message||"Falha ao carregar ativo de rede."})}finally{ne(!1)}},[e,s,M]);if(w.useEffect(()=>{ne(!0),q(null),we()},[we,l]),!s)return null;const g=(C==null?void 0:C.device)||null,De=(C==null?void 0:C.snapshots)||[],Z=(C==null?void 0:C.alerts)||[],xe=(C==null?void 0:C.unit_probe)||null,G=(C==null?void 0:C.print_audit)||null,se=(g==null?void 0:g.metrics)||{},Ie=Bh[g==null?void 0:g.device_type]||Bh.OTHER,Re=g!=null&&g.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:Hh[g==null?void 0:g.health_status]||Hh.UNKNOWN,_e=()=>{var tt;const z=(g==null?void 0:g.ip_address)||(g==null?void 0:g.hostname);z&&((tt=navigator.clipboard)==null||tt.writeText(z).catch(()=>{}),I(!0),setTimeout(()=>I(!1),1800))},R=async()=>{var z;if(!(!g||H)){U(!0),q(null);try{const tt=await ze.probeNetworkDeviceNow(e,g.id);q({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((z=tt.probe_machine)==null?void 0:z.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(tt){q({tone:"danger",text:tt.message})}finally{U(!1)}}},B=async()=>{if(!(!g||H)){U(!0),q(null);try{const z=!g.maintenance_mode,tt=await ze.updateNetworkDevice(e,g.id,{maintenance_mode:z});q({tone:"ok",text:z?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),x==null||x(tt.device),await we()}catch(z){q({tone:"danger",text:z.message})}finally{U(!1)}}},K=async z=>{try{await ze.acknowledgeNetworkAlert(e,z),await we()}catch(tt){q({tone:"danger",text:tt.message})}},v=async(z,tt)=>{if(!(!fe||H||!z)){U(!0),q(null);try{await ze.dispatchAuthorizedTask(e,{machineId:z,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(g==null?void 0:g.name)||(g==null?void 0:g.ip_address)})`}),q({tone:"ok",text:`Reinício do Spooler enviado para ${tt||"a estação"}. A fila deve normalizar em instantes.`})}catch(Qe){q({tone:"danger",text:Qe.message||"Falha ao reiniciar spooler."})}finally{U(!1)}}},L=async()=>{if(!(!g||!ie||H)&&window.confirm(`Remover "${g.name}" (${g.ip_address||g.hostname||"sem IP"}) do monitoramento?`)){U(!0);try{await ze.deleteNetworkDevice(e,g.id),h==null||h(g.id),d==null||d()}catch(z){q({tone:"danger",text:z.message}),U(!1)}}},ke=Math.max(20,...De.map(z=>z.latency_ms!==null&&z.latency_ms!==void 0?Number(z.latency_ms):0));return r.jsx(cb,{onClick:d,"data-network-drawer":"true",children:r.jsxs(ub,{onClick:z=>z.stopPropagation(),children:[r.jsxs(db,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[ab(g==null?void 0:g.device_type,13),Ie.label,g!=null&&g.unit_name?` · ${g.unit_name}`:""]}),r.jsx("h2",{children:(g==null?void 0:g.name)||(re?"Carregando ativo...":"Ativo de Rede")}),g&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Wh,{$bg:Re.bg,$fg:Re.fg,$dot:Re.dot,children:[r.jsx("span",{className:"dot"}),Re.label]}),r.jsxs(hb,{type:"button",onClick:_e,title:g.ip_address?"Copiar endereço IP":"Copiar hostname",children:[g.ip_address||g.hostname||"Aguardando DHCP",_?r.jsx(er,{size:12}):r.jsx(Xo,{size:12})]}),g.hostname&&g.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:g.hostname}),g.sector_name&&r.jsx("span",{children:g.sector_name})]})]}),r.jsx(pb,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:r.jsx(ts,{size:16})})]}),r.jsxs(fb,{children:[re&&!g&&r.jsx(ml,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ue&&r.jsx(ml,{$tone:ue.tone,children:ue.text}),g&&r.jsxs(r.Fragment,{children:[g.status_reason&&g.health_status!=="ONLINE"&&r.jsxs(ml,{$tone:g.health_status==="OFFLINE"||g.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",g.status_reason]}),r.jsxs(mb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:g.latency_ms!==null&&g.latency_ms!==void 0?`${g.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:g.packet_loss_pct!==null&&g.packet_loss_pct!==void 0?`${g.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:lb(g.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:se.snmp_ok?"Ativo":se.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(Jr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Fl,{size:14})," Ações operacionais"]}),(xe==null?void 0:xe.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:xe.elected_machine.hostname}),xe.failover_active?" (failover)":""]})]}),r.jsxs(bb,{children:[fe&&r.jsxs(Zr,{type:"button",$variant:"primary",onClick:R,disabled:H,children:[r.jsx(Ol,{size:14})," Testar agora"]}),(xe==null?void 0:xe.elected_machine)&&F&&r.jsxs(Zr,{type:"button",onClick:()=>F(xe.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(ia,{size:14}),xe.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),g.management_url&&r.jsx(Zr,{type:"button",onClick:()=>window.open(g.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),g.sector_id&&y&&r.jsxs(Zr,{type:"button",onClick:()=>{y(g.unit_id,g.id),d==null||d()},children:[r.jsx(Dl,{size:14})," Ver no Mapa 3D"]}),fe&&r.jsx(Zr,{type:"button",onClick:B,disabled:H,children:g.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),fe&&p&&r.jsxs(Zr,{type:"button",onClick:()=>p(g),children:[r.jsx(Rl,{size:14})," Editar"]}),ie&&r.jsxs(Zr,{type:"button",$variant:"danger",onClick:L,disabled:H,children:[r.jsx(Ll,{size:14})," Excluir"]})]})]}),g.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(Jr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx($s,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[se.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:se.printer_status}),se.page_count!==null&&se.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(se.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(se.printer_errors)&&se.printer_errors.length>0&&r.jsxs(ml,{$tone:"danger",children:[r.jsx(uo,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",se.printer_errors.join(" · ")]}),Array.isArray(se.toners)&&se.toners.length>0?se.toners.map((z,tt)=>{const Qe=z.level_pct,wt=Qe!==null&&Qe<=Number(g.toner_crit_pct??5),qe=Qe!==null&&!wt&&Qe<=Number(g.toner_warn_pct??15),He=z.color&&z.color.startsWith("#")?z.color:Uh[z.color]||Uh.black;return r.jsxs(Vh,{$color:He,$warn:qe,$crit:wt,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:z.name}),r.jsx("span",{className:"t-pct",children:Qe!==null?`${Qe}%`:z.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Qe!==null?Qe:100}%`}})})]},`${z.name}-${tt}`)}):r.jsx("span",{className:"sec-sub",children:se.snmp_ok||se.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(Jr,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Is,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((pe=G==null?void 0:G.live_queue)==null?void 0:pe.length)||0," na fila das estações",(G==null?void 0:G.ipp_queued_count)!==null&&(G==null?void 0:G.ipp_queued_count)!==void 0?` · ${G.ipp_queued_count} na impressora (IPP)`:""]})]}),G!=null&&G.live_queue&&G.live_queue.length>0?G.live_queue.map(z=>r.jsxs(kb,{$err:!!z.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[z.user_name," · ",z.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[z.job_status,z.pages_total>0?` · ${z.pages_printed}/${z.pages_total} pág(s)`:""]})]}),fe&&z.machine_id&&r.jsx(Zr,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:H,onClick:()=>v(z.machine_id,z.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${z.machine_id}-${z.spooler_job_id}-${z.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(Jr,{"data-printer-audit":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ei,{size:14})," Impressões auditadas (por quem)"]}),r.jsx(wb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(z=>r.jsx("button",{type:"button",className:M===z.d?"active":"",onClick:()=>Q(z.d),children:z.label},z.d))})]}),r.jsxs(Sb,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((le=G==null?void 0:G.totals)==null?void 0:le.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs (",M,"d)"]}),r.jsx("span",{className:"mk-val",children:((oe=G==null?void 0:G.totals)==null?void 0:oe.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((me=G==null?void 0:G.totals)==null?void 0:me.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((ye=G==null?void 0:G.totals)==null?void 0:ye.errors_period)||0)>0?"#C81E1E":void 0},children:((Ae=G==null?void 0:G.totals)==null?void 0:Ae.errors_period)??0})]})]}),G!=null&&G.by_user&&G.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(jb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:G.by_user.slice(0,8).map(z=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:z.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(z.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:z.jobs_count}),r.jsx("td",{className:"num",children:z.pages_total})]},z.user_name))})]}),G.recent_jobs&&G.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),G.recent_jobs.slice(0,6).map(z=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:z.user_name})," · ",z.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:z.status==="ERROR"?"#C81E1E":"#334155"},children:[z.status==="ERROR"?"Erro":`${z.pages} pág`," ·"," ",new Date(z.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},z.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(g.device_type==="SWITCH"||g.device_type==="ROUTER"||g.device_type==="ACCESS_POINT")&&r.jsxs(Jr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Rd,{size:14})," Interfaces & Portas"]}),se.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:se.ports_up??0})," / ",se.ports_total," UP"]}):null]}),Array.isArray(se.ports)&&se.ports.length>0?r.jsx(gb,{children:se.ports.map(z=>r.jsxs(xb,{$up:z.status==="UP",title:`${z.name} — ${z.status}${z.speed_mbps?` (${z.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",z.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:z.name}),r.jsx("span",{className:"p-spd",children:z.status==="UP"?z.speed_mbps>=1e3?`${(z.speed_mbps/1e3).toFixed(0)} Gbps`:z.speed_mbps?`${z.speed_mbps} Mbps`:"UP":"DOWN"})]},`${z.index}-${z.name}`))}):r.jsx("span",{className:"sec-sub",children:se.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),g.device_type==="UPS"&&r.jsxs(Jr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(_s,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Wh,{$bg:se.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:se.on_battery?"#991B1B":"#166534",$dot:se.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),se.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(Vh,{$color:se.battery_pct!==null&&se.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:se.battery_pct!==null&&se.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:se.battery_pct!==null&&se.battery_pct!==void 0?`${se.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${se.battery_pct??0}%`}})})]}),r.jsxs(Gh,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:se.input_voltage!==null&&se.input_voltage!==void 0?`${se.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:se.output_load_pct!==null&&se.output_load_pct!==void 0?`${se.output_load_pct}%`:"—"})]})]}),De.length>0&&r.jsxs(Jr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Is,{size:14})," Últimas ",De.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(yb,{children:De.map((z,tt)=>{const Qe=z.health_status==="OFFLINE"||z.health_status==="CRITICAL",wt=z.health_status==="WARNING",qe=Qe?100:Math.max(18,Math.min(100,Math.round((z.latency_ms||3)/ke*100))),He=Qe?"#C81E1E":wt?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${qe}%`,background:He},title:`${z.health_status} · ${z.latency_ms!==null?`${z.latency_ms}ms`:"sem resposta"}`},z.id||tt)})})]}),Z.length>0&&r.jsxs(Jr,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(uo,{size:14})," Histórico de alertas (",Z.length,")"]})}),Z.slice(0,6).map(z=>r.jsxs(vb,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:z.message}),r.jsxs("div",{className:"a-meta",children:[z.status," · ",z.alert_type,z.acknowledged_by?` · Reconhecido por ${z.acknowledged_by}`:""]})]}),z.status==="OPEN"&&fe&&r.jsxs(Zr,{type:"button",onClick:()=>K(z.id),children:[r.jsx(Yy,{size:13})," Reconhecer"]})]},z.id))]}),r.jsxs(Jr,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(Gh,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:g.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:g.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:g.hostname||g.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:g.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:g.hostname&&g.mac_address?"Automático (Hostname/DNS + MAC)":g.hostname?"Automático (Hostname/DNS)":g.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(se.open_ports)&&se.open_ports.length>0?se.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:g.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[g.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:g.last_checked_at?`${new Date(g.last_checked_at).toLocaleString("pt-BR")} (${g.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const Jo="__NO_NEIGHBORHOOD__",_b=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],qh={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function lo(e){return ge(String((e==null?void 0:e.neighborhood)||"").trim())}function ti(e){return lo(e)||Jo}function gl(e){return e===Jo?"Sem bairro":e}function Kh(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const Eb=da`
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
    background: ${({$dotColor:e})=>e||vt.CRITICAL.accent};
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
`,Yh=N.button`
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
  animation: ${Eb} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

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
`,Qh=N.button`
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
    background: ${vt.CRITICAL.accent};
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
    color: ${vt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${vt.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${na};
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
`;function Db({units:e=[],selectedUnitId:s=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Ie,Re,_e;const[p,h]=w.useState(!1),[x,y]=w.useState(""),[F,C]=w.useState(0),D=w.useRef(null),M=w.useRef(null),Q=w.useMemo(()=>e.find(R=>Number(R.id)===Number(s))||e[0]||null,[e,s]),re=w.useMemo(()=>{var B,K;const R=new Map;for(const v of e){const L=ti(v),ke=R.get(L)||{key:L,label:gl(L),count:0,criticalCount:0,totalMachines:0};ke.count+=1,ke.criticalCount+=Number(((B=v.summary)==null?void 0:B.CRITICAL)||0),ke.totalMachines+=Number(((K=v.summary)==null?void 0:K.total)||0),R.set(L,ke)}return[...R.values()].sort((v,L)=>v.key===Jo?1:L.key===Jo?-1:v.label.localeCompare(L.label,"pt-BR"))},[e]),ne=w.useMemo(()=>i==="ALL"?"ALL":re.some(R=>R.key===i)?i:"ALL",[i,re]),H=w.useMemo(()=>ne==="ALL"?e:e.filter(R=>ti(R)===ne),[e,ne]),U=w.useMemo(()=>{const R=Kh(x.trim());return R?H.filter(B=>Kh(`${ge(B.name)} ${B.code||""} ${lo(B)} ${qh[B.unit_type]||B.unit_type||""}`).includes(R)):H},[H,x]),_=w.useMemo(()=>{if(!(ne==="ALL"&&!x.trim()&&re.length>1))return[{key:"FLAT",label:null,items:U}];const B=new Map;for(const K of U){const v=ti(K);B.has(v)||B.set(v,{key:v,label:gl(v),items:[]}),B.get(v).items.push(K)}return[...B.values()].sort((K,v)=>K.key===Jo?1:v.key===Jo?-1:K.label.localeCompare(v.label,"pt-BR"))},[U,ne,x,re.length]),I=w.useMemo(()=>_.flatMap(R=>R.items),[_]);w.useEffect(()=>{if(!p)return;const R=B=>{D.current&&!D.current.contains(B.target)&&h(!1)};return document.addEventListener("mousedown",R),()=>document.removeEventListener("mousedown",R)},[p]),w.useEffect(()=>{const R=B=>{var K,v;if((B.ctrlKey||B.metaKey)&&B.key.toLowerCase()==="k"){const L=String(((K=document.activeElement)==null?void 0:K.tagName)||"").toLowerCase();if(!!((v=document.activeElement)!=null&&v.closest('[role="dialog"]'))&&(L==="input"||L==="textarea"||L==="select"))return;B.preventDefault(),h(pe=>!pe)}else B.key==="Escape"&&p&&h(!1)};return window.addEventListener("keydown",R),()=>window.removeEventListener("keydown",R)},[p]),w.useEffect(()=>{if(p){const R=I.findIndex(B=>Number(B.id)===Number(s));C(R>=0?R:0),setTimeout(()=>{var B;return(B=M.current)==null?void 0:B.focus()},20)}else y("")},[p]),w.useEffect(()=>{C(0)},[ne,x]);const ue=R=>{R&&(d&&d(R.id),h(!1))},q=R=>{if(H.length<=1)return;const B=H.findIndex(v=>Number(v.id)===Number(s)),K=B<0?0:(B+R+H.length)%H.length;d&&d(H[K].id)},fe=R=>{if(R.key==="ArrowDown")R.preventDefault(),I.length>0&&C(B=>(B+1)%I.length);else if(R.key==="ArrowUp")R.preventDefault(),I.length>0&&C(B=>(B-1+I.length)%I.length);else if(R.key==="Enter"){R.preventDefault();const B=I[F];B&&ue(B)}else R.key==="Escape"&&(R.preventDefault(),h(!1))},ie=ne!=="ALL"?gl(ne):lo(Q)||"Todas",we=ge((Q==null?void 0:Q.name)||"Selecionar unidade"),g=Number(((Ie=Q==null?void 0:Q.summary)==null?void 0:Ie.total)||0),De=Number(((Re=Q==null?void 0:Q.summary)==null?void 0:Re.CRITICAL)||0)>0,Z=Number(((_e=Q==null?void 0:Q.summary)==null?void 0:_e.OFFLINE_24H)||0)>0,xe=De?vt.CRITICAL.accent:Z?vt.OFFLINE_24H.accent:null,G=H.findIndex(R=>Number(R.id)===Number(s)),se=ne==="ALL"?"todas as unidades":`bairro ${gl(ne)}`;return r.jsxs(Cb,{ref:D,"data-unit-picker":"root",children:[r.jsxs($b,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:ne!=="ALL",$dotColor:xe,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${we} · ${ie} (${g} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h(R=>!R),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(Dl,{size:12}),r.jsx("span",{children:ie})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:we}),r.jsx("span",{className:"p-cnt",children:g}),xe&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(Al,{size:13})})]}),H.length>1&&r.jsxs(Ib,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(Yh,{type:"button","data-unit-picker":"prev",onClick:()=>q(-1),title:`Unidade anterior em ${se} (${G>=0?`${G+1}/${H.length}`:H.length})`,"aria-label":`Unidade anterior em ${se}`,children:r.jsx(Id,{size:13})}),r.jsx(Yh,{type:"button","data-unit-picker":"next",onClick:()=>q(1),title:`Próxima unidade em ${se} (${G>=0?`${G+1}/${H.length}`:H.length})`,"aria-label":`Próxima unidade em ${se}`,children:r.jsx(cd,{size:13})})]}),p&&r.jsxs(Rb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(Ab,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(Qm,{size:14})}),r.jsx("input",{ref:M,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:x,onChange:R=>y(R.target.value),onKeyDown:fe}),x&&r.jsx(Tb,{type:"button",onClick:()=>y(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(ts,{size:13})})]}),r.jsxs(Pb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(Qh,{type:"button",role:"tab","aria-selected":ne==="ALL","data-neighborhood-chip":"ALL",$active:ne==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),re.map(R=>{const B=ne===R.key;return r.jsxs(Qh,{type:"button",role:"tab","aria-selected":B,"data-neighborhood-chip":R.key,$active:B,onClick:()=>l&&l(B?"ALL":R.key),title:`${R.label}: ${R.count} ${R.count===1?"unidade":"unidades"} (${R.totalMachines} PCs)`,children:[R.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:R.label}),r.jsx("span",{className:"n-cnt",children:R.count})]},R.key)})]}),r.jsx(Mb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:I.length===0?r.jsxs(Ob,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{y(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):_.map(R=>r.jsxs(Ut.Fragment,{children:[R.label&&r.jsxs(zb,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(Dl,{size:11}),r.jsx("span",{children:R.label})]}),r.jsxs("span",{className:"g-cnt",children:[R.items.length," ",R.items.length===1?"unidade":"unidades"]})]}),R.items.map(B=>{var z,tt,Qe,wt;const K=I.findIndex(qe=>Number(qe.id)===Number(B.id)),v=Number(B.id)===Number(s),L=K===F,ke=ge(B.name),pe=lo(B),le=qh[B.unit_type]||B.unit_type||"USF",oe=Number(((z=B.summary)==null?void 0:z.total)||0),me=Number(((tt=B.summary)==null?void 0:tt.CRITICAL)||0),ye=Number(((Qe=B.summary)==null?void 0:Qe.OFFLINE_24H)||0),Ae=Number(((wt=B.summary)==null?void 0:wt.pending_messages)||0);return r.jsxs(Lb,{type:"button",role:"option","aria-selected":v,"data-unit-option":B.id,$selected:v,$highlighted:L,onMouseEnter:()=>C(K),onClick:()=>ue(B),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:ke})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:le}),B.code&&r.jsxs("span",{children:["· ",B.code]}),!R.label&&pe&&r.jsxs("span",{children:["· ",pe]})]})]}),r.jsxs("div",{className:"u-right",children:[me>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${me} em estado crítico`,children:["● ",me]}),ye>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${ye} offline há mais de 24h`,children:[r.jsx(Is,{size:10}),ye]}),Ae>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${Ae} mensagem(ns) pendente(s)`,children:[r.jsx(oo,{size:10}),Ae]}),r.jsxs("span",{className:"u-pcs",children:[oe," ",oe===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:v&&r.jsx(er,{size:13,strokeWidth:2.4})})]})]},B.id)})]},R.key))}),r.jsxs(Fb,{children:[r.jsxs("span",{children:[I.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",re.length," ",re.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Bb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Du=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Hb=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function Xh(e,s="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||s}function Jh(e,s=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(s||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const Ub=N.div`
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
`,Zh=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,Vo=N.button`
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
`,Go=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,yn=N.div`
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
`,Kb=N.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,Yb=N.button`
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
`,Bu=N.label`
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
`,Ki=N.div`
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
`,em=N.button`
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
`;function Zb({isOpen:e,initialMode:s="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:p=[],onClose:h,onCreateUnit:x,onUpdateUnit:y,onDeleteUnit:F,onCreateSector:C,onUpdateSector:D,onDeleteSector:M,onApplyCorporateTemplate:Q=null,onReorganizeUnitLayout:re=null,defaultFloorLevel:ne=1}){var In;const[H,U]=w.useState(s),[_,I]=w.useState(!1),[ue,q]=w.useState(""),[fe,ie]=w.useState(""),[we,g]=w.useState(""),[De,Z]=w.useState(!1),[xe,G]=w.useState("USF"),[se,Ie]=w.useState(""),[Re,_e]=w.useState(""),[R,B]=w.useState(!0),[K,v]=w.useState(""),L=w.useMemo(()=>{const V=new Set(_b);for(const Ze of i){const Ve=lo(Ze);Ve&&V.add(Ve)}return[...V].sort((Ze,Ve)=>Ze.localeCompare(Ve,"pt-BR"))},[i]),[ke,pe]=w.useState(""),[le,oe]=w.useState(""),[me,ye]=w.useState(!1),[Ae,z]=w.useState("CONS"),[tt,Qe]=w.useState(1),[wt,qe]=w.useState(!0),[He,Nt]=w.useState(!0),[yr,cn]=w.useState(!1),[Wt,Vt]=w.useState(""),[Je,Jt]=w.useState(""),[at,Gt]=w.useState("9"),[un,dn]=w.useState("5"),[_t,Zt]=w.useState(""),qt=w.useMemo(()=>i.filter(V=>Number(V.id)!==Number(l==null?void 0:l.id)),[i,l]),Ot=w.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(V=>Number(V.id)!==Number(d==null?void 0:d.id)),[l,d]),We=w.useMemo(()=>d?p.filter(V=>Number(V.sector_id)===Number(d.id)).length:0,[p,d]),en=Number(((In=l==null?void 0:l.summary)==null?void 0:In.total)??p.length??0),Hn=l==null?void 0:l.id,bn=d==null?void 0:d.id;if(w.useEffect(()=>{var V,Ze;e&&(U(s),q(""),I(!1),s==="CREATE_UNIT"?(ie(""),g(""),Z(!1),G("USF"),Ie(""),_e(""),B(!0)):s==="EDIT_UNIT"&&l?(ie(ge(l.name||"")),g(l.code||""),Z(!0),G(l.unit_type||"USF"),Ie(lo(l)),_e(ge(l.address||""))):s==="DELETE_UNIT"?v((V=qt[0])!=null&&V.id?String(qt[0].id):""):s==="CREATE_SECTOR"?(pe(""),oe(""),ye(!1),z((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Qe(Math.max(1,Number(ne||1))),qe(!0),Nt(!0),cn(!1),Vt(""),Jt(""),Gt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),dn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):s==="EDIT_SECTOR"&&d?(pe(ge(d.name||"")),oe(d.code||""),ye(!0),z(Jh(d,l==null?void 0:l.unit_type)),Qe(Math.max(1,Number(d.floor_level||1))),qe(!1),cn(!1),Vt(String(d.bounds_x??0)),Jt(String(d.bounds_z??0)),Gt(String(d.width_3d??9)),dn(String(d.depth_3d??5))):s==="DELETE_SECTOR"&&Zt((Ze=Ot[0])!=null&&Ze.id?String(Ot[0].id):""))},[e,s,Hn,bn]),!e)return null;const pn=V=>{var Ze,Ve;q(""),U(V),V==="CREATE_UNIT"?(ie(""),g(""),Z(!1),G("USF"),Ie(""),_e(""),B(!0)):V==="EDIT_UNIT"&&l?(ie(ge(l.name||"")),g(l.code||""),Z(!0),G(l.unit_type||"USF"),Ie(lo(l)),_e(ge(l.address||""))):V==="DELETE_UNIT"?v((Ze=qt[0])!=null&&Ze.id?String(qt[0].id):""):V==="CREATE_SECTOR"?(pe(""),oe(""),ye(!1),z((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Qe(Math.max(1,Number(ne||1))),qe(!0),Nt(!0),cn(!1),Vt(""),Jt(""),Gt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),dn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):V==="EDIT_SECTOR"&&d?(pe(ge(d.name||"")),oe(d.code||""),ye(!0),z(Jh(d,l==null?void 0:l.unit_type)),Qe(Math.max(1,Number(d.floor_level||1))),qe(!1),cn(!1),Vt(String(d.bounds_x??0)),Jt(String(d.bounds_z??0)),Gt(String(d.width_3d??9)),dn(String(d.depth_3d??5))):V==="DELETE_SECTOR"&&Zt((Ve=Ot[0])!=null&&Ve.id?String(Ot[0].id):"")},fn=async V=>{V.preventDefault(),q(""),I(!0);try{H==="CREATE_UNIT"?await x({name:fe,code:we,unit_type:xe,neighborhood:se,address:Re,create_default_sectors:R,corporate_template:xe==="SEDE"?R:!1}):H==="EDIT_UNIT"&&l?await y(l.id,{name:fe,code:we,unit_type:xe,neighborhood:se,address:Re}):H==="DELETE_UNIT"&&l?await F(l.id,{target_unit_id:K?Number(K):void 0}):H==="CREATE_SECTOR"&&l?await C(l.id,{name:ke,code:le,room_theme:Ae,floor_level:Number(tt||1),auto_size:He,...He?{}:{width_3d:Number(at||9),depth_3d:Number(un||5)},...wt?{}:{bounds_x:Wt===""?void 0:Number(Wt),bounds_z:Je===""?void 0:Number(Je)}}):H==="EDIT_SECTOR"&&d?await D(d.id,{name:ke,code:le,room_theme:Ae,floor_level:Number(tt||1),width_3d:Number(at||9),depth_3d:Number(un||5),bounds_x:Wt===""?void 0:Number(Wt),bounds_z:Je===""?void 0:Number(Je)}):H==="DELETE_SECTOR"&&d&&await M(d.id,{target_sector_id:_t?Number(_t):void 0}),h()}catch(Ze){q((Ze==null?void 0:Ze.message)||"Não foi possível concluir a operação.")}finally{I(!1)}},Un=H==="EDIT_SECTOR"||H==="DELETE_SECTOR",$n={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${ge((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${ge((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${ge((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${ge((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${ge((d==null?void 0:d.name)||"")}`}[H];return r.jsx(Ub,{onClick:()=>!_&&h(),children:r.jsxs(Wb,{onClick:V=>V.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(Vb,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?ge(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:$n})]}),r.jsx(Gb,{type:"button",onClick:()=>!_&&h(),title:"Fechar",children:"✕"})]}),Un?r.jsxs(Zh,{children:[r.jsx(Vo,{type:"button",$active:H==="EDIT_SECTOR",onClick:()=>pn("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(Vo,{type:"button",$danger:!0,$active:H==="DELETE_SECTOR",onClick:()=>pn("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(Zh,{children:[r.jsx(Vo,{type:"button",$active:H==="CREATE_UNIT",onClick:()=>pn("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(Vo,{type:"button",$active:H==="CREATE_SECTOR",onClick:()=>pn("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(Vo,{type:"button",$active:H==="EDIT_UNIT",onClick:()=>pn("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(Vo,{type:"button",$danger:!0,$active:H==="DELETE_UNIT",onClick:()=>pn("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(qb,{onSubmit:fn,children:[ue&&r.jsx(Ki,{$tone:"danger",children:ue}),(H==="CREATE_UNIT"||H==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(Go,{$cols:"2fr 1fr",children:[r.jsxs(yn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:fe,onChange:V=>{const Ze=V.target.value;ie(Ze),!De&&H==="CREATE_UNIT"&&g(Xh(Ze,"UNI"))}})]}),r.jsxs(yn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:we,onChange:V=>{Z(!0),g(V.target.value.toUpperCase())}})]})]}),r.jsxs(Go,{$cols:"1fr 1fr",children:[r.jsxs(yn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:xe,onChange:V=>G(V.target.value),children:Bb.map(V=>r.jsx("option",{value:V.value,children:V.label},V.value))})]}),r.jsxs(yn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:se,onChange:V=>Ie(V.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:L.map(V=>r.jsx("option",{value:V},V))})]})]}),r.jsxs(yn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Re,onChange:V=>_e(V.target.value)})]}),H==="CREATE_UNIT"&&r.jsxs(Bu,{children:[r.jsx("input",{type:"checkbox",checked:R,onChange:V=>B(V.target.checked)}),r.jsx("span",{children:xe==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),H==="EDIT_UNIT"&&l&&Q&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:_,onClick:async()=>{I(!0),q("");try{await Q(l.id),h()}catch(V){q((V==null?void 0:V.message)||"Falha ao aplicar planta empresarial.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),H==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&re&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:_,"data-modal-reorganize":"true",onClick:async()=>{I(!0),q("");try{await re(l.id),h()}catch(V){q((V==null?void 0:V.message)||"Falha ao reorganizar corredores da planta.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),H==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[qt.length===0?r.jsxs(Ki,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:ge(l.name)}),"."]}):r.jsxs(Ki,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:ge(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[en," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),qt.length>0&&en>0&&r.jsxs(yn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:K,onChange:V=>v(V.target.value),required:!0,children:qt.map(V=>r.jsxs("option",{value:V.id,children:["[",V.code,"] ",ge(V.name)]},V.id))})]})]}),(H==="CREATE_SECTOR"||H==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(Go,{$cols:"2fr 1fr",children:[r.jsxs(yn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:ke,onChange:V=>{const Ze=V.target.value;pe(Ze),!me&&H==="CREATE_SECTOR"&&oe(Xh(Ze,"SETOR"))}})]}),r.jsxs(yn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:le,onChange:V=>{ye(!0),oe(V.target.value.toUpperCase())}})]})]}),r.jsx(Go,{$cols:"1fr",children:r.jsxs(yn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:tt,onChange:V=>Qe(Number(V.target.value)),children:Hb.map(V=>r.jsx("option",{value:V.value,children:V.label},V.value))})]})}),r.jsxs(yn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(Kb,{children:((l==null?void 0:l.unit_type)==="SEDE"?Du:[...Du.filter(V=>V.group==="CLINIC"),...Du.filter(V=>V.group==="CORP")]).map(V=>r.jsxs(Yb,{type:"button",$selected:Ae===V.value,onClick:()=>z(V.value),children:[r.jsx("div",{className:"t-code",children:V.value}),r.jsx("div",{className:"t-name",children:V.label}),r.jsx("div",{className:"t-desc",children:V.desc})]},V.value))})]}),r.jsx(Xb,{type:"button",onClick:()=>cn(V=>!V),children:yr?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),yr&&r.jsxs(Qb,{children:[H==="CREATE_SECTOR"&&r.jsxs(Bu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:wt,onChange:V=>qe(V.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),H==="CREATE_SECTOR"&&r.jsxs(Bu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:He,onChange:V=>Nt(V.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(Go,{$cols:"repeat(2, 1fr)",children:[r.jsxs(yn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:at,disabled:H==="CREATE_SECTOR"&&He,onChange:V=>Gt(V.target.value)})]}),r.jsxs(yn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:un,disabled:H==="CREATE_SECTOR"&&He,onChange:V=>dn(V.target.value)})]})]}),(!wt||H==="EDIT_SECTOR")&&r.jsxs(Go,{$cols:"repeat(2, 1fr)",children:[r.jsxs(yn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Wt,placeholder:"-4.5, 4.5, 13.5...",onChange:V=>Vt(V.target.value)})]}),r.jsxs(yn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Je,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:V=>Jt(V.target.value)})]})]})]})]}),H==="DELETE_SECTOR"&&d&&r.jsxs(r.Fragment,{children:[Ot.length===0&&We>0?r.jsxs(Ki,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:ge(d.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[We," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(Ki,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:ge(d.name)})," (",d.code,") da unidade ",r.jsx("strong",{children:ge((l==null?void 0:l.name)||"")}),"?",We>0?` Os ${We} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),Ot.length>0&&We>0&&r.jsxs(yn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:_t,onChange:V=>Zt(V.target.value),required:!0,children:Ot.map(V=>r.jsxs("option",{value:V.id,children:["[",V.code,"] ",ge(V.name)]},V.id))})]})]}),r.jsxs(Jb,{children:[r.jsx(em,{type:"button",onClick:()=>!_&&h(),disabled:_,children:"Cancelar"}),r.jsx(em,{type:"submit",$variant:H==="DELETE_UNIT"||H==="DELETE_SECTOR"?"danger":"primary",disabled:_||H==="DELETE_UNIT"&&qt.length===0||H==="DELETE_SECTOR"&&Ot.length===0&&We>0,children:_?"Processando...":H==="CREATE_UNIT"?"Criar Unidade":H==="EDIT_UNIT"?"Salvar Unidade":H==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":H==="CREATE_SECTOR"?"Criar Setor 3D":H==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const xl=.38,tm=.35,sg=1.24,ev=.18,tv=3.25;function gr(e){const s=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(s)||s<1?1:Math.min(5,s)}function og(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*tv}function qo(e=[]){const s=new Set;for(const i of e)s.add(gr(i));return s.size===0?[1]:Array.from(s).sort((i,l)=>i-l)}function ig(e){const s=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),p=l/2,h=d/2,x=gr(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:x,floorY:og(x),bx:s,bz:i,w:l,d,hw:p,hd:h,x0:s-p,x1:s+p,z0:i-h,z1:i+h}}function ra(e,s,i,l){return Math.min(s,l)-Math.max(e,i)}function Hu(e,s,i=[]){const l=i.map(([h,x])=>[Math.max(e,h),Math.min(s,x)]).filter(([h,x])=>x-h>.04).sort((h,x)=>h[0]-x[0]),d=[];let p=e;for(const[h,x]of l)h-p>.04&&d.push([p,h]),p=Math.max(p,x);return s-p>.04&&d.push([p,s]),d}function ag(e=[],s=1){var U;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(ig),l=((U=i[0])==null?void 0:U.floorLevel)||Number(s||1),d=new Map;for(const _ of i){let I=!1,ue=!1,q=!1,fe=!1;for(const ie of i)ie.id!==_.id&&(ra(_.x0,_.x1,ie.x0,ie.x1)>tm&&(Math.abs(ie.z1-_.z0)<xl&&(I=!0),Math.abs(ie.z0-_.z1)<xl&&(ue=!0)),ra(_.z0,_.z1,ie.z0,ie.z1)>tm&&(Math.abs(ie.x1-_.x0)<xl&&(q=!0),Math.abs(ie.x0-_.x1)<xl&&(fe=!0)));d.set(_.id,{north:I,south:ue,west:q,east:fe})}const p=[...i].sort((_,I)=>_.bz-I.bz||_.bx-I.bx),h=[];for(const _ of p){let I=h.find(ue=>Math.abs(ue.bz-_.bz)<.45);I||(I={bz:_.bz,z0:_.z0,z1:_.z1,x0:_.x0,x1:_.x1,boxes:[]},h.push(I)),I.boxes.push(_),I.z0=Math.min(I.z0,_.z0),I.z1=Math.max(I.z1,_.z1),I.x0=Math.min(I.x0,_.x0),I.x1=Math.max(I.x1,_.x1)}h.sort((_,I)=>_.z0-I.z0);const x=i.reduce((_,I)=>Math.min(_,I.x0),1/0),y=[];for(let _=0;_<h.length-1;_+=1){const I=h[_],ue=h[_+1],q=ue.z0-I.z1;q>=.8&&y.push({kind:"horizontal",x0:Math.min(I.x0,ue.x0),x1:Math.max(I.x1,ue.x1),z0:I.z1,z1:ue.z0,width:q,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const F=y.length>0?Math.min(2.8,Math.max(1.8,y[0].width)):i.some(_=>_.w>=10)?2.2:2;if(h.length>=2)for(let _=0;_<h.length;_+=1){const I=h[_];if(y.some(ie=>Math.abs(I.z0-ie.z1)<.55||Math.abs(I.z1-ie.z0)<.55))continue;const q=_>0&&Math.abs(I.z0-h[_-1].z1)<.55,fe=_<h.length-1&&Math.abs(h[_+1].z0-I.z1)<.55;q&&!fe?y.push({kind:"horizontal",x0:Math.min(x,I.x0),x1:I.x1,z0:I.z1,z1:I.z1+F,width:F,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):fe&&!q&&y.push({kind:"horizontal",x0:Math.min(x,I.x0),x1:I.x1,z0:I.z0-F,z1:I.z0,width:F,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}y.sort((_,I)=>_.z0-I.z0),y.forEach((_,I)=>{_.index=I,y.length===1?_.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":_.label=l>1?`Corredor ${I+1} (${l}º Andar)`:`Corredor ${I+1}`});const C=i.some(_=>{const I=d.get(_.id);return(I==null?void 0:I.north)&&(I==null?void 0:I.south)}),D=[];if(y.length>=2||y.length>=1&&C){const _=Math.min(2.5,Math.max(2,F));for(const q of y)q.x0=Math.min(q.x0,x);let I=Math.min(...y.map(q=>q.z0)),ue=Math.max(...y.map(q=>q.z1));if(C)for(const q of i){const fe=d.get(q.id);fe!=null&&fe.north&&(fe!=null&&fe.south)&&(I=Math.min(I,q.z0),ue=Math.max(ue,q.z1))}D.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:x-_,x1:x,z0:I,z1:ue,width:_})}const M=[...y,...D],Q=[],re=new Map;for(const _ of i){const I=d.get(_.id)||{north:!1,south:!1,west:!1};let ue=null;for(const q of y)if(!(ra(_.x0,_.x1,q.x0,q.x1)<.5)){if(!I.south){const fe=Math.abs(_.z1-q.z0);fe<.6&&(!ue||fe<ue.distance)&&(ue={distance:fe,side:"north",wallSide:"south",x:(_.x0+_.x1)/2,z:_.z1,corridorIndex:q.index})}if(!I.north){const fe=Math.abs(_.z0-q.z1);fe<.6&&(!ue||fe<ue.distance)&&(ue={distance:fe,side:"south",wallSide:"north",x:(_.x0+_.x1)/2,z:_.z0,corridorIndex:q.index})}}if(!ue&&!I.west&&D.length>0){const q=D[0];Math.abs(_.x0-q.x1)<.6&&ra(_.z0,_.z1,q.z0,q.z1)>sg&&(ue={distance:Math.abs(_.x0-q.x1),side:"east",wallSide:"west",x:_.x0,z:(_.z0+_.z1)/2,corridorIndex:-1})}if(ue){const q={id:_.id,x:ue.x,z:ue.z,side:ue.side,wallSide:ue.wallSide,corridorIndex:ue.corridorIndex};Q.push(q),re.set(_.id,q)}}let ne=!1,H="";if(C)ne=!0,H="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&Q.length<i.length)ne=!0,H="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const _ of y){const I=Q.filter(q=>q.corridorIndex===_.index&&q.wallSide==="south").length,ue=Q.filter(q=>q.corridorIndex===_.index&&q.wallSide==="north").length;if(Math.abs(I-ue)>=2){ne=!0,H="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:y,transversalBands:D,corridorBands:M,doors:Q,doorBySector:re,hasLayoutWarning:ne,layoutWarningReason:H}}function aw(e=[],s=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),p=e.filter(g=>gr(g)===d),h=p.length>0?p:e,x=og(d),y=ag(h,d),{boxes:F,horizontalBands:C,transversalBands:D,corridorBands:M,doors:Q,doorBySector:re}=y,ne=[],H=new Map,U=ev/2,_=sg/2,I=(g,De,Z,xe)=>{De-g>.04&&xe-Z>.04&&ne.push({minX:g,maxX:De,minZ:Z,maxZ:xe})};for(const g of F){const De=re.get(g.id)||null,Z=(De==null?void 0:De.wallSide)||null,xe=Z==="south",G=Z==="north",se=Z==="west";if(G){const K=De.x;I(g.x0,K-_,g.z0-U,g.z0+U),I(K+_,g.x1,g.z0-U,g.z0+U)}else I(g.x0,g.x1,g.z0-U,g.z0+U);if(xe){const K=De.x;I(g.x0,K-_,g.z1-U,g.z1+U),I(K+_,g.x1,g.z1-U,g.z1+U)}else I(g.x0,g.x1,g.z1-U,g.z1+U);if(se){const K=De.z;I(g.x0-U,g.x0+U,g.z0,K-_),I(g.x0-U,g.x0+U,K+_,g.z1)}else I(g.x0-U,g.x0+U,g.z0,g.z1);I(g.x1-U,g.x1+U,g.z0,g.z1);const Ie=g.roomTheme==="MEET";let Re=g.bx,_e=g.bz,R=g.bx,B=g.bz;se?(Re=g.x0+Math.min(1.02,g.w*.2),_e=g.bz,R=g.bx+g.w*.25,B=g.bz):G?(Re=De?De.x:g.bx,_e=g.z0+Math.min(1.02,g.d*.22),R=Ie?g.bx:Re,B=g.bz+g.d*.28):(Re=De?De.x:g.bx,_e=g.z1-Math.min(1.02,g.d*.22),R=Ie?g.bx:Re,B=g.bz-g.d*.28),H.set(g.id,{sectorId:g.id,name:g.name,floorLevel:g.floorLevel,floorY:g.floorY,doorWallSide:Z,entry:[Re,g.floorY+1.62,_e],lookAt:[R,g.floorY+1.32,B],box:g})}const ue=D[0]||null;for(const g of C){!!ue&&Math.abs(g.x0-ue.x1)<.45&&ra(g.z0,g.z1,ue.z0,ue.z1)>.6||I(g.x0-U,g.x0+U,g.z0,g.z1),I(g.x1-U,g.x1+U,g.z0,g.z1);const Z=F.filter(G=>Math.abs(G.z1-g.z0)<.45).map(G=>[G.x0,G.x1]);for(const[G,se]of Hu(g.x0,g.x1,Z))I(G,se,g.z0-U,g.z0+U);const xe=F.filter(G=>Math.abs(G.z0-g.z1)<.45).map(G=>[G.x0,G.x1]);for(const[G,se]of Hu(g.x0,g.x1,xe))I(G,se,g.z1-U,g.z1+U)}for(const g of D){I(g.x0-U,g.x0+U,g.z0,g.z1),I(g.x0,g.x1,g.z0-U,g.z0+U),I(g.x0,g.x1,g.z1-U,g.z1+U);const De=[...C.filter(Z=>Math.abs(Z.x0-g.x1)<.45).map(Z=>[Z.z0,Z.z1]),...F.filter(Z=>Math.abs(Z.x0-g.x1)<.45).map(Z=>[Z.z0,Z.z1])];for(const[Z,xe]of Hu(g.z0,g.z1,De))I(g.x1-U,g.x1+U,Z,xe)}let q=1/0,fe=-1/0,ie=1/0,we=-1/0;for(const g of F)q=Math.min(q,g.x0),fe=Math.max(fe,g.x1),ie=Math.min(ie,g.z0),we=Math.max(we,g.z1);for(const g of M)q=Math.min(q,g.x0),fe=Math.max(fe,g.x1),ie=Math.min(ie,g.z0),we=Math.max(we,g.z1);return Number.isFinite(q)||(q=-9,fe=9,ie=-6,we=6),{floorLevel:d,baseY:x,topology:y,horizontalBands:C,transversalBands:D,corridorBands:M,doors:Q,wallColliders:ne,roomEntries:H,roomBoxes:F,walkBounds:{minX:q+.32,maxX:fe-.32,minZ:ie+.32,maxZ:we-.32}}}function lw(e,s,i=[],l=[],d=null){const p=d!=null?i.filter(h=>gr(h)===Number(d)):i;for(const h of p){const x=ig(h);if(e>=x.x0&&e<=x.x1&&s>=x.z0&&s<=x.z1)return{type:"SECTOR",sectorId:x.id,name:x.name,floorLevel:x.floorLevel}}for(const h of l)if(e>=h.x0&&e<=h.x1&&s>=h.z0&&s<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const nv=w.lazy(()=>po(()=>import("./DigitalTwin3D-DBGZmkef.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),rv=w.lazy(()=>po(()=>import("./ModelShowcase-kotjcL_n.js"),__vite__mapDeps([2,1]))),sv=w.lazy(()=>po(()=>import("./InventoryView-DdT4wSlF.js"),[]).then(e=>({default:e.InventoryView}))),ov=w.lazy(()=>po(()=>import("./MonitoringAuditView-Cj3OTpzU.js"),__vite__mapDeps([3,4])).then(e=>({default:e.MonitoringAuditView}))),iv=w.lazy(()=>po(()=>import("./SettingsView-CdYb5Erh.js"),__vite__mapDeps([5,4])).then(e=>({default:e.SettingsView}))),av=w.lazy(()=>po(()=>import("./NetworkOverviewView-0Odeho25.js"),[]).then(e=>({default:e.NetworkOverviewView}))),lv=w.lazy(()=>po(()=>import("./MessagesInboxView-BN2-qXRv.js"),[])),nm={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function dd(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function rm(e){const s=dd(e).split(/\s+/).filter(Boolean);return s.length===0?"TI":s.length===1?s[0].slice(0,2).toUpperCase():`${s[0][0]}${s[s.length-1][0]}`.toUpperCase()}const cv=N.div`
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
`,Ko=N.button`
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
`,sm=N.div`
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
`,Uu=N.span`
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
`;const Yi=N.button`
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
`,fr=N.button`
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
`,Qi=N.button`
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
`,ro=N.span`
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
`,_v=N.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,Ev=N.div`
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
`,Pv=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,yl=N.div`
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
`,Xi=N.button`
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
`,om=N.p`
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
`,pd=N.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,im=86400;function Ku(e,s){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((s-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=im?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=im?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function Yo(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return`${s}s`;const i=Math.floor(s/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const fd="rmm.authToken";function am(){try{return window.sessionStorage.getItem(fd)||null}catch{return null}}function Yu(e){try{e?window.sessionStorage.setItem(fd,e):window.sessionStorage.removeItem(fd)}catch{}}function qv(){const e=w.useMemo(()=>{const s=new URLSearchParams(window.location.search);return s.get("showcase")!=="1"?null:{angle:s.get("angle")||"iso"}},[]);return e?r.jsxs(kl,{theme:he,children:[r.jsx(Nl,{}),r.jsx(w.Suspense,{fallback:r.jsx(pd,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(rv,{angle:e.angle})})]}):r.jsx(Kv,{})}function Kv(){var Bs,pi,Hs,Us,fi,rn,Br,xo,us,ma,yo;const[e,s]=w.useState({token:null,user:null,checking:!0}),[i,l]=w.useState(""),[d,p]=w.useState({open:!1,busy:!1,resultMsg:""}),[h,x]=w.useState([]),[y,F]=w.useState(1),[C,D]=w.useState([]),[M,Q]=w.useState("MAP"),[re,ne]=w.useState(null),[H,U]=w.useState(null),[_,I]=w.useState(null),[ue,q]=w.useState(null),[fe,ie]=w.useState(null),[we,g]=w.useState(null),[De,Z]=w.useState(null),[xe,G]=w.useState(null),[se,Ie]=w.useState(null),[Re,_e]=w.useState(null),[R,B]=w.useState([]),[K,v]=w.useState([]),[L,ke]=w.useState([]),[pe,le]=w.useState(!1),[oe,me]=w.useState("ISO"),[ye,Ae]=w.useState("ALL"),[z,tt]=w.useState(0),Qe=w.useRef(oe);Qe.current=oe;const[wt,qe]=w.useState(()=>{var m;try{const P=window.localStorage.getItem("rmm.twinQuality");if(P==="FAST"||P==="BALANCED"||P==="HIGH")return P;const S=Number(((m=window.navigator)==null?void 0:m.hardwareConcurrency)||8);return S<=2?"FAST":S<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[He,Nt]=w.useState("ALL"),[yr,cn]=w.useState(null),[Wt,Vt]=w.useState(0),[Je,Jt]=w.useState(0),[at,Gt]=w.useState([]),[un,dn]=w.useState([]),[_t,Zt]=w.useState(0),[qt,Ot]=w.useState(0),[We,en]=w.useState(0),[Hn,bn]=w.useState("TARIFF"),[pn,fn]=w.useState({}),[Un,$n]=w.useState(null),[In,V]=w.useState(null),[Ze,Ve]=w.useState(null),[rs,Rs]=w.useState(null),[As,ss]=w.useState(null),[vn,st]=w.useState(!1),[br,lt]=w.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[Rn,te]=w.useState(()=>{try{const m=window.localStorage.getItem("rmm.topControlsCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=767}catch{return!1}}),[os,vr]=w.useState(""),[hn,Lr]=w.useState(()=>{try{const m=window.localStorage.getItem("rmm.dockCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[jt,Wn]=w.useState(()=>{try{const m=window.localStorage.getItem("rmm.leftRailCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1366}catch{return!1}}),wr=w.useRef(y),An=w.useRef(xe),Et=w.useRef(null);w.useEffect(()=>{wr.current=y},[y]),w.useEffect(()=>{An.current=xe},[xe]),w.useEffect(()=>{var m;Et.current=(m=Re==null?void 0:Re.machine)!=null&&m.id?Number(Re.machine.id):null},[(Bs=Re==null?void 0:Re.machine)==null?void 0:Bs.id]);const[Sr,Or]=w.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});w.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Sr||"ALL")}catch{}},[Sr]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",hn?"1":"0")}catch{}},[hn]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Rn?"1":"0")}catch{}},[Rn]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",jt?"1":"0")}catch{}},[jt]);const[Tn,is]=w.useState(Date.now()),[as,fo]=w.useState(()=>Date.now()),[rr,li]=w.useState({furniture:!0,labels:!0}),[jr,it]=w.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),kr=w.useCallback((m="")=>{const P=am();P&&ze.logout(P),Yu(null),s({token:null,user:null,checking:!1}),le(!1),x([]),D([]),Q("MAP"),_e(null),B([]),ke([]),l(m)},[]),Nr=w.useCallback(async()=>{if(e.token)try{await ze.downloadAgentInstaller(e.token)}catch(m){(m==null?void 0:m.status)===401&&kr("Sua sessão expirou. Faça login novamente.")}},[e.token,kr]),ho=w.useCallback(async(m,P)=>{const S=await ze.login(m,P);return Yu(S.token),l(""),s({token:S.token,user:S.user,checking:!1}),S},[]);w.useEffect(()=>{const m=am();if(!m){s({token:null,user:null,checking:!1});return}ze.getMe(m).then(P=>{s({token:m,user:P.user,checking:!1})}).catch(()=>{Yu(null),s({token:null,user:null,checking:!1})})},[]);const Vn=((pi=e.user)==null?void 0:pi.role)==="ADMIN_N2"||((Hs=e.user)==null?void 0:Hs.role)==="TECH_N1",wn=(m,P=null)=>{it({isOpen:!0,mode:m,targetSector:P})},mo=()=>{it(m=>({...m,isOpen:!1}))};w.useEffect(()=>{const m=setInterval(()=>is(Date.now()),1e3),P=setInterval(()=>fo(Date.now()),3e4);return()=>{clearInterval(m),clearInterval(P)}},[]);const Fr=m=>{li(P=>({...P,[m]:!P[m]}))},Ke=w.useCallback(async(m,P,S)=>{var O;try{const[Y,de,Fe,zn,ut,Ln]=await Promise.all([ze.getUnits(m),ze.getMachines(m),ze.getTaskCatalog(m),ze.getAlerts(m),ze.getNetworkDevices(m).catch(()=>({devices:[],open_alerts:[]})),ze.getEnergyOverview(m,{days:30}).catch(()=>null)]),bo=de.machines||[],vo=bo.filter(ir=>Number(ir.unit_id)===Number(P));if(x(Y.units||[]),D(bo),v(Fe.tasks||[]),ke(zn.alerts||[]),Gt(ut.devices||[]),dn(ut.open_alerts||[]),Ln!=null&&Ln.by_unit){const ir={};for(const wo of Ln.by_unit)ir[Number(wo.unit_id)]=wo;fn(ir)}const Ws=S&&vo.some(ir=>ir.id===Number(S))?S:((O=vo[0])==null?void 0:O.id)||null;if(Ws){const[ir,wo]=await Promise.all([ze.getMachineDiagnostics(m,Ws),ze.getMachineMessages(m,Ws).catch(()=>({messages:[]}))]);_e(ir),B(wo.messages||[])}else _e(null),B([])}catch(Y){if((Y==null?void 0:Y.status)===401){kr("Sua sessão expirou. Faça login novamente.");return}throw Y}},[kr]);w.useEffect(()=>{e.token&&ze.getAgentVersionInfo().then(m=>ne(m)).catch(()=>{})},[e.token]),w.useEffect(()=>{if(!e.token)return;const m=e.token,P=Oy(m,{onConnect:()=>le(!0),onDisconnect:()=>le(!1),onMachineUpdated:S=>{const O=Number(wr.current),Y=Number(S.unit_id),de=O>0&&Y===O;D(Fe=>Fe.some(ut=>ut.id===S.id)?Fe.map(ut=>ut.id===S.id?S:ut):[...Fe,S]),_e(Fe=>!Fe||!Fe.machine?Fe:Fe.machine.id===S.id?de?{...Fe,machine:S}:null:Fe),ze.getUnits(m).then(Fe=>x(Fe.units||[])).catch(()=>{})},onMachineDeleted:({id:S})=>{D(O=>O.filter(Y=>Y.id!==Number(S))),_e(O=>{var Y;return((Y=O==null?void 0:O.machine)==null?void 0:Y.id)===Number(S)?null:O}),ze.getUnits(m).then(O=>x(O.units||[])).catch(()=>{})},onAlertTriggered:S=>{ke(O=>[S,...O.filter(Y=>Y.id!==S.id).slice(0,99)])},onTaskUpdated:S=>{S&&Z({event:S,nonce:Date.now()});const O=An.current;S&&S.machine_id&&_e(Y=>{var ut;if(!Y||Number((ut=Y.machine)==null?void 0:ut.id)!==Number(S.machine_id))return Y;const de=Y.tasks||[],zn=de.some(Ln=>Ln.task_id===S.task_id)?de.map(Ln=>Ln.task_id===S.task_id?S:Ln):[S,...de];return{...Y,tasks:zn}}),S!=null&&S.machine_id&&Number(S.machine_id)===Number(O)&&ze.getMachineDiagnostics(m,S.machine_id).then(Y=>{Number(An.current)===Number(S.machine_id)&&_e(Y)}).catch(()=>{})},onAgentMessage:S=>{if(!S||!S.machine_id)return;const O=Number(S.machine_id);q({event:S,nonce:Date.now()}),D(de=>de.map(Fe=>Number(Fe.id)!==O?Fe:S.direction==="CLIENT_TO_SERVER"?{...Fe,pending_messages_count:Math.max(0,Number(Fe.pending_messages_count||0))+1,last_client_message_at:S.created_at||new Date().toISOString(),last_client_message_id:S.id||Fe.last_client_message_id||null}:S.direction==="SERVER_TO_CLIENT"?{...Fe,pending_messages_count:0}:Fe)),_e(de=>!(de!=null&&de.machine)||Number(de.machine.id)!==O?de:S.direction==="CLIENT_TO_SERVER"?{...de,machine:{...de.machine,pending_messages_count:Math.max(0,Number(de.machine.pending_messages_count||0))+1,last_client_message_at:S.created_at||new Date().toISOString(),last_client_message_id:S.id||de.machine.last_client_message_id||null}}:S.direction==="SERVER_TO_CLIENT"?{...de,machine:{...de.machine,pending_messages_count:0}}:de),ze.getUnits(m).then(de=>x(de.units||[])).catch(()=>{});const Y=Number(An.current||Et.current||0);!Y||O!==Y||B(de=>S.id!==void 0&&de.some(Fe=>Fe.id===S.id)?de:[...de,S])},onAgentMessagesAck:S=>{if(!S||!S.machine_id)return;const O=Number(S.machine_id);ie({event:S,nonce:Date.now()}),D(Y=>Y.map(de=>Number(de.id)===O?{...de,pending_messages_count:0}:de)),_e(Y=>Y!=null&&Y.machine&&Number(Y.machine.id)===O?{...Y,machine:{...Y.machine,pending_messages_count:0}}:Y),ze.getUnits(m).then(Y=>x(Y.units||[])).catch(()=>{})},onAgentMessagesDelivered:S=>{if(!S||!S.machine_id)return;const O=Number(S.machine_id);if(g({event:S,nonce:Date.now()}),Number(An.current)===O&&Array.isArray(S.message_ids)){const Y=new Set(S.message_ids.map(de=>Number(de)));B(de=>de.map(Fe=>Y.has(Number(Fe.id))?{...Fe,delivered_to_agent:1}:Fe))}},onUnitsUpdated:S=>{Array.isArray(S==null?void 0:S.units)&&x(S.units)},onAuditCreated:S=>{S&&S.id&&U(S)},onPoliciesUpdated:()=>{Vt(S=>S+1)},onPolicyMachineSynced:()=>{Vt(S=>S+1)},onRemoteConfigUpdated:()=>{Jt(S=>S+1)},onRemoteSessionUpdated:()=>{Jt(S=>S+1)},onRemoteMachineUpdated:()=>{Jt(S=>S+1)},onNetworkDeviceUpdated:S=>{if(Zt(O=>O+1),(S==null?void 0:S.action)==="deleted"&&S.device_id){Gt(O=>O.filter(Y=>Number(Y.id)!==Number(S.device_id)));return}S!=null&&S.device&&Gt(O=>O.some(de=>Number(de.id)===Number(S.device.id))?O.map(de=>Number(de.id)===Number(S.device.id)?S.device:de):[S.device,...O])},onNetworkDiscoveryCompleted:S=>{$n({...S,nonce:Date.now()})},onNetworkAlert:S=>{Zt(O=>O+1),S!=null&&S.alert&&dn(O=>{const Y=Number(S.alert.id);return S.action==="resolved"?O.filter(Fe=>Number(Fe.id)!==Y):O.some(Fe=>Number(Fe.id)===Y)?O.map(Fe=>Number(Fe.id)===Y?S.alert:Fe):[S.alert,...O]})},onNetworkProbeUpdated:()=>{Zt(S=>S+1)},onNetworkPrintUpdated:()=>{Zt(S=>S+1)},onEnergyUpdated:()=>{Ot(S=>S+1),ze.getEnergyOverview(m,{days:30}).then(S=>{if(S!=null&&S.by_unit){const O={};for(const Y of S.by_unit)O[Number(Y.unit_id)]=Y;fn(O)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{en(S=>S+1)}});return()=>{P.close()}},[e.token]),w.useEffect(()=>{if(!e.token)return;Ke(e.token,y,xe).catch(()=>{});const m=setInterval(()=>{Ke(e.token,y,xe).catch(()=>{})},12e3);return()=>clearInterval(m)},[e.token,y,xe,Ke]),w.useEffect(()=>{h.length>0&&!h.some(m=>m.id===Number(y))&&(F(h[0].id),Ie(null),G(null),_e(null))},[h,y]);const Rt=w.useMemo(()=>C.filter(m=>Number(m.unit_id)===Number(y)),[C,y]),tn=w.useMemo(()=>at.filter(m=>Number(m.unit_id)===Number(y)),[at,y]),Pe=h.find(m=>m.id===Number(y))||h[0],Gn=w.useMemo(()=>qo((Pe==null?void 0:Pe.sectors)||[]),[Pe==null?void 0:Pe.sectors]),ls=Gn.length>1,qn=w.useRef(Pe);qn.current=Pe,w.useEffect(()=>{Ae(Gn.length>1?"ALL":Gn[0]||1)},[Pe==null?void 0:Pe.id,Gn.length]);const Pn=w.useCallback(m=>{var O;if(!(m!=null&&m.sector_id))return;const P=((O=qn.current)==null?void 0:O.sectors)||[];if(qo(P).length<=1)return;const S=P.find(Y=>Number(Y.id)===Number(m.sector_id));S&&Ae(gr(S))},[]),nn=Rt.find(m=>m.id===Number(xe))||Rt[0]||null,_r=w.useMemo(()=>((Pe==null?void 0:Pe.sectors)||[]).find(m=>m.id===Number(se))||null,[Pe,se]),Dr=(Us=e.user)!=null&&Us.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[Ts,Er]=w.useState([]);w.useEffect(()=>{try{const m=window.localStorage.getItem(Dr),P=m?JSON.parse(m):[];Er(Array.isArray(P)?P:[])}catch{Er([])}},[Dr]);const sr=w.useMemo(()=>{const m=[];for(const P of L)P.status!=="RESOLVED"&&m.push(`alert:${P.id||P.incident_key}`);for(const P of un)P.status!=="RESOLVED"&&m.push(`net:${P.id}`);for(const P of C){const S=Ku(P,Tn);if(!S.isInactive24h)continue;L.some(Y=>Number(Y.machine_id)===Number(P.id)&&Y.metric_name==="INACTIVITY_24H"&&Y.status!=="RESOLVED")||m.push(`inact:${P.id}:${S.mode||"IDLE"}`)}return m},[L,un,C,Tn]),E=w.useMemo(()=>new Set(Ts),[Ts]),W=w.useMemo(()=>sr.filter(m=>!E.has(m)).length,[sr,E]),be=w.useCallback(()=>{sr.length!==0&&Er(m=>{const P=new Set(m);let S=!1;for(const Y of sr)P.has(Y)||(P.add(Y),S=!0);if(!S)return m;const O=Array.from(P).slice(-400);try{window.localStorage.setItem(Dr,JSON.stringify(O))}catch{}return O})},[sr,Dr]),Te=w.useMemo(()=>C.reduce((m,P)=>m+Math.max(0,Number(P.pending_messages_count||0)),0),[C]);w.useEffect(()=>{document.title=Te>0?`(${Te}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[Te]);const Ee=as,Me=w.useMemo(()=>w1(Rt,Ee),[Rt,Ee]),ct=w.useMemo(()=>{let m=Rt;if(He!=="ALL"&&(m=m.filter(S=>v1(S,He,Ee))),!os.trim())return m;const P=os.toLowerCase();return m.filter(S=>String(S.hostname||"").toLowerCase().includes(P)||String(S.ip_address||"").toLowerCase().includes(P)||String(S.sector_name||"").toLowerCase().includes(P))},[Rt,He,Ee,os]),At=h.reduce((m,P)=>{var S,O,Y,de,Fe;return{total:m.total+(((S=P.summary)==null?void 0:S.total)||0),NORMAL:m.NORMAL+(((O=P.summary)==null?void 0:O.NORMAL)||0),WARNING:m.WARNING+(((Y=P.summary)==null?void 0:Y.WARNING)||0),CRITICAL:m.CRITICAL+(((de=P.summary)==null?void 0:de.CRITICAL)||0),OFFLINE:m.OFFLINE+(((Fe=P.summary)==null?void 0:Fe.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function pt(m){const P=await ze.dispatchAuthorizedTask(e.token,m);return await Ke(e.token,y,m.machineId),P}async function Xe(m,P){return(await ze.getApprovedPrinters(e.token,m,P)).printers||[]}async function Kt(m){const P=await ze.refreshMachineTelemetryNow(e.token,m);return await Ke(e.token,y,m),P}async function Tt(m){const P=await ze.updateMachineAgent(e.token,m);return await Ke(e.token,y,m),P}async function xt(){p(m=>({...m,busy:!0,resultMsg:""}));try{const m=await ze.updateAllAgents(e.token);await Ke(e.token,y,xe),p({open:!0,busy:!1,resultMsg:m.message||"Ordem de atualização enviada para todas as máquinas."})}catch(m){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${m.message}`})}}async function Pt(m,P){const S=await ze.sendMachineMessage(e.token,m,P);return await Ke(e.token,y,m),S}const Mn=w.useCallback(async m=>{var S,O;if(!e.token||!m||((S=e.user)==null?void 0:S.role)!=="TECH_N1"&&((O=e.user)==null?void 0:O.role)!=="ADMIN_N2")return;const P=Number(m);D(Y=>Y.map(de=>Number(de.id)===P?{...de,pending_messages_count:0}:de)),_e(Y=>Y!=null&&Y.machine&&Number(Y.machine.id)===P?{...Y,machine:{...Y.machine,pending_messages_count:0}}:Y);try{await ze.ackMachineMessages(e.token,P),ze.getUnits(e.token).then(Y=>x(Y.units||[])).catch(()=>{})}catch{}},[e.token,(fi=e.user)==null?void 0:fi.role]);async function Sn(m,{unitId:P,sectorId:S}){const O=await ze.updateMachineLocation(e.token,m,{unitId:P,sectorId:S}),Y=M==="MAP"?Number(P):y;return M==="MAP"&&F(Number(P)),await Ke(e.token,Y,m),O}async function or(m,P){const S=await ze.revokeMachine(e.token,m,P,P?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Ke(e.token,y,xe),S}const Yt=w.useCallback(()=>{lt(!0);try{window.innerWidth<=1366&&Wn(!0)}catch{}},[]);w.useEffect(()=>{if(!vn)return;const m=P=>{P.key==="Escape"&&st(!1)};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[vn]);function nt(m){if(!m)return;const P=h.find(S=>Number(S.id)===Number(m.unit_id));if(m.unit_id&&F(Number(m.unit_id)),P&&qo(P.sectors||[]).length>1){const S=(P.sectors||[]).find(O=>Number(O.id)===Number(m.sector_id));S&&setTimeout(()=>Ae(gr(S)),0)}G(Number(m.id)),Ie(null),me("FOCUS"),Q("MAP"),Yt()}function Ft(m){m&&(F(Number(m.id)),Or(ti(m)),G(null),Ie(null),Nt("ALL"),_e(null),me("ISO"),Q("MAP"))}function Ps(m,P){!m||!P||(F(Number(m.id)),Or(ti(m)),G(Number(P.id)),I({machineId:Number(P.id),nonce:Date.now()}),Q("MESSAGES"))}const Cr=w.useCallback(m=>{m&&(G(m.id),Pn(m),Yt(),Qe.current!=="FIRST_PERSON"&&(Ie(null),me("FOCUS")))},[Pn,Yt]),Ms=w.useCallback(m=>{m&&(G(m.id),Pn(m),Yt(),Qe.current!=="FIRST_PERSON"&&(Ie(null),me("FOCUS")),cn({tab:"CHAT",nonce:Date.now()}))},[Pn,Yt]),go=w.useCallback(m=>{var P;m&&(qo(((P=qn.current)==null?void 0:P.sectors)||[]).length>1&&Ae(gr(m)),Ie(Number(m.id)),me("SECTOR"))},[]),$r=w.useCallback(m=>{var P;m!=null&&m.id&&(Ie(Number(m.id)),qo(((P=qn.current)==null?void 0:P.sectors)||[]).length>1&&Ae(gr(m))),tt(S=>S+1),me("FIRST_PERSON")},[]),zs=w.useCallback(()=>{Ie(null),me("ISO")},[]),Kl=w.useCallback(()=>{Qe.current!=="FREE"&&Qe.current!=="FIRST_PERSON"&&me("FREE")},[]);w.useEffect(()=>{if(M!=="MAP"||oe!=="FIRST_PERSON")return;const m=P=>{var O;if(P.key!=="Escape")return;const S=(((O=document.activeElement)==null?void 0:O.tagName)||"").toUpperCase();S==="INPUT"||S==="TEXTAREA"||S==="SELECT"||jr.open||d.open||(P.preventDefault(),zs())};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[M,oe,jr.open,d.open,zs]);async function Ls(m){await ze.deleteMachine(e.token,m),G(null),await Ke(e.token,y,null)}async function Os(m){var O;const P=await ze.createUnit(e.token,m);Array.isArray(P.units)&&x(P.units);const S=((O=P.unit)==null?void 0:O.id)||y;if(P.unit&&Sr!=="ALL"){const Y=ti(P.unit);Y!==Sr&&Or(Y)}return F(S),G(null),Ie(null),_e(null),me("ISO"),await Ke(e.token,S,null),P}async function cs(m,P){const S=await ze.updateUnit(e.token,m,P);return Array.isArray(S.units)&&x(S.units),await Ke(e.token,y,xe),S}const[Fs,pa]=w.useState(!1),fa=w.useMemo(()=>{const m=(Pe==null?void 0:Pe.sectors)||[];if(m.length<2)return{hasWarning:!1,reason:""};const P=qo(m);for(const S of P){const O=m.filter(de=>gr(de)===S),Y=ag(O,S);if(Y.hasLayoutWarning)return{hasWarning:!0,reason:Y.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Pe]);async function ci(m){const P=await ze.applyCorporateTemplate(e.token,m);return Array.isArray(P.units)&&x(P.units),Ae("ALL"),Ie(null),me("ISO"),await Ke(e.token,Number(m),null),P}async function Ds(m,P=null){pa(!0);try{const S=await ze.reorganizeUnitLayout(e.token,m,{floorLevel:P});return Array.isArray(S.units)&&x(S.units),Ie(null),oe==="FIRST_PERSON"&&me("ISO"),await Ke(e.token,Number(m),xe),S}finally{pa(!1)}}async function ui(m,P){var de;const S=await ze.deleteUnit(e.token,m,P),O=Array.isArray(S.units)?S.units:[];x(O);const Y=S.target_unit_id||((de=O[0])==null?void 0:de.id)||1;return F(Y),G(null),Ie(null),_e(null),me("ISO"),await Ke(e.token,Y,null),S}async function ha(m,P){var O;const S=await ze.createSector(e.token,m,P);return Array.isArray(S.units)&&x(S.units),(O=S.sector)!=null&&O.id&&(Ie(S.sector.id),me("SECTOR")),await Ke(e.token,y,xe),S}async function Ir(m,P){const S=await ze.updateSector(e.token,m,P);return Array.isArray(S.units)&&x(S.units),await Ke(e.token,y,xe),S}async function di(m,P){const S=await ze.deleteSector(e.token,m,P);return Array.isArray(S.units)&&x(S.units),Number(se)===Number(m)&&(Ie(null),me("ISO")),await Ke(e.token,y,xe),S}return e.checking?r.jsxs(kl,{theme:he,children:[r.jsx(Nl,{}),r.jsx(pd,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(kl,{theme:he,children:[r.jsx(Nl,{}),r.jsx(g1,{onAuthenticated:ho,sessionNotice:i})]}):r.jsxs(kl,{theme:he,children:[r.jsx(Nl,{}),M==="MAP"&&r.jsx(w.Suspense,{fallback:r.jsx(pd,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(nv,{activeUnit:Pe,machines:Rt,networkDevices:tn,selectedMachine:nn,selectedNetworkDeviceId:In,selectedSector:_r,activeFloor:ye,activeFilter:He,nowTimestamp:Ee,cameraMode:oe,fpEntryNonce:z,qualityMode:wt,sceneLayers:rr,onUserOrbit:Kl,onSelectMachine:Cr,onSelectNetworkDevice:m=>V((m==null?void 0:m.id)||null),onOpenMachineChat:Ms,onSelectSector:go,onEnterSector:$r,onExitToOverview:zs})}),r.jsxs(cv,{children:[r.jsxs(uv,{children:[r.jsxs(sm,{children:[r.jsx(zl,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":M==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(Uu,{className:"brand-dot-inline",$color:pe?he.colors.status.NORMAL:he.colors.status.WARNING,title:pe?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(Uu,{$color:pe?he.colors.status.NORMAL:he.colors.status.WARNING}),r.jsx("span",{children:pe?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(ro,{"aria-hidden":"true"}),r.jsxs(dv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(Ko,{type:"button",$active:M==="NETWORK","aria-current":M==="NETWORK"?"page":void 0,onClick:()=>Q("NETWORK"),children:[r.jsx(ei,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Ko,{type:"button",$active:M==="MAP","aria-current":M==="MAP"?"page":void 0,onClick:()=>Q("MAP"),children:[r.jsx(Ru,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Ko,{type:"button",$active:M==="MESSAGES","aria-current":M==="MESSAGES"?"page":void 0,onClick:()=>Q("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(oo,{size:13}),r.jsx("span",{children:"Mensagens"}),Te>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:Te})]}),r.jsxs(Ko,{type:"button",$active:M==="INVENTORY","aria-current":M==="INVENTORY"?"page":void 0,onClick:()=>Q("INVENTORY"),children:[r.jsx(Au,{size:13}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Ko,{type:"button",$active:M==="MONITORING","aria-current":M==="MONITORING"?"page":void 0,onClick:()=>Q("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(bh,{size:13}),r.jsx("span",{children:"Monitoramento"}),W>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:W})]}),r.jsxs(Ko,{type:"button",$active:M==="SETTINGS","aria-current":M==="SETTINGS"?"page":void 0,onClick:()=>Q("SETTINGS"),children:[r.jsx(vh,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),M==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(ro,{"aria-hidden":"true"}),r.jsxs(hv,{"aria-label":"Unidades de Saúde",children:[r.jsx(Db,{units:h,selectedUnitId:y,neighborhoodFilter:Sr,onNeighborhoodFilterChange:Or,onSelectUnit:m=>{F(m),G(null),Ie(null),Nt("ALL"),_e(null),me("ISO")}}),Vn&&r.jsxs(mv,{children:[r.jsx(Yi,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>wn("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(Iu,{size:14})}),Pe&&r.jsx(Yi,{type:"button",$iconOnly:!0,onClick:()=>wn("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(Rl,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(gv,{children:[r.jsxs(Yi,{type:"button",onClick:Nr,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(xh,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((rn=e.user)==null?void 0:rn.role)==="ADMIN_N2"&&r.jsxs(Yi,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(ud,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(ro,{"aria-hidden":"true"}),r.jsxs(wv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:rm(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:dd(e.user.name)}),r.jsx("span",{className:"u-role",children:nm[e.user.role]||e.user.role})]}),r.jsx(Xi,{type:"button",$danger:!0,onClick:()=>kr(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(yh,{size:14})})]})]}),r.jsxs(xv,{type:"button","data-mobile-menu-btn":"true",$dotColor:W>0?"#C81E1E":"#0F766E",onClick:()=>st(!0),"aria-label":"Abrir menu de navegação","aria-expanded":vn,children:[r.jsx(jh,{size:19}),(W>0||Te>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),M==="MAP"?r.jsxs(Sv,{children:[r.jsxs(jv,{children:[r.jsxs(_v,{children:[r.jsx(Iv,{children:Rn?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:he.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:he.colors.textSecondary,padding:"0 8px"},children:`3D · ${oe}`}),r.jsxs(Bn,{type:"button",onClick:()=>te(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(Al,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(Bn,{type:"button",$active:oe==="ISO",onClick:()=>{Ie(null),me("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(Bn,{type:"button",$active:oe==="TOP",onClick:()=>me("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(Bn,{type:"button",$active:oe==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(oe==="FIRST_PERSON")zs();else{const m=_r||((Pe==null?void 0:Pe.sectors)||[]).find(P=>Number(P.id)===Number(nn==null?void 0:nn.sector_id))||((Pe==null?void 0:Pe.sectors)||[])[0]||null;$r(m)}},title:oe==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Sh,{size:13}),r.jsx("span",{children:oe==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(Bn,{type:"button",$active:oe==="FOCUS",onClick:()=>me("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(Bn,{type:"button",$active:oe==="ORBIT",onClick:()=>me(m=>m==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),ls&&r.jsxs(r.Fragment,{children:[r.jsx(ro,{"aria-hidden":"true"}),r.jsxs(Bn,{type:"button","data-floor-btn":"ALL",$active:ye==="ALL",onClick:()=>{Ae("ALL"),Ie(null),(oe==="FIRST_PERSON"||oe==="SECTOR")&&me("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",Gn.length,")"]}),Gn.map(m=>r.jsxs(Bn,{type:"button","data-floor-btn":String(m),$active:Number(ye)===m,onClick:()=>{Ae(m),Ie(null),(oe==="FIRST_PERSON"||oe==="SECTOR")&&me("ISO")},title:`Exibir ${m}º andar em corte aberto`,children:[m,"º Andar"]},`fl-btn-${m}`))]}),r.jsx(ro,{"aria-hidden":"true"}),r.jsxs(Bn,{type:"button",$active:rr.furniture,onClick:()=>Fr("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(Hy,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(Bn,{type:"button",$active:rr.labels,onClick:()=>Fr("labels"),title:"Alternar rótulos das estações",children:[r.jsx(Uy,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsxs(Bn,{type:"button","data-quality-toggle":"true",$active:wt==="HIGH",onClick:()=>{qe(m=>{const P=m==="HIGH"?"BALANCED":m==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",P)}catch{}return P})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(eg,{size:13}),r.jsx("span",{children:wt==="HIGH"?"Realista":wt==="BALANCED"?"Equilibrado":"Fluido"})]}),((Br=e.user)==null?void 0:Br.role)==="ADMIN_N2"&&Pe&&fa.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(ro,{"aria-hidden":"true"}),r.jsxs(Bn,{type:"button","data-reorganize-layout":"true",disabled:Fs,onClick:()=>Ds(Pe.id),title:`${fa.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(uo,{size:13}),r.jsx("span",{children:Fs?"Organizando...":"Organizar corredores"})]})]}),r.jsx(ro,{"aria-hidden":"true"}),r.jsx(Bn,{type:"button",onClick:()=>te(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(Al,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Rn||He!=="ALL")&&r.jsxs(Ev,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[y1.filter(m=>m.id!=="IDLE"||Me.supportsIdleCount>0||Me.idle>0).map(m=>{const P={ALL:Me.total,ONLINE:Me.online,WARNING:Me.warning,CRITICAL:Me.critical,OFFLINE:Me.offline,OFFLINE_24H:Me.offline24h,IDLE:Me.idle,MESSAGES:Me.withMessages},S={ALL:{dot:he.colors.textSecondary,tone:he.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:vt.NORMAL.accent,tone:vt.NORMAL.text,bg:vt.NORMAL.pillBg},WARNING:{dot:vt.WARNING.accent,tone:vt.WARNING.text,bg:vt.WARNING.pillBg},CRITICAL:{dot:vt.CRITICAL.accent,tone:vt.CRITICAL.text,bg:vt.CRITICAL.pillBg},OFFLINE:{dot:vt.OFFLINE.accent,tone:vt.OFFLINE.text,bg:vt.OFFLINE.pillBg},OFFLINE_24H:{dot:vt.OFFLINE_24H.accent,tone:vt.OFFLINE_24H.text,bg:vt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:na,tone:na,bg:"rgba(15, 118, 110, 0.12)"}},O=S[m.id]||S.ALL,Y=P[m.id]??0,de=He===m.id;return r.jsxs(Cv,{type:"button","data-map-filter":m.id,$active:de,$zero:Y===0&&m.id!=="ALL",$dot:O.dot,$tone:O.tone,$activeBg:O.bg,"aria-pressed":de,onClick:()=>Nt(Fe=>Fe===m.id&&m.id!=="ALL"?"ALL":m.id),children:[m.id==="MESSAGES"?r.jsx(oo,{size:11}):m.id==="OFFLINE_24H"?r.jsx(Is,{size:11}):m.id==="IDLE"?r.jsx(wh,{size:11}):m.id==="CRITICAL"?r.jsx(Ky,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:m.label}),r.jsx("span",{className:"f-cnt",children:Y})]},m.id)}),He!=="ALL"&&r.jsxs(qu,{type:"button",onClick:()=>Nt("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(gh,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(Rv,{children:[(()=>{const P=[...Rt.map(O=>({machine:O,info:Ku(O,Tn)})).filter(({info:O})=>O.isInactive24h).filter(({machine:O})=>!L.some(Y=>Number(Y.machine_id)===Number(O.id)&&Y.metric_name==="INACTIVITY_24H"&&Y.status!=="RESOLVED")).map(({machine:O,info:Y})=>({id:`live-inact-${O.id}`,machine_id:O.id,hostname:O.hostname,unit_name:O.unit_name||(Pe==null?void 0:Pe.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:Y.mode==="OFFLINE"?`Sem comunicação há ${Yo(Y.seconds)} (>24h).`:`Ligado sem interação há ${Yo(Y.seconds)} (>24h).`})),...L],S=P.filter(O=>O.status!=="RESOLVED").length;return jt?r.jsxs(Av,{type:"button",onClick:()=>Wn(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(Wy,{size:15}),r.jsx("span",{children:"Painel"}),S>0&&r.jsx("span",{className:"alert-pill",children:S})]}):r.jsxs(Tv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(Vu,{children:[r.jsxs(Gu,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${At.total} PCs`,children:[Me.total," PCs"]}),r.jsx(Xi,{type:"button",onClick:()=>Wn(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(Id,{size:14})})]})]}),r.jsxs(Pv,{children:[r.jsxs(yl,{$color:he.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:Me.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(yl,{$color:he.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:Me.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(yl,{$color:he.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:Me.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(yl,{$color:he.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:Me.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(Me.offline24h>0||Me.totalPendingMessages>0||Me.idle>0)&&r.jsxs($v,{children:[Me.offline24h>0&&r.jsxs(Wu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>Nt(O=>O==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(Is,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:Me.offline24h})]})]}),Me.totalPendingMessages>0&&r.jsxs(Wu,{type:"button",$color:na,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>Nt(O=>O==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(oo,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:Me.totalPendingMessages})]})]}),Me.idle>0&&r.jsxs(Wu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>Nt(O=>O==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(wh,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:Me.idle})]})]})]})]}),r.jsxs(Vu,{children:[r.jsxs(Gu,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Pe==null?void 0:Pe.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[se&&r.jsxs(qu,{type:"button",onClick:()=>{Ie(null),me("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(gh,{size:12}),r.jsx("span",{children:"Geral"})]}),Vn&&Pe&&r.jsxs(qu,{type:"button",onClick:()=>wn("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(Iu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Pe==null?void 0:Pe.sectors)||[]).length===0?r.jsxs(om,{children:["Nenhum setor cadastrado."," ",Vn&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(Mv,{children:(ls?Gn:[null]).map(O=>{const Y=O===null?(Pe==null?void 0:Pe.sectors)||[]:((Pe==null?void 0:Pe.sectors)||[]).filter(de=>gr(de)===O);return r.jsxs(Ut.Fragment,{children:[O!==null&&r.jsxs("button",{type:"button",onClick:()=>{Ae(O),Ie(null),me("ISO")},style:{border:"none",background:Number(ye)===O?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(ye)===O?he.colors.brandPrimary:he.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:O>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:O===1?"1º Andar (Térreo)":`${O}º Andar`}),r.jsxs("span",{children:[Y.length," salas"]})]}),Y.map(de=>{const Fe=Rt.filter(ut=>Number(ut.sector_id)===Number(de.id)),zn=se===de.id;return r.jsxs(zv,{$selected:zn,onClick:()=>{zn?(Ie(null),me("ISO")):(ls&&Ae(gr(de)),Ie(de.id),me("SECTOR"))},title:`Filtrar e aproximar no setor ${ge(de.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:ge(de.name)}),r.jsx("div",{className:"s-code",children:de.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:Fe.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(Xi,{type:"button",title:`Entrar em ${ge(de.name)} (1ª pessoa)`,"aria-label":`Entrar em ${ge(de.name)} em primeira pessoa`,onClick:ut=>{ut.stopPropagation(),$r(de)},children:r.jsx(Sh,{size:13})}),Vn&&r.jsxs(r.Fragment,{children:[r.jsx(Xi,{type:"button",title:`Editar setor ${ge(de.name)}`,"aria-label":`Editar setor ${ge(de.name)}`,onClick:ut=>{ut.stopPropagation(),wn("EDIT_SECTOR",de)},children:r.jsx(Rl,{size:13})}),r.jsx(Xi,{type:"button",$danger:!0,title:`Excluir setor ${ge(de.name)}`,"aria-label":`Excluir setor ${ge(de.name)}`,onClick:ut=>{ut.stopPropagation(),wn("DELETE_SECTOR",de)},children:r.jsx(Ll,{size:13})})]})]})]})]},de.id)})]},`rail-fl-${O??"all"}`)})})]}),r.jsxs(Vu,{children:[r.jsxs(Gu,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[S," ",S===1?"ativo":"ativos"]})]}),P.length===0?r.jsx(om,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):P.slice(0,5).map(O=>r.jsxs(Lv,{type:"button",$severity:O.severity,$clickable:!!O.machine_id,onClick:()=>{O.machine_id&&(G(Number(O.machine_id)),me("FOCUS"),Yt())},title:O.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:ge(O.hostname||`PC #${O.machine_id}`)}),r.jsx("span",{className:"a-tag",children:O.metric_name==="INACTIVITY_24H"&&O.status!=="RESOLVED"?"Inativo >24h":O.status||O.severity})]}),r.jsx("div",{className:"a-msg",children:ge(O.message)}),r.jsxs("div",{className:"a-meta",children:[ge(O.unit_name||""),O.external_ticket_id?` · #${O.external_ticket_id}`:""]})]},O.id||O.incident_key))]})]})})(),!br&&(Re==null?void 0:Re.machine)&&r.jsxs(Nv,{type:"button","data-drawer-reopen":"true",onClick:()=>Yt(),title:`Abrir inspetor de ${ge(Re.machine.hostname)}`,children:[r.jsx(ia,{size:14}),r.jsx("span",{children:ge(Re.machine.hostname)})]})]}),r.jsxs(Ov,{children:[r.jsxs(Fv,{type:"button",$collapsed:hn,onClick:()=>Lr(m=>!m),"aria-expanded":!hn,"aria-controls":"rmm-bottom-dock","aria-label":hn?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(Al,{size:13})}),r.jsx("span",{children:hn?`${Rt.length} ${Rt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(Dv,{id:"rmm-bottom-dock",$collapsed:hn,"aria-hidden":hn,children:[r.jsxs(Bv,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:ge((Pe==null?void 0:Pe.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[ct.length," de ",Rt.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(Qm,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:os,onChange:m=>vr(m.target.value)})]})]}),ct.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:he.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),r.jsx("button",{type:"button",onClick:Nr,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:he.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),ct.map(m=>{const P=he.colors.status[m.health_status]||he.colors.status.NORMAL,S=(nn==null?void 0:nn.id)===m.id,O=Math.min(100,Math.max(0,Number(m.cpu_usage_pct||0))),Y=Math.min(100,Math.max(0,Number(m.ram_usage_pct||0))),de=Math.min(100,Math.max(0,Number(m.disk_usage_pct||0))),Fe=Math.max(0,Math.floor(Number(m.idle_seconds||0))),zn=kd(m.agent_version,"2.3.0"),ut=Ku(m,Tn),Ln=m.last_seen_at?Math.max(0,Math.floor((Tn-new Date(m.last_seen_at).getTime())/1e3)):0,bo=ut.isInactive24h?`Inativo >24h (${Yo(ut.seconds)})`:m.health_status==="OFFLINE"?`Desligado há ${Yo(Ln)}`:zn?`Ativo (${m.agent_version||"2.2.0"})`:Fe<180?`Em uso (${Yo(Fe)})`:`Ocioso há ${Yo(Fe)}`,vo=ut.isInactive24h?he.colors.status.CRITICAL:m.health_status==="OFFLINE"?he.colors.status.OFFLINE:Fe<180?he.colors.status.NORMAL:he.colors.status.WARNING,Ws=m.health_status==="NORMAL"?"Online":m.health_status==="WARNING"?"Atenção":m.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(Hv,{type:"button",$selected:S,$inact:ut.isInactive24h,$prnOk:!!m.spooler_running,onClick:()=>{G(m.id),Pn(m),me("FOCUS"),Yt()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(Uu,{$color:P}),m.sector_code]}),r.jsx("span",{children:Ws})]}),r.jsxs("div",{className:"n-host",children:[r.jsx("span",{children:m.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(m.pending_messages_count||0)>0&&r.jsxs("span",{title:`${m.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:na,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(oo,{size:10}),m.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:m.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx($s,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",O.toFixed(0),"% · RAM ",Y.toFixed(0),"% · ",m.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:vo},children:[ut.isInactive24h&&r.jsx(uo,{size:12}),r.jsx("span",{children:bo})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${O.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${O}%`,background:he.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${Y.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${Y}%`,background:he.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${de.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${de}%`,background:he.colors.status.OFFLINE}})})]})]},m.id)})]})]})]}),(!jt||br&&Re)&&r.jsx(kv,{onClick:()=>{Wn(!0),lt(!1)},"aria-hidden":"true"}),br&&Re&&r.jsx(ib,{token:e.token,diagnostics:Re,units:h,chatMessages:R,taskCatalog:K,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:yr,policySyncNonce:Wt,remoteSyncNonce:Je,energySyncNonce:qt,onManageMachinePolicies:m=>{Ve("POLICIES"),Rs(m||null),Q("SETTINGS")},onOpenRemoteSettings:()=>{Ve("REMOTE"),Q("SETTINGS")},onOpenMachineAudit:((xo=e.user)==null?void 0:xo.role)==="ADMIN_N2"?m=>{m!=null&&m.id&&(ss({machineId:Number(m.id),hostname:m.hostname||"",ipAddress:m.ip_address||"",unitName:m.unit_name||"",sectorName:m.sector_name||"",nonce:Date.now()}),Q("MONITORING"))}:null,onDispatchTask:pt,onLoadPrinters:Xe,onRefreshTelemetryNow:Kt,onUpdateMachineAgent:Tt,onSendMessage:Pt,onAckMessages:Mn,onUpdateLocation:Sn,onDeleteMachine:Ls,onFocusCamera:()=>me("FOCUS"),onClose:()=>lt(!1)})]}):r.jsx(pv,{$lockScroll:M==="MESSAGES",children:r.jsxs(w.Suspense,{fallback:r.jsx(fv,{children:"Carregando módulo..."}),children:[M==="NETWORK"&&r.jsx(av,{units:h,allMachines:C,networkDevices:at,energyByUnit:pn,nowTimestamp:Tn,socketConnected:pe,onOpenUnitInMap:Ft,onOpenMachineChatInMap:Ps,onRefreshFleet:()=>Ke(e.token,y,xe)}),M==="MESSAGES"&&r.jsx(lv,{token:e.token,currentUser:e.user,units:h,allMachines:C,alerts:L,nowTimestamp:Tn,targetMachineRequest:_,latestMessageEvent:ue,latestAckEvent:fe,latestDeliveredEvent:we,latestTaskEvent:De,onOpenMachineInMap:nt,onRefreshUnits:()=>ze.getUnits(e.token).then(m=>x(m.units||[])).catch(()=>{})}),M==="INVENTORY"&&r.jsx(sv,{token:e.token,units:h,allMachines:C,networkDevices:at,networkSyncNonce:_t,latestDiscoveryEvent:Un,currentUser:e.user,latestAgentVersion:(re==null?void 0:re.latest_version)||"2.10.0-native-exe",onOpenMachineInMap:nt,onOpenUnitInMap:(m,P)=>{const S=h.find(O=>Number(O.id)===Number(m));S&&Ft(S),P&&V(P)},onUpdateLocation:Sn,onRevokeMachine:or,onRefreshFleet:()=>Ke(e.token,y,xe)}),M==="MONITORING"&&r.jsx(ov,{token:e.token,units:h,allMachines:C,alerts:L,networkAlerts:un,currentUser:e.user,latestAuditEvent:H,auditTargetRequest:As,onConsumeAuditTarget:()=>ss(null),energySyncNonce:qt,unseenAlertsCount:W,onMarkAlertsSeen:be,onOpenMachineInMap:nt,onOpenEnergySettings:()=>{bn("TARIFF"),Ve("ENERGY"),Q("SETTINGS")},onOpenPowerSchedules:()=>{bn("SHUTDOWN"),Ve("ENERGY"),Q("SETTINGS")},onRefreshFleet:()=>Ke(e.token,y,xe)}),M==="SETTINGS"&&r.jsx(iv,{token:e.token,currentUser:e.user,units:h,allMachines:C,agentInfo:re,onDownloadAgent:Nr,onRevokeMachine:or,initialSection:Ze,energyInitialSubTab:Hn,policySyncNonce:Wt,remoteSyncNonce:Je,powerSyncNonce:We,policyTargetMachine:rs,onClearPolicyTarget:()=>Rs(null)})]})}),r.jsxs(vv,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(Qi,{type:"button",$active:M==="NETWORK",onClick:()=>{st(!1),Q("NETWORK")},children:[r.jsx(ei,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Qi,{type:"button",$active:M==="MAP",onClick:()=>{st(!1),Q("MAP")},children:[r.jsx(Ru,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Qi,{type:"button",$active:M==="MESSAGES",$badgeTone:"msg",onClick:()=>{st(!1),Q("MESSAGES")},children:[r.jsx(oo,{size:18}),r.jsx("span",{children:"Mensagens"}),Te>0&&r.jsx("span",{className:"b-badge",children:Te>99?"99+":Te})]}),r.jsxs(Qi,{type:"button",$active:M==="INVENTORY",onClick:()=>{st(!1),Q("INVENTORY")},children:[r.jsx(Au,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Qi,{type:"button",$active:M==="MONITORING"||M==="SETTINGS"||vn,onClick:()=>st(m=>!m),children:[r.jsx(jh,{size:18}),r.jsx("span",{children:"Mais"}),W>0&&r.jsx("span",{className:"b-badge",children:W>99?"99+":W})]})]}),vn&&r.jsx(yv,{"data-mobile-nav-backdrop":"true",onClick:()=>st(!1),children:r.jsxs(bv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:m=>m.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(sm,{children:[r.jsx(zl,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:he.colors.textSecondary},children:pe?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(Yi,{type:"button",$iconOnly:!0,onClick:()=>st(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(ts,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:rm(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:dd(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[nm[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(fr,{type:"button",$active:M==="NETWORK",onClick:()=>{Q("NETWORK"),st(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ei,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(fr,{type:"button",$active:M==="MAP",onClick:()=>{Q("MAP"),st(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ru,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(fr,{type:"button",$active:M==="MESSAGES",onClick:()=>{Q("MESSAGES"),st(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(oo,{size:17}),r.jsx("span",{children:"Mensagens"})]}),Te>0&&r.jsx("span",{className:"item-badge msg",children:Te})]}),r.jsx(fr,{type:"button",$active:M==="INVENTORY",onClick:()=>{Q("INVENTORY"),st(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Au,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(fr,{type:"button",$active:M==="MONITORING",onClick:()=>{Q("MONITORING"),st(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(bh,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),W>0&&r.jsx("span",{className:"item-badge",children:W})]}),r.jsx(fr,{type:"button",$active:M==="SETTINGS",onClick:()=>{Q("SETTINGS"),st(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(vh,{size:17}),r.jsx("span",{children:"Configurações"})]})}),Vn&&M==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(fr,{type:"button",onClick:()=>{st(!1),wn("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Iu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Pe&&r.jsx(fr,{type:"button",onClick:()=>{st(!1),wn("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Rl,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[r.jsx(fr,{type:"button",onClick:()=>{st(!1),Nr()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(xh,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((us=e.user)==null?void 0:us.role)==="ADMIN_N2"&&r.jsx(fr,{type:"button",onClick:()=>{st(!1),p({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ud,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(fr,{type:"button",$danger:!0,onClick:()=>{st(!1),kr("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(yh,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(Zb,{isOpen:jr.isOpen,initialMode:jr.mode,units:h,activeUnit:Pe,targetSector:jr.targetSector,machines:Rt,onClose:mo,onCreateUnit:Os,onUpdateUnit:cs,onDeleteUnit:ui,onCreateSector:ha,onUpdateSector:Ir,onDeleteSector:di,onApplyCorporateTemplate:((ma=e.user)==null?void 0:ma.role)==="ADMIN_N2"?ci:null,onReorganizeUnitLayout:((yo=e.user)==null?void 0:yo.role)==="ADMIN_N2"?Ds:null,defaultFloorLevel:ye!=="ALL"?Number(ye):1}),In&&M==="MAP"&&r.jsx(Nb,{token:e.token,deviceId:In,currentUser:e.user,syncNonce:_t,onClose:()=>V(null),onDeletedDevice:()=>{V(null),Ke(e.token,y,xe)},onUpdatedDevice:()=>Ke(e.token,y,xe),onOpenProbeMachine:m=>{V(null);const P=C.find(S=>Number(S.id)===Number(m));P&&nt(P)}}),d.open&&r.jsx(Uv,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(Wv,{onClick:m=>m.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[At.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&r.jsx("div",{className:"modal-result",children:d.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(Gv,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&r.jsx(Vv,{type:"button",disabled:d.busy,onClick:xt,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}Px.createRoot(document.getElementById("root")).render(r.jsx(Ut.StrictMode,{children:r.jsx(qv,{})}));export{Hy as $,ze as A,Qm as B,Bh as C,sg as D,Ol as E,tv as F,Zm as G,vh as H,wh as I,Iu as J,Hh as K,ab as L,na as M,Dl as N,Nb as O,ts as P,er as Q,Ut as R,sw as S,ti as T,Jo as U,lo as V,ev as W,kd as X,_h as Y,xh as Z,Qv as _,ng as a,Xo as a0,Rl as a1,Fl as a2,qy as a3,gl as a4,ei as a5,ia as a6,$s as a7,Rd as a8,Au as a9,Jv as aa,Ll as ab,Xm as ac,Bi as ad,Dy as ae,Xv as af,Gy as ag,Yv as ah,Jm as ai,Id as aj,cd as ak,w1 as al,zl as am,vt as an,Zv as ao,ew as ap,tw as aq,nw as ar,he as as,Ru as at,rw as au,Qy as av,By as aw,Pu as ax,eg as ay,gr as b,iw as c,rg as d,oo as e,ge as f,og as g,N as h,ow as i,r as j,Ky as k,uo as l,Is as m,_s as n,Yy as o,qo as p,ag as q,w as r,lw as s,Sh as t,gh as u,aw as v,v1 as w,Px as x,hd as y,Nx as z};
