const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-C1aNcPg3.js","assets/assetLoader-BLPILaAf.js","assets/ModelShowcase-D_yojf8A.js","assets/MonitoringAuditView-CahoH8Ot.js","assets/RemoteRecordingPlayerModal-BZ7Zz_Ej.js","assets/SettingsView-BUDOviQn.js"])))=>i.map(i=>d[i]);
var Px=Object.defineProperty;var Mx=(e,s,i)=>s in e?Px(e,s,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[s]=i;var yh=(e,s,i)=>Mx(e,typeof s!="symbol"?s+"":s,i);(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))l(u);new MutationObserver(u=>{for(const p of u)if(p.type==="childList")for(const m of p.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function i(u){const p={};return u.integrity&&(p.integrity=u.integrity),u.referrerPolicy&&(p.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?p.credentials="include":u.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(u){if(u.ep)return;u.ep=!0;const p=i(u);fetch(u.href,p)}})();function zx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var eu={exports:{}},ra={},tu={exports:{}},Xe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bh;function Lx(){if(bh)return Xe;bh=1;var e=Symbol.for("react.element"),s=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),m=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),W=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),T=Symbol.iterator;function F(g){return g===null||typeof g!="object"?null:(g=T&&g[T]||g["@@iterator"],typeof g=="function"?g:null)}var X={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ie=Object.assign,ae={};function q(g,U,Se){this.props=g,this.context=U,this.refs=ae,this.updater=Se||X}q.prototype.isReactComponent={},q.prototype.setState=function(g,U){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,U,"setState")},q.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function Y(){}Y.prototype=q.prototype;function k(g,U,Se){this.props=g,this.context=U,this.refs=ae,this.updater=Se||X}var E=k.prototype=new Y;E.constructor=k,ie(E,q.prototype),E.isPureReactComponent=!0;var fe=Array.isArray,ne=Object.prototype.hasOwnProperty,ge={current:null},Z={key:!0,ref:!0,__self:!0,__source:!0};function me(g,U,Se){var he,Le={},ve=null,Q=null;if(U!=null)for(he in U.ref!==void 0&&(Q=U.ref),U.key!==void 0&&(ve=""+U.key),U)ne.call(U,he)&&!Z.hasOwnProperty(he)&&(Le[he]=U[he]);var de=arguments.length-2;if(de===1)Le.children=Se;else if(1<de){for(var Te=Array(de),Ve=0;Ve<de;Ve++)Te[Ve]=arguments[Ve+2];Le.children=Te}if(g&&g.defaultProps)for(he in de=g.defaultProps,de)Le[he]===void 0&&(Le[he]=de[he]);return{$$typeof:e,type:g,key:ve,ref:Q,props:Le,_owner:ge.current}}function I(g,U){return{$$typeof:e,type:g.type,key:U,ref:g.ref,props:g.props,_owner:g._owner}}function Ue(g){return typeof g=="object"&&g!==null&&g.$$typeof===e}function ye(g){var U={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(Se){return U[Se]})}var ke=/\/+/g;function J(g,U){return typeof g=="object"&&g!==null&&g.key!=null?ye(""+g.key):U.toString(36)}function Me(g,U,Se,he,Le){var ve=typeof g;(ve==="undefined"||ve==="boolean")&&(g=null);var Q=!1;if(g===null)Q=!0;else switch(ve){case"string":case"number":Q=!0;break;case"object":switch(g.$$typeof){case e:case s:Q=!0}}if(Q)return Q=g,Le=Le(Q),g=he===""?"."+J(Q,0):he,fe(Le)?(Se="",g!=null&&(Se=g.replace(ke,"$&/")+"/"),Me(Le,U,Se,"",function(Ve){return Ve})):Le!=null&&(Ue(Le)&&(Le=I(Le,Se+(!Le.key||Q&&Q.key===Le.key?"":(""+Le.key).replace(ke,"$&/")+"/")+g)),U.push(Le)),1;if(Q=0,he=he===""?".":he+":",fe(g))for(var de=0;de<g.length;de++){ve=g[de];var Te=he+J(ve,de);Q+=Me(ve,U,Se,Te,Le)}else if(Te=F(g),typeof Te=="function")for(g=Te.call(g),de=0;!(ve=g.next()).done;)ve=ve.value,Te=he+J(ve,de++),Q+=Me(ve,U,Se,Te,Le);else if(ve==="object")throw U=String(g),Error("Objects are not valid as a React child (found: "+(U==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":U)+"). If you meant to render a collection of children, use an array instead.");return Q}function ze(g,U,Se){if(g==null)return g;var he=[],Le=0;return Me(g,he,"","",function(ve){return U.call(Se,ve,Le++)}),he}function P(g){if(g._status===-1){var U=g._result;U=U(),U.then(function(Se){(g._status===0||g._status===-1)&&(g._status=1,g._result=Se)},function(Se){(g._status===0||g._status===-1)&&(g._status=2,g._result=Se)}),g._status===-1&&(g._status=0,g._result=U)}if(g._status===1)return g._result.default;throw g._result}var be={current:null},A={transition:null},H={ReactCurrentDispatcher:be,ReactCurrentBatchConfig:A,ReactCurrentOwner:ge};function L(){throw Error("act(...) is not supported in production builds of React.")}return Xe.Children={map:ze,forEach:function(g,U,Se){ze(g,function(){U.apply(this,arguments)},Se)},count:function(g){var U=0;return ze(g,function(){U++}),U},toArray:function(g){return ze(g,function(U){return U})||[]},only:function(g){if(!Ue(g))throw Error("React.Children.only expected to receive a single React element child.");return g}},Xe.Component=q,Xe.Fragment=i,Xe.Profiler=u,Xe.PureComponent=k,Xe.StrictMode=l,Xe.Suspense=y,Xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=H,Xe.act=L,Xe.cloneElement=function(g,U,Se){if(g==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+g+".");var he=ie({},g.props),Le=g.key,ve=g.ref,Q=g._owner;if(U!=null){if(U.ref!==void 0&&(ve=U.ref,Q=ge.current),U.key!==void 0&&(Le=""+U.key),g.type&&g.type.defaultProps)var de=g.type.defaultProps;for(Te in U)ne.call(U,Te)&&!Z.hasOwnProperty(Te)&&(he[Te]=U[Te]===void 0&&de!==void 0?de[Te]:U[Te])}var Te=arguments.length-2;if(Te===1)he.children=Se;else if(1<Te){de=Array(Te);for(var Ve=0;Ve<Te;Ve++)de[Ve]=arguments[Ve+2];he.children=de}return{$$typeof:e,type:g.type,key:Le,ref:ve,props:he,_owner:Q}},Xe.createContext=function(g){return g={$$typeof:m,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},g.Provider={$$typeof:p,_context:g},g.Consumer=g},Xe.createElement=me,Xe.createFactory=function(g){var U=me.bind(null,g);return U.type=g,U},Xe.createRef=function(){return{current:null}},Xe.forwardRef=function(g){return{$$typeof:x,render:g}},Xe.isValidElement=Ue,Xe.lazy=function(g){return{$$typeof:C,_payload:{_status:-1,_result:g},_init:P}},Xe.memo=function(g,U){return{$$typeof:W,type:g,compare:U===void 0?null:U}},Xe.startTransition=function(g){var U=A.transition;A.transition={};try{g()}finally{A.transition=U}},Xe.unstable_act=L,Xe.useCallback=function(g,U){return be.current.useCallback(g,U)},Xe.useContext=function(g){return be.current.useContext(g)},Xe.useDebugValue=function(){},Xe.useDeferredValue=function(g){return be.current.useDeferredValue(g)},Xe.useEffect=function(g,U){return be.current.useEffect(g,U)},Xe.useId=function(){return be.current.useId()},Xe.useImperativeHandle=function(g,U,Se){return be.current.useImperativeHandle(g,U,Se)},Xe.useInsertionEffect=function(g,U){return be.current.useInsertionEffect(g,U)},Xe.useLayoutEffect=function(g,U){return be.current.useLayoutEffect(g,U)},Xe.useMemo=function(g,U){return be.current.useMemo(g,U)},Xe.useReducer=function(g,U,Se){return be.current.useReducer(g,U,Se)},Xe.useRef=function(g){return be.current.useRef(g)},Xe.useState=function(g){return be.current.useState(g)},Xe.useSyncExternalStore=function(g,U,Se){return be.current.useSyncExternalStore(g,U,Se)},Xe.useTransition=function(){return be.current.useTransition()},Xe.version="18.3.1",Xe}var vh;function Zu(){return vh||(vh=1,tu.exports=Lx()),tu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wh;function Ox(){if(wh)return ra;wh=1;var e=Zu(),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,u=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function m(x,y,W){var C,T={},F=null,X=null;W!==void 0&&(F=""+W),y.key!==void 0&&(F=""+y.key),y.ref!==void 0&&(X=y.ref);for(C in y)l.call(y,C)&&!p.hasOwnProperty(C)&&(T[C]=y[C]);if(x&&x.defaultProps)for(C in y=x.defaultProps,y)T[C]===void 0&&(T[C]=y[C]);return{$$typeof:s,type:x,key:F,ref:X,props:T,_owner:u.current}}return ra.Fragment=i,ra.jsx=m,ra.jsxs=m,ra}var Sh;function Fx(){return Sh||(Sh=1,eu.exports=Ox()),eu.exports}var r=Fx(),w=Zu();const Xt=zx(w);var Hl={},nu={exports:{}},zn={},ru={exports:{}},su={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jh;function Dx(){return jh||(jh=1,(function(e){function s(A,H){var L=A.length;A.push(H);e:for(;0<L;){var g=L-1>>>1,U=A[g];if(0<u(U,H))A[g]=H,A[L]=U,L=g;else break e}}function i(A){return A.length===0?null:A[0]}function l(A){if(A.length===0)return null;var H=A[0],L=A.pop();if(L!==H){A[0]=L;e:for(var g=0,U=A.length,Se=U>>>1;g<Se;){var he=2*(g+1)-1,Le=A[he],ve=he+1,Q=A[ve];if(0>u(Le,L))ve<U&&0>u(Q,Le)?(A[g]=Q,A[ve]=L,g=ve):(A[g]=Le,A[he]=L,g=he);else if(ve<U&&0>u(Q,L))A[g]=Q,A[ve]=L,g=ve;else break e}}return H}function u(A,H){var L=A.sortIndex-H.sortIndex;return L!==0?L:A.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;e.unstable_now=function(){return p.now()}}else{var m=Date,x=m.now();e.unstable_now=function(){return m.now()-x}}var y=[],W=[],C=1,T=null,F=3,X=!1,ie=!1,ae=!1,q=typeof setTimeout=="function"?setTimeout:null,Y=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function E(A){for(var H=i(W);H!==null;){if(H.callback===null)l(W);else if(H.startTime<=A)l(W),H.sortIndex=H.expirationTime,s(y,H);else break;H=i(W)}}function fe(A){if(ae=!1,E(A),!ie)if(i(y)!==null)ie=!0,P(ne);else{var H=i(W);H!==null&&be(fe,H.startTime-A)}}function ne(A,H){ie=!1,ae&&(ae=!1,Y(me),me=-1),X=!0;var L=F;try{for(E(H),T=i(y);T!==null&&(!(T.expirationTime>H)||A&&!ye());){var g=T.callback;if(typeof g=="function"){T.callback=null,F=T.priorityLevel;var U=g(T.expirationTime<=H);H=e.unstable_now(),typeof U=="function"?T.callback=U:T===i(y)&&l(y),E(H)}else l(y);T=i(y)}if(T!==null)var Se=!0;else{var he=i(W);he!==null&&be(fe,he.startTime-H),Se=!1}return Se}finally{T=null,F=L,X=!1}}var ge=!1,Z=null,me=-1,I=5,Ue=-1;function ye(){return!(e.unstable_now()-Ue<I)}function ke(){if(Z!==null){var A=e.unstable_now();Ue=A;var H=!0;try{H=Z(!0,A)}finally{H?J():(ge=!1,Z=null)}}else ge=!1}var J;if(typeof k=="function")J=function(){k(ke)};else if(typeof MessageChannel<"u"){var Me=new MessageChannel,ze=Me.port2;Me.port1.onmessage=ke,J=function(){ze.postMessage(null)}}else J=function(){q(ke,0)};function P(A){Z=A,ge||(ge=!0,J())}function be(A,H){me=q(function(){A(e.unstable_now())},H)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_continueExecution=function(){ie||X||(ie=!0,P(ne))},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return F},e.unstable_getFirstCallbackNode=function(){return i(y)},e.unstable_next=function(A){switch(F){case 1:case 2:case 3:var H=3;break;default:H=F}var L=F;F=H;try{return A()}finally{F=L}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(A,H){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var L=F;F=A;try{return H()}finally{F=L}},e.unstable_scheduleCallback=function(A,H,L){var g=e.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?g+L:g):L=g,A){case 1:var U=-1;break;case 2:U=250;break;case 5:U=1073741823;break;case 4:U=1e4;break;default:U=5e3}return U=L+U,A={id:C++,callback:H,priorityLevel:A,startTime:L,expirationTime:U,sortIndex:-1},L>g?(A.sortIndex=L,s(W,A),i(y)===null&&A===i(W)&&(ae?(Y(me),me=-1):ae=!0,be(fe,L-g))):(A.sortIndex=U,s(y,A),ie||X||(ie=!0,P(ne))),A},e.unstable_shouldYield=ye,e.unstable_wrapCallback=function(A){var H=F;return function(){var L=F;F=H;try{return A.apply(this,arguments)}finally{F=L}}}})(su)),su}var Nh;function Bx(){return Nh||(Nh=1,ru.exports=Dx()),ru.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kh;function Hx(){if(kh)return zn;kh=1;var e=Zu(),s=Bx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,u={};function p(t,n){m(t,n),m(t+"Capture",n)}function m(t,n){for(u[t]=n,t=0;t<n.length;t++)l.add(n[t])}var x=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),y=Object.prototype.hasOwnProperty,W=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,C={},T={};function F(t){return y.call(T,t)?!0:y.call(C,t)?!1:W.test(t)?T[t]=!0:(C[t]=!0,!1)}function X(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function ie(t,n,o,a){if(n===null||typeof n>"u"||X(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function ae(t,n,o,a,c,d,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=d,this.removeEmptyString=f}var q={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){q[t]=new ae(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];q[n]=new ae(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){q[t]=new ae(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){q[t]=new ae(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){q[t]=new ae(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){q[t]=new ae(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){q[t]=new ae(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){q[t]=new ae(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){q[t]=new ae(t,5,!1,t.toLowerCase(),null,!1,!1)});var Y=/[\-:]([a-z])/g;function k(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(Y,k);q[n]=new ae(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(Y,k);q[n]=new ae(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(Y,k);q[n]=new ae(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){q[t]=new ae(t,1,!1,t.toLowerCase(),null,!1,!1)}),q.xlinkHref=new ae("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){q[t]=new ae(t,1,!1,t.toLowerCase(),null,!0,!0)});function E(t,n,o,a){var c=q.hasOwnProperty(n)?q[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(ie(n,o,c,a)&&(o=null),a||c===null?F(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var fe=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ne=Symbol.for("react.element"),ge=Symbol.for("react.portal"),Z=Symbol.for("react.fragment"),me=Symbol.for("react.strict_mode"),I=Symbol.for("react.profiler"),Ue=Symbol.for("react.provider"),ye=Symbol.for("react.context"),ke=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),Me=Symbol.for("react.suspense_list"),ze=Symbol.for("react.memo"),P=Symbol.for("react.lazy"),be=Symbol.for("react.offscreen"),A=Symbol.iterator;function H(t){return t===null||typeof t!="object"?null:(t=A&&t[A]||t["@@iterator"],typeof t=="function"?t:null)}var L=Object.assign,g;function U(t){if(g===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);g=n&&n[1]||""}return`
`+g+t}var Se=!1;function he(t,n){if(!t||Se)return"";Se=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(O){var a=O}Reflect.construct(t,[],n)}else{try{n.call()}catch(O){a=O}t.call(n.prototype)}else{try{throw Error()}catch(O){a=O}t()}}catch(O){if(O&&a&&typeof O.stack=="string"){for(var c=O.stack.split(`
`),d=a.stack.split(`
`),f=c.length-1,v=d.length-1;1<=f&&0<=v&&c[f]!==d[v];)v--;for(;1<=f&&0<=v;f--,v--)if(c[f]!==d[v]){if(f!==1||v!==1)do if(f--,v--,0>v||c[f]!==d[v]){var j=`
`+c[f].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=f&&0<=v);break}}}finally{Se=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?U(t):""}function Le(t){switch(t.tag){case 5:return U(t.type);case 16:return U("Lazy");case 13:return U("Suspense");case 19:return U("SuspenseList");case 0:case 2:case 15:return t=he(t.type,!1),t;case 11:return t=he(t.type.render,!1),t;case 1:return t=he(t.type,!0),t;default:return""}}function ve(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Z:return"Fragment";case ge:return"Portal";case I:return"Profiler";case me:return"StrictMode";case J:return"Suspense";case Me:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ye:return(t.displayName||"Context")+".Consumer";case Ue:return(t._context.displayName||"Context")+".Provider";case ke:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ze:return n=t.displayName||null,n!==null?n:ve(t.type)||"Memo";case P:n=t._payload,t=t._init;try{return ve(t(n))}catch{}}return null}function Q(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ve(n);case 8:return n===me?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function de(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Te(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ve(t){var n=Te(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){a=""+f,d.call(this,f)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(f){a=""+f},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Mt(t){t._valueTracker||(t._valueTracker=Ve(t))}function kt(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=Te(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function At(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Vt(t,n){var o=n.checked;return L({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function cn(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=de(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function st(t,n){n=n.checked,n!=null&&E(t,"checked",n,!1)}function Ye(t,n){st(t,n);var o=de(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?D(t,n.type,o):n.hasOwnProperty("defaultValue")&&D(t,n.type,de(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function yt(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function D(t,n,o){(n!=="number"||At(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Ge=Array.isArray;function Qe(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+de(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function jt(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return L({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function tt(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(Ge(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:de(o)}}function Jt(t,n){var o=de(n.value),a=de(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function Ze(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function Gt(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function zt(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?Gt(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var hn,Zt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(hn=hn||document.createElement("div"),hn.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=hn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function Tt(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var _t={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qn=["Webkit","ms","Moz","O"];Object.keys(_t).forEach(function(t){qn.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),_t[n]=_t[t]})});function dr(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||_t.hasOwnProperty(t)&&_t[t]?(""+n).trim():n+"px"}function Tr(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=dr(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var Lt=L({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ur(t,n){if(n){if(Lt[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function Pr(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Zr=null;function nt(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var K=null,We=null,at=null;function Es(t){if(t=Hi(t)){if(typeof K!="function")throw Error(i(280));var n=t.stateNode;n&&(n=rl(n),K(t.stateNode,t.type,n))}}function en(t){We?at?at.push(t):at=[t]:We=t}function Mr(){if(We){var t=We,n=at;if(at=We=null,Es(t),n)for(t=0;t<n.length;t++)Es(n[t])}}function Kn(t,n){return t(n)}function pr(){}var zr=!1;function fr(t,n,o){if(zr)return t(n,o);zr=!0;try{return Kn(t,n,o)}finally{zr=!1,(We!==null||at!==null)&&(pr(),Mr())}}function Lr(t,n){var o=t.stateNode;if(o===null)return null;var a=rl(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var es=!1;if(x)try{var Yn={};Object.defineProperty(Yn,"passive",{get:function(){es=!0}}),window.addEventListener("test",Yn,Yn),window.removeEventListener("test",Yn,Yn)}catch{es=!1}function Et(t,n,o,a,c,d,f,v,j){var O=Array.prototype.slice.call(arguments,3);try{n.apply(o,O)}catch(te){this.onError(te)}}var On=!1,Qn=null,ts=!1,hr=null,jn={onError:function(t){On=!0,Qn=t}};function mr(t,n,o,a,c,d,f,v,j){On=!1,Qn=null,Et.apply(jn,arguments)}function no(t,n,o,a,c,d,f,v,j){if(mr.apply(this,arguments),On){if(On){var O=Qn;On=!1,Qn=null}else throw Error(i(198));ts||(ts=!0,hr=O)}}function dt(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function Fn(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function V(t){if(dt(t)!==t)throw Error(i(188))}function ro(t){var n=t.alternate;if(!n){if(n=dt(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var d=c.alternate;if(d===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===o)return V(c),t;if(d===a)return V(c),n;d=d.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=d;else{for(var f=!1,v=c.child;v;){if(v===o){f=!0,o=c,a=d;break}if(v===a){f=!0,a=c,o=d;break}v=v.sibling}if(!f){for(v=d.child;v;){if(v===o){f=!0,o=d,a=c;break}if(v===a){f=!0,a=d,o=c;break}v=v.sibling}if(!f)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function gr(t){return t=ro(t),t!==null?ns(t):null}function ns(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=ns(t);if(n!==null)return n;t=t.sibling}return null}var Cs=s.unstable_scheduleCallback,Ot=s.unstable_cancelCallback,rs=s.unstable_shouldYield,mn=s.unstable_requestPaint,ut=s.unstable_now,gn=s.unstable_getCurrentPriorityLevel,Or=s.unstable_ImmediatePriority,ss=s.unstable_UserBlockingPriority,tn=s.unstable_NormalPriority,$s=s.unstable_LowPriority,Fr=s.unstable_IdlePriority,Xn=null,Ft=null;function xr(t){if(Ft&&typeof Ft.onCommitFiberRoot=="function")try{Ft.onCommitFiberRoot(Xn,t,void 0,(t.current.flags&128)===128)}catch{}}var xn=Math.clz32?Math.clz32:so,os=Math.log,Ni=Math.LN2;function so(t){return t>>>=0,t===0?32:31-(os(t)/Ni|0)|0}var Rs=64,Jn=4194304;function Dn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Bn(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,d=t.pingedLanes,f=o&268435455;if(f!==0){var v=f&~c;v!==0?a=Dn(v):(d&=f,d!==0&&(a=Dn(d)))}else f=o&~c,f!==0?a=Dn(f):d!==0&&(a=Dn(d));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,d=n&-n,c>=d||c===16&&(d&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-xn(n),c=1<<o,a|=t[o],n&=~c;return a}function Is(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ki(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,d=t.pendingLanes;0<d;){var f=31-xn(d),v=1<<f,j=c[f];j===-1?((v&o)===0||(v&a)!==0)&&(c[f]=Is(v,n)):j<=n&&(t.expiredLanes|=v),d&=~v}}function yr(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function $n(){var t=Rs;return Rs<<=1,(Rs&4194240)===0&&(Rs=64),t}function oo(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function Zn(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-xn(n),t[n]=o}function er(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-xn(o),d=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~d}}function is(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-xn(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var Je=0;function as(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var lt,Dr,qt,io,Ae,Rn=!1,br=[],yn=null,dn=null,ht=null,S=new Map,B=new Map,se=[],Ce="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function De(t,n){switch(t){case"focusin":case"focusout":yn=null;break;case"dragenter":case"dragleave":dn=null;break;case"mouseover":case"mouseout":ht=null;break;case"pointerover":case"pointerout":S.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":B.delete(n.pointerId)}}function Pe(t,n,o,a,c,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:d,targetContainers:[c]},n!==null&&(n=Hi(n),n!==null&&Dr(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function le(t,n,o,a,c){switch(n){case"focusin":return yn=Pe(yn,t,n,o,a,c),!0;case"dragenter":return dn=Pe(dn,t,n,o,a,c),!0;case"mouseover":return ht=Pe(ht,t,n,o,a,c),!0;case"pointerover":var d=c.pointerId;return S.set(d,Pe(S.get(d)||null,t,n,o,a,c)),!0;case"gotpointercapture":return d=c.pointerId,B.set(d,Pe(B.get(d)||null,t,n,o,a,c)),!0}return!1}function Ke(t){var n=uo(t.target);if(n!==null){var o=dt(n);if(o!==null){if(n=o.tag,n===13){if(n=Fn(o),n!==null){t.blockedOn=n,Ae(t.priority,function(){qt(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ot(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=gt(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);Zr=a,o.target.dispatchEvent(a),Zr=null}else return n=Hi(o),n!==null&&Dr(n),t.blockedOn=o,!1;n.shift()}return!0}function Be(t,n,o){ot(t)&&o.delete(n)}function pt(){Rn=!1,yn!==null&&ot(yn)&&(yn=null),dn!==null&&ot(dn)&&(dn=null),ht!==null&&ot(ht)&&(ht=null),S.forEach(Be),B.forEach(Be)}function bt(t,n){t.blockedOn===n&&(t.blockedOn=null,Rn||(Rn=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,pt)))}function mt(t){function n(c){return bt(c,t)}if(0<br.length){bt(br[0],t);for(var o=1;o<br.length;o++){var a=br[o];a.blockedOn===t&&(a.blockedOn=null)}}for(yn!==null&&bt(yn,t),dn!==null&&bt(dn,t),ht!==null&&bt(ht,t),S.forEach(n),B.forEach(n),o=0;o<se.length;o++)a=se[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<se.length&&(o=se[0],o.blockedOn===null);)Ke(o),o.blockedOn===null&&se.shift()}var un=fe.ReactCurrentBatchConfig,Hn=!0;function ft(t,n,o,a){var c=Je,d=un.transition;un.transition=null;try{Je=1,ls(t,n,o,a)}finally{Je=c,un.transition=d}}function As(t,n,o,a){var c=Je,d=un.transition;un.transition=null;try{Je=4,ls(t,n,o,a)}finally{Je=c,un.transition=d}}function ls(t,n,o,a){if(Hn){var c=gt(t,n,o,a);if(c===null)Wc(t,n,a,cs,o),De(t,a);else if(le(c,t,n,o,a))a.stopPropagation();else if(De(t,a),n&4&&-1<Ce.indexOf(t)){for(;c!==null;){var d=Hi(c);if(d!==null&&lt(d),d=gt(t,n,o,a),d===null&&Wc(t,n,a,cs,o),d===c)break;c=d}c!==null&&a.stopPropagation()}else Wc(t,n,a,null,o)}}var cs=null;function gt(t,n,o,a){if(cs=null,t=nt(a),t=uo(t),t!==null)if(n=dt(t),n===null)t=null;else if(o=n.tag,o===13){if(t=Fn(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return cs=t,null}function nn(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(gn()){case Or:return 1;case ss:return 4;case tn:case $s:return 16;case Fr:return 536870912;default:return 16}default:return 16}}var Un=null,Ts=null,Br=null;function To(){if(Br)return Br;var t,n=Ts,o=n.length,a,c="value"in Un?Un.value:Un.textContent,d=c.length;for(t=0;t<o&&n[t]===c[t];t++);var f=o-t;for(a=1;a<=f&&n[o-a]===c[d-a];a++);return Br=c.slice(t,1<a?1-a:void 0)}function ds(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function ao(){return!0}function vr(){return!1}function rn(t){function n(o,a,c,d,f){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=d,this.target=f,this.currentTarget=null;for(var v in t)t.hasOwnProperty(v)&&(o=t[v],this[v]=o?o(d):d[v]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?ao:vr,this.isPropagationStopped=vr,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=ao)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=ao)},persist:function(){},isPersistent:ao}),n}var us={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_i=rn(us),lo=L({},us,{view:0,detail:0}),Rc=rn(lo),Ei,co,Hr,Po=L({},lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zo,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Hr&&(Hr&&t.type==="mousemove"?(Ei=t.screenX-Hr.screenX,co=t.screenY-Hr.screenY):co=Ei=0,Hr=t),Ei)},movementY:function(t){return"movementY"in t?t.movementY:co}}),Ci=rn(Po),Ic=L({},Po,{dataTransfer:0}),Ac=rn(Ic),Ia=L({},lo,{relatedTarget:0}),Mo=rn(Ia),Aa=L({},us,{animationName:0,elapsedTime:0,pseudoElement:0}),Tc=rn(Aa),Ta=L({},us,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Pc=rn(Ta),Mc=L({},us,{data:0}),Pa=rn(Mc),zc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ma={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},za={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function La(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=za[t])?!!n[t]:!1}function zo(){return La}var Oa=L({},lo,{key:function(t){if(t.key){var n=zc[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=ds(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ma[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zo,charCode:function(t){return t.type==="keypress"?ds(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ds(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Fa=rn(Oa),Da=L({},Po,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$i=rn(Da),Ba=L({},lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zo}),Ha=rn(Ba),Ua=L({},us,{propertyName:0,elapsedTime:0,pseudoElement:0}),Wa=rn(Ua),Va=L({},Po,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ga=rn(Va),qa=[9,13,27,32],Lo=x&&"CompositionEvent"in window,Ps=null;x&&"documentMode"in document&&(Ps=document.documentMode);var Ka=x&&"TextEvent"in window&&!Ps,Ri=x&&(!Lo||Ps&&8<Ps&&11>=Ps),Ii=" ",Ai=!1;function Ti(t,n){switch(t){case"keyup":return qa.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pi(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ps=!1;function Ya(t,n){switch(t){case"compositionend":return Pi(n);case"keypress":return n.which!==32?null:(Ai=!0,Ii);case"textInput":return t=n.data,t===Ii&&Ai?null:t;default:return null}}function h(t,n){if(ps)return t==="compositionend"||!Lo&&Ti(t,n)?(t=To(),Br=Ts=Un=null,ps=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ri&&n.locale!=="ko"?null:n.data;default:return null}}var $={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function b(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!$[t.type]:n==="textarea"}function z(t,n,o,a){en(a),n=el(n,"onChange"),0<n.length&&(o=new _i("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var G=null,xe=null;function je(t){Tp(t,0)}function sn(t){var n=Uo(t);if(kt(n))return t}function Dt(t,n){if(t==="change")return n}var Bt=!1;if(x){var Ur;if(x){var Wr="oninput"in document;if(!Wr){var Ms=document.createElement("div");Ms.setAttribute("oninput","return;"),Wr=typeof Ms.oninput=="function"}Ur=Wr}else Ur=!1;Bt=Ur&&(!document.documentMode||9<document.documentMode)}function Qa(){G&&(G.detachEvent("onpropertychange",fs),xe=G=null)}function fs(t){if(t.propertyName==="value"&&sn(xe)){var n=[];z(n,xe,t,nt(t)),fr(je,n)}}function Oo(t,n,o){t==="focusin"?(Qa(),G=n,xe=o,G.attachEvent("onpropertychange",fs)):t==="focusout"&&Qa()}function Mi(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return sn(xe)}function Og(t,n){if(t==="click")return sn(n)}function Fg(t,n){if(t==="input"||t==="change")return sn(n)}function Dg(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var wr=typeof Object.is=="function"?Object.is:Dg;function zi(t,n){if(wr(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!y.call(n,c)||!wr(t[c],n[c]))return!1}return!0}function vp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function wp(t,n){var o=vp(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=vp(o)}}function Sp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Sp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function jp(){for(var t=window,n=At();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=At(t.document)}return n}function Lc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Bg(t){var n=jp(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&Sp(o.ownerDocument.documentElement,o)){if(a!==null&&Lc(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,d=Math.min(a.start,c);a=a.end===void 0?d:Math.min(a.end,c),!t.extend&&d>a&&(c=a,a=d,d=c),c=wp(o,d);var f=wp(o,a);c&&f&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==f.node||t.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),d>a?(t.addRange(n),t.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Hg=x&&"documentMode"in document&&11>=document.documentMode,Fo=null,Oc=null,Li=null,Fc=!1;function Np(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Fc||Fo==null||Fo!==At(a)||(a=Fo,"selectionStart"in a&&Lc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Li&&zi(Li,a)||(Li=a,a=el(Oc,"onSelect"),0<a.length&&(n=new _i("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=Fo)))}function Xa(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var Do={animationend:Xa("Animation","AnimationEnd"),animationiteration:Xa("Animation","AnimationIteration"),animationstart:Xa("Animation","AnimationStart"),transitionend:Xa("Transition","TransitionEnd")},Dc={},kp={};x&&(kp=document.createElement("div").style,"AnimationEvent"in window||(delete Do.animationend.animation,delete Do.animationiteration.animation,delete Do.animationstart.animation),"TransitionEvent"in window||delete Do.transitionend.transition);function Ja(t){if(Dc[t])return Dc[t];if(!Do[t])return t;var n=Do[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in kp)return Dc[t]=n[o];return t}var _p=Ja("animationend"),Ep=Ja("animationiteration"),Cp=Ja("animationstart"),$p=Ja("transitionend"),Rp=new Map,Ip="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function zs(t,n){Rp.set(t,n),p(n,[t])}for(var Bc=0;Bc<Ip.length;Bc++){var Hc=Ip[Bc],Ug=Hc.toLowerCase(),Wg=Hc[0].toUpperCase()+Hc.slice(1);zs(Ug,"on"+Wg)}zs(_p,"onAnimationEnd"),zs(Ep,"onAnimationIteration"),zs(Cp,"onAnimationStart"),zs("dblclick","onDoubleClick"),zs("focusin","onFocus"),zs("focusout","onBlur"),zs($p,"onTransitionEnd"),m("onMouseEnter",["mouseout","mouseover"]),m("onMouseLeave",["mouseout","mouseover"]),m("onPointerEnter",["pointerout","pointerover"]),m("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Oi));function Ap(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,no(a,n,void 0,t),t.currentTarget=null}function Tp(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var d=void 0;if(n)for(var f=a.length-1;0<=f;f--){var v=a[f],j=v.instance,O=v.currentTarget;if(v=v.listener,j!==d&&c.isPropagationStopped())break e;Ap(c,v,O),d=j}else for(f=0;f<a.length;f++){if(v=a[f],j=v.instance,O=v.currentTarget,v=v.listener,j!==d&&c.isPropagationStopped())break e;Ap(c,v,O),d=j}}}if(ts)throw t=hr,ts=!1,hr=null,t}function vt(t,n){var o=n[Qc];o===void 0&&(o=n[Qc]=new Set);var a=t+"__bubble";o.has(a)||(Pp(n,t,2,!1),o.add(a))}function Uc(t,n,o){var a=0;n&&(a|=4),Pp(o,t,a,n)}var Za="_reactListening"+Math.random().toString(36).slice(2);function Fi(t){if(!t[Za]){t[Za]=!0,l.forEach(function(o){o!=="selectionchange"&&(Vg.has(o)||Uc(o,!1,t),Uc(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Za]||(n[Za]=!0,Uc("selectionchange",!1,n))}}function Pp(t,n,o,a){switch(nn(n)){case 1:var c=ft;break;case 4:c=As;break;default:c=ls}o=c.bind(null,n,o,t),c=void 0,!es||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function Wc(t,n,o,a,c){var d=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var v=a.stateNode.containerInfo;if(v===c||v.nodeType===8&&v.parentNode===c)break;if(f===4)for(f=a.return;f!==null;){var j=f.tag;if((j===3||j===4)&&(j=f.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;f=f.return}for(;v!==null;){if(f=uo(v),f===null)return;if(j=f.tag,j===5||j===6){a=d=f;continue e}v=v.parentNode}}a=a.return}fr(function(){var O=d,te=nt(o),re=[];e:{var ee=Rp.get(t);if(ee!==void 0){var we=_i,_e=t;switch(t){case"keypress":if(ds(o)===0)break e;case"keydown":case"keyup":we=Fa;break;case"focusin":_e="focus",we=Mo;break;case"focusout":_e="blur",we=Mo;break;case"beforeblur":case"afterblur":we=Mo;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":we=Ci;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":we=Ac;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":we=Ha;break;case _p:case Ep:case Cp:we=Tc;break;case $p:we=Wa;break;case"scroll":we=Rc;break;case"wheel":we=Ga;break;case"copy":case"cut":case"paste":we=Pc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":we=$i}var Ee=(n&4)!==0,Pt=!Ee&&t==="scroll",R=Ee?ee!==null?ee+"Capture":null:ee;Ee=[];for(var _=O,M;_!==null;){M=_;var ce=M.stateNode;if(M.tag===5&&ce!==null&&(M=ce,R!==null&&(ce=Lr(_,R),ce!=null&&Ee.push(Di(_,ce,M)))),Pt)break;_=_.return}0<Ee.length&&(ee=new we(ee,_e,null,o,te),re.push({event:ee,listeners:Ee}))}}if((n&7)===0){e:{if(ee=t==="mouseover"||t==="pointerover",we=t==="mouseout"||t==="pointerout",ee&&o!==Zr&&(_e=o.relatedTarget||o.fromElement)&&(uo(_e)||_e[hs]))break e;if((we||ee)&&(ee=te.window===te?te:(ee=te.ownerDocument)?ee.defaultView||ee.parentWindow:window,we?(_e=o.relatedTarget||o.toElement,we=O,_e=_e?uo(_e):null,_e!==null&&(Pt=dt(_e),_e!==Pt||_e.tag!==5&&_e.tag!==6)&&(_e=null)):(we=null,_e=O),we!==_e)){if(Ee=Ci,ce="onMouseLeave",R="onMouseEnter",_="mouse",(t==="pointerout"||t==="pointerover")&&(Ee=$i,ce="onPointerLeave",R="onPointerEnter",_="pointer"),Pt=we==null?ee:Uo(we),M=_e==null?ee:Uo(_e),ee=new Ee(ce,_+"leave",we,o,te),ee.target=Pt,ee.relatedTarget=M,ce=null,uo(te)===O&&(Ee=new Ee(R,_+"enter",_e,o,te),Ee.target=M,Ee.relatedTarget=Pt,ce=Ee),Pt=ce,we&&_e)t:{for(Ee=we,R=_e,_=0,M=Ee;M;M=Bo(M))_++;for(M=0,ce=R;ce;ce=Bo(ce))M++;for(;0<_-M;)Ee=Bo(Ee),_--;for(;0<M-_;)R=Bo(R),M--;for(;_--;){if(Ee===R||R!==null&&Ee===R.alternate)break t;Ee=Bo(Ee),R=Bo(R)}Ee=null}else Ee=null;we!==null&&Mp(re,ee,we,Ee,!1),_e!==null&&Pt!==null&&Mp(re,Pt,_e,Ee,!0)}}e:{if(ee=O?Uo(O):window,we=ee.nodeName&&ee.nodeName.toLowerCase(),we==="select"||we==="input"&&ee.type==="file")var Re=Dt;else if(b(ee))if(Bt)Re=Fg;else{Re=Mi;var Oe=Oo}else(we=ee.nodeName)&&we.toLowerCase()==="input"&&(ee.type==="checkbox"||ee.type==="radio")&&(Re=Og);if(Re&&(Re=Re(t,O))){z(re,Re,o,te);break e}Oe&&Oe(t,ee,O),t==="focusout"&&(Oe=ee._wrapperState)&&Oe.controlled&&ee.type==="number"&&D(ee,"number",ee.value)}switch(Oe=O?Uo(O):window,t){case"focusin":(b(Oe)||Oe.contentEditable==="true")&&(Fo=Oe,Oc=O,Li=null);break;case"focusout":Li=Oc=Fo=null;break;case"mousedown":Fc=!0;break;case"contextmenu":case"mouseup":case"dragend":Fc=!1,Np(re,o,te);break;case"selectionchange":if(Hg)break;case"keydown":case"keyup":Np(re,o,te)}var Fe;if(Lo)e:{switch(t){case"compositionstart":var He="onCompositionStart";break e;case"compositionend":He="onCompositionEnd";break e;case"compositionupdate":He="onCompositionUpdate";break e}He=void 0}else ps?Ti(t,o)&&(He="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(He="onCompositionStart");He&&(Ri&&o.locale!=="ko"&&(ps||He!=="onCompositionStart"?He==="onCompositionEnd"&&ps&&(Fe=To()):(Un=te,Ts="value"in Un?Un.value:Un.textContent,ps=!0)),Oe=el(O,He),0<Oe.length&&(He=new Pa(He,t,null,o,te),re.push({event:He,listeners:Oe}),Fe?He.data=Fe:(Fe=Pi(o),Fe!==null&&(He.data=Fe)))),(Fe=Ka?Ya(t,o):h(t,o))&&(O=el(O,"onBeforeInput"),0<O.length&&(te=new Pa("onBeforeInput","beforeinput",null,o,te),re.push({event:te,listeners:O}),te.data=Fe))}Tp(re,n)})}function Di(t,n,o){return{instance:t,listener:n,currentTarget:o}}function el(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,d=c.stateNode;c.tag===5&&d!==null&&(c=d,d=Lr(t,o),d!=null&&a.unshift(Di(t,d,c)),d=Lr(t,n),d!=null&&a.push(Di(t,d,c))),t=t.return}return a}function Bo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Mp(t,n,o,a,c){for(var d=n._reactName,f=[];o!==null&&o!==a;){var v=o,j=v.alternate,O=v.stateNode;if(j!==null&&j===a)break;v.tag===5&&O!==null&&(v=O,c?(j=Lr(o,d),j!=null&&f.unshift(Di(o,j,v))):c||(j=Lr(o,d),j!=null&&f.push(Di(o,j,v)))),o=o.return}f.length!==0&&t.push({event:n,listeners:f})}var Gg=/\r\n?/g,qg=/\u0000|\uFFFD/g;function zp(t){return(typeof t=="string"?t:""+t).replace(Gg,`
`).replace(qg,"")}function tl(t,n,o){if(n=zp(n),zp(t)!==n&&o)throw Error(i(425))}function nl(){}var Vc=null,Gc=null;function qc(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Kc=typeof setTimeout=="function"?setTimeout:void 0,Kg=typeof clearTimeout=="function"?clearTimeout:void 0,Lp=typeof Promise=="function"?Promise:void 0,Yg=typeof queueMicrotask=="function"?queueMicrotask:typeof Lp<"u"?function(t){return Lp.resolve(null).then(t).catch(Qg)}:Kc;function Qg(t){setTimeout(function(){throw t})}function Yc(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),mt(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);mt(n)}function Ls(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function Op(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var Ho=Math.random().toString(36).slice(2),Vr="__reactFiber$"+Ho,Bi="__reactProps$"+Ho,hs="__reactContainer$"+Ho,Qc="__reactEvents$"+Ho,Xg="__reactListeners$"+Ho,Jg="__reactHandles$"+Ho;function uo(t){var n=t[Vr];if(n)return n;for(var o=t.parentNode;o;){if(n=o[hs]||o[Vr]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=Op(t);t!==null;){if(o=t[Vr])return o;t=Op(t)}return n}t=o,o=t.parentNode}return null}function Hi(t){return t=t[Vr]||t[hs],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Uo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function rl(t){return t[Bi]||null}var Xc=[],Wo=-1;function Os(t){return{current:t}}function wt(t){0>Wo||(t.current=Xc[Wo],Xc[Wo]=null,Wo--)}function xt(t,n){Wo++,Xc[Wo]=t.current,t.current=n}var Fs={},bn=Os(Fs),In=Os(!1),po=Fs;function Vo(t,n){var o=t.type.contextTypes;if(!o)return Fs;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},d;for(d in o)c[d]=n[d];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function An(t){return t=t.childContextTypes,t!=null}function sl(){wt(In),wt(bn)}function Fp(t,n,o){if(bn.current!==Fs)throw Error(i(168));xt(bn,n),xt(In,o)}function Dp(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,Q(t)||"Unknown",c));return L({},o,a)}function ol(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Fs,po=bn.current,xt(bn,t),xt(In,In.current),!0}function Bp(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=Dp(t,n,po),a.__reactInternalMemoizedMergedChildContext=t,wt(In),wt(bn),xt(bn,t)):wt(In),xt(In,o)}var ms=null,il=!1,Jc=!1;function Hp(t){ms===null?ms=[t]:ms.push(t)}function Zg(t){il=!0,Hp(t)}function Ds(){if(!Jc&&ms!==null){Jc=!0;var t=0,n=Je;try{var o=ms;for(Je=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}ms=null,il=!1}catch(c){throw ms!==null&&(ms=ms.slice(t+1)),Cs(Or,Ds),c}finally{Je=n,Jc=!1}}return null}var Go=[],qo=0,al=null,ll=0,tr=[],nr=0,fo=null,gs=1,xs="";function ho(t,n){Go[qo++]=ll,Go[qo++]=al,al=t,ll=n}function Up(t,n,o){tr[nr++]=gs,tr[nr++]=xs,tr[nr++]=fo,fo=t;var a=gs;t=xs;var c=32-xn(a)-1;a&=~(1<<c),o+=1;var d=32-xn(n)+c;if(30<d){var f=c-c%5;d=(a&(1<<f)-1).toString(32),a>>=f,c-=f,gs=1<<32-xn(n)+c|o<<c|a,xs=d+t}else gs=1<<d|o<<c|a,xs=t}function Zc(t){t.return!==null&&(ho(t,1),Up(t,1,0))}function ed(t){for(;t===al;)al=Go[--qo],Go[qo]=null,ll=Go[--qo],Go[qo]=null;for(;t===fo;)fo=tr[--nr],tr[nr]=null,xs=tr[--nr],tr[nr]=null,gs=tr[--nr],tr[nr]=null}var Wn=null,Vn=null,Nt=!1,Sr=null;function Wp(t,n){var o=ir(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function Vp(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,Wn=t,Vn=Ls(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,Wn=t,Vn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=fo!==null?{id:gs,overflow:xs}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=ir(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,Wn=t,Vn=null,!0):!1;default:return!1}}function td(t){return(t.mode&1)!==0&&(t.flags&128)===0}function nd(t){if(Nt){var n=Vn;if(n){var o=n;if(!Vp(t,n)){if(td(t))throw Error(i(418));n=Ls(o.nextSibling);var a=Wn;n&&Vp(t,n)?Wp(a,o):(t.flags=t.flags&-4097|2,Nt=!1,Wn=t)}}else{if(td(t))throw Error(i(418));t.flags=t.flags&-4097|2,Nt=!1,Wn=t}}}function Gp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Wn=t}function cl(t){if(t!==Wn)return!1;if(!Nt)return Gp(t),Nt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!qc(t.type,t.memoizedProps)),n&&(n=Vn)){if(td(t))throw qp(),Error(i(418));for(;n;)Wp(t,n),n=Ls(n.nextSibling)}if(Gp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){Vn=Ls(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}Vn=null}}else Vn=Wn?Ls(t.stateNode.nextSibling):null;return!0}function qp(){for(var t=Vn;t;)t=Ls(t.nextSibling)}function Ko(){Vn=Wn=null,Nt=!1}function rd(t){Sr===null?Sr=[t]:Sr.push(t)}var ex=fe.ReactCurrentBatchConfig;function Ui(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,d=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===d?n.ref:(n=function(f){var v=c.refs;f===null?delete v[d]:v[d]=f},n._stringRef=d,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function dl(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function Kp(t){var n=t._init;return n(t._payload)}function Yp(t){function n(R,_){if(t){var M=R.deletions;M===null?(R.deletions=[_],R.flags|=16):M.push(_)}}function o(R,_){if(!t)return null;for(;_!==null;)n(R,_),_=_.sibling;return null}function a(R,_){for(R=new Map;_!==null;)_.key!==null?R.set(_.key,_):R.set(_.index,_),_=_.sibling;return R}function c(R,_){return R=Ks(R,_),R.index=0,R.sibling=null,R}function d(R,_,M){return R.index=M,t?(M=R.alternate,M!==null?(M=M.index,M<_?(R.flags|=2,_):M):(R.flags|=2,_)):(R.flags|=1048576,_)}function f(R){return t&&R.alternate===null&&(R.flags|=2),R}function v(R,_,M,ce){return _===null||_.tag!==6?(_=Kd(M,R.mode,ce),_.return=R,_):(_=c(_,M),_.return=R,_)}function j(R,_,M,ce){var Re=M.type;return Re===Z?te(R,_,M.props.children,ce,M.key):_!==null&&(_.elementType===Re||typeof Re=="object"&&Re!==null&&Re.$$typeof===P&&Kp(Re)===_.type)?(ce=c(_,M.props),ce.ref=Ui(R,_,M),ce.return=R,ce):(ce=Pl(M.type,M.key,M.props,null,R.mode,ce),ce.ref=Ui(R,_,M),ce.return=R,ce)}function O(R,_,M,ce){return _===null||_.tag!==4||_.stateNode.containerInfo!==M.containerInfo||_.stateNode.implementation!==M.implementation?(_=Yd(M,R.mode,ce),_.return=R,_):(_=c(_,M.children||[]),_.return=R,_)}function te(R,_,M,ce,Re){return _===null||_.tag!==7?(_=So(M,R.mode,ce,Re),_.return=R,_):(_=c(_,M),_.return=R,_)}function re(R,_,M){if(typeof _=="string"&&_!==""||typeof _=="number")return _=Kd(""+_,R.mode,M),_.return=R,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ne:return M=Pl(_.type,_.key,_.props,null,R.mode,M),M.ref=Ui(R,null,_),M.return=R,M;case ge:return _=Yd(_,R.mode,M),_.return=R,_;case P:var ce=_._init;return re(R,ce(_._payload),M)}if(Ge(_)||H(_))return _=So(_,R.mode,M,null),_.return=R,_;dl(R,_)}return null}function ee(R,_,M,ce){var Re=_!==null?_.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return Re!==null?null:v(R,_,""+M,ce);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case ne:return M.key===Re?j(R,_,M,ce):null;case ge:return M.key===Re?O(R,_,M,ce):null;case P:return Re=M._init,ee(R,_,Re(M._payload),ce)}if(Ge(M)||H(M))return Re!==null?null:te(R,_,M,ce,null);dl(R,M)}return null}function we(R,_,M,ce,Re){if(typeof ce=="string"&&ce!==""||typeof ce=="number")return R=R.get(M)||null,v(_,R,""+ce,Re);if(typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case ne:return R=R.get(ce.key===null?M:ce.key)||null,j(_,R,ce,Re);case ge:return R=R.get(ce.key===null?M:ce.key)||null,O(_,R,ce,Re);case P:var Oe=ce._init;return we(R,_,M,Oe(ce._payload),Re)}if(Ge(ce)||H(ce))return R=R.get(M)||null,te(_,R,ce,Re,null);dl(_,ce)}return null}function _e(R,_,M,ce){for(var Re=null,Oe=null,Fe=_,He=_=0,ln=null;Fe!==null&&He<M.length;He++){Fe.index>He?(ln=Fe,Fe=null):ln=Fe.sibling;var it=ee(R,Fe,M[He],ce);if(it===null){Fe===null&&(Fe=ln);break}t&&Fe&&it.alternate===null&&n(R,Fe),_=d(it,_,He),Oe===null?Re=it:Oe.sibling=it,Oe=it,Fe=ln}if(He===M.length)return o(R,Fe),Nt&&ho(R,He),Re;if(Fe===null){for(;He<M.length;He++)Fe=re(R,M[He],ce),Fe!==null&&(_=d(Fe,_,He),Oe===null?Re=Fe:Oe.sibling=Fe,Oe=Fe);return Nt&&ho(R,He),Re}for(Fe=a(R,Fe);He<M.length;He++)ln=we(Fe,R,He,M[He],ce),ln!==null&&(t&&ln.alternate!==null&&Fe.delete(ln.key===null?He:ln.key),_=d(ln,_,He),Oe===null?Re=ln:Oe.sibling=ln,Oe=ln);return t&&Fe.forEach(function(Ys){return n(R,Ys)}),Nt&&ho(R,He),Re}function Ee(R,_,M,ce){var Re=H(M);if(typeof Re!="function")throw Error(i(150));if(M=Re.call(M),M==null)throw Error(i(151));for(var Oe=Re=null,Fe=_,He=_=0,ln=null,it=M.next();Fe!==null&&!it.done;He++,it=M.next()){Fe.index>He?(ln=Fe,Fe=null):ln=Fe.sibling;var Ys=ee(R,Fe,it.value,ce);if(Ys===null){Fe===null&&(Fe=ln);break}t&&Fe&&Ys.alternate===null&&n(R,Fe),_=d(Ys,_,He),Oe===null?Re=Ys:Oe.sibling=Ys,Oe=Ys,Fe=ln}if(it.done)return o(R,Fe),Nt&&ho(R,He),Re;if(Fe===null){for(;!it.done;He++,it=M.next())it=re(R,it.value,ce),it!==null&&(_=d(it,_,He),Oe===null?Re=it:Oe.sibling=it,Oe=it);return Nt&&ho(R,He),Re}for(Fe=a(R,Fe);!it.done;He++,it=M.next())it=we(Fe,R,He,it.value,ce),it!==null&&(t&&it.alternate!==null&&Fe.delete(it.key===null?He:it.key),_=d(it,_,He),Oe===null?Re=it:Oe.sibling=it,Oe=it);return t&&Fe.forEach(function(Tx){return n(R,Tx)}),Nt&&ho(R,He),Re}function Pt(R,_,M,ce){if(typeof M=="object"&&M!==null&&M.type===Z&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case ne:e:{for(var Re=M.key,Oe=_;Oe!==null;){if(Oe.key===Re){if(Re=M.type,Re===Z){if(Oe.tag===7){o(R,Oe.sibling),_=c(Oe,M.props.children),_.return=R,R=_;break e}}else if(Oe.elementType===Re||typeof Re=="object"&&Re!==null&&Re.$$typeof===P&&Kp(Re)===Oe.type){o(R,Oe.sibling),_=c(Oe,M.props),_.ref=Ui(R,Oe,M),_.return=R,R=_;break e}o(R,Oe);break}else n(R,Oe);Oe=Oe.sibling}M.type===Z?(_=So(M.props.children,R.mode,ce,M.key),_.return=R,R=_):(ce=Pl(M.type,M.key,M.props,null,R.mode,ce),ce.ref=Ui(R,_,M),ce.return=R,R=ce)}return f(R);case ge:e:{for(Oe=M.key;_!==null;){if(_.key===Oe)if(_.tag===4&&_.stateNode.containerInfo===M.containerInfo&&_.stateNode.implementation===M.implementation){o(R,_.sibling),_=c(_,M.children||[]),_.return=R,R=_;break e}else{o(R,_);break}else n(R,_);_=_.sibling}_=Yd(M,R.mode,ce),_.return=R,R=_}return f(R);case P:return Oe=M._init,Pt(R,_,Oe(M._payload),ce)}if(Ge(M))return _e(R,_,M,ce);if(H(M))return Ee(R,_,M,ce);dl(R,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,_!==null&&_.tag===6?(o(R,_.sibling),_=c(_,M),_.return=R,R=_):(o(R,_),_=Kd(M,R.mode,ce),_.return=R,R=_),f(R)):o(R,_)}return Pt}var Yo=Yp(!0),Qp=Yp(!1),ul=Os(null),pl=null,Qo=null,sd=null;function od(){sd=Qo=pl=null}function id(t){var n=ul.current;wt(ul),t._currentValue=n}function ad(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function Xo(t,n){pl=t,sd=Qo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(Tn=!0),t.firstContext=null)}function rr(t){var n=t._currentValue;if(sd!==t)if(t={context:t,memoizedValue:n,next:null},Qo===null){if(pl===null)throw Error(i(308));Qo=t,pl.dependencies={lanes:0,firstContext:t}}else Qo=Qo.next=t;return n}var mo=null;function ld(t){mo===null?mo=[t]:mo.push(t)}function Xp(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,ld(n)):(o.next=c.next,c.next=o),n.interleaved=o,ys(t,a)}function ys(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var Bs=!1;function cd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Jp(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function bs(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function Hs(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(rt&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,ys(t,o)}return c=a.interleaved,c===null?(n.next=n,ld(a)):(n.next=c.next,c.next=n),a.interleaved=n,ys(t,o)}function fl(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,is(t,o)}}function Zp(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,d=null;if(o=o.firstBaseUpdate,o!==null){do{var f={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};d===null?c=d=f:d=d.next=f,o=o.next}while(o!==null);d===null?c=d=n:d=d.next=n}else c=d=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function hl(t,n,o,a){var c=t.updateQueue;Bs=!1;var d=c.firstBaseUpdate,f=c.lastBaseUpdate,v=c.shared.pending;if(v!==null){c.shared.pending=null;var j=v,O=j.next;j.next=null,f===null?d=O:f.next=O,f=j;var te=t.alternate;te!==null&&(te=te.updateQueue,v=te.lastBaseUpdate,v!==f&&(v===null?te.firstBaseUpdate=O:v.next=O,te.lastBaseUpdate=j))}if(d!==null){var re=c.baseState;f=0,te=O=j=null,v=d;do{var ee=v.lane,we=v.eventTime;if((a&ee)===ee){te!==null&&(te=te.next={eventTime:we,lane:0,tag:v.tag,payload:v.payload,callback:v.callback,next:null});e:{var _e=t,Ee=v;switch(ee=n,we=o,Ee.tag){case 1:if(_e=Ee.payload,typeof _e=="function"){re=_e.call(we,re,ee);break e}re=_e;break e;case 3:_e.flags=_e.flags&-65537|128;case 0:if(_e=Ee.payload,ee=typeof _e=="function"?_e.call(we,re,ee):_e,ee==null)break e;re=L({},re,ee);break e;case 2:Bs=!0}}v.callback!==null&&v.lane!==0&&(t.flags|=64,ee=c.effects,ee===null?c.effects=[v]:ee.push(v))}else we={eventTime:we,lane:ee,tag:v.tag,payload:v.payload,callback:v.callback,next:null},te===null?(O=te=we,j=re):te=te.next=we,f|=ee;if(v=v.next,v===null){if(v=c.shared.pending,v===null)break;ee=v,v=ee.next,ee.next=null,c.lastBaseUpdate=ee,c.shared.pending=null}}while(!0);if(te===null&&(j=re),c.baseState=j,c.firstBaseUpdate=O,c.lastBaseUpdate=te,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else d===null&&(c.shared.lanes=0);yo|=f,t.lanes=f,t.memoizedState=re}}function ef(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var Wi={},Gr=Os(Wi),Vi=Os(Wi),Gi=Os(Wi);function go(t){if(t===Wi)throw Error(i(174));return t}function dd(t,n){switch(xt(Gi,n),xt(Vi,t),xt(Gr,Wi),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:zt(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=zt(n,t)}wt(Gr),xt(Gr,n)}function Jo(){wt(Gr),wt(Vi),wt(Gi)}function tf(t){go(Gi.current);var n=go(Gr.current),o=zt(n,t.type);n!==o&&(xt(Vi,t),xt(Gr,o))}function ud(t){Vi.current===t&&(wt(Gr),wt(Vi))}var Ct=Os(0);function ml(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var pd=[];function fd(){for(var t=0;t<pd.length;t++)pd[t]._workInProgressVersionPrimary=null;pd.length=0}var gl=fe.ReactCurrentDispatcher,hd=fe.ReactCurrentBatchConfig,xo=0,$t=null,Kt=null,on=null,xl=!1,qi=!1,Ki=0,tx=0;function vn(){throw Error(i(321))}function md(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!wr(t[o],n[o]))return!1;return!0}function gd(t,n,o,a,c,d){if(xo=d,$t=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,gl.current=t===null||t.memoizedState===null?ox:ix,t=o(a,c),qi){d=0;do{if(qi=!1,Ki=0,25<=d)throw Error(i(301));d+=1,on=Kt=null,n.updateQueue=null,gl.current=ax,t=o(a,c)}while(qi)}if(gl.current=vl,n=Kt!==null&&Kt.next!==null,xo=0,on=Kt=$t=null,xl=!1,n)throw Error(i(300));return t}function xd(){var t=Ki!==0;return Ki=0,t}function qr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?$t.memoizedState=on=t:on=on.next=t,on}function sr(){if(Kt===null){var t=$t.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var n=on===null?$t.memoizedState:on.next;if(n!==null)on=n,Kt=t;else{if(t===null)throw Error(i(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},on===null?$t.memoizedState=on=t:on=on.next=t}return on}function Yi(t,n){return typeof n=="function"?n(t):n}function yd(t){var n=sr(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=Kt,c=a.baseQueue,d=o.pending;if(d!==null){if(c!==null){var f=c.next;c.next=d.next,d.next=f}a.baseQueue=c=d,o.pending=null}if(c!==null){d=c.next,a=a.baseState;var v=f=null,j=null,O=d;do{var te=O.lane;if((xo&te)===te)j!==null&&(j=j.next={lane:0,action:O.action,hasEagerState:O.hasEagerState,eagerState:O.eagerState,next:null}),a=O.hasEagerState?O.eagerState:t(a,O.action);else{var re={lane:te,action:O.action,hasEagerState:O.hasEagerState,eagerState:O.eagerState,next:null};j===null?(v=j=re,f=a):j=j.next=re,$t.lanes|=te,yo|=te}O=O.next}while(O!==null&&O!==d);j===null?f=a:j.next=v,wr(a,n.memoizedState)||(Tn=!0),n.memoizedState=a,n.baseState=f,n.baseQueue=j,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do d=c.lane,$t.lanes|=d,yo|=d,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function bd(t){var n=sr(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,d=n.memoizedState;if(c!==null){o.pending=null;var f=c=c.next;do d=t(d,f.action),f=f.next;while(f!==c);wr(d,n.memoizedState)||(Tn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),o.lastRenderedState=d}return[d,a]}function nf(){}function rf(t,n){var o=$t,a=sr(),c=n(),d=!wr(a.memoizedState,c);if(d&&(a.memoizedState=c,Tn=!0),a=a.queue,vd(af.bind(null,o,a,t),[t]),a.getSnapshot!==n||d||on!==null&&on.memoizedState.tag&1){if(o.flags|=2048,Qi(9,of.bind(null,o,a,c,n),void 0,null),an===null)throw Error(i(349));(xo&30)!==0||sf(o,n,c)}return c}function sf(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=$t.updateQueue,n===null?(n={lastEffect:null,stores:null},$t.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function of(t,n,o,a){n.value=o,n.getSnapshot=a,lf(n)&&cf(t)}function af(t,n,o){return o(function(){lf(n)&&cf(t)})}function lf(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!wr(t,o)}catch{return!0}}function cf(t){var n=ys(t,1);n!==null&&_r(n,t,1,-1)}function df(t){var n=qr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:t},n.queue=t,t=t.dispatch=sx.bind(null,$t,t),[n.memoizedState,t]}function Qi(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=$t.updateQueue,n===null?(n={lastEffect:null,stores:null},$t.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function uf(){return sr().memoizedState}function yl(t,n,o,a){var c=qr();$t.flags|=t,c.memoizedState=Qi(1|n,o,void 0,a===void 0?null:a)}function bl(t,n,o,a){var c=sr();a=a===void 0?null:a;var d=void 0;if(Kt!==null){var f=Kt.memoizedState;if(d=f.destroy,a!==null&&md(a,f.deps)){c.memoizedState=Qi(n,o,d,a);return}}$t.flags|=t,c.memoizedState=Qi(1|n,o,d,a)}function pf(t,n){return yl(8390656,8,t,n)}function vd(t,n){return bl(2048,8,t,n)}function ff(t,n){return bl(4,2,t,n)}function hf(t,n){return bl(4,4,t,n)}function mf(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function gf(t,n,o){return o=o!=null?o.concat([t]):null,bl(4,4,mf.bind(null,n,t),o)}function wd(){}function xf(t,n){var o=sr();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&md(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function yf(t,n){var o=sr();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&md(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function bf(t,n,o){return(xo&21)===0?(t.baseState&&(t.baseState=!1,Tn=!0),t.memoizedState=o):(wr(o,n)||(o=$n(),$t.lanes|=o,yo|=o,t.baseState=!0),n)}function nx(t,n){var o=Je;Je=o!==0&&4>o?o:4,t(!0);var a=hd.transition;hd.transition={};try{t(!1),n()}finally{Je=o,hd.transition=a}}function vf(){return sr().memoizedState}function rx(t,n,o){var a=Gs(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},wf(t))Sf(n,o);else if(o=Xp(t,n,o,a),o!==null){var c=kn();_r(o,t,a,c),jf(o,n,a)}}function sx(t,n,o){var a=Gs(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(wf(t))Sf(n,c);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var f=n.lastRenderedState,v=d(f,o);if(c.hasEagerState=!0,c.eagerState=v,wr(v,f)){var j=n.interleaved;j===null?(c.next=c,ld(n)):(c.next=j.next,j.next=c),n.interleaved=c;return}}catch{}finally{}o=Xp(t,n,c,a),o!==null&&(c=kn(),_r(o,t,a,c),jf(o,n,a))}}function wf(t){var n=t.alternate;return t===$t||n!==null&&n===$t}function Sf(t,n){qi=xl=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function jf(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,is(t,o)}}var vl={readContext:rr,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},ox={readContext:rr,useCallback:function(t,n){return qr().memoizedState=[t,n===void 0?null:n],t},useContext:rr,useEffect:pf,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,yl(4194308,4,mf.bind(null,n,t),o)},useLayoutEffect:function(t,n){return yl(4194308,4,t,n)},useInsertionEffect:function(t,n){return yl(4,2,t,n)},useMemo:function(t,n){var o=qr();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=qr();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=rx.bind(null,$t,t),[a.memoizedState,t]},useRef:function(t){var n=qr();return t={current:t},n.memoizedState=t},useState:df,useDebugValue:wd,useDeferredValue:function(t){return qr().memoizedState=t},useTransition:function(){var t=df(!1),n=t[0];return t=nx.bind(null,t[1]),qr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=$t,c=qr();if(Nt){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),an===null)throw Error(i(349));(xo&30)!==0||sf(a,n,o)}c.memoizedState=o;var d={value:o,getSnapshot:n};return c.queue=d,pf(af.bind(null,a,d,t),[t]),a.flags|=2048,Qi(9,of.bind(null,a,d,o,n),void 0,null),o},useId:function(){var t=qr(),n=an.identifierPrefix;if(Nt){var o=xs,a=gs;o=(a&~(1<<32-xn(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=Ki++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=tx++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},ix={readContext:rr,useCallback:xf,useContext:rr,useEffect:vd,useImperativeHandle:gf,useInsertionEffect:ff,useLayoutEffect:hf,useMemo:yf,useReducer:yd,useRef:uf,useState:function(){return yd(Yi)},useDebugValue:wd,useDeferredValue:function(t){var n=sr();return bf(n,Kt.memoizedState,t)},useTransition:function(){var t=yd(Yi)[0],n=sr().memoizedState;return[t,n]},useMutableSource:nf,useSyncExternalStore:rf,useId:vf,unstable_isNewReconciler:!1},ax={readContext:rr,useCallback:xf,useContext:rr,useEffect:vd,useImperativeHandle:gf,useInsertionEffect:ff,useLayoutEffect:hf,useMemo:yf,useReducer:bd,useRef:uf,useState:function(){return bd(Yi)},useDebugValue:wd,useDeferredValue:function(t){var n=sr();return Kt===null?n.memoizedState=t:bf(n,Kt.memoizedState,t)},useTransition:function(){var t=bd(Yi)[0],n=sr().memoizedState;return[t,n]},useMutableSource:nf,useSyncExternalStore:rf,useId:vf,unstable_isNewReconciler:!1};function jr(t,n){if(t&&t.defaultProps){n=L({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function Sd(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:L({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var wl={isMounted:function(t){return(t=t._reactInternals)?dt(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=kn(),c=Gs(t),d=bs(a,c);d.payload=n,o!=null&&(d.callback=o),n=Hs(t,d,c),n!==null&&(_r(n,t,c,a),fl(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=kn(),c=Gs(t),d=bs(a,c);d.tag=1,d.payload=n,o!=null&&(d.callback=o),n=Hs(t,d,c),n!==null&&(_r(n,t,c,a),fl(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=kn(),a=Gs(t),c=bs(o,a);c.tag=2,n!=null&&(c.callback=n),n=Hs(t,c,a),n!==null&&(_r(n,t,a,o),fl(n,t,a))}};function Nf(t,n,o,a,c,d,f){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,d,f):n.prototype&&n.prototype.isPureReactComponent?!zi(o,a)||!zi(c,d):!0}function kf(t,n,o){var a=!1,c=Fs,d=n.contextType;return typeof d=="object"&&d!==null?d=rr(d):(c=An(n)?po:bn.current,a=n.contextTypes,d=(a=a!=null)?Vo(t,c):Fs),n=new n(o,d),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=wl,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=d),n}function _f(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&wl.enqueueReplaceState(n,n.state,null)}function jd(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},cd(t);var d=n.contextType;typeof d=="object"&&d!==null?c.context=rr(d):(d=An(n)?po:bn.current,c.context=Vo(t,d)),c.state=t.memoizedState,d=n.getDerivedStateFromProps,typeof d=="function"&&(Sd(t,n,d,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&wl.enqueueReplaceState(c,c.state,null),hl(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function Zo(t,n){try{var o="",a=n;do o+=Le(a),a=a.return;while(a);var c=o}catch(d){c=`
Error generating stack: `+d.message+`
`+d.stack}return{value:t,source:n,stack:c,digest:null}}function Nd(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function kd(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var lx=typeof WeakMap=="function"?WeakMap:Map;function Ef(t,n,o){o=bs(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){Cl||(Cl=!0,Dd=a),kd(t,n)},o}function Cf(t,n,o){o=bs(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){kd(t,n)}}var d=t.stateNode;return d!==null&&typeof d.componentDidCatch=="function"&&(o.callback=function(){kd(t,n),typeof a!="function"&&(Ws===null?Ws=new Set([this]):Ws.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),o}function $f(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new lx;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=Sx.bind(null,t,n,o),n.then(t,t))}function Rf(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function If(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=bs(-1,1),n.tag=2,Hs(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var cx=fe.ReactCurrentOwner,Tn=!1;function Nn(t,n,o,a){n.child=t===null?Qp(n,null,o,a):Yo(n,t.child,o,a)}function Af(t,n,o,a,c){o=o.render;var d=n.ref;return Xo(n,c),a=gd(t,n,o,a,d,c),o=xd(),t!==null&&!Tn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,vs(t,n,c)):(Nt&&o&&Zc(n),n.flags|=1,Nn(t,n,a,c),n.child)}function Tf(t,n,o,a,c){if(t===null){var d=o.type;return typeof d=="function"&&!qd(d)&&d.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=d,Pf(t,n,d,a,c)):(t=Pl(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,(t.lanes&c)===0){var f=d.memoizedProps;if(o=o.compare,o=o!==null?o:zi,o(f,a)&&t.ref===n.ref)return vs(t,n,c)}return n.flags|=1,t=Ks(d,a),t.ref=n.ref,t.return=n,n.child=t}function Pf(t,n,o,a,c){if(t!==null){var d=t.memoizedProps;if(zi(d,a)&&t.ref===n.ref)if(Tn=!1,n.pendingProps=a=d,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Tn=!0);else return n.lanes=t.lanes,vs(t,n,c)}return _d(t,n,o,a,c)}function Mf(t,n,o){var a=n.pendingProps,c=a.children,d=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},xt(ti,Gn),Gn|=o;else{if((o&1073741824)===0)return t=d!==null?d.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,xt(ti,Gn),Gn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=d!==null?d.baseLanes:o,xt(ti,Gn),Gn|=a}else d!==null?(a=d.baseLanes|o,n.memoizedState=null):a=o,xt(ti,Gn),Gn|=a;return Nn(t,n,c,o),n.child}function zf(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function _d(t,n,o,a,c){var d=An(o)?po:bn.current;return d=Vo(n,d),Xo(n,c),o=gd(t,n,o,a,d,c),a=xd(),t!==null&&!Tn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,vs(t,n,c)):(Nt&&a&&Zc(n),n.flags|=1,Nn(t,n,o,c),n.child)}function Lf(t,n,o,a,c){if(An(o)){var d=!0;ol(n)}else d=!1;if(Xo(n,c),n.stateNode===null)jl(t,n),kf(n,o,a),jd(n,o,a,c),a=!0;else if(t===null){var f=n.stateNode,v=n.memoizedProps;f.props=v;var j=f.context,O=o.contextType;typeof O=="object"&&O!==null?O=rr(O):(O=An(o)?po:bn.current,O=Vo(n,O));var te=o.getDerivedStateFromProps,re=typeof te=="function"||typeof f.getSnapshotBeforeUpdate=="function";re||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==a||j!==O)&&_f(n,f,a,O),Bs=!1;var ee=n.memoizedState;f.state=ee,hl(n,a,f,c),j=n.memoizedState,v!==a||ee!==j||In.current||Bs?(typeof te=="function"&&(Sd(n,o,te,a),j=n.memoizedState),(v=Bs||Nf(n,o,v,a,ee,j,O))?(re||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=j),f.props=a,f.state=j,f.context=O,a=v):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{f=n.stateNode,Jp(t,n),v=n.memoizedProps,O=n.type===n.elementType?v:jr(n.type,v),f.props=O,re=n.pendingProps,ee=f.context,j=o.contextType,typeof j=="object"&&j!==null?j=rr(j):(j=An(o)?po:bn.current,j=Vo(n,j));var we=o.getDerivedStateFromProps;(te=typeof we=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==re||ee!==j)&&_f(n,f,a,j),Bs=!1,ee=n.memoizedState,f.state=ee,hl(n,a,f,c);var _e=n.memoizedState;v!==re||ee!==_e||In.current||Bs?(typeof we=="function"&&(Sd(n,o,we,a),_e=n.memoizedState),(O=Bs||Nf(n,o,O,a,ee,_e,j)||!1)?(te||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(a,_e,j),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(a,_e,j)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&ee===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&ee===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=_e),f.props=a,f.state=_e,f.context=j,a=O):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&ee===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&ee===t.memoizedState||(n.flags|=1024),a=!1)}return Ed(t,n,o,a,d,c)}function Ed(t,n,o,a,c,d){zf(t,n);var f=(n.flags&128)!==0;if(!a&&!f)return c&&Bp(n,o,!1),vs(t,n,d);a=n.stateNode,cx.current=n;var v=f&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&f?(n.child=Yo(n,t.child,null,d),n.child=Yo(n,null,v,d)):Nn(t,n,v,d),n.memoizedState=a.state,c&&Bp(n,o,!0),n.child}function Of(t){var n=t.stateNode;n.pendingContext?Fp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&Fp(t,n.context,!1),dd(t,n.containerInfo)}function Ff(t,n,o,a,c){return Ko(),rd(c),n.flags|=256,Nn(t,n,o,a),n.child}var Cd={dehydrated:null,treeContext:null,retryLane:0};function $d(t){return{baseLanes:t,cachePool:null,transitions:null}}function Df(t,n,o){var a=n.pendingProps,c=Ct.current,d=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(c&2)!==0),v?(d=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),xt(Ct,c&1),t===null)return nd(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=a.children,t=a.fallback,d?(a=n.mode,d=n.child,f={mode:"hidden",children:f},(a&1)===0&&d!==null?(d.childLanes=0,d.pendingProps=f):d=Ml(f,a,0,null),t=So(t,a,o,null),d.return=n,t.return=n,d.sibling=t,n.child=d,n.child.memoizedState=$d(o),n.memoizedState=Cd,t):Rd(n,f));if(c=t.memoizedState,c!==null&&(v=c.dehydrated,v!==null))return dx(t,n,f,a,v,c,o);if(d){d=a.fallback,f=n.mode,c=t.child,v=c.sibling;var j={mode:"hidden",children:a.children};return(f&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=j,n.deletions=null):(a=Ks(c,j),a.subtreeFlags=c.subtreeFlags&14680064),v!==null?d=Ks(v,d):(d=So(d,f,o,null),d.flags|=2),d.return=n,a.return=n,a.sibling=d,n.child=a,a=d,d=n.child,f=t.child.memoizedState,f=f===null?$d(o):{baseLanes:f.baseLanes|o,cachePool:null,transitions:f.transitions},d.memoizedState=f,d.childLanes=t.childLanes&~o,n.memoizedState=Cd,a}return d=t.child,t=d.sibling,a=Ks(d,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function Rd(t,n){return n=Ml({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function Sl(t,n,o,a){return a!==null&&rd(a),Yo(n,t.child,null,o),t=Rd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function dx(t,n,o,a,c,d,f){if(o)return n.flags&256?(n.flags&=-257,a=Nd(Error(i(422))),Sl(t,n,f,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(d=a.fallback,c=n.mode,a=Ml({mode:"visible",children:a.children},c,0,null),d=So(d,c,f,null),d.flags|=2,a.return=n,d.return=n,a.sibling=d,n.child=a,(n.mode&1)!==0&&Yo(n,t.child,null,f),n.child.memoizedState=$d(f),n.memoizedState=Cd,d);if((n.mode&1)===0)return Sl(t,n,f,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var v=a.dgst;return a=v,d=Error(i(419)),a=Nd(d,a,void 0),Sl(t,n,f,a)}if(v=(f&t.childLanes)!==0,Tn||v){if(a=an,a!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|f))!==0?0:c,c!==0&&c!==d.retryLane&&(d.retryLane=c,ys(t,c),_r(a,t,c,-1))}return Gd(),a=Nd(Error(i(421))),Sl(t,n,f,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=jx.bind(null,t),c._reactRetry=n,null):(t=d.treeContext,Vn=Ls(c.nextSibling),Wn=n,Nt=!0,Sr=null,t!==null&&(tr[nr++]=gs,tr[nr++]=xs,tr[nr++]=fo,gs=t.id,xs=t.overflow,fo=n),n=Rd(n,a.children),n.flags|=4096,n)}function Bf(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),ad(t.return,n,o)}function Id(t,n,o,a,c){var d=t.memoizedState;d===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(d.isBackwards=n,d.rendering=null,d.renderingStartTime=0,d.last=a,d.tail=o,d.tailMode=c)}function Hf(t,n,o){var a=n.pendingProps,c=a.revealOrder,d=a.tail;if(Nn(t,n,a.children,o),a=Ct.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bf(t,o,n);else if(t.tag===19)Bf(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(xt(Ct,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&ml(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),Id(n,!1,c,o,d);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&ml(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}Id(n,!0,o,null,d);break;case"together":Id(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function jl(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function vs(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),yo|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=Ks(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=Ks(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function ux(t,n,o){switch(n.tag){case 3:Of(n),Ko();break;case 5:tf(n);break;case 1:An(n.type)&&ol(n);break;case 4:dd(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;xt(ul,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(xt(Ct,Ct.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?Df(t,n,o):(xt(Ct,Ct.current&1),t=vs(t,n,o),t!==null?t.sibling:null);xt(Ct,Ct.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return Hf(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),xt(Ct,Ct.current),a)break;return null;case 22:case 23:return n.lanes=0,Mf(t,n,o)}return vs(t,n,o)}var Uf,Ad,Wf,Vf;Uf=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Ad=function(){},Wf=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,go(Gr.current);var d=null;switch(o){case"input":c=Vt(t,c),a=Vt(t,a),d=[];break;case"select":c=L({},c,{value:void 0}),a=L({},a,{value:void 0}),d=[];break;case"textarea":c=jt(t,c),a=jt(t,a),d=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=nl)}ur(o,a);var f;o=null;for(O in c)if(!a.hasOwnProperty(O)&&c.hasOwnProperty(O)&&c[O]!=null)if(O==="style"){var v=c[O];for(f in v)v.hasOwnProperty(f)&&(o||(o={}),o[f]="")}else O!=="dangerouslySetInnerHTML"&&O!=="children"&&O!=="suppressContentEditableWarning"&&O!=="suppressHydrationWarning"&&O!=="autoFocus"&&(u.hasOwnProperty(O)?d||(d=[]):(d=d||[]).push(O,null));for(O in a){var j=a[O];if(v=c!=null?c[O]:void 0,a.hasOwnProperty(O)&&j!==v&&(j!=null||v!=null))if(O==="style")if(v){for(f in v)!v.hasOwnProperty(f)||j&&j.hasOwnProperty(f)||(o||(o={}),o[f]="");for(f in j)j.hasOwnProperty(f)&&v[f]!==j[f]&&(o||(o={}),o[f]=j[f])}else o||(d||(d=[]),d.push(O,o)),o=j;else O==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,v=v?v.__html:void 0,j!=null&&v!==j&&(d=d||[]).push(O,j)):O==="children"?typeof j!="string"&&typeof j!="number"||(d=d||[]).push(O,""+j):O!=="suppressContentEditableWarning"&&O!=="suppressHydrationWarning"&&(u.hasOwnProperty(O)?(j!=null&&O==="onScroll"&&vt("scroll",t),d||v===j||(d=[])):(d=d||[]).push(O,j))}o&&(d=d||[]).push("style",o);var O=d;(n.updateQueue=O)&&(n.flags|=4)}},Vf=function(t,n,o,a){o!==a&&(n.flags|=4)};function Xi(t,n){if(!Nt)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function wn(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function px(t,n,o){var a=n.pendingProps;switch(ed(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wn(n),null;case 1:return An(n.type)&&sl(),wn(n),null;case 3:return a=n.stateNode,Jo(),wt(In),wt(bn),fd(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(cl(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Sr!==null&&(Ud(Sr),Sr=null))),Ad(t,n),wn(n),null;case 5:ud(n);var c=go(Gi.current);if(o=n.type,t!==null&&n.stateNode!=null)Wf(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return wn(n),null}if(t=go(Gr.current),cl(n)){a=n.stateNode,o=n.type;var d=n.memoizedProps;switch(a[Vr]=n,a[Bi]=d,t=(n.mode&1)!==0,o){case"dialog":vt("cancel",a),vt("close",a);break;case"iframe":case"object":case"embed":vt("load",a);break;case"video":case"audio":for(c=0;c<Oi.length;c++)vt(Oi[c],a);break;case"source":vt("error",a);break;case"img":case"image":case"link":vt("error",a),vt("load",a);break;case"details":vt("toggle",a);break;case"input":cn(a,d),vt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!d.multiple},vt("invalid",a);break;case"textarea":tt(a,d),vt("invalid",a)}ur(o,d),c=null;for(var f in d)if(d.hasOwnProperty(f)){var v=d[f];f==="children"?typeof v=="string"?a.textContent!==v&&(d.suppressHydrationWarning!==!0&&tl(a.textContent,v,t),c=["children",v]):typeof v=="number"&&a.textContent!==""+v&&(d.suppressHydrationWarning!==!0&&tl(a.textContent,v,t),c=["children",""+v]):u.hasOwnProperty(f)&&v!=null&&f==="onScroll"&&vt("scroll",a)}switch(o){case"input":Mt(a),yt(a,d,!0);break;case"textarea":Mt(a),Ze(a);break;case"select":case"option":break;default:typeof d.onClick=="function"&&(a.onclick=nl)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Gt(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=f.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=f.createElement(o,{is:a.is}):(t=f.createElement(o),o==="select"&&(f=t,a.multiple?f.multiple=!0:a.size&&(f.size=a.size))):t=f.createElementNS(t,o),t[Vr]=n,t[Bi]=a,Uf(t,n,!1,!1),n.stateNode=t;e:{switch(f=Pr(o,a),o){case"dialog":vt("cancel",t),vt("close",t),c=a;break;case"iframe":case"object":case"embed":vt("load",t),c=a;break;case"video":case"audio":for(c=0;c<Oi.length;c++)vt(Oi[c],t);c=a;break;case"source":vt("error",t),c=a;break;case"img":case"image":case"link":vt("error",t),vt("load",t),c=a;break;case"details":vt("toggle",t),c=a;break;case"input":cn(t,a),c=Vt(t,a),vt("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=L({},a,{value:void 0}),vt("invalid",t);break;case"textarea":tt(t,a),c=jt(t,a),vt("invalid",t);break;default:c=a}ur(o,c),v=c;for(d in v)if(v.hasOwnProperty(d)){var j=v[d];d==="style"?Tr(t,j):d==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Zt(t,j)):d==="children"?typeof j=="string"?(o!=="textarea"||j!=="")&&Tt(t,j):typeof j=="number"&&Tt(t,""+j):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(u.hasOwnProperty(d)?j!=null&&d==="onScroll"&&vt("scroll",t):j!=null&&E(t,d,j,f))}switch(o){case"input":Mt(t),yt(t,a,!1);break;case"textarea":Mt(t),Ze(t);break;case"option":a.value!=null&&t.setAttribute("value",""+de(a.value));break;case"select":t.multiple=!!a.multiple,d=a.value,d!=null?Qe(t,!!a.multiple,d,!1):a.defaultValue!=null&&Qe(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=nl)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return wn(n),null;case 6:if(t&&n.stateNode!=null)Vf(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=go(Gi.current),go(Gr.current),cl(n)){if(a=n.stateNode,o=n.memoizedProps,a[Vr]=n,(d=a.nodeValue!==o)&&(t=Wn,t!==null))switch(t.tag){case 3:tl(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&tl(a.nodeValue,o,(t.mode&1)!==0)}d&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[Vr]=n,n.stateNode=a}return wn(n),null;case 13:if(wt(Ct),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Nt&&Vn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)qp(),Ko(),n.flags|=98560,d=!1;else if(d=cl(n),a!==null&&a.dehydrated!==null){if(t===null){if(!d)throw Error(i(318));if(d=n.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(i(317));d[Vr]=n}else Ko(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;wn(n),d=!1}else Sr!==null&&(Ud(Sr),Sr=null),d=!0;if(!d)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(Ct.current&1)!==0?Yt===0&&(Yt=3):Gd())),n.updateQueue!==null&&(n.flags|=4),wn(n),null);case 4:return Jo(),Ad(t,n),t===null&&Fi(n.stateNode.containerInfo),wn(n),null;case 10:return id(n.type._context),wn(n),null;case 17:return An(n.type)&&sl(),wn(n),null;case 19:if(wt(Ct),d=n.memoizedState,d===null)return wn(n),null;if(a=(n.flags&128)!==0,f=d.rendering,f===null)if(a)Xi(d,!1);else{if(Yt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=ml(t),f!==null){for(n.flags|=128,Xi(d,!1),a=f.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)d=o,t=a,d.flags&=14680066,f=d.alternate,f===null?(d.childLanes=0,d.lanes=t,d.child=null,d.subtreeFlags=0,d.memoizedProps=null,d.memoizedState=null,d.updateQueue=null,d.dependencies=null,d.stateNode=null):(d.childLanes=f.childLanes,d.lanes=f.lanes,d.child=f.child,d.subtreeFlags=0,d.deletions=null,d.memoizedProps=f.memoizedProps,d.memoizedState=f.memoizedState,d.updateQueue=f.updateQueue,d.type=f.type,t=f.dependencies,d.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return xt(Ct,Ct.current&1|2),n.child}t=t.sibling}d.tail!==null&&ut()>ni&&(n.flags|=128,a=!0,Xi(d,!1),n.lanes=4194304)}else{if(!a)if(t=ml(f),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),Xi(d,!0),d.tail===null&&d.tailMode==="hidden"&&!f.alternate&&!Nt)return wn(n),null}else 2*ut()-d.renderingStartTime>ni&&o!==1073741824&&(n.flags|=128,a=!0,Xi(d,!1),n.lanes=4194304);d.isBackwards?(f.sibling=n.child,n.child=f):(o=d.last,o!==null?o.sibling=f:n.child=f,d.last=f)}return d.tail!==null?(n=d.tail,d.rendering=n,d.tail=n.sibling,d.renderingStartTime=ut(),n.sibling=null,o=Ct.current,xt(Ct,a?o&1|2:o&1),n):(wn(n),null);case 22:case 23:return Vd(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Gn&1073741824)!==0&&(wn(n),n.subtreeFlags&6&&(n.flags|=8192)):wn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function fx(t,n){switch(ed(n),n.tag){case 1:return An(n.type)&&sl(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Jo(),wt(In),wt(bn),fd(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return ud(n),null;case 13:if(wt(Ct),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));Ko()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return wt(Ct),null;case 4:return Jo(),null;case 10:return id(n.type._context),null;case 22:case 23:return Vd(),null;case 24:return null;default:return null}}var Nl=!1,Sn=!1,hx=typeof WeakSet=="function"?WeakSet:Set,Ne=null;function ei(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){It(t,n,a)}else o.current=null}function Td(t,n,o){try{o()}catch(a){It(t,n,a)}}var Gf=!1;function mx(t,n){if(Vc=Hn,t=jp(),Lc(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,d=a.focusNode;a=a.focusOffset;try{o.nodeType,d.nodeType}catch{o=null;break e}var f=0,v=-1,j=-1,O=0,te=0,re=t,ee=null;t:for(;;){for(var we;re!==o||c!==0&&re.nodeType!==3||(v=f+c),re!==d||a!==0&&re.nodeType!==3||(j=f+a),re.nodeType===3&&(f+=re.nodeValue.length),(we=re.firstChild)!==null;)ee=re,re=we;for(;;){if(re===t)break t;if(ee===o&&++O===c&&(v=f),ee===d&&++te===a&&(j=f),(we=re.nextSibling)!==null)break;re=ee,ee=re.parentNode}re=we}o=v===-1||j===-1?null:{start:v,end:j}}else o=null}o=o||{start:0,end:0}}else o=null;for(Gc={focusedElem:t,selectionRange:o},Hn=!1,Ne=n;Ne!==null;)if(n=Ne,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Ne=t;else for(;Ne!==null;){n=Ne;try{var _e=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(_e!==null){var Ee=_e.memoizedProps,Pt=_e.memoizedState,R=n.stateNode,_=R.getSnapshotBeforeUpdate(n.elementType===n.type?Ee:jr(n.type,Ee),Pt);R.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var M=n.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(ce){It(n,n.return,ce)}if(t=n.sibling,t!==null){t.return=n.return,Ne=t;break}Ne=n.return}return _e=Gf,Gf=!1,_e}function Ji(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var d=c.destroy;c.destroy=void 0,d!==void 0&&Td(n,o,d)}c=c.next}while(c!==a)}}function kl(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function Pd(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function qf(t){var n=t.alternate;n!==null&&(t.alternate=null,qf(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[Vr],delete n[Bi],delete n[Qc],delete n[Xg],delete n[Jg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Kf(t){return t.tag===5||t.tag===3||t.tag===4}function Yf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Kf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Md(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=nl));else if(a!==4&&(t=t.child,t!==null))for(Md(t,n,o),t=t.sibling;t!==null;)Md(t,n,o),t=t.sibling}function zd(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(zd(t,n,o),t=t.sibling;t!==null;)zd(t,n,o),t=t.sibling}var pn=null,Nr=!1;function Us(t,n,o){for(o=o.child;o!==null;)Qf(t,n,o),o=o.sibling}function Qf(t,n,o){if(Ft&&typeof Ft.onCommitFiberUnmount=="function")try{Ft.onCommitFiberUnmount(Xn,o)}catch{}switch(o.tag){case 5:Sn||ei(o,n);case 6:var a=pn,c=Nr;pn=null,Us(t,n,o),pn=a,Nr=c,pn!==null&&(Nr?(t=pn,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):pn.removeChild(o.stateNode));break;case 18:pn!==null&&(Nr?(t=pn,o=o.stateNode,t.nodeType===8?Yc(t.parentNode,o):t.nodeType===1&&Yc(t,o),mt(t)):Yc(pn,o.stateNode));break;case 4:a=pn,c=Nr,pn=o.stateNode.containerInfo,Nr=!0,Us(t,n,o),pn=a,Nr=c;break;case 0:case 11:case 14:case 15:if(!Sn&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var d=c,f=d.destroy;d=d.tag,f!==void 0&&((d&2)!==0||(d&4)!==0)&&Td(o,n,f),c=c.next}while(c!==a)}Us(t,n,o);break;case 1:if(!Sn&&(ei(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(v){It(o,n,v)}Us(t,n,o);break;case 21:Us(t,n,o);break;case 22:o.mode&1?(Sn=(a=Sn)||o.memoizedState!==null,Us(t,n,o),Sn=a):Us(t,n,o);break;default:Us(t,n,o)}}function Xf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new hx),n.forEach(function(a){var c=Nx.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function kr(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var d=t,f=n,v=f;e:for(;v!==null;){switch(v.tag){case 5:pn=v.stateNode,Nr=!1;break e;case 3:pn=v.stateNode.containerInfo,Nr=!0;break e;case 4:pn=v.stateNode.containerInfo,Nr=!0;break e}v=v.return}if(pn===null)throw Error(i(160));Qf(d,f,c),pn=null,Nr=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(O){It(c,n,O)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Jf(n,t),n=n.sibling}function Jf(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(kr(n,t),Kr(t),a&4){try{Ji(3,t,t.return),kl(3,t)}catch(Ee){It(t,t.return,Ee)}try{Ji(5,t,t.return)}catch(Ee){It(t,t.return,Ee)}}break;case 1:kr(n,t),Kr(t),a&512&&o!==null&&ei(o,o.return);break;case 5:if(kr(n,t),Kr(t),a&512&&o!==null&&ei(o,o.return),t.flags&32){var c=t.stateNode;try{Tt(c,"")}catch(Ee){It(t,t.return,Ee)}}if(a&4&&(c=t.stateNode,c!=null)){var d=t.memoizedProps,f=o!==null?o.memoizedProps:d,v=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{v==="input"&&d.type==="radio"&&d.name!=null&&st(c,d),Pr(v,f);var O=Pr(v,d);for(f=0;f<j.length;f+=2){var te=j[f],re=j[f+1];te==="style"?Tr(c,re):te==="dangerouslySetInnerHTML"?Zt(c,re):te==="children"?Tt(c,re):E(c,te,re,O)}switch(v){case"input":Ye(c,d);break;case"textarea":Jt(c,d);break;case"select":var ee=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!d.multiple;var we=d.value;we!=null?Qe(c,!!d.multiple,we,!1):ee!==!!d.multiple&&(d.defaultValue!=null?Qe(c,!!d.multiple,d.defaultValue,!0):Qe(c,!!d.multiple,d.multiple?[]:"",!1))}c[Bi]=d}catch(Ee){It(t,t.return,Ee)}}break;case 6:if(kr(n,t),Kr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,d=t.memoizedProps;try{c.nodeValue=d}catch(Ee){It(t,t.return,Ee)}}break;case 3:if(kr(n,t),Kr(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{mt(n.containerInfo)}catch(Ee){It(t,t.return,Ee)}break;case 4:kr(n,t),Kr(t);break;case 13:kr(n,t),Kr(t),c=t.child,c.flags&8192&&(d=c.memoizedState!==null,c.stateNode.isHidden=d,!d||c.alternate!==null&&c.alternate.memoizedState!==null||(Fd=ut())),a&4&&Xf(t);break;case 22:if(te=o!==null&&o.memoizedState!==null,t.mode&1?(Sn=(O=Sn)||te,kr(n,t),Sn=O):kr(n,t),Kr(t),a&8192){if(O=t.memoizedState!==null,(t.stateNode.isHidden=O)&&!te&&(t.mode&1)!==0)for(Ne=t,te=t.child;te!==null;){for(re=Ne=te;Ne!==null;){switch(ee=Ne,we=ee.child,ee.tag){case 0:case 11:case 14:case 15:Ji(4,ee,ee.return);break;case 1:ei(ee,ee.return);var _e=ee.stateNode;if(typeof _e.componentWillUnmount=="function"){a=ee,o=ee.return;try{n=a,_e.props=n.memoizedProps,_e.state=n.memoizedState,_e.componentWillUnmount()}catch(Ee){It(a,o,Ee)}}break;case 5:ei(ee,ee.return);break;case 22:if(ee.memoizedState!==null){th(re);continue}}we!==null?(we.return=ee,Ne=we):th(re)}te=te.sibling}e:for(te=null,re=t;;){if(re.tag===5){if(te===null){te=re;try{c=re.stateNode,O?(d=c.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none"):(v=re.stateNode,j=re.memoizedProps.style,f=j!=null&&j.hasOwnProperty("display")?j.display:null,v.style.display=dr("display",f))}catch(Ee){It(t,t.return,Ee)}}}else if(re.tag===6){if(te===null)try{re.stateNode.nodeValue=O?"":re.memoizedProps}catch(Ee){It(t,t.return,Ee)}}else if((re.tag!==22&&re.tag!==23||re.memoizedState===null||re===t)&&re.child!==null){re.child.return=re,re=re.child;continue}if(re===t)break e;for(;re.sibling===null;){if(re.return===null||re.return===t)break e;te===re&&(te=null),re=re.return}te===re&&(te=null),re.sibling.return=re.return,re=re.sibling}}break;case 19:kr(n,t),Kr(t),a&4&&Xf(t);break;case 21:break;default:kr(n,t),Kr(t)}}function Kr(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(Kf(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(Tt(c,""),a.flags&=-33);var d=Yf(t);zd(t,d,c);break;case 3:case 4:var f=a.stateNode.containerInfo,v=Yf(t);Md(t,v,f);break;default:throw Error(i(161))}}catch(j){It(t,t.return,j)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function gx(t,n,o){Ne=t,Zf(t)}function Zf(t,n,o){for(var a=(t.mode&1)!==0;Ne!==null;){var c=Ne,d=c.child;if(c.tag===22&&a){var f=c.memoizedState!==null||Nl;if(!f){var v=c.alternate,j=v!==null&&v.memoizedState!==null||Sn;v=Nl;var O=Sn;if(Nl=f,(Sn=j)&&!O)for(Ne=c;Ne!==null;)f=Ne,j=f.child,f.tag===22&&f.memoizedState!==null?nh(c):j!==null?(j.return=f,Ne=j):nh(c);for(;d!==null;)Ne=d,Zf(d),d=d.sibling;Ne=c,Nl=v,Sn=O}eh(t)}else(c.subtreeFlags&8772)!==0&&d!==null?(d.return=c,Ne=d):eh(t)}}function eh(t){for(;Ne!==null;){var n=Ne;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Sn||kl(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!Sn)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:jr(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var d=n.updateQueue;d!==null&&ef(n,d,a);break;case 3:var f=n.updateQueue;if(f!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}ef(n,f,o)}break;case 5:var v=n.stateNode;if(o===null&&n.flags&4){o=v;var j=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&o.focus();break;case"img":j.src&&(o.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var O=n.alternate;if(O!==null){var te=O.memoizedState;if(te!==null){var re=te.dehydrated;re!==null&&mt(re)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}Sn||n.flags&512&&Pd(n)}catch(ee){It(n,n.return,ee)}}if(n===t){Ne=null;break}if(o=n.sibling,o!==null){o.return=n.return,Ne=o;break}Ne=n.return}}function th(t){for(;Ne!==null;){var n=Ne;if(n===t){Ne=null;break}var o=n.sibling;if(o!==null){o.return=n.return,Ne=o;break}Ne=n.return}}function nh(t){for(;Ne!==null;){var n=Ne;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{kl(4,n)}catch(j){It(n,o,j)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(j){It(n,c,j)}}var d=n.return;try{Pd(n)}catch(j){It(n,d,j)}break;case 5:var f=n.return;try{Pd(n)}catch(j){It(n,f,j)}}}catch(j){It(n,n.return,j)}if(n===t){Ne=null;break}var v=n.sibling;if(v!==null){v.return=n.return,Ne=v;break}Ne=n.return}}var xx=Math.ceil,_l=fe.ReactCurrentDispatcher,Ld=fe.ReactCurrentOwner,or=fe.ReactCurrentBatchConfig,rt=0,an=null,Ht=null,fn=0,Gn=0,ti=Os(0),Yt=0,Zi=null,yo=0,El=0,Od=0,ea=null,Pn=null,Fd=0,ni=1/0,ws=null,Cl=!1,Dd=null,Ws=null,$l=!1,Vs=null,Rl=0,ta=0,Bd=null,Il=-1,Al=0;function kn(){return(rt&6)!==0?ut():Il!==-1?Il:Il=ut()}function Gs(t){return(t.mode&1)===0?1:(rt&2)!==0&&fn!==0?fn&-fn:ex.transition!==null?(Al===0&&(Al=$n()),Al):(t=Je,t!==0||(t=window.event,t=t===void 0?16:nn(t.type)),t)}function _r(t,n,o,a){if(50<ta)throw ta=0,Bd=null,Error(i(185));Zn(t,o,a),((rt&2)===0||t!==an)&&(t===an&&((rt&2)===0&&(El|=o),Yt===4&&qs(t,fn)),Mn(t,a),o===1&&rt===0&&(n.mode&1)===0&&(ni=ut()+500,il&&Ds()))}function Mn(t,n){var o=t.callbackNode;ki(t,n);var a=Bn(t,t===an?fn:0);if(a===0)o!==null&&Ot(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&Ot(o),n===1)t.tag===0?Zg(sh.bind(null,t)):Hp(sh.bind(null,t)),Yg(function(){(rt&6)===0&&Ds()}),o=null;else{switch(as(a)){case 1:o=Or;break;case 4:o=ss;break;case 16:o=tn;break;case 536870912:o=Fr;break;default:o=tn}o=ph(o,rh.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function rh(t,n){if(Il=-1,Al=0,(rt&6)!==0)throw Error(i(327));var o=t.callbackNode;if(ri()&&t.callbackNode!==o)return null;var a=Bn(t,t===an?fn:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=Tl(t,a);else{n=a;var c=rt;rt|=2;var d=ih();(an!==t||fn!==n)&&(ws=null,ni=ut()+500,vo(t,n));do try{vx();break}catch(v){oh(t,v)}while(!0);od(),_l.current=d,rt=c,Ht!==null?n=0:(an=null,fn=0,n=Yt)}if(n!==0){if(n===2&&(c=yr(t),c!==0&&(a=c,n=Hd(t,c))),n===1)throw o=Zi,vo(t,0),qs(t,a),Mn(t,ut()),o;if(n===6)qs(t,a);else{if(c=t.current.alternate,(a&30)===0&&!yx(c)&&(n=Tl(t,a),n===2&&(d=yr(t),d!==0&&(a=d,n=Hd(t,d))),n===1))throw o=Zi,vo(t,0),qs(t,a),Mn(t,ut()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:wo(t,Pn,ws);break;case 3:if(qs(t,a),(a&130023424)===a&&(n=Fd+500-ut(),10<n)){if(Bn(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){kn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=Kc(wo.bind(null,t,Pn,ws),n);break}wo(t,Pn,ws);break;case 4:if(qs(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var f=31-xn(a);d=1<<f,f=n[f],f>c&&(c=f),a&=~d}if(a=c,a=ut()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*xx(a/1960))-a,10<a){t.timeoutHandle=Kc(wo.bind(null,t,Pn,ws),a);break}wo(t,Pn,ws);break;case 5:wo(t,Pn,ws);break;default:throw Error(i(329))}}}return Mn(t,ut()),t.callbackNode===o?rh.bind(null,t):null}function Hd(t,n){var o=ea;return t.current.memoizedState.isDehydrated&&(vo(t,n).flags|=256),t=Tl(t,n),t!==2&&(n=Pn,Pn=o,n!==null&&Ud(n)),t}function Ud(t){Pn===null?Pn=t:Pn.push.apply(Pn,t)}function yx(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],d=c.getSnapshot;c=c.value;try{if(!wr(d(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function qs(t,n){for(n&=~Od,n&=~El,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-xn(n),a=1<<o;t[o]=-1,n&=~a}}function sh(t){if((rt&6)!==0)throw Error(i(327));ri();var n=Bn(t,0);if((n&1)===0)return Mn(t,ut()),null;var o=Tl(t,n);if(t.tag!==0&&o===2){var a=yr(t);a!==0&&(n=a,o=Hd(t,a))}if(o===1)throw o=Zi,vo(t,0),qs(t,n),Mn(t,ut()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,wo(t,Pn,ws),Mn(t,ut()),null}function Wd(t,n){var o=rt;rt|=1;try{return t(n)}finally{rt=o,rt===0&&(ni=ut()+500,il&&Ds())}}function bo(t){Vs!==null&&Vs.tag===0&&(rt&6)===0&&ri();var n=rt;rt|=1;var o=or.transition,a=Je;try{if(or.transition=null,Je=1,t)return t()}finally{Je=a,or.transition=o,rt=n,(rt&6)===0&&Ds()}}function Vd(){Gn=ti.current,wt(ti)}function vo(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Kg(o)),Ht!==null)for(o=Ht.return;o!==null;){var a=o;switch(ed(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&sl();break;case 3:Jo(),wt(In),wt(bn),fd();break;case 5:ud(a);break;case 4:Jo();break;case 13:wt(Ct);break;case 19:wt(Ct);break;case 10:id(a.type._context);break;case 22:case 23:Vd()}o=o.return}if(an=t,Ht=t=Ks(t.current,null),fn=Gn=n,Yt=0,Zi=null,Od=El=yo=0,Pn=ea=null,mo!==null){for(n=0;n<mo.length;n++)if(o=mo[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,d=o.pending;if(d!==null){var f=d.next;d.next=c,a.next=f}o.pending=a}mo=null}return t}function oh(t,n){do{var o=Ht;try{if(od(),gl.current=vl,xl){for(var a=$t.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}xl=!1}if(xo=0,on=Kt=$t=null,qi=!1,Ki=0,Ld.current=null,o===null||o.return===null){Yt=1,Zi=n,Ht=null;break}e:{var d=t,f=o.return,v=o,j=n;if(n=fn,v.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var O=j,te=v,re=te.tag;if((te.mode&1)===0&&(re===0||re===11||re===15)){var ee=te.alternate;ee?(te.updateQueue=ee.updateQueue,te.memoizedState=ee.memoizedState,te.lanes=ee.lanes):(te.updateQueue=null,te.memoizedState=null)}var we=Rf(f);if(we!==null){we.flags&=-257,If(we,f,v,d,n),we.mode&1&&$f(d,O,n),n=we,j=O;var _e=n.updateQueue;if(_e===null){var Ee=new Set;Ee.add(j),n.updateQueue=Ee}else _e.add(j);break e}else{if((n&1)===0){$f(d,O,n),Gd();break e}j=Error(i(426))}}else if(Nt&&v.mode&1){var Pt=Rf(f);if(Pt!==null){(Pt.flags&65536)===0&&(Pt.flags|=256),If(Pt,f,v,d,n),rd(Zo(j,v));break e}}d=j=Zo(j,v),Yt!==4&&(Yt=2),ea===null?ea=[d]:ea.push(d),d=f;do{switch(d.tag){case 3:d.flags|=65536,n&=-n,d.lanes|=n;var R=Ef(d,j,n);Zp(d,R);break e;case 1:v=j;var _=d.type,M=d.stateNode;if((d.flags&128)===0&&(typeof _.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Ws===null||!Ws.has(M)))){d.flags|=65536,n&=-n,d.lanes|=n;var ce=Cf(d,v,n);Zp(d,ce);break e}}d=d.return}while(d!==null)}lh(o)}catch(Re){n=Re,Ht===o&&o!==null&&(Ht=o=o.return);continue}break}while(!0)}function ih(){var t=_l.current;return _l.current=vl,t===null?vl:t}function Gd(){(Yt===0||Yt===3||Yt===2)&&(Yt=4),an===null||(yo&268435455)===0&&(El&268435455)===0||qs(an,fn)}function Tl(t,n){var o=rt;rt|=2;var a=ih();(an!==t||fn!==n)&&(ws=null,vo(t,n));do try{bx();break}catch(c){oh(t,c)}while(!0);if(od(),rt=o,_l.current=a,Ht!==null)throw Error(i(261));return an=null,fn=0,Yt}function bx(){for(;Ht!==null;)ah(Ht)}function vx(){for(;Ht!==null&&!rs();)ah(Ht)}function ah(t){var n=uh(t.alternate,t,Gn);t.memoizedProps=t.pendingProps,n===null?lh(t):Ht=n,Ld.current=null}function lh(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=px(o,n,Gn),o!==null){Ht=o;return}}else{if(o=fx(o,n),o!==null){o.flags&=32767,Ht=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Yt=6,Ht=null;return}}if(n=n.sibling,n!==null){Ht=n;return}Ht=n=t}while(n!==null);Yt===0&&(Yt=5)}function wo(t,n,o){var a=Je,c=or.transition;try{or.transition=null,Je=1,wx(t,n,o,a)}finally{or.transition=c,Je=a}return null}function wx(t,n,o,a){do ri();while(Vs!==null);if((rt&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var d=o.lanes|o.childLanes;if(er(t,d),t===an&&(Ht=an=null,fn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||$l||($l=!0,ph(tn,function(){return ri(),null})),d=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||d){d=or.transition,or.transition=null;var f=Je;Je=1;var v=rt;rt|=4,Ld.current=null,mx(t,o),Jf(o,t),Bg(Gc),Hn=!!Vc,Gc=Vc=null,t.current=o,gx(o),mn(),rt=v,Je=f,or.transition=d}else t.current=o;if($l&&($l=!1,Vs=t,Rl=c),d=t.pendingLanes,d===0&&(Ws=null),xr(o.stateNode),Mn(t,ut()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(Cl)throw Cl=!1,t=Dd,Dd=null,t;return(Rl&1)!==0&&t.tag!==0&&ri(),d=t.pendingLanes,(d&1)!==0?t===Bd?ta++:(ta=0,Bd=t):ta=0,Ds(),null}function ri(){if(Vs!==null){var t=as(Rl),n=or.transition,o=Je;try{if(or.transition=null,Je=16>t?16:t,Vs===null)var a=!1;else{if(t=Vs,Vs=null,Rl=0,(rt&6)!==0)throw Error(i(331));var c=rt;for(rt|=4,Ne=t.current;Ne!==null;){var d=Ne,f=d.child;if((Ne.flags&16)!==0){var v=d.deletions;if(v!==null){for(var j=0;j<v.length;j++){var O=v[j];for(Ne=O;Ne!==null;){var te=Ne;switch(te.tag){case 0:case 11:case 15:Ji(8,te,d)}var re=te.child;if(re!==null)re.return=te,Ne=re;else for(;Ne!==null;){te=Ne;var ee=te.sibling,we=te.return;if(qf(te),te===O){Ne=null;break}if(ee!==null){ee.return=we,Ne=ee;break}Ne=we}}}var _e=d.alternate;if(_e!==null){var Ee=_e.child;if(Ee!==null){_e.child=null;do{var Pt=Ee.sibling;Ee.sibling=null,Ee=Pt}while(Ee!==null)}}Ne=d}}if((d.subtreeFlags&2064)!==0&&f!==null)f.return=d,Ne=f;else e:for(;Ne!==null;){if(d=Ne,(d.flags&2048)!==0)switch(d.tag){case 0:case 11:case 15:Ji(9,d,d.return)}var R=d.sibling;if(R!==null){R.return=d.return,Ne=R;break e}Ne=d.return}}var _=t.current;for(Ne=_;Ne!==null;){f=Ne;var M=f.child;if((f.subtreeFlags&2064)!==0&&M!==null)M.return=f,Ne=M;else e:for(f=_;Ne!==null;){if(v=Ne,(v.flags&2048)!==0)try{switch(v.tag){case 0:case 11:case 15:kl(9,v)}}catch(Re){It(v,v.return,Re)}if(v===f){Ne=null;break e}var ce=v.sibling;if(ce!==null){ce.return=v.return,Ne=ce;break e}Ne=v.return}}if(rt=c,Ds(),Ft&&typeof Ft.onPostCommitFiberRoot=="function")try{Ft.onPostCommitFiberRoot(Xn,t)}catch{}a=!0}return a}finally{Je=o,or.transition=n}}return!1}function ch(t,n,o){n=Zo(o,n),n=Ef(t,n,1),t=Hs(t,n,1),n=kn(),t!==null&&(Zn(t,1,n),Mn(t,n))}function It(t,n,o){if(t.tag===3)ch(t,t,o);else for(;n!==null;){if(n.tag===3){ch(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ws===null||!Ws.has(a))){t=Zo(o,t),t=Cf(n,t,1),n=Hs(n,t,1),t=kn(),n!==null&&(Zn(n,1,t),Mn(n,t));break}}n=n.return}}function Sx(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=kn(),t.pingedLanes|=t.suspendedLanes&o,an===t&&(fn&o)===o&&(Yt===4||Yt===3&&(fn&130023424)===fn&&500>ut()-Fd?vo(t,0):Od|=o),Mn(t,n)}function dh(t,n){n===0&&((t.mode&1)===0?n=1:(n=Jn,Jn<<=1,(Jn&130023424)===0&&(Jn=4194304)));var o=kn();t=ys(t,n),t!==null&&(Zn(t,n,o),Mn(t,o))}function jx(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),dh(t,o)}function Nx(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),dh(t,o)}var uh;uh=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||In.current)Tn=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return Tn=!1,ux(t,n,o);Tn=(t.flags&131072)!==0}else Tn=!1,Nt&&(n.flags&1048576)!==0&&Up(n,ll,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;jl(t,n),t=n.pendingProps;var c=Vo(n,bn.current);Xo(n,o),c=gd(null,n,a,t,c,o);var d=xd();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,An(a)?(d=!0,ol(n)):d=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,cd(n),c.updater=wl,n.stateNode=c,c._reactInternals=n,jd(n,a,t,o),n=Ed(null,n,a,!0,d,o)):(n.tag=0,Nt&&d&&Zc(n),Nn(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(jl(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=_x(a),t=jr(a,t),c){case 0:n=_d(null,n,a,t,o);break e;case 1:n=Lf(null,n,a,t,o);break e;case 11:n=Af(null,n,a,t,o);break e;case 14:n=Tf(null,n,a,jr(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:jr(a,c),_d(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:jr(a,c),Lf(t,n,a,c,o);case 3:e:{if(Of(n),t===null)throw Error(i(387));a=n.pendingProps,d=n.memoizedState,c=d.element,Jp(t,n),hl(n,a,null,o);var f=n.memoizedState;if(a=f.element,d.isDehydrated)if(d={element:a,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){c=Zo(Error(i(423)),n),n=Ff(t,n,a,o,c);break e}else if(a!==c){c=Zo(Error(i(424)),n),n=Ff(t,n,a,o,c);break e}else for(Vn=Ls(n.stateNode.containerInfo.firstChild),Wn=n,Nt=!0,Sr=null,o=Qp(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ko(),a===c){n=vs(t,n,o);break e}Nn(t,n,a,o)}n=n.child}return n;case 5:return tf(n),t===null&&nd(n),a=n.type,c=n.pendingProps,d=t!==null?t.memoizedProps:null,f=c.children,qc(a,c)?f=null:d!==null&&qc(a,d)&&(n.flags|=32),zf(t,n),Nn(t,n,f,o),n.child;case 6:return t===null&&nd(n),null;case 13:return Df(t,n,o);case 4:return dd(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=Yo(n,null,a,o):Nn(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:jr(a,c),Af(t,n,a,c,o);case 7:return Nn(t,n,n.pendingProps,o),n.child;case 8:return Nn(t,n,n.pendingProps.children,o),n.child;case 12:return Nn(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,d=n.memoizedProps,f=c.value,xt(ul,a._currentValue),a._currentValue=f,d!==null)if(wr(d.value,f)){if(d.children===c.children&&!In.current){n=vs(t,n,o);break e}}else for(d=n.child,d!==null&&(d.return=n);d!==null;){var v=d.dependencies;if(v!==null){f=d.child;for(var j=v.firstContext;j!==null;){if(j.context===a){if(d.tag===1){j=bs(-1,o&-o),j.tag=2;var O=d.updateQueue;if(O!==null){O=O.shared;var te=O.pending;te===null?j.next=j:(j.next=te.next,te.next=j),O.pending=j}}d.lanes|=o,j=d.alternate,j!==null&&(j.lanes|=o),ad(d.return,o,n),v.lanes|=o;break}j=j.next}}else if(d.tag===10)f=d.type===n.type?null:d.child;else if(d.tag===18){if(f=d.return,f===null)throw Error(i(341));f.lanes|=o,v=f.alternate,v!==null&&(v.lanes|=o),ad(f,o,n),f=d.sibling}else f=d.child;if(f!==null)f.return=d;else for(f=d;f!==null;){if(f===n){f=null;break}if(d=f.sibling,d!==null){d.return=f.return,f=d;break}f=f.return}d=f}Nn(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,Xo(n,o),c=rr(c),a=a(c),n.flags|=1,Nn(t,n,a,o),n.child;case 14:return a=n.type,c=jr(a,n.pendingProps),c=jr(a.type,c),Tf(t,n,a,c,o);case 15:return Pf(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:jr(a,c),jl(t,n),n.tag=1,An(a)?(t=!0,ol(n)):t=!1,Xo(n,o),kf(n,a,c),jd(n,a,c,o),Ed(null,n,a,!0,t,o);case 19:return Hf(t,n,o);case 22:return Mf(t,n,o)}throw Error(i(156,n.tag))};function ph(t,n){return Cs(t,n)}function kx(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ir(t,n,o,a){return new kx(t,n,o,a)}function qd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function _x(t){if(typeof t=="function")return qd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ke)return 11;if(t===ze)return 14}return 2}function Ks(t,n){var o=t.alternate;return o===null?(o=ir(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function Pl(t,n,o,a,c,d){var f=2;if(a=t,typeof t=="function")qd(t)&&(f=1);else if(typeof t=="string")f=5;else e:switch(t){case Z:return So(o.children,c,d,n);case me:f=8,c|=8;break;case I:return t=ir(12,o,n,c|2),t.elementType=I,t.lanes=d,t;case J:return t=ir(13,o,n,c),t.elementType=J,t.lanes=d,t;case Me:return t=ir(19,o,n,c),t.elementType=Me,t.lanes=d,t;case be:return Ml(o,c,d,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ue:f=10;break e;case ye:f=9;break e;case ke:f=11;break e;case ze:f=14;break e;case P:f=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=ir(f,o,n,c),n.elementType=t,n.type=a,n.lanes=d,n}function So(t,n,o,a){return t=ir(7,t,a,n),t.lanes=o,t}function Ml(t,n,o,a){return t=ir(22,t,a,n),t.elementType=be,t.lanes=o,t.stateNode={isHidden:!1},t}function Kd(t,n,o){return t=ir(6,t,null,n),t.lanes=o,t}function Yd(t,n,o){return n=ir(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function Ex(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=oo(0),this.expirationTimes=oo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=oo(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function Qd(t,n,o,a,c,d,f,v,j){return t=new Ex(t,n,o,v,j),n===1?(n=1,d===!0&&(n|=8)):n=0,d=ir(3,null,null,n),t.current=d,d.stateNode=t,d.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},cd(d),t}function Cx(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ge,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function fh(t){if(!t)return Fs;t=t._reactInternals;e:{if(dt(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(An(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(An(o))return Dp(t,o,n)}return n}function hh(t,n,o,a,c,d,f,v,j){return t=Qd(o,a,!0,t,c,d,f,v,j),t.context=fh(null),o=t.current,a=kn(),c=Gs(o),d=bs(a,c),d.callback=n??null,Hs(o,d,c),t.current.lanes=c,Zn(t,c,a),Mn(t,a),t}function zl(t,n,o,a){var c=n.current,d=kn(),f=Gs(c);return o=fh(o),n.context===null?n.context=o:n.pendingContext=o,n=bs(d,f),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=Hs(c,n,f),t!==null&&(_r(t,c,f,d),fl(t,c,f)),f}function Ll(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function mh(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function Xd(t,n){mh(t,n),(t=t.alternate)&&mh(t,n)}function $x(){return null}var gh=typeof reportError=="function"?reportError:function(t){console.error(t)};function Jd(t){this._internalRoot=t}Ol.prototype.render=Jd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));zl(t,n,null,null)},Ol.prototype.unmount=Jd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;bo(function(){zl(null,t,null,null)}),n[hs]=null}};function Ol(t){this._internalRoot=t}Ol.prototype.unstable_scheduleHydration=function(t){if(t){var n=io();t={blockedOn:null,target:t,priority:n};for(var o=0;o<se.length&&n!==0&&n<se[o].priority;o++);se.splice(o,0,t),o===0&&Ke(t)}};function Zd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Fl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function xh(){}function Rx(t,n,o,a,c){if(c){if(typeof a=="function"){var d=a;a=function(){var O=Ll(f);d.call(O)}}var f=hh(n,a,t,0,null,!1,!1,"",xh);return t._reactRootContainer=f,t[hs]=f.current,Fi(t.nodeType===8?t.parentNode:t),bo(),f}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var v=a;a=function(){var O=Ll(j);v.call(O)}}var j=Qd(t,0,!1,null,null,!1,!1,"",xh);return t._reactRootContainer=j,t[hs]=j.current,Fi(t.nodeType===8?t.parentNode:t),bo(function(){zl(n,j,o,a)}),j}function Dl(t,n,o,a,c){var d=o._reactRootContainer;if(d){var f=d;if(typeof c=="function"){var v=c;c=function(){var j=Ll(f);v.call(j)}}zl(n,f,t,c)}else f=Rx(o,n,t,c,a);return Ll(f)}lt=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=Dn(n.pendingLanes);o!==0&&(is(n,o|1),Mn(n,ut()),(rt&6)===0&&(ni=ut()+500,Ds()))}break;case 13:bo(function(){var a=ys(t,1);if(a!==null){var c=kn();_r(a,t,1,c)}}),Xd(t,1)}},Dr=function(t){if(t.tag===13){var n=ys(t,134217728);if(n!==null){var o=kn();_r(n,t,134217728,o)}Xd(t,134217728)}},qt=function(t){if(t.tag===13){var n=Gs(t),o=ys(t,n);if(o!==null){var a=kn();_r(o,t,n,a)}Xd(t,n)}},io=function(){return Je},Ae=function(t,n){var o=Je;try{return Je=t,n()}finally{Je=o}},K=function(t,n,o){switch(n){case"input":if(Ye(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=rl(a);if(!c)throw Error(i(90));kt(a),Ye(a,c)}}}break;case"textarea":Jt(t,o);break;case"select":n=o.value,n!=null&&Qe(t,!!o.multiple,n,!1)}},Kn=Wd,pr=bo;var Ix={usingClientEntryPoint:!1,Events:[Hi,Uo,rl,en,Mr,Wd]},na={findFiberByHostInstance:uo,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ax={bundleType:na.bundleType,version:na.version,rendererPackageName:na.rendererPackageName,rendererConfig:na.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:fe.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=gr(t),t===null?null:t.stateNode},findFiberByHostInstance:na.findFiberByHostInstance||$x,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Bl.isDisabled&&Bl.supportsFiber)try{Xn=Bl.inject(Ax),Ft=Bl}catch{}}return zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ix,zn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zd(n))throw Error(i(200));return Cx(t,n,null,o)},zn.createRoot=function(t,n){if(!Zd(t))throw Error(i(299));var o=!1,a="",c=gh;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=Qd(t,1,!1,null,null,o,!1,a,c),t[hs]=n.current,Fi(t.nodeType===8?t.parentNode:t),new Jd(n)},zn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=gr(n),t=t===null?null:t.stateNode,t},zn.flushSync=function(t){return bo(t)},zn.hydrate=function(t,n,o){if(!Fl(n))throw Error(i(200));return Dl(null,t,n,!0,o)},zn.hydrateRoot=function(t,n,o){if(!Zd(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,d="",f=gh;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(d=o.identifierPrefix),o.onRecoverableError!==void 0&&(f=o.onRecoverableError)),n=hh(n,null,t,1,o??null,c,!1,d,f),t[hs]=n.current,Fi(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new Ol(n)},zn.render=function(t,n,o){if(!Fl(n))throw Error(i(200));return Dl(null,t,n,!1,o)},zn.unmountComponentAtNode=function(t){if(!Fl(t))throw Error(i(40));return t._reactRootContainer?(bo(function(){Dl(null,null,t,!1,function(){t._reactRootContainer=null,t[hs]=null})}),!0):!1},zn.unstable_batchedUpdates=Wd,zn.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!Fl(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return Dl(t,n,o,!1,a)},zn.version="18.3.1-next-f1338f8080-20240426",zn}var _h;function Ux(){if(_h)return nu.exports;_h=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(s){console.error(s)}}return e(),nu.exports=Hx(),nu.exports}var Eh;function Wx(){if(Eh)return Hl;Eh=1;var e=Ux();return Hl.createRoot=e.createRoot,Hl.hydrateRoot=e.hydrateRoot,Hl}var Vx=Wx();const Gx="modulepreload",qx=function(e){return"/"+e},Ch={},Ro=function(s,i,l){let u=Promise.resolve();if(i&&i.length>0){let m=function(W){return Promise.all(W.map(C=>Promise.resolve(C).then(T=>({status:"fulfilled",value:T}),T=>({status:"rejected",reason:T}))))};document.getElementsByTagName("link");const x=document.querySelector("meta[property=csp-nonce]"),y=(x==null?void 0:x.nonce)||(x==null?void 0:x.getAttribute("nonce"));u=m(i.map(W=>{if(W=qx(W),W in Ch)return;Ch[W]=!0;const C=W.endsWith(".css"),T=C?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${W}"]${T}`))return;const F=document.createElement("link");if(F.rel=C?"stylesheet":Gx,C||(F.as="script"),F.crossOrigin="",F.href=W,y&&F.setAttribute("nonce",y),document.head.appendChild(F),C)return new Promise((X,ie)=>{F.addEventListener("load",X),F.addEventListener("error",()=>ie(new Error(`Unable to preload CSS for ${W}`)))})}))}function p(m){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=m,window.dispatchEvent(x),!x.defaultPrevented)throw m}return u.then(m=>{for(const x of m||[])x.status==="rejected"&&p(x.reason);return s().catch(p)})};var St="-ms-",Na="-moz-",ct="-webkit-",Dm="comm",jc="rule",ep="decl",Kx="@import",Yx="@namespace",Bm="@keyframes",Qx="@layer",Hm=Math.abs,tp=String.fromCharCode,Pu=Object.assign;function Xx(e,s){return Qt(e,0)^45?(((s<<2^Qt(e,0))<<2^Qt(e,1))<<2^Qt(e,2))<<2^Qt(e,3):0}function Um(e){return e.trim()}function Ns(e,s){return(e=s.exec(e))?e[0]:e}function qe(e,s,i){return e.replace(s,i)}function ec(e,s,i){return e.indexOf(s,i)}function Qt(e,s){return e.charCodeAt(s)|0}function $o(e,s,i){return e.slice(s,i)}function Cr(e){return e.length}function Wm(e){return e.length}function ya(e,s){return s.push(e),e}function Jx(e,s){return e.map(s).join("")}function $h(e,s){return e.filter(function(i){return!Ns(i,s)})}var Nc=1,yi=1,Vm=0,cr=0,Ut=0,wi="";function kc(e,s,i,l,u,p,m,x){return{value:e,root:s,parent:i,type:l,props:u,children:p,line:Nc,column:yi,length:m,return:"",siblings:x}}function Xs(e,s){return Pu(kc("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},s)}function si(e){for(;e.root;)e=Xs(e.root,{children:[e]});ya(e,e.siblings)}function Zx(){return Ut}function e0(){return Ut=cr>0?Qt(wi,--cr):0,yi--,Ut===10&&(yi=1,Nc--),Ut}function Ar(){return Ut=cr<Vm?Qt(wi,cr++):0,yi++,Ut===10&&(yi=1,Nc++),Ut}function Js(){return Qt(wi,cr)}function tc(){return cr}function _c(e,s){return $o(wi,e,s)}function Ea(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function t0(e){return Nc=yi=1,Vm=Cr(wi=e),cr=0,[]}function n0(e){return wi="",e}function ou(e){return Um(_c(cr-1,Mu(e===91?e+2:e===40?e+1:e)))}function r0(e){for(;(Ut=Js())&&Ut<33;)Ar();return Ea(e)>2||Ea(Ut)>3?"":" "}function s0(e,s){for(;--s&&Ar()&&!(Ut<48||Ut>102||Ut>57&&Ut<65||Ut>70&&Ut<97););return _c(e,tc()+(s<6&&Js()==32&&Ar()==32))}function Mu(e){for(;Ar();)switch(Ut){case e:return cr;case 34:case 39:e!==34&&e!==39&&Mu(Ut);break;case 40:e===41&&Mu(e);break;case 92:Ar();break}return cr}function o0(e,s){for(;Ar()&&e+Ut!==57;)if(e+Ut===84&&Js()===47)break;return"/*"+_c(s,cr-1)+"*"+tp(e===47?e:Ar())}function i0(e){for(;!Ea(Js());)Ar();return _c(e,cr)}function a0(e){return n0(nc("",null,null,null,[""],e=t0(e),0,[0],e))}function nc(e,s,i,l,u,p,m,x,y){for(var W=0,C=0,T=m,F=0,X=0,ie=0,ae=1,q=1,Y=1,k=0,E="",fe=u,ne=p,ge=l,Z=E;q;)switch(ie=k,k=Ar()){case 40:if(ie!=108&&Qt(Z,T-1)==58){ec(Z+=qe(ou(k),"&","&\f"),"&\f",Hm(W?x[W-1]:0))!=-1&&(Y=-1);break}case 34:case 39:case 91:Z+=ou(k);break;case 9:case 10:case 13:case 32:Z+=r0(ie);break;case 92:Z+=s0(tc()-1,7);continue;case 47:switch(Js()){case 42:case 47:ya(l0(o0(Ar(),tc()),s,i,y),y),(Ea(ie||1)==5||Ea(Js()||1)==5)&&Cr(Z)&&$o(Z,-1,void 0)!==" "&&(Z+=" ");break;default:Z+="/"}break;case 123*ae:x[W++]=Cr(Z)*Y;case 125*ae:case 59:case 0:switch(k){case 0:case 125:q=0;case 59+C:Y==-1&&(Z=qe(Z,/\f/g,"")),X>0&&(Cr(Z)-T||ae===0&&ie===47)&&ya(X>32?Ih(Z+";",l,i,T-1,y):Ih(qe(Z," ","")+";",l,i,T-2,y),y);break;case 59:Z+=";";default:if(ya(ge=Rh(Z,s,i,W,C,u,x,E,fe=[],ne=[],T,p),p),k===123)if(C===0)nc(Z,s,ge,ge,fe,p,T,x,ne);else{switch(F){case 99:if(Qt(Z,3)===110)break;case 108:if(Qt(Z,2)===97)break;default:C=0;case 100:case 109:case 115:}C?nc(e,ge,ge,l&&ya(Rh(e,ge,ge,0,0,u,x,E,u,fe=[],T,ne),ne),u,ne,T,x,l?fe:ne):nc(Z,ge,ge,ge,[""],ne,0,x,ne)}}W=C=X=0,ae=Y=1,E=Z="",T=m;break;case 58:T=1+Cr(Z),X=ie;default:if(ae<1){if(k==123)--ae;else if(k==125&&ae++==0&&e0()==125)continue}switch(Z+=tp(k),k*ae){case 38:Y=C>0?1:(Z+="\f",-1);break;case 44:x[W++]=(Cr(Z)-1)*Y,Y=1;break;case 64:Js()===45&&(Z+=ou(Ar())),F=Js(),C=T=Cr(E=Z+=i0(tc())),k++;break;case 45:ie===45&&Cr(Z)==2&&(ae=0)}}return p}function Rh(e,s,i,l,u,p,m,x,y,W,C,T){for(var F=u-1,X=u===0?p:[""],ie=Wm(X),ae=0,q=0,Y=0;ae<l;++ae)for(var k=0,E=$o(e,F+1,F=Hm(q=m[ae])),fe=e;k<ie;++k)(fe=Um(q>0?X[k]+" "+E:qe(E,/&\f/g,X[k])))&&(y[Y++]=fe);return kc(e,s,i,u===0?jc:x,y,W,C,T)}function l0(e,s,i,l){return kc(e,s,i,Dm,tp(Zx()),$o(e,2,-2),0,l)}function Ih(e,s,i,l,u){return kc(e,s,i,ep,$o(e,0,l),$o(e,l+1,-1),l,u)}function Gm(e,s,i){switch(Xx(e,s)){case 5103:return ct+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return ct+e+e;case 4855:return ct+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return Na+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return ct+e+Na+e+St+e+e;case 5936:switch(Qt(e,s+11)){case 114:return ct+e+St+qe(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return ct+e+St+qe(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return ct+e+St+qe(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return ct+e+St+e+e;case 6165:return ct+e+St+"flex-"+e+e;case 5187:return ct+e+qe(e,/(\w+).+(:[^]+)/,ct+"box-$1$2"+St+"flex-$1$2")+e;case 5443:return ct+e+St+"flex-item-"+qe(e,/flex-|-self/g,"")+(Ns(e,/flex-|baseline/)?"":St+"grid-row-"+qe(e,/flex-|-self/g,""))+e;case 4675:return ct+e+St+"flex-line-pack"+qe(e,/align-content|flex-|-self/g,"")+e;case 5548:return ct+e+St+qe(e,"shrink","negative")+e;case 5292:return ct+e+St+qe(e,"basis","preferred-size")+e;case 6060:return ct+"box-"+qe(e,"-grow","")+ct+e+St+qe(e,"grow","positive")+e;case 4554:return ct+qe(e,/([^-])(transform)/g,"$1"+ct+"$2")+e;case 6187:return qe(qe(qe(e,/(zoom-|grab)/,ct+"$1"),/(image-set)/,ct+"$1"),e,"")+e;case 5495:case 3959:return qe(e,/(image-set\([^]*)/,ct+"$1$`$1");case 4968:return qe(qe(e,/(.+:)(flex-)?(.*)/,ct+"box-pack:$3"+St+"flex-pack:$3"),/space-between/,"justify")+ct+e+e;case 4200:if(!Ns(e,/flex-|baseline/))return St+"grid-column-align"+$o(e,s)+e;break;case 2592:case 3360:return St+qe(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,u){return s=u,Ns(l.props,/grid-\w+-end/)})?~ec(e+(i=i[s].value),"span",0)?e:St+qe(e,"-start","")+e+St+"grid-row-span:"+(~ec(i,"span",0)?Ns(i,/\d+/):+Ns(i,/\d+/)-+Ns(e,/\d+/))+";":St+qe(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return Ns(l.props,/grid-\w+-start/)})?e:St+qe(qe(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return qe(e,/(.+)-inline(.+)/,ct+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Cr(e)-1-s>6)switch(Qt(e,s+1)){case 109:if(Qt(e,s+4)!==45)break;case 102:return qe(e,/(.+:)(.+)-([^]+)/,"$1"+ct+"$2-$3$1"+Na+(Qt(e,s+3)==108?"$3":"$2-$3"))+e;case 115:return~ec(e,"stretch",0)?Gm(qe(e,"stretch","fill-available"),s,i)+e:e}break;case 5152:case 5920:return qe(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,u,p,m,x,y,W){return St+u+":"+p+W+(m?St+u+"-span:"+(x?y:+y-+p)+W:"")+e});case 4949:if(Qt(e,s+6)===121)return qe(e,":",":"+ct)+e;break;case 6444:switch(Qt(e,Qt(e,14)===45?18:11)){case 120:return qe(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+ct+(Qt(e,14)===45?"inline-":"")+"box$3$1"+ct+"$2$3$1"+St+"$2box$3")+e;case 100:return qe(e,":",":"+St)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return qe(e,"scroll-","scroll-snap-")+e}return e}function mc(e,s){for(var i="",l=0;l<e.length;l++)i+=s(e[l],l,e,s)||"";return i}function c0(e,s,i,l){switch(e.type){case Qx:if(e.children.length)break;case Kx:case Yx:case ep:return e.return=e.return||e.value;case Dm:return"";case Bm:return e.return=e.value+"{"+mc(e.children,l)+"}";case jc:if(!Cr(e.value=e.props.join(",")))return""}return Cr(i=mc(e.children,l))?e.return=e.value+"{"+i+"}":""}function d0(e){var s=Wm(e);return function(i,l,u,p){for(var m="",x=0;x<s;x++)m+=e[x](i,l,u,p)||"";return m}}function u0(e){return function(s){s.root||(s=s.return)&&e(s)}}function p0(e,s,i,l){if(e.length>-1&&!e.return)switch(e.type){case ep:e.return=Gm(e.value,e.length,i);return;case Bm:return mc([Xs(e,{value:qe(e.value,"@","@"+ct)})],l);case jc:if(e.length)return Jx(i=e.props,function(u){switch(Ns(u,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":si(Xs(e,{props:[qe(u,/:(read-\w+)/,":"+Na+"$1")]})),si(Xs(e,{props:[u]})),Pu(e,{props:$h(i,l)});break;case"::placeholder":si(Xs(e,{props:[qe(u,/:(plac\w+)/,":"+ct+"input-$1")]})),si(Xs(e,{props:[qe(u,/:(plac\w+)/,":"+Na+"$1")]})),si(Xs(e,{props:[qe(u,/:(plac\w+)/,St+"input-$1")]})),si(Xs(e,{props:[u]})),Pu(e,{props:$h(i,l)});break}return""})}}var hi={};function _s(e,...s){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${s.length>0?` Args: ${s.join(", ")}`:""}`)}var iu,au;const bi=typeof process<"u"&&hi!==void 0&&(hi.REACT_APP_SC_ATTR||hi.SC_ATTR)||"data-styled",qm="active",Km="data-styled-version",Ec="6.6.0",np=`/*!sc*/
`,ka=typeof window<"u"&&typeof document<"u";if(!Xt.createContext)throw _s(19);function Ah(e){if(typeof process<"u"&&hi!==void 0){const s=hi[e];if(s!==void 0&&s!=="")return s!=="false"}}const f0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(au=(iu=Ah("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&iu!==void 0?iu:Ah("SC_DISABLE_SPEEDY"))!==null&&au!==void 0?au:typeof process<"u"&&hi!==void 0&&!1),Ym="sc-keyframes-",h0={};let rc=new Map,gc=new Map,sc=1;const ba=e=>{if(rc.has(e))return rc.get(e);for(;gc.has(sc);)sc++;const s=sc++;return rc.set(e,s),gc.set(s,e),s},m0=e=>gc.get(e),g0=(e,s)=>{sc=s+1,rc.set(e,s),gc.set(s,e)},rp=Object.freeze([]),vi=Object.freeze({});function Qm(e,s,i=vi){return e.theme!==i.theme&&e.theme||s||i.theme}const x0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,y0=/(^-|-$)/g;function Xm(e){return e.replace(x0,"-").replace(y0,"")}const b0=/(a)(d)/gi,Th=e=>String.fromCharCode(e+(e>25?39:97));function sp(e){let s,i="";for(s=Math.abs(e);s>52;s=s/52|0)i=Th(s%52)+i;return(Th(s%52)+i).replace(b0,"$1-$2")}const zu=5381,Eo=(e,s)=>{let i=s.length;for(;i;)e=33*e^s.charCodeAt(--i);return e},Jm=e=>Eo(zu,e);function op(e){return sp(Jm(e)>>>0)}function v0(e){return e.displayName||e.name||"Component"}function Lu(e){return typeof e=="string"&&!0}function w0(e){return Lu(e)?`styled.${e}`:`Styled(${v0(e)})`}const Zm=Symbol.for("react.memo"),S0=Symbol.for("react.forward_ref"),j0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},N0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},eg={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},k0={[S0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Zm]:eg};function Ph(e){return("type"in(s=e)&&s.type.$$typeof)===Zm?eg:"$$typeof"in e?k0[e.$$typeof]:j0;var s}const _0=Object.defineProperty,E0=Object.getOwnPropertyNames,C0=Object.getOwnPropertySymbols,$0=Object.getOwnPropertyDescriptor,R0=Object.getPrototypeOf,I0=Object.prototype;function tg(e,s,i){if(typeof s!="string"){const l=R0(s);l&&l!==I0&&tg(e,l,i);const u=E0(s).concat(C0(s)),p=Ph(e),m=Ph(s);for(let x=0;x<u.length;++x){const y=u[x];if(!(y in N0||i&&i[y]||m&&y in m||p&&y in p)){const W=$0(s,y);try{_0(e,y,W)}catch{}}}}return e}function Si(e){return typeof e=="function"}const A0=Symbol.for("react.forward_ref");function ip(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===A0&&"styledComponentId"in e}function va(e,s){return e&&s?e+" "+s:e||s||""}function xc(e,s){return e.join("")}function Ca(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Ou(e,s,i=!1){if(!i&&!Ca(e)&&!Array.isArray(e))return s;if(Array.isArray(s))for(let l=0;l<s.length;l++)e[l]=Ou(e[l],s[l]);else if(Ca(s))for(const l in s)e[l]=Ou(e[l],s[l]);return e}function ap(e,s){Object.defineProperty(e,"toString",{value:s})}const T0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let s=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)s+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)s-=this.groupSizes[i];return this._cGroup=e,this._cIndex=s,s}insertRules(e,s){if(e>=this.groupSizes.length){const u=this.groupSizes,p=u.length;let m=p;for(;e>=m;)if(m<<=1,m<0)throw _s(16,`${e}`);this.groupSizes=new Uint32Array(m),this.groupSizes.set(u),this.length=m;for(let x=p;x<m;x++)this.groupSizes[x]=0}let i=this.indexOfGroup(e+1),l=0;for(let u=0,p=s.length;u<p;u++)this.tag.insertRule(i,s[u])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const s=this.groupSizes[e],i=this.indexOfGroup(e),l=i+s;this.groupSizes[e]=0;for(let u=i;u<l;u++)this.tag.deleteRule(i);s>0&&this._cGroup>e&&(this._cIndex-=s)}}getGroup(e){let s="";if(e>=this.length||this.groupSizes[e]===0)return s;const i=this.groupSizes[e],l=this.indexOfGroup(e),u=l+i;for(let p=l;p<u;p++)s+=this.tag.getRule(p)+np;return s}},P0=`style[${bi}][${Km}="${Ec}"]`,M0=new RegExp(`^${bi}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Mh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Fu=e=>{if(!e)return document;if(Mh(e))return e;if("getRootNode"in e){const s=e.getRootNode();if(Mh(s))return s}return document},z0=(e,s,i)=>{const l=i.split(",");let u;for(let p=0,m=l.length;p<m;p++)(u=l[p])&&e.registerName(s,u)},L0=(e,s)=>{var i;const l=((i=s.textContent)!==null&&i!==void 0?i:"").split(np),u=[];for(let p=0,m=l.length;p<m;p++){const x=l[p].trim();if(!x)continue;const y=x.match(M0);if(y){const W=0|parseInt(y[1],10),C=y[2];W!==0&&(g0(C,W),z0(e,C,y[3]),e.getTag().insertRules(W,u)),u.length=0}else u.push(x)}},lu=e=>{const i=Fu(e.options.target).querySelectorAll(P0);for(let l=0,u=i.length;l<u;l++){const p=i[l];p&&p.getAttribute(bi)!==qm&&(L0(e,p),p.parentNode&&p.parentNode.removeChild(p))}};let sa=!1;function O0(){if(sa!==!1)return sa;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return sa=e.nonce||e.getAttribute("content")||void 0;const s=document.head.querySelector('meta[name="sc-nonce"]');if(s)return sa=s.getAttribute("content")||void 0}return sa=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const ng=(e,s)=>{if(typeof document>"u")throw _s(20);const i=document.head,l=e||i,u=document.createElement("style"),p=(y=>{const W=Array.from(y.querySelectorAll(`style[${bi}]`));return W[W.length-1]})(l),m=p!==void 0?p.nextSibling:null;u.setAttribute(bi,qm),u.setAttribute(Km,Ec);const x=s||O0();return x&&u.setAttribute("nonce",x),l.insertBefore(u,m),u},F0=class{constructor(e,s){this.element=ng(e,s),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const u=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,m=u.length;p<m;p++){const x=u[p];if(x.ownerNode===i)return x}throw _s(17)})(this.element),this.length=0}insertRule(e,s){try{return this.sheet.insertRule(s,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const s=this.sheet.cssRules[e];return s&&s.cssText?s.cssText:""}},D0=class{constructor(e,s){this.element=ng(e,s),this.nodes=this.element.childNodes,this.length=0}insertRule(e,s){if(e<=this.length&&e>=0){const i=document.createTextNode(s);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let zh=ka;const B0={isServer:!ka,useCSSOMInjection:!f0};class Ra{static registerId(s){return ba(s)}constructor(s=vi,i={},l){this.options=Object.assign(Object.assign({},B0),s),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!s.isServer,!this.server&&ka&&zh&&(zh=!1,lu(this)),ap(this,()=>(u=>{const p=u.getTag(),{length:m}=p;let x="";for(let y=0;y<m;y++){const W=m0(y);if(W===void 0)continue;const C=u.names.get(W);if(C===void 0||!C.size)continue;const T=p.getGroup(y);if(T.length===0)continue;const F=bi+".g"+y+'[id="'+W+'"]';let X="";for(const ie of C)ie.length>0&&(X+=ie+",");x+=T+F+'{content:"'+X+'"}'+np}return x})(this))}rehydrate(){!this.server&&ka&&lu(this)}reconstructWithOptions(s,i=!0){const l=new Ra(Object.assign(Object.assign({},this.options),s),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&ka&&s.target!==this.options.target&&Fu(this.options.target)!==Fu(s.target)&&lu(l),l}allocateGSInstance(s){return this.gs[s]=(this.gs[s]||0)+1}getTag(){return this.tag||(this.tag=(s=(({useCSSOMInjection:i,target:l,nonce:u})=>i?new F0(l,u):new D0(l,u))(this.options),new T0(s)));var s}hasNameForId(s,i){var l,u;return(u=(l=this.names.get(s))===null||l===void 0?void 0:l.has(i))!==null&&u!==void 0&&u}registerName(s,i){ba(s),s.startsWith(Ym)&&this.keyframeIds.add(s);const l=this.names.get(s);l?l.add(i):this.names.set(s,new Set([i]))}insertRules(s,i,l){this.registerName(s,i),this.getTag().insertRules(ba(s),l)}clearNames(s){this.names.has(s)&&this.names.get(s).clear()}clearRules(s){this.getTag().clearGroup(ba(s)),this.clearNames(s)}clearTag(){this.tag=void 0}}const rg=new WeakSet,H0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function U0(e,s){return s==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||e in H0||e.startsWith("--")?String(s).trim():s+"px"}const _o=47;function Lh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let s="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);s+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return s.startsWith("ms-")?"-"+s:s}const sg=Symbol.for("sc-keyframes");function W0(e){return typeof e=="object"&&e!==null&&sg in e}function og(e){return Si(e)&&!(e.prototype&&e.prototype.isReactComponent)}const ig=e=>e==null||e===!1||e==="",V0=Symbol.for("react.client.reference");function Oh(e){return e.$$typeof===V0}function ag(e,s){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!ig(l)&&(Array.isArray(l)&&rg.has(l)||Si(l)?s.push(Lh(i)+":",l,";"):Ca(l)?(s.push(i+" {"),ag(l,s),s.push("}")):s.push(Lh(i)+": "+U0(i,l)+";"))}}function Zs(e,s,i,l,u=[]){if(ig(e))return u;const p=typeof e;if(p==="string")return u.push(e),u;if(p==="function"){if(Oh(e))return u;if(og(e)&&s){const m=e(s);return Zs(m,s,i,l,u)}return u.push(e),u}if(Array.isArray(e)){for(let m=0;m<e.length;m++)Zs(e[m],s,i,l,u);return u}return ip(e)?(u.push(`.${e.styledComponentId}`),u):W0(e)?(i?(e.inject(i,l),u.push(e.getName(l))):u.push(e),u):Oh(e)?u:Ca(e)?e.toString!==Object.prototype.toString?(u.push(e.toString()),u):(ag(e,u),u):(u.push(e.toString()),u)}const G0=Jm(Ec);class q0{constructor(s,i,l){this.rules=s,this.componentId=i,this.baseHash=Eo(G0,i),this.baseStyle=l,Ra.registerId(i)}generateAndInjectStyles(s,i,l){let u=this.baseStyle?this.baseStyle.generateAndInjectStyles(s,i,l):"";{let p="";for(let m=0;m<this.rules.length;m++){const x=this.rules[m];if(typeof x=="string")p+=x;else if(x)if(og(x)){const y=x(s);typeof y=="string"?p+=y:y!=null&&y!==!1&&(p+=xc(Zs(y,s,i,l)))}else p+=xc(Zs(x,s,i,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const m=l.hash?l.hash+p:p;let x=this.dynamicNameCache.get(m);if(!x){if(x=sp(Eo(Eo(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const y=this.dynamicNameCache.keys().next().value;y!==void 0&&this.dynamicNameCache.delete(y)}this.dynamicNameCache.set(m,x)}if(!i.hasNameForId(this.componentId,x)){const y=l(p,"."+x,void 0,this.componentId);i.insertRules(this.componentId,x,y)}u=va(u,x)}}return u}}const K0=/&/g;function lg(e,s){let i=0;for(;--s>=0&&e.charCodeAt(s)===92;)i++;return!(1&~i)}function cu(e){const s=e.length;let i="",l=0,u=0,p=0,m=!1,x=!1;for(let y=0;y<s;y++){const W=e.charCodeAt(y);if(p!==0||m||W!==_o||e.charCodeAt(y+1)!==42)if(m)W===42&&e.charCodeAt(y+1)===_o&&(m=!1,y++);else if(W!==34&&W!==39||lg(e,y)){if(p===0)if(W===123)u++;else if(W===125){if(u--,u<0){x=!0;let C=y+1;for(;C<s;){const T=e.charCodeAt(C);if(T===59||T===10)break;C++}C<s&&e.charCodeAt(C)===59&&C++,u=0,y=C-1,l=C;continue}u===0&&(i+=e.substring(l,y+1),l=y+1)}else W===59&&u===0&&(i+=e.substring(l,y+1),l=y+1)}else p===0?p=W:p===W&&(p=0);else m=!0,y++}return x||u!==0||p!==0?(l<s&&u===0&&p===0&&(i+=e.substring(l)),i):e}function cg(e,s){const i=s+" ",l=","+i;for(let u=0;u<e.length;u++){const p=e[u];if(p.type==="rule"){p.value=(i+p.value).replaceAll(",",l);const m=p.props,x=[];for(let y=0;y<m.length;y++)x[y]=i+m[y];p.props=x}Array.isArray(p.children)&&p.type!=="@keyframes"&&cg(p.children,s)}return e}function Y0({options:e=vi,plugins:s=rp}=vi){let i,l,u;const p=(F,X,ie)=>ie.startsWith(l)&&ie.endsWith(l)&&ie.replaceAll(l,"").length>0?`.${i}`:F,m=s.slice();m.push(F=>{F.type===jc&&F.value.includes("&")&&(u||(u=new RegExp(`\\${l}\\b`,"g")),F.props[0]=F.props[0].replace(K0,l).replace(u,p))}),e.prefix&&m.push(p0),m.push(c0);let x=[];const y=d0(m.concat(u0(F=>x.push(F)))),W=(F,X="",ie="",ae="&")=>{i=ae,l=X,u=void 0;const q=(function(k){const E=k.indexOf("//")!==-1,fe=k.indexOf("}")!==-1;if(!E&&!fe)return k;if(!E)return cu(k);const ne=k.length;let ge="",Z=0,me=0,I=0,Ue=0,ye=0,ke=!1;for(;me<ne;){const J=k.charCodeAt(me);if(J!==34&&J!==39||lg(k,me))if(I===0)if(J===_o&&me+1<ne&&k.charCodeAt(me+1)===42){for(me+=2;me+1<ne&&(k.charCodeAt(me)!==42||k.charCodeAt(me+1)!==_o);)me++;me+=2}else if(J!==40)if(J!==41)if(Ue>0)me++;else if(J===42&&me+1<ne&&k.charCodeAt(me+1)===_o)ge+=k.substring(Z,me),me+=2,Z=me,ke=!0;else if(J===_o&&me+1<ne&&k.charCodeAt(me+1)===_o){for(ge+=k.substring(Z,me);me<ne&&k.charCodeAt(me)!==10;)me++;Z=me,ke=!0}else J===123?ye++:J===125&&ye--,me++;else Ue>0&&Ue--,me++;else Ue++,me++;else me++;else I===0?I=J:I===J&&(I=0),me++}return ke?(Z<ne&&(ge+=k.substring(Z)),ye===0?ge:cu(ge)):ye===0?k:cu(k)})(F);let Y=a0(ie||X?ie+" "+X+" { "+q+" }":q);return e.namespace&&(Y=cg(Y,e.namespace)),x=[],mc(Y,y),x},C=e;let T=zu;for(let F=0;F<s.length;F++)s[F].name||_s(15),T=Eo(T,s[F].name);return C!=null&&C.namespace&&(T=Eo(T,C.namespace)),C!=null&&C.prefix&&(T=Eo(T,"p")),W.hash=T!==zu?T.toString():"",W}const Q0=new Ra,Du=Y0(),dg=Xt.createContext({shouldForwardProp:void 0,styleSheet:Q0,stylis:Du,stylisPlugins:void 0});dg.Consumer;function ug(){return Xt.useContext(dg)}const $a=Xt.createContext(void 0);$a.Consumer;function oc(e){const s=Xt.useContext($a),i=Xt.useMemo(()=>(function(l,u){if(!l)throw _s(14);if(Si(l))return l(u);if(Array.isArray(l)||typeof l!="object")throw _s(8);return u?Object.assign(Object.assign({},u),l):l})(e.theme,s),[e.theme,s]);return e.children?Xt.createElement($a.Provider,{value:i},e.children):null}const du={};function X0(e,s){const i=typeof e!="string"?"sc":Xm(e);du[i]=(du[i]||0)+1;const l=i+"-"+op(Ec+i+du[i]);return s?s+"-"+l:l}function J0(e,s,i){const l=ip(e),u=e,p=!Lu(e),{attrs:m=rp,componentId:x=X0(s.displayName,s.parentComponentId),displayName:y=w0(e)}=s,W=s.displayName&&s.componentId?Xm(s.displayName)+"-"+s.componentId:s.componentId||x,C=l&&u.attrs?u.attrs.concat(m).filter(Boolean):m;let{shouldForwardProp:T}=s;if(l&&u.shouldForwardProp){const ae=u.shouldForwardProp;if(s.shouldForwardProp){const q=s.shouldForwardProp;T=(Y,k)=>ae(Y,k)&&q(Y,k)}else T=ae}const F=new q0(i,W,l?u.componentStyle:void 0);function X(ae,q){return(function(Y,k,E){const{attrs:fe,componentStyle:ne,defaultProps:ge,foldedComponentIds:Z,styledComponentId:me,target:I}=Y,Ue=Xt.useContext($a),ye=ug(),ke=Y.shouldForwardProp||ye.shouldForwardProp,J=Qm(k,Ue,ge)||vi,[Me,ze]=(function(g,U,Se){const he=Object.assign(Object.assign({},U),{className:void 0,theme:Se});let Le=null;const ve=g.length>1;for(let Q=0;Q<g.length;Q++){const de=g[Q],Te=Si(de)?de(ve?Object.assign({},he):he):de;for(const Ve in Te)Ve==="className"?he.className=va(he.className,Te[Ve]):Ve==="style"?he.style=Object.assign(Object.assign({},he.style),Te[Ve]):Te[Ve]===void 0?Ve in he&&(he[Ve]!==void 0&&(Le||(Le=[])).push(Ve),he[Ve]=void 0):he[Ve]=Te[Ve]}return"className"in U&&typeof U.className=="string"&&(he.className=va(he.className,U.className)),[he,Le]})(fe,k,J),P=ne.generateAndInjectStyles(Me,ye.styleSheet,ye.stylis),be=Me.as||I,A=Lu(be),H=(function(g,U,Se,he,Le,ve){const Q={};for(const de in g)de[0]==="$"||de==="as"||de==="theme"&&g.theme===Se||(de==="forwardedAs"?g.forwardedAs!==void 0&&(Q.as=g.forwardedAs):g[de]===void 0?de==="className"||Le||ve!==null&&ve.indexOf(de)!==-1||he&&!he(de,U)||(Q[de]=void 0):he&&!he(de,U)||(Q[de]=g[de]));return Q})(Me,be,J,ke,A,ze);let L=va(Z,me);return P&&(L+=" "+P),Me.className&&(L+=" "+Me.className),H[A&&be.includes("-")?"class":"className"]=L,E&&(H.ref=E),w.createElement(be,H)})(ie,ae,q)}X.displayName=y;let ie=Xt.forwardRef(X);return ie.attrs=C,ie.componentStyle=F,ie.displayName=y,ie.shouldForwardProp=T,ie.foldedComponentIds=l?va(u.foldedComponentIds,u.styledComponentId):"",ie.styledComponentId=W,ie.target=l?u.target:e,Object.defineProperty(ie,"defaultProps",{get(){return this._foldedDefaultProps},set(ae){this._foldedDefaultProps=l?(function(q,...Y){for(const k of Y)Ou(q,k,!0);return q})({},u.defaultProps,ae):ae}}),ap(ie,()=>`.${ie.styledComponentId}`),p&&tg(ie,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),ie}var Z0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Fh(e,s){const i=[e[0]];for(let l=0,u=s.length;l<u;l+=1)i.push(s[l],e[l+1]);return i}const Dh=e=>(rg.add(e),e);function lp(e,...s){if(Si(e)||Ca(e))return Dh(Zs(Fh(rp,[e,...s])));const i=e;return s.length===0&&i.length===1&&typeof i[0]=="string"?Zs(i):Dh(Zs(Fh(i,s)))}function Bu(e,s,i=vi){if(!s)throw _s(1,s);const l=(u,...p)=>e(s,i,lp(u,...p));return l.attrs=u=>Bu(e,s,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,u).filter(Boolean)})),l.withConfig=u=>Bu(e,s,Object.assign(Object.assign({},i),u)),l}const pg=e=>Bu(J0,e),N=pg;Z0.forEach(e=>{N[e]=pg(e)});class ey{constructor(s,i){this.instanceRules=new Map,this.rules=s,this.componentId=i,this.isStatic=(function(l){for(let u=0;u<l.length;u+=1){const p=l[u];if(Si(p)&&!ip(p))return!1}return!0})(s),Ra.registerId(this.componentId)}removeStyles(s,i){this.instanceRules.delete(s),this.rebuildGroup(i)}renderStyles(s,i,l,u){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+s))this.instanceRules.has(s)||this.computeRules(s,i,l,u);else{const x=this.computeRules(s,i,l,u);l.insertRules(p,x.name,x.rules)}return}const m=this.instanceRules.get(s);if(this.computeRules(s,i,l,u),!l.server&&m){const x=m.rules,y=this.instanceRules.get(s).rules;if(x.length===y.length){let W=!0;for(let C=0;C<x.length;C++)if(x[C]!==y[C]){W=!1;break}if(W)return}}this.rebuildGroup(l)}computeRules(s,i,l,u){const p=xc(Zs(this.rules,i,l,u)),m={name:this.componentId+s,rules:u(p,"")};return this.instanceRules.set(s,m),m}rebuildGroup(s){const i=this.componentId;s.clearRules(i);for(const l of this.instanceRules.values())s.insertRules(i,l.name,l.rules)}}function ty(e,...s){const i=lp(e,...s),l=`sc-global-${op(JSON.stringify(i))}`,u=new ey(i,l),p=x=>{const y=ug(),W=Xt.useContext($a);let C;{const T=Xt.useRef(null);T.current===null&&(T.current=y.styleSheet.allocateGSInstance(l)),C=T.current}y.styleSheet.server&&m(C,x,y.styleSheet,W,y.stylis);{const T=u.isStatic?[C,y.styleSheet,u]:[C,x,y.styleSheet,W,y.stylis,u],F=Xt.useRef(u);Xt.useLayoutEffect(()=>{y.styleSheet.server||(F.current!==u&&(y.styleSheet.clearRules(l),F.current=u),m(C,x,y.styleSheet,W,y.stylis))},T),Xt.useLayoutEffect(()=>()=>{y.styleSheet.server||u.removeStyles(C,y.styleSheet)},[C,y.styleSheet,u])}return y.styleSheet.server&&u.instanceRules.delete(C),null};function m(x,y,W,C,T){if(u.isStatic)u.renderStyles(x,h0,W,T);else{const F=Object.assign(Object.assign({},y),{theme:Qm(y,C,p.defaultProps)});u.renderStyles(x,F,W,T)}}return Xt.memo(p)}var fg;class ny{constructor(s,i){this[fg]=!0,this.inject=(l,u=Du)=>{const p=this.getName(u);if(!l.hasNameForId(this.id,p)){const m=u(this.rules,p,"@keyframes");l.insertRules(this.id,p,m)}},this.name=s,this.id=Ym+s,this.rules=i,ba(this.id),ap(this,()=>{throw _s(12,String(this.name))})}getName(s=Du){return s.hash?this.name+sp(+s.hash>>>0):this.name}}function Io(e,...s){const i=xc(lp(e,...s)),l=op(i);return new ny(l,i)}fg=sg;const ue={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},ry={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function cp(e,s="2.3.0"){if(!e||typeof e!="string")return!1;const i=p=>{const m=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return m?[Number(m[1]),Number(m[2]),Number(m[3]||0)]:null},l=i(e),u=i(s);if(!l||!u)return!1;for(let p=0;p<3;p+=1){if(l[p]<u[p])return!0;if(l[p]>u[p])return!1}return!1}const sy=/Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]/;function pe(e){if(!e||typeof e!="string")return e||"";if(!sy.test(e))return e;try{const s=new Uint8Array(e.length);for(let l=0;l<e.length;l++){const u=e.charCodeAt(l);if(u>255)return e;s[l]=u&255}const i=new TextDecoder("utf-8",{fatal:!1}).decode(s);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Bh="pulso_rmm_chunk_reload_at",oy=15e3;function Hu(e){if(!e)return!1;const s=String((e==null?void 0:e.message)||e||"");return String((e==null?void 0:e.name)||"")==="ChunkLoadError"||/Failed to fetch dynamically imported module/i.test(s)||/Importing a module script failed/i.test(s)||/error loading dynamically imported module/i.test(s)||/Loading chunk [\w-]+ failed/i.test(s)||/Unable to preload CSS/i.test(s)}function dp(){if(typeof window>"u")return!1;try{const e=Date.now(),s=Number(window.sessionStorage.getItem(Bh)||0);return s>0&&e-s<oy?!1:(window.sessionStorage.setItem(Bh,String(e)),window.location.reload(),!0)}catch{return!1}}function Ao(e){return w.lazy(()=>e().catch(s=>{if(Hu(s)&&dp())return new Promise(()=>{});throw s}))}function iy(){typeof window>"u"||window.addEventListener("vite:preloadError",e=>{var s;(s=e==null?void 0:e.preventDefault)==null||s.call(e),dp()})}const ic=ty`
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
`,Jr=Object.create(null);Jr.open="0";Jr.close="1";Jr.ping="2";Jr.pong="3";Jr.message="4";Jr.upgrade="5";Jr.noop="6";const ac=Object.create(null);Object.keys(Jr).forEach(e=>{ac[Jr[e]]=e});const Uu={type:"error",data:"parser error"},hg=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",mg=typeof ArrayBuffer=="function",gg=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,up=({type:e,data:s},i,l)=>hg&&s instanceof Blob?i?l(s):Hh(s,l):mg&&(s instanceof ArrayBuffer||gg(s))?i?l(s):Hh(new Blob([s]),l):l(Jr[e]+(s||"")),Hh=(e,s)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];s("b"+(l||""))},i.readAsDataURL(e)};function Uh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let uu;function ay(e,s){if(hg&&e.data instanceof Blob)return e.data.arrayBuffer().then(Uh).then(s);if(mg&&(e.data instanceof ArrayBuffer||gg(e.data)))return s(Uh(e.data));up(e,!1,i=>{uu||(uu=new TextEncoder),s(uu.encode(i))})}const Wh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",wa=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<Wh.length;e++)wa[Wh.charCodeAt(e)]=e;const ly=e=>{let s=e.length*.75,i=e.length,l,u=0,p,m,x,y;e[e.length-1]==="="&&(s--,e[e.length-2]==="="&&s--);const W=new ArrayBuffer(s),C=new Uint8Array(W);for(l=0;l<i;l+=4)p=wa[e.charCodeAt(l)],m=wa[e.charCodeAt(l+1)],x=wa[e.charCodeAt(l+2)],y=wa[e.charCodeAt(l+3)],C[u++]=p<<2|m>>4,C[u++]=(m&15)<<4|x>>2,C[u++]=(x&3)<<6|y&63;return W},cy=typeof ArrayBuffer=="function",pp=(e,s)=>{if(typeof e!="string")return{type:"message",data:xg(e,s)};const i=e.charAt(0);return i==="b"?{type:"message",data:dy(e.substring(1),s)}:ac[i]?e.length>1?{type:ac[i],data:e.substring(1)}:{type:ac[i]}:Uu},dy=(e,s)=>{if(cy){const i=ly(e);return xg(i,s)}else return{base64:!0,data:e}},xg=(e,s)=>{switch(s){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},yg="",uy=(e,s)=>{const i=e.length,l=new Array(i);let u=0;e.forEach((p,m)=>{up(p,!1,x=>{l[m]=x,++u===i&&s(l.join(yg))})})},py=(e,s)=>{const i=e.split(yg),l=[];for(let u=0;u<i.length;u++){const p=pp(i[u],s);if(l.push(p),p.type==="error")break}return l};function fy(){return new TransformStream({transform(e,s){ay(e,i=>{const l=i.length;let u;if(l<126)u=new Uint8Array(1),new DataView(u.buffer).setUint8(0,l);else if(l<65536){u=new Uint8Array(3);const p=new DataView(u.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{u=new Uint8Array(9);const p=new DataView(u.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(u[0]|=128),s.enqueue(u),s.enqueue(i)})}})}let pu;function Ul(e){return e.reduce((s,i)=>s+i.length,0)}function Wl(e,s){if(e[0].length===s)return e.shift();const i=new Uint8Array(s);let l=0;for(let u=0;u<s;u++)i[u]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function hy(e,s){pu||(pu=new TextDecoder);const i=[];let l=0,u=-1,p=!1;return new TransformStream({transform(m,x){for(i.push(m);;){if(l===0){if(Ul(i)<1)break;const y=Wl(i,1);p=(y[0]&128)===128,u=y[0]&127,u<126?l=3:u===126?l=1:l=2}else if(l===1){if(Ul(i)<2)break;const y=Wl(i,2);u=new DataView(y.buffer,y.byteOffset,y.length).getUint16(0),l=3}else if(l===2){if(Ul(i)<8)break;const y=Wl(i,8),W=new DataView(y.buffer,y.byteOffset,y.length),C=W.getUint32(0);if(C>Math.pow(2,21)-1){x.enqueue(Uu);break}u=C*Math.pow(2,32)+W.getUint32(4),l=3}else{if(Ul(i)<u)break;const y=Wl(i,u);x.enqueue(pp(p?y:pu.decode(y),s)),l=0}if(u===0||u>e){x.enqueue(Uu);break}}}})}const bg=4;function Wt(e){if(e)return my(e)}function my(e){for(var s in Wt.prototype)e[s]=Wt.prototype[s];return e}Wt.prototype.on=Wt.prototype.addEventListener=function(e,s){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(s),this};Wt.prototype.once=function(e,s){function i(){this.off(e,i),s.apply(this,arguments)}return i.fn=s,this.on(e,i),this};Wt.prototype.off=Wt.prototype.removeListener=Wt.prototype.removeAllListeners=Wt.prototype.removeEventListener=function(e,s){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,u=0;u<i.length;u++)if(l=i[u],l===s||l.fn===s){i.splice(u,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Wt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var s=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)s[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,u=i.length;l<u;++l)i[l].apply(this,s)}return this};Wt.prototype.emitReserved=Wt.prototype.emit;Wt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Wt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Cc=typeof Promise=="function"&&typeof Promise.resolve=="function"?s=>Promise.resolve().then(s):(s,i)=>i(s,0),lr=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),gy="arraybuffer";function vg(e,...s){return s.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const xy=lr.setTimeout,yy=lr.clearTimeout;function $c(e,s){s.useNativeTimers?(e.setTimeoutFn=xy.bind(lr),e.clearTimeoutFn=yy.bind(lr)):(e.setTimeoutFn=lr.setTimeout.bind(lr),e.clearTimeoutFn=lr.clearTimeout.bind(lr))}const by=1.33;function vy(e){return typeof e=="string"?wy(e):Math.ceil((e.byteLength||e.size)*by)}function wy(e){let s=0,i=0;for(let l=0,u=e.length;l<u;l++)s=e.charCodeAt(l),s<128?i+=1:s<2048?i+=2:s<55296||s>=57344?i+=3:(l++,i+=4);return i}function wg(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Sy(e){let s="";for(let i in e)e.hasOwnProperty(i)&&(s.length&&(s+="&"),s+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return s}function jy(e){let s={},i=e.split("&");for(let l=0,u=i.length;l<u;l++){let p=i[l].split("=");s[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return s}class Ny extends Error{constructor(s,i,l){super(s),this.description=i,this.context=l,this.type="TransportError"}}class fp extends Wt{constructor(s){super(),this.writable=!1,$c(this,s),this.opts=s,this.query=s.query,this.socket=s.socket,this.supportsBinary=!s.forceBase64}onError(s,i,l){return super.emitReserved("error",new Ny(s,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(s){this.readyState==="open"&&this.write(s)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(s){const i=pp(s,this.socket.binaryType);this.onPacket(i)}onPacket(s){super.emitReserved("packet",s)}onClose(s){this.readyState="closed",super.emitReserved("close",s)}pause(s){}createUri(s,i={}){return s+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const s=this.opts.hostname;return s.indexOf(":")===-1?s:"["+s+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(s){const i=Sy(s);return i.length?"?"+i:""}}class ky extends fp{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(s){this.readyState="pausing";const i=()=>{this.readyState="paused",s()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(s){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};py(s,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const s=()=>{this.write([{type:"close"}])};this.readyState==="open"?s():this.once("open",s)}write(s){this.writable=!1,uy(s,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const s=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=wg()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(s,i)}}let Sg=!1;try{Sg=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const _y=Sg;function Ey(){}class Cy extends ky{constructor(s){if(super(s),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&s.hostname!==location.hostname||l!==s.port}}doWrite(s,i){const l=this.request({method:"POST",data:s});l.on("success",i),l.on("error",(u,p)=>{this.onError("xhr post error",u,p)})}doPoll(){const s=this.request();s.on("data",this.onData.bind(this)),s.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=s}}class Qr extends Wt{constructor(s,i,l){super(),this.createRequest=s,$c(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var s;const i=vg(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let u in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(u)&&l.setRequestHeader(u,this._opts.extraHeaders[u])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(s=this._opts.cookieJar)===null||s===void 0||s.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var u;l.readyState===3&&((u=this._opts.cookieJar)===null||u===void 0||u.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(u){this.setTimeoutFn(()=>{this._onError(u)},0);return}typeof document<"u"&&(this._index=Qr.requestsCount++,Qr.requests[this._index]=this)}_onError(s){this.emitReserved("error",s,this._xhr),this._cleanup(!0)}_cleanup(s){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Ey,s)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Qr.requests[this._index],this._xhr=null}}_onLoad(){const s=this._xhr.responseText;s!==null&&(this.emitReserved("data",s),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Qr.requestsCount=0;Qr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Vh);else if(typeof addEventListener=="function"){const e="onpagehide"in lr?"pagehide":"unload";addEventListener(e,Vh,!1)}}function Vh(){for(let e in Qr.requests)Qr.requests.hasOwnProperty(e)&&Qr.requests[e].abort()}const $y=(function(){const e=jg({xdomain:!1});return e&&e.responseType!==null})();class Ry extends Cy{constructor(s){super(s);const i=s&&s.forceBase64;this.supportsBinary=$y&&!i}request(s={}){return Object.assign(s,{xd:this.xd},this.opts),new Qr(jg,this.uri(),s)}}function jg(e){const s=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!s||_y))return new XMLHttpRequest}catch{}if(!s)try{return new lr[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Ng=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Iy extends fp{get name(){return"websocket"}doOpen(){const s=this.uri(),i=this.opts.protocols,l=Ng?{}:vg(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(s,i,l)}catch(u){return this.emitReserved("error",u)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=s=>this.onClose({description:"websocket connection closed",context:s}),this.ws.onmessage=s=>this.onData(s.data),this.ws.onerror=s=>this.onError("websocket error",s)}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],u=i===s.length-1;up(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}u&&Cc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const s=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=wg()),this.supportsBinary||(i.b64=1),this.createUri(s,i)}}const fu=lr.WebSocket||lr.MozWebSocket;class Ay extends Iy{createSocket(s,i,l){return Ng?new fu(s,i,l):i?new fu(s,i):new fu(s)}doWrite(s,i){this.ws.send(i)}}class Ty extends fp{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(s){return this.emitReserved("error",s)}this._transport.closed.then(()=>{this.onClose()}).catch(s=>{this.onError("webtransport error",s)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(s=>{const i=hy(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=s.readable.pipeThrough(i).getReader(),u=fy();u.readable.pipeTo(s.writable),this._writer=u.writable.getWriter();const p=()=>{l.read().then(({done:x,value:y})=>{x||(this.onPacket(y),p())}).catch(x=>{})};p();const m={type:"open"};this.query.sid&&(m.data=`{"sid":"${this.query.sid}"}`),this._writer.write(m).then(()=>this.onOpen())})})}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],u=i===s.length-1;this._writer.write(l).then(()=>{u&&Cc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var s;(s=this._transport)===null||s===void 0||s.close()}}const Py={websocket:Ay,webtransport:Ty,polling:Ry},My=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,zy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Wu(e){if(e.length>8e3)throw"URI too long";const s=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let u=My.exec(e||""),p={},m=14;for(;m--;)p[zy[m]]=u[m]||"";return i!=-1&&l!=-1&&(p.source=s,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Ly(p,p.path),p.queryKey=Oy(p,p.query),p}function Ly(e,s){const i=/\/{2,9}/g,l=s.replace(i,"/").split("/");return(s.slice(0,1)=="/"||s.length===0)&&l.splice(0,1),s.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Oy(e,s){const i={};return s.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,u,p){u&&(i[u]=p)}),i}const Vu=typeof addEventListener=="function"&&typeof removeEventListener=="function",lc=[];Vu&&addEventListener("offline",()=>{lc.forEach(e=>e())},!1);let kg=class ui extends Wt{constructor(s,i={}){var l,u;if(super(),this.binaryType=gy,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,s&&typeof s=="object"&&(i=s,s=null),s){const p=Wu(s);i.hostname=p.host,i.secure=p.protocol==="https"||p.protocol==="wss",i.port=p.port,p.query&&(i.query=p.query)}else i.host&&(i.hostname=Wu(i.host).host);if($c(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((u=i.transportImplementations)!==null&&u!==void 0?u:i.transports).forEach(p=>{const m=p.prototype.name;this.transports.push(m),this._transportsByName[m]=p})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=Py),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=jy(this.opts.query)),Vu&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},lc.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(s){const i=Object.assign({},this.opts.query);i.EIO=bg,i.transport=s,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[s]);return new this._transportsByName[s](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const s=this.opts.rememberUpgrade&&ui.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(s);i.open(),this.setTransport(i)}setTransport(s){this.transport&&this.transport.removeAllListeners(),this.transport=s,s.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(s){let i=this.createTransport(s),l=!1;ui.priorWebsocketSuccess=!1;const u=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",T=>{if(!l)if(T.type==="pong"&&T.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;ui.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(C(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const F=new Error("probe error");F.transport=i.name,this.emitReserved("upgradeError",F)}}))};function p(){l||(l=!0,C(),i.close(),i=null)}const m=T=>{const F=new Error("probe error: "+T);F.transport=i.name,p(),this.emitReserved("upgradeError",F)};function x(){m("transport closed")}function y(){m("socket closed")}function W(T){i&&T.name!==i.name&&p()}const C=()=>{i.removeListener("open",u),i.removeListener("error",m),i.removeListener("close",x),this.off("close",y),this.off("upgrading",W)};i.once("open",u),i.once("error",m),i.once("close",x),this.once("close",y),this.once("upgrading",W),this._upgrades.indexOf("webtransport")!==-1&&s!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",ui.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let s=0;s<this._upgrades.length;s++)this._probe(this._upgrades[s])}_onPacket(s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",s),this.emitReserved("heartbeat"),s.type){case"open":this.onHandshake(JSON.parse(s.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=s.data,this._onError(i);break;case"message":this.emitReserved("data",s.data),this.emitReserved("message",s.data);break}}onHandshake(s){this.emitReserved("handshake",s),this.id=s.sid,this.transport.query.sid=s.sid,this._upgrades=this._filterUpgrades(s.upgrades),this._pingInterval=s.pingInterval,this._pingTimeout=s.pingTimeout,this._maxPayload=s.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const s=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+s,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},s),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const s=this._getWritablePackets();this.transport.send(s),this._prevBufferLen=s.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const u=this.writeBuffer[l].data;if(u&&(i+=vy(u)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const s=Date.now()>this._pingTimeoutTime;return s&&(this._pingTimeoutTime=0,Cc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),s}write(s,i,l){return this._sendPacket("message",s,i,l),this}send(s,i,l){return this._sendPacket("message",s,i,l),this}_sendPacket(s,i,l,u){if(typeof i=="function"&&(u=i,i=void 0),typeof l=="function"&&(u=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:s,data:i,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),u&&this.once("flush",u),this.flush()}close(){const s=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),s()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():s()}):this.upgrading?l():s()),this}_onError(s){if(ui.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",s),this._onClose("transport error",s)}_onClose(s,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Vu&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=lc.indexOf(this._offlineEventListener);l!==-1&&lc.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",s,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(s){const i=[];for(let l=0;l<s.length;l++)~this.transports.indexOf(s[l])&&i.push(s[l]);return i}};kg.protocol=bg;function Fy(e,s="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=Wu(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+s,l.href=l.protocol+"://"+p+(i&&i.port===l.port?"":":"+l.port),l}const Dy=typeof ArrayBuffer=="function",By=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,_g=Object.prototype.toString,Hy=typeof Blob=="function"||typeof Blob<"u"&&_g.call(Blob)==="[object BlobConstructor]",Uy=typeof File=="function"||typeof File<"u"&&_g.call(File)==="[object FileConstructor]";function hp(e){return Dy&&(e instanceof ArrayBuffer||By(e))||Hy&&e instanceof Blob||Uy&&e instanceof File}function cc(e,s){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(cc(e[i]))return!0;return!1}if(hp(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return cc(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&cc(e[i]))return!0;return!1}function Wy(e){const s=[],i=e.data,l=e;return l.data=dc(i,s),l.attachments=s.length,{packet:l,buffers:s}}function dc(e,s,i){if(!e)return e;if(hp(e)){const l={_placeholder:!0,num:s.length};return s.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let u=0;u<e.length;u++)l[u]=dc(e[u],s);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return dc(e.toJSON(),s,!0);const l={};for(const u in e)Object.prototype.hasOwnProperty.call(e,u)&&(l[u]=dc(e[u],s));return l}return e}function Vy(e,s){return e.data=Gu(e.data,s),delete e.attachments,e}function Gu(e,s){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<s.length)return s[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=Gu(e[i],s);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=Gu(e[i],s));return e}const Gy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var et;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(et||(et={}));class qy{constructor(s){this.replacer=s}encode(s){return(s.type===et.EVENT||s.type===et.ACK)&&cc(s)?this.encodeAsBinary({type:s.type===et.EVENT?et.BINARY_EVENT:et.BINARY_ACK,nsp:s.nsp,data:s.data,id:s.id}):[this.encodeAsString(s)]}encodeAsString(s){let i=""+s.type;return(s.type===et.BINARY_EVENT||s.type===et.BINARY_ACK)&&(i+=s.attachments+"-"),s.nsp&&s.nsp!=="/"&&(i+=s.nsp+","),s.id!=null&&(i+=s.id),s.data!=null&&(i+=JSON.stringify(s.data,this.replacer)),i}encodeAsBinary(s){const i=Wy(s),l=this.encodeAsString(i.packet),u=i.buffers;return u.unshift(l),u}}class mp extends Wt{constructor(s){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof s=="function"?{reviver:s}:s)}add(s){let i;if(typeof s=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(s);const l=i.type===et.BINARY_EVENT;l||i.type===et.BINARY_ACK?(i.type=l?et.EVENT:et.ACK,this.reconstructor=new Ky(i)):super.emitReserved("decoded",i)}else if(hp(s)||s.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(s),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+s)}decodeString(s){let i=0;const l={type:Number(s.charAt(0))};if(et[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===et.BINARY_EVENT||l.type===et.BINARY_ACK){const p=i+1;for(;s.charAt(++i)!=="-"&&i!=s.length;);const m=s.substring(p,i);if(m!=Number(m)||s.charAt(i)!=="-")throw new Error("Illegal attachments");const x=Number(m);if(!Yy(x)||x<1)throw new Error("Illegal attachments");if(x>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=x}if(s.charAt(i+1)==="/"){const p=i+1;for(;++i&&!(s.charAt(i)===","||i===s.length););l.nsp=s.substring(p,i)}else l.nsp="/";const u=s.charAt(i+1);if(u!==""&&Number(u)==u){const p=i+1;for(;++i;){const m=s.charAt(i);if(m==null||Number(m)!=m){--i;break}if(i===s.length)break}l.id=Number(s.substring(p,i+1))}if(s.charAt(++i)){const p=this.tryParse(s.substr(i));if(mp.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(s){try{return JSON.parse(s,this.opts.reviver)}catch{return!1}}static isPayloadValid(s,i){switch(s){case et.CONNECT:return Gh(i);case et.DISCONNECT:return i===void 0;case et.CONNECT_ERROR:return typeof i=="string"||Gh(i);case et.EVENT:case et.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Gy.indexOf(i[0])===-1);case et.ACK:case et.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Ky{constructor(s){this.packet=s,this.buffers=[],this.reconPack=s}takeBinaryData(s){if(this.buffers.push(s),this.buffers.length===this.reconPack.attachments){const i=Vy(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Yy=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function Gh(e){return Object.prototype.toString.call(e)==="[object Object]"}const Qy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:mp,Encoder:qy,get PacketType(){return et}},Symbol.toStringTag,{value:"Module"}));function $r(e,s,i){return e.on(s,i),function(){e.off(s,i)}}const Xy=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Eg extends Wt{constructor(s,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=s,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const s=this.io;this.subs=[$r(s,"open",this.onopen.bind(this)),$r(s,"packet",this.onpacket.bind(this)),$r(s,"error",this.onerror.bind(this)),$r(s,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...s){return s.unshift("message"),this.emit.apply(this,s),this}emit(s,...i){var l,u,p;if(Xy.hasOwnProperty(s))throw new Error('"'+s.toString()+'" is a reserved event name');if(i.unshift(s),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const m={type:et.EVENT,data:i};if(m.options={},m.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const C=this.ids++,T=i.pop();this._registerAckCallback(C,T),m.id=C}const x=(u=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||u===void 0?void 0:u.writable,y=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!x||(y?(this.notifyOutgoingListeners(m),this.packet(m)):this.sendBuffer.push(m)),this.flags={},this}_registerAckCallback(s,i){var l;const u=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(u===void 0){this.acks[s]=i;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[s];for(let x=0;x<this.sendBuffer.length;x++)this.sendBuffer[x].id===s&&this.sendBuffer.splice(x,1);i.call(this,new Error("operation has timed out"))},u),m=(...x)=>{this.io.clearTimeoutFn(p),i.apply(this,x)};m.withError=!0,this.acks[s]=m}emitWithAck(s,...i){return new Promise((l,u)=>{const p=(m,x)=>m?u(m):l(x);p.withError=!0,i.push(p),this.emit(s,...i)})}_addToQueue(s){let i;typeof s[s.length-1]=="function"&&(i=s.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:s,flags:Object.assign({fromQueue:!0},this.flags)};s.push((u,...p)=>(this._queue[0],u!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(u)):(this._queue.shift(),i&&i(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(s=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!s||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(s){s.nsp=this.nsp,this.io._packet(s)}onopen(){typeof this.auth=="function"?this.auth(s=>{this._sendConnectPacket(s)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(s){this.packet({type:et.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},s):s})}onerror(s){this.connected||this.emitReserved("connect_error",s)}onclose(s,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",s,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(s=>{if(!this.sendBuffer.some(l=>String(l.id)===s)){const l=this.acks[s];delete this.acks[s],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(s){if(s.nsp===this.nsp)switch(s.type){case et.CONNECT:s.data&&s.data.sid?this.onconnect(s.data.sid,s.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case et.EVENT:case et.BINARY_EVENT:this.onevent(s);break;case et.ACK:case et.BINARY_ACK:this.onack(s);break;case et.DISCONNECT:this.ondisconnect();break;case et.CONNECT_ERROR:this.destroy();const l=new Error(s.data.message);l.data=s.data.data,this.emitReserved("connect_error",l);break}}onevent(s){const i=s.data||[];s.id!=null&&i.push(this.ack(s.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(s){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,s)}super.emit.apply(this,s),this._pid&&s.length&&typeof s[s.length-1]=="string"&&(this._lastOffset=s[s.length-1])}ack(s){const i=this;let l=!1;return function(...u){l||(l=!0,i.packet({type:et.ACK,id:s,data:u}))}}onack(s){const i=this.acks[s.id];typeof i=="function"&&(delete this.acks[s.id],i.withError&&s.data.unshift(null),i.apply(this,s.data))}onconnect(s,i){this.id=s,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(s=>this.emitEvent(s)),this.receiveBuffer=[],this.sendBuffer.forEach(s=>{this.notifyOutgoingListeners(s),this.packet(s)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(s=>s()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:et.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(s){return this.flags.compress=s,this}get volatile(){return this.flags.volatile=!0,this}timeout(s){return this.flags.timeout=s,this}onAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(s),this}prependAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(s),this}offAny(s){if(!this._anyListeners)return this;if(s){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(s),this}prependAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(s),this}offAnyOutgoing(s){if(!this._anyOutgoingListeners)return this;if(s){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(s){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,s.data)}}}function ji(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}ji.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var s=Math.random(),i=Math.floor(s*this.jitter*e);e=(Math.floor(s*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};ji.prototype.reset=function(){this.attempts=0};ji.prototype.setMin=function(e){this.ms=e};ji.prototype.setMax=function(e){this.max=e};ji.prototype.setJitter=function(e){this.jitter=e};class qu extends Wt{constructor(s,i){var l;super(),this.nsps={},this.subs=[],s&&typeof s=="object"&&(i=s,s=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,$c(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new ji({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=s;const u=i.parser||Qy;this.encoder=new u.Encoder,this.decoder=new u.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(s){return arguments.length?(this._reconnection=!!s,s||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(s){return s===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=s,this)}reconnectionDelay(s){var i;return s===void 0?this._reconnectionDelay:(this._reconnectionDelay=s,(i=this.backoff)===null||i===void 0||i.setMin(s),this)}randomizationFactor(s){var i;return s===void 0?this._randomizationFactor:(this._randomizationFactor=s,(i=this.backoff)===null||i===void 0||i.setJitter(s),this)}reconnectionDelayMax(s){var i;return s===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=s,(i=this.backoff)===null||i===void 0||i.setMax(s),this)}timeout(s){return arguments.length?(this._timeout=s,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(s){if(~this._readyState.indexOf("open"))return this;this.engine=new kg(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const u=$r(i,"open",function(){l.onopen(),s&&s()}),p=x=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",x),s?s(x):this.maybeReconnectOnOpen()},m=$r(i,"error",p);if(this._timeout!==!1){const x=this._timeout,y=this.setTimeoutFn(()=>{u(),p(new Error("timeout")),i.close()},x);this.opts.autoUnref&&y.unref(),this.subs.push(()=>{this.clearTimeoutFn(y)})}return this.subs.push(u),this.subs.push(m),this}connect(s){return this.open(s)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const s=this.engine;this.subs.push($r(s,"ping",this.onping.bind(this)),$r(s,"data",this.ondata.bind(this)),$r(s,"error",this.onerror.bind(this)),$r(s,"close",this.onclose.bind(this)),$r(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(s){try{this.decoder.add(s)}catch(i){this.onclose("parse error",i)}}ondecoded(s){Cc(()=>{this.emitReserved("packet",s)},this.setTimeoutFn)}onerror(s){this.emitReserved("error",s)}socket(s,i){let l=this.nsps[s];return l?this._autoConnect&&!l.active&&l.connect():(l=new Eg(this,s,i),this.nsps[s]=l),l}_destroy(s){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(s){const i=this.encoder.encode(s);for(let l=0;l<i.length;l++)this.engine.write(i[l],s.options)}cleanup(){this.subs.forEach(s=>s()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(s,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",s,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const s=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{s.skipReconnect||(this.emitReserved("reconnect_attempt",s.backoff.attempts),!s.skipReconnect&&s.open(u=>{u?(s._reconnecting=!1,s.reconnect(),this.emitReserved("reconnect_error",u)):s.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const s=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",s)}}const oa={};function uc(e,s){typeof e=="object"&&(s=e,e=void 0),s=s||{};const i=Fy(e,s.path||"/socket.io"),l=i.source,u=i.id,p=i.path,m=oa[u]&&p in oa[u].nsps,x=s.forceNew||s["force new connection"]||s.multiplex===!1||m;let y;return x?y=new qu(l,s):(oa[u]||(oa[u]=new qu(l,s)),y=oa[u]),i.query&&!s.query&&(s.query=i.queryKey),y.socket(i.path,s)}Object.assign(uc,{Manager:qu,Socket:Eg,io:uc,connect:uc});const No="";async function oe(e,{method:s="GET",token:i,body:l,headers:u={}}={}){const p=await fetch(`${No}${e}`,{method:s,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...u},body:l?JSON.stringify(l):void 0}),m=await p.json().catch(()=>({}));if(!p.ok){const x=new Error(m.error||`Falha na requisição (${p.status})`);throw x.status=p.status,x}return m}const $e={login(e,s){return oe("/api/auth/login",{method:"POST",body:{email:e,password:s}})},getMe(e){return oe("/api/auth/me",{token:e})},logout(e){return e?oe("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:s,newPassword:i}){return oe("/api/auth/change-password",{method:"POST",token:e,body:{current_password:s,new_password:i}})},getUsers(e){return oe("/api/users",{token:e})},createUser(e,{name:s,email:i,password:l,role:u}){return oe("/api/users",{method:"POST",token:e,body:{name:s,email:i,password:l,role:u}})},updateUser(e,s,i){return oe(`/api/users/${s}`,{method:"PUT",token:e,body:i})},deleteUser(e,s){return oe(`/api/users/${s}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:s="ALL",q:i="",machineId:l=null,userId:u=null,actorEmail:p="",dateFrom:m="",dateTo:x="",limit:y=100,offset:W=0}={}){const C=new URLSearchParams;s&&s!=="ALL"&&C.set("category",String(s)),i&&String(i).trim()&&C.set("q",String(i).trim()),l&&C.set("machine_id",String(l)),u&&C.set("user_id",String(u)),p&&String(p).trim()&&C.set("actor_email",String(p).trim()),m&&String(m).trim()&&C.set("date_from",String(m).trim()),x&&String(x).trim()&&C.set("date_to",String(x).trim()),y&&C.set("limit",String(y)),W>0&&C.set("offset",String(W));const T=C.toString();return oe(`/api/audit-logs${T?`?${T}`:""}`,{token:e})},getAuditActors(e){return oe("/api/audit-logs/actors",{token:e})},verifyAuditChain(e){return oe("/api/audit-logs/verify-chain",{method:"POST",token:e})},async exportAuditLogsCsv(e,{category:s="ALL",q:i="",machineId:l=null,userId:u=null,actorEmail:p="",dateFrom:m="",dateTo:x=""}={}){const y=new URLSearchParams;s&&s!=="ALL"&&y.set("category",String(s)),i&&String(i).trim()&&y.set("q",String(i).trim()),l&&y.set("machine_id",String(l)),u&&y.set("user_id",String(u)),p&&String(p).trim()&&y.set("actor_email",String(p).trim()),m&&String(m).trim()&&y.set("date_from",String(m).trim()),x&&String(x).trim()&&y.set("date_to",String(x).trim());const W=y.toString(),C=await fetch(`${No}/api/audit-logs/export${W?`?${W}`:""}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!C.ok){const q=await C.json().catch(()=>({})),Y=new Error(q.error||`Falha ao exportar trilha (${C.status})`);throw Y.status=C.status,Y}const T=await C.blob(),F=C.headers.get("Content-Disposition")||"",X=/filename="?([^"]+)"?/i.exec(F),ie=X?X[1]:`pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0,10)}.csv`,ae=C.headers.get("X-Export-SHA256")||"";return{blob:T,filename:ie,sha256:ae}},auditReportPrint(e,s){return oe("/api/audit-logs/audit-report-print",{method:"POST",token:e,body:s})},getInventoryChanges(e,{machineId:s,category:i,limit:l=200}={}){const u=new URLSearchParams;s&&u.set("machine_id",s),i&&i!=="ALL"&&u.set("category",i),l&&u.set("limit",l);const p=u.toString();return oe(`/api/inventory/changes${p?`?${p}`:""}`,{token:e})},getMachineSoftware(e,s){return oe(`/api/machines/${s}/software`,{token:e})},getFleetSoftware(e,{unitId:s=null,sectorId:i=null,scope:l=null,q:u=""}={}){const p=new URLSearchParams;s&&s!=="ALL"&&p.set("unit_id",String(s)),i&&i!=="ALL"&&p.set("sector_id",String(i)),l&&l!=="ALL"&&p.set("scope",String(l)),u&&String(u).trim()&&p.set("q",String(u).trim());const m=p.toString();return oe(`/api/inventory/software${m?`?${m}`:""}`,{token:e})},async downloadAgentInstaller(e){const s=await fetch(`${No}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const p=await s.json().catch(()=>({})),m=new Error(p.error||`Falha ao baixar instalador (${s.status})`);throw m.status=s.status,m}const i=await s.blob(),l=window.URL.createObjectURL(i),u=document.createElement("a");u.href=l,u.download="IpojucaRMM-Setup.exe",document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,s,i=!0,l=""){return oe(`/api/machines/${s}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return oe("/api/units",{token:e})},createUnit(e,s){return oe("/api/units",{method:"POST",token:e,body:s})},updateUnit(e,s,i){return oe(`/api/units/${s}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,s){return oe(`/api/units/${s}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,s,{floorLevel:i=null}={}){return oe(`/api/units/${s}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,s,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const u=l.toString();return oe(`/api/units/${s}${u?`?${u}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,s,i){return oe(`/api/units/${s}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,s,i){return oe(`/api/sectors/${s}`,{method:"PUT",token:e,body:i})},deleteSector(e,s,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const u=l.toString();return oe(`/api/sectors/${s}${u?`?${u}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:s,status:i}={}){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("status",i);const u=l.toString();return oe(`/api/machines${u?`?${u}`:""}`,{token:e})},getMachineDiagnostics(e,s){return oe(`/api/machines/${s}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,s){return oe(`/api/machines/${s}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,s,{permanent:i=!1}={}){return oe(`/api/machines/${s}${i?"?permanent=true":""}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return oe("/api/agent/version")},updateMachineAgent(e,s){return oe(`/api/machines/${s}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return oe("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:s,unitId:i,neighborhood:l,q:u,sort:p,limit:m}={}){const x=new URLSearchParams;s&&s!=="ALL"&&x.set("filter",s),i&&x.set("unit_id",String(i)),l&&x.set("neighborhood",l),u&&x.set("q",u),p&&x.set("sort",p),m&&x.set("limit",String(m));const y=x.toString();return oe(`/api/messages/inbox${y?`?${y}`:""}`,{token:e})},getMachineMessages(e,s){return oe(`/api/machines/${s}/messages`,{token:e})},sendMachineMessage(e,s,i){return oe(`/api/machines/${s}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,s){return oe(`/api/machines/${s}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,s,{unitId:i,sectorId:l}){return oe(`/api/machines/${s}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return oe("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,s,i){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("machine_id",i);const u=l.toString()?`?${l.toString()}`:"";return oe(`/api/printers${u}`,{token:e})},dispatchAuthorizedTask(e,{machineId:s,taskCode:i,parameters:l,reason:u}){return oe("/api/command",{method:"POST",token:e,body:{machine_id:s,task_code:i,parameters:l,reason:u}})},getAlerts(e){return oe("/api/alerts",{token:e})},getPolicyCatalog(e){return oe("/api/policies/catalog",{token:e})},createPolicyCategory(e,s){return oe("/api/policies/categories",{method:"POST",token:e,body:s})},updatePolicyCategory(e,s,i){return oe(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,s){return oe(`/api/policies/categories/${encodeURIComponent(s)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,s){return oe(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"DELETE",token:e})},getPolicies(e){return oe("/api/policies",{token:e})},createPolicy(e,s){return oe("/api/policies",{method:"POST",token:e,body:s})},updatePolicy(e,s,i){return oe(`/api/policies/${s}`,{method:"PUT",token:e,body:i})},deletePolicy(e,s){return oe(`/api/policies/${s}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,s){return oe(`/api/machines/${s}/effective-policy`,{token:e})},getRemoteConfig(e){return oe("/api/remote/config",{token:e})},updateRemoteConfig(e,s){return oe("/api/remote/config",{method:"PUT",token:e,body:s})},async downloadTechnicianSetupScript(e){const s=await fetch(`${No}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const m=await s.json().catch(()=>({})),x=new Error(m.error||`Falha ao baixar script (${s.status})`);throw x.status=s.status,x}const i=await s.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),u=window.URL.createObjectURL(l),p=document.createElement("a");return p.href=u,p.download="pulso-remote-setup.cmd",document.body.appendChild(p),p.click(),p.remove(),window.URL.revokeObjectURL(u),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:s,limit:i=40}={}){const l=new URLSearchParams;s&&l.set("machine_id",String(s)),i&&l.set("limit",String(i));const u=l.toString();return oe(`/api/remote/sessions${u?`?${u}`:""}`,{token:e})},getMachineRemoteStatus(e,s){return oe(`/api/machines/${s}/remote-status`,{token:e})},startRemoteSession(e,s,{reason:i=""}={}){return oe(`/api/machines/${s}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,s){return oe(`/api/remote/sessions/${encodeURIComponent(s)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return oe("/api/remote/recordings/storage",{token:e})},recompressRemoteRecordings(e,{limit:s=10}={}){return oe("/api/remote/recordings/recompress",{method:"POST",token:e,body:{limit:s}})},getRemoteSessionRecording(e,s){return oe(`/api/remote/sessions/${encodeURIComponent(s)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,s,i){const l=await fetch(`${No}/api/remote/sessions/${encodeURIComponent(s)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const u=await l.json().catch(()=>({})),p=new Error(u.error||`Falha ao carregar quadro #${i} (${l.status})`);throw p.status=l.status,p}return l.blob()},async fetchRemoteRecordingVideoBlob(e,s){const i=await fetch(`${No}/api/remote/sessions/${encodeURIComponent(s)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),u=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw u.status=i.status,u}return i.blob()},verifyRemoteSessionRecording(e,s){return oe(`/api/remote/sessions/${encodeURIComponent(s)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,s,i="webm"){return oe(`/api/remote/sessions/${encodeURIComponent(s)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:s,type:i,status:l,search:u}={}){const p=new URLSearchParams;s&&p.set("unitId",String(s)),i&&i!=="ALL"&&p.set("type",i),l&&l!=="ALL"&&p.set("status",l),u&&p.set("search",u);const m=p.toString()?`?${p.toString()}`:"";return oe(`/api/network/devices${m}`,{token:e})},getNetworkDeviceDetail(e,s,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return oe(`/api/network/devices/${s}${l}`,{token:e})},getNetworkDevicePrintAudit(e,s,i=30){return oe(`/api/network/devices/${s}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},dismissPrintQueueEntry(e,s){return oe(`/api/network/print-queue/${encodeURIComponent(String(s))}`,{method:"DELETE",token:e})},createNetworkDevice(e,s){return oe("/api/network/devices",{method:"POST",token:e,body:s})},updateNetworkDevice(e,s,i){return oe(`/api/network/devices/${s}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,s){return oe(`/api/network/devices/${s}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,s){return oe(`/api/network/devices/${s}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,s){return oe(`/api/network/units/${s}/probe`,{token:e})},updateUnitProbeSettings(e,s,i){return oe(`/api/network/units/${s}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,s){return oe(`/api/network/units/${s}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,s,i={}){return oe(`/api/network/units/${s}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:s,deviceId:i,status:l,limit:u}={}){const p=new URLSearchParams;s&&p.set("unitId",String(s)),i&&p.set("deviceId",String(i)),l&&p.set("status",l),u&&p.set("limit",String(u));const m=p.toString()?`?${p.toString()}`:"";return oe(`/api/network/alerts${m}`,{token:e})},acknowledgeNetworkAlert(e,s){return oe(`/api/network/alerts/${s}/ack`,{method:"POST",token:e})},getHealthThresholds(e){return oe("/api/settings/health-thresholds",{token:e})},updateHealthThresholds(e,s){return oe("/api/settings/health-thresholds",{method:"PUT",token:e,body:s})},getEnergyOverview(e,{days:s=30,unitId:i=null,assetScope:l="ALL"}={}){const u=new URLSearchParams;return u.set("days",String(s)),i&&i!=="ALL"&&u.set("unit_id",String(i)),l&&u.set("asset_scope",String(l)),oe(`/api/energy/overview?${u.toString()}`,{token:e})},getMachineEnergyDetail(e,s,i=30){return oe(`/api/energy/machines/${s}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return oe("/api/energy/settings",{token:e})},updateEnergySettings(e,s){return oe("/api/energy/settings",{method:"PUT",token:e,body:s})},updateUnitEnergySettings(e,s,i){return oe(`/api/energy/units/${s}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,s,i){return oe(`/api/energy/machines/${s}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,s,i){return oe(`/api/machines/${s}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,s,i){return oe(`/api/energy/network-devices/${s}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:u=null,neighborhood:p=null}={}){const m=new URLSearchParams;return s&&m.set("preset",s),i&&m.set("start_date",i),l&&m.set("end_date",l),u&&u!=="ALL"&&m.set("unit_id",String(u)),p&&p!=="ALL"&&m.set("neighborhood",String(p)),oe(`/api/reports/executive?${m.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:u=null,neighborhood:p=null,sections:m=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const x=new URLSearchParams;s&&x.set("preset",s),i&&x.set("start_date",i),l&&x.set("end_date",l),u&&u!=="ALL"&&x.set("unit_id",String(u)),p&&p!=="ALL"&&x.set("neighborhood",String(p)),Array.isArray(m)&&m.length>0&&x.set("sections",m.join(","));const y=await fetch(`${No}/api/reports/executive/xlsx?${x.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!y.ok){let X=`Falha ao gerar planilha Excel (${y.status})`;try{const ie=await y.json();ie!=null&&ie.error&&(X=ie.error)}catch{}throw new Error(X)}const W=await y.blob(),C=y.headers.get("Content-Disposition")||"",T=/filename="?([^"]+)"?/i.exec(C),F=T?T[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:W,filename:F}},auditExecutiveReportExport(e,s){return oe("/api/reports/executive/audit-export",{method:"POST",token:e,body:s})},getPowerSchedules(e){return oe("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,s){return oe("/api/power/schedules",{method:"POST",token:e,body:s})},updatePowerShutdownSchedule(e,s,i){return oe(`/api/power/schedules/${s}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,s){return oe(`/api/power/schedules/${s}`,{method:"DELETE",token:e})},bulkShutdownPower(e,s){return oe("/api/power/bulk-shutdown",{method:"POST",token:e,body:s})},wakeMachine(e,s){return oe(`/api/machines/${s}/wake`,{method:"POST",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:s,inventory:i,metrics:l}){return oe("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":s},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function Jy(e,s={}){const l=uc("/dashboard",{auth:{token:e},reconnection:!0});return s.onMachineUpdated&&l.on("machine:updated",s.onMachineUpdated),s.onMachineDeleted&&l.on("machine:deleted",s.onMachineDeleted),s.onAlertTriggered&&l.on("alert:triggered",s.onAlertTriggered),s.onTaskUpdated&&l.on("task:updated",s.onTaskUpdated),s.onAgentMessage&&l.on("agent:message",s.onAgentMessage),s.onAgentMessagesAck&&l.on("agent:messages_ack",s.onAgentMessagesAck),s.onAgentMessagesDelivered&&l.on("agent:messages_delivered",s.onAgentMessagesDelivered),s.onUnitsUpdated&&l.on("units:updated",s.onUnitsUpdated),s.onAuditCreated&&l.on("audit:created",s.onAuditCreated),s.onPoliciesUpdated&&l.on("policies:updated",s.onPoliciesUpdated),s.onPolicyMachineSynced&&l.on("policy:machine_synced",s.onPolicyMachineSynced),s.onRemoteConfigUpdated&&l.on("remote:config_updated",s.onRemoteConfigUpdated),s.onRemoteSessionUpdated&&l.on("remote:session_updated",s.onRemoteSessionUpdated),s.onRemoteMachineUpdated&&l.on("remote:machine_updated",s.onRemoteMachineUpdated),s.onNetworkDeviceUpdated&&l.on("network:device_updated",s.onNetworkDeviceUpdated),s.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",s.onNetworkDiscoveryCompleted),s.onNetworkAlert&&l.on("network:alert",s.onNetworkAlert),s.onNetworkProbeUpdated&&l.on("network:probe_updated",s.onNetworkProbeUpdated),s.onNetworkPrintUpdated&&l.on("network:print_updated",s.onNetworkPrintUpdated),s.onEnergyUpdated&&l.on("energy:updated",s.onEnergyUpdated),s.onPowerSchedulesUpdated&&l.on("power:schedules_updated",s.onPowerSchedulesUpdated),s.onMachineSoftwareUpdated&&l.on("machine:software_updated",s.onMachineSoftwareUpdated),s.onHealthThresholdsUpdated&&l.on("settings:health_thresholds_updated",s.onHealthThresholdsUpdated),s.onHardwareChanged&&l.on("inventory:hardware_changed",s.onHardwareChanged),s.onConnect&&l.on("connect",s.onConnect),s.onDisconnect&&l.on("disconnect",s.onDisconnect),l}function Ie({size:e=15,strokeWidth:s=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:s,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function yc({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function hu(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function pc(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function mi(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Rr(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function fc(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function gp(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function Ku(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function qh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function Kh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function Yu(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function Yh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function xp(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Zy(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Xr(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function bc(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function gi(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function e1(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function t1(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function eo(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function n1(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function r1(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function s1(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function Cg(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function $g(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function vc(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function _a(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function pi(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function ar(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function wc(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function ko(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function ks(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function yp(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Rg(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function o1(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Ig(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function to(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function mu(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function gu(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function Qh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Xh(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function kw(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function i1(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function a1(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function _w(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function l1(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function Jh(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function c1(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function ia(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Ew(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Cw(e){return r.jsx(Ie,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function $w(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function Rw(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Zh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function d1(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function Iw(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Aw(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function Tw(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function em(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const u1=Io`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,p1=N.div`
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
`,f1=N.section`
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
`,h1=N.header`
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
`,m1=N.div`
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
`,g1=N.div`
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
`,x1=N.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,y1=N.div`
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
`,b1=N.svg`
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
`,v1=N.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,xu=N.div`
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
`,w1=N.div`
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
`,S1=N.main`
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
`,j1=N.header`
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
`,N1=N.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,k1=N.div`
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
`,_1=N.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,tm=N.div`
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
`,E1=N.button`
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
`,C1=N.div`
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
`;const $1=N.footer`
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
`;function R1({onAuthenticated:e,sessionNotice:s=""}){const[i,l]=w.useState(""),[u,p]=w.useState(""),[m,x]=w.useState(!1),[y,W]=w.useState(!1),[C,T]=w.useState(""),[F,X]=w.useState("checking"),ie=!1;w.useEffect(()=>{let Y=!0;const k=new AbortController;return fetch("/api/health",{signal:k.signal}).then(E=>E.ok?E.json():Promise.reject(new Error("HTTP"))).then(E=>{Y&&X((E==null?void 0:E.status)==="ok"?"ok":"down")}).catch(()=>{Y&&X("down")}),()=>{Y=!1,k.abort()}},[]);async function ae(Y){Y.preventDefault(),T("");const k=i.trim();if(!k||!u){T("Informe seu e-mail e senha para continuar.");return}W(!0);try{await e(k,u)}catch(E){T((E==null?void 0:E.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{W(!1)}}const q=F==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:F==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(p1,{children:[r.jsxs(f1,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(h1,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(yc,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(m1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(g1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(x1,{children:[r.jsxs(y1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(vc,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(b1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(v1,{children:[r.jsxs(xu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(_a,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(xu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(_a,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(xu,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(_a,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(w1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(S1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(j1,{children:[r.jsx(yc,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(N1,{children:[r.jsxs(k1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(C||s)&&r.jsxs(C1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(eo,{size:16})}),r.jsx("span",{children:C||s})]}),r.jsxs(_1,{onSubmit:ae,noValidate:!0,children:[r.jsxs(tm,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:Y=>l(Y.target.value),disabled:y,required:!0})})]}),r.jsxs(tm,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:m?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:u,onChange:Y=>p(Y.target.value),disabled:y,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>x(Y=>!Y),"aria-label":m?"Ocultar senha":"Exibir senha","aria-pressed":m,disabled:y,children:m?r.jsx($g,{size:17}):r.jsx(Cg,{size:17})})]})]}),r.jsx(E1,{type:"submit",disabled:y,children:y?"Validando credenciais...":"Entrar no painel"})]}),ie]}),r.jsxs($1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:q.color}}),r.jsx("span",{children:q.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const nm=86400,I1=180,A1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],Rt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Pw="#2563EB",Sa="#0F766E",Mw="#475569",Ag={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},T1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function hc(e={}){const s=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(s&&s!=="UNKNOWN"&&Ag[s])return s;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function rm(e){const s=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):hc(e);return Ag[s]||"Desktop"}const P1=[2,4,6,8,12,16,20,24,32,40,48,64,96,128,256];function M1(e={}){const s=Number((e==null?void 0:e.ram_total_mb)||0),i=s>0?s/1024:Number((e==null?void 0:e.ram_total_gb)||0);if(!Number.isFinite(i)||i<=0)return 0;for(const l of P1)if(i<=l+.25)return l;return Math.ceil(i/2)*2}function yu(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return"<1M";const i=Math.floor(s/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function zw(e,s=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=s)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const u=l[1],p=Math.max(5,s-u.length-1);return`${i.slice(0,p)}…${u}`}return`${i.slice(0,s-1)}…`}function Tg(e,s=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",u=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,p=Number.isFinite(u),m=l&&p?Math.max(0,Math.floor((s-u)/1e3)):null,x=!!(l&&p&&m>=nm),y=cp(e==null?void 0:e.agent_version,"2.3.0"),W=e==null?void 0:e.idle_seconds,C=!l&&!y&&W!==null&&W!==void 0&&Number.isFinite(Number(W)),T=C?Math.max(0,Math.floor(Number(W))):null,F=!!(C&&T>=I1),X=!!(C&&T>=nm),ie=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),ae=x?"OFFLINE_24H":i,q=Rt[ae]||Rt.NORMAL;let Y="ONLINE",k="ONLINE";if(i==="CRITICAL")Y="CRÍTICO",k="CRÍTICO";else if(i==="WARNING")Y="ATENÇÃO",k="ATENÇÃO";else if(l)if(p){const fe=yu(m);Y=`OFFLINE · ${fe}`,k=x?`OFF · ${fe}`:`OFFLINE · ${fe}`}else Y="OFFLINE",k="OFFLINE";else F&&(Y="ONLINE · OCIOSO",k="OCIOSO");let E=15;return i==="CRITICAL"?E=90:x?E=72:i==="WARNING"?E=58:l?E=34:F&&(E=24),ie>0&&(E+=50+Math.min(20,ie*4)),{rawHealth:i,visualKey:ae,visual:q,isOnline:!l,isOffline:l,isOffline24h:x,hasValidLastSeen:p,offlineSeconds:m,offlineDurationShort:l&&p?yu(m):null,hasReliableIdle:C,idleSeconds:T,idleDurationShort:C&&T>=60?yu(T):null,isOnlineIdle:F,isIdle24h:X,pendingMessages:ie,statusLabel:Y,compactStatusLabel:k,priority:E}}function z1(e,s="ALL",i=Date.now()){if(!s||s==="ALL")return!0;const l=Tg(e,i);switch(s){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function L1(e=[],s=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const u=Tg(l,s);i.total+=1,u.isOnline&&(i.online+=1),u.rawHealth==="NORMAL"?i.normal+=1:u.rawHealth==="WARNING"?i.warning+=1:u.rawHealth==="CRITICAL"?i.critical+=1:u.rawHealth==="OFFLINE"&&(i.offline+=1),u.isOffline24h&&(i.offline24h+=1),u.hasReliableIdle&&(i.supportsIdleCount+=1),u.isOnlineIdle&&(i.idle+=1),u.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=u.pendingMessages)}return i}function O1(e,s){return pe(String(e??"")).localeCompare(pe(String(s??"")),"pt-BR",{sensitivity:"base",numeric:!0})}function Sc(e,s=i=>i){return Array.isArray(e)?[...e].sort((i,l)=>O1(s(i),s(l))):[]}const sm=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],F1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:gi},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Rg},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:yp},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:o1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Xr},CLEAR_PRINT_QUEUE:{group:"MAINT",label:"Limpar fila de impressão",subtitle:"Cancela trabalhos travados sem reiniciar o Spooler",Icon:Xr},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Ig},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:bc},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:Yu},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Xr},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:ks},SHUTDOWN_WORKSTATION:{group:"SYSTEM",label:"Desligar estação",subtitle:"Aviso na tela antes de desligar (Admin N2)",Icon:ks}};function aa(e){const s=F1[e==null?void 0:e.code];return s||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:pe((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:pe((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:e1}}const D1=Io`
  from { opacity: 0; }
  to { opacity: 1; }
`,B1=Io`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,bp=Io`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,H1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function om(e){const s=String(e||"2.3.0").trim(),i=s.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${s}`}function Vl(e,s=80,i=92){return e>=i?ue.colors.status.CRITICAL:e>=s?ue.colors.status.WARNING:ue.colors.textPrimary}function Gl(e,s=80,i=92,l=ue.colors.brandPrimary){return e>=i?ue.colors.status.CRITICAL:e>=s?ue.colors.status.WARNING:l}const im=N.aside`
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
`,am=N.header`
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
`,U1=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,W1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,lm=N.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,cm=N.span`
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
`,V1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,Ss=N.button`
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
`,dm=N.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,um=N.div`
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
`,pm=N.button`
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
`,G1=N.select`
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
`,q1=N.div`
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
`,K1=N.div`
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
`,Y1=N.div`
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
`,bu=N.button`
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
`,Q1=N.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,X1=N.div`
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
`,ql=N.button`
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
`,J1=N.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,vu=N.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,Z1=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,Kl=N.div`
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
`,eb=N.div`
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
`,tb=N.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Yr=N.div`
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
`,wu=N.button`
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
`,nb=N.div`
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
`,rb=N.button`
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
`,fm=N.div`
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
`,hm=N.div`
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
`,sb=N.div`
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
`,ob=N.div`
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
`,ib=N.div`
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
`,ab=N.div`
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
`,lb=N.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,mm=N.button`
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
`,cb=N.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,db=N.div`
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
`,ub=N.div`
  display: flex;
  flex-direction: column;
`,pb=N.button`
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
      animation: ${bp} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,fb=N.div`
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
`,hb=N.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,la=N.div`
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
`,mb=N.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,gb=N.div`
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
`,xb=N.form`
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
`,ca=N.div`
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
`,da=N.div`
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
`,ua=N.div`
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
`,pa=N.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:s})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":s.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="warning"?s.colors.status.WARNING:s.colors.brandPrimary};
`,yb=N.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Su=N.li`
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
    animation: ${({$state:e})=>e==="active"?bp:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:s})=>e==="error"?s.colors.status.CRITICAL:e==="pending"?s.colors.textMuted:s.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,ju=N.div`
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
`,gm=N.div`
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
`,bb=N.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,vb=N.div`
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
`,wb=N.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,Sb=N.label`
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
`,Qs=N.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="ok"||e==="brand"?s.colors.brandPrimary:s.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,oi=N.div`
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
`,_n=N.button`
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
`;function fa(e,s=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),u=i%60;if(l<60)return s&&u>0?`${l}m ${u}s`:`${l} min`;const p=Math.floor(l/60),m=l%60;if(p<24)return m>0?`${p}h ${m}m`:`${p}h`;const x=Math.floor(p/24),y=p%24;return y>0?`${x}d ${y}h`:`${x} dia(s)`}function jb(e){const s=pe(e||"").trim();if(!s)return{structured:!1,items:[],message:""};const i=s.split("|").map(p=>p.trim()).filter(Boolean),l=[];let u=i.length>=2;for(const p of i){const m=p.indexOf(":");m>0&&m<36&&m<p.length-1?l.push({label:p.slice(0,m).trim(),value:p.slice(m+1).trim()}):u=!1}return u&&l.length>=2?{structured:!0,items:l,message:s}:{structured:!1,items:[],message:s}}function xm(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:ue.colors.status.CRITICAL,bg:ue.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:ue.colors.status.CRITICAL,bg:ue.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:ue.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:ue.colors.status.WARNING,bg:ue.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:ue.colors.status.NORMAL,bg:ue.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function Nb({telemetryHistory:e=[]}){const s=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:u,lastCpuPt:p}=w.useMemo(()=>{if(!s)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const m=e.slice(0,14).reverse(),x=400,y=36,W=(x-6)/Math.max(1,m.length-1),C=q=>m.map((Y,k)=>{const E=Math.min(100,Math.max(0,Number(Y[q]||0)));return{x:Number((k*W+2).toFixed(1)),y:Number((y-E/100*(y-8)-4).toFixed(1))}}),T=C("cpu_usage_pct"),F=C("ram_usage_pct"),X=q=>q.map((Y,k)=>`${k===0?"M":"L"}${Y.x},${Y.y}`).join(" "),ie=X(T),ae=`${ie} L${T[T.length-1].x},${y} L${T[0].x},${y} Z`;return{cpuPath:ie,cpuAreaPath:ae,ramPath:X(F),lastCpuPt:T[T.length-1]}},[s,e]);return r.jsxs(eb,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:ue.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:ue.colors.status.OFFLINE}})," RAM"]})]})]}),s?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d:u,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&r.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}const kb=["Suporte ao usuário","Configuração de impressora","Verificação de rede / internet","Manutenção preventiva"];function ym(e){if(!e||e.require_session_reason===void 0||e.require_session_reason===null)return!0;const s=e.require_session_reason;if(typeof s=="boolean")return s;if(typeof s=="string"){const i=s.trim().toLowerCase();return i==="true"||Number(i)===1}return!!Number(s)}function Yl(e){const s=String(e||"").replace(/\s+/g,"");return s?/^\d{9}$/.test(s)?`${s.slice(0,3)} ${s.slice(3,6)} ${s.slice(6)}`:s:"—"}function _b({token:e=null,diagnostics:s,units:i=[],chatMessages:l=[],taskCatalog:u=[],currentUser:p,requestedTab:m=null,policySyncNonce:x=0,remoteSyncNonce:y=0,energySyncNonce:W=0,softwareSyncNonce:C=0,healthThresholds:T=null,onManageMachinePolicies:F=null,onOpenRemoteSettings:X=null,onOpenMachineAudit:ie=null,onDispatchTask:ae,onLoadPrinters:q,onRefreshTelemetryNow:Y,onUpdateMachineAgent:k,onSendMessage:E,onAckMessages:fe=null,onUpdateLocation:ne,onDeleteMachine:ge,onFocusCamera:Z,onClose:me=null}){var is,Je,as,lt,Dr,qt,io,Ae,Rn,br,yn,dn,ht;const[I,Ue]=w.useState(null),[ye,ke]=w.useState(null),[J,Me]=w.useState(null),[ze,P]=w.useState(""),[be,A]=w.useState(null),[H,L]=w.useState(!1),[g,U]=w.useState({idle:"",active:""}),[Se,he]=w.useState(!1),[Le,ve]=w.useState(!1),[Q,de]=w.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[Te,Ve]=w.useState(!1),[Mt,kt]=w.useState(""),[At,Vt]=w.useState(!1),[cn,st]=w.useState(null),[Ye,yt]=w.useState(null),[D,Ge]=w.useState(null),[Qe,jt]=w.useState("ALL"),[tt,Jt]=w.useState(!1),[Ze,Gt]=w.useState("DIAG"),[zt,hn]=w.useState({loading:!1,items:[],updatedAt:null,loadedMachineId:null,error:""}),[Zt,Tt]=w.useState(""),[_t,qn]=w.useState("ALL"),[dr,Tr]=w.useState(!1),[Lt,ur]=w.useState(null),[Pr,Zr]=w.useState(Date.now()),[nt,K]=w.useState(null),[We,at]=w.useState({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),[Es,en]=w.useState({busy:!1,okText:"",errText:""}),[Mr,Kn]=w.useState(!1),pr=w.useRef(null),zr=w.useRef(null),fr=w.useRef(null),Lr=w.useRef(0),es=w.useRef(0);function Yn(){es.current=Lr.current,yt(null)}w.useEffect(()=>{const S=setInterval(()=>Zr(Date.now()),1e3);return()=>clearInterval(S)},[]);const Et=((is=s==null?void 0:s.machine)==null?void 0:is.id)||null;w.useEffect(()=>{en({busy:!1,okText:"",errText:""})},[Et]),w.useEffect(()=>{if(!e||!Et){ke(null);return}let S=!1;return $e.getMachineEffectivePolicy(e,Et).then(B=>{S||ke(B||null)}).catch(()=>{S||ke(null)}),()=>{S=!0}},[e,Et,x]),w.useEffect(()=>{if(!e||!Et){A(null),L(!1);return}let S=!1;return $e.getMachineEnergyDetail(e,Et,30).then(B=>{var se,Ce;S||(A(B||null),U({idle:((se=B==null?void 0:B.calibration)==null?void 0:se.custom_idle_watts)!=null?String(B.calibration.custom_idle_watts):"",active:((Ce=B==null?void 0:B.calibration)==null?void 0:Ce.custom_active_watts)!=null?String(B.calibration.custom_active_watts):""}))}).catch(()=>{S||A(null)}),()=>{S=!0}},[e,Et,W]),w.useEffect(()=>{if(!e||!Et){Me(null),P("");return}let S=!1;return P(""),$e.getMachineRemoteStatus(e,Et).then(B=>{S||(Me(B||null),P(""),B&&!B.active_session&&de(se=>se.open&&se.step==="ACTIVE"&&!se.busy?(st({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):se))}).catch(B=>{S||(Me(null),P((B==null?void 0:B.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{S=!0}},[e,Et,y]),w.useEffect(()=>{de({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[Et]),w.useEffect(()=>{if(Q.open&&Q.step==="CONFIRM"){const S=setTimeout(()=>{var B;try{(B=zr.current)==null||B.focus()}catch{}},40);return()=>clearTimeout(S)}},[Q.open,Q.step]);async function On(){if(!(!e||!Et))try{const S=await $e.getMachineRemoteStatus(e,Et);Me(S||null),P("")}catch(S){P((S==null?void 0:S.message)||"Não foi possível consultar o status do acesso remoto.")}}async function Qn(S){var Ce,De,Pe;if(S&&S.preventDefault&&S.preventDefault(),!e||!Et)return;const B=ym(J),se=Q.reason.trim();if(B&&se.length<5){de(le=>({...le,error:"Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto — ou selecione um atalho rápido abaixo."}));try{(Ce=zr.current)==null||Ce.focus()}catch{}return}de(le=>({...le,busy:!0,error:""}));try{const le=await $e.startRemoteSession(e,Et,{reason:se});if(de(Ke=>({...Ke,open:!0,step:"ACTIVE",busy:!1,error:"",session:le.session||null,connection:le.connection||null,showPassword:!1,copiedPass:!1})),On(),(De=le==null?void 0:le.connection)!=null&&De.launch_uri&&typeof window<"u"&&!((Pe=window.navigator)!=null&&Pe.webdriver))try{const Ke=document.createElement("iframe");Ke.style.display="none",Ke.src=le.connection.launch_uri,document.body.appendChild(Ke),setTimeout(()=>{try{Ke.remove()}catch{}},2500)}catch{}}catch(le){de(Ke=>({...Ke,busy:!1,error:le.message}))}}async function ts(S){if(!(!e||!S)){de(B=>({...B,ending:!0,error:""}));try{await $e.endRemoteSession(e,S),Me(B=>B&&{...B,active_session:null}),de({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),st({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),On()}catch(B){de(se=>({...se,ending:!1,error:B.message}))}}}w.useEffect(()=>()=>{fr.current&&clearTimeout(fr.current)},[]);const hr=!!(Ye||nt!=null&&nt.open||We.open||Mr||Q.open);w.useEffect(()=>{if(!hr)return;function S(B){B.key==="Escape"&&(Ye?Yn():Q.open?de(se=>({...se,open:!1})):nt!=null&&nt.open?K(null):We.open?at({open:!1,task:null}):Mr&&Kn(!1))}return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[hr,Ye,nt==null?void 0:nt.open,We.open,Mr]),w.useEffect(()=>{Ze==="CHAT"&&pr.current&&(pr.current.scrollTop=pr.current.scrollHeight)},[l.length,Ze]);const jn=((Je=s==null?void 0:s.machine)==null?void 0:Je.id)||null,mr=Math.max(0,Number(((as=s==null?void 0:s.machine)==null?void 0:as.pending_messages_count)||0)),no=w.useRef("");w.useEffect(()=>{Tr(!1),Ge(null),Tt(""),qn("ALL"),no.current=""},[jn]),w.useEffect(()=>{if(!e||!jn||tt||Ze!=="SOFTWARE")return;let S=!1;return hn(B=>({...B,loading:B.loadedMachineId!==jn||B.items.length===0,error:""})),$e.getMachineSoftware(e,jn).then(B=>{S||hn({loading:!1,items:Array.isArray(B==null?void 0:B.items)?B.items:[],updatedAt:(B==null?void 0:B.software_updated_at)||null,loadedMachineId:jn,error:""})}).catch(B=>{S||hn(se=>({...se,loading:!1,loadedMachineId:jn,error:(B==null?void 0:B.message)||"Não foi possível carregar os programas instalados."}))}),()=>{S=!0}},[e,jn,Ze,tt,C,(lt=s==null?void 0:s.machine)==null?void 0:lt.software_count,(Dr=s==null?void 0:s.machine)==null?void 0:Dr.software_updated_at]),w.useEffect(()=>{if(Ze!=="CHAT"||tt||!jn||mr<=0||!fe||(p==null?void 0:p.role)==="VIEWER"||(p==null?void 0:p.role)==="DEMO")return;const S=`${jn}:${mr}:${l.length}`;no.current!==S&&(no.current=S,fe(jn))},[Ze,tt,jn,mr,l.length,fe,p==null?void 0:p.role]),w.useEffect(()=>{m!=null&&m.tab&&["DIAG","SOFTWARE","ACTIONS","CHAT"].includes(m.tab)&&(Gt(m.tab),Jt(!1))},[m==null?void 0:m.nonce,m==null?void 0:m.tab]);const dt=((qt=s==null?void 0:s.tasks)==null?void 0:qt[0])||null;w.useEffect(()=>{if(!(!dt||!Ye)&&(Ye.taskId===dt.task_id||Ye.taskCode===dt.task_code&&Ye.status==="RUNNING")&&dt.output_summary){const S={...Ye,taskId:dt.task_id,status:dt.status||"COMPLETED",summary:pe(dt.output_summary),timestamp:new Date(dt.completed_at||dt.issued_at||Date.now()).toLocaleTimeString("pt-BR")};yt(S),Ge(S),st({type:"ok",text:`${Ye.title}: ${pe(dt.output_summary)}`})}},[dt==null?void 0:dt.task_id,dt==null?void 0:dt.status,dt==null?void 0:dt.output_summary]);function Fn(S,B){var Ce;const se=String(B||"").trim();se&&((Ce=navigator==null?void 0:navigator.clipboard)!=null&&Ce.writeText&&navigator.clipboard.writeText(se).catch(()=>{}),ur(S),fr.current&&clearTimeout(fr.current),fr.current=setTimeout(()=>ur(null),1800))}const V=(s==null?void 0:s.machine)||null;if(!V)return r.jsx(im,{$collapsed:tt,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(am,{style:{borderBottom:"none"},children:[r.jsx(lm,{children:"Aguardando agentes"}),r.jsx(dm,{children:"Nenhuma estação selecionada"}),r.jsx(um,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:ro=[],telemetry:gr=[],telemetryHistory:ns=[]}=s,Cs=gr.length>0?gr:ns,Ot=Cs[0]||null,rs=Number(V.cpu_usage_pct)>0?Number(V.cpu_usage_pct):Number((Ot==null?void 0:Ot.cpu_usage_pct)||0),mn=Number(V.ram_usage_pct)>0?Number(V.ram_usage_pct):Number((Ot==null?void 0:Ot.ram_usage_pct)||0),ut=Number(V.disk_usage_pct)>0?Number(V.disk_usage_pct):Number((Ot==null?void 0:Ot.disk_usage_pct)||0),gn=Number(V.temperature_c)>0?Number(V.temperature_c):Number((Ot==null?void 0:Ot.temperature_c)||0),Or=ue.colors.status[V.health_status]||ue.colors.status.NORMAL,ss=ue.colors.statusBg[V.health_status]||"rgba(30, 36, 32, 0.06)",tn=Math.max(0,Number(V.idle_seconds||0)),$s=V.health_status==="OFFLINE",Fr=V.last_seen_at?Math.max(0,Math.floor((Pr-new Date(V.last_seen_at).getTime())/1e3)):0,Xn=V.last_seen_at?Math.max(0,Math.floor((Pr-new Date(V.last_seen_at).getTime())/1e3)):0,Ft=!$s&&tn>0?tn+Math.min(Xn,3):tn,xr=cp(V.agent_version,"2.3.0"),xn=fa(V.uptime_seconds||0,!1),os=$s?Fr>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ue.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${fa(Fr)}`}:{badge:"Offline",alertIcon:!1,color:ue.colors.status.OFFLINE,bg:ue.colors.bgSurfaceSubtle,headline:`Desligado há ${fa(Fr)}`}:Ft>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ue.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${fa(Ft)}`}:xr?{badge:om(V.agent_version||"2.2.0"),alertIcon:!1,color:ue.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:Ft<180?{badge:`Ligado ${xn}`,alertIcon:!1,color:ue.colors.status.NORMAL,bg:ue.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${xn}`,alertIcon:!1,color:ue.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${fa(Ft)}`};async function Ni(){Ve(!0),st(null);try{const S=await Y(V.id);st({type:"ok",text:S.message||"Telemetria atualizada em tempo real."})}catch(S){st({type:"err",text:`Falha na coleta: ${S.message}`})}finally{Ve(!1)}}async function so(S){if(S.preventDefault(),!(!Mt.trim()||!E)){Vt(!0);try{await E(V.id,Mt.trim()),st({type:"ok",text:`Mensagem enviada para ${V.hostname}.`}),kt("")}catch(B){st({type:"err",text:`Falha ao enviar mensagem: ${B.message}`})}finally{Vt(!1)}}}async function Rs(S){const B=S.target.value;if(!B||!ne)return;const[se,Ce]=B.split(":").map(Number);if(!(!se||!Ce))try{await ne(V.id,{unitId:se,sectorId:Ce}),Tr(!1),st({type:"ok",text:"Localização da estação atualizada."})}catch(De){st({type:"err",text:`Erro ao mover estação: ${De.message}`})}}async function Jn(S){if(S.code==="INSTALL_APPROVED_PRINTER"){Bn(S);return}if(S.code==="WAKE_ON_LAN"){await yr();return}if(S.code==="REBOOT_WORKSTATION"||S.code==="SHUTDOWN_WORKSTATION"){at({open:!0,task:S,reason:"",delaySeconds:S.code==="SHUTDOWN_WORKSTATION"?60:30,hostVerify:"",error:""});return}await Dn(S)}async function Dn(S,B={}){var Ke,ot;const Ce=aa(S).label||pe(S.title),De=++Lr.current,Pe=Be=>{Ge(Be),es.current!==De&&yt(Be)};Ue(S.code),st({type:"busy",text:`Executando "${Ce}" em ${V.hostname}...`});const le={taskId:null,taskCode:S.code,title:Ce,status:"RUNNING",summary:`Enviando "${Ce}" para o Agente Windows (${V.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:S,paramsRef:B};yt(le),Ge(le);try{if(S.code==="SYNC_TELEMETRY_NOW"&&Y){const mt=await Y(V.id),un=`Estação: ${V.hostname} | IPv4: ${V.ip_address} | CPU: ${rs.toFixed(1)}% | RAM: ${mn.toFixed(1)}% | Disco: ${ut.toFixed(1)}% | Temperatura: ${gn>0?`${gn.toFixed(1)}°C`:"N/D"}`;st({type:"ok",text:mt.message||un}),Pe({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:S.code,title:Ce,status:"COMPLETED",summary:un,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:S,paramsRef:B});return}if(S.code==="UPDATE_AGENT"&&k){const un=(await k(V.id)).message||"Atualização OTA silenciosa despachada para o computador.";st({type:"ok",text:`${Ce}: ${un}`}),Pe({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:S.code,title:Ce,status:"COMPLETED",summary:un,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:S,paramsRef:B});return}const Be=await ae({machineId:V.id,taskCode:S.code,parameters:B}),pt=((Ke=Be==null?void 0:Be.task)==null?void 0:Ke.status)||"DISPATCHED",bt=pt==="DISPATCHED"||pt==="PENDING";st({type:bt?"busy":pt==="FAILED"?"err":"ok",text:bt?`Ordem enfileirada para ${V.hostname} (aguardando execução real do agente).`:`Retorno de ${V.hostname}: ${pe(((ot=Be==null?void 0:Be.task)==null?void 0:ot.output_summary)||pt)}`}),Be!=null&&Be.task&&Pe({taskId:Be.task.task_id,taskCode:Be.task.task_code,title:Ce,status:pt,summary:pe(Be.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Be.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:S,paramsRef:B})}catch(Be){st({type:"err",text:`Falha: ${Be.message}`}),Pe({taskId:null,taskCode:S.code,title:Ce,status:"FAILED",summary:`Erro ao despachar comando: ${Be.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:S,paramsRef:B})}finally{Ue(null)}}async function Bn(S){K({open:!0,task:S,loading:!0,printers:[],selectedId:null,error:null});try{const B=q?await q(V.unit_id,V.id):[];K(se=>{var Ce;return se&&{...se,loading:!1,printers:B,selectedId:((Ce=B[0])==null?void 0:Ce.id)??null,error:B.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(B){const se=String((B==null?void 0:B.message)||""),Ce=/Rota n[ãa]o encontrada|404/i.test(se);K(De=>De&&{...De,loading:!1,error:Ce?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${se}`})}}async function Is(){if(!nt)return;const S=nt.printers.find(se=>se.id===nt.selectedId);if(!S)return;const B=nt.task;K(null),await Dn(B,{printer_ip:S.ip_address,printer_name:S.name})}async function ki(){const S=We.task;if(!S)return;const B=S.code==="SHUTDOWN_WORKSTATION",se=String(We.reason||"").trim(),Ce=hc(V)==="SERVER";if(B&&se.length<3){at(Pe=>({...Pe,error:"Informe o motivo do desligamento (mínimo 3 caracteres) para auditoria."}));return}if(B&&Ce&&String(We.hostVerify||"").trim().toUpperCase()!==String(V.hostname||"").trim().toUpperCase()){at(Pe=>({...Pe,error:`Esta estação é um Servidor. Digite "${V.hostname}" para confirmar.`}));return}const De=B?{delay_seconds:Number(We.delaySeconds||60),reason:se}:{};at({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""}),await Dn(S,De)}async function yr(){if(!(!e||!(V!=null&&V.id)||Es.busy)){en({busy:!0,okText:"",errText:""});try{const S=await $e.wakeMachine(e,V.id);en({busy:!1,okText:`Magic Packet enviado via ${S.probe_hostname} para ${S.target_mac}.`,errText:""}),st({type:"ok",text:`Sinal Wake-on-LAN enviado por ${S.probe_hostname} para ${V.hostname} (${S.target_mac}).`})}catch(S){en({busy:!1,okText:"",errText:S.message||"Falha ao enviar sinal Wake-on-LAN."})}}}const $n=(p==null?void 0:p.role)==="VIEWER"||(p==null?void 0:p.role)==="DEMO",oo=(p==null?void 0:p.role)==="DEMO",Zn=i.length>0&&!!ne&&!$n,er=!!ie&&(p==null?void 0:p.role)==="ADMIN_N2";return r.jsxs(r.Fragment,{children:[r.jsxs(im,{$collapsed:tt,"aria-label":"Painel inspetor do computador",children:[r.jsxs(am,{children:[r.jsxs(U1,{children:[r.jsxs(W1,{children:[r.jsxs(lm,{children:["#",V.id," · ",om(V.agent_version)]}),r.jsxs(cm,{$color:Or,$bgColor:ss,children:[r.jsx("span",{className:"dot"}),H1[V.health_status]||V.health_status]})]}),r.jsxs(V1,{children:[r.jsx(Ss,{type:"button",onClick:Z,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(Zy,{size:15})}),r.jsx(Ss,{type:"button","data-desktop-only-tool":"true",onClick:()=>Jt(S=>!S),title:tt?"Expandir painel":"Recolher painel","aria-label":tt?"Expandir painel":"Recolher painel",children:tt?r.jsx(gp,{size:15}):r.jsx(Ku,{size:15})}),ge&&!$n&&r.jsx(Ss,{type:"button",$danger:!0,onClick:()=>Kn(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(mi,{size:15})}),me&&r.jsx(Ss,{type:"button","data-drawer-close":"true",onClick:me,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(Rr,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(dm,{children:pe(V.hostname)}),r.jsxs(um,{children:[r.jsxs("span",{className:"loc-text",title:`${pe(V.unit_name)} · ${pe(V.sector_name)}`,children:[pe(V.unit_name)," · ",pe(V.sector_name)]}),!tt&&(Zn||er)&&r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0},children:[Zn&&r.jsxs(pm,{type:"button",$open:dr,onClick:()=>Tr(S=>!S),"aria-expanded":dr,title:"Mover estação para outra unidade ou setor",children:[r.jsx(wc,{size:11}),r.jsx("span",{children:dr?"Fechar":"Mover"})]}),er&&r.jsxs(pm,{type:"button","data-drawer-open-audit":"true",onClick:()=>ie(V),title:"Abrir trilha de auditoria filtrada nesta estação",children:[r.jsx(vc,{size:11}),r.jsx("span",{children:"Auditoria"})]})]})]})]}),dr&&Zn&&!tt&&r.jsx(G1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${V.unit_id}:${V.sector_id}`,onChange:Rs,children:Sc(i,S=>S.name).map(S=>Sc(S.sectors||[],B=>B.name).map(B=>r.jsxs("option",{value:`${S.id}:${B.id}`,children:[pe(S.name)," — ",pe(B.name)]},`${S.id}:${B.id}`)))}),r.jsxs(q1,{$bg:os.bg,$color:os.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:os.headline})]}),r.jsxs("span",{className:"act-right",children:[os.alertIcon&&r.jsx(eo,{size:12}),r.jsx("span",{children:os.badge})]})]})]}),!tt&&r.jsxs(K1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(ql,{type:"button",role:"tab","aria-selected":Ze==="DIAG",$active:Ze==="DIAG",onClick:()=>Gt("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(ql,{type:"button",role:"tab","data-drawer-software-tab":"true","aria-selected":Ze==="SOFTWARE",$active:Ze==="SOFTWARE",onClick:()=>Gt("SOFTWARE"),children:[r.jsx("span",{children:"Programas"}),(()=>{const S=zt.loadedMachineId===V.id?zt.items.length:Number(V.software_count||0);return S>0?r.jsx("span",{className:"tab-count","data-drawer-software-badge":"true",children:S}):null})()]}),r.jsxs(ql,{type:"button",role:"tab","aria-selected":Ze==="ACTIONS",$active:Ze==="ACTIONS",onClick:()=>Gt("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:u.length})]}),E&&r.jsxs(ql,{type:"button",role:"tab","aria-selected":Ze==="CHAT",$active:Ze==="CHAT",$highlight:mr>0,"data-drawer-chat-tab":"true",onClick:()=>Gt("CHAT"),children:[r.jsx("span",{children:"Chat"}),mr>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:mr})]})]}),r.jsxs(J1,{ref:Ze==="CHAT"?pr:null,children:[(tt||Ze==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsx(Z1,{children:(()=>{const S=(T==null?void 0:T.cpu_warning_pct)??80,B=(T==null?void 0:T.cpu_critical_pct)??95,se=(T==null?void 0:T.ram_warning_pct)??85,Ce=(T==null?void 0:T.ram_critical_pct)??95,De=(T==null?void 0:T.disk_warning_pct)??85,Pe=(T==null?void 0:T.disk_critical_pct)??95,le=(T==null?void 0:T.temp_warning_c)??75,Ke=(T==null?void 0:T.temp_critical_c)??85;return r.jsxs(r.Fragment,{children:[r.jsxs(Kl,{$tone:Vl(rs,S,B),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[rs.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,rs)}%`,background:Gl(rs,S,B)}})})]}),r.jsxs(Kl,{$tone:Vl(mn,se,Ce),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[mn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,mn)}%`,background:Gl(mn,se,Ce,ue.colors.brandPrimaryLight)}})})]}),r.jsxs(Kl,{$tone:Vl(ut,De,Pe),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[ut.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,ut)}%`,background:Gl(ut,De,Pe,ue.colors.status.OFFLINE)}})})]}),r.jsxs(Kl,{$tone:gn>0?Vl(gn,le,Ke):ue.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:gn>0?`${gn.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${gn>0?Math.min(100,gn/95*100):0}%`,background:Gl(gn,le,Ke,ue.colors.brandPrimaryLight)}})})]})]})})()}),$s&&r.jsxs(nb,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",V.last_seen_at?new Date(V.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!tt&&r.jsxs(r.Fragment,{children:[r.jsx(Nb,{telemetryHistory:Cs}),r.jsxs(tb,{children:[r.jsxs(Yr,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(wu,{type:"button",$copied:Lt==="ip",onClick:()=>Fn("ip",V.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:V.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:Lt==="ip"?r.jsx(ar,{size:13}):r.jsx(pi,{size:12})})]})})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:V.mac_address?r.jsxs(wu,{type:"button",$copied:Lt==="mac",onClick:()=>Fn("mac",V.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:V.mac_address}),r.jsx("span",{className:"copy-ico",children:Lt==="mac"?r.jsx(ar,{size:13}):r.jsx(pi,{size:12})})]}):r.jsx("span",{style:{color:ue.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Usuário logado"}),r.jsx("dd",{"data-drawer-logged-user":"true",children:V.health_status==="OFFLINE"?r.jsx("span",{style:{color:ue.colors.textMuted},children:"Offline"}):V.logged_user?r.jsxs("span",{children:[r.jsx("strong",{className:"mono",children:V.logged_user}),V.logged_user_display&&V.logged_user_display.toLowerCase()!==String(V.logged_user).toLowerCase()&&r.jsxs("span",{style:{color:ue.colors.textSecondary,fontWeight:400},children:[" ","· ",pe(V.logged_user_display)]})]}):r.jsx("span",{style:{color:ue.colors.textMuted},children:"Nenhum usuário ativo"})})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:V.spooler_running?ue.colors.status.NORMAL:ue.colors.status.CRITICAL},children:[r.jsx(Xr,{size:13}),r.jsx("span",{children:V.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[pe(V.manufacturer||"N/D")," ",pe(V.model||"")]})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:V.serial_number?r.jsxs(wu,{type:"button",$copied:Lt==="serial",onClick:()=>Fn("serial",V.serial_number),title:`Copiar serial (confiança ${V.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:V.serial_number}),r.jsx("span",{style:{color:ue.colors.textMuted,fontSize:"0.68rem"},children:V.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:Lt==="serial"?r.jsx(ar,{size:13}):r.jsx(pi,{size:12})})]}):r.jsx("span",{style:{color:ue.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(p==null?void 0:p.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:Le,value:hc(V),onChange:async S=>{const B=S.target.value;if(!(!e||!Et)){ve(!0);try{await $e.updateMachineChassisType(e,Et,B),st({type:"ok",text:`Tipo atualizado para ${rm(B)} (mapa 3D e energia sincronizados).`})}catch(se){st({type:"err",text:se.message})}finally{ve(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${ue.colors.borderStrong}`,background:ue.colors.bgSurface,color:ue.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:T1.map(S=>r.jsx("option",{value:S.value,children:S.label},S.value))}):r.jsx("span",{children:rm(V)})})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:pe(V.cpu_model||V.processor||"Não informado")})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[M1(V)||8," GB ·"," ",V.disk_total_gb||0," GB ",V.disk_type||"N/D"]})]}),r.jsxs(Yr,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:pe(V.os_version||"Windows")})]})]}),be&&(()=>{var Ke,ot,Be,pt;const S=be.live_estimate||{},B=be.installed_projection||{},se=be.period_summary||{},Ce=be.hardware_profile||{},De=(p==null?void 0:p.role)==="ADMIN_N2",Pe=Ce.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Ce.power_plan==="POWER_SAVER"?"Economia":Ce.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function le(bt=!1){if(!(!e||!Et)){he(!0);try{const mt=await $e.updateMachineEnergyCalibration(e,Et,bt?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:g.idle!==""?Number(g.idle):null,custom_active_watts:g.active!==""?Number(g.active):null});mt!=null&&mt.detail&&A(mt.detail),L(!1),st({type:"ok",text:bt?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(mt){st({type:"err",text:mt.message})}finally{he(!1)}}}return r.jsxs(fm,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(ks,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:S.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:S.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:S.total_watts>0?`${Math.round(S.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(se.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(se.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(B.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(B.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:se.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(se.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(se.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((Ke=S.breakdown)==null?void 0:Ke.cpu_watts)||0),"W · Plataforma"," ",Math.round((((ot=S.breakdown)==null?void 0:ot.platform_watts)||0)+(((Be=S.breakdown)==null?void 0:Be.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((pt=S.breakdown)==null?void 0:pt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Pe})]}),Array.isArray(S.warnings)&&S.warnings.length>0&&r.jsx("div",{className:"ps-event",children:S.warnings[0]}),H&&De?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:g.idle,onChange:bt=>U(mt=>({...mt,idle:bt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:g.active,onChange:bt=>U(mt=>({...mt,active:bt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:Se,onClick:()=>le(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:Se,onClick:()=>L(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:Se,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>le(!1),children:Se?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[be.city_name||"Ipojuca - PE"," · R$ ",Number(be.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),De&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>L(!0),children:"Calibrar (W)"})]})]})})()]})]}),!tt&&Ze==="ACTIONS"&&(()=>{var un,Hn,ft,As,ls,cs;const S=u.filter(gt=>gt.code!=="WAKE_ON_LAN"),B=sm.map(gt=>({...gt,items:S.filter(nn=>aa(nn).group===gt.id)})).filter(gt=>gt.items.length>0&&(Qe==="ALL"||Qe===gt.id)),se=((un=ye==null?void 0:ye.sync)==null?void 0:un.status)||"NONE",Ce=se==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:se==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:se==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},De=((Hn=ye==null?void 0:ye.blocked_domains)==null?void 0:Hn.length)||0,Pe=((ft=ye==null?void 0:ye.blocked_apps)==null?void 0:ft.length)||0,le=((As=ye==null?void 0:ye.allowed_domains)==null?void 0:As.length)||0,Ke=(p==null?void 0:p.role)==="ADMIN_N2"&&!!F,ot=(p==null?void 0:p.role)==="ADMIN_N2"||(p==null?void 0:p.role)==="TECH_N1",Be=(J==null?void 0:J.active_session)||null,pt=!!(J!=null&&J.can_connect),bt=!!(J!=null&&J.config_enabled),mt=Be?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:bt?J!=null&&J.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:pt?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!J&&ze&&r.jsxs(hm,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(ia,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:ze}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>On(),children:"Tentar novamente"})})]}),J&&r.jsxs(hm,{$active:!!Be,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(ia,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":Be?"ACTIVE":bt?pt?"READY":J.last_error?"ERROR":"PENDING":"DISABLED",style:{background:mt.bg,color:mt.color},children:mt.label})]}),r.jsx("div",{className:"ra-meta",children:pt?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:Yl(J.rustdesk_id)}),J.rustdesk_version?` · v${J.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):bt?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),J.last_error&&r.jsx("div",{className:"ra-error",children:pe(J.last_error)}),Be&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:pe(Be.user_name||"TI")}),Be.reason?` · ${pe(Be.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:ot?r.jsxs(r.Fragment,{children:[pt?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>de({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(ia,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):X&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:ue.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>X(),children:"Configurar Acesso Remoto"}),Be&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:Q.ending,onClick:()=>ts(Be.session_uuid),children:[r.jsx(ks,{size:12}),r.jsx("span",{children:Q.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:ue.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),ye&&r.jsxs(fm,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[De+Pe>0?r.jsx(a1,{size:13}):r.jsx(vc,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":se,style:{background:Ce.bg,color:Ce.color},children:Ce.label})]}),r.jsx("div",{className:"ps-counts",children:De+Pe>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:De})," ",De===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:Pe})," ",Pe===1?"programa bloqueado":"programas bloqueados",le>0?` · ${le} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),se==="ERROR"&&((ls=ye.sync)==null?void 0:ls.last_error)&&r.jsx("div",{className:"ps-error",children:pe(ye.sync.last_error)}),((cs=ye.sync)==null?void 0:cs.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",pe(ye.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(ye.matched_policies||[]).length>0?`Regras: ${ye.matched_policies.map(gt=>pe(gt.name)).slice(0,2).join(", ")}${ye.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),Ke&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>F(V),children:"Gerenciar bloqueios"})]})]}),r.jsxs(ab,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(lb,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(mm,{type:"button",$active:Qe==="ALL",onClick:()=>jt("ALL"),children:["Todas (",S.length,")"]}),sm.map(gt=>r.jsx(mm,{type:"button",$active:Qe===gt.id,onClick:()=>jt(gt.id),children:gt.id==="SYSTEM"?"Sistema":gt.label},gt.id))]}),B.map(gt=>r.jsxs(cb,{children:[r.jsxs(db,{children:[r.jsx("span",{children:gt.label}),r.jsx("span",{className:"grp-count",children:gt.items.length})]}),r.jsx(ub,{children:gt.items.map(nn=>{const Un=nn.permittedForCurrentUser,Ts=I===nn.code,Br=aa(nn),To=Br.Icon,ds=nn.riskLevel==="MEDIUM"||nn.riskLevel==="HIGH";return r.jsxs(pb,{type:"button",$risk:nn.riskLevel,disabled:!Un||Ts,onClick:()=>Jn(nn),title:pe(nn.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(To,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:Br.label}),r.jsx("span",{className:"act-sub",children:Br.subtitle})]}),r.jsx("span",{className:"act-trail",children:Un?Ts?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[ds&&r.jsx("span",{className:"act-risk-pill",children:ry[nn.riskLevel]||nn.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(Ku,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},nn.code)})})]},gt.id))]})})(),!tt&&Ze==="CHAT"&&E&&r.jsx(hb,{children:l.length===0?r.jsxs(la,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(S=>{const B=S.direction==="SERVER_TO_CLIENT",se=S.created_at?new Date(S.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(mb,{$fromTi:B,children:r.jsxs(gb,{$fromTi:B,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:pe(S.sender)}),se&&r.jsx("span",{className:"cb-time",children:se})]}),r.jsx("div",{children:pe(S.message)}),B&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(S.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(d1,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(to,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},S.id)})}),!tt&&Ze==="SOFTWARE"&&(()=>{const S=zt.loadedMachineId===V.id?zt.items:[],B=S.filter(le=>le.install_scope!=="USER").length,se=S.filter(le=>le.install_scope==="USER").length,Ce=Zt.trim().toLowerCase(),De=S.filter(le=>_t==="MACHINE"&&le.install_scope==="USER"||_t==="USER"&&le.install_scope!=="USER"?!1:Ce?`${le.software_name||""} ${le.publisher||""} ${le.version||""}`.toLowerCase().includes(Ce):!0).slice().sort((le,Ke)=>pe(le.software_name||"").localeCompare(pe(Ke.software_name||""),"pt-BR",{numeric:!0,sensitivity:"base"})),Pe=(()=>{const le=zt.updatedAt||V.software_updated_at;if(!le)return null;const Ke=new Date(le);return Number.isNaN(Ke.getTime())?null:Ke.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})();return r.jsxs("div",{"data-drawer-software-panel":"true",children:[r.jsxs(Y1,{children:[r.jsxs("div",{className:"sw-search",children:[r.jsx(xp,{size:13}),r.jsx("input",{type:"text","data-drawer-software-search":"true","aria-label":"Filtrar programas instalados na estação",placeholder:"Buscar programa, fabricante ou versão...",value:Zt,onChange:le=>Tt(le.target.value)}),Zt&&r.jsx("button",{type:"button",className:"sw-clear","aria-label":"Limpar busca de programas",onClick:()=>Tt(""),children:r.jsx(Rr,{size:12})})]}),r.jsxs("div",{className:"sw-chips-row",children:[r.jsxs("div",{className:"sw-chips",children:[r.jsxs(bu,{type:"button","data-software-scope":"ALL",$active:_t==="ALL",onClick:()=>qn("ALL"),children:["Todos (",S.length,")"]}),r.jsxs(bu,{type:"button","data-software-scope":"MACHINE",$active:_t==="MACHINE",onClick:()=>qn("MACHINE"),children:["Sistema (",B,")"]}),r.jsxs(bu,{type:"button","data-software-scope":"USER",$active:_t==="USER",onClick:()=>qn("USER"),children:["Usuário (",se,")"]})]}),Pe&&r.jsx("span",{className:"sw-meta",children:Pe})]})]}),zt.loading?r.jsx(la,{children:"Carregando lista de programas instalados..."}):zt.error?r.jsx(la,{children:zt.error}):S.length===0?r.jsx(la,{children:r.jsx("div",{children:"Esta estação ainda não enviou a lista de softwares instalados (ou está aguardando a atualização automática para o agente v2.15.0)."})}):De.length===0?r.jsx(la,{children:"Nenhum programa encontrado para o filtro informado."}):r.jsx(Q1,{children:De.map((le,Ke)=>{const ot=Number(le.size_kb)>0?`${(Number(le.size_kb)/1024).toFixed(Number(le.size_kb)>=10240?0:1)} MB`:null,Be=le.install_date&&/^\d{4}-\d{2}-\d{2}$/.test(le.install_date)?`${le.install_date.slice(8,10)}/${le.install_date.slice(5,7)}/${le.install_date.slice(0,4)}`:le.install_date||null,pt=le.install_scope==="USER";return r.jsxs(X1,{"data-drawer-software-item":"true",children:[r.jsxs("div",{className:"sw-top",children:[r.jsx("span",{className:"sw-name",children:pe(le.software_name)}),le.version&&r.jsxs("span",{className:"sw-ver",title:`Versão ${le.version}`,children:["v",pe(le.version)]})]}),r.jsxs("div",{className:"sw-sub",children:[r.jsx("span",{className:"sw-pub",title:pe(le.publisher||""),children:pe(le.publisher||"Fabricante não informado")}),r.jsxs("span",{className:"sw-tags",children:[ot&&r.jsx("span",{children:ot}),Be&&r.jsx("span",{children:Be}),r.jsx("span",{className:`sw-scope-pill ${pt?"user":"machine"}`,children:pt?"Usuário":"Sistema"})]})]})]},le.id||`${le.software_name}-${le.version}-${Ke}`)})})]})})()]}),!tt&&(Ze==="DIAG"||Ze==="SOFTWARE")&&!oo&&!!Y&&r.jsx(vu,{children:r.jsxs(rb,{type:"button",onClick:Ni,disabled:Te,children:[r.jsx(bc,{size:14}),r.jsx("span",{children:Te?"Sincronizando com o agente...":Ze==="SOFTWARE"?"Sincronizar lista de programas":"Atualizar telemetria agora"})]})}),!tt&&Ze==="ACTIONS"&&(()=>{const S=ro[0]||null,B=D||(S?{taskId:S.task_id,taskCode:S.task_code,title:aa({code:S.task_code,title:S.task_code}).label,status:S.status||"COMPLETED",summary:pe(S.output_summary||"Execução registrada no histórico."),timestamp:new Date(S.completed_at||S.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:u.find(De=>De.code===S.task_code)||null}:null),se=B?xm(B.status):null,Ce=B&&(B.status==="RUNNING"||B.status==="DISPATCHED"||B.status==="PENDING");return r.jsx(vu,{children:r.jsxs(fb,{$tone:se?se.color:ue.colors.textMuted,$pulsing:!!Ce,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:B?`Última ação: ${B.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:B?`${se.label} · ${B.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),B&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>yt(B),children:"Ver retorno"})]})})})(),!tt&&Ze==="CHAT"&&E&&r.jsx(vu,{children:$n?r.jsx("div",{style:{fontSize:"0.74rem",color:ue.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."}):r.jsxs(xb,{onSubmit:so,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:Mt,onChange:S=>kt(S.target.value)}),r.jsxs("button",{type:"submit",disabled:At||!Mt.trim(),children:[r.jsx(t1,{size:13}),r.jsx("span",{children:"Enviar"})]})]})})]}),(nt==null?void 0:nt.open)&&r.jsx(ca,{onClick:()=>K(null),children:r.jsxs(da,{onClick:S=>S.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(ua,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(pa,{$tone:"brand",children:r.jsx(Xr,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:pe(V.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:V.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Ss,{type:"button",onClick:()=>K(null),"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})})]}),nt.loading&&r.jsxs(gm,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(to,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),nt.error&&r.jsx(Qs,{$tone:"danger",children:nt.error}),!nt.loading&&nt.printers.length>0&&r.jsx(wb,{children:nt.printers.map(S=>{const B=S.id===nt.selectedId;return r.jsxs(Sb,{$selected:B,$source:S.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:B,onChange:()=>K(se=>se&&{...se,selectedId:S.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(Xr,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:S.name}),r.jsx("span",{className:"pr-tag",children:S.source==="NETWORK"?"Rede":S.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[S.ip_address,S.model?` · ${S.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:B&&r.jsx(ar,{size:11,strokeWidth:2.4})})]},S.id)})}),r.jsxs(oi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(_n,{type:"button",onClick:()=>K(null),children:"Cancelar"}),r.jsx(_n,{type:"button",$variant:"primary",disabled:!nt.selectedId,onClick:Is,children:"Instalar impressora"})]})]})]})}),We.open&&(()=>{var De;const S=((De=We.task)==null?void 0:De.code)==="SHUTDOWN_WORKSTATION",B=hc(V)==="SERVER",se=V.health_status!=="OFFLINE"&&!!V.logged_user&&Number(V.idle_seconds??999)<180,Ce=()=>at({open:!1,task:null,reason:"",delaySeconds:60,hostVerify:"",error:""});return r.jsx(ca,{onClick:Ce,children:r.jsxs(da,{onClick:Pe=>Pe.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":S?"Confirmar desligamento da estação":"Confirmar reinicialização da estação","data-power-confirm-modal":"true",children:[r.jsxs(ua,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(pa,{$tone:"danger",children:r.jsx(ks,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:S?"Desligar estação de trabalho":"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto · Admin N2"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Auditada"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Ss,{type:"button",onClick:Ce,"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})})]}),r.jsxs(ju,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:pe(V.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:V.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:S?`${We.delaySeconds} segundos`:"30 segundos"})]})]}),se&&r.jsxs(Qs,{$tone:"warning","data-power-active-user-alert":"true",children:[r.jsx("strong",{children:"Atenção — estação em uso agora:"})," o usuário"," ",r.jsx("span",{className:"mono",children:V.logged_user})," está trabalhando neste momento. Salve qualquer atendimento antes de continuar."]}),B&&S&&r.jsxs(Qs,{$tone:"warning",style:{borderColor:"#C81E1E",color:"#991B1B",background:"rgba(200,30,30,0.08)"},children:[r.jsx("strong",{children:"Proteção de Servidor ativa:"})," esta máquina está classificada como"," ",r.jsx("strong",{children:"Servidor"}),". Confirme digitando o hostname abaixo antes de desligar."]}),S?r.jsxs("div",{style:{display:"grid",gap:10},children:[r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:ue.colors.textSecondary},children:["Contagem regressiva na tela do Windows",r.jsxs("select",{"data-power-delay-select":"true",value:We.delaySeconds,onChange:Pe=>at(le=>({...le,delaySeconds:Number(Pe.target.value),error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${ue.colors.borderStrong}`,fontSize:"0.8rem"},children:[r.jsx("option",{value:30,children:"30 segundos"}),r.jsx("option",{value:60,children:"60 segundos (recomendado)"}),r.jsx("option",{value:120,children:"120 segundos (2 minutos)"})]})]}),r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:ue.colors.textSecondary},children:["Motivo do desligamento (obrigatório para auditoria)",r.jsx("input",{type:"text","data-power-reason-input":"true",placeholder:"Ex.: Manutenção preventiva, fim do expediente...",value:We.reason,onChange:Pe=>at(le=>({...le,reason:Pe.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:`1px solid ${ue.colors.borderStrong}`,fontSize:"0.8rem"}})]}),B&&r.jsxs("label",{style:{display:"grid",gap:4,fontSize:"0.75rem",fontWeight:600,color:"#991B1B"},children:['Confirme digitando "',V.hostname,'"',r.jsx("input",{type:"text","data-power-server-confirm":"true",placeholder:V.hostname,value:We.hostVerify,onChange:Pe=>at(le=>({...le,hostVerify:Pe.target.value,error:""})),style:{height:34,padding:"0 10px",borderRadius:6,border:"1px solid rgba(200,30,30,0.45)",fontSize:"0.8rem"}})]}),We.error&&r.jsx("div",{style:{fontSize:"0.75rem",fontWeight:600,color:"#C81E1E"},children:We.error})]}):r.jsx(Qs,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(oi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(_n,{type:"button",onClick:Ce,children:"Cancelar"}),r.jsxs(_n,{type:"button",$variant:"danger","data-power-confirm-btn":"true",onClick:ki,children:[r.jsx(ks,{size:13}),r.jsx("span",{children:S?"Confirmar desligamento":"Confirmar reinício"})]})]})]})]})})})(),Ye&&(()=>{const B=aa({code:Ye.taskCode,title:Ye.title}).Icon,se=xm(Ye.status),Ce=jb(Ye.summary),De=Ye.status==="RUNNING"||Ye.status==="DISPATCHED"||Ye.status==="PENDING",Pe=Ye.status==="FAILED"||Ye.status==="EXPIRED",le=Pe?"error":De?"active":"done",Ke=Pe?"error":De?"pending":"done";return r.jsx(ca,{onClick:Yn,children:r.jsxs(da,{onClick:ot=>ot.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Ye.title}`,children:[r.jsxs(ua,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(pa,{$tone:se.tone==="danger"?"danger":se.tone==="warning"?"warning":"brand",children:r.jsx(B,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Ye.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:pe(V.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:V.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Ye.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(cm,{$color:se.color,$bgColor:se.bg,children:[r.jsx("span",{className:"dot"}),se.label]}),r.jsx(Ss,{type:"button",onClick:Yn,"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})]})]}),r.jsxs(yb,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Su,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(ar,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Su,{$state:le,children:[r.jsx("span",{className:"st-mark",children:le==="done"?r.jsx(ar,{size:10,strokeWidth:2.5}):le==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:le==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Su,{$state:Ke,children:[r.jsx("span",{className:"st-mark",children:Ke==="done"?r.jsx(ar,{size:10,strokeWidth:2.5}):Ke==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:Ke==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ce.structured?r.jsx(bb,{children:Ce.items.map((ot,Be)=>r.jsxs(vb,{children:[r.jsx("dt",{children:ot.label}),r.jsx("dd",{children:ot.value})]},Be))}):r.jsxs(gm,{$tone:se.tone==="danger"?"danger":se.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Pe?r.jsx(eo,{size:16}):De?r.jsx(to,{size:16}):r.jsx(ar,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:se.lead}),r.jsx("span",{className:"on-msg",children:Ce.message})]})]}),r.jsxs(oi,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(_n,{type:"button",$variant:"ghost",$copied:Lt==="report",onClick:()=>Fn("report",Ce.message),title:"Copiar saída completa da tarefa",children:[Lt==="report"?r.jsx(ar,{size:13}):r.jsx(pi,{size:13}),r.jsx("span",{children:Lt==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Ye.taskRef&&!De&&r.jsxs(_n,{type:"button",onClick:()=>Dn(Ye.taskRef,Ye.paramsRef||{}),children:[r.jsx(bc,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(_n,{type:"button",$variant:"primary",onClick:Yn,children:"Fechar"})]})]})]})})})(),Mr&&r.jsx(ca,{onClick:()=>Kn(!1),children:r.jsxs(da,{onClick:S=>S.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(ua,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(pa,{$tone:"warning",children:r.jsx(mi,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover estação do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Remoção reversível"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Movida para Inventário → Revogados"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Ss,{type:"button",onClick:()=>Kn(!1),"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})})]}),r.jsxs(ju,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:pe(V.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:V.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:pe(V.sector_name||"N/D")})]})]}),r.jsxs(Qs,{$tone:"warning",children:["Esta estação sairá do Mapa 3D e do Painel Rede, mas permanecerá salva em"," ",r.jsx("strong",{children:"Inventário → Computadores → Revogados"}),". Um Admin N2 poderá reativá-la a qualquer momento ou excluí-la definitivamente."]}),r.jsxs(oi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(_n,{type:"button",onClick:()=>Kn(!1),children:"Cancelar"}),r.jsx(_n,{type:"button",$variant:"danger","data-drawer-confirm-remove":"true",onClick:async()=>{Kn(!1),ge&&await ge(V.id)},children:"Mover para Revogados"})]})]})]})}),Q.open&&r.jsx(ca,{onClick:()=>!Q.busy&&!Q.ending&&de(S=>({...S,open:!1})),children:r.jsxs(da,{onClick:S=>S.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(ua,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(pa,{$tone:"brand",children:r.jsx(ia,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Q.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:pe(V.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",Yl(((io=Q.connection)==null?void 0:io.rustdesk_id)||(J==null?void 0:J.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Ss,{type:"button",onClick:()=>de(S=>({...S,open:!1})),"aria-label":"Fechar",children:r.jsx(Rr,{size:15})})})]}),Q.error&&r.jsx(Qs,{$tone:"danger",children:Q.error}),Q.step==="CONFIRM"?(()=>{const S=ym(J),B=Q.reason.trim().length,se=Math.max(0,5-B),Ce=!S||B>=5,De=!!(Q.error&&S&&B<5);return r.jsxs("form",{noValidate:!0,onSubmit:Qn,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(ju,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:pe(V.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:Yl(J==null?void 0:J.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(J==null?void 0:J.server_host)||"Self-Hosted"})]})]}),r.jsxs(sb,{$ok:Ce,$invalid:De,children:[r.jsxs("div",{className:"rf-head",children:[r.jsx("label",{htmlFor:"remote-session-reason",children:S?"Motivo ou nº do chamado * (obrigatório)":"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),S&&r.jsx("span",{className:"rf-status","data-remote-reason-status":"true",children:Ce?"✓ Pronto para conectar":`Faltam ${se} caractere${se===1?"":"s"}`})]}),r.jsx("input",{ref:zr,id:"remote-session-reason",type:"text",maxLength:255,"aria-required":S,"aria-invalid":De,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:Q.reason,onChange:Pe=>de(le=>({...le,reason:Pe.target.value,error:""}))}),r.jsxs("div",{className:"rf-chips",role:"group","aria-label":"Atalhos rápidos de motivo",children:[r.jsx("span",{className:"rf-chips-label",children:"Atalhos:"}),kb.map(Pe=>r.jsx("button",{type:"button",className:"rf-chip","data-remote-reason-chip":Pe,"data-active":Q.reason.trim()===Pe?"true":"false",onClick:()=>{var le;de(Ke=>({...Ke,reason:Pe,error:""}));try{(le=zr.current)==null||le.focus()}catch{}},children:Pe},Pe))]})]}),r.jsx(Qs,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(oi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(_n,{type:"button",disabled:Q.busy,onClick:()=>de(Pe=>({...Pe,open:!1})),children:"Cancelar"}),r.jsx(_n,{type:"submit",$variant:"primary",disabled:Q.busy,"data-remote-confirm-connect":"true",children:Q.busy?"Abrindo sessão...":"Conectar agora"})]})]})]})})():r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Qs,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(ib,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((Ae=Q.connection)==null?void 0:Ae.launch_uri)||"#","data-remote-launch-uri":((Rn=Q.connection)==null?void 0:Rn.launch_uri)||"",children:[r.jsx(ia,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((br=Q.connection)==null?void 0:br.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(ob,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:Yl((yn=Q.connection)==null?void 0:yn.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((dn=Q.connection)==null?void 0:dn.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(i1,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:Q.showPassword?((ht=Q.connection)==null?void 0:ht.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(_n,{type:"button",onClick:()=>de(S=>({...S,showPassword:!S.showPassword})),children:[Q.showPassword?r.jsx($g,{size:13}):r.jsx(Cg,{size:13}),r.jsx("span",{children:Q.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(_n,{type:"button",$copied:Q.copiedPass,onClick:()=>{var S,B;(S=Q.connection)!=null&&S.session_password&&((B=navigator.clipboard)==null||B.writeText(Q.connection.session_password).catch(()=>{}),de(se=>({...se,copiedPass:!0})),setTimeout(()=>de(se=>({...se,copiedPass:!1})),1800))},children:[Q.copiedPass?r.jsx(ar,{size:13}):r.jsx(pi,{size:13}),r.jsx("span",{children:Q.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(oi,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(_n,{type:"button",disabled:Q.ending,onClick:()=>de(S=>({...S,open:!1})),children:"Manter aberta"}),r.jsxs(_n,{type:"button",$variant:"danger",disabled:Q.ending,"data-remote-end-session":"true",onClick:()=>{var S;return ts((S=Q.session)==null?void 0:S.session_uuid)},children:[r.jsx(ks,{size:13}),r.jsx("span",{children:Q.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const bm={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},vm={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},wm={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function Eb(e,s=15){switch(e){case"PRINTER":return r.jsx(Xr,{size:s});case"SWITCH":return r.jsx(yp,{size:s});case"ROUTER":case"ACCESS_POINT":return r.jsx(Rg,{size:s});case"UPS":return r.jsx(ks,{size:s});default:return r.jsx(gi,{size:s})}}function Cb(e){if(e==null||Number.isNaN(Number(e)))return"—";const s=Math.max(0,Math.floor(Number(e))),i=Math.floor(s/86400),l=Math.floor(s%86400/3600),u=Math.floor(s%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${u}m`:`${u}m`}const $b=N.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Rb=N.aside`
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
`,Ib=N.div`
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
`,Ab=N.button`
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
`,Tb=N.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,Sm=N.span`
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
`,Pb=N.button`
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
`,Mb=N.div`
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
`,js=N.section`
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
`,jm=N.div`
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
`,zb=N.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,Lb=N.div`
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
`,Ob=N.div`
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
`,Fb=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Ln=N.button`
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
`,Ql=N.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,Db=N.div`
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
`,Nm=N.div`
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
`,Bb=Io`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,Hb=Io`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(260%); }
`,Ub=N.div`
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
`,Wb=N.span`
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
`,Vb=N.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: opacity 180ms ease;
  opacity: ${({$loading:e})=>e?.56:1};
  pointer-events: ${({$loading:e})=>e?"none":"auto"};
`,Gb=N.div`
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
`,qb=N.div`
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
`,Kb=N.table`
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
`,Yb=N.div`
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

  .q-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
`,Qb=N.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(16, 22, 19, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`,Xb=N.div`
  width: min(440px, 100%);
  background: ${({theme:e})=>e.colors.bgSurface};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  border-radius: 10px;
  box-shadow: 0 18px 46px rgba(15, 23, 20, 0.22);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  .qm-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  .qm-head h3 {
    margin: 0;
    font-size: 0.96rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .qm-sub {
    margin: 3px 0 0;
    font-size: 0.74rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }

  .qm-info {
    padding: 10px 12px;
    border-radius: 8px;
    border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
    background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 5px 12px;
    font-size: 0.75rem;
  }

  .qm-info .k {
    color: ${({theme:e})=>e.colors.textMuted};
  }

  .qm-info .v {
    color: ${({theme:e})=>e.colors.textPrimary};
    font-weight: 600;
    text-align: right;
  }

  .qm-note {
    font-size: 0.73rem;
    line-height: 1.45;
    color: ${({theme:e})=>e.colors.textSecondary};
    margin: 0;
  }

  .qm-actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .qm-foot {
    display: flex;
    justify-content: flex-end;
  }
`;function Jb({token:e,deviceId:s,currentUser:i,syncNonce:l=0,onClose:u,onEditDevice:p,onDeletedDevice:m,onUpdatedDevice:x,onOpenUnitInMap:y,onOpenProbeMachine:W}){var kt,At,Vt,cn,st,Ye,yt;const[C,T]=w.useState(null),[F,X]=w.useState(30),[ie,ae]=w.useState(!1),[q,Y]=w.useState(!0),[k,E]=w.useState(!1),[fe,ne]=w.useState(!1),[ge,Z]=w.useState(null),[me,I]=w.useState(null),Ue=w.useRef(F);Ue.current=F;const ye=w.useRef(0),ke=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",J=(i==null?void 0:i.role)==="ADMIN_N2",Me=w.useCallback(async()=>{if(!(!e||!s))try{const D=await $e.getNetworkDeviceDetail(e,s,Ue.current);T(D)}catch(D){Z({tone:"danger",text:D.message||"Falha ao carregar ativo de rede."})}finally{Y(!1)}},[e,s]);w.useEffect(()=>{Y(!0),ae(!1),Z(null),Me()},[Me,l]);const ze=w.useCallback(async D=>{if(!e||!s||D===F)return;X(D),ae(!0);const Ge=++ye.current;try{const Qe=await $e.getNetworkDevicePrintAudit(e,s,D);if(ye.current!==Ge)return;Qe!=null&&Qe.print_audit&&T(jt=>jt&&{...jt,print_audit:Qe.print_audit})}catch(Qe){ye.current===Ge&&Z({tone:"danger",text:Qe.message||"Falha ao atualizar período de impressões."})}finally{ye.current===Ge&&ae(!1)}},[e,s,F]);if(!s)return null;const P=(C==null?void 0:C.device)||null,be=(C==null?void 0:C.snapshots)||[],A=(C==null?void 0:C.alerts)||[],H=(C==null?void 0:C.unit_probe)||null,L=(C==null?void 0:C.print_audit)||null,g=(P==null?void 0:P.metrics)||{},U=bm[P==null?void 0:P.device_type]||bm.OTHER,Se=P!=null&&P.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:vm[P==null?void 0:P.health_status]||vm.UNKNOWN,he=()=>{var Ge;const D=(P==null?void 0:P.ip_address)||(P==null?void 0:P.hostname);D&&((Ge=navigator.clipboard)==null||Ge.writeText(D).catch(()=>{}),ne(!0),setTimeout(()=>ne(!1),1800))},Le=async()=>{var D;if(!(!P||k)){E(!0),Z(null);try{const Ge=await $e.probeNetworkDeviceNow(e,P.id);Z({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((D=Ge.probe_machine)==null?void 0:D.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Ge){Z({tone:"danger",text:Ge.message})}finally{E(!1)}}},ve=async()=>{if(!(!P||k)){E(!0),Z(null);try{const D=!P.maintenance_mode,Ge=await $e.updateNetworkDevice(e,P.id,{maintenance_mode:D});Z({tone:"ok",text:D?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),x==null||x(Ge.device),await Me()}catch(D){Z({tone:"danger",text:D.message})}finally{E(!1)}}},Q=async D=>{try{await $e.acknowledgeNetworkAlert(e,D),await Me()}catch(Ge){Z({tone:"danger",text:Ge.message})}},de=async D=>{if(!(!ke||k||!(D!=null&&D.machine_id))){E(!0),Z(null);try{await $e.dispatchAuthorizedTask(e,{machineId:D.machine_id,taskCode:"CLEAR_PRINT_QUEUE",parameters:{job_id:Number(D.spooler_job_id||0),printer_name:D.printer_name||(P==null?void 0:P.name)||""},reason:`Limpar fila da impressora sem reiniciar Spooler (${(P==null?void 0:P.name)||(P==null?void 0:P.ip_address)})`}),D.id&&await $e.dismissPrintQueueEntry(e,D.id).catch(()=>{}),I(null),await Me(),Z({tone:"ok",text:`Limpeza da fila enviada para ${D.machine_hostname||"a estação"} sem reiniciar o serviço Spooler.`})}catch(Ge){Z({tone:"danger",text:Ge.message||"Falha ao limpar fila de impressão."})}finally{E(!1)}}},Te=async D=>{if(!(!ke||k||!(D!=null&&D.id))){E(!0),Z(null);try{await $e.dismissPrintQueueEntry(e,D.id),(me==null?void 0:me.id)===D.id&&I(null),await Me(),Z({tone:"ok",text:"Erro de fila de impressão removido do painel."})}catch(Ge){Z({tone:"danger",text:Ge.message||"Falha ao excluir erro da fila."})}finally{E(!1)}}},Ve=async()=>{if(!(!P||!J||k)&&window.confirm(`Remover "${P.name}" (${P.ip_address||P.hostname||"sem IP"}) do monitoramento?`)){E(!0);try{await $e.deleteNetworkDevice(e,P.id),m==null||m(P.id),u==null||u()}catch(D){Z({tone:"danger",text:D.message}),E(!1)}}},Mt=Math.max(20,...be.map(D=>D.latency_ms!==null&&D.latency_ms!==void 0?Number(D.latency_ms):0));return r.jsxs($b,{onClick:u,"data-network-drawer":"true",children:[r.jsxs(Rb,{onClick:D=>D.stopPropagation(),children:[r.jsxs(Ib,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[Eb(P==null?void 0:P.device_type,13),U.label,P!=null&&P.unit_name?` · ${P.unit_name}`:""]}),r.jsx("h2",{children:(P==null?void 0:P.name)||(q?"Carregando ativo...":"Ativo de Rede")}),P&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Sm,{$bg:Se.bg,$fg:Se.fg,$dot:Se.dot,children:[r.jsx("span",{className:"dot"}),Se.label]}),r.jsxs(Pb,{type:"button",onClick:he,title:P.ip_address?"Copiar endereço IP":"Copiar hostname",children:[P.ip_address||P.hostname||"Aguardando DHCP",fe?r.jsx(ar,{size:12}):r.jsx(pi,{size:12})]}),P.hostname&&P.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:P.hostname}),P.sector_name&&r.jsx("span",{children:P.sector_name})]})]}),r.jsx(Ab,{type:"button",onClick:u,"aria-label":"Fechar painel do ativo",children:r.jsx(Rr,{size:16})})]}),r.jsxs(Tb,{children:[q&&!P&&r.jsx(Ql,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ge&&r.jsx(Ql,{$tone:ge.tone,children:ge.text}),P&&r.jsxs(r.Fragment,{children:[P.status_reason&&P.health_status!=="ONLINE"&&r.jsxs(Ql,{$tone:P.health_status==="OFFLINE"||P.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",P.status_reason]}),r.jsxs(Mb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:P.latency_ms!==null&&P.latency_ms!==void 0?`${P.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:P.packet_loss_pct!==null&&P.packet_loss_pct!==void 0?`${P.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:Cb(P.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:g.snmp_ok?"Ativo":g.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(js,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(vc,{size:14})," Ações operacionais"]}),(H==null?void 0:H.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:H.elected_machine.hostname}),H.failover_active?" (failover)":""]})]}),r.jsxs(Fb,{children:[ke&&r.jsxs(Ln,{type:"button",$variant:"primary",onClick:Le,disabled:k,children:[r.jsx(bc,{size:14})," Testar agora"]}),(H==null?void 0:H.elected_machine)&&W&&r.jsxs(Ln,{type:"button",onClick:()=>W(H.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(_a,{size:14}),H.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),P.management_url&&r.jsx(Ln,{type:"button",onClick:()=>window.open(P.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),P.sector_id&&y&&r.jsxs(Ln,{type:"button",onClick:()=>{y(P.unit_id,P.id),u==null||u()},children:[r.jsx(wc,{size:14})," Ver no Mapa 3D"]}),ke&&r.jsx(Ln,{type:"button",onClick:ve,disabled:k,children:P.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),ke&&p&&r.jsxs(Ln,{type:"button",onClick:()=>p(P),children:[r.jsx(pc,{size:14})," Editar"]}),J&&r.jsxs(Ln,{type:"button",$variant:"danger",onClick:Ve,disabled:k,children:[r.jsx(mi,{size:14})," Excluir"]})]})]}),P.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(js,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Xr,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[g.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:g.printer_status}),g.page_count!==null&&g.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(g.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(g.printer_errors)&&g.printer_errors.length>0&&r.jsxs(Ql,{$tone:"danger",children:[r.jsx(eo,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",g.printer_errors.join(" · ")]}),Array.isArray(g.toners)&&g.toners.length>0?g.toners.map((D,Ge)=>{const Qe=D.level_pct,jt=Qe!==null&&Qe<=Number(P.toner_crit_pct??5),tt=Qe!==null&&!jt&&Qe<=Number(P.toner_warn_pct??15),Jt=D.color&&D.color.startsWith("#")?D.color:wm[D.color]||wm.black;return r.jsxs(jm,{$color:Jt,$warn:tt,$crit:jt,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:D.name}),r.jsx("span",{className:"t-pct",children:Qe!==null?`${Qe}%`:D.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Qe!==null?Qe:100}%`}})})]},`${D.name}-${Ge}`)}):r.jsx("span",{className:"sec-sub",children:g.snmp_ok||g.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(js,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(to,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((kt=L==null?void 0:L.live_queue)==null?void 0:kt.length)||0," na fila das estações",(L==null?void 0:L.ipp_queued_count)!==null&&(L==null?void 0:L.ipp_queued_count)!==void 0?` · ${L.ipp_queued_count} na impressora (IPP)`:""]})]}),L!=null&&L.live_queue&&L.live_queue.length>0?L.live_queue.map(D=>r.jsxs(Yb,{$err:!!D.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[D.user_name," · ",D.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[D.job_status,D.pages_total>0?` · ${D.pages_printed}/${D.pages_total} pág(s)`:""]})]}),ke&&r.jsxs("div",{className:"q-actions",children:[D.machine_id&&r.jsx(Ln,{type:"button","data-queue-open-modal":"true",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:k,onClick:()=>I(D),title:"Abrir opções para limpar a fila sem reiniciar o Spooler",children:"Limpar fila"}),D.id&&r.jsx(Ln,{type:"button",$variant:"danger","data-queue-dismiss-btn":"true",style:{height:26,width:26,padding:0},disabled:k,onClick:()=>Te(D),title:"Excluir este erro da fila no painel","aria-label":"Excluir erro da fila no painel",children:r.jsx(mi,{size:12})})]})]},`${D.machine_id}-${D.spooler_job_id}-${D.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(js,{"data-printer-audit":"true","aria-busy":ie,children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(gi,{size:14})," Impressões auditadas (por quem)"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[ie&&r.jsxs(Wb,{role:"status","aria-live":"polite",children:[r.jsx("span",{className:"ring","aria-hidden":"true"}),"Atualizando…"]}),r.jsx(Gb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(D=>r.jsx("button",{type:"button",disabled:ie,className:F===D.d?"active":"",onClick:()=>ze(D.d),children:D.label},D.d))})]})]}),ie&&r.jsx(Ub,{"aria-hidden":"true"}),r.jsxs(Vb,{$loading:ie,children:[r.jsxs(qb,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((At=L==null?void 0:L.totals)==null?void 0:At.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Audit. (",F,"d)"]}),r.jsx("span",{className:"mk-val",children:((Vt=L==null?void 0:L.totals)==null?void 0:Vt.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Real SNMP (",F,"d)"]}),r.jsx("span",{className:"mk-val",style:{color:"#2D6A4F"},children:((cn=L==null?void 0:L.totals)==null?void 0:cn.snmp_pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((st=L==null?void 0:L.totals)==null?void 0:st.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((Ye=L==null?void 0:L.totals)==null?void 0:Ye.errors_period)||0)>0?"#C81E1E":void 0},children:((yt=L==null?void 0:L.totals)==null?void 0:yt.errors_period)??0})]})]}),L!=null&&L.by_user&&L.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(Kb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:L.by_user.slice(0,8).map(D=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:D.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(D.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:D.jobs_count}),r.jsx("td",{className:"num",children:D.pages_total})]},D.user_name))})]}),L.recent_jobs&&L.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),L.recent_jobs.slice(0,6).map(D=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:D.user_name})," · ",D.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:D.status==="ERROR"?"#C81E1E":"#334155"},children:[D.status==="ERROR"?"Erro":`${D.pages} pág`," ·"," ",new Date(D.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},D.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.20.0+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]})]}),(P.device_type==="SWITCH"||P.device_type==="ROUTER"||P.device_type==="ACCESS_POINT")&&r.jsxs(js,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(yp,{size:14})," Interfaces & Portas"]}),g.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:g.ports_up??0})," / ",g.ports_total," UP"]}):null]}),Array.isArray(g.ports)&&g.ports.length>0?r.jsx(zb,{children:g.ports.map(D=>r.jsxs(Lb,{$up:D.status==="UP",title:`${D.name} — ${D.status}${D.speed_mbps?` (${D.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",D.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:D.name}),r.jsx("span",{className:"p-spd",children:D.status==="UP"?D.speed_mbps>=1e3?`${(D.speed_mbps/1e3).toFixed(0)} Gbps`:D.speed_mbps?`${D.speed_mbps} Mbps`:"UP":"DOWN"})]},`${D.index}-${D.name}`))}):r.jsx("span",{className:"sec-sub",children:g.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),P.device_type==="UPS"&&r.jsxs(js,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(ks,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Sm,{$bg:g.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:g.on_battery?"#991B1B":"#166534",$dot:g.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),g.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(jm,{$color:g.battery_pct!==null&&g.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:g.battery_pct!==null&&g.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:g.battery_pct!==null&&g.battery_pct!==void 0?`${g.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${g.battery_pct??0}%`}})})]}),r.jsxs(Nm,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:g.input_voltage!==null&&g.input_voltage!==void 0?`${g.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:g.output_load_pct!==null&&g.output_load_pct!==void 0?`${g.output_load_pct}%`:"—"})]})]}),be.length>0&&r.jsxs(js,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(to,{size:14})," Últimas ",be.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(Ob,{children:be.map((D,Ge)=>{const Qe=D.health_status==="OFFLINE"||D.health_status==="CRITICAL",jt=D.health_status==="WARNING",tt=Qe?100:Math.max(18,Math.min(100,Math.round((D.latency_ms||3)/Mt*100))),Jt=Qe?"#C81E1E":jt?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${tt}%`,background:Jt},title:`${D.health_status} · ${D.latency_ms!==null?`${D.latency_ms}ms`:"sem resposta"}`},D.id||Ge)})})]}),A.length>0&&r.jsxs(js,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(eo,{size:14})," Histórico de alertas (",A.length,")"]})}),A.slice(0,6).map(D=>r.jsxs(Db,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:D.message}),r.jsxs("div",{className:"a-meta",children:[D.status," · ",D.alert_type,D.acknowledged_by?` · Reconhecido por ${D.acknowledged_by}`:""]})]}),D.status==="OPEN"&&ke&&r.jsxs(Ln,{type:"button",onClick:()=>Q(D.id),children:[r.jsx(c1,{size:13})," Reconhecer"]})]},D.id))]}),r.jsxs(js,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(Nm,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:P.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:P.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:P.hostname||P.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:P.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:P.hostname&&P.mac_address?"Automático (Hostname/DNS + MAC)":P.hostname?"Automático (Hostname/DNS)":P.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(g.open_ports)&&g.open_ports.length>0?g.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:P.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[P.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:P.last_checked_at?`${new Date(P.last_checked_at).toLocaleString("pt-BR")} (${P.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]}),me&&r.jsx(Qb,{onClick:()=>!k&&I(null),children:r.jsxs(Xb,{role:"dialog","aria-modal":"true","aria-label":"Gerenciar erro na fila de impressão",onClick:D=>D.stopPropagation(),children:[r.jsxs("div",{className:"qm-head",children:[r.jsxs("div",{children:[r.jsx("h3",{children:"Gerenciar fila de impressão"}),r.jsx("p",{className:"qm-sub",children:me.printer_name||(P==null?void 0:P.name)||"Impressora"})]}),r.jsx(Ln,{type:"button",style:{height:28,width:28,padding:0},disabled:k,onClick:()=>I(null),"aria-label":"Fechar modal",title:"Fechar",children:r.jsx(Rr,{size:14})})]}),r.jsxs("div",{className:"qm-info",children:[r.jsx("span",{className:"k",children:"Estação"}),r.jsx("span",{className:"v",children:me.machine_hostname||"—"}),r.jsx("span",{className:"k",children:"Usuário"}),r.jsx("span",{className:"v",children:me.user_name||"—"}),r.jsx("span",{className:"k",children:"Status"}),r.jsx("span",{className:"v",children:me.job_status||"—"}),r.jsx("span",{className:"k",children:"Páginas"}),r.jsx("span",{className:"v",children:me.pages_total>0?`${me.pages_printed||0}/${me.pages_total}`:"—"})]}),r.jsxs("p",{className:"qm-note",children:["A limpeza cancela o trabalho na fila do Windows ",r.jsx("strong",{children:"sem reiniciar o serviço Spooler"}),". Se o erro já foi resolvido localmente ou o computador está offline, você pode apenas excluir o alerta da fila no painel."]}),r.jsxs("div",{className:"qm-actions",children:[me.machine_id&&r.jsxs(Ln,{type:"button",$variant:"primary","data-queue-clear-no-restart":"true",disabled:k,onClick:()=>de(me),children:[r.jsx(Xr,{size:13}),r.jsx("span",{children:k?"Enviando...":"Limpar fila (sem reiniciar Spooler)"})]}),me.id&&r.jsxs(Ln,{type:"button",$variant:"danger","data-queue-modal-dismiss":"true",disabled:k,onClick:()=>Te(me),children:[r.jsx(mi,{size:13}),r.jsx("span",{children:"Excluir erro do painel"})]})]}),r.jsx("div",{className:"qm-foot",children:r.jsx(Ln,{type:"button",disabled:k,onClick:()=>I(null),children:"Fechar"})})]})})]})}const fi="__NO_NEIGHBORHOOD__",Zb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],km={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Co(e){return pe(String((e==null?void 0:e.neighborhood)||"").trim())}function xi(e){return Co(e)||fi}function Xl(e){return e===fi?"Sem bairro":e}function _m(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const ev=Io`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,tv=N.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1 1 160px;

  @media (max-width: 767px) {
    flex: 1 1 110px;
  }
`,nv=N.button`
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
    background: ${({$dotColor:e})=>e||Rt.CRITICAL.accent};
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
`,rv=N.div`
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
`,Em=N.button`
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
`,sv=N.div`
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
  animation: ${ev} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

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
`,ov=N.div`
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
`,iv=N.button`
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
`,av=N.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,Cm=N.button`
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
    background: ${Rt.CRITICAL.accent};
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
`,lv=N.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,cv=N.div`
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
`,dv=N.button`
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
    color: ${Rt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${Rt.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${Sa};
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
`,uv=N.div`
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
`,pv=N.div`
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
`;function fv({units:e=[],selectedUnitId:s=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:u}){var ze,P,be;const[p,m]=w.useState(!1),[x,y]=w.useState(""),[W,C]=w.useState(0),T=w.useRef(null),F=w.useRef(null),X=w.useMemo(()=>e.find(A=>Number(A.id)===Number(s))||e[0]||null,[e,s]),ie=w.useMemo(()=>{var H,L;const A=new Map;for(const g of e){const U=xi(g),Se=A.get(U)||{key:U,label:Xl(U),count:0,criticalCount:0,totalMachines:0};Se.count+=1,Se.criticalCount+=Number(((H=g.summary)==null?void 0:H.CRITICAL)||0),Se.totalMachines+=Number(((L=g.summary)==null?void 0:L.total)||0),A.set(U,Se)}return[...A.values()].sort((g,U)=>g.key===fi?1:U.key===fi?-1:g.label.localeCompare(U.label,"pt-BR"))},[e]),ae=w.useMemo(()=>i==="ALL"?"ALL":ie.some(A=>A.key===i)?i:"ALL",[i,ie]),q=w.useMemo(()=>ae==="ALL"?e:e.filter(A=>xi(A)===ae),[e,ae]),Y=w.useMemo(()=>{const A=_m(x.trim());return A?q.filter(H=>_m(`${pe(H.name)} ${H.code||""} ${Co(H)} ${km[H.unit_type]||H.unit_type||""}`).includes(A)):q},[q,x]),k=w.useMemo(()=>{if(!(ae==="ALL"&&!x.trim()&&ie.length>1))return[{key:"FLAT",label:null,items:Y}];const H=new Map;for(const L of Y){const g=xi(L);H.has(g)||H.set(g,{key:g,label:Xl(g),items:[]}),H.get(g).items.push(L)}return[...H.values()].sort((L,g)=>L.key===fi?1:g.key===fi?-1:L.label.localeCompare(g.label,"pt-BR"))},[Y,ae,x,ie.length]),E=w.useMemo(()=>k.flatMap(A=>A.items),[k]);w.useEffect(()=>{if(!p)return;const A=H=>{T.current&&!T.current.contains(H.target)&&m(!1)};return document.addEventListener("mousedown",A),()=>document.removeEventListener("mousedown",A)},[p]),w.useEffect(()=>{const A=H=>{var L,g;if((H.ctrlKey||H.metaKey)&&H.key.toLowerCase()==="k"){const U=String(((L=document.activeElement)==null?void 0:L.tagName)||"").toLowerCase();if(!!((g=document.activeElement)!=null&&g.closest('[role="dialog"]'))&&(U==="input"||U==="textarea"||U==="select"))return;H.preventDefault(),m(he=>!he)}else H.key==="Escape"&&p&&m(!1)};return window.addEventListener("keydown",A),()=>window.removeEventListener("keydown",A)},[p]),w.useEffect(()=>{if(p){const A=E.findIndex(H=>Number(H.id)===Number(s));C(A>=0?A:0),setTimeout(()=>{var H;return(H=F.current)==null?void 0:H.focus()},20)}else y("")},[p]),w.useEffect(()=>{C(0)},[ae,x]);const fe=A=>{A&&(u&&u(A.id),m(!1))},ne=A=>{if(q.length<=1)return;const H=q.findIndex(g=>Number(g.id)===Number(s)),L=H<0?0:(H+A+q.length)%q.length;u&&u(q[L].id)},ge=A=>{if(A.key==="ArrowDown")A.preventDefault(),E.length>0&&C(H=>(H+1)%E.length);else if(A.key==="ArrowUp")A.preventDefault(),E.length>0&&C(H=>(H-1+E.length)%E.length);else if(A.key==="Enter"){A.preventDefault();const H=E[W];H&&fe(H)}else A.key==="Escape"&&(A.preventDefault(),m(!1))},Z=ae!=="ALL"?Xl(ae):Co(X)||"Todas",me=pe((X==null?void 0:X.name)||"Selecionar unidade"),I=Number(((ze=X==null?void 0:X.summary)==null?void 0:ze.total)||0),Ue=Number(((P=X==null?void 0:X.summary)==null?void 0:P.CRITICAL)||0)>0,ye=Number(((be=X==null?void 0:X.summary)==null?void 0:be.OFFLINE_24H)||0)>0,ke=Ue?Rt.CRITICAL.accent:ye?Rt.OFFLINE_24H.accent:null,J=q.findIndex(A=>Number(A.id)===Number(s)),Me=ae==="ALL"?"todas as unidades":`bairro ${Xl(ae)}`;return r.jsxs(tv,{ref:T,"data-unit-picker":"root",children:[r.jsxs(nv,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:ae!=="ALL",$dotColor:ke,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${me} · ${Z} (${I} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>m(A=>!A),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(wc,{size:12}),r.jsx("span",{children:Z})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:me}),r.jsx("span",{className:"p-cnt",children:I}),ke&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(fc,{size:13})})]}),q.length>1&&r.jsxs(rv,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(Em,{type:"button","data-unit-picker":"prev",onClick:()=>ne(-1),title:`Unidade anterior em ${Me} (${J>=0?`${J+1}/${q.length}`:q.length})`,"aria-label":`Unidade anterior em ${Me}`,children:r.jsx(gp,{size:13})}),r.jsx(Em,{type:"button","data-unit-picker":"next",onClick:()=>ne(1),title:`Próxima unidade em ${Me} (${J>=0?`${J+1}/${q.length}`:q.length})`,"aria-label":`Próxima unidade em ${Me}`,children:r.jsx(Ku,{size:13})})]}),p&&r.jsxs(sv,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(ov,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(xp,{size:14})}),r.jsx("input",{ref:F,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:x,onChange:A=>y(A.target.value),onKeyDown:ge}),x&&r.jsx(iv,{type:"button",onClick:()=>y(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(Rr,{size:13})})]}),r.jsxs(av,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(Cm,{type:"button",role:"tab","aria-selected":ae==="ALL","data-neighborhood-chip":"ALL",$active:ae==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),ie.map(A=>{const H=ae===A.key;return r.jsxs(Cm,{type:"button",role:"tab","aria-selected":H,"data-neighborhood-chip":A.key,$active:H,onClick:()=>l&&l(H?"ALL":A.key),title:`${A.label}: ${A.count} ${A.count===1?"unidade":"unidades"} (${A.totalMachines} PCs)`,children:[A.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:A.label}),r.jsx("span",{className:"n-cnt",children:A.count})]},A.key)})]}),r.jsx(lv,{role:"listbox","aria-label":"Lista de unidades de saúde",children:E.length===0?r.jsxs(uv,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{y(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):k.map(A=>r.jsxs(Xt.Fragment,{children:[A.label&&r.jsxs(cv,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(wc,{size:11}),r.jsx("span",{children:A.label})]}),r.jsxs("span",{className:"g-cnt",children:[A.items.length," ",A.items.length===1?"unidade":"unidades"]})]}),A.items.map(H=>{var Ve,Mt,kt,At;const L=E.findIndex(Vt=>Number(Vt.id)===Number(H.id)),g=Number(H.id)===Number(s),U=L===W,Se=pe(H.name),he=Co(H),Le=km[H.unit_type]||H.unit_type||"USF",ve=Number(((Ve=H.summary)==null?void 0:Ve.total)||0),Q=Number(((Mt=H.summary)==null?void 0:Mt.CRITICAL)||0),de=Number(((kt=H.summary)==null?void 0:kt.OFFLINE_24H)||0),Te=Number(((At=H.summary)==null?void 0:At.pending_messages)||0);return r.jsxs(dv,{type:"button",role:"option","aria-selected":g,"data-unit-option":H.id,$selected:g,$highlighted:U,onMouseEnter:()=>C(L),onClick:()=>fe(H),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:Se})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:Le}),H.code&&r.jsxs("span",{children:["· ",H.code]}),!A.label&&he&&r.jsxs("span",{children:["· ",he]})]})]}),r.jsxs("div",{className:"u-right",children:[Q>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${Q} em estado crítico`,children:["● ",Q]}),de>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${de} offline há mais de 24h`,children:[r.jsx(to,{size:10}),de]}),Te>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${Te} mensagem(ns) pendente(s)`,children:[r.jsx(ko,{size:10}),Te]}),r.jsxs("span",{className:"u-pcs",children:[ve," ",ve===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:g&&r.jsx(ar,{size:13,strokeWidth:2.4})})]})]},H.id)})]},A.key))}),r.jsxs(pv,{children:[r.jsxs("span",{children:[E.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",ie.length," ",ie.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const hv=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Nu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],mv=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function $m(e,s="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||s}function Rm(e,s=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(s||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const gv=N.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,xv=N.div`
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
`,yv=N.div`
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
`,bv=N.button`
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
`,Im=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,ii=N.button`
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
`,vv=N.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,ai=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,En=N.div`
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
`,wv=N.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,Sv=N.button`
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
`,ku=N.label`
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
`,jv=N.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Nv=N.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,ha=N.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,kv=N.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,Am=N.button`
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
`;function _v({isOpen:e,initialMode:s="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:u=null,machines:p=[],onClose:m,onCreateUnit:x,onUpdateUnit:y,onDeleteUnit:W,onCreateSector:C,onUpdateSector:T,onDeleteSector:F,onApplyCorporateTemplate:X=null,onReorganizeUnitLayout:ie=null,defaultFloorLevel:ae=1}){var nt;const[q,Y]=w.useState(s),[k,E]=w.useState(!1),[fe,ne]=w.useState(""),[ge,Z]=w.useState(""),[me,I]=w.useState(""),[Ue,ye]=w.useState(!1),[ke,J]=w.useState("USF"),[Me,ze]=w.useState(""),[P,be]=w.useState(""),[A,H]=w.useState(!0),[L,g]=w.useState(""),U=w.useMemo(()=>{const K=new Set(Zb);for(const We of i){const at=Co(We);at&&K.add(at)}return[...K].sort((We,at)=>We.localeCompare(at,"pt-BR"))},[i]),[Se,he]=w.useState(""),[Le,ve]=w.useState(""),[Q,de]=w.useState(!1),[Te,Ve]=w.useState("CONS"),[Mt,kt]=w.useState(1),[At,Vt]=w.useState(!0),[cn,st]=w.useState(!0),[Ye,yt]=w.useState(!1),[D,Ge]=w.useState(""),[Qe,jt]=w.useState(""),[tt,Jt]=w.useState("9"),[Ze,Gt]=w.useState("5"),[zt,hn]=w.useState(""),Zt=w.useMemo(()=>Sc(i.filter(K=>Number(K.id)!==Number(l==null?void 0:l.id)),K=>K.name),[i,l]),Tt=w.useMemo(()=>Sc(((l==null?void 0:l.sectors)||[]).filter(K=>Number(K.id)!==Number(u==null?void 0:u.id)),K=>K.name),[l,u]),_t=w.useMemo(()=>u?p.filter(K=>Number(K.sector_id)===Number(u.id)).length:0,[p,u]),qn=Number(((nt=l==null?void 0:l.summary)==null?void 0:nt.total)??p.length??0),dr=l==null?void 0:l.id,Tr=u==null?void 0:u.id;if(w.useEffect(()=>{var K,We;e&&(Y(s),ne(""),E(!1),s==="CREATE_UNIT"?(Z(""),I(""),ye(!1),J("USF"),ze(""),be(""),H(!0)):s==="EDIT_UNIT"&&l?(Z(pe(l.name||"")),I(l.code||""),ye(!0),J(l.unit_type||"USF"),ze(Co(l)),be(pe(l.address||""))):s==="DELETE_UNIT"?g((K=Zt[0])!=null&&K.id?String(Zt[0].id):""):s==="CREATE_SECTOR"?(he(""),ve(""),de(!1),Ve((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),kt(Math.max(1,Number(ae||1))),Vt(!0),st(!0),yt(!1),Ge(""),jt(""),Jt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Gt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):s==="EDIT_SECTOR"&&u?(he(pe(u.name||"")),ve(u.code||""),de(!0),Ve(Rm(u,l==null?void 0:l.unit_type)),kt(Math.max(1,Number(u.floor_level||1))),Vt(!1),yt(!1),Ge(String(u.bounds_x??0)),jt(String(u.bounds_z??0)),Jt(String(u.width_3d??9)),Gt(String(u.depth_3d??5))):s==="DELETE_SECTOR"&&hn((We=Tt[0])!=null&&We.id?String(Tt[0].id):""))},[e,s,dr,Tr]),!e)return null;const Lt=K=>{var We,at;ne(""),Y(K),K==="CREATE_UNIT"?(Z(""),I(""),ye(!1),J("USF"),ze(""),be(""),H(!0)):K==="EDIT_UNIT"&&l?(Z(pe(l.name||"")),I(l.code||""),ye(!0),J(l.unit_type||"USF"),ze(Co(l)),be(pe(l.address||""))):K==="DELETE_UNIT"?g((We=Zt[0])!=null&&We.id?String(Zt[0].id):""):K==="CREATE_SECTOR"?(he(""),ve(""),de(!1),Ve((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),kt(Math.max(1,Number(ae||1))),Vt(!0),st(!0),yt(!1),Ge(""),jt(""),Jt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Gt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):K==="EDIT_SECTOR"&&u?(he(pe(u.name||"")),ve(u.code||""),de(!0),Ve(Rm(u,l==null?void 0:l.unit_type)),kt(Math.max(1,Number(u.floor_level||1))),Vt(!1),yt(!1),Ge(String(u.bounds_x??0)),jt(String(u.bounds_z??0)),Jt(String(u.width_3d??9)),Gt(String(u.depth_3d??5))):K==="DELETE_SECTOR"&&hn((at=Tt[0])!=null&&at.id?String(Tt[0].id):"")},ur=async K=>{K.preventDefault(),ne(""),E(!0);try{q==="CREATE_UNIT"?await x({name:ge,code:me,unit_type:ke,neighborhood:Me,address:P,create_default_sectors:A,corporate_template:ke==="SEDE"?A:!1}):q==="EDIT_UNIT"&&l?await y(l.id,{name:ge,code:me,unit_type:ke,neighborhood:Me,address:P}):q==="DELETE_UNIT"&&l?await W(l.id,{target_unit_id:L?Number(L):void 0}):q==="CREATE_SECTOR"&&l?await C(l.id,{name:Se,code:Le,room_theme:Te,floor_level:Number(Mt||1),auto_size:cn,...cn?{}:{width_3d:Number(tt||9),depth_3d:Number(Ze||5)},...At?{}:{bounds_x:D===""?void 0:Number(D),bounds_z:Qe===""?void 0:Number(Qe)}}):q==="EDIT_SECTOR"&&u?await T(u.id,{name:Se,code:Le,room_theme:Te,floor_level:Number(Mt||1),width_3d:Number(tt||9),depth_3d:Number(Ze||5),bounds_x:D===""?void 0:Number(D),bounds_z:Qe===""?void 0:Number(Qe)}):q==="DELETE_SECTOR"&&u&&await F(u.id,{target_sector_id:zt?Number(zt):void 0}),m()}catch(We){ne((We==null?void 0:We.message)||"Não foi possível concluir a operação.")}finally{E(!1)}},Pr=q==="EDIT_SECTOR"||q==="DELETE_SECTOR",Zr={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${pe((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${pe((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${pe((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${pe((u==null?void 0:u.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${pe((u==null?void 0:u.name)||"")}`}[q];return r.jsx(gv,{onClick:()=>!k&&m(),children:r.jsxs(xv,{onClick:K=>K.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(yv,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?pe(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:Zr})]}),r.jsx(bv,{type:"button",onClick:()=>!k&&m(),title:"Fechar",children:"✕"})]}),Pr?r.jsxs(Im,{children:[r.jsx(ii,{type:"button",$active:q==="EDIT_SECTOR",onClick:()=>Lt("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(ii,{type:"button",$danger:!0,$active:q==="DELETE_SECTOR",onClick:()=>Lt("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(Im,{children:[r.jsx(ii,{type:"button",$active:q==="CREATE_UNIT",onClick:()=>Lt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(ii,{type:"button",$active:q==="CREATE_SECTOR",onClick:()=>Lt("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(ii,{type:"button",$active:q==="EDIT_UNIT",onClick:()=>Lt("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(ii,{type:"button",$danger:!0,$active:q==="DELETE_UNIT",onClick:()=>Lt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(vv,{onSubmit:ur,children:[fe&&r.jsx(ha,{$tone:"danger",children:fe}),(q==="CREATE_UNIT"||q==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(ai,{$cols:"2fr 1fr",children:[r.jsxs(En,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:ge,onChange:K=>{const We=K.target.value;Z(We),!Ue&&q==="CREATE_UNIT"&&I($m(We,"UNI"))}})]}),r.jsxs(En,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:me,onChange:K=>{ye(!0),I(K.target.value.toUpperCase())}})]})]}),r.jsxs(ai,{$cols:"1fr 1fr",children:[r.jsxs(En,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:ke,onChange:K=>J(K.target.value),children:hv.map(K=>r.jsx("option",{value:K.value,children:K.label},K.value))})]}),r.jsxs(En,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:Me,onChange:K=>ze(K.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:U.map(K=>r.jsx("option",{value:K},K))})]})]}),r.jsxs(En,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:P,onChange:K=>be(K.target.value)})]}),q==="CREATE_UNIT"&&r.jsxs(ku,{children:[r.jsx("input",{type:"checkbox",checked:A,onChange:K=>H(K.target.checked)}),r.jsx("span",{children:ke==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),q==="EDIT_UNIT"&&l&&X&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:k,onClick:async()=>{E(!0),ne("");try{await X(l.id),m()}catch(K){ne((K==null?void 0:K.message)||"Falha ao aplicar planta empresarial.")}finally{E(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),q==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&ie&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:k,"data-modal-reorganize":"true",onClick:async()=>{E(!0),ne("");try{await ie(l.id),m()}catch(K){ne((K==null?void 0:K.message)||"Falha ao reorganizar corredores da planta.")}finally{E(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),q==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[Zt.length===0?r.jsxs(ha,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:pe(l.name)}),"."]}):r.jsxs(ha,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:pe(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[qn," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Zt.length>0&&qn>0&&r.jsxs(En,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:L,onChange:K=>g(K.target.value),required:!0,children:Zt.map(K=>r.jsxs("option",{value:K.id,children:["[",K.code,"] ",pe(K.name)]},K.id))})]})]}),(q==="CREATE_SECTOR"||q==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(ai,{$cols:"2fr 1fr",children:[r.jsxs(En,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:Se,onChange:K=>{const We=K.target.value;he(We),!Q&&q==="CREATE_SECTOR"&&ve($m(We,"SETOR"))}})]}),r.jsxs(En,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Le,onChange:K=>{de(!0),ve(K.target.value.toUpperCase())}})]})]}),r.jsx(ai,{$cols:"1fr",children:r.jsxs(En,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:Mt,onChange:K=>kt(Number(K.target.value)),children:mv.map(K=>r.jsx("option",{value:K.value,children:K.label},K.value))})]})}),r.jsxs(En,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(wv,{children:((l==null?void 0:l.unit_type)==="SEDE"?Nu:[...Nu.filter(K=>K.group==="CLINIC"),...Nu.filter(K=>K.group==="CORP")]).map(K=>r.jsxs(Sv,{type:"button",$selected:Te===K.value,onClick:()=>Ve(K.value),children:[r.jsx("div",{className:"t-code",children:K.value}),r.jsx("div",{className:"t-name",children:K.label}),r.jsx("div",{className:"t-desc",children:K.desc})]},K.value))})]}),r.jsx(Nv,{type:"button",onClick:()=>yt(K=>!K),children:Ye?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Ye&&r.jsxs(jv,{children:[q==="CREATE_SECTOR"&&r.jsxs(ku,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:At,onChange:K=>Vt(K.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),q==="CREATE_SECTOR"&&r.jsxs(ku,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:cn,onChange:K=>st(K.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(ai,{$cols:"repeat(2, 1fr)",children:[r.jsxs(En,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:tt,disabled:q==="CREATE_SECTOR"&&cn,onChange:K=>Jt(K.target.value)})]}),r.jsxs(En,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:Ze,disabled:q==="CREATE_SECTOR"&&cn,onChange:K=>Gt(K.target.value)})]})]}),(!At||q==="EDIT_SECTOR")&&r.jsxs(ai,{$cols:"repeat(2, 1fr)",children:[r.jsxs(En,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:D,placeholder:"-4.5, 4.5, 13.5...",onChange:K=>Ge(K.target.value)})]}),r.jsxs(En,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Qe,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:K=>jt(K.target.value)})]})]})]})]}),q==="DELETE_SECTOR"&&u&&r.jsxs(r.Fragment,{children:[Tt.length===0&&_t>0?r.jsxs(ha,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:pe(u.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[_t," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(ha,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:pe(u.name)})," (",u.code,") da unidade ",r.jsx("strong",{children:pe((l==null?void 0:l.name)||"")}),"?",_t>0?` Os ${_t} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),Tt.length>0&&_t>0&&r.jsxs(En,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:zt,onChange:K=>hn(K.target.value),required:!0,children:Tt.map(K=>r.jsxs("option",{value:K.id,children:["[",K.code,"] ",pe(K.name)]},K.id))})]})]}),r.jsxs(kv,{children:[r.jsx(Am,{type:"button",onClick:()=>!k&&m(),disabled:k,children:"Cancelar"}),r.jsx(Am,{type:"submit",$variant:q==="DELETE_UNIT"||q==="DELETE_SECTOR"?"danger":"primary",disabled:k||q==="DELETE_UNIT"&&Zt.length===0||q==="DELETE_SECTOR"&&Tt.length===0&&_t>0,children:k?"Processando...":q==="CREATE_UNIT"?"Criar Unidade":q==="EDIT_UNIT"?"Salvar Unidade":q==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":q==="CREATE_SECTOR"?"Criar Setor 3D":q==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Jl=.38,Tm=.35,Pg=1.24,Ev=.18,Cv=3.25;function Ir(e){const s=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(s)||s<1?1:Math.min(5,s)}function Mg(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*Cv}function li(e=[]){const s=new Set;for(const i of e)s.add(Ir(i));return s.size===0?[1]:Array.from(s).sort((i,l)=>i-l)}function zg(e){const s=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),u=Number(e.depth_3d||5),p=l/2,m=u/2,x=Ir(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:x,floorY:Mg(x),bx:s,bz:i,w:l,d:u,hw:p,hd:m,x0:s-p,x1:s+p,z0:i-m,z1:i+m}}function ja(e,s,i,l){return Math.min(s,l)-Math.max(e,i)}function _u(e,s,i=[]){const l=i.map(([m,x])=>[Math.max(e,m),Math.min(s,x)]).filter(([m,x])=>x-m>.04).sort((m,x)=>m[0]-x[0]),u=[];let p=e;for(const[m,x]of l)m-p>.04&&u.push([p,m]),p=Math.max(p,x);return s-p>.04&&u.push([p,s]),u}function Lg(e=[],s=1){var Y;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(zg),l=((Y=i[0])==null?void 0:Y.floorLevel)||Number(s||1),u=new Map;for(const k of i){let E=!1,fe=!1,ne=!1,ge=!1;for(const Z of i)Z.id!==k.id&&(ja(k.x0,k.x1,Z.x0,Z.x1)>Tm&&(Math.abs(Z.z1-k.z0)<Jl&&(E=!0),Math.abs(Z.z0-k.z1)<Jl&&(fe=!0)),ja(k.z0,k.z1,Z.z0,Z.z1)>Tm&&(Math.abs(Z.x1-k.x0)<Jl&&(ne=!0),Math.abs(Z.x0-k.x1)<Jl&&(ge=!0)));u.set(k.id,{north:E,south:fe,west:ne,east:ge})}const p=[...i].sort((k,E)=>k.bz-E.bz||k.bx-E.bx),m=[];for(const k of p){let E=m.find(fe=>Math.abs(fe.bz-k.bz)<.45);E||(E={bz:k.bz,z0:k.z0,z1:k.z1,x0:k.x0,x1:k.x1,boxes:[]},m.push(E)),E.boxes.push(k),E.z0=Math.min(E.z0,k.z0),E.z1=Math.max(E.z1,k.z1),E.x0=Math.min(E.x0,k.x0),E.x1=Math.max(E.x1,k.x1)}m.sort((k,E)=>k.z0-E.z0);const x=i.reduce((k,E)=>Math.min(k,E.x0),1/0),y=[];for(let k=0;k<m.length-1;k+=1){const E=m[k],fe=m[k+1],ne=fe.z0-E.z1;ne>=.8&&y.push({kind:"horizontal",x0:Math.min(E.x0,fe.x0),x1:Math.max(E.x1,fe.x1),z0:E.z1,z1:fe.z0,width:ne,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const W=y.length>0?Math.min(2.8,Math.max(1.8,y[0].width)):i.some(k=>k.w>=10)?2.2:2;if(m.length>=2)for(let k=0;k<m.length;k+=1){const E=m[k];if(y.some(Z=>Math.abs(E.z0-Z.z1)<.55||Math.abs(E.z1-Z.z0)<.55))continue;const ne=k>0&&Math.abs(E.z0-m[k-1].z1)<.55,ge=k<m.length-1&&Math.abs(m[k+1].z0-E.z1)<.55;ne&&!ge?y.push({kind:"horizontal",x0:Math.min(x,E.x0),x1:E.x1,z0:E.z1,z1:E.z1+W,width:W,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):ge&&!ne&&y.push({kind:"horizontal",x0:Math.min(x,E.x0),x1:E.x1,z0:E.z0-W,z1:E.z0,width:W,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}y.sort((k,E)=>k.z0-E.z0),y.forEach((k,E)=>{k.index=E,y.length===1?k.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":k.label=l>1?`Corredor ${E+1} (${l}º Andar)`:`Corredor ${E+1}`});const C=i.some(k=>{const E=u.get(k.id);return(E==null?void 0:E.north)&&(E==null?void 0:E.south)}),T=[];if(y.length>=2||y.length>=1&&C){const k=Math.min(2.5,Math.max(2,W));for(const ne of y)ne.x0=Math.min(ne.x0,x);let E=Math.min(...y.map(ne=>ne.z0)),fe=Math.max(...y.map(ne=>ne.z1));if(C)for(const ne of i){const ge=u.get(ne.id);ge!=null&&ge.north&&(ge!=null&&ge.south)&&(E=Math.min(E,ne.z0),fe=Math.max(fe,ne.z1))}T.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:x-k,x1:x,z0:E,z1:fe,width:k})}const F=[...y,...T],X=[],ie=new Map;for(const k of i){const E=u.get(k.id)||{north:!1,south:!1,west:!1};let fe=null;for(const ne of y)if(!(ja(k.x0,k.x1,ne.x0,ne.x1)<.5)){if(!E.south){const ge=Math.abs(k.z1-ne.z0);ge<.6&&(!fe||ge<fe.distance)&&(fe={distance:ge,side:"north",wallSide:"south",x:(k.x0+k.x1)/2,z:k.z1,corridorIndex:ne.index})}if(!E.north){const ge=Math.abs(k.z0-ne.z1);ge<.6&&(!fe||ge<fe.distance)&&(fe={distance:ge,side:"south",wallSide:"north",x:(k.x0+k.x1)/2,z:k.z0,corridorIndex:ne.index})}}if(!fe&&!E.west&&T.length>0){const ne=T[0];Math.abs(k.x0-ne.x1)<.6&&ja(k.z0,k.z1,ne.z0,ne.z1)>Pg&&(fe={distance:Math.abs(k.x0-ne.x1),side:"east",wallSide:"west",x:k.x0,z:(k.z0+k.z1)/2,corridorIndex:-1})}if(fe){const ne={id:k.id,x:fe.x,z:fe.z,side:fe.side,wallSide:fe.wallSide,corridorIndex:fe.corridorIndex};X.push(ne),ie.set(k.id,ne)}}let ae=!1,q="";if(C)ae=!0,q="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&X.length<i.length)ae=!0,q="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const k of y){const E=X.filter(ne=>ne.corridorIndex===k.index&&ne.wallSide==="south").length,fe=X.filter(ne=>ne.corridorIndex===k.index&&ne.wallSide==="north").length;if(Math.abs(E-fe)>=2){ae=!0,q="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:u,horizontalBands:y,transversalBands:T,corridorBands:F,doors:X,doorBySector:ie,hasLayoutWarning:ae,layoutWarningReason:q}}function Lw(e=[],s=null,i=null,l=1){const u=Math.max(1,Math.round(Number(l||1))||1),p=e.filter(I=>Ir(I)===u),m=p.length>0?p:e,x=Mg(u),y=Lg(m,u),{boxes:W,horizontalBands:C,transversalBands:T,corridorBands:F,doors:X,doorBySector:ie}=y,ae=[],q=new Map,Y=Ev/2,k=Pg/2,E=(I,Ue,ye,ke)=>{Ue-I>.04&&ke-ye>.04&&ae.push({minX:I,maxX:Ue,minZ:ye,maxZ:ke})};for(const I of W){const Ue=ie.get(I.id)||null,ye=(Ue==null?void 0:Ue.wallSide)||null,ke=ye==="south",J=ye==="north",Me=ye==="west";if(J){const L=Ue.x;E(I.x0,L-k,I.z0-Y,I.z0+Y),E(L+k,I.x1,I.z0-Y,I.z0+Y)}else E(I.x0,I.x1,I.z0-Y,I.z0+Y);if(ke){const L=Ue.x;E(I.x0,L-k,I.z1-Y,I.z1+Y),E(L+k,I.x1,I.z1-Y,I.z1+Y)}else E(I.x0,I.x1,I.z1-Y,I.z1+Y);if(Me){const L=Ue.z;E(I.x0-Y,I.x0+Y,I.z0,L-k),E(I.x0-Y,I.x0+Y,L+k,I.z1)}else E(I.x0-Y,I.x0+Y,I.z0,I.z1);E(I.x1-Y,I.x1+Y,I.z0,I.z1);const ze=I.roomTheme==="MEET";let P=I.bx,be=I.bz,A=I.bx,H=I.bz;Me?(P=I.x0+Math.min(1.02,I.w*.2),be=I.bz,A=I.bx+I.w*.25,H=I.bz):J?(P=Ue?Ue.x:I.bx,be=I.z0+Math.min(1.02,I.d*.22),A=ze?I.bx:P,H=I.bz+I.d*.28):(P=Ue?Ue.x:I.bx,be=I.z1-Math.min(1.02,I.d*.22),A=ze?I.bx:P,H=I.bz-I.d*.28),q.set(I.id,{sectorId:I.id,name:I.name,floorLevel:I.floorLevel,floorY:I.floorY,doorWallSide:ye,entry:[P,I.floorY+1.62,be],lookAt:[A,I.floorY+1.32,H],box:I})}const fe=T[0]||null;for(const I of C){!!fe&&Math.abs(I.x0-fe.x1)<.45&&ja(I.z0,I.z1,fe.z0,fe.z1)>.6||E(I.x0-Y,I.x0+Y,I.z0,I.z1),E(I.x1-Y,I.x1+Y,I.z0,I.z1);const ye=W.filter(J=>Math.abs(J.z1-I.z0)<.45).map(J=>[J.x0,J.x1]);for(const[J,Me]of _u(I.x0,I.x1,ye))E(J,Me,I.z0-Y,I.z0+Y);const ke=W.filter(J=>Math.abs(J.z0-I.z1)<.45).map(J=>[J.x0,J.x1]);for(const[J,Me]of _u(I.x0,I.x1,ke))E(J,Me,I.z1-Y,I.z1+Y)}for(const I of T){E(I.x0-Y,I.x0+Y,I.z0,I.z1),E(I.x0,I.x1,I.z0-Y,I.z0+Y),E(I.x0,I.x1,I.z1-Y,I.z1+Y);const Ue=[...C.filter(ye=>Math.abs(ye.x0-I.x1)<.45).map(ye=>[ye.z0,ye.z1]),...W.filter(ye=>Math.abs(ye.x0-I.x1)<.45).map(ye=>[ye.z0,ye.z1])];for(const[ye,ke]of _u(I.z0,I.z1,Ue))E(I.x1-Y,I.x1+Y,ye,ke)}let ne=1/0,ge=-1/0,Z=1/0,me=-1/0;for(const I of W)ne=Math.min(ne,I.x0),ge=Math.max(ge,I.x1),Z=Math.min(Z,I.z0),me=Math.max(me,I.z1);for(const I of F)ne=Math.min(ne,I.x0),ge=Math.max(ge,I.x1),Z=Math.min(Z,I.z0),me=Math.max(me,I.z1);return Number.isFinite(ne)||(ne=-9,ge=9,Z=-6,me=6),{floorLevel:u,baseY:x,topology:y,horizontalBands:C,transversalBands:T,corridorBands:F,doors:X,wallColliders:ae,roomEntries:q,roomBoxes:W,walkBounds:{minX:ne+.32,maxX:ge-.32,minZ:Z+.32,maxZ:me-.32}}}function Ow(e,s,i=[],l=[],u=null){const p=u!=null?i.filter(m=>Ir(m)===Number(u)):i;for(const m of p){const x=zg(m);if(e>=x.x0&&e<=x.x1&&s>=x.z0&&s<=x.z1)return{type:"SECTOR",sectorId:x.id,name:x.name,floorLevel:x.floorLevel}}for(const m of l)if(e>=m.x0&&e<=m.x1&&s>=m.z0&&s<=m.z1)return{type:"CORRIDOR",sectorId:null,name:m.label||(u&&Number(u)>1?`Corredor ${u}º Andar`:"Corredor Central"),floorLevel:Number(u||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(u||1)}}const $v=Ao(()=>Ro(()=>import("./DigitalTwin3D-C1aNcPg3.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),Rv=Ao(()=>Ro(()=>import("./ModelShowcase-D_yojf8A.js"),__vite__mapDeps([2,1]))),Iv=Ao(()=>Ro(()=>import("./InventoryView-CTOtmI0T.js"),[]).then(e=>({default:e.InventoryView}))),Av=Ao(()=>Ro(()=>import("./MonitoringAuditView-CahoH8Ot.js"),__vite__mapDeps([3,4])).then(e=>({default:e.MonitoringAuditView}))),Tv=Ao(()=>Ro(()=>import("./SettingsView-BUDOviQn.js"),__vite__mapDeps([5,4])).then(e=>({default:e.SettingsView}))),Pv=Ao(()=>Ro(()=>import("./NetworkOverviewView-hxiwTJwG.js"),[]).then(e=>({default:e.NetworkOverviewView}))),Mv=Ao(()=>Ro(()=>import("./MessagesInboxView-B9sf18dg.js"),[])),Pm={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão",DEMO:"Teste (Demo)"};function Qu(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer|Teste|Demo)\)\s*$/i,"").trim()}function Mm(e){const s=Qu(e).split(/\s+/).filter(Boolean);return s.length===0?"TI":s.length===1?s[0].slice(0,2).toUpperCase():`${s[0][0]}${s[s.length-1][0]}`.toUpperCase()}const zv=N.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,Lv=N.header`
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
`,Ov=N.nav`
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
`,ci=N.button`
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
`,Fv=N.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  overflow-x: hidden;
  background: ${({theme:e})=>e.colors.bgCanvas};

  @media (max-width: 767px) {
    padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
  }
`,Dv=N.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,zm=N.div`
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
`,Eu=N.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,Bv=N.nav`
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
`;const Hv=N.div`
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
`;const ma=N.button`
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
`,Uv=N.div`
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
`,Wv=N.button`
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
`,Vv=N.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Gv=N.aside`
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
`,Er=N.button`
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
`,qv=N.nav`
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
`,ga=N.button`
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
`,jo=N.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;

  @media (max-width: 1023px) {
    display: none;
  }
`,Kv=N.div`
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
`,Yv=N.div`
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
`,Qv=N.div`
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
`,Xv=N.div`
  display: none;

  @media (max-width: 1023px) {
    display: block;
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 53;
    background: rgba(15, 23, 42, 0.28);
    pointer-events: auto;
  }
`,Jv=N.button`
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
`,Zv=N.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,ew=N.div`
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
`,tw=N.button`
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
`,nw=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,Cu=N.button`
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
`,rw=N.div`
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
`,Cn=N.button`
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
`,sw=N.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,ow=N.button`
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
`,iw=N.aside`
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
`,$u=N.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Ru=N.div`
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
`,aw=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,Zl=N.div`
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
`,Iu=N.button`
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
`,xa=N.button`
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
`,lw=N.div`
  display: flex;
  flex-direction: column;
`,cw=N.div`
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
`,dw=N.button`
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
`,Lm=N.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,uw=N.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,pw=N.button`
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
`,fw=N.footer`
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
`,hw=N.div`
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
`,mw=N.button`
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
`,gw=N.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,xw=N.div`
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
`,yw=N.button`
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
`,bw=N.button`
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
`,Xu=N.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,vw=N.aside`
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
`,Om=86400;function Au(e,s){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((s-new Date(e.last_seen_at).getTime())/1e3)):0,u=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=Om?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&u>=Om?{isInactive24h:!0,mode:"IDLE",seconds:u}:{isInactive24h:!1,mode:null,seconds:i?l:u}}function di(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return`${s}s`;const i=Math.floor(s/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const Ju="rmm.authToken";function Fm(){try{return window.sessionStorage.getItem(Ju)||null}catch{return null}}function Tu(e){try{e?window.sessionStorage.setItem(Ju,e):window.sessionStorage.removeItem(Ju)}catch{}}function ww(){const e=w.useMemo(()=>{const s=new URLSearchParams(window.location.search);return s.get("showcase")!=="1"?null:{angle:s.get("angle")||"iso"}},[]);return e?r.jsxs(oc,{theme:ue,children:[r.jsx(ic,{}),r.jsx(w.Suspense,{fallback:r.jsx(Xu,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(Rv,{angle:e.angle})})]}):r.jsx(Sw,{})}function Sw(){var Ma,za,La,zo,Oa,Fa,Da,$i,Ba,Ha,Ua,Wa,Va,Ga,qa,Lo,Ps,Ka,Ri,Ii,Ai,Ti,Pi,ps,Ya;const[e,s]=w.useState({token:null,user:null,checking:!0}),[i,l]=w.useState(""),[u,p]=w.useState({open:!1,busy:!1,resultMsg:""}),[m,x]=w.useState([]),[y,W]=w.useState(1),[C,T]=w.useState([]),[F,X]=w.useState("MAP"),[ie,ae]=w.useState(null),[q,Y]=w.useState(null),[k,E]=w.useState(null),[fe,ne]=w.useState(null),[ge,Z]=w.useState(null),[me,I]=w.useState(null),[Ue,ye]=w.useState(null),[ke,J]=w.useState(null),[Me,ze]=w.useState(null),[P,be]=w.useState(null),[A,H]=w.useState([]),[L,g]=w.useState([]),[U,Se]=w.useState([]),[he,Le]=w.useState(!1),[ve,Q]=w.useState("ISO"),[de,Te]=w.useState("ALL"),[Ve,Mt]=w.useState(0),kt=w.useRef(ve);kt.current=ve;const[At,Vt]=w.useState(()=>{var h;try{const $=window.localStorage.getItem("rmm.twinQuality");if($==="FAST"||$==="BALANCED"||$==="HIGH")return $;const b=Number(((h=window.navigator)==null?void 0:h.hardwareConcurrency)||8);return b<=2?"FAST":b<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[cn,st]=w.useState(()=>{try{return window.localStorage.getItem("pulso_rmm_map_label_mode")==="HOST"?"HOST":"USER"}catch{return"USER"}}),Ye=w.useCallback(h=>{const $=h==="HOST"?"HOST":"USER";st($);try{window.localStorage.setItem("pulso_rmm_map_label_mode",$)}catch{}},[]),[yt,D]=w.useState("ALL"),[Ge,Qe]=w.useState(null),[jt,tt]=w.useState(0),[Jt,Ze]=w.useState(0),[Gt,zt]=w.useState([]),[hn,Zt]=w.useState([]),[Tt,_t]=w.useState(0),[qn,dr]=w.useState(0),[Tr,Lt]=w.useState(0),[ur,Pr]=w.useState(0),[Zr,nt]=w.useState(0),[K,We]=w.useState(null),[at,Es]=w.useState(null),[en,Mr]=w.useState({latestId:0,ids:[]}),[Kn,pr]=w.useState(null),[zr,fr]=w.useState("TARIFF"),[Lr,es]=w.useState({}),[Yn,Et]=w.useState(null),[On,Qn]=w.useState(null),[ts,hr]=w.useState(null),[jn,mr]=w.useState(null),[no,dt]=w.useState(null),[Fn,V]=w.useState(!1),[ro,gr]=w.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[ns,Cs]=w.useState(()=>{try{const h=window.localStorage.getItem("rmm.topControlsCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=767}catch{return!1}}),[Ot,rs]=w.useState(""),[mn,ut]=w.useState(()=>{try{const h=window.localStorage.getItem("rmm.dockCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[gn,Or]=w.useState(()=>{try{const h=window.localStorage.getItem("rmm.leftRailCollapsed");return h==="0"||h==="1"?h==="1":window.innerWidth<=1366}catch{return!1}}),ss=w.useRef(y),tn=w.useRef(ke),$s=w.useRef(null),Fr=w.useRef(((Ma=e.user)==null?void 0:Ma.role)||null);w.useEffect(()=>{var h;Fr.current=((h=e.user)==null?void 0:h.role)||null},[(za=e.user)==null?void 0:za.role]),w.useEffect(()=>{ss.current=y},[y]),w.useEffect(()=>{tn.current=ke},[ke]),w.useEffect(()=>{var h;$s.current=(h=P==null?void 0:P.machine)!=null&&h.id?Number(P.machine.id):null},[(La=P==null?void 0:P.machine)==null?void 0:La.id]);const[Xn,Ft]=w.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});w.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Xn||"ALL")}catch{}},[Xn]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",mn?"1":"0")}catch{}},[mn]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",ns?"1":"0")}catch{}},[ns]),w.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",gn?"1":"0")}catch{}},[gn]);const[xr,xn]=w.useState(Date.now()),[os,Ni]=w.useState(()=>Date.now()),[so,Rs]=w.useState({furniture:!0,labels:!0}),[Jn,Dn]=w.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Bn=w.useCallback((h="")=>{const $=Fm();$&&$e.logout($),Tu(null),s({token:null,user:null,checking:!1}),Le(!1),x([]),T([]),X("MAP"),be(null),H([]),Se([]),l(h)},[]),Is=w.useCallback(async()=>{if(e.token)try{await $e.downloadAgentInstaller(e.token)}catch(h){(h==null?void 0:h.status)===401&&Bn("Sua sessão expirou. Faça login novamente.")}},[e.token,Bn]),ki=w.useCallback(async(h,$)=>{const b=await $e.login(h,$);return Tu(b.token),l(""),s({token:b.token,user:b.user,checking:!1}),b},[]);w.useEffect(()=>{const h=Fm();if(!h){s({token:null,user:null,checking:!1});return}$e.getMe(h).then($=>{s({token:h,user:$.user,checking:!1})}).catch(()=>{Tu(null),s({token:null,user:null,checking:!1})})},[]);const yr=((zo=e.user)==null?void 0:zo.role)==="ADMIN_N2"||((Oa=e.user)==null?void 0:Oa.role)==="TECH_N1",$n=(h,$=null)=>{Dn({isOpen:!0,mode:h,targetSector:$})},oo=()=>{Dn(h=>({...h,isOpen:!1}))};w.useEffect(()=>{const h=setInterval(()=>xn(Date.now()),1e3),$=setInterval(()=>Ni(Date.now()),3e4);return()=>{clearInterval(h),clearInterval($)}},[]);const Zn=h=>{Rs($=>({...$,[h]:!$[h]}))},er=w.useRef(null),is=w.useRef(0),Je=w.useRef(0),as=w.useCallback(h=>{h&&(er.current&&clearTimeout(er.current),er.current=setTimeout(()=>{er.current=null,$e.getUnits(h).then($=>x($.units||[])).catch(()=>{})},2500))},[]),lt=w.useCallback(async(h,$,b,{forceHeavy:z=!1}={})=>{try{const G=z||Date.now()-Je.current>=6e4,[xe,je,sn,Dt,Bt,Ur,Wr,Ms]=await Promise.all([$e.getUnits(h),$e.getMachines(h),G?$e.getTaskCatalog(h):Promise.resolve(null),$e.getAlerts(h),$e.getNetworkDevices(h).catch(()=>({devices:[],open_alerts:[]})),G?$e.getEnergyOverview(h,{days:30}).catch(()=>null):Promise.resolve(null),G?$e.getHealthThresholds(h).catch(()=>null):Promise.resolve(null),Fr.current==="ADMIN_N2"?$e.getInventoryChanges(h,{category:"HARDWARE",limit:200}).catch(()=>null):Promise.resolve(null)]);G&&(Je.current=Date.now());const Qa=je.machines||[];if(x(xe.units||[]),T(Qa),sn!=null&&sn.tasks&&g(sn.tasks),Se(Dt.alerts||[]),zt(Bt.devices||[]),Zt(Bt.open_alerts||[]),Ms){const fs=(Ms.changes||[]).map(Mi=>Number(Mi.id||0)).filter(Mi=>Mi>0),Oo=Math.max(Number(Ms.latest_hardware_change_id||0),fs.length>0?Math.max(...fs):0);Mr({latestId:Oo,ids:fs})}if(Wr!=null&&Wr.thresholds&&pr(Wr.thresholds),Ur!=null&&Ur.by_unit){const fs={};for(const Oo of Ur.by_unit)fs[Number(Oo.unit_id)]=Oo;es(fs)}}catch(G){if((G==null?void 0:G.status)===401){Bn("Sua sessão expirou. Faça login novamente.");return}throw G}},[Bn]);w.useEffect(()=>{e.token&&$e.getAgentVersionInfo().then(h=>ae(h)).catch(()=>{})},[e.token]),w.useEffect(()=>{if(!e.token)return;const h=e.token,$=Jy(h,{onConnect:()=>Le(!0),onDisconnect:()=>Le(!1),onMachineUpdated:b=>{const z=Number(ss.current),G=Number(b.unit_id),xe=z>0&&G===z;T(je=>je.some(Dt=>Dt.id===b.id)?je.map(Dt=>Dt.id===b.id?b:Dt):[...je,b]),Number(b.is_revoked)===1&&Number(tn.current)===Number(b.id)&&(J(null),gr(!1)),be(je=>!je||!je.machine?je:je.machine.id===b.id?!xe||Number(b.is_revoked)===1?null:{...je,machine:b}:je),as(h)},onMachineDeleted:({id:b})=>{T(z=>z.filter(G=>G.id!==Number(b))),be(z=>{var G;return((G=z==null?void 0:z.machine)==null?void 0:G.id)===Number(b)?null:z}),as(h)},onMachineSoftwareUpdated:b=>{if(Pr(z=>z+1),b!=null&&b.machine_id){const z=Number(b.machine_id);T(G=>G.map(xe=>Number(xe.id)===z?{...xe,software_count:typeof b.software_count=="number"?b.software_count:xe.software_count,software_updated_at:b.software_updated_at||xe.software_updated_at}:xe)),be(G=>G!=null&&G.machine&&Number(G.machine.id)===z?{...G,machine:{...G.machine,software_count:typeof b.software_count=="number"?b.software_count:G.machine.software_count,software_updated_at:b.software_updated_at||G.machine.software_updated_at}}:G)}},onAlertTriggered:b=>{Se(z=>[b,...z.filter(G=>G.id!==b.id).slice(0,99)])},onTaskUpdated:b=>{b&&ye({event:b,nonce:Date.now()});const z=tn.current;b&&b.machine_id&&be(G=>{var Dt;if(!G||Number((Dt=G.machine)==null?void 0:Dt.id)!==Number(b.machine_id))return G;const xe=G.tasks||[],sn=xe.some(Bt=>Bt.task_id===b.task_id)?xe.map(Bt=>Bt.task_id===b.task_id?b:Bt):[b,...xe];return{...G,tasks:sn}}),b!=null&&b.machine_id&&Number(b.machine_id)===Number(z)&&$e.getMachineDiagnostics(h,b.machine_id).then(G=>{Number(tn.current)===Number(b.machine_id)&&be(G)}).catch(()=>{})},onAgentMessage:b=>{if(!b||!b.machine_id)return;const z=Number(b.machine_id);ne({event:b,nonce:Date.now()}),T(xe=>xe.map(je=>Number(je.id)!==z?je:b.direction==="CLIENT_TO_SERVER"?{...je,pending_messages_count:Math.max(0,Number(je.pending_messages_count||0))+1,last_client_message_at:b.created_at||new Date().toISOString(),last_client_message_id:b.id||je.last_client_message_id||null}:b.direction==="SERVER_TO_CLIENT"?{...je,pending_messages_count:0}:je)),be(xe=>!(xe!=null&&xe.machine)||Number(xe.machine.id)!==z?xe:b.direction==="CLIENT_TO_SERVER"?{...xe,machine:{...xe.machine,pending_messages_count:Math.max(0,Number(xe.machine.pending_messages_count||0))+1,last_client_message_at:b.created_at||new Date().toISOString(),last_client_message_id:b.id||xe.machine.last_client_message_id||null}}:b.direction==="SERVER_TO_CLIENT"?{...xe,machine:{...xe.machine,pending_messages_count:0}}:xe),$e.getUnits(h).then(xe=>x(xe.units||[])).catch(()=>{});const G=Number(tn.current||$s.current||0);!G||z!==G||H(xe=>b.id!==void 0&&xe.some(je=>je.id===b.id)?xe:[...xe,b])},onAgentMessagesAck:b=>{if(!b||!b.machine_id)return;const z=Number(b.machine_id);Z({event:b,nonce:Date.now()}),T(G=>G.map(xe=>Number(xe.id)===z?{...xe,pending_messages_count:0}:xe)),be(G=>G!=null&&G.machine&&Number(G.machine.id)===z?{...G,machine:{...G.machine,pending_messages_count:0}}:G),$e.getUnits(h).then(G=>x(G.units||[])).catch(()=>{})},onAgentMessagesDelivered:b=>{if(!b||!b.machine_id)return;const z=Number(b.machine_id);if(I({event:b,nonce:Date.now()}),Number(tn.current)===z&&Array.isArray(b.message_ids)){const G=new Set(b.message_ids.map(xe=>Number(xe)));H(xe=>xe.map(je=>G.has(Number(je.id))?{...je,delivered_to_agent:1}:je))}},onUnitsUpdated:b=>{Array.isArray(b==null?void 0:b.units)&&x(b.units)},onAuditCreated:b=>{b&&b.id&&Y(b)},onPoliciesUpdated:()=>{tt(b=>b+1)},onPolicyMachineSynced:()=>{tt(b=>b+1)},onRemoteConfigUpdated:()=>{Ze(b=>b+1)},onRemoteSessionUpdated:()=>{Ze(b=>b+1)},onRemoteMachineUpdated:()=>{Ze(b=>b+1)},onNetworkDeviceUpdated:b=>{if(_t(z=>z+1),(b==null?void 0:b.action)==="deleted"&&b.device_id){zt(z=>z.filter(G=>Number(G.id)!==Number(b.device_id)));return}b!=null&&b.device&&zt(z=>z.some(xe=>Number(xe.id)===Number(b.device.id))?z.map(xe=>Number(xe.id)===Number(b.device.id)?b.device:xe):[b.device,...z])},onNetworkDiscoveryCompleted:b=>{Et({...b,nonce:Date.now()})},onNetworkAlert:b=>{_t(z=>z+1),b!=null&&b.alert&&Zt(z=>{const G=Number(b.alert.id);return b.action==="resolved"?z.filter(je=>Number(je.id)!==G):z.some(je=>Number(je.id)===G)?z.map(je=>Number(je.id)===G?b.alert:je):[b.alert,...z]})},onNetworkProbeUpdated:()=>{_t(b=>b+1)},onNetworkPrintUpdated:()=>{_t(b=>b+1)},onEnergyUpdated:()=>{dr(b=>b+1),$e.getEnergyOverview(h,{days:30}).then(b=>{if(b!=null&&b.by_unit){const z={};for(const G of b.by_unit)z[Number(G.unit_id)]=G;es(z)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{Lt(b=>b+1)},onHealthThresholdsUpdated:b=>{b&&pr(b),$e.getUnits(h).then(z=>x(z.units||[])).catch(()=>{}),$e.getMachines(h).then(z=>T(z.machines||[])).catch(()=>{})},onHardwareChanged:b=>{nt(G=>G+1);const z=Array.isArray(b==null?void 0:b.changes)?b.changes.map(G=>Number(G.id||0)).filter(G=>G>0):[];z.length>0&&Mr(G=>{const xe=Array.from(new Set([...z,...G.ids||[]])).slice(0,200);return{latestId:Math.max(Number(G.latestId||0),...z),ids:xe}}),Fr.current==="ADMIN_N2"&&b&&Es(b)}});return()=>{er.current&&(clearTimeout(er.current),er.current=null),$.close()}},[e.token,as]),w.useEffect(()=>{if(!e.token)return;Je.current=0,lt(e.token,ss.current,tn.current,{forceHeavy:!0}).catch(()=>{});const h=setInterval(()=>{typeof document<"u"&&document.hidden||lt(e.token,ss.current,tn.current).catch(()=>{})},3e4);return()=>clearInterval(h)},[e.token,lt]),w.useEffect(()=>{m.length>0&&!m.some(h=>h.id===Number(y))&&(W(m[0].id),ze(null),J(null),be(null))},[m,y]);const Dr=w.useMemo(()=>C.filter(h=>!Number(h.is_revoked)),[C]),qt=w.useMemo(()=>Dr.filter(h=>Number(h.unit_id)===Number(y)),[Dr,y]),io=w.useMemo(()=>Gt.filter(h=>Number(h.unit_id)===Number(y)),[Gt,y]),Ae=m.find(h=>h.id===Number(y))||m[0],Rn=w.useMemo(()=>li((Ae==null?void 0:Ae.sectors)||[]),[Ae==null?void 0:Ae.sectors]),br=Rn.length>1,yn=w.useRef(Ae);yn.current=Ae,w.useEffect(()=>{Te(Rn.length>1?"ALL":Rn[0]||1)},[Ae==null?void 0:Ae.id,Rn.length]);const dn=w.useCallback(h=>{var z;if(!(h!=null&&h.sector_id))return;const $=((z=yn.current)==null?void 0:z.sectors)||[];if(li($).length<=1)return;const b=$.find(G=>Number(G.id)===Number(h.sector_id));b&&Te(Ir(b))},[]),ht=qt.find(h=>h.id===Number(ke))||qt[0]||null,S=w.useMemo(()=>((Ae==null?void 0:Ae.sectors)||[]).find(h=>h.id===Number(Me))||null,[Ae,Me]);w.useEffect(()=>{const h=ht!=null&&ht.id?Number(ht.id):null;if(!e.token||!h){be(null),H([]);return}be(b=>b!=null&&b.machine&&Number(b.machine.id)===h?b:(H([]),{machine:ht,telemetry:[],alerts:[],tasks:[]}));const $=++is.current;Promise.all([$e.getMachineDiagnostics(e.token,h),$e.getMachineMessages(e.token,h).catch(()=>({messages:[]}))]).then(([b,z])=>{is.current===$&&(be(b),H(z.messages||[]))}).catch(()=>{})},[e.token,ht==null?void 0:ht.id]);const B=(Fa=e.user)!=null&&Fa.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[se,Ce]=w.useState([]);w.useEffect(()=>{try{const h=window.localStorage.getItem(B),$=h?JSON.parse(h):[];Ce(Array.isArray($)?$:[])}catch{Ce([])}},[B]);const De=w.useMemo(()=>{const h=[];for(const $ of U)$.status!=="RESOLVED"&&h.push(`alert:${$.id||$.incident_key}`);for(const $ of hn)$.status!=="RESOLVED"&&h.push(`net:${$.id}`);for(const $ of C){const b=Au($,xr);if(!b.isInactive24h)continue;U.some(G=>Number(G.machine_id)===Number($.id)&&G.metric_name==="INACTIVITY_24H"&&G.status!=="RESOLVED")||h.push(`inact:${$.id}:${b.mode||"IDLE"}`)}return h},[U,hn,C,xr]),Pe=w.useMemo(()=>new Set(se),[se]),le=w.useMemo(()=>De.filter(h=>!Pe.has(h)).length,[De,Pe]),Ke=w.useCallback(()=>{De.length!==0&&Ce(h=>{const $=new Set(h);let b=!1;for(const G of De)$.has(G)||($.add(G),b=!0);if(!b)return h;const z=Array.from($).slice(-400);try{window.localStorage.setItem(B,JSON.stringify(z))}catch{}return z})},[De,B]),ot=w.useMemo(()=>C.reduce((h,$)=>h+Math.max(0,Number($.pending_messages_count||0)),0),[C]),Be=(Da=e.user)!=null&&Da.id?`rmm.seenHwChangeId.${e.user.id}`:"rmm.seenHwChangeId.anon",[pt,bt]=w.useState(null);w.useEffect(()=>{try{const h=window.localStorage.getItem(Be);if(h===null)bt(null);else{const $=Number(h);bt(Number.isFinite($)&&$>=0?$:0)}}catch{bt(0)}},[Be]),w.useEffect(()=>{var $;if(pt!==null||!en||en.latestId===void 0||(($=e.user)==null?void 0:$.role)!=="ADMIN_N2")return;const h=Number(en.latestId||0);if(!(h===0&&(en.ids||[]).length===0)){bt(h);try{window.localStorage.setItem(Be,String(h))}catch{}}},[pt,en,Be,($i=e.user)==null?void 0:$i.role]);const mt=w.useMemo(()=>{var $;if((($=e.user)==null?void 0:$.role)!=="ADMIN_N2"||pt===null)return 0;const h=en.ids||[];return h.length===0?Number(en.latestId||0)>pt?1:0:h.filter(b=>Number(b)>Number(pt)).length},[(Ba=e.user)==null?void 0:Ba.role,pt,en]),un=w.useCallback((h=0)=>{var b;if(((b=e.user)==null?void 0:b.role)!=="ADMIN_N2")return;const $=Math.max(Number(pt||0),Number(h||0),Number(en.latestId||0));if(!(pt!==null&&$<=pt)){bt($);try{window.localStorage.setItem(Be,String($))}catch{}}},[(Ha=e.user)==null?void 0:Ha.role,pt,en.latestId,Be]);w.useEffect(()=>{document.title=ot>0?`(${ot}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[ot]);const Hn=os,ft=w.useMemo(()=>L1(qt,Hn),[qt,Hn]),As=w.useMemo(()=>{let h=qt;if(yt!=="ALL"&&(h=h.filter(b=>z1(b,yt,Hn))),!Ot.trim())return h;const $=Ot.toLowerCase();return h.filter(b=>String(b.hostname||"").toLowerCase().includes($)||String(b.logged_user||"").toLowerCase().includes($)||pe(String(b.logged_user_display||"")).toLowerCase().includes($)||String(b.ip_address||"").toLowerCase().includes($)||String(b.sector_name||"").toLowerCase().includes($))},[qt,yt,Hn,Ot]),ls=m.reduce((h,$)=>{var b,z,G,xe,je;return{total:h.total+(((b=$.summary)==null?void 0:b.total)||0),NORMAL:h.NORMAL+(((z=$.summary)==null?void 0:z.NORMAL)||0),WARNING:h.WARNING+(((G=$.summary)==null?void 0:G.WARNING)||0),CRITICAL:h.CRITICAL+(((xe=$.summary)==null?void 0:xe.CRITICAL)||0),OFFLINE:h.OFFLINE+(((je=$.summary)==null?void 0:je.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function cs(h){const $=await $e.dispatchAuthorizedTask(e.token,h);return await lt(e.token,y,h.machineId),$}async function gt(h,$){return(await $e.getApprovedPrinters(e.token,h,$)).printers||[]}async function nn(h){const $=await $e.refreshMachineTelemetryNow(e.token,h);return await lt(e.token,y,h),$}async function Un(h){const $=await $e.updateMachineAgent(e.token,h);return await lt(e.token,y,h),$}async function Ts(){p(h=>({...h,busy:!0,resultMsg:""}));try{const h=await $e.updateAllAgents(e.token);await lt(e.token,y,ke),p({open:!0,busy:!1,resultMsg:h.message||"Ordem de atualização enviada para todas as máquinas."})}catch(h){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${h.message}`})}}async function Br(h,$){const b=await $e.sendMachineMessage(e.token,h,$);return await lt(e.token,y,h),b}const To=w.useCallback(async h=>{var b,z;if(!e.token||!h||((b=e.user)==null?void 0:b.role)!=="TECH_N1"&&((z=e.user)==null?void 0:z.role)!=="ADMIN_N2")return;const $=Number(h);T(G=>G.map(xe=>Number(xe.id)===$?{...xe,pending_messages_count:0}:xe)),be(G=>G!=null&&G.machine&&Number(G.machine.id)===$?{...G,machine:{...G.machine,pending_messages_count:0}}:G);try{await $e.ackMachineMessages(e.token,$),$e.getUnits(e.token).then(G=>x(G.units||[])).catch(()=>{})}catch{}},[e.token,(Ua=e.user)==null?void 0:Ua.role]);async function ds(h,{unitId:$,sectorId:b}){const z=await $e.updateMachineLocation(e.token,h,{unitId:$,sectorId:b}),G=F==="MAP"?Number($):y;return F==="MAP"&&W(Number($)),await lt(e.token,G,h),z}async function ao(h,$){const b=await $e.revokeMachine(e.token,h,$,$?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await lt(e.token,y,ke),b}const vr=w.useCallback(()=>{gr(!0);try{window.innerWidth<=1366&&Or(!0)}catch{}},[]);w.useEffect(()=>{if(!Fn)return;const h=$=>{$.key==="Escape"&&V(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[Fn]);function rn(h){if(!h)return;const $=m.find(b=>Number(b.id)===Number(h.unit_id));if(h.unit_id&&W(Number(h.unit_id)),$&&li($.sectors||[]).length>1){const b=($.sectors||[]).find(z=>Number(z.id)===Number(h.sector_id));b&&setTimeout(()=>Te(Ir(b)),0)}J(Number(h.id)),ze(null),Q("FOCUS"),X("MAP"),vr()}function us(h){h&&(W(Number(h.id)),Ft(xi(h)),J(null),ze(null),D("ALL"),be(null),Q("ISO"),X("MAP"))}function _i(h,$){!h||!$||(W(Number(h.id)),Ft(xi(h)),J(Number($.id)),E({machineId:Number($.id),nonce:Date.now()}),X("MESSAGES"))}const lo=w.useCallback(h=>{h&&(J(h.id),dn(h),vr(),kt.current!=="FIRST_PERSON"&&(ze(null),Q("FOCUS")))},[dn,vr]),Rc=w.useCallback(h=>{h&&(J(h.id),dn(h),vr(),kt.current!=="FIRST_PERSON"&&(ze(null),Q("FOCUS")),Qe({tab:"CHAT",nonce:Date.now()}))},[dn,vr]),Ei=w.useCallback(h=>{var $;h&&(li((($=yn.current)==null?void 0:$.sectors)||[]).length>1&&Te(Ir(h)),ze(Number(h.id)),Q("SECTOR"))},[]),co=w.useCallback(h=>{var $;h!=null&&h.id&&(ze(Number(h.id)),li((($=yn.current)==null?void 0:$.sectors)||[]).length>1&&Te(Ir(h))),Mt(b=>b+1),Q("FIRST_PERSON")},[]),Hr=w.useCallback(()=>{ze(null),Q("ISO")},[]),Po=w.useCallback(()=>{kt.current!=="FREE"&&kt.current!=="FIRST_PERSON"&&Q("FREE")},[]);w.useEffect(()=>{if(F!=="MAP"||ve!=="FIRST_PERSON")return;const h=$=>{var z;if($.key!=="Escape")return;const b=(((z=document.activeElement)==null?void 0:z.tagName)||"").toUpperCase();b==="INPUT"||b==="TEXTAREA"||b==="SELECT"||Jn.open||u.open||($.preventDefault(),Hr())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[F,ve,Jn.open,u.open,Hr]);async function Ci(h,{permanent:$=!1}={}){await $e.deleteMachine(e.token,h,{permanent:$});const b=Number(tn.current)===Number(h);b&&(J(null),gr(!1),be(null)),await lt(e.token,y,b?null:ke)}async function Ic(h){var z;const $=await $e.createUnit(e.token,h);Array.isArray($.units)&&x($.units);const b=((z=$.unit)==null?void 0:z.id)||y;if($.unit&&Xn!=="ALL"){const G=xi($.unit);G!==Xn&&Ft(G)}return W(b),J(null),ze(null),be(null),Q("ISO"),await lt(e.token,b,null),$}async function Ac(h,$){const b=await $e.updateUnit(e.token,h,$);return Array.isArray(b.units)&&x(b.units),await lt(e.token,y,ke),b}const[Ia,Mo]=w.useState(!1),Aa=w.useMemo(()=>{const h=(Ae==null?void 0:Ae.sectors)||[];if(h.length<2)return{hasWarning:!1,reason:""};const $=li(h);for(const b of $){const z=h.filter(xe=>Ir(xe)===b),G=Lg(z,b);if(G.hasLayoutWarning)return{hasWarning:!0,reason:G.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Ae]);async function Tc(h){const $=await $e.applyCorporateTemplate(e.token,h);return Array.isArray($.units)&&x($.units),Te("ALL"),ze(null),Q("ISO"),await lt(e.token,Number(h),null),$}async function Ta(h,$=null){Mo(!0);try{const b=await $e.reorganizeUnitLayout(e.token,h,{floorLevel:$});return Array.isArray(b.units)&&x(b.units),ze(null),ve==="FIRST_PERSON"&&Q("ISO"),await lt(e.token,Number(h),ke),b}finally{Mo(!1)}}async function Pc(h,$){var xe;const b=await $e.deleteUnit(e.token,h,$),z=Array.isArray(b.units)?b.units:[];x(z);const G=b.target_unit_id||((xe=z[0])==null?void 0:xe.id)||1;return W(G),J(null),ze(null),be(null),Q("ISO"),await lt(e.token,G,null),b}async function Mc(h,$){var z;const b=await $e.createSector(e.token,h,$);return Array.isArray(b.units)&&x(b.units),(z=b.sector)!=null&&z.id&&(ze(b.sector.id),Q("SECTOR")),await lt(e.token,y,ke),b}async function Pa(h,$){const b=await $e.updateSector(e.token,h,$);return Array.isArray(b.units)&&x(b.units),await lt(e.token,y,ke),b}async function zc(h,$){const b=await $e.deleteSector(e.token,h,$);return Array.isArray(b.units)&&x(b.units),Number(Me)===Number(h)&&(ze(null),Q("ISO")),await lt(e.token,y,ke),b}return e.checking?r.jsxs(oc,{theme:ue,children:[r.jsx(ic,{}),r.jsx(Xu,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(oc,{theme:ue,children:[r.jsx(ic,{}),r.jsx(R1,{onAuthenticated:ki,sessionNotice:i})]}):r.jsxs(oc,{theme:ue,children:[r.jsx(ic,{}),F==="MAP"&&r.jsx(w.Suspense,{fallback:r.jsx(Xu,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx($v,{activeUnit:Ae,machines:qt,networkDevices:io,selectedMachine:ht,selectedNetworkDeviceId:On,selectedSector:S,activeFloor:de,activeFilter:yt,nowTimestamp:Hn,cameraMode:ve,fpEntryNonce:Ve,qualityMode:At,labelMode:cn,sceneLayers:so,onUserOrbit:Po,onSelectMachine:lo,onSelectNetworkDevice:h=>Qn((h==null?void 0:h.id)||null),onOpenMachineChat:Rc,onSelectSector:Ei,onEnterSector:co,onExitToOverview:Hr})}),r.jsxs(zv,{children:[r.jsxs(Lv,{children:[r.jsxs(zm,{children:[r.jsx(yc,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":F==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(Eu,{className:"brand-dot-inline",$color:he?ue.colors.status.NORMAL:ue.colors.status.WARNING,title:he?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(Eu,{$color:he?ue.colors.status.NORMAL:ue.colors.status.WARNING}),r.jsx("span",{children:he?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(jo,{"aria-hidden":"true"}),r.jsxs(Ov,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(ci,{type:"button",$active:F==="NETWORK","aria-current":F==="NETWORK"?"page":void 0,onClick:()=>X("NETWORK"),children:[r.jsx(gi,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(ci,{type:"button",$active:F==="MAP","aria-current":F==="MAP"?"page":void 0,onClick:()=>X("MAP"),children:[r.jsx(mu,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(ci,{type:"button",$active:F==="MESSAGES","aria-current":F==="MESSAGES"?"page":void 0,onClick:()=>X("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(ko,{size:13}),r.jsx("span",{children:"Mensagens"}),ot>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:ot})]}),r.jsxs(ci,{type:"button",$active:F==="INVENTORY","aria-current":F==="INVENTORY"?"page":void 0,onClick:()=>X("INVENTORY"),children:[r.jsx(gu,{size:13}),r.jsx("span",{children:"Inventário"}),((Wa=e.user)==null?void 0:Wa.role)==="ADMIN_N2"&&mt>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-inventory-badge",children:mt})]}),r.jsxs(ci,{type:"button",$active:F==="MONITORING","aria-current":F==="MONITORING"?"page":void 0,onClick:()=>X("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(Qh,{size:13}),r.jsx("span",{children:"Monitoramento"}),le>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:le})]}),r.jsxs(ci,{type:"button",$active:F==="SETTINGS","aria-current":F==="SETTINGS"?"page":void 0,onClick:()=>X("SETTINGS"),children:[r.jsx(Xh,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),F==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(jo,{"aria-hidden":"true"}),r.jsxs(Bv,{"aria-label":"Unidades de Saúde",children:[r.jsx(fv,{units:m,selectedUnitId:y,neighborhoodFilter:Xn,onNeighborhoodFilterChange:Ft,onSelectUnit:h=>{W(h),J(null),ze(null),D("ALL"),be(null),Q("ISO")}}),yr&&r.jsxs(Hv,{children:[r.jsx(ma,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>$n("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(hu,{size:14})}),Ae&&r.jsx(ma,{type:"button",$iconOnly:!0,onClick:()=>$n("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(pc,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(Uv,{children:[((Va=e.user)==null?void 0:Va.role)!=="DEMO"&&r.jsxs(ma,{type:"button",onClick:Is,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(Kh,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Ga=e.user)==null?void 0:Ga.role)==="ADMIN_N2"&&r.jsxs(ma,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(Yu,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(jo,{"aria-hidden":"true"}),r.jsxs(Kv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:Mm(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:Qu(e.user.name)}),r.jsx("span",{className:"u-role",children:Pm[e.user.role]||e.user.role})]}),r.jsx(xa,{type:"button",$danger:!0,onClick:()=>Bn(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(Yh,{size:14})})]})]}),r.jsxs(Wv,{type:"button","data-mobile-menu-btn":"true",$dotColor:le>0?"#C81E1E":"#0F766E",onClick:()=>V(!0),"aria-label":"Abrir menu de navegação","aria-expanded":Fn,children:[r.jsx(em,{size:19}),(le>0||ot>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),F==="MAP"?r.jsxs(Yv,{children:[r.jsxs(Qv,{children:[r.jsxs(Zv,{children:[r.jsx(rw,{children:ns?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:ue.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:ue.colors.textSecondary,padding:"0 8px"},children:`3D · ${ve}`}),r.jsxs(Cn,{type:"button",onClick:()=>Cs(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(fc,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(Cn,{type:"button",$active:ve==="ISO",onClick:()=>{ze(null),Q("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(Cn,{type:"button",$active:ve==="TOP",onClick:()=>Q("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(Cn,{type:"button",$active:ve==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(ve==="FIRST_PERSON")Hr();else{const h=S||((Ae==null?void 0:Ae.sectors)||[]).find($=>Number($.id)===Number(ht==null?void 0:ht.sector_id))||((Ae==null?void 0:Ae.sectors)||[])[0]||null;co(h)}},title:ve==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(Zh,{size:13}),r.jsx("span",{children:ve==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(Cn,{type:"button",$active:ve==="FOCUS",onClick:()=>Q("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(Cn,{type:"button",$active:ve==="ORBIT",onClick:()=>Q(h=>h==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),br&&r.jsxs(r.Fragment,{children:[r.jsx(jo,{"aria-hidden":"true"}),r.jsxs(Cn,{type:"button","data-floor-btn":"ALL",$active:de==="ALL",onClick:()=>{Te("ALL"),ze(null),(ve==="FIRST_PERSON"||ve==="SECTOR")&&Q("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",Rn.length,")"]}),Rn.map(h=>r.jsxs(Cn,{type:"button","data-floor-btn":String(h),$active:Number(de)===h,onClick:()=>{Te(h),ze(null),(ve==="FIRST_PERSON"||ve==="SECTOR")&&Q("ISO")},title:`Exibir ${h}º andar em corte aberto`,children:[h,"º Andar"]},`fl-btn-${h}`))]}),r.jsx(jo,{"aria-hidden":"true"}),r.jsxs(Cn,{type:"button",$active:so.furniture,onClick:()=>Zn("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(n1,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(Cn,{type:"button",$active:so.labels,onClick:()=>Zn("labels"),title:"Alternar rótulos das estações",children:[r.jsx(r1,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsx(Cn,{type:"button","data-map-label-mode":"HOST",$active:cn==="HOST",onClick:()=>Ye("HOST"),title:"Exibir hostname nas etiquetas 3D (ex.: DESKTOP-LMJ6I0N)",children:r.jsx("span",{children:"PC"})}),r.jsx(Cn,{type:"button","data-map-label-mode":"USER",$active:cn==="USER",onClick:()=>Ye("USER"),title:"Exibir login do usuário conectado nas etiquetas 3D (ex.: vitor.franca)",children:r.jsx("span",{children:"Usuário"})}),r.jsxs(Cn,{type:"button","data-quality-toggle":"true",$active:At==="HIGH",onClick:()=>{Vt(h=>{const $=h==="HIGH"?"BALANCED":h==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",$)}catch{}return $})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(Ig,{size:13}),r.jsx("span",{children:At==="HIGH"?"Realista":At==="BALANCED"?"Equilibrado":"Fluido"})]}),((qa=e.user)==null?void 0:qa.role)==="ADMIN_N2"&&Ae&&Aa.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(jo,{"aria-hidden":"true"}),r.jsxs(Cn,{type:"button","data-reorganize-layout":"true",disabled:Ia,onClick:()=>Ta(Ae.id),title:`${Aa.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(eo,{size:13}),r.jsx("span",{children:Ia?"Organizando...":"Organizar corredores"})]})]}),r.jsx(jo,{"aria-hidden":"true"}),r.jsx(Cn,{type:"button",onClick:()=>Cs(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(fc,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!ns||yt!=="ALL")&&r.jsxs(ew,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[A1.filter(h=>h.id!=="IDLE"||ft.supportsIdleCount>0||ft.idle>0).map(h=>{const $={ALL:ft.total,ONLINE:ft.online,WARNING:ft.warning,CRITICAL:ft.critical,OFFLINE:ft.offline,OFFLINE_24H:ft.offline24h,IDLE:ft.idle,MESSAGES:ft.withMessages},b={ALL:{dot:ue.colors.textSecondary,tone:ue.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:Rt.NORMAL.accent,tone:Rt.NORMAL.text,bg:Rt.NORMAL.pillBg},WARNING:{dot:Rt.WARNING.accent,tone:Rt.WARNING.text,bg:Rt.WARNING.pillBg},CRITICAL:{dot:Rt.CRITICAL.accent,tone:Rt.CRITICAL.text,bg:Rt.CRITICAL.pillBg},OFFLINE:{dot:Rt.OFFLINE.accent,tone:Rt.OFFLINE.text,bg:Rt.OFFLINE.pillBg},OFFLINE_24H:{dot:Rt.OFFLINE_24H.accent,tone:Rt.OFFLINE_24H.text,bg:Rt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Sa,tone:Sa,bg:"rgba(15, 118, 110, 0.12)"}},z=b[h.id]||b.ALL,G=$[h.id]??0,xe=yt===h.id;return r.jsxs(tw,{type:"button","data-map-filter":h.id,$active:xe,$zero:G===0&&h.id!=="ALL",$dot:z.dot,$tone:z.tone,$activeBg:z.bg,"aria-pressed":xe,onClick:()=>D(je=>je===h.id&&h.id!=="ALL"?"ALL":h.id),children:[h.id==="MESSAGES"?r.jsx(ko,{size:11}):h.id==="OFFLINE_24H"?r.jsx(to,{size:11}):h.id==="IDLE"?r.jsx(Jh,{size:11}):h.id==="CRITICAL"?r.jsx(l1,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:h.label}),r.jsx("span",{className:"f-cnt",children:G})]},h.id)}),yt!=="ALL"&&r.jsxs(Iu,{type:"button",onClick:()=>D("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(qh,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(sw,{children:[(()=>{const $=[...qt.map(z=>({machine:z,info:Au(z,xr)})).filter(({info:z})=>z.isInactive24h).filter(({machine:z})=>!U.some(G=>Number(G.machine_id)===Number(z.id)&&G.metric_name==="INACTIVITY_24H"&&G.status!=="RESOLVED")).map(({machine:z,info:G})=>({id:`live-inact-${z.id}`,machine_id:z.id,hostname:z.hostname,unit_name:z.unit_name||(Ae==null?void 0:Ae.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:G.mode==="OFFLINE"?`Sem comunicação há ${di(G.seconds)} (>24h).`:`Ligado sem interação há ${di(G.seconds)} (>24h).`})),...U],b=$.filter(z=>z.status!=="RESOLVED").length;return gn?r.jsxs(ow,{type:"button",onClick:()=>Or(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(s1,{size:15}),r.jsx("span",{children:"Painel"}),b>0&&r.jsx("span",{className:"alert-pill",children:b})]}):r.jsxs(iw,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs($u,{children:[r.jsxs(Ru,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${ls.total} PCs`,children:[ft.total," PCs"]}),r.jsx(xa,{type:"button",onClick:()=>Or(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(gp,{size:14})})]})]}),r.jsxs(aw,{children:[r.jsxs(Zl,{$color:ue.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:ft.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(Zl,{$color:ue.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:ft.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(Zl,{$color:ue.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:ft.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(Zl,{$color:ue.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:ft.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(ft.offline24h>0||ft.totalPendingMessages>0||ft.idle>0)&&r.jsxs(nw,{children:[ft.offline24h>0&&r.jsxs(Cu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>D(z=>z==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(to,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:ft.offline24h})]})]}),ft.totalPendingMessages>0&&r.jsxs(Cu,{type:"button",$color:Sa,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>D(z=>z==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(ko,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:ft.totalPendingMessages})]})]}),ft.idle>0&&r.jsxs(Cu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>D(z=>z==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(Jh,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:ft.idle})]})]})]})]}),r.jsxs($u,{children:[r.jsxs(Ru,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Ae==null?void 0:Ae.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[Me&&r.jsxs(Iu,{type:"button",onClick:()=>{ze(null),Q("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(qh,{size:12}),r.jsx("span",{children:"Geral"})]}),yr&&Ae&&r.jsxs(Iu,{type:"button",onClick:()=>$n("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(hu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Ae==null?void 0:Ae.sectors)||[]).length===0?r.jsxs(Lm,{children:["Nenhum setor cadastrado."," ",yr&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(lw,{children:(br?Rn:[null]).map(z=>{const xe=[...z===null?(Ae==null?void 0:Ae.sectors)||[]:((Ae==null?void 0:Ae.sectors)||[]).filter(je=>Ir(je)===z)].sort((je,sn)=>pe(je.name||"").localeCompare(pe(sn.name||""),"pt-BR",{numeric:!0,sensitivity:"base"}));return r.jsxs(Xt.Fragment,{children:[z!==null&&r.jsxs("button",{type:"button",onClick:()=>{Te(z),ze(null),Q("ISO")},style:{border:"none",background:Number(de)===z?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(de)===z?ue.colors.brandPrimary:ue.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:z>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:z===1?"1º Andar (Térreo)":`${z}º Andar`}),r.jsxs("span",{children:[xe.length," salas"]})]}),xe.map(je=>{const sn=qt.filter(Bt=>Number(Bt.sector_id)===Number(je.id)),Dt=Me===je.id;return r.jsxs(cw,{$selected:Dt,onClick:()=>{Dt?(ze(null),Q("ISO")):(br&&Te(Ir(je)),ze(je.id),Q("SECTOR"))},title:`Filtrar e aproximar no setor ${pe(je.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:pe(je.name)}),r.jsx("div",{className:"s-code",children:je.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:sn.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(xa,{type:"button",title:`Entrar em ${pe(je.name)} (1ª pessoa)`,"aria-label":`Entrar em ${pe(je.name)} em primeira pessoa`,onClick:Bt=>{Bt.stopPropagation(),co(je)},children:r.jsx(Zh,{size:13})}),yr&&r.jsxs(r.Fragment,{children:[r.jsx(xa,{type:"button",title:`Editar setor ${pe(je.name)}`,"aria-label":`Editar setor ${pe(je.name)}`,onClick:Bt=>{Bt.stopPropagation(),$n("EDIT_SECTOR",je)},children:r.jsx(pc,{size:13})}),r.jsx(xa,{type:"button",$danger:!0,title:`Excluir setor ${pe(je.name)}`,"aria-label":`Excluir setor ${pe(je.name)}`,onClick:Bt=>{Bt.stopPropagation(),$n("DELETE_SECTOR",je)},children:r.jsx(mi,{size:13})})]})]})]})]},je.id)})]},`rail-fl-${z??"all"}`)})})]}),r.jsxs($u,{children:[r.jsxs(Ru,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[b," ",b===1?"ativo":"ativos"]})]}),$.length===0?r.jsx(Lm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):$.slice(0,5).map(z=>r.jsxs(dw,{type:"button",$severity:z.severity,$clickable:!!z.machine_id,onClick:()=>{z.machine_id&&(J(Number(z.machine_id)),Q("FOCUS"),vr())},title:z.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:pe(z.hostname||`PC #${z.machine_id}`)}),r.jsx("span",{className:"a-tag",children:z.metric_name==="INACTIVITY_24H"&&z.status!=="RESOLVED"?"Inativo >24h":z.status||z.severity})]}),r.jsx("div",{className:"a-msg",children:pe(z.message)}),r.jsxs("div",{className:"a-meta",children:[pe(z.unit_name||""),z.external_ticket_id?` · #${z.external_ticket_id}`:""]})]},z.id||z.incident_key))]})]})})(),!ro&&(P==null?void 0:P.machine)&&r.jsxs(Jv,{type:"button","data-drawer-reopen":"true",onClick:()=>vr(),title:`Abrir inspetor de ${pe(P.machine.hostname)}`,children:[r.jsx(_a,{size:14}),r.jsx("span",{children:pe(P.machine.hostname)})]})]}),r.jsxs(uw,{children:[r.jsxs(pw,{type:"button",$collapsed:mn,onClick:()=>ut(h=>!h),"aria-expanded":!mn,"aria-controls":"rmm-bottom-dock","aria-label":mn?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(fc,{size:13})}),r.jsx("span",{children:mn?`${qt.length} ${qt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(fw,{id:"rmm-bottom-dock",$collapsed:mn,"aria-hidden":mn,children:[r.jsxs(hw,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:pe((Ae==null?void 0:Ae.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[As.length," de ",qt.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(xp,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, usuário, IP ou setor",placeholder:"Filtrar hostname, usuário, IP...",value:Ot,onChange:h=>rs(h.target.value)})]})]}),As.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:ue.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),((Lo=e.user)==null?void 0:Lo.role)!=="DEMO"&&r.jsx("button",{type:"button",onClick:Is,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:ue.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),As.map(h=>{const $=ue.colors.status[h.health_status]||ue.colors.status.NORMAL,b=(ht==null?void 0:ht.id)===h.id,z=Math.min(100,Math.max(0,Number(h.cpu_usage_pct||0))),G=Math.min(100,Math.max(0,Number(h.ram_usage_pct||0))),xe=Math.min(100,Math.max(0,Number(h.disk_usage_pct||0))),je=Math.max(0,Math.floor(Number(h.idle_seconds||0))),sn=cp(h.agent_version,"2.3.0"),Dt=Au(h,xr),Bt=h.last_seen_at?Math.max(0,Math.floor((xr-new Date(h.last_seen_at).getTime())/1e3)):0,Ur=Dt.isInactive24h?`Inativo >24h (${di(Dt.seconds)})`:h.health_status==="OFFLINE"?`Desligado há ${di(Bt)}`:sn?`Ativo (${h.agent_version||"2.2.0"})`:je<180?`Em uso (${di(je)})`:`Ocioso há ${di(je)}`,Wr=Dt.isInactive24h?ue.colors.status.CRITICAL:h.health_status==="OFFLINE"?ue.colors.status.OFFLINE:je<180?ue.colors.status.NORMAL:ue.colors.status.WARNING,Ms=h.health_status==="NORMAL"?"Online":h.health_status==="WARNING"?"Atenção":h.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(mw,{type:"button",$selected:b,$inact:Dt.isInactive24h,$prnOk:!!h.spooler_running,onClick:()=>{J(h.id),dn(h),Q("FOCUS"),vr()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(Eu,{$color:$}),h.sector_code]}),r.jsx("span",{children:Ms})]}),r.jsxs("div",{className:"n-host",title:h.logged_user&&h.health_status!=="OFFLINE"?`${h.hostname} · ${h.logged_user}`:h.hostname,children:[r.jsx("span",{children:cn==="USER"&&h.health_status!=="OFFLINE"&&h.logged_user?h.logged_user:h.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(h.pending_messages_count||0)>0&&r.jsxs("span",{title:`${h.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Sa,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(ko,{size:10}),h.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:h.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(Xr,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",z.toFixed(0),"% · RAM ",G.toFixed(0),"% · ",h.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:Wr},children:[Dt.isInactive24h&&r.jsx(eo,{size:12}),r.jsx("span",{children:Ur})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${z.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${z}%`,background:ue.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${G.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${G}%`,background:ue.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${xe.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${xe}%`,background:ue.colors.status.OFFLINE}})})]})]},h.id)})]})]})]}),(!gn||ro&&P)&&r.jsx(Xv,{onClick:()=>{Or(!0),gr(!1)},"aria-hidden":"true"}),ro&&P&&r.jsx(_b,{token:e.token,diagnostics:P,units:m,chatMessages:A,taskCatalog:L,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:Ge,policySyncNonce:jt,remoteSyncNonce:Jt,energySyncNonce:qn,softwareSyncNonce:ur,healthThresholds:Kn,onManageMachinePolicies:h=>{hr("POLICIES"),mr(h||null),X("SETTINGS")},onOpenRemoteSettings:()=>{hr("REMOTE"),X("SETTINGS")},onOpenMachineAudit:((Ps=e.user)==null?void 0:Ps.role)==="ADMIN_N2"?h=>{h!=null&&h.id&&(dt({machineId:Number(h.id),hostname:h.hostname||"",ipAddress:h.ip_address||"",unitName:h.unit_name||"",sectorName:h.sector_name||"",nonce:Date.now()}),X("MONITORING"))}:null,onDispatchTask:cs,onLoadPrinters:gt,onRefreshTelemetryNow:((Ka=e.user)==null?void 0:Ka.role)==="DEMO"?null:nn,onUpdateMachineAgent:Un,onSendMessage:Br,onAckMessages:To,onUpdateLocation:ds,onDeleteMachine:Ci,onFocusCamera:()=>Q("FOCUS"),onClose:()=>gr(!1)})]}):r.jsx(Fv,{$lockScroll:F==="MESSAGES",children:r.jsxs(w.Suspense,{fallback:r.jsx(Dv,{children:"Carregando módulo..."}),children:[F==="NETWORK"&&r.jsx(Pv,{units:m,allMachines:Dr,networkDevices:Gt,energyByUnit:Lr,nowTimestamp:xr,socketConnected:he,onOpenUnitInMap:us,onOpenMachineChatInMap:_i,onRefreshFleet:()=>lt(e.token,y,ke)}),F==="MESSAGES"&&r.jsx(Mv,{token:e.token,currentUser:e.user,units:m,allMachines:C,alerts:U,nowTimestamp:xr,targetMachineRequest:k,latestMessageEvent:fe,latestAckEvent:ge,latestDeliveredEvent:me,latestTaskEvent:Ue,onOpenMachineInMap:rn,onRefreshUnits:()=>$e.getUnits(e.token).then(h=>x(h.units||[])).catch(()=>{})}),F==="INVENTORY"&&r.jsx(Iv,{token:e.token,units:m,allMachines:C,networkDevices:Gt,networkSyncNonce:Tt,softwareSyncNonce:ur,hardwareSyncNonce:Zr,initialTab:K,onConsumeInitialTab:()=>We(null),unseenHardwareCount:((Ri=e.user)==null?void 0:Ri.role)==="ADMIN_N2"?mt:0,onMarkHardwareChangesSeen:un,latestDiscoveryEvent:Yn,currentUser:e.user,latestAgentVersion:(ie==null?void 0:ie.latest_version)||"2.18.0-native-exe",onOpenMachineInMap:rn,onOpenUnitInMap:(h,$)=>{const b=m.find(z=>Number(z.id)===Number(h));b&&us(b),$&&Qn($)},onUpdateLocation:ds,onRevokeMachine:ao,onDeleteMachine:Ci,onRefreshFleet:()=>lt(e.token,y,ke)}),F==="MONITORING"&&r.jsx(Av,{token:e.token,units:m,allMachines:C,alerts:U,networkAlerts:hn,currentUser:e.user,latestAuditEvent:q,auditTargetRequest:no,onConsumeAuditTarget:()=>dt(null),energySyncNonce:qn,unseenAlertsCount:le,onMarkAlertsSeen:Ke,onOpenMachineInMap:rn,onOpenEnergySettings:()=>{fr("TARIFF"),hr("ENERGY"),X("SETTINGS")},onOpenPowerSchedules:()=>{fr("SHUTDOWN"),hr("ENERGY"),X("SETTINGS")},onRefreshFleet:()=>lt(e.token,y,ke)}),F==="SETTINGS"&&r.jsx(Tv,{token:e.token,currentUser:e.user,units:m,allMachines:C,agentInfo:ie,onDownloadAgent:((Ii=e.user)==null?void 0:Ii.role)==="DEMO"?null:Is,onRevokeMachine:ao,initialSection:ts,energyInitialSubTab:zr,policySyncNonce:jt,remoteSyncNonce:Jt,powerSyncNonce:Tr,policyTargetMachine:jn,onClearPolicyTarget:()=>mr(null),healthThresholds:Kn,onHealthThresholdsUpdated:h=>{h&&pr(h),lt(e.token,y,ke)}})]})}),r.jsxs(qv,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(ga,{type:"button",$active:F==="NETWORK",onClick:()=>{V(!1),X("NETWORK")},children:[r.jsx(gi,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(ga,{type:"button",$active:F==="MAP",onClick:()=>{V(!1),X("MAP")},children:[r.jsx(mu,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(ga,{type:"button",$active:F==="MESSAGES",$badgeTone:"msg",onClick:()=>{V(!1),X("MESSAGES")},children:[r.jsx(ko,{size:18}),r.jsx("span",{children:"Mensagens"}),ot>0&&r.jsx("span",{className:"b-badge",children:ot>99?"99+":ot})]}),r.jsxs(ga,{type:"button",$active:F==="INVENTORY",onClick:()=>{V(!1),X("INVENTORY")},children:[r.jsx(gu,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(ga,{type:"button",$active:F==="MONITORING"||F==="SETTINGS"||Fn,onClick:()=>V(h=>!h),children:[r.jsx(em,{size:18}),r.jsx("span",{children:"Mais"}),le>0&&r.jsx("span",{className:"b-badge",children:le>99?"99+":le})]})]}),Fn&&r.jsx(Vv,{"data-mobile-nav-backdrop":"true",onClick:()=>V(!1),children:r.jsxs(Gv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:h=>h.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(zm,{children:[r.jsx(yc,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:ue.colors.textSecondary},children:he?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(ma,{type:"button",$iconOnly:!0,onClick:()=>V(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(Rr,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:Mm(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:Qu(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[Pm[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(Er,{type:"button",$active:F==="NETWORK",onClick:()=>{X("NETWORK"),V(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(gi,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(Er,{type:"button",$active:F==="MAP",onClick:()=>{X("MAP"),V(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(mu,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(Er,{type:"button",$active:F==="MESSAGES",onClick:()=>{X("MESSAGES"),V(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(ko,{size:17}),r.jsx("span",{children:"Mensagens"})]}),ot>0&&r.jsx("span",{className:"item-badge msg",children:ot})]}),r.jsx(Er,{type:"button",$active:F==="INVENTORY",onClick:()=>{X("INVENTORY"),V(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(gu,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(Er,{type:"button",$active:F==="MONITORING",onClick:()=>{X("MONITORING"),V(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Qh,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),le>0&&r.jsx("span",{className:"item-badge",children:le})]}),r.jsx(Er,{type:"button",$active:F==="SETTINGS",onClick:()=>{X("SETTINGS"),V(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Xh,{size:17}),r.jsx("span",{children:"Configurações"})]})}),yr&&F==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(Er,{type:"button",onClick:()=>{V(!1),$n("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(hu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Ae&&r.jsx(Er,{type:"button",onClick:()=>{V(!1),$n("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(pc,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[((Ai=e.user)==null?void 0:Ai.role)!=="DEMO"&&r.jsx(Er,{type:"button",onClick:()=>{V(!1),Is()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Kh,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((Ti=e.user)==null?void 0:Ti.role)==="ADMIN_N2"&&r.jsx(Er,{type:"button",onClick:()=>{V(!1),p({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Yu,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(Er,{type:"button",$danger:!0,onClick:()=>{V(!1),Bn("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Yh,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(_v,{isOpen:Jn.isOpen,initialMode:Jn.mode,units:m,activeUnit:Ae,targetSector:Jn.targetSector,machines:qt,onClose:oo,onCreateUnit:Ic,onUpdateUnit:Ac,onDeleteUnit:Pc,onCreateSector:Mc,onUpdateSector:Pa,onDeleteSector:zc,onApplyCorporateTemplate:((Pi=e.user)==null?void 0:Pi.role)==="ADMIN_N2"?Tc:null,onReorganizeUnitLayout:((ps=e.user)==null?void 0:ps.role)==="ADMIN_N2"?Ta:null,defaultFloorLevel:de!=="ALL"?Number(de):1}),On&&F==="MAP"&&r.jsx(Jb,{token:e.token,deviceId:On,currentUser:e.user,syncNonce:Tt,onClose:()=>Qn(null),onDeletedDevice:()=>{Qn(null),lt(e.token,y,ke)},onUpdatedDevice:()=>lt(e.token,y,ke),onOpenProbeMachine:h=>{Qn(null);const $=C.find(b=>Number(b.id)===Number(h));$&&rn($)}}),u.open&&r.jsx(gw,{onClick:()=>!u.busy&&p({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(xw,{onClick:h=>h.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[ls.total," estação(ões)"]})," cadastradas no painel."]}),u.resultMsg&&r.jsx("div",{className:"modal-result",children:u.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(bw,{type:"button",disabled:u.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:u.resultMsg?"Fechar":"Cancelar"}),!u.resultMsg&&r.jsx(yw,{type:"button",disabled:u.busy,onClick:Ts,children:u.busy?"Enviando...":"Confirmar atualização"})]})]})}),((Ya=e.user)==null?void 0:Ya.role)==="ADMIN_N2"&&at&&r.jsxs(vw,{role:"status","aria-live":"polite",$downgrade:!!at.has_downgrade,children:[r.jsxs("div",{className:"toast-head",children:[r.jsxs("span",{className:"toast-badge",children:[r.jsx(eo,{size:13}),at.has_downgrade?"REDUÇÃO / REMOÇÃO DE HARDWARE":"ALTERAÇÃO DE HARDWARE"]}),r.jsx("span",{className:"toast-host",children:at.hostname||`PC #${at.machine_id||""}`})]}),r.jsx("div",{className:"toast-msg",children:at.summary||"Alteração física de hardware detectada pela telemetria."}),r.jsxs("div",{className:"toast-actions",children:[r.jsx("button",{type:"button",className:"toast-btn",onClick:()=>Es(null),children:"Fechar"}),r.jsx("button",{type:"button",className:"toast-btn primary",onClick:()=>{We("CHANGES"),X("INVENTORY"),Es(null)},children:"Ver alterações"})]})]})]})}class jw extends Xt.Component{constructor(i){super(i);yh(this,"handleReload",()=>{window.location.reload()});this.state={hasError:!1,isChunkError:!1,errorMessage:""}}static getDerivedStateFromError(i){return{hasError:!0,isChunkError:Hu(i),errorMessage:String((i==null?void 0:i.message)||i||"")}}componentDidCatch(i){Hu(i)&&dp()}render(){if(!this.state.hasError)return this.props.children;const{isChunkError:i,errorMessage:l}=this.state;return r.jsx("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#F6F7F5",padding:"24px",fontFamily:"'IBM Plex Sans', system-ui, -apple-system, sans-serif",color:"#1E2420"},children:r.jsxs("div",{style:{width:"100%",maxWidth:"460px",background:"#FFFFFF",border:"1px solid rgba(30, 36, 32, 0.12)",borderRadius:"14px",padding:"28px",boxShadow:"0 12px 32px rgba(17, 24, 20, 0.08)"},children:[r.jsx("div",{style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"4px 10px",borderRadius:"999px",background:"rgba(45, 106, 79, 0.1)",color:"#2D6A4F",fontSize:"0.75rem",fontWeight:600,marginBottom:"14px"},children:"Pulso RMM · Atualização do Painel"}),r.jsx("h1",{style:{margin:"0 0 10px",fontSize:"1.2rem",fontWeight:700,color:"#1E2420"},children:i?"Nova versão do painel disponível":"Não foi possível renderizar esta tela"}),r.jsx("p",{style:{margin:"0 0 18px",fontSize:"0.9rem",lineHeight:1.55,color:"#526056"},children:i?"O servidor recebeu uma atualização enquanto esta aba estava aberta. Recarregue o painel para baixar os arquivos mais recentes.":"Ocorreu uma falha inesperada ao carregar este módulo. Clique abaixo para recarregar o painel com segurança."}),!i&&l&&r.jsx("div",{style:{marginBottom:"18px",padding:"10px 12px",borderRadius:"8px",background:"#F6F7F5",border:"1px solid rgba(30, 36, 32, 0.09)",fontFamily:"'IBM Plex Mono', monospace",fontSize:"0.76rem",color:"#526056",wordBreak:"break-word"},children:l}),r.jsx("button",{type:"button",onClick:this.handleReload,style:{width:"100%",padding:"11px 16px",border:"none",borderRadius:"8px",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.9rem",fontWeight:600,cursor:"pointer"},children:"Recarregar painel"})]})})}}iy();Vx.createRoot(document.getElementById("root")).render(r.jsx(Xt.StrictMode,{children:r.jsx(jw,{children:r.jsx(ww,{})})}));export{rm as $,$e as A,Sc as B,xp as C,Pg as D,bm as E,Cv as F,bc as G,Rg as H,Jh as I,Xh as J,hu as K,vm as L,Sa as M,Eb as N,wc as O,Jb as P,Rr as Q,Xt as R,Pw as S,ar as T,xi as U,fi as V,Ev as W,O1 as X,Co as Y,cp as Z,M1 as _,hc as a,Xr as a0,Kh as a1,_w as a2,n1 as a3,fc as a4,Ku as a5,a1 as a6,pi as a7,pc as a8,vc as a9,t1 as aA,yu as aB,Ig as aC,mi as aa,Xl as ab,gi as ac,_a as ad,yp as ae,gu as af,Cw as ag,Cg as ah,ia as ai,e1 as aj,Ew as ak,i1 as al,kw as am,$g as an,gp as ao,L1 as ap,yc as aq,Rt as ar,$w as as,Rw as at,Iw as au,Aw as av,ue as aw,mu as ax,Tw as ay,d1 as az,Ir as b,zw as c,Tg as d,ko as e,pe as f,Mg as g,N as h,Mw as i,r as j,l1 as k,eo as l,to as m,ks as n,c1 as o,li as p,Lg as q,w as r,Ow as s,Zh as t,qh as u,Lw as v,z1 as w,Vx as x,Zu as y,zx as z};
