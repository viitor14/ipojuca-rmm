const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-BNkEtCvN.js","assets/assetLoader-CosmhK6s.js","assets/ModelShowcase-DfkKqggK.js","assets/MonitoringAuditView-DDQRak6g.js","assets/RemoteRecordingPlayerModal-2vNrmeDH.js","assets/SettingsView-ko9RL5Gv.js"])))=>i.map(i=>d[i]);
(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const h of p.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function i(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=i(d);fetch(d.href,p)}})();function _x(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var gu={exports:{}},Oi={},xu={exports:{}},We={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uf;function Ex(){if(Uf)return We;Uf=1;var e=Symbol.for("react.element"),s=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),h=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),F=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),D=Symbol.iterator;function M(w){return w===null||typeof w!="object"?null:(w=D&&w[D]||w["@@iterator"],typeof w=="function"?w:null)}var Q={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ne=Object.assign,te={};function H(w,L,Ne){this.props=w,this.context=L,this.refs=te,this.updater=Ne||Q}H.prototype.isReactComponent={},H.prototype.setState=function(w,L){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,L,"setState")},H.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function U(){}U.prototype=H.prototype;function E(w,L,Ne){this.props=w,this.context=L,this.refs=te,this.updater=Ne||Q}var I=E.prototype=new U;I.constructor=E,ne(I,H.prototype),I.isPureReactComponent=!0;var ce=Array.isArray,G=Object.prototype.hasOwnProperty,he={current:null},ie={key:!0,ref:!0,__self:!0,__source:!0};function Se(w,L,Ne){var fe,ee={},re=null,xe=null;if(L!=null)for(fe in L.ref!==void 0&&(xe=L.ref),L.key!==void 0&&(re=""+L.key),L)G.call(L,fe)&&!ie.hasOwnProperty(fe)&&(ee[fe]=L[fe]);var ve=arguments.length-2;if(ve===1)ee.children=Ne;else if(1<ve){for(var Ae=Array(ve),z=0;z<ve;z++)Ae[z]=arguments[z+2];ee.children=Ae}if(w&&w.defaultProps)for(fe in ve=w.defaultProps,ve)ee[fe]===void 0&&(ee[fe]=ve[fe]);return{$$typeof:e,type:w,key:re,ref:xe,props:ee,_owner:he.current}}function g(w,L){return{$$typeof:e,type:w.type,key:L,ref:w.ref,props:w.props,_owner:w._owner}}function Fe(w){return typeof w=="object"&&w!==null&&w.$$typeof===e}function de(w){var L={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(Ne){return L[Ne]})}var be=/\/+/g;function V(w,L){return typeof w=="object"&&w!==null&&w.key!=null?de(""+w.key):L.toString(36)}function oe(w,L,Ne,fe,ee){var re=typeof w;(re==="undefined"||re==="boolean")&&(w=null);var xe=!1;if(w===null)xe=!0;else switch(re){case"string":case"number":xe=!0;break;case"object":switch(w.$$typeof){case e:case s:xe=!0}}if(xe)return xe=w,ee=ee(xe),w=fe===""?"."+V(xe,0):fe,ce(ee)?(Ne="",w!=null&&(Ne=w.replace(be,"$&/")+"/"),oe(ee,L,Ne,"",function(z){return z})):ee!=null&&(Fe(ee)&&(ee=g(ee,Ne+(!ee.key||xe&&xe.key===ee.key?"":(""+ee.key).replace(be,"$&/")+"/")+w)),L.push(ee)),1;if(xe=0,fe=fe===""?".":fe+":",ce(w))for(var ve=0;ve<w.length;ve++){re=w[ve];var Ae=fe+V(re,ve);xe+=oe(re,L,Ne,Ae,ee)}else if(Ae=M(w),typeof Ae=="function")for(w=Ae.call(w),ve=0;!(re=w.next()).done;)re=re.value,Ae=fe+V(re,ve++),xe+=oe(re,L,Ne,Ae,ee);else if(re==="object")throw L=String(w),Error("Objects are not valid as a React child (found: "+(L==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":L)+"). If you meant to render a collection of children, use an array instead.");return xe}function Ie(w,L,Ne){if(w==null)return w;var fe=[],ee=0;return oe(w,fe,"","",function(re){return L.call(Ne,re,ee++)}),fe}function Re(w){if(w._status===-1){var L=w._result;L=L(),L.then(function(Ne){(w._status===0||w._status===-1)&&(w._status=1,w._result=Ne)},function(Ne){(w._status===0||w._status===-1)&&(w._status=2,w._result=Ne)}),w._status===-1&&(w._status=0,w._result=L)}if(w._status===1)return w._result.default;throw w._result}var Ee={current:null},R={transition:null},B={ReactCurrentDispatcher:Ee,ReactCurrentBatchConfig:R,ReactCurrentOwner:he};function q(){throw Error("act(...) is not supported in production builds of React.")}return We.Children={map:Ie,forEach:function(w,L,Ne){Ie(w,function(){L.apply(this,arguments)},Ne)},count:function(w){var L=0;return Ie(w,function(){L++}),L},toArray:function(w){return Ie(w,function(L){return L})||[]},only:function(w){if(!Fe(w))throw Error("React.Children.only expected to receive a single React element child.");return w}},We.Component=H,We.Fragment=i,We.Profiler=d,We.PureComponent=E,We.StrictMode=l,We.Suspense=y,We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=B,We.act=q,We.cloneElement=function(w,L,Ne){if(w==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+w+".");var fe=ne({},w.props),ee=w.key,re=w.ref,xe=w._owner;if(L!=null){if(L.ref!==void 0&&(re=L.ref,xe=he.current),L.key!==void 0&&(ee=""+L.key),w.type&&w.type.defaultProps)var ve=w.type.defaultProps;for(Ae in L)G.call(L,Ae)&&!ie.hasOwnProperty(Ae)&&(fe[Ae]=L[Ae]===void 0&&ve!==void 0?ve[Ae]:L[Ae])}var Ae=arguments.length-2;if(Ae===1)fe.children=Ne;else if(1<Ae){ve=Array(Ae);for(var z=0;z<Ae;z++)ve[z]=arguments[z+2];fe.children=ve}return{$$typeof:e,type:w.type,key:ee,ref:re,props:fe,_owner:xe}},We.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},w.Provider={$$typeof:p,_context:w},w.Consumer=w},We.createElement=Se,We.createFactory=function(w){var L=Se.bind(null,w);return L.type=w,L},We.createRef=function(){return{current:null}},We.forwardRef=function(w){return{$$typeof:x,render:w}},We.isValidElement=Fe,We.lazy=function(w){return{$$typeof:C,_payload:{_status:-1,_result:w},_init:Re}},We.memo=function(w,L){return{$$typeof:F,type:w,compare:L===void 0?null:L}},We.startTransition=function(w){var L=R.transition;R.transition={};try{w()}finally{R.transition=L}},We.unstable_act=q,We.useCallback=function(w,L){return Ee.current.useCallback(w,L)},We.useContext=function(w){return Ee.current.useContext(w)},We.useDebugValue=function(){},We.useDeferredValue=function(w){return Ee.current.useDeferredValue(w)},We.useEffect=function(w,L){return Ee.current.useEffect(w,L)},We.useId=function(){return Ee.current.useId()},We.useImperativeHandle=function(w,L,Ne){return Ee.current.useImperativeHandle(w,L,Ne)},We.useInsertionEffect=function(w,L){return Ee.current.useInsertionEffect(w,L)},We.useLayoutEffect=function(w,L){return Ee.current.useLayoutEffect(w,L)},We.useMemo=function(w,L){return Ee.current.useMemo(w,L)},We.useReducer=function(w,L,Ne){return Ee.current.useReducer(w,L,Ne)},We.useRef=function(w){return Ee.current.useRef(w)},We.useState=function(w){return Ee.current.useState(w)},We.useSyncExternalStore=function(w,L,Ne){return Ee.current.useSyncExternalStore(w,L,Ne)},We.useTransition=function(){return Ee.current.useTransition()},We.version="18.3.1",We}var Wf;function hd(){return Wf||(Wf=1,xu.exports=Ex()),xu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vf;function Cx(){if(Vf)return Oi;Vf=1;var e=hd(),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function h(x,y,F){var C,D={},M=null,Q=null;F!==void 0&&(M=""+F),y.key!==void 0&&(M=""+y.key),y.ref!==void 0&&(Q=y.ref);for(C in y)l.call(y,C)&&!p.hasOwnProperty(C)&&(D[C]=y[C]);if(x&&x.defaultProps)for(C in y=x.defaultProps,y)D[C]===void 0&&(D[C]=y[C]);return{$$typeof:s,type:x,key:M,ref:Q,props:D,_owner:d.current}}return Oi.Fragment=i,Oi.jsx=h,Oi.jsxs=h,Oi}var Gf;function $x(){return Gf||(Gf=1,gu.exports=Cx()),gu.exports}var r=$x(),v=hd();const Wt=_x(v);var ll={},yu={exports:{}},Rn={},bu={exports:{}},vu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qf;function Ix(){return qf||(qf=1,(function(e){function s(R,B){var q=R.length;R.push(B);e:for(;0<q;){var w=q-1>>>1,L=R[w];if(0<d(L,B))R[w]=B,R[q]=L,q=w;else break e}}function i(R){return R.length===0?null:R[0]}function l(R){if(R.length===0)return null;var B=R[0],q=R.pop();if(q!==B){R[0]=q;e:for(var w=0,L=R.length,Ne=L>>>1;w<Ne;){var fe=2*(w+1)-1,ee=R[fe],re=fe+1,xe=R[re];if(0>d(ee,q))re<L&&0>d(xe,ee)?(R[w]=xe,R[re]=q,w=re):(R[w]=ee,R[fe]=q,w=fe);else if(re<L&&0>d(xe,q))R[w]=xe,R[re]=q,w=re;else break e}}return B}function d(R,B){var q=R.sortIndex-B.sortIndex;return q!==0?q:R.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;e.unstable_now=function(){return p.now()}}else{var h=Date,x=h.now();e.unstable_now=function(){return h.now()-x}}var y=[],F=[],C=1,D=null,M=3,Q=!1,ne=!1,te=!1,H=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(R){for(var B=i(F);B!==null;){if(B.callback===null)l(F);else if(B.startTime<=R)l(F),B.sortIndex=B.expirationTime,s(y,B);else break;B=i(F)}}function ce(R){if(te=!1,I(R),!ne)if(i(y)!==null)ne=!0,Re(G);else{var B=i(F);B!==null&&Ee(ce,B.startTime-R)}}function G(R,B){ne=!1,te&&(te=!1,U(Se),Se=-1),Q=!0;var q=M;try{for(I(B),D=i(y);D!==null&&(!(D.expirationTime>B)||R&&!de());){var w=D.callback;if(typeof w=="function"){D.callback=null,M=D.priorityLevel;var L=w(D.expirationTime<=B);B=e.unstable_now(),typeof L=="function"?D.callback=L:D===i(y)&&l(y),I(B)}else l(y);D=i(y)}if(D!==null)var Ne=!0;else{var fe=i(F);fe!==null&&Ee(ce,fe.startTime-B),Ne=!1}return Ne}finally{D=null,M=q,Q=!1}}var he=!1,ie=null,Se=-1,g=5,Fe=-1;function de(){return!(e.unstable_now()-Fe<g)}function be(){if(ie!==null){var R=e.unstable_now();Fe=R;var B=!0;try{B=ie(!0,R)}finally{B?V():(he=!1,ie=null)}}else he=!1}var V;if(typeof E=="function")V=function(){E(be)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,Ie=oe.port2;oe.port1.onmessage=be,V=function(){Ie.postMessage(null)}}else V=function(){H(be,0)};function Re(R){ie=R,he||(he=!0,V())}function Ee(R,B){Se=H(function(){R(e.unstable_now())},B)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(R){R.callback=null},e.unstable_continueExecution=function(){ne||Q||(ne=!0,Re(G))},e.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):g=0<R?Math.floor(1e3/R):5},e.unstable_getCurrentPriorityLevel=function(){return M},e.unstable_getFirstCallbackNode=function(){return i(y)},e.unstable_next=function(R){switch(M){case 1:case 2:case 3:var B=3;break;default:B=M}var q=M;M=B;try{return R()}finally{M=q}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(R,B){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var q=M;M=R;try{return B()}finally{M=q}},e.unstable_scheduleCallback=function(R,B,q){var w=e.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?w+q:w):q=w,R){case 1:var L=-1;break;case 2:L=250;break;case 5:L=1073741823;break;case 4:L=1e4;break;default:L=5e3}return L=q+L,R={id:C++,callback:B,priorityLevel:R,startTime:q,expirationTime:L,sortIndex:-1},q>w?(R.sortIndex=q,s(F,R),i(y)===null&&R===i(F)&&(te?(U(Se),Se=-1):te=!0,Ee(ce,q-w))):(R.sortIndex=L,s(y,R),ne||Q||(ne=!0,Re(G))),R},e.unstable_shouldYield=de,e.unstable_wrapCallback=function(R){var B=M;return function(){var q=M;M=B;try{return R.apply(this,arguments)}finally{M=q}}}})(vu)),vu}var Kf;function Rx(){return Kf||(Kf=1,bu.exports=Ix()),bu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yf;function Ax(){if(Yf)return Rn;Yf=1;var e=hd(),s=Rx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function p(t,n){h(t,n),h(t+"Capture",n)}function h(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var x=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),y=Object.prototype.hasOwnProperty,F=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,C={},D={};function M(t){return y.call(D,t)?!0:y.call(C,t)?!1:F.test(t)?D[t]=!0:(C[t]=!0,!1)}function Q(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function ne(t,n,o,a){if(n===null||typeof n>"u"||Q(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function te(t,n,o,a,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var H={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){H[t]=new te(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];H[n]=new te(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){H[t]=new te(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){H[t]=new te(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){H[t]=new te(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){H[t]=new te(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){H[t]=new te(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){H[t]=new te(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){H[t]=new te(t,5,!1,t.toLowerCase(),null,!1,!1)});var U=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(U,E);H[n]=new te(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(U,E);H[n]=new te(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(U,E);H[n]=new te(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){H[t]=new te(t,1,!1,t.toLowerCase(),null,!1,!1)}),H.xlinkHref=new te("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){H[t]=new te(t,1,!1,t.toLowerCase(),null,!0,!0)});function I(t,n,o,a){var c=H.hasOwnProperty(n)?H[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(ne(n,o,c,a)&&(o=null),a||c===null?M(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var ce=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,G=Symbol.for("react.element"),he=Symbol.for("react.portal"),ie=Symbol.for("react.fragment"),Se=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),Fe=Symbol.for("react.provider"),de=Symbol.for("react.context"),be=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),oe=Symbol.for("react.suspense_list"),Ie=Symbol.for("react.memo"),Re=Symbol.for("react.lazy"),Ee=Symbol.for("react.offscreen"),R=Symbol.iterator;function B(t){return t===null||typeof t!="object"?null:(t=R&&t[R]||t["@@iterator"],typeof t=="function"?t:null)}var q=Object.assign,w;function L(t){if(w===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);w=n&&n[1]||""}return`
`+w+t}var Ne=!1;function fe(t,n){if(!t||Ne)return"";Ne=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(T){var a=T}Reflect.construct(t,[],n)}else{try{n.call()}catch(T){a=T}t.call(n.prototype)}else{try{throw Error()}catch(T){a=T}t()}}catch(T){if(T&&a&&typeof T.stack=="string"){for(var c=T.stack.split(`
`),u=a.stack.split(`
`),f=c.length-1,b=u.length-1;1<=f&&0<=b&&c[f]!==u[b];)b--;for(;1<=f&&0<=b;f--,b--)if(c[f]!==u[b]){if(f!==1||b!==1)do if(f--,b--,0>b||c[f]!==u[b]){var j=`
`+c[f].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=f&&0<=b);break}}}finally{Ne=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?L(t):""}function ee(t){switch(t.tag){case 5:return L(t.type);case 16:return L("Lazy");case 13:return L("Suspense");case 19:return L("SuspenseList");case 0:case 2:case 15:return t=fe(t.type,!1),t;case 11:return t=fe(t.type.render,!1),t;case 1:return t=fe(t.type,!0),t;default:return""}}function re(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ie:return"Fragment";case he:return"Portal";case g:return"Profiler";case Se:return"StrictMode";case V:return"Suspense";case oe:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case de:return(t.displayName||"Context")+".Consumer";case Fe:return(t._context.displayName||"Context")+".Provider";case be:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ie:return n=t.displayName||null,n!==null?n:re(t.type)||"Memo";case Re:n=t._payload,t=t._init;try{return re(t(n))}catch{}}return null}function xe(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return re(n);case 8:return n===Se?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ve(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ae(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function z(t){var n=Ae(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,u=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){a=""+f,u.call(this,f)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(f){a=""+f},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function et(t){t._valueTracker||(t._valueTracker=z(t))}function Ye(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=Ae(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function jt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ve(t,n){var o=n.checked;return q({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function Be(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=ve(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function _t(t,n){n=n.checked,n!=null&&I(t,"checked",n,!1)}function Sr(t,n){_t(t,n);var o=ve(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?Vt(t,n.type,o):n.hasOwnProperty("defaultValue")&&Vt(t,n.type,ve(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function hn(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function Vt(t,n,o){(n!=="number"||jt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Gt=Array.isArray;function Xe(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+ve(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function en(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return q({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function ot(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(Gt(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:ve(o)}}function qt(t,n){var o=ve(n.value),a=ve(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function mn(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function gn(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Et(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?gn(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var tn,Kt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(tn=tn||document.createElement("div"),tn.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=tn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function Lt(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var Ue={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},nn=["Webkit","ms","Moz","O"];Object.keys(Ue).forEach(function(t){nn.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),Ue[n]=Ue[t]})});function Un(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||Ue.hasOwnProperty(t)&&Ue[t]?(""+n).trim():n+"px"}function jn(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=Un(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var xn=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yn(t,n){if(n){if(xn[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Wn(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vn=null;function rn(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var W=null,nt=null,gt=null;function yt(t){if(t=ji(t)){if(typeof W!="function")throw Error(i(280));var n=t.stateNode;n&&(n=ja(n),W(t.stateNode,t.type,n))}}function zr(t){nt?gt?gt.push(t):gt=[t]:nt=t}function mo(){if(nt){var t=nt,n=gt;if(gt=nt=null,yt(t),n)for(t=0;t<n.length;t++)yt(n[t])}}function as(t,n){return t(n)}function sr(){}var st=!1;function An(t,n,o){if(st)return t(n,o);st=!0;try{return as(t,n,o)}finally{st=!1,(nt!==null||gt!==null)&&(sr(),mo())}}function Tn(t,n){var o=t.stateNode;if(o===null)return null;var a=ja(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var it=!1;if(x)try{var Pn={};Object.defineProperty(Pn,"passive",{get:function(){it=!0}}),window.addEventListener("test",Pn,Pn),window.removeEventListener("test",Pn,Pn)}catch{it=!1}function se(t,n,o,a,c,u,f,b,j){var T=Array.prototype.slice.call(arguments,3);try{n.apply(o,T)}catch(J){this.onError(J)}}var Lr=!1,sn=null,ls=!1,or=null,At={onError:function(t){Lr=!0,sn=t}};function jr(t,n,o,a,c,u,f,b,j){Lr=!1,sn=null,se.apply(At,arguments)}function Mn(t,n,o,a,c,u,f,b,j){if(jr.apply(this,arguments),Lr){if(Lr){var T=sn;Lr=!1,sn=null}else throw Error(i(198));ls||(ls=!0,or=T)}}function on(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function Ot(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function Or(t){if(on(t)!==t)throw Error(i(188))}function ir(t){var n=t.alternate;if(!n){if(n=on(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===o)return Or(c),t;if(u===a)return Or(c),n;u=u.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=u;else{for(var f=!1,b=c.child;b;){if(b===o){f=!0,o=c,a=u;break}if(b===a){f=!0,a=c,o=u;break}b=b.sibling}if(!f){for(b=u.child;b;){if(b===o){f=!0,o=u,a=c;break}if(b===a){f=!0,a=u,o=c;break}b=b.sibling}if(!f)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function cs(t){return t=ir(t),t!==null?us(t):null}function us(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=us(t);if(n!==null)return n;t=t.sibling}return null}var ds=s.unstable_scheduleCallback,ps=s.unstable_cancelCallback,fs=s.unstable_shouldYield,Fr=s.unstable_requestPaint,lt=s.unstable_now,kn=s.unstable_getCurrentPriorityLevel,kr=s.unstable_ImmediatePriority,go=s.unstable_UserBlockingPriority,Gn=s.unstable_NormalPriority,ar=s.unstable_LowPriority,Dr=s.unstable_IdlePriority,Br=null,Ge=null;function Yt(t){if(Ge&&typeof Ge.onCommitFiberRoot=="function")try{Ge.onCommitFiberRoot(Br,t,void 0,(t.current.flags&128)===128)}catch{}}var Qt=Math.clz32?Math.clz32:hs,Pe=Math.log,qn=Math.LN2;function hs(t){return t>>>=0,t===0?32:31-(Pe(t)/qn|0)|0}var Kn=64,zn=4194304;function an(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Nr(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,f=o&268435455;if(f!==0){var b=f&~c;b!==0?a=an(b):(u&=f,u!==0&&(a=an(u)))}else f=o&~c,f!==0?a=an(f):u!==0&&(a=an(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-Qt(n),c=1<<o,a|=t[o],n&=~c;return a}function Hr(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Os(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var f=31-Qt(u),b=1<<f,j=c[f];j===-1?((b&o)===0||(b&a)!==0)&&(c[f]=Hr(b,n)):j<=n&&(t.expiredLanes|=b),u&=~b}}function _r(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function lr(){var t=Kn;return Kn<<=1,(Kn&4194240)===0&&(Kn=64),t}function Ur(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function _(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-Qt(n),t[n]=o}function K(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-Qt(o),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~u}}function ue(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-Qt(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var me=0;function Te(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Je,qe,at,pt,Qe,Ft=!1,Ct=[],ct=null,Tt=null,Nn=null,cr=new Map,Xt=new Map,ln=[],bt="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Dt(t,n){switch(t){case"focusin":case"focusout":ct=null;break;case"dragenter":case"dragleave":Tt=null;break;case"mouseover":case"mouseout":Nn=null;break;case"pointerover":case"pointerout":cr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xt.delete(n.pointerId)}}function Er(t,n,o,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=ji(n),n!==null&&qe(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function xo(t,n,o,a,c){switch(n){case"focusin":return ct=Er(ct,t,n,o,a,c),!0;case"dragenter":return Tt=Er(Tt,t,n,o,a,c),!0;case"mouseover":return Nn=Er(Nn,t,n,o,a,c),!0;case"pointerover":var u=c.pointerId;return cr.set(u,Er(cr.get(u)||null,t,n,o,a,c)),!0;case"gotpointercapture":return u=c.pointerId,Xt.set(u,Er(Xt.get(u)||null,t,n,o,a,c)),!0}return!1}function ms(t){var n=qs(t.target);if(n!==null){var o=on(n);if(o!==null){if(n=o.tag,n===13){if(n=Ot(o),n!==null){t.blockedOn=n,Qe(t.priority,function(){at(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Cr(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=ui(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);Vn=a,o.target.dispatchEvent(a),Vn=null}else return n=ji(o),n!==null&&qe(n),t.blockedOn=o,!1;n.shift()}return!0}function Wr(t,n,o){Cr(t)&&o.delete(n)}function Kl(){Ft=!1,ct!==null&&Cr(ct)&&(ct=null),Tt!==null&&Cr(Tt)&&(Tt=null),Nn!==null&&Cr(Nn)&&(Nn=null),cr.forEach(Wr),Xt.forEach(Wr)}function Fs(t,n){t.blockedOn===n&&(t.blockedOn=null,Ft||(Ft=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,Kl)))}function Ds(t){function n(c){return Fs(c,t)}if(0<Ct.length){Fs(Ct[0],t);for(var o=1;o<Ct.length;o++){var a=Ct[o];a.blockedOn===t&&(a.blockedOn=null)}}for(ct!==null&&Fs(ct,t),Tt!==null&&Fs(Tt,t),Nn!==null&&Fs(Nn,t),cr.forEach(n),Xt.forEach(n),o=0;o<ln.length;o++)a=ln[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<ln.length&&(o=ln[0],o.blockedOn===null);)ms(o),o.blockedOn===null&&ln.shift()}var gs=ce.ReactCurrentBatchConfig,Bs=!0;function pa(t,n,o,a){var c=me,u=gs.transition;gs.transition=null;try{me=1,ci(t,n,o,a)}finally{me=c,gs.transition=u}}function fa(t,n,o,a){var c=me,u=gs.transition;gs.transition=null;try{me=4,ci(t,n,o,a)}finally{me=c,gs.transition=u}}function ci(t,n,o,a){if(Bs){var c=ui(t,n,o,a);if(c===null)ic(t,n,a,Hs,o),Dt(t,a);else if(xo(c,t,n,o,a))a.stopPropagation();else if(Dt(t,a),n&4&&-1<bt.indexOf(t)){for(;c!==null;){var u=ji(c);if(u!==null&&Je(u),u=ui(t,n,o,a),u===null&&ic(t,n,a,Hs,o),u===c)break;c=u}c!==null&&a.stopPropagation()}else ic(t,n,a,null,o)}}var Hs=null;function ui(t,n,o,a){if(Hs=null,t=rn(a),t=qs(t),t!==null)if(n=on(t),n===null)t=null;else if(o=n.tag,o===13){if(t=Ot(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return Hs=t,null}function ha(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(kn()){case kr:return 1;case go:return 4;case Gn:case ar:return 16;case Dr:return 536870912;default:return 16}default:return 16}}var $r=null,di=null,Us=null;function pi(){if(Us)return Us;var t,n=di,o=n.length,a,c="value"in $r?$r.value:$r.textContent,u=c.length;for(t=0;t<o&&n[t]===c[t];t++);var f=o-t;for(a=1;a<=f&&n[o-a]===c[u-a];a++);return Us=c.slice(t,1<a?1-a:void 0)}function Ws(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Vs(){return!0}function fi(){return!1}function cn(t){function n(o,a,c,u,f){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(o=t[b],this[b]=o?o(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Vs:fi,this.isPropagationStopped=fi,this}return q(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Vs)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Vs)},persist:function(){},isPersistent:Vs}),n}var Vr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yo=cn(Vr),xs=q({},Vr,{view:0,detail:0}),ma=cn(xs),bo,m,P,S=q({},xs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yl,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==P&&(P&&t.type==="mousemove"?(bo=t.screenX-P.screenX,m=t.screenY-P.screenY):m=bo=0,P=t),bo)},movementY:function(t){return"movementY"in t?t.movementY:m}}),O=cn(S),Y=q({},S,{dataTransfer:0}),pe=cn(Y),Oe=q({},xs,{relatedTarget:0}),Ln=cn(Oe),ut=q({},Vr,{animationName:0,elapsedTime:0,pseudoElement:0}),On=cn(ut),vo=q({},Vr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),wo=cn(vo),Gs=q({},Vr,{data:0}),ur=cn(Gs),So={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ug={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function dg(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ug[t])?!!n[t]:!1}function Yl(){return dg}var pg=q({},xs,{key:function(t){if(t.key){var n=So[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ws(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?cg[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yl,charCode:function(t){return t.type==="keypress"?Ws(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ws(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),fg=cn(pg),hg=q({},S,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Td=cn(hg),mg=q({},xs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yl}),gg=cn(mg),xg=q({},Vr,{propertyName:0,elapsedTime:0,pseudoElement:0}),yg=cn(xg),bg=q({},S,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),vg=cn(bg),wg=[9,13,27,32],Ql=x&&"CompositionEvent"in window,hi=null;x&&"documentMode"in document&&(hi=document.documentMode);var Sg=x&&"TextEvent"in window&&!hi,Pd=x&&(!Ql||hi&&8<hi&&11>=hi),Md=" ",zd=!1;function Ld(t,n){switch(t){case"keyup":return wg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Od(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var jo=!1;function jg(t,n){switch(t){case"compositionend":return Od(n);case"keypress":return n.which!==32?null:(zd=!0,Md);case"textInput":return t=n.data,t===Md&&zd?null:t;default:return null}}function kg(t,n){if(jo)return t==="compositionend"||!Ql&&Ld(t,n)?(t=pi(),Us=di=$r=null,jo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Pd&&n.locale!=="ko"?null:n.data;default:return null}}var Ng={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Fd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Ng[t.type]:n==="textarea"}function Dd(t,n,o,a){zr(a),n=va(n,"onChange"),0<n.length&&(o=new yo("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var mi=null,gi=null;function _g(t){sp(t,0)}function ga(t){var n=Co(t);if(Ye(n))return t}function Eg(t,n){if(t==="change")return n}var Bd=!1;if(x){var Xl;if(x){var Jl="oninput"in document;if(!Jl){var Hd=document.createElement("div");Hd.setAttribute("oninput","return;"),Jl=typeof Hd.oninput=="function"}Xl=Jl}else Xl=!1;Bd=Xl&&(!document.documentMode||9<document.documentMode)}function Ud(){mi&&(mi.detachEvent("onpropertychange",Wd),gi=mi=null)}function Wd(t){if(t.propertyName==="value"&&ga(gi)){var n=[];Dd(n,gi,t,rn(t)),An(_g,n)}}function Cg(t,n,o){t==="focusin"?(Ud(),mi=n,gi=o,mi.attachEvent("onpropertychange",Wd)):t==="focusout"&&Ud()}function $g(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ga(gi)}function Ig(t,n){if(t==="click")return ga(n)}function Rg(t,n){if(t==="input"||t==="change")return ga(n)}function Ag(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var dr=typeof Object.is=="function"?Object.is:Ag;function xi(t,n){if(dr(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!y.call(n,c)||!dr(t[c],n[c]))return!1}return!0}function Vd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Gd(t,n){var o=Vd(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Vd(o)}}function qd(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?qd(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Kd(){for(var t=window,n=jt();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=jt(t.document)}return n}function Zl(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Tg(t){var n=Kd(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&qd(o.ownerDocument.documentElement,o)){if(a!==null&&Zl(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=Gd(o,u);var f=Gd(o,a);c&&f&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==f.node||t.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Pg=x&&"documentMode"in document&&11>=document.documentMode,ko=null,ec=null,yi=null,tc=!1;function Yd(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;tc||ko==null||ko!==jt(a)||(a=ko,"selectionStart"in a&&Zl(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),yi&&xi(yi,a)||(yi=a,a=va(ec,"onSelect"),0<a.length&&(n=new yo("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=ko)))}function xa(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var No={animationend:xa("Animation","AnimationEnd"),animationiteration:xa("Animation","AnimationIteration"),animationstart:xa("Animation","AnimationStart"),transitionend:xa("Transition","TransitionEnd")},nc={},Qd={};x&&(Qd=document.createElement("div").style,"AnimationEvent"in window||(delete No.animationend.animation,delete No.animationiteration.animation,delete No.animationstart.animation),"TransitionEvent"in window||delete No.transitionend.transition);function ya(t){if(nc[t])return nc[t];if(!No[t])return t;var n=No[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in Qd)return nc[t]=n[o];return t}var Xd=ya("animationend"),Jd=ya("animationiteration"),Zd=ya("animationstart"),ep=ya("transitionend"),tp=new Map,np="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ys(t,n){tp.set(t,n),p(n,[t])}for(var rc=0;rc<np.length;rc++){var sc=np[rc],Mg=sc.toLowerCase(),zg=sc[0].toUpperCase()+sc.slice(1);ys(Mg,"on"+zg)}ys(Xd,"onAnimationEnd"),ys(Jd,"onAnimationIteration"),ys(Zd,"onAnimationStart"),ys("dblclick","onDoubleClick"),ys("focusin","onFocus"),ys("focusout","onBlur"),ys(ep,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Lg=new Set("cancel close invalid load scroll toggle".split(" ").concat(bi));function rp(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,Mn(a,n,void 0,t),t.currentTarget=null}function sp(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var f=a.length-1;0<=f;f--){var b=a[f],j=b.instance,T=b.currentTarget;if(b=b.listener,j!==u&&c.isPropagationStopped())break e;rp(c,b,T),u=j}else for(f=0;f<a.length;f++){if(b=a[f],j=b.instance,T=b.currentTarget,b=b.listener,j!==u&&c.isPropagationStopped())break e;rp(c,b,T),u=j}}}if(ls)throw t=or,ls=!1,or=null,t}function ft(t,n){var o=n[pc];o===void 0&&(o=n[pc]=new Set);var a=t+"__bubble";o.has(a)||(op(n,t,2,!1),o.add(a))}function oc(t,n,o){var a=0;n&&(a|=4),op(o,t,a,n)}var ba="_reactListening"+Math.random().toString(36).slice(2);function vi(t){if(!t[ba]){t[ba]=!0,l.forEach(function(o){o!=="selectionchange"&&(Lg.has(o)||oc(o,!1,t),oc(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ba]||(n[ba]=!0,oc("selectionchange",!1,n))}}function op(t,n,o,a){switch(ha(n)){case 1:var c=pa;break;case 4:c=fa;break;default:c=ci}o=c.bind(null,n,o,t),c=void 0,!it||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function ic(t,n,o,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var b=a.stateNode.containerInfo;if(b===c||b.nodeType===8&&b.parentNode===c)break;if(f===4)for(f=a.return;f!==null;){var j=f.tag;if((j===3||j===4)&&(j=f.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;f=f.return}for(;b!==null;){if(f=qs(b),f===null)return;if(j=f.tag,j===5||j===6){a=u=f;continue e}b=b.parentNode}}a=a.return}An(function(){var T=u,J=rn(o),Z=[];e:{var X=tp.get(t);if(X!==void 0){var we=yo,ke=t;switch(t){case"keypress":if(Ws(o)===0)break e;case"keydown":case"keyup":we=fg;break;case"focusin":ke="focus",we=Ln;break;case"focusout":ke="blur",we=Ln;break;case"beforeblur":case"afterblur":we=Ln;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":we=O;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":we=pe;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":we=gg;break;case Xd:case Jd:case Zd:we=On;break;case ep:we=yg;break;case"scroll":we=ma;break;case"wheel":we=vg;break;case"copy":case"cut":case"paste":we=wo;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":we=Td}var _e=(n&4)!==0,Nt=!_e&&t==="scroll",$=_e?X!==null?X+"Capture":null:X;_e=[];for(var k=T,A;k!==null;){A=k;var ae=A.stateNode;if(A.tag===5&&ae!==null&&(A=ae,$!==null&&(ae=Tn(k,$),ae!=null&&_e.push(wi(k,ae,A)))),Nt)break;k=k.return}0<_e.length&&(X=new we(X,ke,null,o,J),Z.push({event:X,listeners:_e}))}}if((n&7)===0){e:{if(X=t==="mouseover"||t==="pointerover",we=t==="mouseout"||t==="pointerout",X&&o!==Vn&&(ke=o.relatedTarget||o.fromElement)&&(qs(ke)||ke[Gr]))break e;if((we||X)&&(X=J.window===J?J:(X=J.ownerDocument)?X.defaultView||X.parentWindow:window,we?(ke=o.relatedTarget||o.toElement,we=T,ke=ke?qs(ke):null,ke!==null&&(Nt=on(ke),ke!==Nt||ke.tag!==5&&ke.tag!==6)&&(ke=null)):(we=null,ke=T),we!==ke)){if(_e=O,ae="onMouseLeave",$="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(_e=Td,ae="onPointerLeave",$="onPointerEnter",k="pointer"),Nt=we==null?X:Co(we),A=ke==null?X:Co(ke),X=new _e(ae,k+"leave",we,o,J),X.target=Nt,X.relatedTarget=A,ae=null,qs(J)===T&&(_e=new _e($,k+"enter",ke,o,J),_e.target=A,_e.relatedTarget=Nt,ae=_e),Nt=ae,we&&ke)t:{for(_e=we,$=ke,k=0,A=_e;A;A=_o(A))k++;for(A=0,ae=$;ae;ae=_o(ae))A++;for(;0<k-A;)_e=_o(_e),k--;for(;0<A-k;)$=_o($),A--;for(;k--;){if(_e===$||$!==null&&_e===$.alternate)break t;_e=_o(_e),$=_o($)}_e=null}else _e=null;we!==null&&ip(Z,X,we,_e,!1),ke!==null&&Nt!==null&&ip(Z,Nt,ke,_e,!0)}}e:{if(X=T?Co(T):window,we=X.nodeName&&X.nodeName.toLowerCase(),we==="select"||we==="input"&&X.type==="file")var Ce=Eg;else if(Fd(X))if(Bd)Ce=Rg;else{Ce=$g;var ze=Cg}else(we=X.nodeName)&&we.toLowerCase()==="input"&&(X.type==="checkbox"||X.type==="radio")&&(Ce=Ig);if(Ce&&(Ce=Ce(t,T))){Dd(Z,Ce,o,J);break e}ze&&ze(t,X,T),t==="focusout"&&(ze=X._wrapperState)&&ze.controlled&&X.type==="number"&&Vt(X,"number",X.value)}switch(ze=T?Co(T):window,t){case"focusin":(Fd(ze)||ze.contentEditable==="true")&&(ko=ze,ec=T,yi=null);break;case"focusout":yi=ec=ko=null;break;case"mousedown":tc=!0;break;case"contextmenu":case"mouseup":case"dragend":tc=!1,Yd(Z,o,J);break;case"selectionchange":if(Pg)break;case"keydown":case"keyup":Yd(Z,o,J)}var Le;if(Ql)e:{switch(t){case"compositionstart":var De="onCompositionStart";break e;case"compositionend":De="onCompositionEnd";break e;case"compositionupdate":De="onCompositionUpdate";break e}De=void 0}else jo?Ld(t,o)&&(De="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(De="onCompositionStart");De&&(Pd&&o.locale!=="ko"&&(jo||De!=="onCompositionStart"?De==="onCompositionEnd"&&jo&&(Le=pi()):($r=J,di="value"in $r?$r.value:$r.textContent,jo=!0)),ze=va(T,De),0<ze.length&&(De=new ur(De,t,null,o,J),Z.push({event:De,listeners:ze}),Le?De.data=Le:(Le=Od(o),Le!==null&&(De.data=Le)))),(Le=Sg?jg(t,o):kg(t,o))&&(T=va(T,"onBeforeInput"),0<T.length&&(J=new ur("onBeforeInput","beforeinput",null,o,J),Z.push({event:J,listeners:T}),J.data=Le))}sp(Z,n)})}function wi(t,n,o){return{instance:t,listener:n,currentTarget:o}}function va(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=Tn(t,o),u!=null&&a.unshift(wi(t,u,c)),u=Tn(t,n),u!=null&&a.push(wi(t,u,c))),t=t.return}return a}function _o(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function ip(t,n,o,a,c){for(var u=n._reactName,f=[];o!==null&&o!==a;){var b=o,j=b.alternate,T=b.stateNode;if(j!==null&&j===a)break;b.tag===5&&T!==null&&(b=T,c?(j=Tn(o,u),j!=null&&f.unshift(wi(o,j,b))):c||(j=Tn(o,u),j!=null&&f.push(wi(o,j,b)))),o=o.return}f.length!==0&&t.push({event:n,listeners:f})}var Og=/\r\n?/g,Fg=/\u0000|\uFFFD/g;function ap(t){return(typeof t=="string"?t:""+t).replace(Og,`
`).replace(Fg,"")}function wa(t,n,o){if(n=ap(n),ap(t)!==n&&o)throw Error(i(425))}function Sa(){}var ac=null,lc=null;function cc(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var uc=typeof setTimeout=="function"?setTimeout:void 0,Dg=typeof clearTimeout=="function"?clearTimeout:void 0,lp=typeof Promise=="function"?Promise:void 0,Bg=typeof queueMicrotask=="function"?queueMicrotask:typeof lp<"u"?function(t){return lp.resolve(null).then(t).catch(Hg)}:uc;function Hg(t){setTimeout(function(){throw t})}function dc(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),Ds(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);Ds(n)}function bs(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function cp(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var Eo=Math.random().toString(36).slice(2),Ir="__reactFiber$"+Eo,Si="__reactProps$"+Eo,Gr="__reactContainer$"+Eo,pc="__reactEvents$"+Eo,Ug="__reactListeners$"+Eo,Wg="__reactHandles$"+Eo;function qs(t){var n=t[Ir];if(n)return n;for(var o=t.parentNode;o;){if(n=o[Gr]||o[Ir]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=cp(t);t!==null;){if(o=t[Ir])return o;t=cp(t)}return n}t=o,o=t.parentNode}return null}function ji(t){return t=t[Ir]||t[Gr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Co(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function ja(t){return t[Si]||null}var fc=[],$o=-1;function vs(t){return{current:t}}function ht(t){0>$o||(t.current=fc[$o],fc[$o]=null,$o--)}function dt(t,n){$o++,fc[$o]=t.current,t.current=n}var ws={},un=vs(ws),_n=vs(!1),Ks=ws;function Io(t,n){var o=t.type.contextTypes;if(!o)return ws;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in o)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function En(t){return t=t.childContextTypes,t!=null}function ka(){ht(_n),ht(un)}function up(t,n,o){if(un.current!==ws)throw Error(i(168));dt(un,n),dt(_n,o)}function dp(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,xe(t)||"Unknown",c));return q({},o,a)}function Na(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ws,Ks=un.current,dt(un,t),dt(_n,_n.current),!0}function pp(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=dp(t,n,Ks),a.__reactInternalMemoizedMergedChildContext=t,ht(_n),ht(un),dt(un,t)):ht(_n),dt(_n,o)}var qr=null,_a=!1,hc=!1;function fp(t){qr===null?qr=[t]:qr.push(t)}function Vg(t){_a=!0,fp(t)}function Ss(){if(!hc&&qr!==null){hc=!0;var t=0,n=me;try{var o=qr;for(me=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}qr=null,_a=!1}catch(c){throw qr!==null&&(qr=qr.slice(t+1)),ds(kr,Ss),c}finally{me=n,hc=!1}}return null}var Ro=[],Ao=0,Ea=null,Ca=0,Yn=[],Qn=0,Ys=null,Kr=1,Yr="";function Qs(t,n){Ro[Ao++]=Ca,Ro[Ao++]=Ea,Ea=t,Ca=n}function hp(t,n,o){Yn[Qn++]=Kr,Yn[Qn++]=Yr,Yn[Qn++]=Ys,Ys=t;var a=Kr;t=Yr;var c=32-Qt(a)-1;a&=~(1<<c),o+=1;var u=32-Qt(n)+c;if(30<u){var f=c-c%5;u=(a&(1<<f)-1).toString(32),a>>=f,c-=f,Kr=1<<32-Qt(n)+c|o<<c|a,Yr=u+t}else Kr=1<<u|o<<c|a,Yr=t}function mc(t){t.return!==null&&(Qs(t,1),hp(t,1,0))}function gc(t){for(;t===Ea;)Ea=Ro[--Ao],Ro[Ao]=null,Ca=Ro[--Ao],Ro[Ao]=null;for(;t===Ys;)Ys=Yn[--Qn],Yn[Qn]=null,Yr=Yn[--Qn],Yn[Qn]=null,Kr=Yn[--Qn],Yn[Qn]=null}var Fn=null,Dn=null,xt=!1,pr=null;function mp(t,n){var o=er(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function gp(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,Fn=t,Dn=bs(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,Fn=t,Dn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=Ys!==null?{id:Kr,overflow:Yr}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=er(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,Fn=t,Dn=null,!0):!1;default:return!1}}function xc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function yc(t){if(xt){var n=Dn;if(n){var o=n;if(!gp(t,n)){if(xc(t))throw Error(i(418));n=bs(o.nextSibling);var a=Fn;n&&gp(t,n)?mp(a,o):(t.flags=t.flags&-4097|2,xt=!1,Fn=t)}}else{if(xc(t))throw Error(i(418));t.flags=t.flags&-4097|2,xt=!1,Fn=t}}}function xp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Fn=t}function $a(t){if(t!==Fn)return!1;if(!xt)return xp(t),xt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!cc(t.type,t.memoizedProps)),n&&(n=Dn)){if(xc(t))throw yp(),Error(i(418));for(;n;)mp(t,n),n=bs(n.nextSibling)}if(xp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){Dn=bs(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}Dn=null}}else Dn=Fn?bs(t.stateNode.nextSibling):null;return!0}function yp(){for(var t=Dn;t;)t=bs(t.nextSibling)}function To(){Dn=Fn=null,xt=!1}function bc(t){pr===null?pr=[t]:pr.push(t)}var Gg=ce.ReactCurrentBatchConfig;function ki(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var b=c.refs;f===null?delete b[u]:b[u]=f},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function Ia(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function bp(t){var n=t._init;return n(t._payload)}function vp(t){function n($,k){if(t){var A=$.deletions;A===null?($.deletions=[k],$.flags|=16):A.push(k)}}function o($,k){if(!t)return null;for(;k!==null;)n($,k),k=k.sibling;return null}function a($,k){for($=new Map;k!==null;)k.key!==null?$.set(k.key,k):$.set(k.index,k),k=k.sibling;return $}function c($,k){return $=Is($,k),$.index=0,$.sibling=null,$}function u($,k,A){return $.index=A,t?(A=$.alternate,A!==null?(A=A.index,A<k?($.flags|=2,k):A):($.flags|=2,k)):($.flags|=1048576,k)}function f($){return t&&$.alternate===null&&($.flags|=2),$}function b($,k,A,ae){return k===null||k.tag!==6?(k=uu(A,$.mode,ae),k.return=$,k):(k=c(k,A),k.return=$,k)}function j($,k,A,ae){var Ce=A.type;return Ce===ie?J($,k,A.props.children,ae,A.key):k!==null&&(k.elementType===Ce||typeof Ce=="object"&&Ce!==null&&Ce.$$typeof===Re&&bp(Ce)===k.type)?(ae=c(k,A.props),ae.ref=ki($,k,A),ae.return=$,ae):(ae=el(A.type,A.key,A.props,null,$.mode,ae),ae.ref=ki($,k,A),ae.return=$,ae)}function T($,k,A,ae){return k===null||k.tag!==4||k.stateNode.containerInfo!==A.containerInfo||k.stateNode.implementation!==A.implementation?(k=du(A,$.mode,ae),k.return=$,k):(k=c(k,A.children||[]),k.return=$,k)}function J($,k,A,ae,Ce){return k===null||k.tag!==7?(k=so(A,$.mode,ae,Ce),k.return=$,k):(k=c(k,A),k.return=$,k)}function Z($,k,A){if(typeof k=="string"&&k!==""||typeof k=="number")return k=uu(""+k,$.mode,A),k.return=$,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case G:return A=el(k.type,k.key,k.props,null,$.mode,A),A.ref=ki($,null,k),A.return=$,A;case he:return k=du(k,$.mode,A),k.return=$,k;case Re:var ae=k._init;return Z($,ae(k._payload),A)}if(Gt(k)||B(k))return k=so(k,$.mode,A,null),k.return=$,k;Ia($,k)}return null}function X($,k,A,ae){var Ce=k!==null?k.key:null;if(typeof A=="string"&&A!==""||typeof A=="number")return Ce!==null?null:b($,k,""+A,ae);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case G:return A.key===Ce?j($,k,A,ae):null;case he:return A.key===Ce?T($,k,A,ae):null;case Re:return Ce=A._init,X($,k,Ce(A._payload),ae)}if(Gt(A)||B(A))return Ce!==null?null:J($,k,A,ae,null);Ia($,A)}return null}function we($,k,A,ae,Ce){if(typeof ae=="string"&&ae!==""||typeof ae=="number")return $=$.get(A)||null,b(k,$,""+ae,Ce);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case G:return $=$.get(ae.key===null?A:ae.key)||null,j(k,$,ae,Ce);case he:return $=$.get(ae.key===null?A:ae.key)||null,T(k,$,ae,Ce);case Re:var ze=ae._init;return we($,k,A,ze(ae._payload),Ce)}if(Gt(ae)||B(ae))return $=$.get(A)||null,J(k,$,ae,Ce,null);Ia(k,ae)}return null}function ke($,k,A,ae){for(var Ce=null,ze=null,Le=k,De=k=0,Ut=null;Le!==null&&De<A.length;De++){Le.index>De?(Ut=Le,Le=null):Ut=Le.sibling;var tt=X($,Le,A[De],ae);if(tt===null){Le===null&&(Le=Ut);break}t&&Le&&tt.alternate===null&&n($,Le),k=u(tt,k,De),ze===null?Ce=tt:ze.sibling=tt,ze=tt,Le=Ut}if(De===A.length)return o($,Le),xt&&Qs($,De),Ce;if(Le===null){for(;De<A.length;De++)Le=Z($,A[De],ae),Le!==null&&(k=u(Le,k,De),ze===null?Ce=Le:ze.sibling=Le,ze=Le);return xt&&Qs($,De),Ce}for(Le=a($,Le);De<A.length;De++)Ut=we(Le,$,De,A[De],ae),Ut!==null&&(t&&Ut.alternate!==null&&Le.delete(Ut.key===null?De:Ut.key),k=u(Ut,k,De),ze===null?Ce=Ut:ze.sibling=Ut,ze=Ut);return t&&Le.forEach(function(Rs){return n($,Rs)}),xt&&Qs($,De),Ce}function _e($,k,A,ae){var Ce=B(A);if(typeof Ce!="function")throw Error(i(150));if(A=Ce.call(A),A==null)throw Error(i(151));for(var ze=Ce=null,Le=k,De=k=0,Ut=null,tt=A.next();Le!==null&&!tt.done;De++,tt=A.next()){Le.index>De?(Ut=Le,Le=null):Ut=Le.sibling;var Rs=X($,Le,tt.value,ae);if(Rs===null){Le===null&&(Le=Ut);break}t&&Le&&Rs.alternate===null&&n($,Le),k=u(Rs,k,De),ze===null?Ce=Rs:ze.sibling=Rs,ze=Rs,Le=Ut}if(tt.done)return o($,Le),xt&&Qs($,De),Ce;if(Le===null){for(;!tt.done;De++,tt=A.next())tt=Z($,tt.value,ae),tt!==null&&(k=u(tt,k,De),ze===null?Ce=tt:ze.sibling=tt,ze=tt);return xt&&Qs($,De),Ce}for(Le=a($,Le);!tt.done;De++,tt=A.next())tt=we(Le,$,De,tt.value,ae),tt!==null&&(t&&tt.alternate!==null&&Le.delete(tt.key===null?De:tt.key),k=u(tt,k,De),ze===null?Ce=tt:ze.sibling=tt,ze=tt);return t&&Le.forEach(function(Nx){return n($,Nx)}),xt&&Qs($,De),Ce}function Nt($,k,A,ae){if(typeof A=="object"&&A!==null&&A.type===ie&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case G:e:{for(var Ce=A.key,ze=k;ze!==null;){if(ze.key===Ce){if(Ce=A.type,Ce===ie){if(ze.tag===7){o($,ze.sibling),k=c(ze,A.props.children),k.return=$,$=k;break e}}else if(ze.elementType===Ce||typeof Ce=="object"&&Ce!==null&&Ce.$$typeof===Re&&bp(Ce)===ze.type){o($,ze.sibling),k=c(ze,A.props),k.ref=ki($,ze,A),k.return=$,$=k;break e}o($,ze);break}else n($,ze);ze=ze.sibling}A.type===ie?(k=so(A.props.children,$.mode,ae,A.key),k.return=$,$=k):(ae=el(A.type,A.key,A.props,null,$.mode,ae),ae.ref=ki($,k,A),ae.return=$,$=ae)}return f($);case he:e:{for(ze=A.key;k!==null;){if(k.key===ze)if(k.tag===4&&k.stateNode.containerInfo===A.containerInfo&&k.stateNode.implementation===A.implementation){o($,k.sibling),k=c(k,A.children||[]),k.return=$,$=k;break e}else{o($,k);break}else n($,k);k=k.sibling}k=du(A,$.mode,ae),k.return=$,$=k}return f($);case Re:return ze=A._init,Nt($,k,ze(A._payload),ae)}if(Gt(A))return ke($,k,A,ae);if(B(A))return _e($,k,A,ae);Ia($,A)}return typeof A=="string"&&A!==""||typeof A=="number"?(A=""+A,k!==null&&k.tag===6?(o($,k.sibling),k=c(k,A),k.return=$,$=k):(o($,k),k=uu(A,$.mode,ae),k.return=$,$=k),f($)):o($,k)}return Nt}var Po=vp(!0),wp=vp(!1),Ra=vs(null),Aa=null,Mo=null,vc=null;function wc(){vc=Mo=Aa=null}function Sc(t){var n=Ra.current;ht(Ra),t._currentValue=n}function jc(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function zo(t,n){Aa=t,vc=Mo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(Cn=!0),t.firstContext=null)}function Xn(t){var n=t._currentValue;if(vc!==t)if(t={context:t,memoizedValue:n,next:null},Mo===null){if(Aa===null)throw Error(i(308));Mo=t,Aa.dependencies={lanes:0,firstContext:t}}else Mo=Mo.next=t;return n}var Xs=null;function kc(t){Xs===null?Xs=[t]:Xs.push(t)}function Sp(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,kc(n)):(o.next=c.next,c.next=o),n.interleaved=o,Qr(t,a)}function Qr(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var js=!1;function Nc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function jp(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Xr(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function ks(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(Ze&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,Qr(t,o)}return c=a.interleaved,c===null?(n.next=n,kc(a)):(n.next=c.next,c.next=n),a.interleaved=n,Qr(t,o)}function Ta(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,ue(t,o)}}function kp(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,u=null;if(o=o.firstBaseUpdate,o!==null){do{var f={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};u===null?c=u=f:u=u.next=f,o=o.next}while(o!==null);u===null?c=u=n:u=u.next=n}else c=u=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function Pa(t,n,o,a){var c=t.updateQueue;js=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var j=b,T=j.next;j.next=null,f===null?u=T:f.next=T,f=j;var J=t.alternate;J!==null&&(J=J.updateQueue,b=J.lastBaseUpdate,b!==f&&(b===null?J.firstBaseUpdate=T:b.next=T,J.lastBaseUpdate=j))}if(u!==null){var Z=c.baseState;f=0,J=T=j=null,b=u;do{var X=b.lane,we=b.eventTime;if((a&X)===X){J!==null&&(J=J.next={eventTime:we,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var ke=t,_e=b;switch(X=n,we=o,_e.tag){case 1:if(ke=_e.payload,typeof ke=="function"){Z=ke.call(we,Z,X);break e}Z=ke;break e;case 3:ke.flags=ke.flags&-65537|128;case 0:if(ke=_e.payload,X=typeof ke=="function"?ke.call(we,Z,X):ke,X==null)break e;Z=q({},Z,X);break e;case 2:js=!0}}b.callback!==null&&b.lane!==0&&(t.flags|=64,X=c.effects,X===null?c.effects=[b]:X.push(b))}else we={eventTime:we,lane:X,tag:b.tag,payload:b.payload,callback:b.callback,next:null},J===null?(T=J=we,j=Z):J=J.next=we,f|=X;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;X=b,b=X.next,X.next=null,c.lastBaseUpdate=X,c.shared.pending=null}}while(!0);if(J===null&&(j=Z),c.baseState=j,c.firstBaseUpdate=T,c.lastBaseUpdate=J,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);eo|=f,t.lanes=f,t.memoizedState=Z}}function Np(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var Ni={},Rr=vs(Ni),_i=vs(Ni),Ei=vs(Ni);function Js(t){if(t===Ni)throw Error(i(174));return t}function _c(t,n){switch(dt(Ei,n),dt(_i,t),dt(Rr,Ni),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Et(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=Et(n,t)}ht(Rr),dt(Rr,n)}function Lo(){ht(Rr),ht(_i),ht(Ei)}function _p(t){Js(Ei.current);var n=Js(Rr.current),o=Et(n,t.type);n!==o&&(dt(_i,t),dt(Rr,o))}function Ec(t){_i.current===t&&(ht(Rr),ht(_i))}var vt=vs(0);function Ma(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Cc=[];function $c(){for(var t=0;t<Cc.length;t++)Cc[t]._workInProgressVersionPrimary=null;Cc.length=0}var za=ce.ReactCurrentDispatcher,Ic=ce.ReactCurrentBatchConfig,Zs=0,wt=null,Pt=null,Bt=null,La=!1,Ci=!1,$i=0,qg=0;function dn(){throw Error(i(321))}function Rc(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!dr(t[o],n[o]))return!1;return!0}function Ac(t,n,o,a,c,u){if(Zs=u,wt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,za.current=t===null||t.memoizedState===null?Xg:Jg,t=o(a,c),Ci){u=0;do{if(Ci=!1,$i=0,25<=u)throw Error(i(301));u+=1,Bt=Pt=null,n.updateQueue=null,za.current=Zg,t=o(a,c)}while(Ci)}if(za.current=Da,n=Pt!==null&&Pt.next!==null,Zs=0,Bt=Pt=wt=null,La=!1,n)throw Error(i(300));return t}function Tc(){var t=$i!==0;return $i=0,t}function Ar(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Bt===null?wt.memoizedState=Bt=t:Bt=Bt.next=t,Bt}function Jn(){if(Pt===null){var t=wt.alternate;t=t!==null?t.memoizedState:null}else t=Pt.next;var n=Bt===null?wt.memoizedState:Bt.next;if(n!==null)Bt=n,Pt=t;else{if(t===null)throw Error(i(310));Pt=t,t={memoizedState:Pt.memoizedState,baseState:Pt.baseState,baseQueue:Pt.baseQueue,queue:Pt.queue,next:null},Bt===null?wt.memoizedState=Bt=t:Bt=Bt.next=t}return Bt}function Ii(t,n){return typeof n=="function"?n(t):n}function Pc(t){var n=Jn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=Pt,c=a.baseQueue,u=o.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}a.baseQueue=c=u,o.pending=null}if(c!==null){u=c.next,a=a.baseState;var b=f=null,j=null,T=u;do{var J=T.lane;if((Zs&J)===J)j!==null&&(j=j.next={lane:0,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),a=T.hasEagerState?T.eagerState:t(a,T.action);else{var Z={lane:J,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null};j===null?(b=j=Z,f=a):j=j.next=Z,wt.lanes|=J,eo|=J}T=T.next}while(T!==null&&T!==u);j===null?f=a:j.next=b,dr(a,n.memoizedState)||(Cn=!0),n.memoizedState=a,n.baseState=f,n.baseQueue=j,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do u=c.lane,wt.lanes|=u,eo|=u,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function Mc(t){var n=Jn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,u=n.memoizedState;if(c!==null){o.pending=null;var f=c=c.next;do u=t(u,f.action),f=f.next;while(f!==c);dr(u,n.memoizedState)||(Cn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),o.lastRenderedState=u}return[u,a]}function Ep(){}function Cp(t,n){var o=wt,a=Jn(),c=n(),u=!dr(a.memoizedState,c);if(u&&(a.memoizedState=c,Cn=!0),a=a.queue,zc(Rp.bind(null,o,a,t),[t]),a.getSnapshot!==n||u||Bt!==null&&Bt.memoizedState.tag&1){if(o.flags|=2048,Ri(9,Ip.bind(null,o,a,c,n),void 0,null),Ht===null)throw Error(i(349));(Zs&30)!==0||$p(o,n,c)}return c}function $p(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=wt.updateQueue,n===null?(n={lastEffect:null,stores:null},wt.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function Ip(t,n,o,a){n.value=o,n.getSnapshot=a,Ap(n)&&Tp(t)}function Rp(t,n,o){return o(function(){Ap(n)&&Tp(t)})}function Ap(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!dr(t,o)}catch{return!0}}function Tp(t){var n=Qr(t,1);n!==null&&gr(n,t,1,-1)}function Pp(t){var n=Ar();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ii,lastRenderedState:t},n.queue=t,t=t.dispatch=Qg.bind(null,wt,t),[n.memoizedState,t]}function Ri(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=wt.updateQueue,n===null?(n={lastEffect:null,stores:null},wt.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function Mp(){return Jn().memoizedState}function Oa(t,n,o,a){var c=Ar();wt.flags|=t,c.memoizedState=Ri(1|n,o,void 0,a===void 0?null:a)}function Fa(t,n,o,a){var c=Jn();a=a===void 0?null:a;var u=void 0;if(Pt!==null){var f=Pt.memoizedState;if(u=f.destroy,a!==null&&Rc(a,f.deps)){c.memoizedState=Ri(n,o,u,a);return}}wt.flags|=t,c.memoizedState=Ri(1|n,o,u,a)}function zp(t,n){return Oa(8390656,8,t,n)}function zc(t,n){return Fa(2048,8,t,n)}function Lp(t,n){return Fa(4,2,t,n)}function Op(t,n){return Fa(4,4,t,n)}function Fp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Dp(t,n,o){return o=o!=null?o.concat([t]):null,Fa(4,4,Fp.bind(null,n,t),o)}function Lc(){}function Bp(t,n){var o=Jn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&Rc(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function Hp(t,n){var o=Jn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&Rc(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function Up(t,n,o){return(Zs&21)===0?(t.baseState&&(t.baseState=!1,Cn=!0),t.memoizedState=o):(dr(o,n)||(o=lr(),wt.lanes|=o,eo|=o,t.baseState=!0),n)}function Kg(t,n){var o=me;me=o!==0&&4>o?o:4,t(!0);var a=Ic.transition;Ic.transition={};try{t(!1),n()}finally{me=o,Ic.transition=a}}function Wp(){return Jn().memoizedState}function Yg(t,n,o){var a=Cs(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},Vp(t))Gp(n,o);else if(o=Sp(t,n,o,a),o!==null){var c=vn();gr(o,t,a,c),qp(o,n,a)}}function Qg(t,n,o){var a=Cs(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(Vp(t))Gp(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,b=u(f,o);if(c.hasEagerState=!0,c.eagerState=b,dr(b,f)){var j=n.interleaved;j===null?(c.next=c,kc(n)):(c.next=j.next,j.next=c),n.interleaved=c;return}}catch{}finally{}o=Sp(t,n,c,a),o!==null&&(c=vn(),gr(o,t,a,c),qp(o,n,a))}}function Vp(t){var n=t.alternate;return t===wt||n!==null&&n===wt}function Gp(t,n){Ci=La=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function qp(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,ue(t,o)}}var Da={readContext:Xn,useCallback:dn,useContext:dn,useEffect:dn,useImperativeHandle:dn,useInsertionEffect:dn,useLayoutEffect:dn,useMemo:dn,useReducer:dn,useRef:dn,useState:dn,useDebugValue:dn,useDeferredValue:dn,useTransition:dn,useMutableSource:dn,useSyncExternalStore:dn,useId:dn,unstable_isNewReconciler:!1},Xg={readContext:Xn,useCallback:function(t,n){return Ar().memoizedState=[t,n===void 0?null:n],t},useContext:Xn,useEffect:zp,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,Oa(4194308,4,Fp.bind(null,n,t),o)},useLayoutEffect:function(t,n){return Oa(4194308,4,t,n)},useInsertionEffect:function(t,n){return Oa(4,2,t,n)},useMemo:function(t,n){var o=Ar();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=Ar();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=Yg.bind(null,wt,t),[a.memoizedState,t]},useRef:function(t){var n=Ar();return t={current:t},n.memoizedState=t},useState:Pp,useDebugValue:Lc,useDeferredValue:function(t){return Ar().memoizedState=t},useTransition:function(){var t=Pp(!1),n=t[0];return t=Kg.bind(null,t[1]),Ar().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=wt,c=Ar();if(xt){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),Ht===null)throw Error(i(349));(Zs&30)!==0||$p(a,n,o)}c.memoizedState=o;var u={value:o,getSnapshot:n};return c.queue=u,zp(Rp.bind(null,a,u,t),[t]),a.flags|=2048,Ri(9,Ip.bind(null,a,u,o,n),void 0,null),o},useId:function(){var t=Ar(),n=Ht.identifierPrefix;if(xt){var o=Yr,a=Kr;o=(a&~(1<<32-Qt(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=$i++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=qg++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},Jg={readContext:Xn,useCallback:Bp,useContext:Xn,useEffect:zc,useImperativeHandle:Dp,useInsertionEffect:Lp,useLayoutEffect:Op,useMemo:Hp,useReducer:Pc,useRef:Mp,useState:function(){return Pc(Ii)},useDebugValue:Lc,useDeferredValue:function(t){var n=Jn();return Up(n,Pt.memoizedState,t)},useTransition:function(){var t=Pc(Ii)[0],n=Jn().memoizedState;return[t,n]},useMutableSource:Ep,useSyncExternalStore:Cp,useId:Wp,unstable_isNewReconciler:!1},Zg={readContext:Xn,useCallback:Bp,useContext:Xn,useEffect:zc,useImperativeHandle:Dp,useInsertionEffect:Lp,useLayoutEffect:Op,useMemo:Hp,useReducer:Mc,useRef:Mp,useState:function(){return Mc(Ii)},useDebugValue:Lc,useDeferredValue:function(t){var n=Jn();return Pt===null?n.memoizedState=t:Up(n,Pt.memoizedState,t)},useTransition:function(){var t=Mc(Ii)[0],n=Jn().memoizedState;return[t,n]},useMutableSource:Ep,useSyncExternalStore:Cp,useId:Wp,unstable_isNewReconciler:!1};function fr(t,n){if(t&&t.defaultProps){n=q({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function Oc(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:q({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Ba={isMounted:function(t){return(t=t._reactInternals)?on(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=vn(),c=Cs(t),u=Xr(a,c);u.payload=n,o!=null&&(u.callback=o),n=ks(t,u,c),n!==null&&(gr(n,t,c,a),Ta(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=vn(),c=Cs(t),u=Xr(a,c);u.tag=1,u.payload=n,o!=null&&(u.callback=o),n=ks(t,u,c),n!==null&&(gr(n,t,c,a),Ta(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=vn(),a=Cs(t),c=Xr(o,a);c.tag=2,n!=null&&(c.callback=n),n=ks(t,c,a),n!==null&&(gr(n,t,a,o),Ta(n,t,a))}};function Kp(t,n,o,a,c,u,f){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,f):n.prototype&&n.prototype.isPureReactComponent?!xi(o,a)||!xi(c,u):!0}function Yp(t,n,o){var a=!1,c=ws,u=n.contextType;return typeof u=="object"&&u!==null?u=Xn(u):(c=En(n)?Ks:un.current,a=n.contextTypes,u=(a=a!=null)?Io(t,c):ws),n=new n(o,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ba,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function Qp(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&Ba.enqueueReplaceState(n,n.state,null)}function Fc(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},Nc(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Xn(u):(u=En(n)?Ks:un.current,c.context=Io(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Oc(t,n,u,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Ba.enqueueReplaceState(c,c.state,null),Pa(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function Oo(t,n){try{var o="",a=n;do o+=ee(a),a=a.return;while(a);var c=o}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function Dc(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function Bc(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var ex=typeof WeakMap=="function"?WeakMap:Map;function Xp(t,n,o){o=Xr(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){Ka||(Ka=!0,nu=a),Bc(t,n)},o}function Jp(t,n,o){o=Xr(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){Bc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(o.callback=function(){Bc(t,n),typeof a!="function"&&(_s===null?_s=new Set([this]):_s.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),o}function Zp(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new ex;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=hx.bind(null,t,n,o),n.then(t,t))}function ef(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function tf(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=Xr(-1,1),n.tag=2,ks(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var tx=ce.ReactCurrentOwner,Cn=!1;function bn(t,n,o,a){n.child=t===null?wp(n,null,o,a):Po(n,t.child,o,a)}function nf(t,n,o,a,c){o=o.render;var u=n.ref;return zo(n,c),a=Ac(t,n,o,a,u,c),o=Tc(),t!==null&&!Cn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Jr(t,n,c)):(xt&&o&&mc(n),n.flags|=1,bn(t,n,a,c),n.child)}function rf(t,n,o,a,c){if(t===null){var u=o.type;return typeof u=="function"&&!cu(u)&&u.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=u,sf(t,n,u,a,c)):(t=el(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var f=u.memoizedProps;if(o=o.compare,o=o!==null?o:xi,o(f,a)&&t.ref===n.ref)return Jr(t,n,c)}return n.flags|=1,t=Is(u,a),t.ref=n.ref,t.return=n,n.child=t}function sf(t,n,o,a,c){if(t!==null){var u=t.memoizedProps;if(xi(u,a)&&t.ref===n.ref)if(Cn=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Cn=!0);else return n.lanes=t.lanes,Jr(t,n,c)}return Hc(t,n,o,a,c)}function of(t,n,o){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},dt(Do,Bn),Bn|=o;else{if((o&1073741824)===0)return t=u!==null?u.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,dt(Do,Bn),Bn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:o,dt(Do,Bn),Bn|=a}else u!==null?(a=u.baseLanes|o,n.memoizedState=null):a=o,dt(Do,Bn),Bn|=a;return bn(t,n,c,o),n.child}function af(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function Hc(t,n,o,a,c){var u=En(o)?Ks:un.current;return u=Io(n,u),zo(n,c),o=Ac(t,n,o,a,u,c),a=Tc(),t!==null&&!Cn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Jr(t,n,c)):(xt&&a&&mc(n),n.flags|=1,bn(t,n,o,c),n.child)}function lf(t,n,o,a,c){if(En(o)){var u=!0;Na(n)}else u=!1;if(zo(n,c),n.stateNode===null)Ua(t,n),Yp(n,o,a),Fc(n,o,a,c),a=!0;else if(t===null){var f=n.stateNode,b=n.memoizedProps;f.props=b;var j=f.context,T=o.contextType;typeof T=="object"&&T!==null?T=Xn(T):(T=En(o)?Ks:un.current,T=Io(n,T));var J=o.getDerivedStateFromProps,Z=typeof J=="function"||typeof f.getSnapshotBeforeUpdate=="function";Z||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==a||j!==T)&&Qp(n,f,a,T),js=!1;var X=n.memoizedState;f.state=X,Pa(n,a,f,c),j=n.memoizedState,b!==a||X!==j||_n.current||js?(typeof J=="function"&&(Oc(n,o,J,a),j=n.memoizedState),(b=js||Kp(n,o,b,a,X,j,T))?(Z||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=j),f.props=a,f.state=j,f.context=T,a=b):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{f=n.stateNode,jp(t,n),b=n.memoizedProps,T=n.type===n.elementType?b:fr(n.type,b),f.props=T,Z=n.pendingProps,X=f.context,j=o.contextType,typeof j=="object"&&j!==null?j=Xn(j):(j=En(o)?Ks:un.current,j=Io(n,j));var we=o.getDerivedStateFromProps;(J=typeof we=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==Z||X!==j)&&Qp(n,f,a,j),js=!1,X=n.memoizedState,f.state=X,Pa(n,a,f,c);var ke=n.memoizedState;b!==Z||X!==ke||_n.current||js?(typeof we=="function"&&(Oc(n,o,we,a),ke=n.memoizedState),(T=js||Kp(n,o,T,a,X,ke,j)||!1)?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(a,ke,j),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(a,ke,j)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=ke),f.props=a,f.state=ke,f.context=j,a=T):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),a=!1)}return Uc(t,n,o,a,u,c)}function Uc(t,n,o,a,c,u){af(t,n);var f=(n.flags&128)!==0;if(!a&&!f)return c&&pp(n,o,!1),Jr(t,n,u);a=n.stateNode,tx.current=n;var b=f&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&f?(n.child=Po(n,t.child,null,u),n.child=Po(n,null,b,u)):bn(t,n,b,u),n.memoizedState=a.state,c&&pp(n,o,!0),n.child}function cf(t){var n=t.stateNode;n.pendingContext?up(t,n.pendingContext,n.pendingContext!==n.context):n.context&&up(t,n.context,!1),_c(t,n.containerInfo)}function uf(t,n,o,a,c){return To(),bc(c),n.flags|=256,bn(t,n,o,a),n.child}var Wc={dehydrated:null,treeContext:null,retryLane:0};function Vc(t){return{baseLanes:t,cachePool:null,transitions:null}}function df(t,n,o){var a=n.pendingProps,c=vt.current,u=!1,f=(n.flags&128)!==0,b;if((b=f)||(b=t!==null&&t.memoizedState===null?!1:(c&2)!==0),b?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),dt(vt,c&1),t===null)return yc(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=a.children,t=a.fallback,u?(a=n.mode,u=n.child,f={mode:"hidden",children:f},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=tl(f,a,0,null),t=so(t,a,o,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=Vc(o),n.memoizedState=Wc,t):Gc(n,f));if(c=t.memoizedState,c!==null&&(b=c.dehydrated,b!==null))return nx(t,n,f,a,b,c,o);if(u){u=a.fallback,f=n.mode,c=t.child,b=c.sibling;var j={mode:"hidden",children:a.children};return(f&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=j,n.deletions=null):(a=Is(c,j),a.subtreeFlags=c.subtreeFlags&14680064),b!==null?u=Is(b,u):(u=so(u,f,o,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,f=t.child.memoizedState,f=f===null?Vc(o):{baseLanes:f.baseLanes|o,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=t.childLanes&~o,n.memoizedState=Wc,a}return u=t.child,t=u.sibling,a=Is(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function Gc(t,n){return n=tl({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function Ha(t,n,o,a){return a!==null&&bc(a),Po(n,t.child,null,o),t=Gc(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function nx(t,n,o,a,c,u,f){if(o)return n.flags&256?(n.flags&=-257,a=Dc(Error(i(422))),Ha(t,n,f,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=tl({mode:"visible",children:a.children},c,0,null),u=so(u,c,f,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&Po(n,t.child,null,f),n.child.memoizedState=Vc(f),n.memoizedState=Wc,u);if((n.mode&1)===0)return Ha(t,n,f,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var b=a.dgst;return a=b,u=Error(i(419)),a=Dc(u,a,void 0),Ha(t,n,f,a)}if(b=(f&t.childLanes)!==0,Cn||b){if(a=Ht,a!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,Qr(t,c),gr(a,t,c,-1))}return lu(),a=Dc(Error(i(421))),Ha(t,n,f,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=mx.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Dn=bs(c.nextSibling),Fn=n,xt=!0,pr=null,t!==null&&(Yn[Qn++]=Kr,Yn[Qn++]=Yr,Yn[Qn++]=Ys,Kr=t.id,Yr=t.overflow,Ys=n),n=Gc(n,a.children),n.flags|=4096,n)}function pf(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),jc(t.return,n,o)}function qc(t,n,o,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=o,u.tailMode=c)}function ff(t,n,o){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(bn(t,n,a.children,o),a=vt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&pf(t,o,n);else if(t.tag===19)pf(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(dt(vt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&Ma(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),qc(n,!1,c,o,u);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Ma(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}qc(n,!0,o,null,u);break;case"together":qc(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Ua(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function Jr(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),eo|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=Is(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=Is(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function rx(t,n,o){switch(n.tag){case 3:cf(n),To();break;case 5:_p(n);break;case 1:En(n.type)&&Na(n);break;case 4:_c(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;dt(Ra,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(dt(vt,vt.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?df(t,n,o):(dt(vt,vt.current&1),t=Jr(t,n,o),t!==null?t.sibling:null);dt(vt,vt.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return ff(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),dt(vt,vt.current),a)break;return null;case 22:case 23:return n.lanes=0,of(t,n,o)}return Jr(t,n,o)}var hf,Kc,mf,gf;hf=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Kc=function(){},mf=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,Js(Rr.current);var u=null;switch(o){case"input":c=Ve(t,c),a=Ve(t,a),u=[];break;case"select":c=q({},c,{value:void 0}),a=q({},a,{value:void 0}),u=[];break;case"textarea":c=en(t,c),a=en(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=Sa)}yn(o,a);var f;o=null;for(T in c)if(!a.hasOwnProperty(T)&&c.hasOwnProperty(T)&&c[T]!=null)if(T==="style"){var b=c[T];for(f in b)b.hasOwnProperty(f)&&(o||(o={}),o[f]="")}else T!=="dangerouslySetInnerHTML"&&T!=="children"&&T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&T!=="autoFocus"&&(d.hasOwnProperty(T)?u||(u=[]):(u=u||[]).push(T,null));for(T in a){var j=a[T];if(b=c!=null?c[T]:void 0,a.hasOwnProperty(T)&&j!==b&&(j!=null||b!=null))if(T==="style")if(b){for(f in b)!b.hasOwnProperty(f)||j&&j.hasOwnProperty(f)||(o||(o={}),o[f]="");for(f in j)j.hasOwnProperty(f)&&b[f]!==j[f]&&(o||(o={}),o[f]=j[f])}else o||(u||(u=[]),u.push(T,o)),o=j;else T==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,b=b?b.__html:void 0,j!=null&&b!==j&&(u=u||[]).push(T,j)):T==="children"?typeof j!="string"&&typeof j!="number"||(u=u||[]).push(T,""+j):T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&(d.hasOwnProperty(T)?(j!=null&&T==="onScroll"&&ft("scroll",t),u||b===j||(u=[])):(u=u||[]).push(T,j))}o&&(u=u||[]).push("style",o);var T=u;(n.updateQueue=T)&&(n.flags|=4)}},gf=function(t,n,o,a){o!==a&&(n.flags|=4)};function Ai(t,n){if(!xt)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function pn(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function sx(t,n,o){var a=n.pendingProps;switch(gc(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return pn(n),null;case 1:return En(n.type)&&ka(),pn(n),null;case 3:return a=n.stateNode,Lo(),ht(_n),ht(un),$c(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&($a(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,pr!==null&&(ou(pr),pr=null))),Kc(t,n),pn(n),null;case 5:Ec(n);var c=Js(Ei.current);if(o=n.type,t!==null&&n.stateNode!=null)mf(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return pn(n),null}if(t=Js(Rr.current),$a(n)){a=n.stateNode,o=n.type;var u=n.memoizedProps;switch(a[Ir]=n,a[Si]=u,t=(n.mode&1)!==0,o){case"dialog":ft("cancel",a),ft("close",a);break;case"iframe":case"object":case"embed":ft("load",a);break;case"video":case"audio":for(c=0;c<bi.length;c++)ft(bi[c],a);break;case"source":ft("error",a);break;case"img":case"image":case"link":ft("error",a),ft("load",a);break;case"details":ft("toggle",a);break;case"input":Be(a,u),ft("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},ft("invalid",a);break;case"textarea":ot(a,u),ft("invalid",a)}yn(o,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var b=u[f];f==="children"?typeof b=="string"?a.textContent!==b&&(u.suppressHydrationWarning!==!0&&wa(a.textContent,b,t),c=["children",b]):typeof b=="number"&&a.textContent!==""+b&&(u.suppressHydrationWarning!==!0&&wa(a.textContent,b,t),c=["children",""+b]):d.hasOwnProperty(f)&&b!=null&&f==="onScroll"&&ft("scroll",a)}switch(o){case"input":et(a),hn(a,u,!0);break;case"textarea":et(a),mn(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=Sa)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=gn(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=f.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=f.createElement(o,{is:a.is}):(t=f.createElement(o),o==="select"&&(f=t,a.multiple?f.multiple=!0:a.size&&(f.size=a.size))):t=f.createElementNS(t,o),t[Ir]=n,t[Si]=a,hf(t,n,!1,!1),n.stateNode=t;e:{switch(f=Wn(o,a),o){case"dialog":ft("cancel",t),ft("close",t),c=a;break;case"iframe":case"object":case"embed":ft("load",t),c=a;break;case"video":case"audio":for(c=0;c<bi.length;c++)ft(bi[c],t);c=a;break;case"source":ft("error",t),c=a;break;case"img":case"image":case"link":ft("error",t),ft("load",t),c=a;break;case"details":ft("toggle",t),c=a;break;case"input":Be(t,a),c=Ve(t,a),ft("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=q({},a,{value:void 0}),ft("invalid",t);break;case"textarea":ot(t,a),c=en(t,a),ft("invalid",t);break;default:c=a}yn(o,c),b=c;for(u in b)if(b.hasOwnProperty(u)){var j=b[u];u==="style"?jn(t,j):u==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Kt(t,j)):u==="children"?typeof j=="string"?(o!=="textarea"||j!=="")&&Lt(t,j):typeof j=="number"&&Lt(t,""+j):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?j!=null&&u==="onScroll"&&ft("scroll",t):j!=null&&I(t,u,j,f))}switch(o){case"input":et(t),hn(t,a,!1);break;case"textarea":et(t),mn(t);break;case"option":a.value!=null&&t.setAttribute("value",""+ve(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?Xe(t,!!a.multiple,u,!1):a.defaultValue!=null&&Xe(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=Sa)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return pn(n),null;case 6:if(t&&n.stateNode!=null)gf(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=Js(Ei.current),Js(Rr.current),$a(n)){if(a=n.stateNode,o=n.memoizedProps,a[Ir]=n,(u=a.nodeValue!==o)&&(t=Fn,t!==null))switch(t.tag){case 3:wa(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&wa(a.nodeValue,o,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[Ir]=n,n.stateNode=a}return pn(n),null;case 13:if(ht(vt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(xt&&Dn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)yp(),To(),n.flags|=98560,u=!1;else if(u=$a(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[Ir]=n}else To(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;pn(n),u=!1}else pr!==null&&(ou(pr),pr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(vt.current&1)!==0?Mt===0&&(Mt=3):lu())),n.updateQueue!==null&&(n.flags|=4),pn(n),null);case 4:return Lo(),Kc(t,n),t===null&&vi(n.stateNode.containerInfo),pn(n),null;case 10:return Sc(n.type._context),pn(n),null;case 17:return En(n.type)&&ka(),pn(n),null;case 19:if(ht(vt),u=n.memoizedState,u===null)return pn(n),null;if(a=(n.flags&128)!==0,f=u.rendering,f===null)if(a)Ai(u,!1);else{if(Mt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Ma(t),f!==null){for(n.flags|=128,Ai(u,!1),a=f.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)u=o,t=a,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,t=f.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return dt(vt,vt.current&1|2),n.child}t=t.sibling}u.tail!==null&&lt()>Bo&&(n.flags|=128,a=!0,Ai(u,!1),n.lanes=4194304)}else{if(!a)if(t=Ma(f),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),Ai(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!xt)return pn(n),null}else 2*lt()-u.renderingStartTime>Bo&&o!==1073741824&&(n.flags|=128,a=!0,Ai(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(o=u.last,o!==null?o.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=lt(),n.sibling=null,o=vt.current,dt(vt,a?o&1|2:o&1),n):(pn(n),null);case 22:case 23:return au(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Bn&1073741824)!==0&&(pn(n),n.subtreeFlags&6&&(n.flags|=8192)):pn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function ox(t,n){switch(gc(n),n.tag){case 1:return En(n.type)&&ka(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Lo(),ht(_n),ht(un),$c(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return Ec(n),null;case 13:if(ht(vt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));To()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ht(vt),null;case 4:return Lo(),null;case 10:return Sc(n.type._context),null;case 22:case 23:return au(),null;case 24:return null;default:return null}}var Wa=!1,fn=!1,ix=typeof WeakSet=="function"?WeakSet:Set,je=null;function Fo(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){kt(t,n,a)}else o.current=null}function Yc(t,n,o){try{o()}catch(a){kt(t,n,a)}}var xf=!1;function ax(t,n){if(ac=Bs,t=Kd(),Zl(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{o.nodeType,u.nodeType}catch{o=null;break e}var f=0,b=-1,j=-1,T=0,J=0,Z=t,X=null;t:for(;;){for(var we;Z!==o||c!==0&&Z.nodeType!==3||(b=f+c),Z!==u||a!==0&&Z.nodeType!==3||(j=f+a),Z.nodeType===3&&(f+=Z.nodeValue.length),(we=Z.firstChild)!==null;)X=Z,Z=we;for(;;){if(Z===t)break t;if(X===o&&++T===c&&(b=f),X===u&&++J===a&&(j=f),(we=Z.nextSibling)!==null)break;Z=X,X=Z.parentNode}Z=we}o=b===-1||j===-1?null:{start:b,end:j}}else o=null}o=o||{start:0,end:0}}else o=null;for(lc={focusedElem:t,selectionRange:o},Bs=!1,je=n;je!==null;)if(n=je,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,je=t;else for(;je!==null;){n=je;try{var ke=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(ke!==null){var _e=ke.memoizedProps,Nt=ke.memoizedState,$=n.stateNode,k=$.getSnapshotBeforeUpdate(n.elementType===n.type?_e:fr(n.type,_e),Nt);$.__reactInternalSnapshotBeforeUpdate=k}break;case 3:var A=n.stateNode.containerInfo;A.nodeType===1?A.textContent="":A.nodeType===9&&A.documentElement&&A.removeChild(A.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(ae){kt(n,n.return,ae)}if(t=n.sibling,t!==null){t.return=n.return,je=t;break}je=n.return}return ke=xf,xf=!1,ke}function Ti(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&Yc(n,o,u)}c=c.next}while(c!==a)}}function Va(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function Qc(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function yf(t){var n=t.alternate;n!==null&&(t.alternate=null,yf(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Ir],delete n[Si],delete n[pc],delete n[Ug],delete n[Wg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function bf(t){return t.tag===5||t.tag===3||t.tag===4}function vf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||bf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Xc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=Sa));else if(a!==4&&(t=t.child,t!==null))for(Xc(t,n,o),t=t.sibling;t!==null;)Xc(t,n,o),t=t.sibling}function Jc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Jc(t,n,o),t=t.sibling;t!==null;)Jc(t,n,o),t=t.sibling}var Jt=null,hr=!1;function Ns(t,n,o){for(o=o.child;o!==null;)wf(t,n,o),o=o.sibling}function wf(t,n,o){if(Ge&&typeof Ge.onCommitFiberUnmount=="function")try{Ge.onCommitFiberUnmount(Br,o)}catch{}switch(o.tag){case 5:fn||Fo(o,n);case 6:var a=Jt,c=hr;Jt=null,Ns(t,n,o),Jt=a,hr=c,Jt!==null&&(hr?(t=Jt,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Jt.removeChild(o.stateNode));break;case 18:Jt!==null&&(hr?(t=Jt,o=o.stateNode,t.nodeType===8?dc(t.parentNode,o):t.nodeType===1&&dc(t,o),Ds(t)):dc(Jt,o.stateNode));break;case 4:a=Jt,c=hr,Jt=o.stateNode.containerInfo,hr=!0,Ns(t,n,o),Jt=a,hr=c;break;case 0:case 11:case 14:case 15:if(!fn&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&Yc(o,n,f),c=c.next}while(c!==a)}Ns(t,n,o);break;case 1:if(!fn&&(Fo(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(b){kt(o,n,b)}Ns(t,n,o);break;case 21:Ns(t,n,o);break;case 22:o.mode&1?(fn=(a=fn)||o.memoizedState!==null,Ns(t,n,o),fn=a):Ns(t,n,o);break;default:Ns(t,n,o)}}function Sf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new ix),n.forEach(function(a){var c=gx.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function mr(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var u=t,f=n,b=f;e:for(;b!==null;){switch(b.tag){case 5:Jt=b.stateNode,hr=!1;break e;case 3:Jt=b.stateNode.containerInfo,hr=!0;break e;case 4:Jt=b.stateNode.containerInfo,hr=!0;break e}b=b.return}if(Jt===null)throw Error(i(160));wf(u,f,c),Jt=null,hr=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(T){kt(c,n,T)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)jf(n,t),n=n.sibling}function jf(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(mr(n,t),Tr(t),a&4){try{Ti(3,t,t.return),Va(3,t)}catch(_e){kt(t,t.return,_e)}try{Ti(5,t,t.return)}catch(_e){kt(t,t.return,_e)}}break;case 1:mr(n,t),Tr(t),a&512&&o!==null&&Fo(o,o.return);break;case 5:if(mr(n,t),Tr(t),a&512&&o!==null&&Fo(o,o.return),t.flags&32){var c=t.stateNode;try{Lt(c,"")}catch(_e){kt(t,t.return,_e)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,f=o!==null?o.memoizedProps:u,b=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{b==="input"&&u.type==="radio"&&u.name!=null&&_t(c,u),Wn(b,f);var T=Wn(b,u);for(f=0;f<j.length;f+=2){var J=j[f],Z=j[f+1];J==="style"?jn(c,Z):J==="dangerouslySetInnerHTML"?Kt(c,Z):J==="children"?Lt(c,Z):I(c,J,Z,T)}switch(b){case"input":Sr(c,u);break;case"textarea":qt(c,u);break;case"select":var X=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var we=u.value;we!=null?Xe(c,!!u.multiple,we,!1):X!==!!u.multiple&&(u.defaultValue!=null?Xe(c,!!u.multiple,u.defaultValue,!0):Xe(c,!!u.multiple,u.multiple?[]:"",!1))}c[Si]=u}catch(_e){kt(t,t.return,_e)}}break;case 6:if(mr(n,t),Tr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(_e){kt(t,t.return,_e)}}break;case 3:if(mr(n,t),Tr(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{Ds(n.containerInfo)}catch(_e){kt(t,t.return,_e)}break;case 4:mr(n,t),Tr(t);break;case 13:mr(n,t),Tr(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(tu=lt())),a&4&&Sf(t);break;case 22:if(J=o!==null&&o.memoizedState!==null,t.mode&1?(fn=(T=fn)||J,mr(n,t),fn=T):mr(n,t),Tr(t),a&8192){if(T=t.memoizedState!==null,(t.stateNode.isHidden=T)&&!J&&(t.mode&1)!==0)for(je=t,J=t.child;J!==null;){for(Z=je=J;je!==null;){switch(X=je,we=X.child,X.tag){case 0:case 11:case 14:case 15:Ti(4,X,X.return);break;case 1:Fo(X,X.return);var ke=X.stateNode;if(typeof ke.componentWillUnmount=="function"){a=X,o=X.return;try{n=a,ke.props=n.memoizedProps,ke.state=n.memoizedState,ke.componentWillUnmount()}catch(_e){kt(a,o,_e)}}break;case 5:Fo(X,X.return);break;case 22:if(X.memoizedState!==null){_f(Z);continue}}we!==null?(we.return=X,je=we):_f(Z)}J=J.sibling}e:for(J=null,Z=t;;){if(Z.tag===5){if(J===null){J=Z;try{c=Z.stateNode,T?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(b=Z.stateNode,j=Z.memoizedProps.style,f=j!=null&&j.hasOwnProperty("display")?j.display:null,b.style.display=Un("display",f))}catch(_e){kt(t,t.return,_e)}}}else if(Z.tag===6){if(J===null)try{Z.stateNode.nodeValue=T?"":Z.memoizedProps}catch(_e){kt(t,t.return,_e)}}else if((Z.tag!==22&&Z.tag!==23||Z.memoizedState===null||Z===t)&&Z.child!==null){Z.child.return=Z,Z=Z.child;continue}if(Z===t)break e;for(;Z.sibling===null;){if(Z.return===null||Z.return===t)break e;J===Z&&(J=null),Z=Z.return}J===Z&&(J=null),Z.sibling.return=Z.return,Z=Z.sibling}}break;case 19:mr(n,t),Tr(t),a&4&&Sf(t);break;case 21:break;default:mr(n,t),Tr(t)}}function Tr(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(bf(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(Lt(c,""),a.flags&=-33);var u=vf(t);Jc(t,u,c);break;case 3:case 4:var f=a.stateNode.containerInfo,b=vf(t);Xc(t,b,f);break;default:throw Error(i(161))}}catch(j){kt(t,t.return,j)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function lx(t,n,o){je=t,kf(t)}function kf(t,n,o){for(var a=(t.mode&1)!==0;je!==null;){var c=je,u=c.child;if(c.tag===22&&a){var f=c.memoizedState!==null||Wa;if(!f){var b=c.alternate,j=b!==null&&b.memoizedState!==null||fn;b=Wa;var T=fn;if(Wa=f,(fn=j)&&!T)for(je=c;je!==null;)f=je,j=f.child,f.tag===22&&f.memoizedState!==null?Ef(c):j!==null?(j.return=f,je=j):Ef(c);for(;u!==null;)je=u,kf(u),u=u.sibling;je=c,Wa=b,fn=T}Nf(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,je=u):Nf(t)}}function Nf(t){for(;je!==null;){var n=je;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:fn||Va(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!fn)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:fr(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&Np(n,u,a);break;case 3:var f=n.updateQueue;if(f!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}Np(n,f,o)}break;case 5:var b=n.stateNode;if(o===null&&n.flags&4){o=b;var j=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&o.focus();break;case"img":j.src&&(o.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var T=n.alternate;if(T!==null){var J=T.memoizedState;if(J!==null){var Z=J.dehydrated;Z!==null&&Ds(Z)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}fn||n.flags&512&&Qc(n)}catch(X){kt(n,n.return,X)}}if(n===t){je=null;break}if(o=n.sibling,o!==null){o.return=n.return,je=o;break}je=n.return}}function _f(t){for(;je!==null;){var n=je;if(n===t){je=null;break}var o=n.sibling;if(o!==null){o.return=n.return,je=o;break}je=n.return}}function Ef(t){for(;je!==null;){var n=je;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{Va(4,n)}catch(j){kt(n,o,j)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(j){kt(n,c,j)}}var u=n.return;try{Qc(n)}catch(j){kt(n,u,j)}break;case 5:var f=n.return;try{Qc(n)}catch(j){kt(n,f,j)}}}catch(j){kt(n,n.return,j)}if(n===t){je=null;break}var b=n.sibling;if(b!==null){b.return=n.return,je=b;break}je=n.return}}var cx=Math.ceil,Ga=ce.ReactCurrentDispatcher,Zc=ce.ReactCurrentOwner,Zn=ce.ReactCurrentBatchConfig,Ze=0,Ht=null,$t=null,Zt=0,Bn=0,Do=vs(0),Mt=0,Pi=null,eo=0,qa=0,eu=0,Mi=null,$n=null,tu=0,Bo=1/0,Zr=null,Ka=!1,nu=null,_s=null,Ya=!1,Es=null,Qa=0,zi=0,ru=null,Xa=-1,Ja=0;function vn(){return(Ze&6)!==0?lt():Xa!==-1?Xa:Xa=lt()}function Cs(t){return(t.mode&1)===0?1:(Ze&2)!==0&&Zt!==0?Zt&-Zt:Gg.transition!==null?(Ja===0&&(Ja=lr()),Ja):(t=me,t!==0||(t=window.event,t=t===void 0?16:ha(t.type)),t)}function gr(t,n,o,a){if(50<zi)throw zi=0,ru=null,Error(i(185));_(t,o,a),((Ze&2)===0||t!==Ht)&&(t===Ht&&((Ze&2)===0&&(qa|=o),Mt===4&&$s(t,Zt)),In(t,a),o===1&&Ze===0&&(n.mode&1)===0&&(Bo=lt()+500,_a&&Ss()))}function In(t,n){var o=t.callbackNode;Os(t,n);var a=Nr(t,t===Ht?Zt:0);if(a===0)o!==null&&ps(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&ps(o),n===1)t.tag===0?Vg($f.bind(null,t)):fp($f.bind(null,t)),Bg(function(){(Ze&6)===0&&Ss()}),o=null;else{switch(Te(a)){case 1:o=kr;break;case 4:o=go;break;case 16:o=Gn;break;case 536870912:o=Dr;break;default:o=Gn}o=Lf(o,Cf.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function Cf(t,n){if(Xa=-1,Ja=0,(Ze&6)!==0)throw Error(i(327));var o=t.callbackNode;if(Ho()&&t.callbackNode!==o)return null;var a=Nr(t,t===Ht?Zt:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=Za(t,a);else{n=a;var c=Ze;Ze|=2;var u=Rf();(Ht!==t||Zt!==n)&&(Zr=null,Bo=lt()+500,no(t,n));do try{px();break}catch(b){If(t,b)}while(!0);wc(),Ga.current=u,Ze=c,$t!==null?n=0:(Ht=null,Zt=0,n=Mt)}if(n!==0){if(n===2&&(c=_r(t),c!==0&&(a=c,n=su(t,c))),n===1)throw o=Pi,no(t,0),$s(t,a),In(t,lt()),o;if(n===6)$s(t,a);else{if(c=t.current.alternate,(a&30)===0&&!ux(c)&&(n=Za(t,a),n===2&&(u=_r(t),u!==0&&(a=u,n=su(t,u))),n===1))throw o=Pi,no(t,0),$s(t,a),In(t,lt()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:ro(t,$n,Zr);break;case 3:if($s(t,a),(a&130023424)===a&&(n=tu+500-lt(),10<n)){if(Nr(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){vn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=uc(ro.bind(null,t,$n,Zr),n);break}ro(t,$n,Zr);break;case 4:if($s(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var f=31-Qt(a);u=1<<f,f=n[f],f>c&&(c=f),a&=~u}if(a=c,a=lt()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*cx(a/1960))-a,10<a){t.timeoutHandle=uc(ro.bind(null,t,$n,Zr),a);break}ro(t,$n,Zr);break;case 5:ro(t,$n,Zr);break;default:throw Error(i(329))}}}return In(t,lt()),t.callbackNode===o?Cf.bind(null,t):null}function su(t,n){var o=Mi;return t.current.memoizedState.isDehydrated&&(no(t,n).flags|=256),t=Za(t,n),t!==2&&(n=$n,$n=o,n!==null&&ou(n)),t}function ou(t){$n===null?$n=t:$n.push.apply($n,t)}function ux(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],u=c.getSnapshot;c=c.value;try{if(!dr(u(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function $s(t,n){for(n&=~eu,n&=~qa,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-Qt(n),a=1<<o;t[o]=-1,n&=~a}}function $f(t){if((Ze&6)!==0)throw Error(i(327));Ho();var n=Nr(t,0);if((n&1)===0)return In(t,lt()),null;var o=Za(t,n);if(t.tag!==0&&o===2){var a=_r(t);a!==0&&(n=a,o=su(t,a))}if(o===1)throw o=Pi,no(t,0),$s(t,n),In(t,lt()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,ro(t,$n,Zr),In(t,lt()),null}function iu(t,n){var o=Ze;Ze|=1;try{return t(n)}finally{Ze=o,Ze===0&&(Bo=lt()+500,_a&&Ss())}}function to(t){Es!==null&&Es.tag===0&&(Ze&6)===0&&Ho();var n=Ze;Ze|=1;var o=Zn.transition,a=me;try{if(Zn.transition=null,me=1,t)return t()}finally{me=a,Zn.transition=o,Ze=n,(Ze&6)===0&&Ss()}}function au(){Bn=Do.current,ht(Do)}function no(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Dg(o)),$t!==null)for(o=$t.return;o!==null;){var a=o;switch(gc(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&ka();break;case 3:Lo(),ht(_n),ht(un),$c();break;case 5:Ec(a);break;case 4:Lo();break;case 13:ht(vt);break;case 19:ht(vt);break;case 10:Sc(a.type._context);break;case 22:case 23:au()}o=o.return}if(Ht=t,$t=t=Is(t.current,null),Zt=Bn=n,Mt=0,Pi=null,eu=qa=eo=0,$n=Mi=null,Xs!==null){for(n=0;n<Xs.length;n++)if(o=Xs[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,u=o.pending;if(u!==null){var f=u.next;u.next=c,a.next=f}o.pending=a}Xs=null}return t}function If(t,n){do{var o=$t;try{if(wc(),za.current=Da,La){for(var a=wt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}La=!1}if(Zs=0,Bt=Pt=wt=null,Ci=!1,$i=0,Zc.current=null,o===null||o.return===null){Mt=1,Pi=n,$t=null;break}e:{var u=t,f=o.return,b=o,j=n;if(n=Zt,b.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var T=j,J=b,Z=J.tag;if((J.mode&1)===0&&(Z===0||Z===11||Z===15)){var X=J.alternate;X?(J.updateQueue=X.updateQueue,J.memoizedState=X.memoizedState,J.lanes=X.lanes):(J.updateQueue=null,J.memoizedState=null)}var we=ef(f);if(we!==null){we.flags&=-257,tf(we,f,b,u,n),we.mode&1&&Zp(u,T,n),n=we,j=T;var ke=n.updateQueue;if(ke===null){var _e=new Set;_e.add(j),n.updateQueue=_e}else ke.add(j);break e}else{if((n&1)===0){Zp(u,T,n),lu();break e}j=Error(i(426))}}else if(xt&&b.mode&1){var Nt=ef(f);if(Nt!==null){(Nt.flags&65536)===0&&(Nt.flags|=256),tf(Nt,f,b,u,n),bc(Oo(j,b));break e}}u=j=Oo(j,b),Mt!==4&&(Mt=2),Mi===null?Mi=[u]:Mi.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var $=Xp(u,j,n);kp(u,$);break e;case 1:b=j;var k=u.type,A=u.stateNode;if((u.flags&128)===0&&(typeof k.getDerivedStateFromError=="function"||A!==null&&typeof A.componentDidCatch=="function"&&(_s===null||!_s.has(A)))){u.flags|=65536,n&=-n,u.lanes|=n;var ae=Jp(u,b,n);kp(u,ae);break e}}u=u.return}while(u!==null)}Tf(o)}catch(Ce){n=Ce,$t===o&&o!==null&&($t=o=o.return);continue}break}while(!0)}function Rf(){var t=Ga.current;return Ga.current=Da,t===null?Da:t}function lu(){(Mt===0||Mt===3||Mt===2)&&(Mt=4),Ht===null||(eo&268435455)===0&&(qa&268435455)===0||$s(Ht,Zt)}function Za(t,n){var o=Ze;Ze|=2;var a=Rf();(Ht!==t||Zt!==n)&&(Zr=null,no(t,n));do try{dx();break}catch(c){If(t,c)}while(!0);if(wc(),Ze=o,Ga.current=a,$t!==null)throw Error(i(261));return Ht=null,Zt=0,Mt}function dx(){for(;$t!==null;)Af($t)}function px(){for(;$t!==null&&!fs();)Af($t)}function Af(t){var n=zf(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,n===null?Tf(t):$t=n,Zc.current=null}function Tf(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=sx(o,n,Bn),o!==null){$t=o;return}}else{if(o=ox(o,n),o!==null){o.flags&=32767,$t=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Mt=6,$t=null;return}}if(n=n.sibling,n!==null){$t=n;return}$t=n=t}while(n!==null);Mt===0&&(Mt=5)}function ro(t,n,o){var a=me,c=Zn.transition;try{Zn.transition=null,me=1,fx(t,n,o,a)}finally{Zn.transition=c,me=a}return null}function fx(t,n,o,a){do Ho();while(Es!==null);if((Ze&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=o.lanes|o.childLanes;if(K(t,u),t===Ht&&($t=Ht=null,Zt=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Ya||(Ya=!0,Lf(Gn,function(){return Ho(),null})),u=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||u){u=Zn.transition,Zn.transition=null;var f=me;me=1;var b=Ze;Ze|=4,Zc.current=null,ax(t,o),jf(o,t),Tg(lc),Bs=!!ac,lc=ac=null,t.current=o,lx(o),Fr(),Ze=b,me=f,Zn.transition=u}else t.current=o;if(Ya&&(Ya=!1,Es=t,Qa=c),u=t.pendingLanes,u===0&&(_s=null),Yt(o.stateNode),In(t,lt()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(Ka)throw Ka=!1,t=nu,nu=null,t;return(Qa&1)!==0&&t.tag!==0&&Ho(),u=t.pendingLanes,(u&1)!==0?t===ru?zi++:(zi=0,ru=t):zi=0,Ss(),null}function Ho(){if(Es!==null){var t=Te(Qa),n=Zn.transition,o=me;try{if(Zn.transition=null,me=16>t?16:t,Es===null)var a=!1;else{if(t=Es,Es=null,Qa=0,(Ze&6)!==0)throw Error(i(331));var c=Ze;for(Ze|=4,je=t.current;je!==null;){var u=je,f=u.child;if((je.flags&16)!==0){var b=u.deletions;if(b!==null){for(var j=0;j<b.length;j++){var T=b[j];for(je=T;je!==null;){var J=je;switch(J.tag){case 0:case 11:case 15:Ti(8,J,u)}var Z=J.child;if(Z!==null)Z.return=J,je=Z;else for(;je!==null;){J=je;var X=J.sibling,we=J.return;if(yf(J),J===T){je=null;break}if(X!==null){X.return=we,je=X;break}je=we}}}var ke=u.alternate;if(ke!==null){var _e=ke.child;if(_e!==null){ke.child=null;do{var Nt=_e.sibling;_e.sibling=null,_e=Nt}while(_e!==null)}}je=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,je=f;else e:for(;je!==null;){if(u=je,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Ti(9,u,u.return)}var $=u.sibling;if($!==null){$.return=u.return,je=$;break e}je=u.return}}var k=t.current;for(je=k;je!==null;){f=je;var A=f.child;if((f.subtreeFlags&2064)!==0&&A!==null)A.return=f,je=A;else e:for(f=k;je!==null;){if(b=je,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:Va(9,b)}}catch(Ce){kt(b,b.return,Ce)}if(b===f){je=null;break e}var ae=b.sibling;if(ae!==null){ae.return=b.return,je=ae;break e}je=b.return}}if(Ze=c,Ss(),Ge&&typeof Ge.onPostCommitFiberRoot=="function")try{Ge.onPostCommitFiberRoot(Br,t)}catch{}a=!0}return a}finally{me=o,Zn.transition=n}}return!1}function Pf(t,n,o){n=Oo(o,n),n=Xp(t,n,1),t=ks(t,n,1),n=vn(),t!==null&&(_(t,1,n),In(t,n))}function kt(t,n,o){if(t.tag===3)Pf(t,t,o);else for(;n!==null;){if(n.tag===3){Pf(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(_s===null||!_s.has(a))){t=Oo(o,t),t=Jp(n,t,1),n=ks(n,t,1),t=vn(),n!==null&&(_(n,1,t),In(n,t));break}}n=n.return}}function hx(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=vn(),t.pingedLanes|=t.suspendedLanes&o,Ht===t&&(Zt&o)===o&&(Mt===4||Mt===3&&(Zt&130023424)===Zt&&500>lt()-tu?no(t,0):eu|=o),In(t,n)}function Mf(t,n){n===0&&((t.mode&1)===0?n=1:(n=zn,zn<<=1,(zn&130023424)===0&&(zn=4194304)));var o=vn();t=Qr(t,n),t!==null&&(_(t,n,o),In(t,o))}function mx(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),Mf(t,o)}function gx(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),Mf(t,o)}var zf;zf=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||_n.current)Cn=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return Cn=!1,rx(t,n,o);Cn=(t.flags&131072)!==0}else Cn=!1,xt&&(n.flags&1048576)!==0&&hp(n,Ca,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Ua(t,n),t=n.pendingProps;var c=Io(n,un.current);zo(n,o),c=Ac(null,n,a,t,c,o);var u=Tc();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,En(a)?(u=!0,Na(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Nc(n),c.updater=Ba,n.stateNode=c,c._reactInternals=n,Fc(n,a,t,o),n=Uc(null,n,a,!0,u,o)):(n.tag=0,xt&&u&&mc(n),bn(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(Ua(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=yx(a),t=fr(a,t),c){case 0:n=Hc(null,n,a,t,o);break e;case 1:n=lf(null,n,a,t,o);break e;case 11:n=nf(null,n,a,t,o);break e;case 14:n=rf(null,n,a,fr(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:fr(a,c),Hc(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:fr(a,c),lf(t,n,a,c,o);case 3:e:{if(cf(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,jp(t,n),Pa(n,a,null,o);var f=n.memoizedState;if(a=f.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Oo(Error(i(423)),n),n=uf(t,n,a,o,c);break e}else if(a!==c){c=Oo(Error(i(424)),n),n=uf(t,n,a,o,c);break e}else for(Dn=bs(n.stateNode.containerInfo.firstChild),Fn=n,xt=!0,pr=null,o=wp(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(To(),a===c){n=Jr(t,n,o);break e}bn(t,n,a,o)}n=n.child}return n;case 5:return _p(n),t===null&&yc(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,f=c.children,cc(a,c)?f=null:u!==null&&cc(a,u)&&(n.flags|=32),af(t,n),bn(t,n,f,o),n.child;case 6:return t===null&&yc(n),null;case 13:return df(t,n,o);case 4:return _c(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=Po(n,null,a,o):bn(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:fr(a,c),nf(t,n,a,c,o);case 7:return bn(t,n,n.pendingProps,o),n.child;case 8:return bn(t,n,n.pendingProps.children,o),n.child;case 12:return bn(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,dt(Ra,a._currentValue),a._currentValue=f,u!==null)if(dr(u.value,f)){if(u.children===c.children&&!_n.current){n=Jr(t,n,o);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var b=u.dependencies;if(b!==null){f=u.child;for(var j=b.firstContext;j!==null;){if(j.context===a){if(u.tag===1){j=Xr(-1,o&-o),j.tag=2;var T=u.updateQueue;if(T!==null){T=T.shared;var J=T.pending;J===null?j.next=j:(j.next=J.next,J.next=j),T.pending=j}}u.lanes|=o,j=u.alternate,j!==null&&(j.lanes|=o),jc(u.return,o,n),b.lanes|=o;break}j=j.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(i(341));f.lanes|=o,b=f.alternate,b!==null&&(b.lanes|=o),jc(f,o,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}bn(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,zo(n,o),c=Xn(c),a=a(c),n.flags|=1,bn(t,n,a,o),n.child;case 14:return a=n.type,c=fr(a,n.pendingProps),c=fr(a.type,c),rf(t,n,a,c,o);case 15:return sf(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:fr(a,c),Ua(t,n),n.tag=1,En(a)?(t=!0,Na(n)):t=!1,zo(n,o),Yp(n,a,c),Fc(n,a,c,o),Uc(null,n,a,!0,t,o);case 19:return ff(t,n,o);case 22:return of(t,n,o)}throw Error(i(156,n.tag))};function Lf(t,n){return ds(t,n)}function xx(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function er(t,n,o,a){return new xx(t,n,o,a)}function cu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function yx(t){if(typeof t=="function")return cu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===be)return 11;if(t===Ie)return 14}return 2}function Is(t,n){var o=t.alternate;return o===null?(o=er(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function el(t,n,o,a,c,u){var f=2;if(a=t,typeof t=="function")cu(t)&&(f=1);else if(typeof t=="string")f=5;else e:switch(t){case ie:return so(o.children,c,u,n);case Se:f=8,c|=8;break;case g:return t=er(12,o,n,c|2),t.elementType=g,t.lanes=u,t;case V:return t=er(13,o,n,c),t.elementType=V,t.lanes=u,t;case oe:return t=er(19,o,n,c),t.elementType=oe,t.lanes=u,t;case Ee:return tl(o,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Fe:f=10;break e;case de:f=9;break e;case be:f=11;break e;case Ie:f=14;break e;case Re:f=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=er(f,o,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function so(t,n,o,a){return t=er(7,t,a,n),t.lanes=o,t}function tl(t,n,o,a){return t=er(22,t,a,n),t.elementType=Ee,t.lanes=o,t.stateNode={isHidden:!1},t}function uu(t,n,o){return t=er(6,t,null,n),t.lanes=o,t}function du(t,n,o){return n=er(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function bx(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ur(0),this.expirationTimes=Ur(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ur(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function pu(t,n,o,a,c,u,f,b,j){return t=new bx(t,n,o,b,j),n===1?(n=1,u===!0&&(n|=8)):n=0,u=er(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Nc(u),t}function vx(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:he,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function Of(t){if(!t)return ws;t=t._reactInternals;e:{if(on(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(En(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(En(o))return dp(t,o,n)}return n}function Ff(t,n,o,a,c,u,f,b,j){return t=pu(o,a,!0,t,c,u,f,b,j),t.context=Of(null),o=t.current,a=vn(),c=Cs(o),u=Xr(a,c),u.callback=n??null,ks(o,u,c),t.current.lanes=c,_(t,c,a),In(t,a),t}function nl(t,n,o,a){var c=n.current,u=vn(),f=Cs(c);return o=Of(o),n.context===null?n.context=o:n.pendingContext=o,n=Xr(u,f),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=ks(c,n,f),t!==null&&(gr(t,c,f,u),Ta(t,c,f)),f}function rl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Df(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function fu(t,n){Df(t,n),(t=t.alternate)&&Df(t,n)}function wx(){return null}var Bf=typeof reportError=="function"?reportError:function(t){console.error(t)};function hu(t){this._internalRoot=t}sl.prototype.render=hu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));nl(t,n,null,null)},sl.prototype.unmount=hu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;to(function(){nl(null,t,null,null)}),n[Gr]=null}};function sl(t){this._internalRoot=t}sl.prototype.unstable_scheduleHydration=function(t){if(t){var n=pt();t={blockedOn:null,target:t,priority:n};for(var o=0;o<ln.length&&n!==0&&n<ln[o].priority;o++);ln.splice(o,0,t),o===0&&ms(t)}};function mu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ol(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Hf(){}function Sx(t,n,o,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var T=rl(f);u.call(T)}}var f=Ff(n,a,t,0,null,!1,!1,"",Hf);return t._reactRootContainer=f,t[Gr]=f.current,vi(t.nodeType===8?t.parentNode:t),to(),f}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var b=a;a=function(){var T=rl(j);b.call(T)}}var j=pu(t,0,!1,null,null,!1,!1,"",Hf);return t._reactRootContainer=j,t[Gr]=j.current,vi(t.nodeType===8?t.parentNode:t),to(function(){nl(n,j,o,a)}),j}function il(t,n,o,a,c){var u=o._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var b=c;c=function(){var j=rl(f);b.call(j)}}nl(n,f,t,c)}else f=Sx(o,n,t,c,a);return rl(f)}Je=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=an(n.pendingLanes);o!==0&&(ue(n,o|1),In(n,lt()),(Ze&6)===0&&(Bo=lt()+500,Ss()))}break;case 13:to(function(){var a=Qr(t,1);if(a!==null){var c=vn();gr(a,t,1,c)}}),fu(t,1)}},qe=function(t){if(t.tag===13){var n=Qr(t,134217728);if(n!==null){var o=vn();gr(n,t,134217728,o)}fu(t,134217728)}},at=function(t){if(t.tag===13){var n=Cs(t),o=Qr(t,n);if(o!==null){var a=vn();gr(o,t,n,a)}fu(t,n)}},pt=function(){return me},Qe=function(t,n){var o=me;try{return me=t,n()}finally{me=o}},W=function(t,n,o){switch(n){case"input":if(Sr(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=ja(a);if(!c)throw Error(i(90));Ye(a),Sr(a,c)}}}break;case"textarea":qt(t,o);break;case"select":n=o.value,n!=null&&Xe(t,!!o.multiple,n,!1)}},as=iu,sr=to;var jx={usingClientEntryPoint:!1,Events:[ji,Co,ja,zr,mo,iu]},Li={findFiberByHostInstance:qs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},kx={bundleType:Li.bundleType,version:Li.version,rendererPackageName:Li.rendererPackageName,rendererConfig:Li.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ce.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=cs(t),t===null?null:t.stateNode},findFiberByHostInstance:Li.findFiberByHostInstance||wx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!al.isDisabled&&al.supportsFiber)try{Br=al.inject(kx),Ge=al}catch{}}return Rn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=jx,Rn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!mu(n))throw Error(i(200));return vx(t,n,null,o)},Rn.createRoot=function(t,n){if(!mu(t))throw Error(i(299));var o=!1,a="",c=Bf;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=pu(t,1,!1,null,null,o,!1,a,c),t[Gr]=n.current,vi(t.nodeType===8?t.parentNode:t),new hu(n)},Rn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=cs(n),t=t===null?null:t.stateNode,t},Rn.flushSync=function(t){return to(t)},Rn.hydrate=function(t,n,o){if(!ol(n))throw Error(i(200));return il(null,t,n,!0,o)},Rn.hydrateRoot=function(t,n,o){if(!mu(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,u="",f=Bf;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(u=o.identifierPrefix),o.onRecoverableError!==void 0&&(f=o.onRecoverableError)),n=Ff(n,null,t,1,o??null,c,!1,u,f),t[Gr]=n.current,vi(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new sl(n)},Rn.render=function(t,n,o){if(!ol(n))throw Error(i(200));return il(null,t,n,!1,o)},Rn.unmountComponentAtNode=function(t){if(!ol(t))throw Error(i(40));return t._reactRootContainer?(to(function(){il(null,null,t,!1,function(){t._reactRootContainer=null,t[Gr]=null})}),!0):!1},Rn.unstable_batchedUpdates=iu,Rn.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!ol(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return il(t,n,o,!1,a)},Rn.version="18.3.1-next-f1338f8080-20240426",Rn}var Qf;function Tx(){if(Qf)return yu.exports;Qf=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(s){console.error(s)}}return e(),yu.exports=Ax(),yu.exports}var Xf;function Px(){if(Xf)return ll;Xf=1;var e=Tx();return ll.createRoot=e.createRoot,ll.hydrateRoot=e.hydrateRoot,ll}var Mx=Px();const zx="modulepreload",Lx=function(e){return"/"+e},Jf={},ho=function(s,i,l){let d=Promise.resolve();if(i&&i.length>0){let h=function(F){return Promise.all(F.map(C=>Promise.resolve(C).then(D=>({status:"fulfilled",value:D}),D=>({status:"rejected",reason:D}))))};document.getElementsByTagName("link");const x=document.querySelector("meta[property=csp-nonce]"),y=(x==null?void 0:x.nonce)||(x==null?void 0:x.getAttribute("nonce"));d=h(i.map(F=>{if(F=Lx(F),F in Jf)return;Jf[F]=!0;const C=F.endsWith(".css"),D=C?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${F}"]${D}`))return;const M=document.createElement("link");if(M.rel=C?"stylesheet":zx,C||(M.as="script"),M.crossOrigin="",M.href=F,y&&M.setAttribute("nonce",y),document.head.appendChild(M),C)return new Promise((Q,ne)=>{M.addEventListener("load",Q),M.addEventListener("error",()=>ne(new Error(`Unable to preload CSS for ${F}`)))})}))}function p(h){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=h,window.dispatchEvent(x),!x.defaultPrevented)throw h}return d.then(h=>{for(const x of h||[])x.status==="rejected"&&p(x.reason);return s().catch(p)})};var mt="-ms-",sa="-moz-",rt="-webkit-",cm="comm",Bl="rule",md="decl",Ox="@import",Fx="@namespace",um="@keyframes",Dx="@layer",dm=Math.abs,gd=String.fromCharCode,Qu=Object.assign;function Bx(e,s){return zt(e,0)^45?(((s<<2^zt(e,0))<<2^zt(e,1))<<2^zt(e,2))<<2^zt(e,3):0}function pm(e){return e.trim()}function ss(e,s){return(e=s.exec(e))?e[0]:e}function He(e,s,i){return e.replace(s,i)}function bl(e,s,i){return e.indexOf(s,i)}function zt(e,s){return e.charCodeAt(s)|0}function po(e,s,i){return e.slice(s,i)}function yr(e){return e.length}function fm(e){return e.length}function Ji(e,s){return s.push(e),e}function Hx(e,s){return e.map(s).join("")}function Zf(e,s){return e.filter(function(i){return!ss(i,s)})}var Hl=1,ri=1,hm=0,rr=0,It=0,ii="";function Ul(e,s,i,l,d,p,h,x){return{value:e,root:s,parent:i,type:l,props:d,children:p,line:Hl,column:ri,length:h,return:"",siblings:x}}function As(e,s){return Qu(Ul("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},s)}function Uo(e){for(;e.root;)e=As(e.root,{children:[e]});Ji(e,e.siblings)}function Ux(){return It}function Wx(){return It=rr>0?zt(ii,--rr):0,ri--,It===10&&(ri=1,Hl--),It}function wr(){return It=rr<hm?zt(ii,rr++):0,ri++,It===10&&(ri=1,Hl++),It}function Ps(){return zt(ii,rr)}function vl(){return rr}function Wl(e,s){return po(ii,e,s)}function aa(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Vx(e){return Hl=ri=1,hm=yr(ii=e),rr=0,[]}function Gx(e){return ii="",e}function wu(e){return pm(Wl(rr-1,Xu(e===91?e+2:e===40?e+1:e)))}function qx(e){for(;(It=Ps())&&It<33;)wr();return aa(e)>2||aa(It)>3?"":" "}function Kx(e,s){for(;--s&&wr()&&!(It<48||It>102||It>57&&It<65||It>70&&It<97););return Wl(e,vl()+(s<6&&Ps()==32&&wr()==32))}function Xu(e){for(;wr();)switch(It){case e:return rr;case 34:case 39:e!==34&&e!==39&&Xu(It);break;case 40:e===41&&Xu(e);break;case 92:wr();break}return rr}function Yx(e,s){for(;wr()&&e+It!==57;)if(e+It===84&&Ps()===47)break;return"/*"+Wl(s,rr-1)+"*"+gd(e===47?e:wr())}function Qx(e){for(;!aa(Ps());)wr();return Wl(e,rr)}function Xx(e){return Gx(wl("",null,null,null,[""],e=Vx(e),0,[0],e))}function wl(e,s,i,l,d,p,h,x,y){for(var F=0,C=0,D=h,M=0,Q=0,ne=0,te=1,H=1,U=1,E=0,I="",ce=d,G=p,he=l,ie=I;H;)switch(ne=E,E=wr()){case 40:if(ne!=108&&zt(ie,D-1)==58){bl(ie+=He(wu(E),"&","&\f"),"&\f",dm(F?x[F-1]:0))!=-1&&(U=-1);break}case 34:case 39:case 91:ie+=wu(E);break;case 9:case 10:case 13:case 32:ie+=qx(ne);break;case 92:ie+=Kx(vl()-1,7);continue;case 47:switch(Ps()){case 42:case 47:Ji(Jx(Yx(wr(),vl()),s,i,y),y),(aa(ne||1)==5||aa(Ps()||1)==5)&&yr(ie)&&po(ie,-1,void 0)!==" "&&(ie+=" ");break;default:ie+="/"}break;case 123*te:x[F++]=yr(ie)*U;case 125*te:case 59:case 0:switch(E){case 0:case 125:H=0;case 59+C:U==-1&&(ie=He(ie,/\f/g,"")),Q>0&&(yr(ie)-D||te===0&&ne===47)&&Ji(Q>32?th(ie+";",l,i,D-1,y):th(He(ie," ","")+";",l,i,D-2,y),y);break;case 59:ie+=";";default:if(Ji(he=eh(ie,s,i,F,C,d,x,I,ce=[],G=[],D,p),p),E===123)if(C===0)wl(ie,s,he,he,ce,p,D,x,G);else{switch(M){case 99:if(zt(ie,3)===110)break;case 108:if(zt(ie,2)===97)break;default:C=0;case 100:case 109:case 115:}C?wl(e,he,he,l&&Ji(eh(e,he,he,0,0,d,x,I,d,ce=[],D,G),G),d,G,D,x,l?ce:G):wl(ie,he,he,he,[""],G,0,x,G)}}F=C=Q=0,te=U=1,I=ie="",D=h;break;case 58:D=1+yr(ie),Q=ne;default:if(te<1){if(E==123)--te;else if(E==125&&te++==0&&Wx()==125)continue}switch(ie+=gd(E),E*te){case 38:U=C>0?1:(ie+="\f",-1);break;case 44:x[F++]=(yr(ie)-1)*U,U=1;break;case 64:Ps()===45&&(ie+=wu(wr())),M=Ps(),C=D=yr(I=ie+=Qx(vl())),E++;break;case 45:ne===45&&yr(ie)==2&&(te=0)}}return p}function eh(e,s,i,l,d,p,h,x,y,F,C,D){for(var M=d-1,Q=d===0?p:[""],ne=fm(Q),te=0,H=0,U=0;te<l;++te)for(var E=0,I=po(e,M+1,M=dm(H=h[te])),ce=e;E<ne;++E)(ce=pm(H>0?Q[E]+" "+I:He(I,/&\f/g,Q[E])))&&(y[U++]=ce);return Ul(e,s,i,d===0?Bl:x,y,F,C,D)}function Jx(e,s,i,l){return Ul(e,s,i,cm,gd(Ux()),po(e,2,-2),0,l)}function th(e,s,i,l,d){return Ul(e,s,i,md,po(e,0,l),po(e,l+1,-1),l,d)}function mm(e,s,i){switch(Bx(e,s)){case 5103:return rt+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return rt+e+e;case 4855:return rt+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return sa+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return rt+e+sa+e+mt+e+e;case 5936:switch(zt(e,s+11)){case 114:return rt+e+mt+He(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return rt+e+mt+He(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return rt+e+mt+He(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return rt+e+mt+e+e;case 6165:return rt+e+mt+"flex-"+e+e;case 5187:return rt+e+He(e,/(\w+).+(:[^]+)/,rt+"box-$1$2"+mt+"flex-$1$2")+e;case 5443:return rt+e+mt+"flex-item-"+He(e,/flex-|-self/g,"")+(ss(e,/flex-|baseline/)?"":mt+"grid-row-"+He(e,/flex-|-self/g,""))+e;case 4675:return rt+e+mt+"flex-line-pack"+He(e,/align-content|flex-|-self/g,"")+e;case 5548:return rt+e+mt+He(e,"shrink","negative")+e;case 5292:return rt+e+mt+He(e,"basis","preferred-size")+e;case 6060:return rt+"box-"+He(e,"-grow","")+rt+e+mt+He(e,"grow","positive")+e;case 4554:return rt+He(e,/([^-])(transform)/g,"$1"+rt+"$2")+e;case 6187:return He(He(He(e,/(zoom-|grab)/,rt+"$1"),/(image-set)/,rt+"$1"),e,"")+e;case 5495:case 3959:return He(e,/(image-set\([^]*)/,rt+"$1$`$1");case 4968:return He(He(e,/(.+:)(flex-)?(.*)/,rt+"box-pack:$3"+mt+"flex-pack:$3"),/space-between/,"justify")+rt+e+e;case 4200:if(!ss(e,/flex-|baseline/))return mt+"grid-column-align"+po(e,s)+e;break;case 2592:case 3360:return mt+He(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return s=d,ss(l.props,/grid-\w+-end/)})?~bl(e+(i=i[s].value),"span",0)?e:mt+He(e,"-start","")+e+mt+"grid-row-span:"+(~bl(i,"span",0)?ss(i,/\d+/):+ss(i,/\d+/)-+ss(e,/\d+/))+";":mt+He(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return ss(l.props,/grid-\w+-start/)})?e:mt+He(He(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return He(e,/(.+)-inline(.+)/,rt+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(yr(e)-1-s>6)switch(zt(e,s+1)){case 109:if(zt(e,s+4)!==45)break;case 102:return He(e,/(.+:)(.+)-([^]+)/,"$1"+rt+"$2-$3$1"+sa+(zt(e,s+3)==108?"$3":"$2-$3"))+e;case 115:return~bl(e,"stretch",0)?mm(He(e,"stretch","fill-available"),s,i)+e:e}break;case 5152:case 5920:return He(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,p,h,x,y,F){return mt+d+":"+p+F+(h?mt+d+"-span:"+(x?y:+y-+p)+F:"")+e});case 4949:if(zt(e,s+6)===121)return He(e,":",":"+rt)+e;break;case 6444:switch(zt(e,zt(e,14)===45?18:11)){case 120:return He(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+rt+(zt(e,14)===45?"inline-":"")+"box$3$1"+rt+"$2$3$1"+mt+"$2box$3")+e;case 100:return He(e,":",":"+mt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return He(e,"scroll-","scroll-snap-")+e}return e}function Tl(e,s){for(var i="",l=0;l<e.length;l++)i+=s(e[l],l,e,s)||"";return i}function Zx(e,s,i,l){switch(e.type){case Dx:if(e.children.length)break;case Ox:case Fx:case md:return e.return=e.return||e.value;case cm:return"";case um:return e.return=e.value+"{"+Tl(e.children,l)+"}";case Bl:if(!yr(e.value=e.props.join(",")))return""}return yr(i=Tl(e.children,l))?e.return=e.value+"{"+i+"}":""}function e0(e){var s=fm(e);return function(i,l,d,p){for(var h="",x=0;x<s;x++)h+=e[x](i,l,d,p)||"";return h}}function t0(e){return function(s){s.root||(s=s.return)&&e(s)}}function n0(e,s,i,l){if(e.length>-1&&!e.return)switch(e.type){case md:e.return=mm(e.value,e.length,i);return;case um:return Tl([As(e,{value:He(e.value,"@","@"+rt)})],l);case Bl:if(e.length)return Hx(i=e.props,function(d){switch(ss(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Uo(As(e,{props:[He(d,/:(read-\w+)/,":"+sa+"$1")]})),Uo(As(e,{props:[d]})),Qu(e,{props:Zf(i,l)});break;case"::placeholder":Uo(As(e,{props:[He(d,/:(plac\w+)/,":"+rt+"input-$1")]})),Uo(As(e,{props:[He(d,/:(plac\w+)/,":"+sa+"$1")]})),Uo(As(e,{props:[He(d,/:(plac\w+)/,mt+"input-$1")]})),Uo(As(e,{props:[d]})),Qu(e,{props:Zf(i,l)});break}return""})}}var ei={};function is(e,...s){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${s.length>0?` Args: ${s.join(", ")}`:""}`)}var Su,ju;const si=typeof process<"u"&&ei!==void 0&&(ei.REACT_APP_SC_ATTR||ei.SC_ATTR)||"data-styled",gm="active",xm="data-styled-version",Vl="6.6.0",xd=`/*!sc*/
`,oa=typeof window<"u"&&typeof document<"u";if(!Wt.createContext)throw is(19);function nh(e){if(typeof process<"u"&&ei!==void 0){const s=ei[e];if(s!==void 0&&s!=="")return s!=="false"}}const r0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(ju=(Su=nh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Su!==void 0?Su:nh("SC_DISABLE_SPEEDY"))!==null&&ju!==void 0?ju:typeof process<"u"&&ei!==void 0&&!1),ym="sc-keyframes-",s0={};let Sl=new Map,Pl=new Map,jl=1;const Zi=e=>{if(Sl.has(e))return Sl.get(e);for(;Pl.has(jl);)jl++;const s=jl++;return Sl.set(e,s),Pl.set(s,e),s},o0=e=>Pl.get(e),i0=(e,s)=>{jl=s+1,Sl.set(e,s),Pl.set(s,e)},yd=Object.freeze([]),oi=Object.freeze({});function bm(e,s,i=oi){return e.theme!==i.theme&&e.theme||s||i.theme}const a0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,l0=/(^-|-$)/g;function vm(e){return e.replace(a0,"-").replace(l0,"")}const c0=/(a)(d)/gi,rh=e=>String.fromCharCode(e+(e>25?39:97));function bd(e){let s,i="";for(s=Math.abs(e);s>52;s=s/52|0)i=rh(s%52)+i;return(rh(s%52)+i).replace(c0,"$1-$2")}const Ju=5381,co=(e,s)=>{let i=s.length;for(;i;)e=33*e^s.charCodeAt(--i);return e},wm=e=>co(Ju,e);function vd(e){return bd(wm(e)>>>0)}function u0(e){return e.displayName||e.name||"Component"}function Zu(e){return typeof e=="string"&&!0}function d0(e){return Zu(e)?`styled.${e}`:`Styled(${u0(e)})`}const Sm=Symbol.for("react.memo"),p0=Symbol.for("react.forward_ref"),f0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},h0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},jm={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},m0={[p0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Sm]:jm};function sh(e){return("type"in(s=e)&&s.type.$$typeof)===Sm?jm:"$$typeof"in e?m0[e.$$typeof]:f0;var s}const g0=Object.defineProperty,x0=Object.getOwnPropertyNames,y0=Object.getOwnPropertySymbols,b0=Object.getOwnPropertyDescriptor,v0=Object.getPrototypeOf,w0=Object.prototype;function km(e,s,i){if(typeof s!="string"){const l=v0(s);l&&l!==w0&&km(e,l,i);const d=x0(s).concat(y0(s)),p=sh(e),h=sh(s);for(let x=0;x<d.length;++x){const y=d[x];if(!(y in h0||i&&i[y]||h&&y in h||p&&y in p)){const F=b0(s,y);try{g0(e,y,F)}catch{}}}}return e}function ai(e){return typeof e=="function"}const S0=Symbol.for("react.forward_ref");function wd(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===S0&&"styledComponentId"in e}function ea(e,s){return e&&s?e+" "+s:e||s||""}function Ml(e,s){return e.join("")}function la(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function ed(e,s,i=!1){if(!i&&!la(e)&&!Array.isArray(e))return s;if(Array.isArray(s))for(let l=0;l<s.length;l++)e[l]=ed(e[l],s[l]);else if(la(s))for(const l in s)e[l]=ed(e[l],s[l]);return e}function Sd(e,s){Object.defineProperty(e,"toString",{value:s})}const j0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let s=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)s+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)s-=this.groupSizes[i];return this._cGroup=e,this._cIndex=s,s}insertRules(e,s){if(e>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let h=p;for(;e>=h;)if(h<<=1,h<0)throw is(16,`${e}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let x=p;x<h;x++)this.groupSizes[x]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,p=s.length;d<p;d++)this.tag.insertRule(i,s[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const s=this.groupSizes[e],i=this.indexOfGroup(e),l=i+s;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);s>0&&this._cGroup>e&&(this._cIndex-=s)}}getGroup(e){let s="";if(e>=this.length||this.groupSizes[e]===0)return s;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let p=l;p<d;p++)s+=this.tag.getRule(p)+xd;return s}},k0=`style[${si}][${xm}="${Vl}"]`,N0=new RegExp(`^${si}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),oh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,td=e=>{if(!e)return document;if(oh(e))return e;if("getRootNode"in e){const s=e.getRootNode();if(oh(s))return s}return document},_0=(e,s,i)=>{const l=i.split(",");let d;for(let p=0,h=l.length;p<h;p++)(d=l[p])&&e.registerName(s,d)},E0=(e,s)=>{var i;const l=((i=s.textContent)!==null&&i!==void 0?i:"").split(xd),d=[];for(let p=0,h=l.length;p<h;p++){const x=l[p].trim();if(!x)continue;const y=x.match(N0);if(y){const F=0|parseInt(y[1],10),C=y[2];F!==0&&(i0(C,F),_0(e,C,y[3]),e.getTag().insertRules(F,d)),d.length=0}else d.push(x)}},ku=e=>{const i=td(e.options.target).querySelectorAll(k0);for(let l=0,d=i.length;l<d;l++){const p=i[l];p&&p.getAttribute(si)!==gm&&(E0(e,p),p.parentNode&&p.parentNode.removeChild(p))}};let Fi=!1;function C0(){if(Fi!==!1)return Fi;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Fi=e.nonce||e.getAttribute("content")||void 0;const s=document.head.querySelector('meta[name="sc-nonce"]');if(s)return Fi=s.getAttribute("content")||void 0}return Fi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Nm=(e,s)=>{if(typeof document>"u")throw is(20);const i=document.head,l=e||i,d=document.createElement("style"),p=(y=>{const F=Array.from(y.querySelectorAll(`style[${si}]`));return F[F.length-1]})(l),h=p!==void 0?p.nextSibling:null;d.setAttribute(si,gm),d.setAttribute(xm,Vl);const x=s||C0();return x&&d.setAttribute("nonce",x),l.insertBefore(d,h),d},$0=class{constructor(e,s){this.element=Nm(e,s),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,h=d.length;p<h;p++){const x=d[p];if(x.ownerNode===i)return x}throw is(17)})(this.element),this.length=0}insertRule(e,s){try{return this.sheet.insertRule(s,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const s=this.sheet.cssRules[e];return s&&s.cssText?s.cssText:""}},I0=class{constructor(e,s){this.element=Nm(e,s),this.nodes=this.element.childNodes,this.length=0}insertRule(e,s){if(e<=this.length&&e>=0){const i=document.createTextNode(s);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let ih=oa;const R0={isServer:!oa,useCSSOMInjection:!r0};class ua{static registerId(s){return Zi(s)}constructor(s=oi,i={},l){this.options=Object.assign(Object.assign({},R0),s),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!s.isServer,!this.server&&oa&&ih&&(ih=!1,ku(this)),Sd(this,()=>(d=>{const p=d.getTag(),{length:h}=p;let x="";for(let y=0;y<h;y++){const F=o0(y);if(F===void 0)continue;const C=d.names.get(F);if(C===void 0||!C.size)continue;const D=p.getGroup(y);if(D.length===0)continue;const M=si+".g"+y+'[id="'+F+'"]';let Q="";for(const ne of C)ne.length>0&&(Q+=ne+",");x+=D+M+'{content:"'+Q+'"}'+xd}return x})(this))}rehydrate(){!this.server&&oa&&ku(this)}reconstructWithOptions(s,i=!0){const l=new ua(Object.assign(Object.assign({},this.options),s),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&oa&&s.target!==this.options.target&&td(this.options.target)!==td(s.target)&&ku(l),l}allocateGSInstance(s){return this.gs[s]=(this.gs[s]||0)+1}getTag(){return this.tag||(this.tag=(s=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new $0(l,d):new I0(l,d))(this.options),new j0(s)));var s}hasNameForId(s,i){var l,d;return(d=(l=this.names.get(s))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(s,i){Zi(s),s.startsWith(ym)&&this.keyframeIds.add(s);const l=this.names.get(s);l?l.add(i):this.names.set(s,new Set([i]))}insertRules(s,i,l){this.registerName(s,i),this.getTag().insertRules(Zi(s),l)}clearNames(s){this.names.has(s)&&this.names.get(s).clear()}clearRules(s){this.getTag().clearGroup(Zi(s)),this.clearNames(s)}clearTag(){this.tag=void 0}}const _m=new WeakSet,A0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function T0(e,s){return s==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||e in A0||e.startsWith("--")?String(s).trim():s+"px"}const lo=47;function ah(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let s="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);s+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return s.startsWith("ms-")?"-"+s:s}const Em=Symbol.for("sc-keyframes");function P0(e){return typeof e=="object"&&e!==null&&Em in e}function Cm(e){return ai(e)&&!(e.prototype&&e.prototype.isReactComponent)}const $m=e=>e==null||e===!1||e==="",M0=Symbol.for("react.client.reference");function lh(e){return e.$$typeof===M0}function Im(e,s){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!$m(l)&&(Array.isArray(l)&&_m.has(l)||ai(l)?s.push(ah(i)+":",l,";"):la(l)?(s.push(i+" {"),Im(l,s),s.push("}")):s.push(ah(i)+": "+T0(i,l)+";"))}}function Ms(e,s,i,l,d=[]){if($m(e))return d;const p=typeof e;if(p==="string")return d.push(e),d;if(p==="function"){if(lh(e))return d;if(Cm(e)&&s){const h=e(s);return Ms(h,s,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let h=0;h<e.length;h++)Ms(e[h],s,i,l,d);return d}return wd(e)?(d.push(`.${e.styledComponentId}`),d):P0(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):lh(e)?d:la(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(Im(e,d),d):(d.push(e.toString()),d)}const z0=wm(Vl);class L0{constructor(s,i,l){this.rules=s,this.componentId=i,this.baseHash=co(z0,i),this.baseStyle=l,ua.registerId(i)}generateAndInjectStyles(s,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(s,i,l):"";{let p="";for(let h=0;h<this.rules.length;h++){const x=this.rules[h];if(typeof x=="string")p+=x;else if(x)if(Cm(x)){const y=x(s);typeof y=="string"?p+=y:y!=null&&y!==!1&&(p+=Ml(Ms(y,s,i,l)))}else p+=Ml(Ms(x,s,i,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+p:p;let x=this.dynamicNameCache.get(h);if(!x){if(x=bd(co(co(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const y=this.dynamicNameCache.keys().next().value;y!==void 0&&this.dynamicNameCache.delete(y)}this.dynamicNameCache.set(h,x)}if(!i.hasNameForId(this.componentId,x)){const y=l(p,"."+x,void 0,this.componentId);i.insertRules(this.componentId,x,y)}d=ea(d,x)}}return d}}const O0=/&/g;function Rm(e,s){let i=0;for(;--s>=0&&e.charCodeAt(s)===92;)i++;return!(1&~i)}function Nu(e){const s=e.length;let i="",l=0,d=0,p=0,h=!1,x=!1;for(let y=0;y<s;y++){const F=e.charCodeAt(y);if(p!==0||h||F!==lo||e.charCodeAt(y+1)!==42)if(h)F===42&&e.charCodeAt(y+1)===lo&&(h=!1,y++);else if(F!==34&&F!==39||Rm(e,y)){if(p===0)if(F===123)d++;else if(F===125){if(d--,d<0){x=!0;let C=y+1;for(;C<s;){const D=e.charCodeAt(C);if(D===59||D===10)break;C++}C<s&&e.charCodeAt(C)===59&&C++,d=0,y=C-1,l=C;continue}d===0&&(i+=e.substring(l,y+1),l=y+1)}else F===59&&d===0&&(i+=e.substring(l,y+1),l=y+1)}else p===0?p=F:p===F&&(p=0);else h=!0,y++}return x||d!==0||p!==0?(l<s&&d===0&&p===0&&(i+=e.substring(l)),i):e}function Am(e,s){const i=s+" ",l=","+i;for(let d=0;d<e.length;d++){const p=e[d];if(p.type==="rule"){p.value=(i+p.value).replaceAll(",",l);const h=p.props,x=[];for(let y=0;y<h.length;y++)x[y]=i+h[y];p.props=x}Array.isArray(p.children)&&p.type!=="@keyframes"&&Am(p.children,s)}return e}function F0({options:e=oi,plugins:s=yd}=oi){let i,l,d;const p=(M,Q,ne)=>ne.startsWith(l)&&ne.endsWith(l)&&ne.replaceAll(l,"").length>0?`.${i}`:M,h=s.slice();h.push(M=>{M.type===Bl&&M.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),M.props[0]=M.props[0].replace(O0,l).replace(d,p))}),e.prefix&&h.push(n0),h.push(Zx);let x=[];const y=e0(h.concat(t0(M=>x.push(M)))),F=(M,Q="",ne="",te="&")=>{i=te,l=Q,d=void 0;const H=(function(E){const I=E.indexOf("//")!==-1,ce=E.indexOf("}")!==-1;if(!I&&!ce)return E;if(!I)return Nu(E);const G=E.length;let he="",ie=0,Se=0,g=0,Fe=0,de=0,be=!1;for(;Se<G;){const V=E.charCodeAt(Se);if(V!==34&&V!==39||Rm(E,Se))if(g===0)if(V===lo&&Se+1<G&&E.charCodeAt(Se+1)===42){for(Se+=2;Se+1<G&&(E.charCodeAt(Se)!==42||E.charCodeAt(Se+1)!==lo);)Se++;Se+=2}else if(V!==40)if(V!==41)if(Fe>0)Se++;else if(V===42&&Se+1<G&&E.charCodeAt(Se+1)===lo)he+=E.substring(ie,Se),Se+=2,ie=Se,be=!0;else if(V===lo&&Se+1<G&&E.charCodeAt(Se+1)===lo){for(he+=E.substring(ie,Se);Se<G&&E.charCodeAt(Se)!==10;)Se++;ie=Se,be=!0}else V===123?de++:V===125&&de--,Se++;else Fe>0&&Fe--,Se++;else Fe++,Se++;else Se++;else g===0?g=V:g===V&&(g=0),Se++}return be?(ie<G&&(he+=E.substring(ie)),de===0?he:Nu(he)):de===0?E:Nu(E)})(M);let U=Xx(ne||Q?ne+" "+Q+" { "+H+" }":H);return e.namespace&&(U=Am(U,e.namespace)),x=[],Tl(U,y),x},C=e;let D=Ju;for(let M=0;M<s.length;M++)s[M].name||is(15),D=co(D,s[M].name);return C!=null&&C.namespace&&(D=co(D,C.namespace)),C!=null&&C.prefix&&(D=co(D,"p")),F.hash=D!==Ju?D.toString():"",F}const D0=new ua,nd=F0(),Tm=Wt.createContext({shouldForwardProp:void 0,styleSheet:D0,stylis:nd,stylisPlugins:void 0});Tm.Consumer;function Pm(){return Wt.useContext(Tm)}const ca=Wt.createContext(void 0);ca.Consumer;function kl(e){const s=Wt.useContext(ca),i=Wt.useMemo(()=>(function(l,d){if(!l)throw is(14);if(ai(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw is(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,s),[e.theme,s]);return e.children?Wt.createElement(ca.Provider,{value:i},e.children):null}const _u={};function B0(e,s){const i=typeof e!="string"?"sc":vm(e);_u[i]=(_u[i]||0)+1;const l=i+"-"+vd(Vl+i+_u[i]);return s?s+"-"+l:l}function H0(e,s,i){const l=wd(e),d=e,p=!Zu(e),{attrs:h=yd,componentId:x=B0(s.displayName,s.parentComponentId),displayName:y=d0(e)}=s,F=s.displayName&&s.componentId?vm(s.displayName)+"-"+s.componentId:s.componentId||x,C=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:D}=s;if(l&&d.shouldForwardProp){const te=d.shouldForwardProp;if(s.shouldForwardProp){const H=s.shouldForwardProp;D=(U,E)=>te(U,E)&&H(U,E)}else D=te}const M=new L0(i,F,l?d.componentStyle:void 0);function Q(te,H){return(function(U,E,I){const{attrs:ce,componentStyle:G,defaultProps:he,foldedComponentIds:ie,styledComponentId:Se,target:g}=U,Fe=Wt.useContext(ca),de=Pm(),be=U.shouldForwardProp||de.shouldForwardProp,V=bm(E,Fe,he)||oi,[oe,Ie]=(function(w,L,Ne){const fe=Object.assign(Object.assign({},L),{className:void 0,theme:Ne});let ee=null;const re=w.length>1;for(let xe=0;xe<w.length;xe++){const ve=w[xe],Ae=ai(ve)?ve(re?Object.assign({},fe):fe):ve;for(const z in Ae)z==="className"?fe.className=ea(fe.className,Ae[z]):z==="style"?fe.style=Object.assign(Object.assign({},fe.style),Ae[z]):Ae[z]===void 0?z in fe&&(fe[z]!==void 0&&(ee||(ee=[])).push(z),fe[z]=void 0):fe[z]=Ae[z]}return"className"in L&&typeof L.className=="string"&&(fe.className=ea(fe.className,L.className)),[fe,ee]})(ce,E,V),Re=G.generateAndInjectStyles(oe,de.styleSheet,de.stylis),Ee=oe.as||g,R=Zu(Ee),B=(function(w,L,Ne,fe,ee,re){const xe={};for(const ve in w)ve[0]==="$"||ve==="as"||ve==="theme"&&w.theme===Ne||(ve==="forwardedAs"?w.forwardedAs!==void 0&&(xe.as=w.forwardedAs):w[ve]===void 0?ve==="className"||ee||re!==null&&re.indexOf(ve)!==-1||fe&&!fe(ve,L)||(xe[ve]=void 0):fe&&!fe(ve,L)||(xe[ve]=w[ve]));return xe})(oe,Ee,V,be,R,Ie);let q=ea(ie,Se);return Re&&(q+=" "+Re),oe.className&&(q+=" "+oe.className),B[R&&Ee.includes("-")?"class":"className"]=q,I&&(B.ref=I),v.createElement(Ee,B)})(ne,te,H)}Q.displayName=y;let ne=Wt.forwardRef(Q);return ne.attrs=C,ne.componentStyle=M,ne.displayName=y,ne.shouldForwardProp=D,ne.foldedComponentIds=l?ea(d.foldedComponentIds,d.styledComponentId):"",ne.styledComponentId=F,ne.target=l?d.target:e,Object.defineProperty(ne,"defaultProps",{get(){return this._foldedDefaultProps},set(te){this._foldedDefaultProps=l?(function(H,...U){for(const E of U)ed(H,E,!0);return H})({},d.defaultProps,te):te}}),Sd(ne,()=>`.${ne.styledComponentId}`),p&&km(ne,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),ne}var U0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function ch(e,s){const i=[e[0]];for(let l=0,d=s.length;l<d;l+=1)i.push(s[l],e[l+1]);return i}const uh=e=>(_m.add(e),e);function jd(e,...s){if(ai(e)||la(e))return uh(Ms(ch(yd,[e,...s])));const i=e;return s.length===0&&i.length===1&&typeof i[0]=="string"?Ms(i):uh(Ms(ch(i,s)))}function rd(e,s,i=oi){if(!s)throw is(1,s);const l=(d,...p)=>e(s,i,jd(d,...p));return l.attrs=d=>rd(e,s,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>rd(e,s,Object.assign(Object.assign({},i),d)),l}const Mm=e=>rd(H0,e),N=Mm;U0.forEach(e=>{N[e]=Mm(e)});class W0{constructor(s,i){this.instanceRules=new Map,this.rules=s,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const p=l[d];if(ai(p)&&!wd(p))return!1}return!0})(s),ua.registerId(this.componentId)}removeStyles(s,i){this.instanceRules.delete(s),this.rebuildGroup(i)}renderStyles(s,i,l,d){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+s))this.instanceRules.has(s)||this.computeRules(s,i,l,d);else{const x=this.computeRules(s,i,l,d);l.insertRules(p,x.name,x.rules)}return}const h=this.instanceRules.get(s);if(this.computeRules(s,i,l,d),!l.server&&h){const x=h.rules,y=this.instanceRules.get(s).rules;if(x.length===y.length){let F=!0;for(let C=0;C<x.length;C++)if(x[C]!==y[C]){F=!1;break}if(F)return}}this.rebuildGroup(l)}computeRules(s,i,l,d){const p=Ml(Ms(this.rules,i,l,d)),h={name:this.componentId+s,rules:d(p,"")};return this.instanceRules.set(s,h),h}rebuildGroup(s){const i=this.componentId;s.clearRules(i);for(const l of this.instanceRules.values())s.insertRules(i,l.name,l.rules)}}function V0(e,...s){const i=jd(e,...s),l=`sc-global-${vd(JSON.stringify(i))}`,d=new W0(i,l),p=x=>{const y=Pm(),F=Wt.useContext(ca);let C;{const D=Wt.useRef(null);D.current===null&&(D.current=y.styleSheet.allocateGSInstance(l)),C=D.current}y.styleSheet.server&&h(C,x,y.styleSheet,F,y.stylis);{const D=d.isStatic?[C,y.styleSheet,d]:[C,x,y.styleSheet,F,y.stylis,d],M=Wt.useRef(d);Wt.useLayoutEffect(()=>{y.styleSheet.server||(M.current!==d&&(y.styleSheet.clearRules(l),M.current=d),h(C,x,y.styleSheet,F,y.stylis))},D),Wt.useLayoutEffect(()=>()=>{y.styleSheet.server||d.removeStyles(C,y.styleSheet)},[C,y.styleSheet,d])}return y.styleSheet.server&&d.instanceRules.delete(C),null};function h(x,y,F,C,D){if(d.isStatic)d.renderStyles(x,s0,F,D);else{const M=Object.assign(Object.assign({},y),{theme:bm(y,C,p.defaultProps)});d.renderStyles(x,M,F,D)}}return Wt.memo(p)}var zm;class G0{constructor(s,i){this[zm]=!0,this.inject=(l,d=nd)=>{const p=this.getName(d);if(!l.hasNameForId(this.id,p)){const h=d(this.rules,p,"@keyframes");l.insertRules(this.id,p,h)}},this.name=s,this.id=ym+s,this.rules=i,Zi(this.id),Sd(this,()=>{throw is(12,String(this.name))})}getName(s=nd){return s.hash?this.name+bd(+s.hash>>>0):this.name}}function da(e,...s){const i=Ml(jd(e,...s)),l=vd(i);return new G0(l,i)}zm=Em;const ge={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},q0={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function kd(e,s="2.3.0"){if(!e||typeof e!="string")return!1;const i=p=>{const h=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=i(e),d=i(s);if(!l||!d)return!1;for(let p=0;p<3;p+=1){if(l[p]<d[p])return!0;if(l[p]>d[p])return!1}return!1}const K0=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function ye(e){if(!e||typeof e!="string")return e||"";if(!K0.test(e))return e;try{const s=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const d=e.charCodeAt(l);if(d>255)return e;s[l]=d&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(s);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Nl=V0`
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
`,Mr=Object.create(null);Mr.open="0";Mr.close="1";Mr.ping="2";Mr.pong="3";Mr.message="4";Mr.upgrade="5";Mr.noop="6";const _l=Object.create(null);Object.keys(Mr).forEach(e=>{_l[Mr[e]]=e});const sd={type:"error",data:"parser error"},Lm=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Om=typeof ArrayBuffer=="function",Fm=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,Nd=({type:e,data:s},i,l)=>Lm&&s instanceof Blob?i?l(s):dh(s,l):Om&&(s instanceof ArrayBuffer||Fm(s))?i?l(s):dh(new Blob([s]),l):l(Mr[e]+(s||"")),dh=(e,s)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];s("b"+(l||""))},i.readAsDataURL(e)};function ph(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let Eu;function Y0(e,s){if(Lm&&e.data instanceof Blob)return e.data.arrayBuffer().then(ph).then(s);if(Om&&(e.data instanceof ArrayBuffer||Fm(e.data)))return s(ph(e.data));Nd(e,!1,i=>{Eu||(Eu=new TextEncoder),s(Eu.encode(i))})}const fh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",ta=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<fh.length;e++)ta[fh.charCodeAt(e)]=e;const Q0=e=>{let s=e.length*.75,i=e.length,l,d=0,p,h,x,y;e[e.length-1]==="="&&(s--,e[e.length-2]==="="&&s--);const F=new ArrayBuffer(s),C=new Uint8Array(F);for(l=0;l<i;l+=4)p=ta[e.charCodeAt(l)],h=ta[e.charCodeAt(l+1)],x=ta[e.charCodeAt(l+2)],y=ta[e.charCodeAt(l+3)],C[d++]=p<<2|h>>4,C[d++]=(h&15)<<4|x>>2,C[d++]=(x&3)<<6|y&63;return F},X0=typeof ArrayBuffer=="function",_d=(e,s)=>{if(typeof e!="string")return{type:"message",data:Dm(e,s)};const i=e.charAt(0);return i==="b"?{type:"message",data:J0(e.substring(1),s)}:_l[i]?e.length>1?{type:_l[i],data:e.substring(1)}:{type:_l[i]}:sd},J0=(e,s)=>{if(X0){const i=Q0(e);return Dm(i,s)}else return{base64:!0,data:e}},Dm=(e,s)=>{switch(s){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},Bm="",Z0=(e,s)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((p,h)=>{Nd(p,!1,x=>{l[h]=x,++d===i&&s(l.join(Bm))})})},ey=(e,s)=>{const i=e.split(Bm),l=[];for(let d=0;d<i.length;d++){const p=_d(i[d],s);if(l.push(p),p.type==="error")break}return l};function ty(){return new TransformStream({transform(e,s){Y0(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),s.enqueue(d),s.enqueue(i)})}})}let Cu;function cl(e){return e.reduce((s,i)=>s+i.length,0)}function ul(e,s){if(e[0].length===s)return e.shift();const i=new Uint8Array(s);let l=0;for(let d=0;d<s;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function ny(e,s){Cu||(Cu=new TextDecoder);const i=[];let l=0,d=-1,p=!1;return new TransformStream({transform(h,x){for(i.push(h);;){if(l===0){if(cl(i)<1)break;const y=ul(i,1);p=(y[0]&128)===128,d=y[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(cl(i)<2)break;const y=ul(i,2);d=new DataView(y.buffer,y.byteOffset,y.length).getUint16(0),l=3}else if(l===2){if(cl(i)<8)break;const y=ul(i,8),F=new DataView(y.buffer,y.byteOffset,y.length),C=F.getUint32(0);if(C>Math.pow(2,21)-1){x.enqueue(sd);break}d=C*Math.pow(2,32)+F.getUint32(4),l=3}else{if(cl(i)<d)break;const y=ul(i,d);x.enqueue(_d(p?y:Cu.decode(y),s)),l=0}if(d===0||d>e){x.enqueue(sd);break}}}})}const Hm=4;function Rt(e){if(e)return ry(e)}function ry(e){for(var s in Rt.prototype)e[s]=Rt.prototype[s];return e}Rt.prototype.on=Rt.prototype.addEventListener=function(e,s){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(s),this};Rt.prototype.once=function(e,s){function i(){this.off(e,i),s.apply(this,arguments)}return i.fn=s,this.on(e,i),this};Rt.prototype.off=Rt.prototype.removeListener=Rt.prototype.removeAllListeners=Rt.prototype.removeEventListener=function(e,s){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===s||l.fn===s){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Rt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var s=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)s[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,s)}return this};Rt.prototype.emitReserved=Rt.prototype.emit;Rt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Rt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Gl=typeof Promise=="function"&&typeof Promise.resolve=="function"?s=>Promise.resolve().then(s):(s,i)=>i(s,0),nr=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),sy="arraybuffer";function Um(e,...s){return s.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const oy=nr.setTimeout,iy=nr.clearTimeout;function ql(e,s){s.useNativeTimers?(e.setTimeoutFn=oy.bind(nr),e.clearTimeoutFn=iy.bind(nr)):(e.setTimeoutFn=nr.setTimeout.bind(nr),e.clearTimeoutFn=nr.clearTimeout.bind(nr))}const ay=1.33;function ly(e){return typeof e=="string"?cy(e):Math.ceil((e.byteLength||e.size)*ay)}function cy(e){let s=0,i=0;for(let l=0,d=e.length;l<d;l++)s=e.charCodeAt(l),s<128?i+=1:s<2048?i+=2:s<55296||s>=57344?i+=3:(l++,i+=4);return i}function Wm(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function uy(e){let s="";for(let i in e)e.hasOwnProperty(i)&&(s.length&&(s+="&"),s+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return s}function dy(e){let s={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let p=i[l].split("=");s[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return s}class py extends Error{constructor(s,i,l){super(s),this.description=i,this.context=l,this.type="TransportError"}}class Ed extends Rt{constructor(s){super(),this.writable=!1,ql(this,s),this.opts=s,this.query=s.query,this.socket=s.socket,this.supportsBinary=!s.forceBase64}onError(s,i,l){return super.emitReserved("error",new py(s,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(s){this.readyState==="open"&&this.write(s)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(s){const i=_d(s,this.socket.binaryType);this.onPacket(i)}onPacket(s){super.emitReserved("packet",s)}onClose(s){this.readyState="closed",super.emitReserved("close",s)}pause(s){}createUri(s,i={}){return s+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const s=this.opts.hostname;return s.indexOf(":")===-1?s:"["+s+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(s){const i=uy(s);return i.length?"?"+i:""}}class fy extends Ed{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(s){this.readyState="pausing";const i=()=>{this.readyState="paused",s()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(s){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};ey(s,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const s=()=>{this.write([{type:"close"}])};this.readyState==="open"?s():this.once("open",s)}write(s){this.writable=!1,Z0(s,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const s=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=Wm()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(s,i)}}let Vm=!1;try{Vm=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const hy=Vm;function my(){}class gy extends fy{constructor(s){if(super(s),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&s.hostname!==location.hostname||l!==s.port}}doWrite(s,i){const l=this.request({method:"POST",data:s});l.on("success",i),l.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const s=this.request();s.on("data",this.onData.bind(this)),s.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=s}}class Pr extends Rt{constructor(s,i,l){super(),this.createRequest=s,ql(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var s;const i=Um(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(s=this._opts.cookieJar)===null||s===void 0||s.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Pr.requestsCount++,Pr.requests[this._index]=this)}_onError(s){this.emitReserved("error",s,this._xhr),this._cleanup(!0)}_cleanup(s){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=my,s)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Pr.requests[this._index],this._xhr=null}}_onLoad(){const s=this._xhr.responseText;s!==null&&(this.emitReserved("data",s),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Pr.requestsCount=0;Pr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",hh);else if(typeof addEventListener=="function"){const e="onpagehide"in nr?"pagehide":"unload";addEventListener(e,hh,!1)}}function hh(){for(let e in Pr.requests)Pr.requests.hasOwnProperty(e)&&Pr.requests[e].abort()}const xy=(function(){const e=Gm({xdomain:!1});return e&&e.responseType!==null})();class yy extends gy{constructor(s){super(s);const i=s&&s.forceBase64;this.supportsBinary=xy&&!i}request(s={}){return Object.assign(s,{xd:this.xd},this.opts),new Pr(Gm,this.uri(),s)}}function Gm(e){const s=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!s||hy))return new XMLHttpRequest}catch{}if(!s)try{return new nr[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const qm=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class by extends Ed{get name(){return"websocket"}doOpen(){const s=this.uri(),i=this.opts.protocols,l=qm?{}:Um(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(s,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=s=>this.onClose({description:"websocket connection closed",context:s}),this.ws.onmessage=s=>this.onData(s.data),this.ws.onerror=s=>this.onError("websocket error",s)}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;Nd(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}d&&Gl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const s=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=Wm()),this.supportsBinary||(i.b64=1),this.createUri(s,i)}}const $u=nr.WebSocket||nr.MozWebSocket;class vy extends by{createSocket(s,i,l){return qm?new $u(s,i,l):i?new $u(s,i):new $u(s)}doWrite(s,i){this.ws.send(i)}}class wy extends Ed{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(s){return this.emitReserved("error",s)}this._transport.closed.then(()=>{this.onClose()}).catch(s=>{this.onError("webtransport error",s)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(s=>{const i=ny(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=s.readable.pipeThrough(i).getReader(),d=ty();d.readable.pipeTo(s.writable),this._writer=d.writable.getWriter();const p=()=>{l.read().then(({done:x,value:y})=>{x||(this.onPacket(y),p())}).catch(x=>{})};p();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;this._writer.write(l).then(()=>{d&&Gl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var s;(s=this._transport)===null||s===void 0||s.close()}}const Sy={websocket:vy,webtransport:wy,polling:yy},jy=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,ky=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function od(e){if(e.length>8e3)throw"URI too long";const s=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=jy.exec(e||""),p={},h=14;for(;h--;)p[ky[h]]=d[h]||"";return i!=-1&&l!=-1&&(p.source=s,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Ny(p,p.path),p.queryKey=_y(p,p.query),p}function Ny(e,s){const i=/\/{2,9}/g,l=s.replace(i,"/").split("/");return(s.slice(0,1)=="/"||s.length===0)&&l.splice(0,1),s.slice(-1)=="/"&&l.splice(l.length-1,1),l}function _y(e,s){const i={};return s.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,p){d&&(i[d]=p)}),i}const id=typeof addEventListener=="function"&&typeof removeEventListener=="function",El=[];id&&addEventListener("offline",()=>{El.forEach(e=>e())},!1);let Km=class Xo extends Rt{constructor(s,i={}){var l,d;if(super(),this.binaryType=sy,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,s&&typeof s=="object"&&(i=s,s=null),s){const p=od(s);i.hostname=p.host,i.secure=p.protocol==="https"||p.protocol==="wss",i.port=p.port,p.query&&(i.query=p.query)}else i.host&&(i.hostname=od(i.host).host);if(ql(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(p=>{const h=p.prototype.name;this.transports.push(h),this._transportsByName[h]=p})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=Sy),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=dy(this.opts.query)),id&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},El.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(s){const i=Object.assign({},this.opts.query);i.EIO=Hm,i.transport=s,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[s]);return new this._transportsByName[s](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const s=this.opts.rememberUpgrade&&Xo.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(s);i.open(),this.setTransport(i)}setTransport(s){this.transport&&this.transport.removeAllListeners(),this.transport=s,s.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(s){let i=this.createTransport(s),l=!1;Xo.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",D=>{if(!l)if(D.type==="pong"&&D.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;Xo.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(C(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const M=new Error("probe error");M.transport=i.name,this.emitReserved("upgradeError",M)}}))};function p(){l||(l=!0,C(),i.close(),i=null)}const h=D=>{const M=new Error("probe error: "+D);M.transport=i.name,p(),this.emitReserved("upgradeError",M)};function x(){h("transport closed")}function y(){h("socket closed")}function F(D){i&&D.name!==i.name&&p()}const C=()=>{i.removeListener("open",d),i.removeListener("error",h),i.removeListener("close",x),this.off("close",y),this.off("upgrading",F)};i.once("open",d),i.once("error",h),i.once("close",x),this.once("close",y),this.once("upgrading",F),this._upgrades.indexOf("webtransport")!==-1&&s!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",Xo.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let s=0;s<this._upgrades.length;s++)this._probe(this._upgrades[s])}_onPacket(s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",s),this.emitReserved("heartbeat"),s.type){case"open":this.onHandshake(JSON.parse(s.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=s.data,this._onError(i);break;case"message":this.emitReserved("data",s.data),this.emitReserved("message",s.data);break}}onHandshake(s){this.emitReserved("handshake",s),this.id=s.sid,this.transport.query.sid=s.sid,this._upgrades=this._filterUpgrades(s.upgrades),this._pingInterval=s.pingInterval,this._pingTimeout=s.pingTimeout,this._maxPayload=s.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const s=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+s,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},s),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const s=this._getWritablePackets();this.transport.send(s),this._prevBufferLen=s.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=ly(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const s=Date.now()>this._pingTimeoutTime;return s&&(this._pingTimeoutTime=0,Gl(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),s}write(s,i,l){return this._sendPacket("message",s,i,l),this}send(s,i,l){return this._sendPacket("message",s,i,l),this}_sendPacket(s,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:s,data:i,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const s=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),s()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():s()}):this.upgrading?l():s()),this}_onError(s){if(Xo.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",s),this._onClose("transport error",s)}_onClose(s,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),id&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=El.indexOf(this._offlineEventListener);l!==-1&&El.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",s,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(s){const i=[];for(let l=0;l<s.length;l++)~this.transports.indexOf(s[l])&&i.push(s[l]);return i}};Km.protocol=Hm;function Ey(e,s="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=od(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+s,l.href=l.protocol+"://"+p+(i&&i.port===l.port?"":":"+l.port),l}const Cy=typeof ArrayBuffer=="function",$y=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Ym=Object.prototype.toString,Iy=typeof Blob=="function"||typeof Blob<"u"&&Ym.call(Blob)==="[object BlobConstructor]",Ry=typeof File=="function"||typeof File<"u"&&Ym.call(File)==="[object FileConstructor]";function Cd(e){return Cy&&(e instanceof ArrayBuffer||$y(e))||Iy&&e instanceof Blob||Ry&&e instanceof File}function Cl(e,s){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(Cl(e[i]))return!0;return!1}if(Cd(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return Cl(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&Cl(e[i]))return!0;return!1}function Ay(e){const s=[],i=e.data,l=e;return l.data=$l(i,s),l.attachments=s.length,{packet:l,buffers:s}}function $l(e,s,i){if(!e)return e;if(Cd(e)){const l={_placeholder:!0,num:s.length};return s.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=$l(e[d],s);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return $l(e.toJSON(),s,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=$l(e[d],s));return l}return e}function Ty(e,s){return e.data=ad(e.data,s),delete e.attachments,e}function ad(e,s){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<s.length)return s[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=ad(e[i],s);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=ad(e[i],s));return e}const Py=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Ke;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(Ke||(Ke={}));class My{constructor(s){this.replacer=s}encode(s){return(s.type===Ke.EVENT||s.type===Ke.ACK)&&Cl(s)?this.encodeAsBinary({type:s.type===Ke.EVENT?Ke.BINARY_EVENT:Ke.BINARY_ACK,nsp:s.nsp,data:s.data,id:s.id}):[this.encodeAsString(s)]}encodeAsString(s){let i=""+s.type;return(s.type===Ke.BINARY_EVENT||s.type===Ke.BINARY_ACK)&&(i+=s.attachments+"-"),s.nsp&&s.nsp!=="/"&&(i+=s.nsp+","),s.id!=null&&(i+=s.id),s.data!=null&&(i+=JSON.stringify(s.data,this.replacer)),i}encodeAsBinary(s){const i=Ay(s),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class $d extends Rt{constructor(s){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof s=="function"?{reviver:s}:s)}add(s){let i;if(typeof s=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(s);const l=i.type===Ke.BINARY_EVENT;l||i.type===Ke.BINARY_ACK?(i.type=l?Ke.EVENT:Ke.ACK,this.reconstructor=new zy(i)):super.emitReserved("decoded",i)}else if(Cd(s)||s.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(s),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+s)}decodeString(s){let i=0;const l={type:Number(s.charAt(0))};if(Ke[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Ke.BINARY_EVENT||l.type===Ke.BINARY_ACK){const p=i+1;for(;s.charAt(++i)!=="-"&&i!=s.length;);const h=s.substring(p,i);if(h!=Number(h)||s.charAt(i)!=="-")throw new Error("Illegal attachments");const x=Number(h);if(!Ly(x)||x<1)throw new Error("Illegal attachments");if(x>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=x}if(s.charAt(i+1)==="/"){const p=i+1;for(;++i&&!(s.charAt(i)===","||i===s.length););l.nsp=s.substring(p,i)}else l.nsp="/";const d=s.charAt(i+1);if(d!==""&&Number(d)==d){const p=i+1;for(;++i;){const h=s.charAt(i);if(h==null||Number(h)!=h){--i;break}if(i===s.length)break}l.id=Number(s.substring(p,i+1))}if(s.charAt(++i)){const p=this.tryParse(s.substr(i));if($d.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(s){try{return JSON.parse(s,this.opts.reviver)}catch{return!1}}static isPayloadValid(s,i){switch(s){case Ke.CONNECT:return mh(i);case Ke.DISCONNECT:return i===void 0;case Ke.CONNECT_ERROR:return typeof i=="string"||mh(i);case Ke.EVENT:case Ke.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Py.indexOf(i[0])===-1);case Ke.ACK:case Ke.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class zy{constructor(s){this.packet=s,this.buffers=[],this.reconPack=s}takeBinaryData(s){if(this.buffers.push(s),this.buffers.length===this.reconPack.attachments){const i=Ty(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Ly=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function mh(e){return Object.prototype.toString.call(e)==="[object Object]"}const Oy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:$d,Encoder:My,get PacketType(){return Ke}},Symbol.toStringTag,{value:"Module"}));function br(e,s,i){return e.on(s,i),function(){e.off(s,i)}}const Fy=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Qm extends Rt{constructor(s,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=s,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const s=this.io;this.subs=[br(s,"open",this.onopen.bind(this)),br(s,"packet",this.onpacket.bind(this)),br(s,"error",this.onerror.bind(this)),br(s,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...s){return s.unshift("message"),this.emit.apply(this,s),this}emit(s,...i){var l,d,p;if(Fy.hasOwnProperty(s))throw new Error('"'+s.toString()+'" is a reserved event name');if(i.unshift(s),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const h={type:Ke.EVENT,data:i};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const C=this.ids++,D=i.pop();this._registerAckCallback(C,D),h.id=C}const x=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,y=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!x||(y?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(s,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[s]=i;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[s];for(let x=0;x<this.sendBuffer.length;x++)this.sendBuffer[x].id===s&&this.sendBuffer.splice(x,1);i.call(this,new Error("operation has timed out"))},d),h=(...x)=>{this.io.clearTimeoutFn(p),i.apply(this,x)};h.withError=!0,this.acks[s]=h}emitWithAck(s,...i){return new Promise((l,d)=>{const p=(h,x)=>h?d(h):l(x);p.withError=!0,i.push(p),this.emit(s,...i)})}_addToQueue(s){let i;typeof s[s.length-1]=="function"&&(i=s.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:s,flags:Object.assign({fromQueue:!0},this.flags)};s.push((d,...p)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(s=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!s||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(s){s.nsp=this.nsp,this.io._packet(s)}onopen(){typeof this.auth=="function"?this.auth(s=>{this._sendConnectPacket(s)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(s){this.packet({type:Ke.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},s):s})}onerror(s){this.connected||this.emitReserved("connect_error",s)}onclose(s,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",s,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(s=>{if(!this.sendBuffer.some(l=>String(l.id)===s)){const l=this.acks[s];delete this.acks[s],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(s){if(s.nsp===this.nsp)switch(s.type){case Ke.CONNECT:s.data&&s.data.sid?this.onconnect(s.data.sid,s.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Ke.EVENT:case Ke.BINARY_EVENT:this.onevent(s);break;case Ke.ACK:case Ke.BINARY_ACK:this.onack(s);break;case Ke.DISCONNECT:this.ondisconnect();break;case Ke.CONNECT_ERROR:this.destroy();const l=new Error(s.data.message);l.data=s.data.data,this.emitReserved("connect_error",l);break}}onevent(s){const i=s.data||[];s.id!=null&&i.push(this.ack(s.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(s){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,s)}super.emit.apply(this,s),this._pid&&s.length&&typeof s[s.length-1]=="string"&&(this._lastOffset=s[s.length-1])}ack(s){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:Ke.ACK,id:s,data:d}))}}onack(s){const i=this.acks[s.id];typeof i=="function"&&(delete this.acks[s.id],i.withError&&s.data.unshift(null),i.apply(this,s.data))}onconnect(s,i){this.id=s,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(s=>this.emitEvent(s)),this.receiveBuffer=[],this.sendBuffer.forEach(s=>{this.notifyOutgoingListeners(s),this.packet(s)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(s=>s()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Ke.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(s){return this.flags.compress=s,this}get volatile(){return this.flags.volatile=!0,this}timeout(s){return this.flags.timeout=s,this}onAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(s),this}prependAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(s),this}offAny(s){if(!this._anyListeners)return this;if(s){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(s),this}prependAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(s),this}offAnyOutgoing(s){if(!this._anyOutgoingListeners)return this;if(s){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(s){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,s.data)}}}function li(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}li.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var s=Math.random(),i=Math.floor(s*this.jitter*e);e=(Math.floor(s*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};li.prototype.reset=function(){this.attempts=0};li.prototype.setMin=function(e){this.ms=e};li.prototype.setMax=function(e){this.max=e};li.prototype.setJitter=function(e){this.jitter=e};class ld extends Rt{constructor(s,i){var l;super(),this.nsps={},this.subs=[],s&&typeof s=="object"&&(i=s,s=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,ql(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new li({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=s;const d=i.parser||Oy;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(s){return arguments.length?(this._reconnection=!!s,s||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(s){return s===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=s,this)}reconnectionDelay(s){var i;return s===void 0?this._reconnectionDelay:(this._reconnectionDelay=s,(i=this.backoff)===null||i===void 0||i.setMin(s),this)}randomizationFactor(s){var i;return s===void 0?this._randomizationFactor:(this._randomizationFactor=s,(i=this.backoff)===null||i===void 0||i.setJitter(s),this)}reconnectionDelayMax(s){var i;return s===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=s,(i=this.backoff)===null||i===void 0||i.setMax(s),this)}timeout(s){return arguments.length?(this._timeout=s,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(s){if(~this._readyState.indexOf("open"))return this;this.engine=new Km(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=br(i,"open",function(){l.onopen(),s&&s()}),p=x=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",x),s?s(x):this.maybeReconnectOnOpen()},h=br(i,"error",p);if(this._timeout!==!1){const x=this._timeout,y=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),i.close()},x);this.opts.autoUnref&&y.unref(),this.subs.push(()=>{this.clearTimeoutFn(y)})}return this.subs.push(d),this.subs.push(h),this}connect(s){return this.open(s)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const s=this.engine;this.subs.push(br(s,"ping",this.onping.bind(this)),br(s,"data",this.ondata.bind(this)),br(s,"error",this.onerror.bind(this)),br(s,"close",this.onclose.bind(this)),br(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(s){try{this.decoder.add(s)}catch(i){this.onclose("parse error",i)}}ondecoded(s){Gl(()=>{this.emitReserved("packet",s)},this.setTimeoutFn)}onerror(s){this.emitReserved("error",s)}socket(s,i){let l=this.nsps[s];return l?this._autoConnect&&!l.active&&l.connect():(l=new Qm(this,s,i),this.nsps[s]=l),l}_destroy(s){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(s){const i=this.encoder.encode(s);for(let l=0;l<i.length;l++)this.engine.write(i[l],s.options)}cleanup(){this.subs.forEach(s=>s()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(s,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",s,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const s=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{s.skipReconnect||(this.emitReserved("reconnect_attempt",s.backoff.attempts),!s.skipReconnect&&s.open(d=>{d?(s._reconnecting=!1,s.reconnect(),this.emitReserved("reconnect_error",d)):s.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const s=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",s)}}const Di={};function Il(e,s){typeof e=="object"&&(s=e,e=void 0),s=s||{};const i=Ey(e,s.path||"/socket.io"),l=i.source,d=i.id,p=i.path,h=Di[d]&&p in Di[d].nsps,x=s.forceNew||s["force new connection"]||s.multiplex===!1||h;let y;return x?y=new ld(l,s):(Di[d]||(Di[d]=new ld(l,s)),y=Di[d]),i.query&&!s.query&&(s.query=i.queryKey),y.socket(i.path,s)}Object.assign(Il,{Manager:ld,Socket:Qm,io:Il,connect:Il});const io="";async function le(e,{method:s="GET",token:i,body:l,headers:d={}}={}){const p=await fetch(`${io}${e}`,{method:s,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await p.json().catch(()=>({}));if(!p.ok){const x=new Error(h.error||`Falha na requisição (${p.status})`);throw x.status=p.status,x}return h}const Me={login(e,s){return le("/api/auth/login",{method:"POST",body:{email:e,password:s}})},getMe(e){return le("/api/auth/me",{token:e})},logout(e){return e?le("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:s,newPassword:i}){return le("/api/auth/change-password",{method:"POST",token:e,body:{current_password:s,new_password:i}})},getUsers(e){return le("/api/users",{token:e})},createUser(e,{name:s,email:i,password:l,role:d}){return le("/api/users",{method:"POST",token:e,body:{name:s,email:i,password:l,role:d}})},updateUser(e,s,i){return le(`/api/users/${s}`,{method:"PUT",token:e,body:i})},deleteUser(e,s){return le(`/api/users/${s}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:s="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:h="",dateTo:x="",limit:y=100,offset:F=0}={}){const C=new URLSearchParams;s&&s!=="ALL"&&C.set("category",String(s)),i&&String(i).trim()&&C.set("q",String(i).trim()),l&&C.set("machine_id",String(l)),d&&C.set("user_id",String(d)),p&&String(p).trim()&&C.set("actor_email",String(p).trim()),h&&String(h).trim()&&C.set("date_from",String(h).trim()),x&&String(x).trim()&&C.set("date_to",String(x).trim()),y&&C.set("limit",String(y)),F>0&&C.set("offset",String(F));const D=C.toString();return le(`/api/audit-logs${D?`?${D}`:""}`,{token:e})},getAuditActors(e){return le("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return le("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:s="ALL",q:i="",machineId:l=null,userId:d=null,actorEmail:p="",dateFrom:h="",dateTo:x=""}={}){const y=new URLSearchParams;s&&s!=="ALL"&&y.set("category",String(s)),i&&String(i).trim()&&y.set("q",String(i).trim()),l&&y.set("machine_id",String(l)),d&&y.set("user_id",String(d)),p&&String(p).trim()&&y.set("actor_email",String(p).trim()),h&&String(h).trim()&&y.set("date_from",String(h).trim()),x&&String(x).trim()&&y.set("date_to",String(x).trim());const F=y.toString(),C=await fetch(`${io}/api/audit-logs/export${F?`?${F}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!C.ok){const H=await C.json().catch(()=>({})),U=new Error(H.error||`Falha ao exportar trilha (${C.status})`);throw U.status=C.status,U}const D=await C.blob(),M=C.headers.get("Content-Disposition")||"",Q=/filename="?([^"]+)"?/i.exec(M),ne=Q?Q[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,te=C.headers.get("X-Export-SHA256")||"";return{blob:D,filename:ne,sha256:te}},auditReportPrint(e,s){return le("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:s})},getInventoryChanges(e,{machineId:s,limit:i=120}={}){const l=new URLSearchParams;s&&l.set("machine_id",s),i&&l.set("limit",i);const d=l.toString();return le(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},async downloadAgentInstaller(e){const s=await fetch(`${io}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const p=await s.json().catch(()=>({})),h=new Error(p.error||`Falha ao baixar instalador (${s.status})`);throw h.status=s.status,h}const i=await s.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,s,i=!0,l=""){return le(`/api/machines/${s}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return le("/api/units",{token:e})},createUnit(e,s){return le("/api/units",{method:"POST",token:e,body:s})},updateUnit(e,s,i){return le(`/api/units/${s}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,s){return le(`/api/units/${s}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,s,{floorLevel:i=null}={}){return le(`/api/units/${s}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,s,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return le(`/api/units/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,s,i){return le(`/api/units/${s}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,s,i){return le(`/api/sectors/${s}`,{method:"PUT",token:e,body:i})},deleteSector(e,s,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return le(`/api/sectors/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:s,status:i}={}){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("status",i);const d=l.toString();return le(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,s){return le(`/api/machines/${s}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,s){return le(`/api/machines/${s}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,s){return le(`/api/machines/${s}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return le("/api/agent/version")},updateMachineAgent(e,s){return le(`/api/machines/${s}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return le("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:s,unitId:i,neighborhood:l,q:d,sort:p,limit:h}={}){const x=new URLSearchParams;s&&s!=="ALL"&&x.set("filter",s),i&&x.set("unit_id",String(i)),l&&x.set("neighborhood",l),d&&x.set("q",d),p&&x.set("sort",p),h&&x.set("limit",String(h));const y=x.toString();return le(`/api/messages/inbox${y?`?${y}`:""}`,{token:e})},getMachineMessages(e,s){return le(`/api/machines/${s}/messages`,{token:e})},sendMachineMessage(e,s,i){return le(`/api/machines/${s}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,s){return le(`/api/machines/${s}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,s,{unitId:i,sectorId:l}){return le(`/api/machines/${s}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return le("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,s,i){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return le(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:s,taskCode:i,parameters:l,reason:d}){return le("/api/command",{method:"POST",token:e,body:{machine_id:s,task_code:i,parameters:l,reason:d}})},getAlerts(e){return le("/api/alerts",{token:e})},getPolicyCatalog(e){return le("/api/policies/catalog",{token:e})},createPolicyCategory(e,s){return le("/api/policies/categories",{method:"POST",token:e,body:s})},updatePolicyCategory(e,s,i){return le(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,s){return le(`/api/policies/categories/${encodeURIComponent(s)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,s){return le(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"DELETE",token:e})},getPolicies(e){return le("/api/policies",{token:e})},createPolicy(e,s){return le("/api/policies",{method:"POST",token:e,body:s})},updatePolicy(e,s,i){return le(`/api/policies/${s}`,{method:"PUT",token:e,body:i})},deletePolicy(e,s){return le(`/api/policies/${s}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,s){return le(`/api/machines/${s}/effective-policy`,{token:e})},getRemoteConfig(e){return le("/api/remote/config",{token:e})},updateRemoteConfig(e,s){return le("/api/remote/config",{method:"PUT",token:e,body:s})},async downloadTechnicianSetupScript(e){const s=await fetch(`${io}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const h=await s.json().catch(()=>({})),x=new Error(h.error||`Falha ao baixar script (${s.status})`);throw x.status=s.status,x}const i=await s.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),p=document.createElement("a");return p.href=d,p.download="pulso-remote-setup.cmd",document.body.appendChild(p),p.click(),p.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:s,limit:i=40}={}){const l=new URLSearchParams;s&&l.set("machine_id",String(s)),i&&l.set("limit",String(i));const d=l.toString();return le(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,s){return le(`/api/machines/${s}/remote-status`,{token:e})},startRemoteSession(e,s,{reason:i=""}={}){return le(`/api/machines/${s}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,s){return le(`/api/remote/sessions/${encodeURIComponent(s)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return le("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:s=10}={}){return le("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:s}})},getRemoteSessionRecording(e,s){return le(`/api/remote/sessions/${encodeURIComponent(s)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,s,i){const l=await fetch(`${io}/api/remote/sessions/${encodeURIComponent(s)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const d=await l.json().catch(()=>({})),p=new Error(d.error||`Falha ao carregar quadro #${i} (${l.status})`);throw p.status=l.status,p}return l.blob()},async fetchRemoteRecordingVideoBlob(e,s){const i=await fetch(`${io}/api/remote/sessions/${encodeURIComponent(s)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),d=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw d.status=i.status,d}return i.blob()},verifyRemoteSessionRecording(e,s){return le(`/api/remote/sessions/${encodeURIComponent(s)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,s,i="webm"){return le(`/api/remote/sessions/${encodeURIComponent(s)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:s,type:i,status:l,search:d}={}){const p=new URLSearchParams;s&&p.set("unitId",String(s)),i&&i!=="ALL"&&p.set("type",i),l&&l!=="ALL"&&p.set("status",l),d&&p.set("search",d);const h=p.toString()?`?${p.toString()}`:"";return le(`/api/network/devices${h}`,{token:e})},getNetworkDeviceDetail(e,s,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return le(`/api/network/devices/${s}${l}`,{token:e})},getNetworkDevicePrintAudit(e,s,i=30){return le(`/api/network/devices/${s}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,s){return le("/api/network/devices",{method:"POST",token:e,body:s})},updateNetworkDevice(e,s,i){return le(`/api/network/devices/${s}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,s){return le(`/api/network/devices/${s}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,s){return le(`/api/network/devices/${s}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,s){return le(`/api/network/units/${s}/probe`,{token:e})},updateUnitProbeSettings(e,s,i){return le(`/api/network/units/${s}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,s){return le(`/api/network/units/${s}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,s,i={}){return le(`/api/network/units/${s}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:s,deviceId:i,status:l,limit:d}={}){const p=new URLSearchParams;s&&p.set("unitId",String(s)),i&&p.set("deviceId",String(i)),l&&p.set("status",l),d&&p.set("limit",String(d));const h=p.toString()?`?${p.toString()}`:"";return le(`/api/network/alerts${h}`,{token:e})},acknowledgeNetworkAlert(e,s){return le(`/api/network/alerts/${s}/ack`,{method:"POST",token:e})},getEnergyOverview(e,{days:s=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(s)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),le(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,s,i=30){return le(`/api/energy/machines/${s}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return le("/api/energy/settings",{token:e})},updateEnergySettings(e,s){return le("/api/energy/settings",{method:"PUT",token:e,body:s})},updateUnitEnergySettings(e,s,i){return le(`/api/energy/units/${s}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,s,i){return le(`/api/energy/machines/${s}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,s,i){return le(`/api/machines/${s}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,s,i){return le(`/api/energy/network-devices/${s}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null}={}){const h=new URLSearchParams;return s&&h.set("preset",s),i&&h.set("start_date",i),l&&h.set("end_date",l),d&&d!=="ALL"&&h.set("unit_id",String(d)),p&&p!=="ALL"&&h.set("neighborhood",String(p)),le(`/api/reports/executive?${h.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:p=null,sections:h=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const x=new URLSearchParams;s&&x.set("preset",s),i&&x.set("start_date",i),l&&x.set("end_date",l),d&&d!=="ALL"&&x.set("unit_id",String(d)),p&&p!=="ALL"&&x.set("neighborhood",String(p)),Array.isArray(h)&&h.length>0&&x.set("sections",h.join(","));const y=await fetch(`${io}/api/reports/executive/xlsx?${x.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!y.ok){let Q=`Falha ao gerar planilha Excel (${y.status})`;try{const ne=await y.json();ne!=null&&ne.error&&(Q=ne.error)}catch{}throw new Error(Q)}const F=await y.blob(),C=y.headers.get("Content-Disposition")||"",D=/filename="?([^"]+)"?/i.exec(C),M=D?D[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:F,filename:M}},auditExecutiveReportExport(e,s){return le("/api/reports/executive/audit-export",{method:"POST",token:e,body:s})},getPowerSchedules(e){return le("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,s){return le("/api/power/schedules",{method:"POST",token:e,body:s})},updatePowerShutdownSchedule(e,s,i){return le(`/api/power/schedules/${s}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,s){return le(`/api/power/schedules/${s}`,{method:"DELETE",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:s,inventory:i,metrics:l}){return le("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":s},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function Dy(e,s={}){const l=Il("/dashboard",{auth:{token:e},reconnection:!0});return s.onMachineUpdated&&l.on("machine:updated",s.onMachineUpdated),s.onMachineDeleted&&l.on("machine:deleted",s.onMachineDeleted),s.onAlertTriggered&&l.on("alert:triggered",s.onAlertTriggered),s.onTaskUpdated&&l.on("task:updated",s.onTaskUpdated),s.onAgentMessage&&l.on("agent:message",s.onAgentMessage),s.onAgentMessagesAck&&l.on("agent:messages_ack",s.onAgentMessagesAck),s.onAgentMessagesDelivered&&l.on("agent:messages_delivered",s.onAgentMessagesDelivered),s.onUnitsUpdated&&l.on("units:updated",s.onUnitsUpdated),s.onAuditCreated&&l.on("audit:created",s.onAuditCreated),s.onPoliciesUpdated&&l.on("policies:updated",s.onPoliciesUpdated),s.onPolicyMachineSynced&&l.on("policy:machine_synced",s.onPolicyMachineSynced),s.onRemoteConfigUpdated&&l.on("remote:config_updated",s.onRemoteConfigUpdated),s.onRemoteSessionUpdated&&l.on("remote:session_updated",s.onRemoteSessionUpdated),s.onRemoteMachineUpdated&&l.on("remote:machine_updated",s.onRemoteMachineUpdated),s.onNetworkDeviceUpdated&&l.on("network:device_updated",s.onNetworkDeviceUpdated),s.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",s.onNetworkDiscoveryCompleted),s.onNetworkAlert&&l.on("network:alert",s.onNetworkAlert),s.onNetworkProbeUpdated&&l.on("network:probe_updated",s.onNetworkProbeUpdated),s.onNetworkPrintUpdated&&l.on("network:print_updated",s.onNetworkPrintUpdated),s.onEnergyUpdated&&l.on("energy:updated",s.onEnergyUpdated),s.onPowerSchedulesUpdated&&l.on("power:schedules_updated",s.onPowerSchedulesUpdated),s.onConnect&&l.on("connect",s.onConnect),s.onDisconnect&&l.on("disconnect",s.onDisconnect),l}function $e({size:e=15,strokeWidth:s=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:s,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function zl({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Iu(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function Rl(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function Ll(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function os(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Al(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function Id(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function cd(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function gh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function xh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function ud(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function yh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function Xm(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function By(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function zs(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Ol(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function ti(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Hy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function Uy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function fo(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Wy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function Vy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function Gy(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function Jm(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Zm(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function Fl(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function ia(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function Jo(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function tr(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Dl(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function ao(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function Ts(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Rd(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function eg(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function qy(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function tg(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function Ls(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function Ru(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function Au(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function bh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function vh(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Jv(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Ky(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function Yy(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Zv(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function Qy(e){return r.jsxs($e,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function wh(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function Xy(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Bi(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function ew(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function tw(e){return r.jsx($e,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function nw(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function rw(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Sh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Jy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function sw(e){return r.jsxs($e,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function ow(e){return r.jsxs($e,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function iw(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function jh(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const Zy=da`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,e1=N.div`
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
`,t1=N.section`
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
`,n1=N.header`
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
`,r1=N.div`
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
`,s1=N.div`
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
`,o1=N.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,i1=N.div`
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
`,a1=N.svg`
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
    animation: ${Zy} 3.2s linear infinite;
  }
`,l1=N.div`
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
`,c1=N.div`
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
`,u1=N.main`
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
`,d1=N.header`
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
`,p1=N.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,f1=N.div`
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
`,h1=N.form`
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
`,m1=N.button`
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
`,g1=N.div`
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
`;const x1=N.footer`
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
`;function y1({onAuthenticated:e,sessionNotice:s=""}){const[i,l]=v.useState(""),[d,p]=v.useState(""),[h,x]=v.useState(!1),[y,F]=v.useState(!1),[C,D]=v.useState(""),[M,Q]=v.useState("checking"),ne=!1;v.useEffect(()=>{let U=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(I=>I.ok?I.json():Promise.reject(new Error("HTTP"))).then(I=>{U&&Q((I==null?void 0:I.status)==="ok"?"ok":"down")}).catch(()=>{U&&Q("down")}),()=>{U=!1,E.abort()}},[]);async function te(U){U.preventDefault(),D("");const E=i.trim();if(!E||!d){D("Informe seu e-mail e senha para continuar.");return}F(!0);try{await e(E,d)}catch(I){D((I==null?void 0:I.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{F(!1)}}const H=M==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:M==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(e1,{children:[r.jsxs(t1,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(n1,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(zl,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(r1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(s1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(o1,{children:[r.jsxs(i1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(Fl,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(a1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(l1,{children:[r.jsxs(Tu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ia,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(Tu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ia,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(Tu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ia,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(c1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(u1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(d1,{children:[r.jsx(zl,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(p1,{children:[r.jsxs(f1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(C||s)&&r.jsxs(g1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(fo,{size:16})}),r.jsx("span",{children:C||s})]}),r.jsxs(h1,{onSubmit:te,noValidate:!0,children:[r.jsxs(kh,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:U=>l(U.target.value),disabled:y,required:!0})})]}),r.jsxs(kh,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:U=>p(U.target.value),disabled:y,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>x(U=>!U),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:y,children:h?r.jsx(Zm,{size:17}):r.jsx(Jm,{size:17})})]})]}),r.jsx(m1,{type:"submit",disabled:y,children:y?"Validando credenciais...":"Entrar no painel"})]}),ne]}),r.jsxs(x1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:H.color}}),r.jsx("span",{children:H.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const Nh=86400,b1=180,v1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],St={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},aw="#2563EB",na="#0F766E",lw="#475569",ng={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},w1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function rg(e={}){const s=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(s&&s!=="UNKNOWN"&&ng[s])return s;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function _h(e){const s=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):rg(e);return ng[s]||"Desktop"}function Pu(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return"<1M";const i=Math.floor(s/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function cw(e,s=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=s)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],p=Math.max(5,s-d.length-1);return`${i.slice(0,p)}…${d}`}return`${i.slice(0,s-1)}…`}function sg(e,s=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,p=Number.isFinite(d),h=l&&p?Math.max(0,Math.floor((s-d)/1e3)):null,x=!!(l&&p&&h>=Nh),y=kd(e==null?void 0:e.agent_version,"2.3.0"),F=e==null?void 0:e.idle_seconds,C=!l&&!y&&F!==null&&F!==void 0&&Number.isFinite(Number(F)),D=C?Math.max(0,Math.floor(Number(F))):null,M=!!(C&&D>=b1),Q=!!(C&&D>=Nh),ne=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),te=x?"OFFLINE_24H":i,H=St[te]||St.NORMAL;let U="ONLINE",E="ONLINE";if(i==="CRITICAL")U="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")U="ATENÇÃO",E="ATENÇÃO";else if(l)if(p){const ce=Pu(h);U=`OFFLINE · ${ce}`,E=x?`OFF · ${ce}`:`OFFLINE · ${ce}`}else U="OFFLINE",E="OFFLINE";else M&&(U="ONLINE · OCIOSO",E="OCIOSO");let I=15;return i==="CRITICAL"?I=90:x?I=72:i==="WARNING"?I=58:l?I=34:M&&(I=24),ne>0&&(I+=50+Math.min(20,ne*4)),{rawHealth:i,visualKey:te,visual:H,isOnline:!l,isOffline:l,isOffline24h:x,hasValidLastSeen:p,offlineSeconds:h,offlineDurationShort:l&&p?Pu(h):null,hasReliableIdle:C,idleSeconds:D,idleDurationShort:C&&D>=60?Pu(D):null,isOnlineIdle:M,isIdle24h:Q,pendingMessages:ne,statusLabel:U,compactStatusLabel:E,priority:I}}function S1(e,s="ALL",i=Date.now()){if(!s||s==="ALL")return!0;const l=sg(e,i);switch(s){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function j1(e=[],s=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=sg(l,s);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const Eh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],k1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:ti},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:eg},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Rd},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:qy},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:zs},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:tg},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Ol},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:ud},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:zs},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:Ts}};function Hi(e){const s=k1[e==null?void 0:e.code];return s||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:ye((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:ye((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Hy}}const N1=da`
  from { opacity: 0; }
  to { opacity: 1; }
`,_1=da`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Ad=da`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,E1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Ch(e){const s=String(e||"2.3.0").trim(),i=s.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${s}`}function dl(e,s=80,i=92){return e>=i?ge.colors.status.CRITICAL:e>=s?ge.colors.status.WARNING:ge.colors.textPrimary}function pl(e,s=80,i=92,l=ge.colors.brandPrimary){return e>=i?ge.colors.status.CRITICAL:e>=s?ge.colors.status.WARNING:l}const $h=N.aside`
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
`,C1=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,$1=N.div`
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
`,I1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,es=N.button`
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
`,R1=N.select`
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
`,A1=N.div`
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
`,T1=N.div`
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
`,P1=N.div`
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
`,M1=N.div`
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
`,z1=N.div`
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
`,L1=N.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,ts=N.div`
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
`,O1=N.div`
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
`,F1=N.button`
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
`,D1=N.div`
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
`,B1=N.div`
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
`,H1=N.div`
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
`,U1=N.div`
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
`,W1=N.div`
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
`,V1=N.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,G1=N.div`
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
`,q1=N.div`
  display: flex;
  flex-direction: column;
`,K1=N.button`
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
`,Y1=N.div`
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
`,Q1=N.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,X1=N.div`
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
`,J1=N.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,Z1=N.div`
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
`,eb=N.form`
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
  animation: ${N1} 160ms ease-out;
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
  animation: ${_1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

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
`,tb=N.ol`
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
`,nb=N.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,rb=N.div`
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
`,sb=N.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,ob=N.label`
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
`,Wo=N.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="ok"||e==="brand"?s.colors.brandPrimary:s.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,Vo=N.div`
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
`,wn=N.button`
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
`;function qi(e,s=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return s&&d>0?`${l}m ${d}s`:`${l} min`;const p=Math.floor(l/60),h=l%60;if(p<24)return h>0?`${p}h ${h}m`:`${p}h`;const x=Math.floor(p/24),y=p%24;return y>0?`${x}d ${y}h`:`${x} dia(s)`}function ib(e){const s=ye(e||"").trim();if(!s)return{structured:!1,items:[],message:""};const i=s.split("|").map(p=>p.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const p of i){const h=p.indexOf(":");h>0&&h<36&&h<p.length-1?l.push({label:p.slice(0,h).trim(),value:p.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:s}:{structured:!1,items:[],message:s}}function Dh(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:ge.colors.status.CRITICAL,bg:ge.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:ge.colors.status.CRITICAL,bg:ge.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:ge.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:ge.colors.status.WARNING,bg:ge.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:ge.colors.status.NORMAL,bg:ge.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function ab({telemetryHistory:e=[]}){const s=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:p}=v.useMemo(()=>{if(!s)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=e.slice(0,14).reverse(),x=400,y=36,F=(x-6)/Math.max(1,h.length-1),C=H=>h.map((U,E)=>{const I=Math.min(100,Math.max(0,Number(U[H]||0)));return{x:Number((E*F+2).toFixed(1)),y:Number((y-I/100*(y-8)-4).toFixed(1))}}),D=C("cpu_usage_pct"),M=C("ram_usage_pct"),Q=H=>H.map((U,E)=>`${E===0?"M":"L"}${U.x},${U.y}`).join(" "),ne=Q(D),te=`${ne} L${D[D.length-1].x},${y} L${D[0].x},${y} Z`;return{cpuPath:ne,cpuAreaPath:te,ramPath:Q(M),lastCpuPt:D[D.length-1]}},[s,e]);return r.jsxs(z1,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:ge.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:ge.colors.status.OFFLINE}})," RAM"]})]})]}),s?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&r.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const lb=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function Bh(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const s=e.require_session_reason;if(typeof s=="boolean")return s;if(typeof s=="string"){const i=s.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(s)}function hl(e){const s=String(e||"").replace(/\s+/g,"");return s?/^\d{9}$/.test(s)?`${s.slice(0,3)} ${s.slice(3,6)} ${s.slice(6)}`:s:"—"}function cb({token:e=null,diagnostics:s,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:p,requestedTab:h=null,policySyncNonce:x=0,remoteSyncNonce:y=0,energySyncNonce:F=0,onManageMachinePolicies:C=null,onOpenRemoteSettings:D=null,onOpenMachineAudit:M=null,onDispatchTask:Q,onLoadPrinters:ne,onRefreshTelemetryNow:te,onUpdateMachineAgent:H,onSendMessage:U,onAckMessages:E=null,onUpdateLocation:I,onDeleteMachine:ce,onFocusCamera:G,onClose:he=null}){var qn,hs,Kn,zn,an,Nr,Hr,Os,_r,lr,Ur;const[ie,Se]=v.useState(null),[g,Fe]=v.useState(null),[de,be]=v.useState(null),[V,oe]=v.useState(""),[Ie,Re]=v.useState(null),[Ee,R]=v.useState(!1),[B,q]=v.useState({idle:"",active:""}),[w,L]=v.useState(!1),[Ne,fe]=v.useState(!1),[ee,re]=v.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[xe,ve]=v.useState(!1),[Ae,z]=v.useState(""),[et,Ye]=v.useState(!1),[jt,Ve]=v.useState(null),[Be,_t]=v.useState(null),[Sr,hn]=v.useState(null),[Vt,Gt]=v.useState("ALL"),[Xe,en]=v.useState(!1),[ot,qt]=v.useState("DIAG"),[mn,gn]=v.useState(!1),[Et,tn]=v.useState(null),[Kt,Lt]=v.useState(Date.now()),[Ue,nn]=v.useState(null),[Un,jn]=v.useState({open:!1,task:null}),[xn,yn]=v.useState(!1),Wn=v.useRef(null),Vn=v.useRef(null),rn=v.useRef(null),W=v.useRef(0),nt=v.useRef(0);function gt(){nt.current=W.current,_t(null)}v.useEffect(()=>{const _=setInterval(()=>Lt(Date.now()),1e3);return()=>clearInterval(_)},[]);const yt=((qn=s==null?void 0:s.machine)==null?void 0:qn.id)||null;v.useEffect(()=>{if(!e||!yt){Fe(null);return}let _=!1;return Me.getMachineEffectivePolicy(e,yt).then(K=>{_||Fe(K||null)}).catch(()=>{_||Fe(null)}),()=>{_=!0}},[e,yt,x]),v.useEffect(()=>{if(!e||!yt){Re(null),R(!1);return}let _=!1;return Me.getMachineEnergyDetail(e,yt,30).then(K=>{var ue,me;_||(Re(K||null),q({idle:((ue=K==null?void 0:K.calibration)==null?void 0:ue.custom_idle_watts)!=null?String(K.calibration.custom_idle_watts):"",active:((me=K==null?void 0:K.calibration)==null?void 0:me.custom_active_watts)!=null?String(K.calibration.custom_active_watts):""}))}).catch(()=>{_||Re(null)}),()=>{_=!0}},[e,yt,F]),v.useEffect(()=>{if(!e||!yt){be(null),oe("");return}let _=!1;return oe(""),Me.getMachineRemoteStatus(e,yt).then(K=>{_||(be(K||null),oe(""),K&&!K.active_session&&re(ue=>ue.open&&ue.step==="ACTIVE"&&!ue.busy?(Ve({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):ue))}).catch(K=>{_||(be(null),oe((K==null?void 0:K.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{_=!0}},[e,yt,y]),v.useEffect(()=>{re({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[yt]),v.useEffect(()=>{if(ee.open&&ee.step==="CONFIRM"){const _=setTimeout(()=>{var K;try{(K=Vn.current)==null||K.focus()}catch{}},40);return()=>clearTimeout(_)}},[ee.open,ee.step]);async function zr(){if(!(!e||!yt))try{const _=await Me.getMachineRemoteStatus(e,yt);be(_||null),oe("")}catch(_){oe((_==null?void 0:_.message)||"Não foi possível consultar o status do acesso remoto.")}}async function mo(_){var me,Te,Je;if(_&&_.preventDefault&&_.preventDefault(),!e||!yt)return;const K=Bh(de),ue=ee.reason.trim();if(K&&ue.length<5){re(qe=>({...qe,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{(me=Vn.current)==null||me.focus()}catch{}return}re(qe=>({...qe,busy:!0,error:""}));try{const qe=await Me.startRemoteSession(e,yt,{reason:ue});if(re(at=>({...at,open:!0,step:"ACTIVE",busy:!1,error:"",session:qe.session||null,connection:qe.connection||null,showPassword:!1,copiedPass:!1})),zr(),(Te=qe==null?void 0:qe.connection)!=null&&Te.launch_uri&&typeof window<"u"&&!((Je=window.navigator)!=null&&Je.webdriver))try{const at=document.createElement("iframe");at.style.display="none",at.src=qe.connection.launch_uri,document.body.appendChild(at),setTimeout(()=>{try{at.remove()}catch{}},2500)}catch{}}catch(qe){re(at=>({...at,busy:!1,error:qe.message}))}}async function as(_){if(!(!e||!_)){re(K=>({...K,ending:!0,error:""}));try{await Me.endRemoteSession(e,_),be(K=>K&&{...K,active_session:null}),re({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),Ve({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),zr()}catch(K){re(ue=>({...ue,ending:!1,error:K.message}))}}}v.useEffect(()=>()=>{rn.current&&clearTimeout(rn.current)},[]);const sr=!!(Be||Ue!=null&&Ue.open||Un.open||xn||ee.open);v.useEffect(()=>{if(!sr)return;function _(K){K.key==="Escape"&&(Be?gt():ee.open?re(ue=>({...ue,open:!1})):Ue!=null&&Ue.open?nn(null):Un.open?jn({open:!1,task:null}):xn&&yn(!1))}return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)},[sr,Be,Ue==null?void 0:Ue.open,Un.open,xn]),v.useEffect(()=>{ot==="CHAT"&&Wn.current&&(Wn.current.scrollTop=Wn.current.scrollHeight)},[l.length,ot]);const st=((hs=s==null?void 0:s.machine)==null?void 0:hs.id)||null,An=Math.max(0,Number(((Kn=s==null?void 0:s.machine)==null?void 0:Kn.pending_messages_count)||0)),Tn=v.useRef("");v.useEffect(()=>{gn(!1),hn(null),Tn.current=""},[st]),v.useEffect(()=>{if(ot!=="CHAT"||Xe||!st||An<=0||!E||(p==null?void 0:p.role)==="VIEWER")return;const _=`${st}:${An}:${l.length}`;Tn.current!==_&&(Tn.current=_,E(st))},[ot,Xe,st,An,l.length,E,p==null?void 0:p.role]),v.useEffect(()=>{h!=null&&h.tab&&["DIAG","ACTIONS","CHAT"].includes(h.tab)&&(qt(h.tab),en(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const it=((zn=s==null?void 0:s.tasks)==null?void 0:zn[0])||null;v.useEffect(()=>{if(!(!it||!Be)&&(Be.taskId===it.task_id||Be.taskCode===it.task_code&&Be.status==="RUNNING")&&it.output_summary){const _={...Be,taskId:it.task_id,status:it.status||"COMPLETED",summary:ye(it.output_summary),timestamp:new Date(it.completed_at||it.issued_at||Date.now()).toLocaleTimeString("pt-BR")};_t(_),hn(_),Ve({type:"ok",text:`${Be.title}: ${ye(it.output_summary)}`})}},[it==null?void 0:it.task_id,it==null?void 0:it.status,it==null?void 0:it.output_summary]);function Pn(_,K){var me;const ue=String(K||"").trim();ue&&((me=navigator==null?void 0:navigator.clipboard)!=null&&me.writeText&&navigator.clipboard.writeText(ue).catch(()=>{}),tn(_),rn.current&&clearTimeout(rn.current),rn.current=setTimeout(()=>tn(null),1800))}const se=(s==null?void 0:s.machine)||null;if(!se)return r.jsx($h,{$collapsed:Xe,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(Ih,{style:{borderBottom:"none"},children:[r.jsx(Rh,{children:"Aguardando agentes"}),r.jsx(Th,{children:"Nenhuma estação selecionada"}),r.jsx(Ph,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:Lr=[],telemetry:sn=[],telemetryHistory:ls=[]}=s,or=sn.length>0?sn:ls,At=or[0]||null,jr=Number(se.cpu_usage_pct)>0?Number(se.cpu_usage_pct):Number((At==null?void 0:At.cpu_usage_pct)||0),Mn=Number(se.ram_usage_pct)>0?Number(se.ram_usage_pct):Number((At==null?void 0:At.ram_usage_pct)||0),on=Number(se.disk_usage_pct)>0?Number(se.disk_usage_pct):Number((At==null?void 0:At.disk_usage_pct)||0),Ot=Number(se.temperature_c)>0?Number(se.temperature_c):Number((At==null?void 0:At.temperature_c)||0),Or=ge.colors.status[se.health_status]||ge.colors.status.NORMAL,ir=ge.colors.statusBg[se.health_status]||"rgba(30, 36, 32, 0.06)",cs=Math.max(0,Number(se.idle_seconds||0)),us=se.health_status==="OFFLINE",ds=se.last_seen_at?Math.max(0,Math.floor((Kt-new Date(se.last_seen_at).getTime())/1e3)):0,ps=se.last_seen_at?Math.max(0,Math.floor((Kt-new Date(se.last_seen_at).getTime())/1e3)):0,fs=!us&&cs>0?cs+Math.min(ps,3):cs,Fr=kd(se.agent_version,"2.3.0"),lt=qi(se.uptime_seconds||0,!1),kn=us?ds>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ge.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${qi(ds)}`}:{badge:"Offline",alertIcon:!1,color:ge.colors.status.OFFLINE,bg:ge.colors.bgSurfaceSubtle,headline:`Desligado há ${qi(ds)}`}:fs>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ge.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${qi(fs)}`}:Fr?{badge:Ch(se.agent_version||"2.2.0"),alertIcon:!1,color:ge.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:fs<180?{badge:`Ligado ${lt}`,alertIcon:!1,color:ge.colors.status.NORMAL,bg:ge.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${lt}`,alertIcon:!1,color:ge.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${qi(fs)}`};async function kr(){ve(!0),Ve(null);try{const _=await te(se.id);Ve({type:"ok",text:_.message||"Telemetria atualizada em tempo real."})}catch(_){Ve({type:"err",text:`Falha na coleta: ${_.message}`})}finally{ve(!1)}}async function go(_){if(_.preventDefault(),!(!Ae.trim()||!U)){Ye(!0);try{await U(se.id,Ae.trim()),Ve({type:"ok",text:`Mensagem enviada para ${se.hostname}.`}),z("")}catch(K){Ve({type:"err",text:`Falha ao enviar mensagem: ${K.message}`})}finally{Ye(!1)}}}async function Gn(_){const K=_.target.value;if(!K||!I)return;const[ue,me]=K.split(":").map(Number);if(!(!ue||!me))try{await I(se.id,{unitId:ue,sectorId:me}),gn(!1),Ve({type:"ok",text:"Localização da estação atualizada."})}catch(Te){Ve({type:"err",text:`Erro ao mover estação: ${Te.message}`})}}async function ar(_){if(_.code==="INSTALL_APPROVED_PRINTER"){Br(_);return}if(_.code==="REBOOT_WORKSTATION"){jn({open:!0,task:_});return}await Dr(_)}async function Dr(_,K={}){var at,pt;const me=Hi(_).label||ye(_.title),Te=++W.current,Je=Qe=>{hn(Qe),nt.current!==Te&&_t(Qe)};Se(_.code),Ve({type:"busy",text:`Executando "${me}" em ${se.hostname}...`});const qe={taskId:null,taskCode:_.code,title:me,status:"RUNNING",summary:`Enviando "${me}" para o Agente Windows (${se.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:K};_t(qe),hn(qe);try{if(_.code==="SYNC_TELEMETRY_NOW"&&te){const ct=await te(se.id),Tt=`Estação: ${se.hostname} | IPv4: ${se.ip_address} | CPU: ${jr.toFixed(1)}% | RAM: ${Mn.toFixed(1)}% | Disco: ${on.toFixed(1)}% | Temperatura: ${Ot>0?`${Ot.toFixed(1)}°C`:"N/D"}`;Ve({type:"ok",text:ct.message||Tt}),Je({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:_.code,title:me,status:"COMPLETED",summary:Tt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:K});return}if(_.code==="UPDATE_AGENT"&&H){const Tt=(await H(se.id)).message||"Atualização OTA silenciosa despachada para o computador.";Ve({type:"ok",text:`${me}: ${Tt}`}),Je({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:_.code,title:me,status:"COMPLETED",summary:Tt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:K});return}const Qe=await Q({machineId:se.id,taskCode:_.code,parameters:K}),Ft=((at=Qe==null?void 0:Qe.task)==null?void 0:at.status)||"DISPATCHED",Ct=Ft==="DISPATCHED"||Ft==="PENDING";Ve({type:Ct?"busy":Ft==="FAILED"?"err":"ok",text:Ct?`Ordem enfileirada para ${se.hostname} (aguardando execução real do agente).`:`Retorno de ${se.hostname}: ${ye(((pt=Qe==null?void 0:Qe.task)==null?void 0:pt.output_summary)||Ft)}`}),Qe!=null&&Qe.task&&Je({taskId:Qe.task.task_id,taskCode:Qe.task.task_code,title:me,status:Ft,summary:ye(Qe.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Qe.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:K})}catch(Qe){Ve({type:"err",text:`Falha: ${Qe.message}`}),Je({taskId:null,taskCode:_.code,title:me,status:"FAILED",summary:`Erro ao despachar comando: ${Qe.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:K})}finally{Se(null)}}async function Br(_){nn({open:!0,task:_,loading:!0,printers:[],selectedId:null,error:null});try{const K=ne?await ne(se.unit_id,se.id):[];nn(ue=>{var me;return ue&&{...ue,loading:!1,printers:K,selectedId:((me=K[0])==null?void 0:me.id)??null,error:K.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(K){const ue=String((K==null?void 0:K.message)||""),me=/Rota n[ãa]o encontrada|404/i.test(ue);nn(Te=>Te&&{...Te,loading:!1,error:me?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ue}`})}}async function Ge(){if(!Ue)return;const _=Ue.printers.find(ue=>ue.id===Ue.selectedId);if(!_)return;const K=Ue.task;nn(null),await Dr(K,{printer_ip:_.ip_address,printer_name:_.name})}async function Yt(){const _=Un.task;jn({open:!1,task:null}),_&&await Dr(_)}const Qt=i.length>0&&!!I&&(p==null?void 0:p.role)!=="VIEWER",Pe=!!M&&(p==null?void 0:p.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs($h,{$collapsed:Xe,"aria-label":"Painel inspetor do computador",children:[r.jsxs(Ih,{children:[r.jsxs(C1,{children:[r.jsxs($1,{children:[r.jsxs(Rh,{children:["#",se.id," · ",Ch(se.agent_version)]}),r.jsxs(Ah,{$color:Or,$bgColor:ir,children:[r.jsx("span",{className:"dot"}),E1[se.health_status]||se.health_status]})]}),r.jsxs(I1,{children:[r.jsx(es,{type:"button",onClick:G,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(By,{size:15})}),r.jsx(es,{type:"button","data-desktop-only-tool":"true",onClick:()=>en(_=>!_),title:Xe?"Expandir painel":"Recolher painel","aria-label":Xe?"Expandir painel":"Recolher painel",children:Xe?r.jsx(Id,{size:15}):r.jsx(cd,{size:15})}),ce&&(p==null?void 0:p.role)!=="VIEWER"&&r.jsx(es,{type:"button",$danger:!0,onClick:()=>yn(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(Ll,{size:15})}),he&&r.jsx(es,{type:"button","data-drawer-close":"true",onClick:he,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(os,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(Th,{children:ye(se.hostname)}),r.jsxs(Ph,{children:[r.jsxs("span",{className:"loc-text",title:`${ye(se.unit_name)} · ${ye(se.sector_name)}`,children:[ye(se.unit_name)," · ",ye(se.sector_name)]}),!Xe&&(Qt||Pe)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[Qt&&r.jsxs(Mh,{type:"button",$open:mn,onClick:()=>gn(_=>!_),"aria-expanded":mn,title:"Mover estação para outra unidade ou setor",children:[r.jsx(Dl,{size:11}),r.jsx("span",{children:mn?"Fechar":"Mover"})]}),Pe&&r.jsxs(Mh,{type:"button","data-drawer-open-audit":"true",onClick:()=>M(se),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(Fl,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),mn&&Qt&&!Xe&&r.jsx(R1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${se.unit_id}:${se.sector_id}`,onChange:Gn,children:i.map(_=>(_.sectors||[]).map(K=>r.jsxs("option",{value:`${_.id}:${K.id}`,children:[ye(_.name)," — ",ye(K.name)]},`${_.id}:${K.id}`)))}),r.jsxs(A1,{$bg:kn.bg,$color:kn.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:kn.headline})]}),r.jsxs("span",{className:"act-right",children:[kn.alertIcon&&r.jsx(fo,{size:12}),r.jsx("span",{children:kn.badge})]})]})]}),!Xe&&r.jsxs(T1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(Mu,{type:"button",role:"tab","aria-selected":ot==="DIAG",$active:ot==="DIAG",onClick:()=>qt("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(Mu,{type:"button",role:"tab","aria-selected":ot==="ACTIONS",$active:ot==="ACTIONS",onClick:()=>qt("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:d.length})]}),U&&r.jsxs(Mu,{type:"button",role:"tab","aria-selected":ot==="CHAT",$active:ot==="CHAT",$highlight:An>0,"data-drawer-chat-tab":"true",onClick:()=>qt("CHAT"),children:[r.jsx("span",{children:"Chat"}),An>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:An})]})]}),r.jsxs(P1,{ref:ot==="CHAT"?Wn:null,children:[(Xe||ot==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsxs(M1,{children:[r.jsxs(fl,{$tone:dl(jr,80,92),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[jr.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,jr)}%`,background:pl(jr,80,92)}})})]}),r.jsxs(fl,{$tone:dl(Mn,80,92),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[Mn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Mn)}%`,background:pl(Mn,80,92,ge.colors.brandPrimaryLight)}})})]}),r.jsxs(fl,{$tone:dl(on,82,92),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[on.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,on)}%`,background:pl(on,82,92,ge.colors.status.OFFLINE)}})})]}),r.jsxs(fl,{$tone:Ot>0?dl(Ot,75,85):ge.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:Ot>0?`${Ot.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Ot>0?Math.min(100,Ot/95*100):0}%`,background:pl(Ot,75,85,ge.colors.brandPrimaryLight)}})})]})]}),us&&r.jsxs(O1,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",se.last_seen_at?new Date(se.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!Xe&&r.jsxs(r.Fragment,{children:[r.jsx(ab,{telemetryHistory:or}),r.jsxs(L1,{children:[r.jsxs(ts,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(Lu,{type:"button",$copied:Et==="ip",onClick:()=>Pn("ip",se.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:se.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:Et==="ip"?r.jsx(tr,{size:13}):r.jsx(Jo,{size:12})})]})})]}),r.jsxs(ts,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:se.mac_address?r.jsxs(Lu,{type:"button",$copied:Et==="mac",onClick:()=>Pn("mac",se.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:se.mac_address}),r.jsx("span",{className:"copy-ico",children:Et==="mac"?r.jsx(tr,{size:13}):r.jsx(Jo,{size:12})})]}):r.jsx("span",{style:{color:ge.colors.textMuted},children:"Não informado"})})]}),r.jsxs(ts,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:se.spooler_running?ge.colors.status.NORMAL:ge.colors.status.CRITICAL},children:[r.jsx(zs,{size:13}),r.jsx("span",{children:se.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(ts,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[ye(se.manufacturer||"N/D")," ",ye(se.model||"")]})]}),r.jsxs(ts,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:se.serial_number?r.jsxs(Lu,{type:"button",$copied:Et==="serial",onClick:()=>Pn("serial",se.serial_number),title:`Copiar serial (confiança ${se.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:se.serial_number}),r.jsx("span",{style:{color:ge.colors.textMuted,fontSize:"0.68rem"},children:se.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:Et==="serial"?r.jsx(tr,{size:13}):r.jsx(Jo,{size:12})})]}):r.jsx("span",{style:{color:ge.colors.textMuted},children:"Não informado"})})]}),r.jsxs(ts,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(p==null?void 0:p.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:Ne,value:rg(se),onChange:async _=>{const K=_.target.value;if(!(!e||!yt)){fe(!0);try{await Me.updateMachineChassisType(e,yt,K),Ve({type:"ok",text:`Tipo atualizado para ${_h(K)} (mapa 3D e energia sincronizados).`})}catch(ue){Ve({type:"err",text:ue.message})}finally{fe(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${ge.colors.borderStrong}`,background:ge.colors.bgSurface,color:ge.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:w1.map(_=>r.jsx("option",{value:_.value,children:_.label},_.value))}):r.jsx("span",{children:_h(se)})})]}),r.jsxs(ts,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:ye(se.cpu_model||se.processor||"Não informado")})]}),r.jsxs(ts,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[(Number(se.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",se.disk_total_gb||0," GB ",se.disk_type||"N/D"]})]}),r.jsxs(ts,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:ye(se.os_version||"Windows")})]})]}),Ie&&(()=>{var at,pt,Qe,Ft;const _=Ie.live_estimate||{},K=Ie.installed_projection||{},ue=Ie.period_summary||{},me=Ie.hardware_profile||{},Te=(p==null?void 0:p.role)==="ADMIN_N2",Je=me.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":me.power_plan==="POWER_SAVER"?"Economia":me.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function qe(Ct=!1){if(!(!e||!yt)){L(!0);try{const ct=await Me.updateMachineEnergyCalibration(e,yt,Ct?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:B.idle!==""?Number(B.idle):null,custom_active_watts:B.active!==""?Number(B.active):null});ct!=null&&ct.detail&&Re(ct.detail),R(!1),Ve({type:"ok",text:Ct?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(ct){Ve({type:"err",text:ct.message})}finally{L(!1)}}}return r.jsxs(zh,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(Ts,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:_.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:_.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:_.total_watts>0?`${Math.round(_.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(ue.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ue.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(K.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(K.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:ue.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(ue.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ue.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((at=_.breakdown)==null?void 0:at.cpu_watts)||0),"W · Plataforma"," ",Math.round((((pt=_.breakdown)==null?void 0:pt.platform_watts)||0)+(((Qe=_.breakdown)==null?void 0:Qe.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((Ft=_.breakdown)==null?void 0:Ft.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Je})]}),Array.isArray(_.warnings)&&_.warnings.length>0&&r.jsx("div",{className:"ps-event",children:_.warnings[0]}),Ee&&Te?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:B.idle,onChange:Ct=>q(ct=>({...ct,idle:Ct.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:B.active,onChange:Ct=>q(ct=>({...ct,active:Ct.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:w,onClick:()=>qe(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:w,onClick:()=>R(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:w,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>qe(!1),children:w?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[Ie.city_name||"Ipojuca - PE"," · R$ ",Number(Ie.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),Te&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>R(!0),children:"Calibrar (W)"})]})]})})()]})]}),!Xe&&ot==="ACTIONS"&&(()=>{var ct,Tt,Nn,cr,Xt,ln;const _=Eh.map(bt=>({...bt,items:d.filter(Dt=>Hi(Dt).group===bt.id)})).filter(bt=>bt.items.length>0&&(Vt==="ALL"||Vt===bt.id)),K=((ct=g==null?void 0:g.sync)==null?void 0:ct.status)||"NONE",ue=K==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:K==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:K==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},me=((Tt=g==null?void 0:g.blocked_domains)==null?void 0:Tt.length)||0,Te=((Nn=g==null?void 0:g.blocked_apps)==null?void 0:Nn.length)||0,Je=((cr=g==null?void 0:g.allowed_domains)==null?void 0:cr.length)||0,qe=(p==null?void 0:p.role)==="ADMIN_N2"&&!!C,at=(p==null?void 0:p.role)==="ADMIN_N2"||(p==null?void 0:p.role)==="TECH_N1",pt=(de==null?void 0:de.active_session)||null,Qe=!!(de!=null&&de.can_connect),Ft=!!(de!=null&&de.config_enabled),Ct=pt?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:Ft?de!=null&&de.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Qe?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!de&&V&&r.jsxs(Lh,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Bi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:V}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>zr(),children:"Tentar novamente"})})]}),de&&r.jsxs(Lh,{$active:!!pt,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Bi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":pt?"ACTIVE":Ft?Qe?"READY":de.last_error?"ERROR":"PENDING":"DISABLED",style:{background:Ct.bg,color:Ct.color},children:Ct.label})]}),r.jsx("div",{className:"ra-meta",children:Qe?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:hl(de.rustdesk_id)}),de.rustdesk_version?` · v${de.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):Ft?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),de.last_error&&r.jsx("div",{className:"ra-error",children:ye(de.last_error)}),pt&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:ye(pt.user_name||"TI")}),pt.reason?` · ${ye(pt.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:at?r.jsxs(r.Fragment,{children:[Qe?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>re({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(Bi,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):D&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:ge.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>D(),children:"Configurar Acesso Remoto"}),pt&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:ee.ending,onClick:()=>as(pt.session_uuid),children:[r.jsx(Ts,{size:12}),r.jsx("span",{children:ee.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:ge.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),g&&r.jsxs(zh,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[me+Te>0?r.jsx(Yy,{size:13}):r.jsx(Fl,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":K,style:{background:ue.bg,color:ue.color},children:ue.label})]}),r.jsx("div",{className:"ps-counts",children:me+Te>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:me})," ",me===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:Te})," ",Te===1?"programa bloqueado":"programas bloqueados",Je>0?` · ${Je} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),K==="ERROR"&&((Xt=g.sync)==null?void 0:Xt.last_error)&&r.jsx("div",{className:"ps-error",children:ye(g.sync.last_error)}),((ln=g.sync)==null?void 0:ln.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",ye(g.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(g.matched_policies||[]).length>0?`Regras: ${g.matched_policies.map(bt=>ye(bt.name)).slice(0,2).join(", ")}${g.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),qe&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>C(se),children:"Gerenciar bloqueios"})]})]}),r.jsxs(U1,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(W1,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(Oh,{type:"button",$active:Vt==="ALL",onClick:()=>Gt("ALL"),children:["Todas (",d.length,")"]}),Eh.map(bt=>r.jsx(Oh,{type:"button",$active:Vt===bt.id,onClick:()=>Gt(bt.id),children:bt.id==="SYSTEM"?"Sistema":bt.label},bt.id))]}),_.map(bt=>r.jsxs(V1,{children:[r.jsxs(G1,{children:[r.jsx("span",{children:bt.label}),r.jsx("span",{className:"grp-count",children:bt.items.length})]}),r.jsx(q1,{children:bt.items.map(Dt=>{const Er=Dt.permittedForCurrentUser,xo=ie===Dt.code,ms=Hi(Dt),Cr=ms.Icon,Wr=Dt.riskLevel==="MEDIUM"||Dt.riskLevel==="HIGH";return r.jsxs(K1,{type:"button",$risk:Dt.riskLevel,disabled:!Er||xo,onClick:()=>ar(Dt),title:ye(Dt.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(Cr,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:ms.label}),r.jsx("span",{className:"act-sub",children:ms.subtitle})]}),r.jsx("span",{className:"act-trail",children:Er?xo?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[Wr&&r.jsx("span",{className:"act-risk-pill",children:q0[Dt.riskLevel]||Dt.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(cd,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},Dt.code)})})]},bt.id))]})})(),!Xe&&ot==="CHAT"&&U&&r.jsx(Q1,{children:l.length===0?r.jsxs(X1,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(_=>{const K=_.direction==="SERVER_TO_CLIENT",ue=_.created_at?new Date(_.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(J1,{$fromTi:K,children:r.jsxs(Z1,{$fromTi:K,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:ye(_.sender)}),ue&&r.jsx("span",{className:"cb-time",children:ue})]}),r.jsx("div",{children:ye(_.message)}),K&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(_.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(Jy,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(Ls,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},_.id)})})]}),!Xe&&ot==="DIAG"&&r.jsx(zu,{children:r.jsxs(F1,{type:"button",onClick:kr,disabled:xe,children:[r.jsx(Ol,{size:14}),r.jsx("span",{children:xe?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!Xe&&ot==="ACTIONS"&&(()=>{const _=Lr[0]||null,K=Sr||(_?{taskId:_.task_id,taskCode:_.task_code,title:Hi({code:_.task_code,title:_.task_code}).label,status:_.status||"COMPLETED",summary:ye(_.output_summary||"Execução registrada no histórico."),timestamp:new Date(_.completed_at||_.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(Te=>Te.code===_.task_code)||null}:null),ue=K?Dh(K.status):null,me=K&&(K.status==="RUNNING"||K.status==="DISPATCHED"||K.status==="PENDING");return r.jsx(zu,{children:r.jsxs(Y1,{$tone:ue?ue.color:ge.colors.textMuted,$pulsing:!!me,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:K?`Última ação: ${K.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:K?`${ue.label} · ${K.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),K&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>_t(K),children:"Ver retorno"})]})})})(),!Xe&&ot==="CHAT"&&U&&r.jsx(zu,{children:(p==null?void 0:p.role)!=="VIEWER"?r.jsxs(eb,{onSubmit:go,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:Ae,onChange:_=>z(_.target.value)}),r.jsxs("button",{type:"submit",disabled:et||!Ae.trim(),children:[r.jsx(Uy,{size:13}),r.jsx("span",{children:"Enviar"})]})]}):r.jsx("div",{style:{fontSize:"0.74rem",color:ge.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(Ue==null?void 0:Ue.open)&&r.jsx(Ui,{onClick:()=>nn(null),children:r.jsxs(Wi,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(Vi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Gi,{$tone:"brand",children:r.jsx(zs,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ye(se.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:se.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(es,{type:"button",onClick:()=>nn(null),"aria-label":"Fechar",children:r.jsx(os,{size:15})})})]}),Ue.loading&&r.jsxs(Fh,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(Ls,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),Ue.error&&r.jsx(Wo,{$tone:"danger",children:Ue.error}),!Ue.loading&&Ue.printers.length>0&&r.jsx(sb,{children:Ue.printers.map(_=>{const K=_.id===Ue.selectedId;return r.jsxs(ob,{$selected:K,$source:_.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:K,onChange:()=>nn(ue=>ue&&{...ue,selectedId:_.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(zs,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:_.name}),r.jsx("span",{className:"pr-tag",children:_.source==="NETWORK"?"Rede":_.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[_.ip_address,_.model?` · ${_.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:K&&r.jsx(tr,{size:11,strokeWidth:2.4})})]},_.id)})}),r.jsxs(Vo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ge.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(wn,{type:"button",onClick:()=>nn(null),children:"Cancelar"}),r.jsx(wn,{type:"button",$variant:"primary",disabled:!Ue.selectedId,onClick:Ge,children:"Instalar impressora"})]})]})]})}),Un.open&&r.jsx(Ui,{onClick:()=>jn({open:!1,task:null}),children:r.jsxs(Wi,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[r.jsxs(Vi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Gi,{$tone:"danger",children:r.jsx(Ts,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Requer confirmação"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(es,{type:"button",onClick:()=>jn({open:!1,task:null}),"aria-label":"Fechar",children:r.jsx(os,{size:15})})})]}),r.jsxs(Fu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ye(se.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:se.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),r.jsx(Wo,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(Vo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ge.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(wn,{type:"button",onClick:()=>jn({open:!1,task:null}),children:"Cancelar"}),r.jsxs(wn,{type:"button",$variant:"danger",onClick:Yt,children:[r.jsx(Ts,{size:13}),r.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),Be&&(()=>{const K=Hi({code:Be.taskCode,title:Be.title}).Icon,ue=Dh(Be.status),me=ib(Be.summary),Te=Be.status==="RUNNING"||Be.status==="DISPATCHED"||Be.status==="PENDING",Je=Be.status==="FAILED"||Be.status==="EXPIRED",qe=Je?"error":Te?"active":"done",at=Je?"error":Te?"pending":"done";return r.jsx(Ui,{onClick:gt,children:r.jsxs(Wi,{onClick:pt=>pt.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Be.title}`,children:[r.jsxs(Vi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Gi,{$tone:ue.tone==="danger"?"danger":ue.tone==="warning"?"warning":"brand",children:r.jsx(K,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Be.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ye(se.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:se.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Be.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(Ah,{$color:ue.color,$bgColor:ue.bg,children:[r.jsx("span",{className:"dot"}),ue.label]}),r.jsx(es,{type:"button",onClick:gt,"aria-label":"Fechar",children:r.jsx(os,{size:15})})]})]}),r.jsxs(tb,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Ou,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(tr,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Ou,{$state:qe,children:[r.jsx("span",{className:"st-mark",children:qe==="done"?r.jsx(tr,{size:10,strokeWidth:2.5}):qe==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:qe==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Ou,{$state:at,children:[r.jsx("span",{className:"st-mark",children:at==="done"?r.jsx(tr,{size:10,strokeWidth:2.5}):at==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:at==="error"?"Falha / TTL":"Retorno recebido"})]})]}),me.structured?r.jsx(nb,{children:me.items.map((pt,Qe)=>r.jsxs(rb,{children:[r.jsx("dt",{children:pt.label}),r.jsx("dd",{children:pt.value})]},Qe))}):r.jsxs(Fh,{$tone:ue.tone==="danger"?"danger":ue.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Je?r.jsx(fo,{size:16}):Te?r.jsx(Ls,{size:16}):r.jsx(tr,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:ue.lead}),r.jsx("span",{className:"on-msg",children:me.message})]})]}),r.jsxs(Vo,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(wn,{type:"button",$variant:"ghost",$copied:Et==="report",onClick:()=>Pn("report",me.message),title:"Copiar saída completa da tarefa",children:[Et==="report"?r.jsx(tr,{size:13}):r.jsx(Jo,{size:13}),r.jsx("span",{children:Et==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Be.taskRef&&!Te&&r.jsxs(wn,{type:"button",onClick:()=>Dr(Be.taskRef,Be.paramsRef||{}),children:[r.jsx(Ol,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(wn,{type:"button",$variant:"primary",onClick:gt,children:"Fechar"})]})]})]})})})(),xn&&r.jsx(Ui,{onClick:()=>yn(!1),children:r.jsxs(Wi,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(Vi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Gi,{$tone:"danger",children:r.jsx(Ll,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover equipamento do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação permanente"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Registrada na auditoria"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(es,{type:"button",onClick:()=>yn(!1),"aria-label":"Fechar",children:r.jsx(os,{size:15})})})]}),r.jsxs(Fu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ye(se.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:se.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:ye(se.sector_name||"N/D")})]})]}),r.jsx(Wo,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),r.jsxs(Vo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ge.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(wn,{type:"button",onClick:()=>yn(!1),children:"Cancelar"}),r.jsx(wn,{type:"button",$variant:"danger",onClick:async()=>{yn(!1),ce&&await ce(se.id)},children:"Confirmar remoção"})]})]})]})}),ee.open&&r.jsx(Ui,{onClick:()=>!ee.busy&&!ee.ending&&re(_=>({..._,open:!1})),children:r.jsxs(Wi,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(Vi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Gi,{$tone:"brand",children:r.jsx(Bi,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:ee.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ye(se.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",hl(((an=ee.connection)==null?void 0:an.rustdesk_id)||(de==null?void 0:de.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(es,{type:"button",onClick:()=>re(_=>({..._,open:!1})),"aria-label":"Fechar",children:r.jsx(os,{size:15})})})]}),ee.error&&r.jsx(Wo,{$tone:"danger",children:ee.error}),ee.step==="CONFIRM"?(()=>{const _=Bh(de),K=ee.reason.trim().length,ue=Math.max(0,5-K),me=!_||K>=5,Te=!!(ee.error&&_&&K<5);return r.jsxs("form",{noValidate:!0,onSubmit:mo,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(Fu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ye(se.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:hl(de==null?void 0:de.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(de==null?void 0:de.server_host)||"Self-Hosted"})]})]}),r.jsxs(D1,{$ok:me,$invalid:Te,children:[r.jsxs("div",{className:"rf-head",children:[r.jsx("label",{htmlFor:"remote-session-reason",children:_?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),_&&r.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:me?"✓ Pronto para conectar":`Faltam ${ue} caractere${ue===1?"":"s"}`})]}),r.jsx("input",{ref:Vn,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":_,"aria-invalid":Te,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:ee.reason,onChange:Je=>re(qe=>({...qe,reason:Je.target.value,error:""}))}),r.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[r.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),lb.map(Je=>r.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":Je,"data-active":ee.reason.trim()===Je?"true":"false",onClick:()=>{var qe;re(at=>({...at,reason:Je,error:""}));try{(qe=Vn.current)==null||qe.focus()}catch{}},children:Je},Je))]})]}),r.jsx(Wo,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(Vo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ge.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(wn,{type:"button",disabled:ee.busy,onClick:()=>re(Je=>({...Je,open:!1})),children:"Cancelar"}),r.jsx(wn,{type:"submit",$variant:"primary",disabled:ee.busy,"data-remote-confirm-connect":"true",children:ee.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Wo,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(H1,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((Nr=ee.connection)==null?void 0:Nr.launch_uri)||"#","data-remote-launch-uri":((Hr=ee.connection)==null?void 0:Hr.launch_uri)||"",children:[r.jsx(Bi,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((Os=ee.connection)==null?void 0:Os.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(B1,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:hl((_r=ee.connection)==null?void 0:_r.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((lr=ee.connection)==null?void 0:lr.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(Ky,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:ee.showPassword?((Ur=ee.connection)==null?void 0:Ur.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(wn,{type:"button",onClick:()=>re(_=>({..._,showPassword:!_.showPassword})),children:[ee.showPassword?r.jsx(Zm,{size:13}):r.jsx(Jm,{size:13}),r.jsx("span",{children:ee.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(wn,{type:"button",$copied:ee.copiedPass,onClick:()=>{var _,K;(_=ee.connection)!=null&&_.session_password&&((K=navigator.clipboard)==null||K.writeText(ee.connection.session_password).catch(()=>{}),re(ue=>({...ue,copiedPass:!0})),setTimeout(()=>re(ue=>({...ue,copiedPass:!1})),1800))},children:[ee.copiedPass?r.jsx(tr,{size:13}):r.jsx(Jo,{size:13}),r.jsx("span",{children:ee.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(Vo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ge.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(wn,{type:"button",disabled:ee.ending,onClick:()=>re(_=>({..._,open:!1})),children:"Manter aberta"}),r.jsxs(wn,{type:"button",$variant:"danger",disabled:ee.ending,"data-remote-end-session":"true",onClick:()=>{var _;return as((_=ee.session)==null?void 0:_.session_uuid)},children:[r.jsx(Ts,{size:13}),r.jsx("span",{children:ee.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const Hh={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},Uh={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},Wh={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function ub(e,s=15){switch(e){case"PRINTER":return r.jsx(zs,{size:s});case"SWITCH":return r.jsx(Rd,{size:s});case"ROUTER":case"ACCESS_POINT":return r.jsx(eg,{size:s});case"UPS":return r.jsx(Ts,{size:s});default:return r.jsx(ti,{size:s})}}function db(e){if(e==null||Number.isNaN(Number(e)))return"—";const s=Math.max(0,Math.floor(Number(e))),i=Math.floor(s/86400),l=Math.floor(s%86400/3600),d=Math.floor(s%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const pb=N.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,fb=N.aside`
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
`,hb=N.div`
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
`,mb=N.button`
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
`,gb=N.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Vh=N.span`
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
`,xb=N.button`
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
`,yb=N.div`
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
`,ns=N.section`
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
`,Gh=N.div`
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
`,bb=N.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,vb=N.div`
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
`,wb=N.div`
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
`,Sb=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,rs=N.button`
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
`,jb=N.div`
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
`,qh=N.div`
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
`,kb=N.div`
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
`,Nb=N.div`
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
`,_b=N.table`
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
`,Eb=N.div`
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
`;function Cb({token:e,deviceId:s,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:p,onDeletedDevice:h,onUpdatedDevice:x,onOpenUnitInMap:y,onOpenProbeMachine:F}){var fe,ee,re,xe,ve,Ae;const[C,D]=v.useState(null),[M,Q]=v.useState(30),[ne,te]=v.useState(!0),[H,U]=v.useState(!1),[E,I]=v.useState(!1),[ce,G]=v.useState(null),he=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ie=(i==null?void 0:i.role)==="ADMIN_N2",Se=v.useCallback(async()=>{if(!(!e||!s))try{const z=await Me.getNetworkDeviceDetail(e,s,M);D(z)}catch(z){G({tone:"danger",text:z.message||"Falha ao carregar ativo de rede."})}finally{te(!1)}},[e,s,M]);if(v.useEffect(()=>{te(!0),G(null),Se()},[Se,l]),!s)return null;const g=(C==null?void 0:C.device)||null,Fe=(C==null?void 0:C.snapshots)||[],de=(C==null?void 0:C.alerts)||[],be=(C==null?void 0:C.unit_probe)||null,V=(C==null?void 0:C.print_audit)||null,oe=(g==null?void 0:g.metrics)||{},Ie=Hh[g==null?void 0:g.device_type]||Hh.OTHER,Re=g!=null&&g.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:Uh[g==null?void 0:g.health_status]||Uh.UNKNOWN,Ee=()=>{var et;const z=(g==null?void 0:g.ip_address)||(g==null?void 0:g.hostname);z&&((et=navigator.clipboard)==null||et.writeText(z).catch(()=>{}),I(!0),setTimeout(()=>I(!1),1800))},R=async()=>{var z;if(!(!g||H)){U(!0),G(null);try{const et=await Me.probeNetworkDeviceNow(e,g.id);G({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((z=et.probe_machine)==null?void 0:z.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(et){G({tone:"danger",text:et.message})}finally{U(!1)}}},B=async()=>{if(!(!g||H)){U(!0),G(null);try{const z=!g.maintenance_mode,et=await Me.updateNetworkDevice(e,g.id,{maintenance_mode:z});G({tone:"ok",text:z?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),x==null||x(et.device),await Se()}catch(z){G({tone:"danger",text:z.message})}finally{U(!1)}}},q=async z=>{try{await Me.acknowledgeNetworkAlert(e,z),await Se()}catch(et){G({tone:"danger",text:et.message})}},w=async(z,et)=>{if(!(!he||H||!z)){U(!0),G(null);try{await Me.dispatchAuthorizedTask(e,{machineId:z,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(g==null?void 0:g.name)||(g==null?void 0:g.ip_address)})`}),G({tone:"ok",text:`Reinício do Spooler enviado para ${et||"a estação"}. A fila deve normalizar em instantes.`})}catch(Ye){G({tone:"danger",text:Ye.message||"Falha ao reiniciar spooler."})}finally{U(!1)}}},L=async()=>{if(!(!g||!ie||H)&&window.confirm(`Remover "${g.name}" (${g.ip_address||g.hostname||"sem IP"}) do monitoramento?`)){U(!0);try{await Me.deleteNetworkDevice(e,g.id),h==null||h(g.id),d==null||d()}catch(z){G({tone:"danger",text:z.message}),U(!1)}}},Ne=Math.max(20,...Fe.map(z=>z.latency_ms!==null&&z.latency_ms!==void 0?Number(z.latency_ms):0));return r.jsx(pb,{onClick:d,"data-network-drawer":"true",children:r.jsxs(fb,{onClick:z=>z.stopPropagation(),children:[r.jsxs(hb,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[ub(g==null?void 0:g.device_type,13),Ie.label,g!=null&&g.unit_name?` · ${g.unit_name}`:""]}),r.jsx("h2",{children:(g==null?void 0:g.name)||(ne?"Carregando ativo...":"Ativo de Rede")}),g&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Vh,{$bg:Re.bg,$fg:Re.fg,$dot:Re.dot,children:[r.jsx("span",{className:"dot"}),Re.label]}),r.jsxs(xb,{type:"button",onClick:Ee,title:g.ip_address?"Copiar endereço IP":"Copiar hostname",children:[g.ip_address||g.hostname||"Aguardando DHCP",E?r.jsx(tr,{size:12}):r.jsx(Jo,{size:12})]}),g.hostname&&g.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:g.hostname}),g.sector_name&&r.jsx("span",{children:g.sector_name})]})]}),r.jsx(mb,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:r.jsx(os,{size:16})})]}),r.jsxs(gb,{children:[ne&&!g&&r.jsx(ml,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ce&&r.jsx(ml,{$tone:ce.tone,children:ce.text}),g&&r.jsxs(r.Fragment,{children:[g.status_reason&&g.health_status!=="ONLINE"&&r.jsxs(ml,{$tone:g.health_status==="OFFLINE"||g.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",g.status_reason]}),r.jsxs(yb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:g.latency_ms!==null&&g.latency_ms!==void 0?`${g.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:g.packet_loss_pct!==null&&g.packet_loss_pct!==void 0?`${g.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:db(g.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:oe.snmp_ok?"Ativo":oe.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(ns,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Fl,{size:14})," Ações operacionais"]}),(be==null?void 0:be.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:be.elected_machine.hostname}),be.failover_active?" (failover)":""]})]}),r.jsxs(Sb,{children:[he&&r.jsxs(rs,{type:"button",$variant:"primary",onClick:R,disabled:H,children:[r.jsx(Ol,{size:14})," Testar agora"]}),(be==null?void 0:be.elected_machine)&&F&&r.jsxs(rs,{type:"button",onClick:()=>F(be.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(ia,{size:14}),be.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),g.management_url&&r.jsx(rs,{type:"button",onClick:()=>window.open(g.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),g.sector_id&&y&&r.jsxs(rs,{type:"button",onClick:()=>{y(g.unit_id,g.id),d==null||d()},children:[r.jsx(Dl,{size:14})," Ver no Mapa 3D"]}),he&&r.jsx(rs,{type:"button",onClick:B,disabled:H,children:g.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),he&&p&&r.jsxs(rs,{type:"button",onClick:()=>p(g),children:[r.jsx(Rl,{size:14})," Editar"]}),ie&&r.jsxs(rs,{type:"button",$variant:"danger",onClick:L,disabled:H,children:[r.jsx(Ll,{size:14})," Excluir"]})]})]}),g.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(ns,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(zs,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[oe.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:oe.printer_status}),oe.page_count!==null&&oe.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(oe.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(oe.printer_errors)&&oe.printer_errors.length>0&&r.jsxs(ml,{$tone:"danger",children:[r.jsx(fo,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",oe.printer_errors.join(" · ")]}),Array.isArray(oe.toners)&&oe.toners.length>0?oe.toners.map((z,et)=>{const Ye=z.level_pct,jt=Ye!==null&&Ye<=Number(g.toner_crit_pct??5),Ve=Ye!==null&&!jt&&Ye<=Number(g.toner_warn_pct??15),Be=z.color&&z.color.startsWith("#")?z.color:Wh[z.color]||Wh.black;return r.jsxs(Gh,{$color:Be,$warn:Ve,$crit:jt,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:z.name}),r.jsx("span",{className:"t-pct",children:Ye!==null?`${Ye}%`:z.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Ye!==null?Ye:100}%`}})})]},`${z.name}-${et}`)}):r.jsx("span",{className:"sec-sub",children:oe.snmp_ok||oe.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(ns,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Ls,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((fe=V==null?void 0:V.live_queue)==null?void 0:fe.length)||0," na fila das estações",(V==null?void 0:V.ipp_queued_count)!==null&&(V==null?void 0:V.ipp_queued_count)!==void 0?` · ${V.ipp_queued_count} na impressora (IPP)`:""]})]}),V!=null&&V.live_queue&&V.live_queue.length>0?V.live_queue.map(z=>r.jsxs(Eb,{$err:!!z.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[z.user_name," · ",z.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[z.job_status,z.pages_total>0?` · ${z.pages_printed}/${z.pages_total} pág(s)`:""]})]}),he&&z.machine_id&&r.jsx(rs,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:H,onClick:()=>w(z.machine_id,z.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${z.machine_id}-${z.spooler_job_id}-${z.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(ns,{"data-printer-audit":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ti,{size:14})," Impressões auditadas (por quem)"]}),r.jsx(kb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(z=>r.jsx("button",{type:"button",className:M===z.d?"active":"",onClick:()=>Q(z.d),children:z.label},z.d))})]}),r.jsxs(Nb,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((ee=V==null?void 0:V.totals)==null?void 0:ee.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs (",M,"d)"]}),r.jsx("span",{className:"mk-val",children:((re=V==null?void 0:V.totals)==null?void 0:re.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((xe=V==null?void 0:V.totals)==null?void 0:xe.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((ve=V==null?void 0:V.totals)==null?void 0:ve.errors_period)||0)>0?"#C81E1E":void 0},children:((Ae=V==null?void 0:V.totals)==null?void 0:Ae.errors_period)??0})]})]}),V!=null&&V.by_user&&V.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(_b,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:V.by_user.slice(0,8).map(z=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:z.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(z.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:z.jobs_count}),r.jsx("td",{className:"num",children:z.pages_total})]},z.user_name))})]}),V.recent_jobs&&V.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),V.recent_jobs.slice(0,6).map(z=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:z.user_name})," · ",z.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:z.status==="ERROR"?"#C81E1E":"#334155"},children:[z.status==="ERROR"?"Erro":`${z.pages} pág`," ·"," ",new Date(z.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},z.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(g.device_type==="SWITCH"||g.device_type==="ROUTER"||g.device_type==="ACCESS_POINT")&&r.jsxs(ns,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Rd,{size:14})," Interfaces & Portas"]}),oe.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:oe.ports_up??0})," / ",oe.ports_total," UP"]}):null]}),Array.isArray(oe.ports)&&oe.ports.length>0?r.jsx(bb,{children:oe.ports.map(z=>r.jsxs(vb,{$up:z.status==="UP",title:`${z.name} — ${z.status}${z.speed_mbps?` (${z.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",z.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:z.name}),r.jsx("span",{className:"p-spd",children:z.status==="UP"?z.speed_mbps>=1e3?`${(z.speed_mbps/1e3).toFixed(0)} Gbps`:z.speed_mbps?`${z.speed_mbps} Mbps`:"UP":"DOWN"})]},`${z.index}-${z.name}`))}):r.jsx("span",{className:"sec-sub",children:oe.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),g.device_type==="UPS"&&r.jsxs(ns,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Ts,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Vh,{$bg:oe.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:oe.on_battery?"#991B1B":"#166534",$dot:oe.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),oe.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(Gh,{$color:oe.battery_pct!==null&&oe.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:oe.battery_pct!==null&&oe.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:oe.battery_pct!==null&&oe.battery_pct!==void 0?`${oe.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${oe.battery_pct??0}%`}})})]}),r.jsxs(qh,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:oe.input_voltage!==null&&oe.input_voltage!==void 0?`${oe.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:oe.output_load_pct!==null&&oe.output_load_pct!==void 0?`${oe.output_load_pct}%`:"—"})]})]}),Fe.length>0&&r.jsxs(ns,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Ls,{size:14})," Últimas ",Fe.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(wb,{children:Fe.map((z,et)=>{const Ye=z.health_status==="OFFLINE"||z.health_status==="CRITICAL",jt=z.health_status==="WARNING",Ve=Ye?100:Math.max(18,Math.min(100,Math.round((z.latency_ms||3)/Ne*100))),Be=Ye?"#C81E1E":jt?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${Ve}%`,background:Be},title:`${z.health_status} · ${z.latency_ms!==null?`${z.latency_ms}ms`:"sem resposta"}`},z.id||et)})})]}),de.length>0&&r.jsxs(ns,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(fo,{size:14})," Histórico de alertas (",de.length,")"]})}),de.slice(0,6).map(z=>r.jsxs(jb,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:z.message}),r.jsxs("div",{className:"a-meta",children:[z.status," · ",z.alert_type,z.acknowledged_by?` · Reconhecido por ${z.acknowledged_by}`:""]})]}),z.status==="OPEN"&&he&&r.jsxs(rs,{type:"button",onClick:()=>q(z.id),children:[r.jsx(Xy,{size:13})," Reconhecer"]})]},z.id))]}),r.jsxs(ns,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(qh,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:g.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:g.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:g.hostname||g.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:g.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:g.hostname&&g.mac_address?"Automático (Hostname/DNS + MAC)":g.hostname?"Automático (Hostname/DNS)":g.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(oe.open_ports)&&oe.open_ports.length>0?oe.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:g.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[g.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:g.last_checked_at?`${new Date(g.last_checked_at).toLocaleString("pt-BR")} (${g.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const Zo="__NO_NEIGHBORHOOD__",$b=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Kh={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function uo(e){return ye(String((e==null?void 0:e.neighborhood)||"").trim())}function ni(e){return uo(e)||Zo}function gl(e){return e===Zo?"Sem bairro":e}function Yh(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const Ib=da`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Rb=N.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,Ab=N.button`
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
    background: ${({$dotColor:e})=>e||St.CRITICAL.accent};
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
`,Tb=N.div`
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
`,Qh=N.button`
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
`,Pb=N.div`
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
  animation: ${Ib} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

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
`,Mb=N.div`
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
`,zb=N.button`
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
`,Lb=N.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,Xh=N.button`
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
    background: ${St.CRITICAL.accent};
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
`,Ob=N.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,Fb=N.div`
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
`,Db=N.button`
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
    color: ${St.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${St.OFFLINE_24H.text};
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
`,Bb=N.div`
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
`,Hb=N.div`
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
`;function Ub({units:e=[],selectedUnitId:s=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Ie,Re,Ee;const[p,h]=v.useState(!1),[x,y]=v.useState(""),[F,C]=v.useState(0),D=v.useRef(null),M=v.useRef(null),Q=v.useMemo(()=>e.find(R=>Number(R.id)===Number(s))||e[0]||null,[e,s]),ne=v.useMemo(()=>{var B,q;const R=new Map;for(const w of e){const L=ni(w),Ne=R.get(L)||{key:L,label:gl(L),count:0,criticalCount:0,totalMachines:0};Ne.count+=1,Ne.criticalCount+=Number(((B=w.summary)==null?void 0:B.CRITICAL)||0),Ne.totalMachines+=Number(((q=w.summary)==null?void 0:q.total)||0),R.set(L,Ne)}return[...R.values()].sort((w,L)=>w.key===Zo?1:L.key===Zo?-1:w.label.localeCompare(L.label,"pt-BR"))},[e]),te=v.useMemo(()=>i==="ALL"?"ALL":ne.some(R=>R.key===i)?i:"ALL",[i,ne]),H=v.useMemo(()=>te==="ALL"?e:e.filter(R=>ni(R)===te),[e,te]),U=v.useMemo(()=>{const R=Yh(x.trim());return R?H.filter(B=>Yh(`${ye(B.name)} ${B.code||""} ${uo(B)} ${Kh[B.unit_type]||B.unit_type||""}`).includes(R)):H},[H,x]),E=v.useMemo(()=>{if(!(te==="ALL"&&!x.trim()&&ne.length>1))return[{key:"FLAT",label:null,items:U}];const B=new Map;for(const q of U){const w=ni(q);B.has(w)||B.set(w,{key:w,label:gl(w),items:[]}),B.get(w).items.push(q)}return[...B.values()].sort((q,w)=>q.key===Zo?1:w.key===Zo?-1:q.label.localeCompare(w.label,"pt-BR"))},[U,te,x,ne.length]),I=v.useMemo(()=>E.flatMap(R=>R.items),[E]);v.useEffect(()=>{if(!p)return;const R=B=>{D.current&&!D.current.contains(B.target)&&h(!1)};return document.addEventListener("mousedown",R),()=>document.removeEventListener("mousedown",R)},[p]),v.useEffect(()=>{const R=B=>{var q,w;if((B.ctrlKey||B.metaKey)&&B.key.toLowerCase()==="k"){const L=String(((q=document.activeElement)==null?void 0:q.tagName)||"").toLowerCase();if(!!((w=document.activeElement)!=null&&w.closest('[role="dialog"]'))&&(L==="input"||L==="textarea"||L==="select"))return;B.preventDefault(),h(fe=>!fe)}else B.key==="Escape"&&p&&h(!1)};return window.addEventListener("keydown",R),()=>window.removeEventListener("keydown",R)},[p]),v.useEffect(()=>{if(p){const R=I.findIndex(B=>Number(B.id)===Number(s));C(R>=0?R:0),setTimeout(()=>{var B;return(B=M.current)==null?void 0:B.focus()},20)}else y("")},[p]),v.useEffect(()=>{C(0)},[te,x]);const ce=R=>{R&&(d&&d(R.id),h(!1))},G=R=>{if(H.length<=1)return;const B=H.findIndex(w=>Number(w.id)===Number(s)),q=B<0?0:(B+R+H.length)%H.length;d&&d(H[q].id)},he=R=>{if(R.key==="ArrowDown")R.preventDefault(),I.length>0&&C(B=>(B+1)%I.length);else if(R.key==="ArrowUp")R.preventDefault(),I.length>0&&C(B=>(B-1+I.length)%I.length);else if(R.key==="Enter"){R.preventDefault();const B=I[F];B&&ce(B)}else R.key==="Escape"&&(R.preventDefault(),h(!1))},ie=te!=="ALL"?gl(te):uo(Q)||"Todas",Se=ye((Q==null?void 0:Q.name)||"Selecionar unidade"),g=Number(((Ie=Q==null?void 0:Q.summary)==null?void 0:Ie.total)||0),Fe=Number(((Re=Q==null?void 0:Q.summary)==null?void 0:Re.CRITICAL)||0)>0,de=Number(((Ee=Q==null?void 0:Q.summary)==null?void 0:Ee.OFFLINE_24H)||0)>0,be=Fe?St.CRITICAL.accent:de?St.OFFLINE_24H.accent:null,V=H.findIndex(R=>Number(R.id)===Number(s)),oe=te==="ALL"?"todas as unidades":`bairro ${gl(te)}`;return r.jsxs(Rb,{ref:D,"data-unit-picker":"root",children:[r.jsxs(Ab,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:te!=="ALL",$dotColor:be,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${Se} · ${ie} (${g} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h(R=>!R),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(Dl,{size:12}),r.jsx("span",{children:ie})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:Se}),r.jsx("span",{className:"p-cnt",children:g}),be&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(Al,{size:13})})]}),H.length>1&&r.jsxs(Tb,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(Qh,{type:"button","data-unit-picker":"prev",onClick:()=>G(-1),title:`Unidade anterior em ${oe} (${V>=0?`${V+1}/${H.length}`:H.length})`,"aria-label":`Unidade anterior em ${oe}`,children:r.jsx(Id,{size:13})}),r.jsx(Qh,{type:"button","data-unit-picker":"next",onClick:()=>G(1),title:`Próxima unidade em ${oe} (${V>=0?`${V+1}/${H.length}`:H.length})`,"aria-label":`Próxima unidade em ${oe}`,children:r.jsx(cd,{size:13})})]}),p&&r.jsxs(Pb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(Mb,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(Xm,{size:14})}),r.jsx("input",{ref:M,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:x,onChange:R=>y(R.target.value),onKeyDown:he}),x&&r.jsx(zb,{type:"button",onClick:()=>y(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(os,{size:13})})]}),r.jsxs(Lb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(Xh,{type:"button",role:"tab","aria-selected":te==="ALL","data-neighborhood-chip":"ALL",$active:te==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),ne.map(R=>{const B=te===R.key;return r.jsxs(Xh,{type:"button",role:"tab","aria-selected":B,"data-neighborhood-chip":R.key,$active:B,onClick:()=>l&&l(B?"ALL":R.key),title:`${R.label}: ${R.count} ${R.count===1?"unidade":"unidades"} (${R.totalMachines} PCs)`,children:[R.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:R.label}),r.jsx("span",{className:"n-cnt",children:R.count})]},R.key)})]}),r.jsx(Ob,{role:"listbox","aria-label":"Lista de unidades de saúde",children:I.length===0?r.jsxs(Bb,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{y(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(R=>r.jsxs(Wt.Fragment,{children:[R.label&&r.jsxs(Fb,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(Dl,{size:11}),r.jsx("span",{children:R.label})]}),r.jsxs("span",{className:"g-cnt",children:[R.items.length," ",R.items.length===1?"unidade":"unidades"]})]}),R.items.map(B=>{var z,et,Ye,jt;const q=I.findIndex(Ve=>Number(Ve.id)===Number(B.id)),w=Number(B.id)===Number(s),L=q===F,Ne=ye(B.name),fe=uo(B),ee=Kh[B.unit_type]||B.unit_type||"USF",re=Number(((z=B.summary)==null?void 0:z.total)||0),xe=Number(((et=B.summary)==null?void 0:et.CRITICAL)||0),ve=Number(((Ye=B.summary)==null?void 0:Ye.OFFLINE_24H)||0),Ae=Number(((jt=B.summary)==null?void 0:jt.pending_messages)||0);return r.jsxs(Db,{type:"button",role:"option","aria-selected":w,"data-unit-option":B.id,$selected:w,$highlighted:L,onMouseEnter:()=>C(q),onClick:()=>ce(B),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:Ne})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:ee}),B.code&&r.jsxs("span",{children:["· ",B.code]}),!R.label&&fe&&r.jsxs("span",{children:["· ",fe]})]})]}),r.jsxs("div",{className:"u-right",children:[xe>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${xe} em estado crítico`,children:["● ",xe]}),ve>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${ve} offline há mais de 24h`,children:[r.jsx(Ls,{size:10}),ve]}),Ae>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${Ae} mensagem(ns) pendente(s)`,children:[r.jsx(ao,{size:10}),Ae]}),r.jsxs("span",{className:"u-pcs",children:[re," ",re===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:w&&r.jsx(tr,{size:13,strokeWidth:2.4})})]})]},B.id)})]},R.key))}),r.jsxs(Hb,{children:[r.jsxs("span",{children:[I.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",ne.length," ",ne.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Wb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Du=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Vb=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function Jh(e,s="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||s}function Zh(e,s=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(s||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const Gb=N.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,qb=N.div`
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
`,Kb=N.div`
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
`,Yb=N.button`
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
`,em=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,Go=N.button`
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
`,Qb=N.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,qo=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,Sn=N.div`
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
`,Xb=N.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,Jb=N.button`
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
`,Zb=N.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ev=N.button`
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
`,tv=N.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,tm=N.button`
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
`;function nv({isOpen:e,initialMode:s="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:p=[],onClose:h,onCreateUnit:x,onUpdateUnit:y,onDeleteUnit:F,onCreateSector:C,onUpdateSector:D,onDeleteSector:M,onApplyCorporateTemplate:Q=null,onReorganizeUnitLayout:ne=null,defaultFloorLevel:te=1}){var rn;const[H,U]=v.useState(s),[E,I]=v.useState(!1),[ce,G]=v.useState(""),[he,ie]=v.useState(""),[Se,g]=v.useState(""),[Fe,de]=v.useState(!1),[be,V]=v.useState("USF"),[oe,Ie]=v.useState(""),[Re,Ee]=v.useState(""),[R,B]=v.useState(!0),[q,w]=v.useState(""),L=v.useMemo(()=>{const W=new Set($b);for(const nt of i){const gt=uo(nt);gt&&W.add(gt)}return[...W].sort((nt,gt)=>nt.localeCompare(gt,"pt-BR"))},[i]),[Ne,fe]=v.useState(""),[ee,re]=v.useState(""),[xe,ve]=v.useState(!1),[Ae,z]=v.useState("CONS"),[et,Ye]=v.useState(1),[jt,Ve]=v.useState(!0),[Be,_t]=v.useState(!0),[Sr,hn]=v.useState(!1),[Vt,Gt]=v.useState(""),[Xe,en]=v.useState(""),[ot,qt]=v.useState("9"),[mn,gn]=v.useState("5"),[Et,tn]=v.useState(""),Kt=v.useMemo(()=>i.filter(W=>Number(W.id)!==Number(l==null?void 0:l.id)),[i,l]),Lt=v.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(W=>Number(W.id)!==Number(d==null?void 0:d.id)),[l,d]),Ue=v.useMemo(()=>d?p.filter(W=>Number(W.sector_id)===Number(d.id)).length:0,[p,d]),nn=Number(((rn=l==null?void 0:l.summary)==null?void 0:rn.total)??p.length??0),Un=l==null?void 0:l.id,jn=d==null?void 0:d.id;if(v.useEffect(()=>{var W,nt;e&&(U(s),G(""),I(!1),s==="CREATE_UNIT"?(ie(""),g(""),de(!1),V("USF"),Ie(""),Ee(""),B(!0)):s==="EDIT_UNIT"&&l?(ie(ye(l.name||"")),g(l.code||""),de(!0),V(l.unit_type||"USF"),Ie(uo(l)),Ee(ye(l.address||""))):s==="DELETE_UNIT"?w((W=Kt[0])!=null&&W.id?String(Kt[0].id):""):s==="CREATE_SECTOR"?(fe(""),re(""),ve(!1),z((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ye(Math.max(1,Number(te||1))),Ve(!0),_t(!0),hn(!1),Gt(""),en(""),qt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),gn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):s==="EDIT_SECTOR"&&d?(fe(ye(d.name||"")),re(d.code||""),ve(!0),z(Zh(d,l==null?void 0:l.unit_type)),Ye(Math.max(1,Number(d.floor_level||1))),Ve(!1),hn(!1),Gt(String(d.bounds_x??0)),en(String(d.bounds_z??0)),qt(String(d.width_3d??9)),gn(String(d.depth_3d??5))):s==="DELETE_SECTOR"&&tn((nt=Lt[0])!=null&&nt.id?String(Lt[0].id):""))},[e,s,Un,jn]),!e)return null;const xn=W=>{var nt,gt;G(""),U(W),W==="CREATE_UNIT"?(ie(""),g(""),de(!1),V("USF"),Ie(""),Ee(""),B(!0)):W==="EDIT_UNIT"&&l?(ie(ye(l.name||"")),g(l.code||""),de(!0),V(l.unit_type||"USF"),Ie(uo(l)),Ee(ye(l.address||""))):W==="DELETE_UNIT"?w((nt=Kt[0])!=null&&nt.id?String(Kt[0].id):""):W==="CREATE_SECTOR"?(fe(""),re(""),ve(!1),z((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ye(Math.max(1,Number(te||1))),Ve(!0),_t(!0),hn(!1),Gt(""),en(""),qt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),gn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):W==="EDIT_SECTOR"&&d?(fe(ye(d.name||"")),re(d.code||""),ve(!0),z(Zh(d,l==null?void 0:l.unit_type)),Ye(Math.max(1,Number(d.floor_level||1))),Ve(!1),hn(!1),Gt(String(d.bounds_x??0)),en(String(d.bounds_z??0)),qt(String(d.width_3d??9)),gn(String(d.depth_3d??5))):W==="DELETE_SECTOR"&&tn((gt=Lt[0])!=null&&gt.id?String(Lt[0].id):"")},yn=async W=>{W.preventDefault(),G(""),I(!0);try{H==="CREATE_UNIT"?await x({name:he,code:Se,unit_type:be,neighborhood:oe,address:Re,create_default_sectors:R,corporate_template:be==="SEDE"?R:!1}):H==="EDIT_UNIT"&&l?await y(l.id,{name:he,code:Se,unit_type:be,neighborhood:oe,address:Re}):H==="DELETE_UNIT"&&l?await F(l.id,{target_unit_id:q?Number(q):void 0}):H==="CREATE_SECTOR"&&l?await C(l.id,{name:Ne,code:ee,room_theme:Ae,floor_level:Number(et||1),auto_size:Be,...Be?{}:{width_3d:Number(ot||9),depth_3d:Number(mn||5)},...jt?{}:{bounds_x:Vt===""?void 0:Number(Vt),bounds_z:Xe===""?void 0:Number(Xe)}}):H==="EDIT_SECTOR"&&d?await D(d.id,{name:Ne,code:ee,room_theme:Ae,floor_level:Number(et||1),width_3d:Number(ot||9),depth_3d:Number(mn||5),bounds_x:Vt===""?void 0:Number(Vt),bounds_z:Xe===""?void 0:Number(Xe)}):H==="DELETE_SECTOR"&&d&&await M(d.id,{target_sector_id:Et?Number(Et):void 0}),h()}catch(nt){G((nt==null?void 0:nt.message)||"Não foi possível concluir a operação.")}finally{I(!1)}},Wn=H==="EDIT_SECTOR"||H==="DELETE_SECTOR",Vn={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${ye((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${ye((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${ye((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${ye((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${ye((d==null?void 0:d.name)||"")}`}[H];return r.jsx(Gb,{onClick:()=>!E&&h(),children:r.jsxs(qb,{onClick:W=>W.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(Kb,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?ye(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:Vn})]}),r.jsx(Yb,{type:"button",onClick:()=>!E&&h(),title:"Fechar",children:"✕"})]}),Wn?r.jsxs(em,{children:[r.jsx(Go,{type:"button",$active:H==="EDIT_SECTOR",onClick:()=>xn("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(Go,{type:"button",$danger:!0,$active:H==="DELETE_SECTOR",onClick:()=>xn("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(em,{children:[r.jsx(Go,{type:"button",$active:H==="CREATE_UNIT",onClick:()=>xn("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(Go,{type:"button",$active:H==="CREATE_SECTOR",onClick:()=>xn("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(Go,{type:"button",$active:H==="EDIT_UNIT",onClick:()=>xn("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(Go,{type:"button",$danger:!0,$active:H==="DELETE_UNIT",onClick:()=>xn("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(Qb,{onSubmit:yn,children:[ce&&r.jsx(Ki,{$tone:"danger",children:ce}),(H==="CREATE_UNIT"||H==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(qo,{$cols:"2fr 1fr",children:[r.jsxs(Sn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:he,onChange:W=>{const nt=W.target.value;ie(nt),!Fe&&H==="CREATE_UNIT"&&g(Jh(nt,"UNI"))}})]}),r.jsxs(Sn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:Se,onChange:W=>{de(!0),g(W.target.value.toUpperCase())}})]})]}),r.jsxs(qo,{$cols:"1fr 1fr",children:[r.jsxs(Sn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:be,onChange:W=>V(W.target.value),children:Wb.map(W=>r.jsx("option",{value:W.value,children:W.label},W.value))})]}),r.jsxs(Sn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:oe,onChange:W=>Ie(W.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:L.map(W=>r.jsx("option",{value:W},W))})]})]}),r.jsxs(Sn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Re,onChange:W=>Ee(W.target.value)})]}),H==="CREATE_UNIT"&&r.jsxs(Bu,{children:[r.jsx("input",{type:"checkbox",checked:R,onChange:W=>B(W.target.checked)}),r.jsx("span",{children:be==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),H==="EDIT_UNIT"&&l&&Q&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:E,onClick:async()=>{I(!0),G("");try{await Q(l.id),h()}catch(W){G((W==null?void 0:W.message)||"Falha ao aplicar planta empresarial.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),H==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&ne&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{I(!0),G("");try{await ne(l.id),h()}catch(W){G((W==null?void 0:W.message)||"Falha ao reorganizar corredores da planta.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),H==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[Kt.length===0?r.jsxs(Ki,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:ye(l.name)}),"."]}):r.jsxs(Ki,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:ye(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[nn," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Kt.length>0&&nn>0&&r.jsxs(Sn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:q,onChange:W=>w(W.target.value),required:!0,children:Kt.map(W=>r.jsxs("option",{value:W.id,children:["[",W.code,"] ",ye(W.name)]},W.id))})]})]}),(H==="CREATE_SECTOR"||H==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(qo,{$cols:"2fr 1fr",children:[r.jsxs(Sn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:Ne,onChange:W=>{const nt=W.target.value;fe(nt),!xe&&H==="CREATE_SECTOR"&&re(Jh(nt,"SETOR"))}})]}),r.jsxs(Sn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:ee,onChange:W=>{ve(!0),re(W.target.value.toUpperCase())}})]})]}),r.jsx(qo,{$cols:"1fr",children:r.jsxs(Sn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:et,onChange:W=>Ye(Number(W.target.value)),children:Vb.map(W=>r.jsx("option",{value:W.value,children:W.label},W.value))})]})}),r.jsxs(Sn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(Xb,{children:((l==null?void 0:l.unit_type)==="SEDE"?Du:[...Du.filter(W=>W.group==="CLINIC"),...Du.filter(W=>W.group==="CORP")]).map(W=>r.jsxs(Jb,{type:"button",$selected:Ae===W.value,onClick:()=>z(W.value),children:[r.jsx("div",{className:"t-code",children:W.value}),r.jsx("div",{className:"t-name",children:W.label}),r.jsx("div",{className:"t-desc",children:W.desc})]},W.value))})]}),r.jsx(ev,{type:"button",onClick:()=>hn(W=>!W),children:Sr?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Sr&&r.jsxs(Zb,{children:[H==="CREATE_SECTOR"&&r.jsxs(Bu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:jt,onChange:W=>Ve(W.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),H==="CREATE_SECTOR"&&r.jsxs(Bu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:Be,onChange:W=>_t(W.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(qo,{$cols:"repeat(2, 1fr)",children:[r.jsxs(Sn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:ot,disabled:H==="CREATE_SECTOR"&&Be,onChange:W=>qt(W.target.value)})]}),r.jsxs(Sn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:mn,disabled:H==="CREATE_SECTOR"&&Be,onChange:W=>gn(W.target.value)})]})]}),(!jt||H==="EDIT_SECTOR")&&r.jsxs(qo,{$cols:"repeat(2, 1fr)",children:[r.jsxs(Sn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Vt,placeholder:"-4.5, 4.5, 13.5...",onChange:W=>Gt(W.target.value)})]}),r.jsxs(Sn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Xe,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:W=>en(W.target.value)})]})]})]})]}),H==="DELETE_SECTOR"&&d&&r.jsxs(r.Fragment,{children:[Lt.length===0&&Ue>0?r.jsxs(Ki,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:ye(d.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[Ue," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(Ki,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:ye(d.name)})," (",d.code,") da unidade ",r.jsx("strong",{children:ye((l==null?void 0:l.name)||"")}),"?",Ue>0?` Os ${Ue} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),Lt.length>0&&Ue>0&&r.jsxs(Sn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:Et,onChange:W=>tn(W.target.value),required:!0,children:Lt.map(W=>r.jsxs("option",{value:W.id,children:["[",W.code,"] ",ye(W.name)]},W.id))})]})]}),r.jsxs(tv,{children:[r.jsx(tm,{type:"button",onClick:()=>!E&&h(),disabled:E,children:"Cancelar"}),r.jsx(tm,{type:"submit",$variant:H==="DELETE_UNIT"||H==="DELETE_SECTOR"?"danger":"primary",disabled:E||H==="DELETE_UNIT"&&Kt.length===0||H==="DELETE_SECTOR"&&Lt.length===0&&Ue>0,children:E?"Processando...":H==="CREATE_UNIT"?"Criar Unidade":H==="EDIT_UNIT"?"Salvar Unidade":H==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":H==="CREATE_SECTOR"?"Criar Setor 3D":H==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const xl=.38,nm=.35,og=1.24,rv=.18,sv=3.25;function vr(e){const s=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(s)||s<1?1:Math.min(5,s)}function ig(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*sv}function Ko(e=[]){const s=new Set;for(const i of e)s.add(vr(i));return s.size===0?[1]:Array.from(s).sort((i,l)=>i-l)}function ag(e){const s=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),p=l/2,h=d/2,x=vr(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:x,floorY:ig(x),bx:s,bz:i,w:l,d,hw:p,hd:h,x0:s-p,x1:s+p,z0:i-h,z1:i+h}}function ra(e,s,i,l){return Math.min(s,l)-Math.max(e,i)}function Hu(e,s,i=[]){const l=i.map(([h,x])=>[Math.max(e,h),Math.min(s,x)]).filter(([h,x])=>x-h>.04).sort((h,x)=>h[0]-x[0]),d=[];let p=e;for(const[h,x]of l)h-p>.04&&d.push([p,h]),p=Math.max(p,x);return s-p>.04&&d.push([p,s]),d}function lg(e=[],s=1){var U;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(ag),l=((U=i[0])==null?void 0:U.floorLevel)||Number(s||1),d=new Map;for(const E of i){let I=!1,ce=!1,G=!1,he=!1;for(const ie of i)ie.id!==E.id&&(ra(E.x0,E.x1,ie.x0,ie.x1)>nm&&(Math.abs(ie.z1-E.z0)<xl&&(I=!0),Math.abs(ie.z0-E.z1)<xl&&(ce=!0)),ra(E.z0,E.z1,ie.z0,ie.z1)>nm&&(Math.abs(ie.x1-E.x0)<xl&&(G=!0),Math.abs(ie.x0-E.x1)<xl&&(he=!0)));d.set(E.id,{north:I,south:ce,west:G,east:he})}const p=[...i].sort((E,I)=>E.bz-I.bz||E.bx-I.bx),h=[];for(const E of p){let I=h.find(ce=>Math.abs(ce.bz-E.bz)<.45);I||(I={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},h.push(I)),I.boxes.push(E),I.z0=Math.min(I.z0,E.z0),I.z1=Math.max(I.z1,E.z1),I.x0=Math.min(I.x0,E.x0),I.x1=Math.max(I.x1,E.x1)}h.sort((E,I)=>E.z0-I.z0);const x=i.reduce((E,I)=>Math.min(E,I.x0),1/0),y=[];for(let E=0;E<h.length-1;E+=1){const I=h[E],ce=h[E+1],G=ce.z0-I.z1;G>=.8&&y.push({kind:"horizontal",x0:Math.min(I.x0,ce.x0),x1:Math.max(I.x1,ce.x1),z0:I.z1,z1:ce.z0,width:G,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const F=y.length>0?Math.min(2.8,Math.max(1.8,y[0].width)):i.some(E=>E.w>=10)?2.2:2;if(h.length>=2)for(let E=0;E<h.length;E+=1){const I=h[E];if(y.some(ie=>Math.abs(I.z0-ie.z1)<.55||Math.abs(I.z1-ie.z0)<.55))continue;const G=E>0&&Math.abs(I.z0-h[E-1].z1)<.55,he=E<h.length-1&&Math.abs(h[E+1].z0-I.z1)<.55;G&&!he?y.push({kind:"horizontal",x0:Math.min(x,I.x0),x1:I.x1,z0:I.z1,z1:I.z1+F,width:F,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):he&&!G&&y.push({kind:"horizontal",x0:Math.min(x,I.x0),x1:I.x1,z0:I.z0-F,z1:I.z0,width:F,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}y.sort((E,I)=>E.z0-I.z0),y.forEach((E,I)=>{E.index=I,y.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${I+1} (${l}º Andar)`:`Corredor ${I+1}`});const C=i.some(E=>{const I=d.get(E.id);return(I==null?void 0:I.north)&&(I==null?void 0:I.south)}),D=[];if(y.length>=2||y.length>=1&&C){const E=Math.min(2.5,Math.max(2,F));for(const G of y)G.x0=Math.min(G.x0,x);let I=Math.min(...y.map(G=>G.z0)),ce=Math.max(...y.map(G=>G.z1));if(C)for(const G of i){const he=d.get(G.id);he!=null&&he.north&&(he!=null&&he.south)&&(I=Math.min(I,G.z0),ce=Math.max(ce,G.z1))}D.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:x-E,x1:x,z0:I,z1:ce,width:E})}const M=[...y,...D],Q=[],ne=new Map;for(const E of i){const I=d.get(E.id)||{north:!1,south:!1,west:!1};let ce=null;for(const G of y)if(!(ra(E.x0,E.x1,G.x0,G.x1)<.5)){if(!I.south){const he=Math.abs(E.z1-G.z0);he<.6&&(!ce||he<ce.distance)&&(ce={distance:he,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:G.index})}if(!I.north){const he=Math.abs(E.z0-G.z1);he<.6&&(!ce||he<ce.distance)&&(ce={distance:he,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:G.index})}}if(!ce&&!I.west&&D.length>0){const G=D[0];Math.abs(E.x0-G.x1)<.6&&ra(E.z0,E.z1,G.z0,G.z1)>og&&(ce={distance:Math.abs(E.x0-G.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(ce){const G={id:E.id,x:ce.x,z:ce.z,side:ce.side,wallSide:ce.wallSide,corridorIndex:ce.corridorIndex};Q.push(G),ne.set(E.id,G)}}let te=!1,H="";if(C)te=!0,H="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&Q.length<i.length)te=!0,H="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of y){const I=Q.filter(G=>G.corridorIndex===E.index&&G.wallSide==="south").length,ce=Q.filter(G=>G.corridorIndex===E.index&&G.wallSide==="north").length;if(Math.abs(I-ce)>=2){te=!0,H="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:y,transversalBands:D,corridorBands:M,doors:Q,doorBySector:ne,hasLayoutWarning:te,layoutWarningReason:H}}function uw(e=[],s=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),p=e.filter(g=>vr(g)===d),h=p.length>0?p:e,x=ig(d),y=lg(h,d),{boxes:F,horizontalBands:C,transversalBands:D,corridorBands:M,doors:Q,doorBySector:ne}=y,te=[],H=new Map,U=rv/2,E=og/2,I=(g,Fe,de,be)=>{Fe-g>.04&&be-de>.04&&te.push({minX:g,maxX:Fe,minZ:de,maxZ:be})};for(const g of F){const Fe=ne.get(g.id)||null,de=(Fe==null?void 0:Fe.wallSide)||null,be=de==="south",V=de==="north",oe=de==="west";if(V){const q=Fe.x;I(g.x0,q-E,g.z0-U,g.z0+U),I(q+E,g.x1,g.z0-U,g.z0+U)}else I(g.x0,g.x1,g.z0-U,g.z0+U);if(be){const q=Fe.x;I(g.x0,q-E,g.z1-U,g.z1+U),I(q+E,g.x1,g.z1-U,g.z1+U)}else I(g.x0,g.x1,g.z1-U,g.z1+U);if(oe){const q=Fe.z;I(g.x0-U,g.x0+U,g.z0,q-E),I(g.x0-U,g.x0+U,q+E,g.z1)}else I(g.x0-U,g.x0+U,g.z0,g.z1);I(g.x1-U,g.x1+U,g.z0,g.z1);const Ie=g.roomTheme==="MEET";let Re=g.bx,Ee=g.bz,R=g.bx,B=g.bz;oe?(Re=g.x0+Math.min(1.02,g.w*.2),Ee=g.bz,R=g.bx+g.w*.25,B=g.bz):V?(Re=Fe?Fe.x:g.bx,Ee=g.z0+Math.min(1.02,g.d*.22),R=Ie?g.bx:Re,B=g.bz+g.d*.28):(Re=Fe?Fe.x:g.bx,Ee=g.z1-Math.min(1.02,g.d*.22),R=Ie?g.bx:Re,B=g.bz-g.d*.28),H.set(g.id,{sectorId:g.id,name:g.name,floorLevel:g.floorLevel,floorY:g.floorY,doorWallSide:de,entry:[Re,g.floorY+1.62,Ee],lookAt:[R,g.floorY+1.32,B],box:g})}const ce=D[0]||null;for(const g of C){!!ce&&Math.abs(g.x0-ce.x1)<.45&&ra(g.z0,g.z1,ce.z0,ce.z1)>.6||I(g.x0-U,g.x0+U,g.z0,g.z1),I(g.x1-U,g.x1+U,g.z0,g.z1);const de=F.filter(V=>Math.abs(V.z1-g.z0)<.45).map(V=>[V.x0,V.x1]);for(const[V,oe]of Hu(g.x0,g.x1,de))I(V,oe,g.z0-U,g.z0+U);const be=F.filter(V=>Math.abs(V.z0-g.z1)<.45).map(V=>[V.x0,V.x1]);for(const[V,oe]of Hu(g.x0,g.x1,be))I(V,oe,g.z1-U,g.z1+U)}for(const g of D){I(g.x0-U,g.x0+U,g.z0,g.z1),I(g.x0,g.x1,g.z0-U,g.z0+U),I(g.x0,g.x1,g.z1-U,g.z1+U);const Fe=[...C.filter(de=>Math.abs(de.x0-g.x1)<.45).map(de=>[de.z0,de.z1]),...F.filter(de=>Math.abs(de.x0-g.x1)<.45).map(de=>[de.z0,de.z1])];for(const[de,be]of Hu(g.z0,g.z1,Fe))I(g.x1-U,g.x1+U,de,be)}let G=1/0,he=-1/0,ie=1/0,Se=-1/0;for(const g of F)G=Math.min(G,g.x0),he=Math.max(he,g.x1),ie=Math.min(ie,g.z0),Se=Math.max(Se,g.z1);for(const g of M)G=Math.min(G,g.x0),he=Math.max(he,g.x1),ie=Math.min(ie,g.z0),Se=Math.max(Se,g.z1);return Number.isFinite(G)||(G=-9,he=9,ie=-6,Se=6),{floorLevel:d,baseY:x,topology:y,horizontalBands:C,transversalBands:D,corridorBands:M,doors:Q,wallColliders:te,roomEntries:H,roomBoxes:F,walkBounds:{minX:G+.32,maxX:he-.32,minZ:ie+.32,maxZ:Se-.32}}}function dw(e,s,i=[],l=[],d=null){const p=d!=null?i.filter(h=>vr(h)===Number(d)):i;for(const h of p){const x=ag(h);if(e>=x.x0&&e<=x.x1&&s>=x.z0&&s<=x.z1)return{type:"SECTOR",sectorId:x.id,name:x.name,floorLevel:x.floorLevel}}for(const h of l)if(e>=h.x0&&e<=h.x1&&s>=h.z0&&s<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const ov=v.lazy(()=>ho(()=>import("./DigitalTwin3D-BNkEtCvN.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),iv=v.lazy(()=>ho(()=>import("./ModelShowcase-DfkKqggK.js"),__vite__mapDeps([2,1]))),av=v.lazy(()=>ho(()=>import("./InventoryView-CjSD0ITe.js"),[]).then(e=>({default:e.InventoryView}))),lv=v.lazy(()=>ho(()=>import("./MonitoringAuditView-DDQRak6g.js"),__vite__mapDeps([3,4])).then(e=>({default:e.MonitoringAuditView}))),cv=v.lazy(()=>ho(()=>import("./SettingsView-ko9RL5Gv.js"),__vite__mapDeps([5,4])).then(e=>({default:e.SettingsView}))),uv=v.lazy(()=>ho(()=>import("./NetworkOverviewView-DTbwwDiJ.js"),[]).then(e=>({default:e.NetworkOverviewView}))),dv=v.lazy(()=>ho(()=>import("./MessagesInboxView-B5YduRxk.js"),[])),rm={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function dd(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function sm(e){const s=dd(e).split(/\s+/).filter(Boolean);return s.length===0?"TI":s.length===1?s[0].slice(0,2).toUpperCase():`${s[0][0]}${s[s.length-1][0]}`.toUpperCase()}const pv=N.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,fv=N.header`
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
`,hv=N.nav`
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
`,Yo=N.button`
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
`,mv=N.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,gv=N.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,om=N.div`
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
`,xv=N.nav`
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
`;const yv=N.div`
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
`,bv=N.div`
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
`,vv=N.button`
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
`,wv=N.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Sv=N.aside`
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
`,xr=N.button`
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
`,jv=N.nav`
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
`,oo=N.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,kv=N.div`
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
`,Nv=N.div`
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
`,_v=N.div`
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
`,Ev=N.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,Cv=N.button`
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
`,$v=N.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,Iv=N.div`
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
`,Rv=N.button`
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
`,Av=N.div`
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
`,Tv=N.div`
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
`,Hn=N.button`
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
`,Pv=N.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,Mv=N.button`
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
`,zv=N.aside`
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
`,Lv=N.div`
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
`,Ov=N.div`
  display: flex;
  flex-direction: column;
`,Fv=N.div`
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
`,Dv=N.button`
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
`,im=N.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,Bv=N.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Hv=N.button`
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
`,Uv=N.footer`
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
`,Wv=N.div`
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
`,Vv=N.button`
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
`,Gv=N.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,qv=N.div`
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
`,Kv=N.button`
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
`,Yv=N.button`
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
`,am=86400;function Ku(e,s){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((s-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=am?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=am?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function Qo(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return`${s}s`;const i=Math.floor(s/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const fd="rmm.authToken";function lm(){try{return window.sessionStorage.getItem(fd)||null}catch{return null}}function Yu(e){try{e?window.sessionStorage.setItem(fd,e):window.sessionStorage.removeItem(fd)}catch{}}function Qv(){const e=v.useMemo(()=>{const s=new URLSearchParams(window.location.search);return s.get("showcase")!=="1"?null:{angle:s.get("angle")||"iso"}},[]);return e?r.jsxs(kl,{theme:ge,children:[r.jsx(Nl,{}),r.jsx(v.Suspense,{fallback:r.jsx(pd,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(iv,{angle:e.angle})})]}):r.jsx(Xv,{})}function Xv(){var Us,pi,Ws,Vs,fi,cn,Vr,yo,xs,ma,bo;const[e,s]=v.useState({token:null,user:null,checking:!0}),[i,l]=v.useState(""),[d,p]=v.useState({open:!1,busy:!1,resultMsg:""}),[h,x]=v.useState([]),[y,F]=v.useState(1),[C,D]=v.useState([]),[M,Q]=v.useState("MAP"),[ne,te]=v.useState(null),[H,U]=v.useState(null),[E,I]=v.useState(null),[ce,G]=v.useState(null),[he,ie]=v.useState(null),[Se,g]=v.useState(null),[Fe,de]=v.useState(null),[be,V]=v.useState(null),[oe,Ie]=v.useState(null),[Re,Ee]=v.useState(null),[R,B]=v.useState([]),[q,w]=v.useState([]),[L,Ne]=v.useState([]),[fe,ee]=v.useState(!1),[re,xe]=v.useState("ISO"),[ve,Ae]=v.useState("ALL"),[z,et]=v.useState(0),Ye=v.useRef(re);Ye.current=re;const[jt,Ve]=v.useState(()=>{var m;try{const P=window.localStorage.getItem("rmm.twinQuality");if(P==="FAST"||P==="BALANCED"||P==="HIGH")return P;const S=Number(((m=window.navigator)==null?void 0:m.hardwareConcurrency)||8);return S<=2?"FAST":S<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[Be,_t]=v.useState("ALL"),[Sr,hn]=v.useState(null),[Vt,Gt]=v.useState(0),[Xe,en]=v.useState(0),[ot,qt]=v.useState([]),[mn,gn]=v.useState([]),[Et,tn]=v.useState(0),[Kt,Lt]=v.useState(0),[Ue,nn]=v.useState(0),[Un,jn]=v.useState("TARIFF"),[xn,yn]=v.useState({}),[Wn,Vn]=v.useState(null),[rn,W]=v.useState(null),[nt,gt]=v.useState(null),[yt,zr]=v.useState(null),[mo,as]=v.useState(null),[sr,st]=v.useState(!1),[An,Tn]=v.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[it,Pn]=v.useState(()=>{try{const m=window.localStorage.getItem("rmm.topControlsCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=767}catch{return!1}}),[se,Lr]=v.useState(""),[sn,ls]=v.useState(()=>{try{const m=window.localStorage.getItem("rmm.dockCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[or,At]=v.useState(()=>{try{const m=window.localStorage.getItem("rmm.leftRailCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1366}catch{return!1}}),jr=v.useRef(y),Mn=v.useRef(be),on=v.useRef(null);v.useEffect(()=>{jr.current=y},[y]),v.useEffect(()=>{Mn.current=be},[be]),v.useEffect(()=>{var m;on.current=(m=Re==null?void 0:Re.machine)!=null&&m.id?Number(Re.machine.id):null},[(Us=Re==null?void 0:Re.machine)==null?void 0:Us.id]);const[Ot,Or]=v.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});v.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Ot||"ALL")}catch{}},[Ot]),v.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",sn?"1":"0")}catch{}},[sn]),v.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",it?"1":"0")}catch{}},[it]),v.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",or?"1":"0")}catch{}},[or]);const[ir,cs]=v.useState(Date.now()),[us,ds]=v.useState(()=>Date.now()),[ps,fs]=v.useState({furniture:!0,labels:!0}),[Fr,lt]=v.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),kn=v.useCallback((m="")=>{const P=lm();P&&Me.logout(P),Yu(null),s({token:null,user:null,checking:!1}),ee(!1),x([]),D([]),Q("MAP"),Ee(null),B([]),Ne([]),l(m)},[]),kr=v.useCallback(async()=>{if(e.token)try{await Me.downloadAgentInstaller(e.token)}catch(m){(m==null?void 0:m.status)===401&&kn("Sua sessão expirou. Faça login novamente.")}},[e.token,kn]),go=v.useCallback(async(m,P)=>{const S=await Me.login(m,P);return Yu(S.token),l(""),s({token:S.token,user:S.user,checking:!1}),S},[]);v.useEffect(()=>{const m=lm();if(!m){s({token:null,user:null,checking:!1});return}Me.getMe(m).then(P=>{s({token:m,user:P.user,checking:!1})}).catch(()=>{Yu(null),s({token:null,user:null,checking:!1})})},[]);const Gn=((pi=e.user)==null?void 0:pi.role)==="ADMIN_N2"||((Ws=e.user)==null?void 0:Ws.role)==="TECH_N1",ar=(m,P=null)=>{lt({isOpen:!0,mode:m,targetSector:P})},Dr=()=>{lt(m=>({...m,isOpen:!1}))};v.useEffect(()=>{const m=setInterval(()=>cs(Date.now()),1e3),P=setInterval(()=>ds(Date.now()),3e4);return()=>{clearInterval(m),clearInterval(P)}},[]);const Br=m=>{fs(P=>({...P,[m]:!P[m]}))},Ge=v.useCallback(async(m,P,S)=>{var O;try{const[Y,pe,Oe,Ln,ut,On]=await Promise.all([Me.getUnits(m),Me.getMachines(m),Me.getTaskCatalog(m),Me.getAlerts(m),Me.getNetworkDevices(m).catch(()=>({devices:[],open_alerts:[]})),Me.getEnergyOverview(m,{days:30}).catch(()=>null)]),vo=pe.machines||[],wo=vo.filter(ur=>Number(ur.unit_id)===Number(P));if(x(Y.units||[]),D(vo),w(Oe.tasks||[]),Ne(Ln.alerts||[]),qt(ut.devices||[]),gn(ut.open_alerts||[]),On!=null&&On.by_unit){const ur={};for(const So of On.by_unit)ur[Number(So.unit_id)]=So;yn(ur)}const Gs=S&&wo.some(ur=>ur.id===Number(S))?S:((O=wo[0])==null?void 0:O.id)||null;if(Gs){const[ur,So]=await Promise.all([Me.getMachineDiagnostics(m,Gs),Me.getMachineMessages(m,Gs).catch(()=>({messages:[]}))]);Ee(ur),B(So.messages||[])}else Ee(null),B([])}catch(Y){if((Y==null?void 0:Y.status)===401){kn("Sua sessão expirou. Faça login novamente.");return}throw Y}},[kn]);v.useEffect(()=>{e.token&&Me.getAgentVersionInfo().then(m=>te(m)).catch(()=>{})},[e.token]),v.useEffect(()=>{if(!e.token)return;const m=e.token,P=Dy(m,{onConnect:()=>ee(!0),onDisconnect:()=>ee(!1),onMachineUpdated:S=>{const O=Number(jr.current),Y=Number(S.unit_id),pe=O>0&&Y===O;D(Oe=>Oe.some(ut=>ut.id===S.id)?Oe.map(ut=>ut.id===S.id?S:ut):[...Oe,S]),Ee(Oe=>!Oe||!Oe.machine?Oe:Oe.machine.id===S.id?pe?{...Oe,machine:S}:null:Oe),Me.getUnits(m).then(Oe=>x(Oe.units||[])).catch(()=>{})},onMachineDeleted:({id:S})=>{D(O=>O.filter(Y=>Y.id!==Number(S))),Ee(O=>{var Y;return((Y=O==null?void 0:O.machine)==null?void 0:Y.id)===Number(S)?null:O}),Me.getUnits(m).then(O=>x(O.units||[])).catch(()=>{})},onAlertTriggered:S=>{Ne(O=>[S,...O.filter(Y=>Y.id!==S.id).slice(0,99)])},onTaskUpdated:S=>{S&&de({event:S,nonce:Date.now()});const O=Mn.current;S&&S.machine_id&&Ee(Y=>{var ut;if(!Y||Number((ut=Y.machine)==null?void 0:ut.id)!==Number(S.machine_id))return Y;const pe=Y.tasks||[],Ln=pe.some(On=>On.task_id===S.task_id)?pe.map(On=>On.task_id===S.task_id?S:On):[S,...pe];return{...Y,tasks:Ln}}),S!=null&&S.machine_id&&Number(S.machine_id)===Number(O)&&Me.getMachineDiagnostics(m,S.machine_id).then(Y=>{Number(Mn.current)===Number(S.machine_id)&&Ee(Y)}).catch(()=>{})},onAgentMessage:S=>{if(!S||!S.machine_id)return;const O=Number(S.machine_id);G({event:S,nonce:Date.now()}),D(pe=>pe.map(Oe=>Number(Oe.id)!==O?Oe:S.direction==="CLIENT_TO_SERVER"?{...Oe,pending_messages_count:Math.max(0,Number(Oe.pending_messages_count||0))+1,last_client_message_at:S.created_at||new Date().toISOString(),last_client_message_id:S.id||Oe.last_client_message_id||null}:S.direction==="SERVER_TO_CLIENT"?{...Oe,pending_messages_count:0}:Oe)),Ee(pe=>!(pe!=null&&pe.machine)||Number(pe.machine.id)!==O?pe:S.direction==="CLIENT_TO_SERVER"?{...pe,machine:{...pe.machine,pending_messages_count:Math.max(0,Number(pe.machine.pending_messages_count||0))+1,last_client_message_at:S.created_at||new Date().toISOString(),last_client_message_id:S.id||pe.machine.last_client_message_id||null}}:S.direction==="SERVER_TO_CLIENT"?{...pe,machine:{...pe.machine,pending_messages_count:0}}:pe),Me.getUnits(m).then(pe=>x(pe.units||[])).catch(()=>{});const Y=Number(Mn.current||on.current||0);!Y||O!==Y||B(pe=>S.id!==void 0&&pe.some(Oe=>Oe.id===S.id)?pe:[...pe,S])},onAgentMessagesAck:S=>{if(!S||!S.machine_id)return;const O=Number(S.machine_id);ie({event:S,nonce:Date.now()}),D(Y=>Y.map(pe=>Number(pe.id)===O?{...pe,pending_messages_count:0}:pe)),Ee(Y=>Y!=null&&Y.machine&&Number(Y.machine.id)===O?{...Y,machine:{...Y.machine,pending_messages_count:0}}:Y),Me.getUnits(m).then(Y=>x(Y.units||[])).catch(()=>{})},onAgentMessagesDelivered:S=>{if(!S||!S.machine_id)return;const O=Number(S.machine_id);if(g({event:S,nonce:Date.now()}),Number(Mn.current)===O&&Array.isArray(S.message_ids)){const Y=new Set(S.message_ids.map(pe=>Number(pe)));B(pe=>pe.map(Oe=>Y.has(Number(Oe.id))?{...Oe,delivered_to_agent:1}:Oe))}},onUnitsUpdated:S=>{Array.isArray(S==null?void 0:S.units)&&x(S.units)},onAuditCreated:S=>{S&&S.id&&U(S)},onPoliciesUpdated:()=>{Gt(S=>S+1)},onPolicyMachineSynced:()=>{Gt(S=>S+1)},onRemoteConfigUpdated:()=>{en(S=>S+1)},onRemoteSessionUpdated:()=>{en(S=>S+1)},onRemoteMachineUpdated:()=>{en(S=>S+1)},onNetworkDeviceUpdated:S=>{if(tn(O=>O+1),(S==null?void 0:S.action)==="deleted"&&S.device_id){qt(O=>O.filter(Y=>Number(Y.id)!==Number(S.device_id)));return}S!=null&&S.device&&qt(O=>O.some(pe=>Number(pe.id)===Number(S.device.id))?O.map(pe=>Number(pe.id)===Number(S.device.id)?S.device:pe):[S.device,...O])},onNetworkDiscoveryCompleted:S=>{Vn({...S,nonce:Date.now()})},onNetworkAlert:S=>{tn(O=>O+1),S!=null&&S.alert&&gn(O=>{const Y=Number(S.alert.id);return S.action==="resolved"?O.filter(Oe=>Number(Oe.id)!==Y):O.some(Oe=>Number(Oe.id)===Y)?O.map(Oe=>Number(Oe.id)===Y?S.alert:Oe):[S.alert,...O]})},onNetworkProbeUpdated:()=>{tn(S=>S+1)},onNetworkPrintUpdated:()=>{tn(S=>S+1)},onEnergyUpdated:()=>{Lt(S=>S+1),Me.getEnergyOverview(m,{days:30}).then(S=>{if(S!=null&&S.by_unit){const O={};for(const Y of S.by_unit)O[Number(Y.unit_id)]=Y;yn(O)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{nn(S=>S+1)}});return()=>{P.close()}},[e.token]),v.useEffect(()=>{if(!e.token)return;Ge(e.token,y,be).catch(()=>{});const m=setInterval(()=>{Ge(e.token,y,be).catch(()=>{})},12e3);return()=>clearInterval(m)},[e.token,y,be,Ge]),v.useEffect(()=>{h.length>0&&!h.some(m=>m.id===Number(y))&&(F(h[0].id),Ie(null),V(null),Ee(null))},[h,y]);const Yt=v.useMemo(()=>C.filter(m=>Number(m.unit_id)===Number(y)),[C,y]),Qt=v.useMemo(()=>ot.filter(m=>Number(m.unit_id)===Number(y)),[ot,y]),Pe=h.find(m=>m.id===Number(y))||h[0],qn=v.useMemo(()=>Ko((Pe==null?void 0:Pe.sectors)||[]),[Pe==null?void 0:Pe.sectors]),hs=qn.length>1,Kn=v.useRef(Pe);Kn.current=Pe,v.useEffect(()=>{Ae(qn.length>1?"ALL":qn[0]||1)},[Pe==null?void 0:Pe.id,qn.length]);const zn=v.useCallback(m=>{var O;if(!(m!=null&&m.sector_id))return;const P=((O=Kn.current)==null?void 0:O.sectors)||[];if(Ko(P).length<=1)return;const S=P.find(Y=>Number(Y.id)===Number(m.sector_id));S&&Ae(vr(S))},[]),an=Yt.find(m=>m.id===Number(be))||Yt[0]||null,Nr=v.useMemo(()=>((Pe==null?void 0:Pe.sectors)||[]).find(m=>m.id===Number(oe))||null,[Pe,oe]),Hr=(Vs=e.user)!=null&&Vs.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[Os,_r]=v.useState([]);v.useEffect(()=>{try{const m=window.localStorage.getItem(Hr),P=m?JSON.parse(m):[];_r(Array.isArray(P)?P:[])}catch{_r([])}},[Hr]);const lr=v.useMemo(()=>{const m=[];for(const P of L)P.status!=="RESOLVED"&&m.push(`alert:${P.id||P.incident_key}`);for(const P of mn)P.status!=="RESOLVED"&&m.push(`net:${P.id}`);for(const P of C){const S=Ku(P,ir);if(!S.isInactive24h)continue;L.some(Y=>Number(Y.machine_id)===Number(P.id)&&Y.metric_name==="INACTIVITY_24H"&&Y.status!=="RESOLVED")||m.push(`inact:${P.id}:${S.mode||"IDLE"}`)}return m},[L,mn,C,ir]),Ur=v.useMemo(()=>new Set(Os),[Os]),_=v.useMemo(()=>lr.filter(m=>!Ur.has(m)).length,[lr,Ur]),K=v.useCallback(()=>{lr.length!==0&&_r(m=>{const P=new Set(m);let S=!1;for(const Y of lr)P.has(Y)||(P.add(Y),S=!0);if(!S)return m;const O=Array.from(P).slice(-400);try{window.localStorage.setItem(Hr,JSON.stringify(O))}catch{}return O})},[lr,Hr]),ue=v.useMemo(()=>C.reduce((m,P)=>m+Math.max(0,Number(P.pending_messages_count||0)),0),[C]);v.useEffect(()=>{document.title=ue>0?`(${ue}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[ue]);const me=us,Te=v.useMemo(()=>j1(Yt,me),[Yt,me]),Je=v.useMemo(()=>{let m=Yt;if(Be!=="ALL"&&(m=m.filter(S=>S1(S,Be,me))),!se.trim())return m;const P=se.toLowerCase();return m.filter(S=>String(S.hostname||"").toLowerCase().includes(P)||String(S.ip_address||"").toLowerCase().includes(P)||String(S.sector_name||"").toLowerCase().includes(P))},[Yt,Be,me,se]),qe=h.reduce((m,P)=>{var S,O,Y,pe,Oe;return{total:m.total+(((S=P.summary)==null?void 0:S.total)||0),NORMAL:m.NORMAL+(((O=P.summary)==null?void 0:O.NORMAL)||0),WARNING:m.WARNING+(((Y=P.summary)==null?void 0:Y.WARNING)||0),CRITICAL:m.CRITICAL+(((pe=P.summary)==null?void 0:pe.CRITICAL)||0),OFFLINE:m.OFFLINE+(((Oe=P.summary)==null?void 0:Oe.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function at(m){const P=await Me.dispatchAuthorizedTask(e.token,m);return await Ge(e.token,y,m.machineId),P}async function pt(m,P){return(await Me.getApprovedPrinters(e.token,m,P)).printers||[]}async function Qe(m){const P=await Me.refreshMachineTelemetryNow(e.token,m);return await Ge(e.token,y,m),P}async function Ft(m){const P=await Me.updateMachineAgent(e.token,m);return await Ge(e.token,y,m),P}async function Ct(){p(m=>({...m,busy:!0,resultMsg:""}));try{const m=await Me.updateAllAgents(e.token);await Ge(e.token,y,be),p({open:!0,busy:!1,resultMsg:m.message||"Ordem de atualização enviada para todas as máquinas."})}catch(m){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${m.message}`})}}async function ct(m,P){const S=await Me.sendMachineMessage(e.token,m,P);return await Ge(e.token,y,m),S}const Tt=v.useCallback(async m=>{var S,O;if(!e.token||!m||((S=e.user)==null?void 0:S.role)!=="TECH_N1"&&((O=e.user)==null?void 0:O.role)!=="ADMIN_N2")return;const P=Number(m);D(Y=>Y.map(pe=>Number(pe.id)===P?{...pe,pending_messages_count:0}:pe)),Ee(Y=>Y!=null&&Y.machine&&Number(Y.machine.id)===P?{...Y,machine:{...Y.machine,pending_messages_count:0}}:Y);try{await Me.ackMachineMessages(e.token,P),Me.getUnits(e.token).then(Y=>x(Y.units||[])).catch(()=>{})}catch{}},[e.token,(fi=e.user)==null?void 0:fi.role]);async function Nn(m,{unitId:P,sectorId:S}){const O=await Me.updateMachineLocation(e.token,m,{unitId:P,sectorId:S}),Y=M==="MAP"?Number(P):y;return M==="MAP"&&F(Number(P)),await Ge(e.token,Y,m),O}async function cr(m,P){const S=await Me.revokeMachine(e.token,m,P,P?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Ge(e.token,y,be),S}const Xt=v.useCallback(()=>{Tn(!0);try{window.innerWidth<=1366&&At(!0)}catch{}},[]);v.useEffect(()=>{if(!sr)return;const m=P=>{P.key==="Escape"&&st(!1)};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[sr]);function ln(m){if(!m)return;const P=h.find(S=>Number(S.id)===Number(m.unit_id));if(m.unit_id&&F(Number(m.unit_id)),P&&Ko(P.sectors||[]).length>1){const S=(P.sectors||[]).find(O=>Number(O.id)===Number(m.sector_id));S&&setTimeout(()=>Ae(vr(S)),0)}V(Number(m.id)),Ie(null),xe("FOCUS"),Q("MAP"),Xt()}function bt(m){m&&(F(Number(m.id)),Or(ni(m)),V(null),Ie(null),_t("ALL"),Ee(null),xe("ISO"),Q("MAP"))}function Dt(m,P){!m||!P||(F(Number(m.id)),Or(ni(m)),V(Number(P.id)),I({machineId:Number(P.id),nonce:Date.now()}),Q("MESSAGES"))}const Er=v.useCallback(m=>{m&&(V(m.id),zn(m),Xt(),Ye.current!=="FIRST_PERSON"&&(Ie(null),xe("FOCUS")))},[zn,Xt]),xo=v.useCallback(m=>{m&&(V(m.id),zn(m),Xt(),Ye.current!=="FIRST_PERSON"&&(Ie(null),xe("FOCUS")),hn({tab:"CHAT",nonce:Date.now()}))},[zn,Xt]),ms=v.useCallback(m=>{var P;m&&(Ko(((P=Kn.current)==null?void 0:P.sectors)||[]).length>1&&Ae(vr(m)),Ie(Number(m.id)),xe("SECTOR"))},[]),Cr=v.useCallback(m=>{var P;m!=null&&m.id&&(Ie(Number(m.id)),Ko(((P=Kn.current)==null?void 0:P.sectors)||[]).length>1&&Ae(vr(m))),et(S=>S+1),xe("FIRST_PERSON")},[]),Wr=v.useCallback(()=>{Ie(null),xe("ISO")},[]),Kl=v.useCallback(()=>{Ye.current!=="FREE"&&Ye.current!=="FIRST_PERSON"&&xe("FREE")},[]);v.useEffect(()=>{if(M!=="MAP"||re!=="FIRST_PERSON")return;const m=P=>{var O;if(P.key!=="Escape")return;const S=(((O=document.activeElement)==null?void 0:O.tagName)||"").toUpperCase();S==="INPUT"||S==="TEXTAREA"||S==="SELECT"||Fr.open||d.open||(P.preventDefault(),Wr())};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[M,re,Fr.open,d.open,Wr]);async function Fs(m){await Me.deleteMachine(e.token,m),V(null),await Ge(e.token,y,null)}async function Ds(m){var O;const P=await Me.createUnit(e.token,m);Array.isArray(P.units)&&x(P.units);const S=((O=P.unit)==null?void 0:O.id)||y;if(P.unit&&Ot!=="ALL"){const Y=ni(P.unit);Y!==Ot&&Or(Y)}return F(S),V(null),Ie(null),Ee(null),xe("ISO"),await Ge(e.token,S,null),P}async function gs(m,P){const S=await Me.updateUnit(e.token,m,P);return Array.isArray(S.units)&&x(S.units),await Ge(e.token,y,be),S}const[Bs,pa]=v.useState(!1),fa=v.useMemo(()=>{const m=(Pe==null?void 0:Pe.sectors)||[];if(m.length<2)return{hasWarning:!1,reason:""};const P=Ko(m);for(const S of P){const O=m.filter(pe=>vr(pe)===S),Y=lg(O,S);if(Y.hasLayoutWarning)return{hasWarning:!0,reason:Y.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Pe]);async function ci(m){const P=await Me.applyCorporateTemplate(e.token,m);return Array.isArray(P.units)&&x(P.units),Ae("ALL"),Ie(null),xe("ISO"),await Ge(e.token,Number(m),null),P}async function Hs(m,P=null){pa(!0);try{const S=await Me.reorganizeUnitLayout(e.token,m,{floorLevel:P});return Array.isArray(S.units)&&x(S.units),Ie(null),re==="FIRST_PERSON"&&xe("ISO"),await Ge(e.token,Number(m),be),S}finally{pa(!1)}}async function ui(m,P){var pe;const S=await Me.deleteUnit(e.token,m,P),O=Array.isArray(S.units)?S.units:[];x(O);const Y=S.target_unit_id||((pe=O[0])==null?void 0:pe.id)||1;return F(Y),V(null),Ie(null),Ee(null),xe("ISO"),await Ge(e.token,Y,null),S}async function ha(m,P){var O;const S=await Me.createSector(e.token,m,P);return Array.isArray(S.units)&&x(S.units),(O=S.sector)!=null&&O.id&&(Ie(S.sector.id),xe("SECTOR")),await Ge(e.token,y,be),S}async function $r(m,P){const S=await Me.updateSector(e.token,m,P);return Array.isArray(S.units)&&x(S.units),await Ge(e.token,y,be),S}async function di(m,P){const S=await Me.deleteSector(e.token,m,P);return Array.isArray(S.units)&&x(S.units),Number(oe)===Number(m)&&(Ie(null),xe("ISO")),await Ge(e.token,y,be),S}return e.checking?r.jsxs(kl,{theme:ge,children:[r.jsx(Nl,{}),r.jsx(pd,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(kl,{theme:ge,children:[r.jsx(Nl,{}),r.jsx(y1,{onAuthenticated:go,sessionNotice:i})]}):r.jsxs(kl,{theme:ge,children:[r.jsx(Nl,{}),M==="MAP"&&r.jsx(v.Suspense,{fallback:r.jsx(pd,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(ov,{activeUnit:Pe,machines:Yt,networkDevices:Qt,selectedMachine:an,selectedNetworkDeviceId:rn,selectedSector:Nr,activeFloor:ve,activeFilter:Be,nowTimestamp:me,cameraMode:re,fpEntryNonce:z,qualityMode:jt,sceneLayers:ps,onUserOrbit:Kl,onSelectMachine:Er,onSelectNetworkDevice:m=>W((m==null?void 0:m.id)||null),onOpenMachineChat:xo,onSelectSector:ms,onEnterSector:Cr,onExitToOverview:Wr})}),r.jsxs(pv,{children:[r.jsxs(fv,{children:[r.jsxs(om,{children:[r.jsx(zl,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":M==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(Uu,{className:"brand-dot-inline",$color:fe?ge.colors.status.NORMAL:ge.colors.status.WARNING,title:fe?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(Uu,{$color:fe?ge.colors.status.NORMAL:ge.colors.status.WARNING}),r.jsx("span",{children:fe?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(oo,{"aria-hidden":"true"}),r.jsxs(hv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(Yo,{type:"button",$active:M==="NETWORK","aria-current":M==="NETWORK"?"page":void 0,onClick:()=>Q("NETWORK"),children:[r.jsx(ti,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Yo,{type:"button",$active:M==="MAP","aria-current":M==="MAP"?"page":void 0,onClick:()=>Q("MAP"),children:[r.jsx(Ru,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Yo,{type:"button",$active:M==="MESSAGES","aria-current":M==="MESSAGES"?"page":void 0,onClick:()=>Q("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(ao,{size:13}),r.jsx("span",{children:"Mensagens"}),ue>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:ue})]}),r.jsxs(Yo,{type:"button",$active:M==="INVENTORY","aria-current":M==="INVENTORY"?"page":void 0,onClick:()=>Q("INVENTORY"),children:[r.jsx(Au,{size:13}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Yo,{type:"button",$active:M==="MONITORING","aria-current":M==="MONITORING"?"page":void 0,onClick:()=>Q("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(bh,{size:13}),r.jsx("span",{children:"Monitoramento"}),_>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:_})]}),r.jsxs(Yo,{type:"button",$active:M==="SETTINGS","aria-current":M==="SETTINGS"?"page":void 0,onClick:()=>Q("SETTINGS"),children:[r.jsx(vh,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),M==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(oo,{"aria-hidden":"true"}),r.jsxs(xv,{"aria-label":"Unidades de Saúde",children:[r.jsx(Ub,{units:h,selectedUnitId:y,neighborhoodFilter:Ot,onNeighborhoodFilterChange:Or,onSelectUnit:m=>{F(m),V(null),Ie(null),_t("ALL"),Ee(null),xe("ISO")}}),Gn&&r.jsxs(yv,{children:[r.jsx(Yi,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>ar("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(Iu,{size:14})}),Pe&&r.jsx(Yi,{type:"button",$iconOnly:!0,onClick:()=>ar("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(Rl,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(bv,{children:[r.jsxs(Yi,{type:"button",onClick:kr,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(xh,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((cn=e.user)==null?void 0:cn.role)==="ADMIN_N2"&&r.jsxs(Yi,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(ud,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(oo,{"aria-hidden":"true"}),r.jsxs(kv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:sm(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:dd(e.user.name)}),r.jsx("span",{className:"u-role",children:rm[e.user.role]||e.user.role})]}),r.jsx(Xi,{type:"button",$danger:!0,onClick:()=>kn(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(yh,{size:14})})]})]}),r.jsxs(vv,{type:"button","data-mobile-menu-btn":"true",$dotColor:_>0?"#C81E1E":"#0F766E",onClick:()=>st(!0),"aria-label":"Abrir menu de navegação","aria-expanded":sr,children:[r.jsx(jh,{size:19}),(_>0||ue>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),M==="MAP"?r.jsxs(Nv,{children:[r.jsxs(_v,{children:[r.jsxs($v,{children:[r.jsx(Tv,{children:it?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:ge.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:ge.colors.textSecondary,padding:"0 8px"},children:`3D · ${re}`}),r.jsxs(Hn,{type:"button",onClick:()=>Pn(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(Al,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(Hn,{type:"button",$active:re==="ISO",onClick:()=>{Ie(null),xe("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(Hn,{type:"button",$active:re==="TOP",onClick:()=>xe("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(Hn,{type:"button",$active:re==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(re==="FIRST_PERSON")Wr();else{const m=Nr||((Pe==null?void 0:Pe.sectors)||[]).find(P=>Number(P.id)===Number(an==null?void 0:an.sector_id))||((Pe==null?void 0:Pe.sectors)||[])[0]||null;Cr(m)}},title:re==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Sh,{size:13}),r.jsx("span",{children:re==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(Hn,{type:"button",$active:re==="FOCUS",onClick:()=>xe("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(Hn,{type:"button",$active:re==="ORBIT",onClick:()=>xe(m=>m==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),hs&&r.jsxs(r.Fragment,{children:[r.jsx(oo,{"aria-hidden":"true"}),r.jsxs(Hn,{type:"button","data-floor-btn":"ALL",$active:ve==="ALL",onClick:()=>{Ae("ALL"),Ie(null),(re==="FIRST_PERSON"||re==="SECTOR")&&xe("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",qn.length,")"]}),qn.map(m=>r.jsxs(Hn,{type:"button","data-floor-btn":String(m),$active:Number(ve)===m,onClick:()=>{Ae(m),Ie(null),(re==="FIRST_PERSON"||re==="SECTOR")&&xe("ISO")},title:`Exibir ${m}º andar em corte aberto`,children:[m,"º Andar"]},`fl-btn-${m}`))]}),r.jsx(oo,{"aria-hidden":"true"}),r.jsxs(Hn,{type:"button",$active:ps.furniture,onClick:()=>Br("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(Wy,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(Hn,{type:"button",$active:ps.labels,onClick:()=>Br("labels"),title:"Alternar rótulos das estações",children:[r.jsx(Vy,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsxs(Hn,{type:"button","data-quality-toggle":"true",$active:jt==="HIGH",onClick:()=>{Ve(m=>{const P=m==="HIGH"?"BALANCED":m==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",P)}catch{}return P})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(tg,{size:13}),r.jsx("span",{children:jt==="HIGH"?"Realista":jt==="BALANCED"?"Equilibrado":"Fluido"})]}),((Vr=e.user)==null?void 0:Vr.role)==="ADMIN_N2"&&Pe&&fa.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(oo,{"aria-hidden":"true"}),r.jsxs(Hn,{type:"button","data-reorganize-layout":"true",disabled:Bs,onClick:()=>Hs(Pe.id),title:`${fa.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(fo,{size:13}),r.jsx("span",{children:Bs?"Organizando...":"Organizar corredores"})]})]}),r.jsx(oo,{"aria-hidden":"true"}),r.jsx(Hn,{type:"button",onClick:()=>Pn(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(Al,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!it||Be!=="ALL")&&r.jsxs(Iv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[v1.filter(m=>m.id!=="IDLE"||Te.supportsIdleCount>0||Te.idle>0).map(m=>{const P={ALL:Te.total,ONLINE:Te.online,WARNING:Te.warning,CRITICAL:Te.critical,OFFLINE:Te.offline,OFFLINE_24H:Te.offline24h,IDLE:Te.idle,MESSAGES:Te.withMessages},S={ALL:{dot:ge.colors.textSecondary,tone:ge.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:St.NORMAL.accent,tone:St.NORMAL.text,bg:St.NORMAL.pillBg},WARNING:{dot:St.WARNING.accent,tone:St.WARNING.text,bg:St.WARNING.pillBg},CRITICAL:{dot:St.CRITICAL.accent,tone:St.CRITICAL.text,bg:St.CRITICAL.pillBg},OFFLINE:{dot:St.OFFLINE.accent,tone:St.OFFLINE.text,bg:St.OFFLINE.pillBg},OFFLINE_24H:{dot:St.OFFLINE_24H.accent,tone:St.OFFLINE_24H.text,bg:St.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:na,tone:na,bg:"rgba(15, 118, 110, 0.12)"}},O=S[m.id]||S.ALL,Y=P[m.id]??0,pe=Be===m.id;return r.jsxs(Rv,{type:"button","data-map-filter":m.id,$active:pe,$zero:Y===0&&m.id!=="ALL",$dot:O.dot,$tone:O.tone,$activeBg:O.bg,"aria-pressed":pe,onClick:()=>_t(Oe=>Oe===m.id&&m.id!=="ALL"?"ALL":m.id),children:[m.id==="MESSAGES"?r.jsx(ao,{size:11}):m.id==="OFFLINE_24H"?r.jsx(Ls,{size:11}):m.id==="IDLE"?r.jsx(wh,{size:11}):m.id==="CRITICAL"?r.jsx(Qy,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:m.label}),r.jsx("span",{className:"f-cnt",children:Y})]},m.id)}),Be!=="ALL"&&r.jsxs(qu,{type:"button",onClick:()=>_t("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(gh,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(Pv,{children:[(()=>{const P=[...Yt.map(O=>({machine:O,info:Ku(O,ir)})).filter(({info:O})=>O.isInactive24h).filter(({machine:O})=>!L.some(Y=>Number(Y.machine_id)===Number(O.id)&&Y.metric_name==="INACTIVITY_24H"&&Y.status!=="RESOLVED")).map(({machine:O,info:Y})=>({id:`live-inact-${O.id}`,machine_id:O.id,hostname:O.hostname,unit_name:O.unit_name||(Pe==null?void 0:Pe.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:Y.mode==="OFFLINE"?`Sem comunicação há ${Qo(Y.seconds)} (>24h).`:`Ligado sem interação há ${Qo(Y.seconds)} (>24h).`})),...L],S=P.filter(O=>O.status!=="RESOLVED").length;return or?r.jsxs(Mv,{type:"button",onClick:()=>At(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(Gy,{size:15}),r.jsx("span",{children:"Painel"}),S>0&&r.jsx("span",{className:"alert-pill",children:S})]}):r.jsxs(zv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(Vu,{children:[r.jsxs(Gu,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${qe.total} PCs`,children:[Te.total," PCs"]}),r.jsx(Xi,{type:"button",onClick:()=>At(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(Id,{size:14})})]})]}),r.jsxs(Lv,{children:[r.jsxs(yl,{$color:ge.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:Te.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(yl,{$color:ge.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:Te.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(yl,{$color:ge.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:Te.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(yl,{$color:ge.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:Te.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(Te.offline24h>0||Te.totalPendingMessages>0||Te.idle>0)&&r.jsxs(Av,{children:[Te.offline24h>0&&r.jsxs(Wu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>_t(O=>O==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(Ls,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:Te.offline24h})]})]}),Te.totalPendingMessages>0&&r.jsxs(Wu,{type:"button",$color:na,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>_t(O=>O==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(ao,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:Te.totalPendingMessages})]})]}),Te.idle>0&&r.jsxs(Wu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>_t(O=>O==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(wh,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:Te.idle})]})]})]})]}),r.jsxs(Vu,{children:[r.jsxs(Gu,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Pe==null?void 0:Pe.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[oe&&r.jsxs(qu,{type:"button",onClick:()=>{Ie(null),xe("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(gh,{size:12}),r.jsx("span",{children:"Geral"})]}),Gn&&Pe&&r.jsxs(qu,{type:"button",onClick:()=>ar("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(Iu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Pe==null?void 0:Pe.sectors)||[]).length===0?r.jsxs(im,{children:["Nenhum setor cadastrado."," ",Gn&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(Ov,{children:(hs?qn:[null]).map(O=>{const Y=O===null?(Pe==null?void 0:Pe.sectors)||[]:((Pe==null?void 0:Pe.sectors)||[]).filter(pe=>vr(pe)===O);return r.jsxs(Wt.Fragment,{children:[O!==null&&r.jsxs("button",{type:"button",onClick:()=>{Ae(O),Ie(null),xe("ISO")},style:{border:"none",background:Number(ve)===O?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(ve)===O?ge.colors.brandPrimary:ge.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:O>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:O===1?"1º Andar (Térreo)":`${O}º Andar`}),r.jsxs("span",{children:[Y.length," salas"]})]}),Y.map(pe=>{const Oe=Yt.filter(ut=>Number(ut.sector_id)===Number(pe.id)),Ln=oe===pe.id;return r.jsxs(Fv,{$selected:Ln,onClick:()=>{Ln?(Ie(null),xe("ISO")):(hs&&Ae(vr(pe)),Ie(pe.id),xe("SECTOR"))},title:`Filtrar e aproximar no setor ${ye(pe.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:ye(pe.name)}),r.jsx("div",{className:"s-code",children:pe.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:Oe.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(Xi,{type:"button",title:`Entrar em ${ye(pe.name)} (1ª pessoa)`,"aria-label":`Entrar em ${ye(pe.name)} em primeira pessoa`,onClick:ut=>{ut.stopPropagation(),Cr(pe)},children:r.jsx(Sh,{size:13})}),Gn&&r.jsxs(r.Fragment,{children:[r.jsx(Xi,{type:"button",title:`Editar setor ${ye(pe.name)}`,"aria-label":`Editar setor ${ye(pe.name)}`,onClick:ut=>{ut.stopPropagation(),ar("EDIT_SECTOR",pe)},children:r.jsx(Rl,{size:13})}),r.jsx(Xi,{type:"button",$danger:!0,title:`Excluir setor ${ye(pe.name)}`,"aria-label":`Excluir setor ${ye(pe.name)}`,onClick:ut=>{ut.stopPropagation(),ar("DELETE_SECTOR",pe)},children:r.jsx(Ll,{size:13})})]})]})]})]},pe.id)})]},`rail-fl-${O??"all"}`)})})]}),r.jsxs(Vu,{children:[r.jsxs(Gu,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[S," ",S===1?"ativo":"ativos"]})]}),P.length===0?r.jsx(im,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):P.slice(0,5).map(O=>r.jsxs(Dv,{type:"button",$severity:O.severity,$clickable:!!O.machine_id,onClick:()=>{O.machine_id&&(V(Number(O.machine_id)),xe("FOCUS"),Xt())},title:O.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:ye(O.hostname||`PC #${O.machine_id}`)}),r.jsx("span",{className:"a-tag",children:O.metric_name==="INACTIVITY_24H"&&O.status!=="RESOLVED"?"Inativo >24h":O.status||O.severity})]}),r.jsx("div",{className:"a-msg",children:ye(O.message)}),r.jsxs("div",{className:"a-meta",children:[ye(O.unit_name||""),O.external_ticket_id?` · #${O.external_ticket_id}`:""]})]},O.id||O.incident_key))]})]})})(),!An&&(Re==null?void 0:Re.machine)&&r.jsxs(Cv,{type:"button","data-drawer-reopen":"true",onClick:()=>Xt(),title:`Abrir inspetor de ${ye(Re.machine.hostname)}`,children:[r.jsx(ia,{size:14}),r.jsx("span",{children:ye(Re.machine.hostname)})]})]}),r.jsxs(Bv,{children:[r.jsxs(Hv,{type:"button",$collapsed:sn,onClick:()=>ls(m=>!m),"aria-expanded":!sn,"aria-controls":"rmm-bottom-dock","aria-label":sn?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(Al,{size:13})}),r.jsx("span",{children:sn?`${Yt.length} ${Yt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(Uv,{id:"rmm-bottom-dock",$collapsed:sn,"aria-hidden":sn,children:[r.jsxs(Wv,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:ye((Pe==null?void 0:Pe.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[Je.length," de ",Yt.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(Xm,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:se,onChange:m=>Lr(m.target.value)})]})]}),Je.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:ge.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),r.jsx("button",{type:"button",onClick:kr,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:ge.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),Je.map(m=>{const P=ge.colors.status[m.health_status]||ge.colors.status.NORMAL,S=(an==null?void 0:an.id)===m.id,O=Math.min(100,Math.max(0,Number(m.cpu_usage_pct||0))),Y=Math.min(100,Math.max(0,Number(m.ram_usage_pct||0))),pe=Math.min(100,Math.max(0,Number(m.disk_usage_pct||0))),Oe=Math.max(0,Math.floor(Number(m.idle_seconds||0))),Ln=kd(m.agent_version,"2.3.0"),ut=Ku(m,ir),On=m.last_seen_at?Math.max(0,Math.floor((ir-new Date(m.last_seen_at).getTime())/1e3)):0,vo=ut.isInactive24h?`Inativo >24h (${Qo(ut.seconds)})`:m.health_status==="OFFLINE"?`Desligado há ${Qo(On)}`:Ln?`Ativo (${m.agent_version||"2.2.0"})`:Oe<180?`Em uso (${Qo(Oe)})`:`Ocioso há ${Qo(Oe)}`,wo=ut.isInactive24h?ge.colors.status.CRITICAL:m.health_status==="OFFLINE"?ge.colors.status.OFFLINE:Oe<180?ge.colors.status.NORMAL:ge.colors.status.WARNING,Gs=m.health_status==="NORMAL"?"Online":m.health_status==="WARNING"?"Atenção":m.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(Vv,{type:"button",$selected:S,$inact:ut.isInactive24h,$prnOk:!!m.spooler_running,onClick:()=>{V(m.id),zn(m),xe("FOCUS"),Xt()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(Uu,{$color:P}),m.sector_code]}),r.jsx("span",{children:Gs})]}),r.jsxs("div",{className:"n-host",children:[r.jsx("span",{children:m.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(m.pending_messages_count||0)>0&&r.jsxs("span",{title:`${m.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:na,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(ao,{size:10}),m.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:m.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(zs,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",O.toFixed(0),"% · RAM ",Y.toFixed(0),"% · ",m.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:wo},children:[ut.isInactive24h&&r.jsx(fo,{size:12}),r.jsx("span",{children:vo})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${O.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${O}%`,background:ge.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${Y.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${Y}%`,background:ge.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${pe.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${pe}%`,background:ge.colors.status.OFFLINE}})})]})]},m.id)})]})]})]}),(!or||An&&Re)&&r.jsx(Ev,{onClick:()=>{At(!0),Tn(!1)},"aria-hidden":"true"}),An&&Re&&r.jsx(cb,{token:e.token,diagnostics:Re,units:h,chatMessages:R,taskCatalog:q,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:Sr,policySyncNonce:Vt,remoteSyncNonce:Xe,energySyncNonce:Kt,onManageMachinePolicies:m=>{gt("POLICIES"),zr(m||null),Q("SETTINGS")},onOpenRemoteSettings:()=>{gt("REMOTE"),Q("SETTINGS")},onOpenMachineAudit:((yo=e.user)==null?void 0:yo.role)==="ADMIN_N2"?m=>{m!=null&&m.id&&(as({machineId:Number(m.id),hostname:m.hostname||"",ipAddress:m.ip_address||"",unitName:m.unit_name||"",sectorName:m.sector_name||"",nonce:Date.now()}),Q("MONITORING"))}:null,onDispatchTask:at,onLoadPrinters:pt,onRefreshTelemetryNow:Qe,onUpdateMachineAgent:Ft,onSendMessage:ct,onAckMessages:Tt,onUpdateLocation:Nn,onDeleteMachine:Fs,onFocusCamera:()=>xe("FOCUS"),onClose:()=>Tn(!1)})]}):r.jsx(mv,{$lockScroll:M==="MESSAGES",children:r.jsxs(v.Suspense,{fallback:r.jsx(gv,{children:"Carregando módulo..."}),children:[M==="NETWORK"&&r.jsx(uv,{units:h,allMachines:C,networkDevices:ot,energyByUnit:xn,nowTimestamp:ir,socketConnected:fe,onOpenUnitInMap:bt,onOpenMachineChatInMap:Dt,onRefreshFleet:()=>Ge(e.token,y,be)}),M==="MESSAGES"&&r.jsx(dv,{token:e.token,currentUser:e.user,units:h,allMachines:C,alerts:L,nowTimestamp:ir,targetMachineRequest:E,latestMessageEvent:ce,latestAckEvent:he,latestDeliveredEvent:Se,latestTaskEvent:Fe,onOpenMachineInMap:ln,onRefreshUnits:()=>Me.getUnits(e.token).then(m=>x(m.units||[])).catch(()=>{})}),M==="INVENTORY"&&r.jsx(av,{token:e.token,units:h,allMachines:C,networkDevices:ot,networkSyncNonce:Et,latestDiscoveryEvent:Wn,currentUser:e.user,latestAgentVersion:(ne==null?void 0:ne.latest_version)||"2.10.0-native-exe",onOpenMachineInMap:ln,onOpenUnitInMap:(m,P)=>{const S=h.find(O=>Number(O.id)===Number(m));S&&bt(S),P&&W(P)},onUpdateLocation:Nn,onRevokeMachine:cr,onRefreshFleet:()=>Ge(e.token,y,be)}),M==="MONITORING"&&r.jsx(lv,{token:e.token,units:h,allMachines:C,alerts:L,networkAlerts:mn,currentUser:e.user,latestAuditEvent:H,auditTargetRequest:mo,onConsumeAuditTarget:()=>as(null),energySyncNonce:Kt,unseenAlertsCount:_,onMarkAlertsSeen:K,onOpenMachineInMap:ln,onOpenEnergySettings:()=>{jn("TARIFF"),gt("ENERGY"),Q("SETTINGS")},onOpenPowerSchedules:()=>{jn("SHUTDOWN"),gt("ENERGY"),Q("SETTINGS")},onRefreshFleet:()=>Ge(e.token,y,be)}),M==="SETTINGS"&&r.jsx(cv,{token:e.token,currentUser:e.user,units:h,allMachines:C,agentInfo:ne,onDownloadAgent:kr,onRevokeMachine:cr,initialSection:nt,energyInitialSubTab:Un,policySyncNonce:Vt,remoteSyncNonce:Xe,powerSyncNonce:Ue,policyTargetMachine:yt,onClearPolicyTarget:()=>zr(null)})]})}),r.jsxs(jv,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(Qi,{type:"button",$active:M==="NETWORK",onClick:()=>{st(!1),Q("NETWORK")},children:[r.jsx(ti,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Qi,{type:"button",$active:M==="MAP",onClick:()=>{st(!1),Q("MAP")},children:[r.jsx(Ru,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Qi,{type:"button",$active:M==="MESSAGES",$badgeTone:"msg",onClick:()=>{st(!1),Q("MESSAGES")},children:[r.jsx(ao,{size:18}),r.jsx("span",{children:"Mensagens"}),ue>0&&r.jsx("span",{className:"b-badge",children:ue>99?"99+":ue})]}),r.jsxs(Qi,{type:"button",$active:M==="INVENTORY",onClick:()=>{st(!1),Q("INVENTORY")},children:[r.jsx(Au,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Qi,{type:"button",$active:M==="MONITORING"||M==="SETTINGS"||sr,onClick:()=>st(m=>!m),children:[r.jsx(jh,{size:18}),r.jsx("span",{children:"Mais"}),_>0&&r.jsx("span",{className:"b-badge",children:_>99?"99+":_})]})]}),sr&&r.jsx(wv,{"data-mobile-nav-backdrop":"true",onClick:()=>st(!1),children:r.jsxs(Sv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:m=>m.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(om,{children:[r.jsx(zl,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:ge.colors.textSecondary},children:fe?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(Yi,{type:"button",$iconOnly:!0,onClick:()=>st(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(os,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:sm(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:dd(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[rm[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(xr,{type:"button",$active:M==="NETWORK",onClick:()=>{Q("NETWORK"),st(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ti,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(xr,{type:"button",$active:M==="MAP",onClick:()=>{Q("MAP"),st(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Ru,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(xr,{type:"button",$active:M==="MESSAGES",onClick:()=>{Q("MESSAGES"),st(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(ao,{size:17}),r.jsx("span",{children:"Mensagens"})]}),ue>0&&r.jsx("span",{className:"item-badge msg",children:ue})]}),r.jsx(xr,{type:"button",$active:M==="INVENTORY",onClick:()=>{Q("INVENTORY"),st(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Au,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(xr,{type:"button",$active:M==="MONITORING",onClick:()=>{Q("MONITORING"),st(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(bh,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),_>0&&r.jsx("span",{className:"item-badge",children:_})]}),r.jsx(xr,{type:"button",$active:M==="SETTINGS",onClick:()=>{Q("SETTINGS"),st(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(vh,{size:17}),r.jsx("span",{children:"Configurações"})]})}),Gn&&M==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(xr,{type:"button",onClick:()=>{st(!1),ar("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Iu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Pe&&r.jsx(xr,{type:"button",onClick:()=>{st(!1),ar("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Rl,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[r.jsx(xr,{type:"button",onClick:()=>{st(!1),kr()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(xh,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((xs=e.user)==null?void 0:xs.role)==="ADMIN_N2"&&r.jsx(xr,{type:"button",onClick:()=>{st(!1),p({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ud,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(xr,{type:"button",$danger:!0,onClick:()=>{st(!1),kn("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(yh,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(nv,{isOpen:Fr.isOpen,initialMode:Fr.mode,units:h,activeUnit:Pe,targetSector:Fr.targetSector,machines:Yt,onClose:Dr,onCreateUnit:Ds,onUpdateUnit:gs,onDeleteUnit:ui,onCreateSector:ha,onUpdateSector:$r,onDeleteSector:di,onApplyCorporateTemplate:((ma=e.user)==null?void 0:ma.role)==="ADMIN_N2"?ci:null,onReorganizeUnitLayout:((bo=e.user)==null?void 0:bo.role)==="ADMIN_N2"?Hs:null,defaultFloorLevel:ve!=="ALL"?Number(ve):1}),rn&&M==="MAP"&&r.jsx(Cb,{token:e.token,deviceId:rn,currentUser:e.user,syncNonce:Et,onClose:()=>W(null),onDeletedDevice:()=>{W(null),Ge(e.token,y,be)},onUpdatedDevice:()=>Ge(e.token,y,be),onOpenProbeMachine:m=>{W(null);const P=C.find(S=>Number(S.id)===Number(m));P&&ln(P)}}),d.open&&r.jsx(Gv,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(qv,{onClick:m=>m.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[qe.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&r.jsx("div",{className:"modal-result",children:d.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(Yv,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&r.jsx(Kv,{type:"button",disabled:d.busy,onClick:Ct,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}Mx.createRoot(document.getElementById("root")).render(r.jsx(Wt.StrictMode,{children:r.jsx(Qv,{})}));export{Wy as $,Me as A,Xm as B,Hh as C,og as D,Ol as E,sv as F,eg as G,vh as H,wh as I,Iu as J,Uh as K,ub as L,na as M,Dl as N,Cb as O,os as P,tr as Q,Wt as R,aw as S,ni as T,Zo as U,uo as V,rv as W,kd as X,_h as Y,xh as Z,Zv as _,rg as a,Jo as a0,Rl as a1,Fl as a2,Yy as a3,gl as a4,ti as a5,ia as a6,zs as a7,Rd as a8,Au as a9,tw as aa,Ll as ab,Jm as ac,Bi as ad,Hy as ae,ew as af,Ky as ag,Jv as ah,Zm as ai,Id as aj,cd as ak,j1 as al,zl as am,St as an,nw as ao,rw as ap,sw as aq,ow as ar,ge as as,Ru as at,iw as au,Jy as av,Uy as aw,Pu as ax,tg as ay,vr as b,cw as c,sg as d,ao as e,ye as f,ig as g,N as h,lw as i,r as j,Qy as k,fo as l,Ls as m,Ts as n,Xy as o,Ko as p,lg as q,v as r,dw as s,Sh as t,gh as u,uw as v,S1 as w,Mx as x,hd as y,_x as z};
