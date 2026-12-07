const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-BKSPq098.js","assets/assetLoader-BIX-Y1xu.js","assets/ModelShowcase-DN82qBJ6.js"])))=>i.map(i=>d[i]);
(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const h of p.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function a(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=a(d);fetch(d.href,p)}})();function Gg(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Rc={exports:{}},Hs={},Tc={exports:{}},Fe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var up;function qg(){if(up)return Fe;up=1;var t=Symbol.for("react.element"),o=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),h=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),L=Symbol.for("react.memo"),M=Symbol.for("react.lazy"),z=Symbol.iterator;function O(b){return b===null||typeof b!="object"?null:(b=z&&b[z]||b["@@iterator"],typeof b=="function"?b:null)}var ee={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},te=Object.assign,Z={};function P(b,A,xe){this.props=b,this.context=A,this.refs=Z,this.updater=xe||ee}P.prototype.isReactComponent={},P.prototype.setState=function(b,A){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,A,"setState")},P.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function U(){}U.prototype=P.prototype;function S(b,A,xe){this.props=b,this.context=A,this.refs=Z,this.updater=xe||ee}var E=S.prototype=new U;E.constructor=S,te(E,P.prototype),E.isPureReactComponent=!0;var ne=Array.isArray,q=Object.prototype.hasOwnProperty,ie={current:null},X={key:!0,ref:!0,__self:!0,__source:!0};function be(b,A,xe){var oe,ke={},le=null,ae=null;if(A!=null)for(oe in A.ref!==void 0&&(ae=A.ref),A.key!==void 0&&(le=""+A.key),A)q.call(A,oe)&&!X.hasOwnProperty(oe)&&(ke[oe]=A[oe]);var pe=arguments.length-2;if(pe===1)ke.children=xe;else if(1<pe){for(var se=Array(pe),Me=0;Me<pe;Me++)se[Me]=arguments[Me+2];ke.children=se}if(b&&b.defaultProps)for(oe in pe=b.defaultProps,pe)ke[oe]===void 0&&(ke[oe]=pe[oe]);return{$$typeof:t,type:b,key:le,ref:ae,props:ke,_owner:ie.current}}function $(b,A){return{$$typeof:t,type:b.type,key:A,ref:b.ref,props:b.props,_owner:b._owner}}function ze(b){return typeof b=="object"&&b!==null&&b.$$typeof===t}function Ie(b){var A={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(xe){return A[xe]})}var fe=/\/+/g;function K(b,A){return typeof b=="object"&&b!==null&&b.key!=null?Ie(""+b.key):A.toString(36)}function Le(b,A,xe,oe,ke){var le=typeof b;(le==="undefined"||le==="boolean")&&(b=null);var ae=!1;if(b===null)ae=!0;else switch(le){case"string":case"number":ae=!0;break;case"object":switch(b.$$typeof){case t:case o:ae=!0}}if(ae)return ae=b,ke=ke(ae),b=oe===""?"."+K(ae,0):oe,ne(ke)?(xe="",b!=null&&(xe=b.replace(fe,"$&/")+"/"),Le(ke,A,xe,"",function(Me){return Me})):ke!=null&&(ze(ke)&&(ke=$(ke,xe+(!ke.key||ae&&ae.key===ke.key?"":(""+ke.key).replace(fe,"$&/")+"/")+b)),A.push(ke)),1;if(ae=0,oe=oe===""?".":oe+":",ne(b))for(var pe=0;pe<b.length;pe++){le=b[pe];var se=oe+K(le,pe);ae+=Le(le,A,xe,se,ke)}else if(se=O(b),typeof se=="function")for(b=se.call(b),pe=0;!(le=b.next()).done;)le=le.value,se=oe+K(le,pe++),ae+=Le(le,A,xe,se,ke);else if(le==="object")throw A=String(b),Error("Objects are not valid as a React child (found: "+(A==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":A)+"). If you meant to render a collection of children, use an array instead.");return ae}function $e(b,A,xe){if(b==null)return b;var oe=[],ke=0;return Le(b,oe,"","",function(le){return A.call(xe,le,ke++)}),oe}function Oe(b){if(b._status===-1){var A=b._result;A=A(),A.then(function(xe){(b._status===0||b._status===-1)&&(b._status=1,b._result=xe)},function(xe){(b._status===0||b._status===-1)&&(b._status=2,b._result=xe)}),b._status===-1&&(b._status=0,b._result=A)}if(b._status===1)return b._result.default;throw b._result}var Se={current:null},_={transition:null},T={ReactCurrentDispatcher:Se,ReactCurrentBatchConfig:_,ReactCurrentOwner:ie};function V(){throw Error("act(...) is not supported in production builds of React.")}return Fe.Children={map:$e,forEach:function(b,A,xe){$e(b,function(){A.apply(this,arguments)},xe)},count:function(b){var A=0;return $e(b,function(){A++}),A},toArray:function(b){return $e(b,function(A){return A})||[]},only:function(b){if(!ze(b))throw Error("React.Children.only expected to receive a single React element child.");return b}},Fe.Component=P,Fe.Fragment=a,Fe.Profiler=d,Fe.PureComponent=S,Fe.StrictMode=l,Fe.Suspense=y,Fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=T,Fe.act=V,Fe.cloneElement=function(b,A,xe){if(b==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+b+".");var oe=te({},b.props),ke=b.key,le=b.ref,ae=b._owner;if(A!=null){if(A.ref!==void 0&&(le=A.ref,ae=ie.current),A.key!==void 0&&(ke=""+A.key),b.type&&b.type.defaultProps)var pe=b.type.defaultProps;for(se in A)q.call(A,se)&&!X.hasOwnProperty(se)&&(oe[se]=A[se]===void 0&&pe!==void 0?pe[se]:A[se])}var se=arguments.length-2;if(se===1)oe.children=xe;else if(1<se){pe=Array(se);for(var Me=0;Me<se;Me++)pe[Me]=arguments[Me+2];oe.children=pe}return{$$typeof:t,type:b.type,key:ke,ref:le,props:oe,_owner:ae}},Fe.createContext=function(b){return b={$$typeof:h,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},b.Provider={$$typeof:p,_context:b},b.Consumer=b},Fe.createElement=be,Fe.createFactory=function(b){var A=be.bind(null,b);return A.type=b,A},Fe.createRef=function(){return{current:null}},Fe.forwardRef=function(b){return{$$typeof:x,render:b}},Fe.isValidElement=ze,Fe.lazy=function(b){return{$$typeof:M,_payload:{_status:-1,_result:b},_init:Oe}},Fe.memo=function(b,A){return{$$typeof:L,type:b,compare:A===void 0?null:A}},Fe.startTransition=function(b){var A=_.transition;_.transition={};try{b()}finally{_.transition=A}},Fe.unstable_act=V,Fe.useCallback=function(b,A){return Se.current.useCallback(b,A)},Fe.useContext=function(b){return Se.current.useContext(b)},Fe.useDebugValue=function(){},Fe.useDeferredValue=function(b){return Se.current.useDeferredValue(b)},Fe.useEffect=function(b,A){return Se.current.useEffect(b,A)},Fe.useId=function(){return Se.current.useId()},Fe.useImperativeHandle=function(b,A,xe){return Se.current.useImperativeHandle(b,A,xe)},Fe.useInsertionEffect=function(b,A){return Se.current.useInsertionEffect(b,A)},Fe.useLayoutEffect=function(b,A){return Se.current.useLayoutEffect(b,A)},Fe.useMemo=function(b,A){return Se.current.useMemo(b,A)},Fe.useReducer=function(b,A,xe){return Se.current.useReducer(b,A,xe)},Fe.useRef=function(b){return Se.current.useRef(b)},Fe.useState=function(b){return Se.current.useState(b)},Fe.useSyncExternalStore=function(b,A,xe){return Se.current.useSyncExternalStore(b,A,xe)},Fe.useTransition=function(){return Se.current.useTransition()},Fe.version="18.3.1",Fe}var dp;function Iu(){return dp||(dp=1,Tc.exports=qg()),Tc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fp;function Yg(){if(fp)return Hs;fp=1;var t=Iu(),o=Symbol.for("react.element"),a=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function h(x,y,L){var M,z={},O=null,ee=null;L!==void 0&&(O=""+L),y.key!==void 0&&(O=""+y.key),y.ref!==void 0&&(ee=y.ref);for(M in y)l.call(y,M)&&!p.hasOwnProperty(M)&&(z[M]=y[M]);if(x&&x.defaultProps)for(M in y=x.defaultProps,y)z[M]===void 0&&(z[M]=y[M]);return{$$typeof:o,type:x,key:O,ref:ee,props:z,_owner:d.current}}return Hs.Fragment=a,Hs.jsx=h,Hs.jsxs=h,Hs}var pp;function Kg(){return pp||(pp=1,Rc.exports=Yg()),Rc.exports}var s=Kg(),k=Iu();const Pt=Gg(k);var pa={},Ac={exports:{}},cn={},Mc={exports:{}},Lc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hp;function Qg(){return hp||(hp=1,(function(t){function o(_,T){var V=_.length;_.push(T);e:for(;0<V;){var b=V-1>>>1,A=_[b];if(0<d(A,T))_[b]=T,_[V]=A,V=b;else break e}}function a(_){return _.length===0?null:_[0]}function l(_){if(_.length===0)return null;var T=_[0],V=_.pop();if(V!==T){_[0]=V;e:for(var b=0,A=_.length,xe=A>>>1;b<xe;){var oe=2*(b+1)-1,ke=_[oe],le=oe+1,ae=_[le];if(0>d(ke,V))le<A&&0>d(ae,ke)?(_[b]=ae,_[le]=V,b=le):(_[b]=ke,_[oe]=V,b=oe);else if(le<A&&0>d(ae,V))_[b]=ae,_[le]=V,b=le;else break e}}return T}function d(_,T){var V=_.sortIndex-T.sortIndex;return V!==0?V:_.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;t.unstable_now=function(){return p.now()}}else{var h=Date,x=h.now();t.unstable_now=function(){return h.now()-x}}var y=[],L=[],M=1,z=null,O=3,ee=!1,te=!1,Z=!1,P=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,S=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function E(_){for(var T=a(L);T!==null;){if(T.callback===null)l(L);else if(T.startTime<=_)l(L),T.sortIndex=T.expirationTime,o(y,T);else break;T=a(L)}}function ne(_){if(Z=!1,E(_),!te)if(a(y)!==null)te=!0,Oe(q);else{var T=a(L);T!==null&&Se(ne,T.startTime-_)}}function q(_,T){te=!1,Z&&(Z=!1,U(be),be=-1),ee=!0;var V=O;try{for(E(T),z=a(y);z!==null&&(!(z.expirationTime>T)||_&&!Ie());){var b=z.callback;if(typeof b=="function"){z.callback=null,O=z.priorityLevel;var A=b(z.expirationTime<=T);T=t.unstable_now(),typeof A=="function"?z.callback=A:z===a(y)&&l(y),E(T)}else l(y);z=a(y)}if(z!==null)var xe=!0;else{var oe=a(L);oe!==null&&Se(ne,oe.startTime-T),xe=!1}return xe}finally{z=null,O=V,ee=!1}}var ie=!1,X=null,be=-1,$=5,ze=-1;function Ie(){return!(t.unstable_now()-ze<$)}function fe(){if(X!==null){var _=t.unstable_now();ze=_;var T=!0;try{T=X(!0,_)}finally{T?K():(ie=!1,X=null)}}else ie=!1}var K;if(typeof S=="function")K=function(){S(fe)};else if(typeof MessageChannel<"u"){var Le=new MessageChannel,$e=Le.port2;Le.port1.onmessage=fe,K=function(){$e.postMessage(null)}}else K=function(){P(fe,0)};function Oe(_){X=_,ie||(ie=!0,K())}function Se(_,T){be=P(function(){_(t.unstable_now())},T)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(_){_.callback=null},t.unstable_continueExecution=function(){te||ee||(te=!0,Oe(q))},t.unstable_forceFrameRate=function(_){0>_||125<_?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<_?Math.floor(1e3/_):5},t.unstable_getCurrentPriorityLevel=function(){return O},t.unstable_getFirstCallbackNode=function(){return a(y)},t.unstable_next=function(_){switch(O){case 1:case 2:case 3:var T=3;break;default:T=O}var V=O;O=T;try{return _()}finally{O=V}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(_,T){switch(_){case 1:case 2:case 3:case 4:case 5:break;default:_=3}var V=O;O=_;try{return T()}finally{O=V}},t.unstable_scheduleCallback=function(_,T,V){var b=t.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?b+V:b):V=b,_){case 1:var A=-1;break;case 2:A=250;break;case 5:A=1073741823;break;case 4:A=1e4;break;default:A=5e3}return A=V+A,_={id:M++,callback:T,priorityLevel:_,startTime:V,expirationTime:A,sortIndex:-1},V>b?(_.sortIndex=V,o(L,_),a(y)===null&&_===a(L)&&(Z?(U(be),be=-1):Z=!0,Se(ne,V-b))):(_.sortIndex=A,o(y,_),te||ee||(te=!0,Oe(q))),_},t.unstable_shouldYield=Ie,t.unstable_wrapCallback=function(_){var T=O;return function(){var V=O;O=T;try{return _.apply(this,arguments)}finally{O=V}}}})(Lc)),Lc}var mp;function Xg(){return mp||(mp=1,Mc.exports=Qg()),Mc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gp;function Jg(){if(gp)return cn;gp=1;var t=Iu(),o=Xg();function a(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function p(e,n){h(e,n),h(e+"Capture",n)}function h(e,n){for(d[e]=n,e=0;e<n.length;e++)l.add(n[e])}var x=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),y=Object.prototype.hasOwnProperty,L=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,M={},z={};function O(e){return y.call(z,e)?!0:y.call(M,e)?!1:L.test(e)?z[e]=!0:(M[e]=!0,!1)}function ee(e,n,r,i){if(r!==null&&r.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return i?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function te(e,n,r,i){if(n===null||typeof n>"u"||ee(e,n,r,i))return!0;if(i)return!1;if(r!==null)switch(r.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Z(e,n,r,i,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=i,this.attributeNamespace=c,this.mustUseProperty=r,this.propertyName=e,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var P={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){P[e]=new Z(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];P[n]=new Z(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){P[e]=new Z(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){P[e]=new Z(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){P[e]=new Z(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){P[e]=new Z(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){P[e]=new Z(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){P[e]=new Z(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){P[e]=new Z(e,5,!1,e.toLowerCase(),null,!1,!1)});var U=/[\-:]([a-z])/g;function S(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(U,S);P[n]=new Z(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(U,S);P[n]=new Z(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(U,S);P[n]=new Z(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){P[e]=new Z(e,1,!1,e.toLowerCase(),null,!1,!1)}),P.xlinkHref=new Z("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){P[e]=new Z(e,1,!1,e.toLowerCase(),null,!0,!0)});function E(e,n,r,i){var c=P.hasOwnProperty(n)?P[n]:null;(c!==null?c.type!==0:i||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(te(n,r,c,i)&&(r=null),i||c===null?O(n)&&(r===null?e.removeAttribute(n):e.setAttribute(n,""+r)):c.mustUseProperty?e[c.propertyName]=r===null?c.type===3?!1:"":r:(n=c.attributeName,i=c.attributeNamespace,r===null?e.removeAttribute(n):(c=c.type,r=c===3||c===4&&r===!0?"":""+r,i?e.setAttributeNS(i,n,r):e.setAttribute(n,r))))}var ne=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,q=Symbol.for("react.element"),ie=Symbol.for("react.portal"),X=Symbol.for("react.fragment"),be=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),ze=Symbol.for("react.provider"),Ie=Symbol.for("react.context"),fe=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),Le=Symbol.for("react.suspense_list"),$e=Symbol.for("react.memo"),Oe=Symbol.for("react.lazy"),Se=Symbol.for("react.offscreen"),_=Symbol.iterator;function T(e){return e===null||typeof e!="object"?null:(e=_&&e[_]||e["@@iterator"],typeof e=="function"?e:null)}var V=Object.assign,b;function A(e){if(b===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);b=n&&n[1]||""}return`
`+b+e}var xe=!1;function oe(e,n){if(!e||xe)return"";xe=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(R){var i=R}Reflect.construct(e,[],n)}else{try{n.call()}catch(R){i=R}e.call(n.prototype)}else{try{throw Error()}catch(R){i=R}e()}}catch(R){if(R&&i&&typeof R.stack=="string"){for(var c=R.stack.split(`
`),u=i.stack.split(`
`),f=c.length-1,m=u.length-1;1<=f&&0<=m&&c[f]!==u[m];)m--;for(;1<=f&&0<=m;f--,m--)if(c[f]!==u[m]){if(f!==1||m!==1)do if(f--,m--,0>m||c[f]!==u[m]){var v=`
`+c[f].replace(" at new "," at ");return e.displayName&&v.includes("<anonymous>")&&(v=v.replace("<anonymous>",e.displayName)),v}while(1<=f&&0<=m);break}}}finally{xe=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?A(e):""}function ke(e){switch(e.tag){case 5:return A(e.type);case 16:return A("Lazy");case 13:return A("Suspense");case 19:return A("SuspenseList");case 0:case 2:case 15:return e=oe(e.type,!1),e;case 11:return e=oe(e.type.render,!1),e;case 1:return e=oe(e.type,!0),e;default:return""}}function le(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case X:return"Fragment";case ie:return"Portal";case $:return"Profiler";case be:return"StrictMode";case K:return"Suspense";case Le:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Ie:return(e.displayName||"Context")+".Consumer";case ze:return(e._context.displayName||"Context")+".Provider";case fe:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $e:return n=e.displayName||null,n!==null?n:le(e.type)||"Memo";case Oe:n=e._payload,e=e._init;try{return le(e(n))}catch{}}return null}function ae(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return le(n);case 8:return n===be?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function pe(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function se(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Me(e){var n=se(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),i=""+e[n];if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){i=""+f,u.call(this,f)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(f){i=""+f},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function jt(e){e._valueTracker||(e._valueTracker=Me(e))}function at(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),i="";return e&&(i=se(e)?e.checked?"true":"false":e.value),e=i,e!==r?(n.setValue(e),!0):!1}function mt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function yt(e,n){var r=n.checked;return V({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function gt(e,n){var r=n.defaultValue==null?"":n.defaultValue,i=n.checked!=null?n.checked:n.defaultChecked;r=pe(n.value!=null?n.value:r),e._wrapperState={initialChecked:i,initialValue:r,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function bt(e,n){n=n.checked,n!=null&&E(e,"checked",n,!1)}function Mn(e,n){bt(e,n);var r=pe(n.value),i=n.type;if(r!=null)i==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(i==="submit"||i==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Ot(e,n.type,r):n.hasOwnProperty("defaultValue")&&Ot(e,n.type,pe(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function un(e,n,r){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var i=n.type;if(!(i!=="submit"&&i!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,r||n===e.value||(e.value=n),e.defaultValue=n}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function Ot(e,n,r){(n!=="number"||mt(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var It=Array.isArray;function Ft(e,n,r,i){if(e=e.options,n){n={};for(var c=0;c<r.length;c++)n["$"+r[c]]=!0;for(r=0;r<e.length;r++)c=n.hasOwnProperty("$"+e[r].value),e[r].selected!==c&&(e[r].selected=c),c&&i&&(e[r].defaultSelected=!0)}else{for(r=""+pe(r),n=null,c=0;c<e.length;c++){if(e[c].value===r){e[c].selected=!0,i&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function dn(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(a(91));return V({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function tt(e,n){var r=n.value;if(r==null){if(r=n.children,n=n.defaultValue,r!=null){if(n!=null)throw Error(a(92));if(It(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}n==null&&(n=""),r=n}e._wrapperState={initialValue:pe(r)}}function Vt(e,n){var r=pe(n.value),i=pe(n.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),n.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),i!=null&&(e.defaultValue=""+i)}function Q(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function fn(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Qt(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?fn(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Sn,ct=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,r,i,c){MSApp.execUnsafeLocalFunction(function(){return e(n,r,i,c)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Sn=Sn||document.createElement("div"),Sn.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Sn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function et(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var pt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},pn=["Webkit","ms","Moz","O"];Object.keys(pt).forEach(function(e){pn.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),pt[n]=pt[e]})});function hn(e,n,r){return n==null||typeof n=="boolean"||n===""?"":r||typeof n!="number"||n===0||pt.hasOwnProperty(e)&&pt[e]?(""+n).trim():n+"px"}function vt(e,n){e=e.style;for(var r in n)if(n.hasOwnProperty(r)){var i=r.indexOf("--")===0,c=hn(r,n[r],i);r==="float"&&(r="cssFloat"),i?e.setProperty(r,c):e[r]=c}}var Wt=V({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function kn(e,n){if(n){if(Wt[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(a(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(a(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(a(61))}if(n.style!=null&&typeof n.style!="object")throw Error(a(62))}}function Dt(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ln=null;function En(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var H=null,Ue=null,$t=null;function zn(e){if(e=Ns(e)){if(typeof H!="function")throw Error(a(280));var n=e.stateNode;n&&(n=_i(n),H(e.stateNode,e.type,n))}}function Pn(e){Ue?$t?$t.push(e):$t=[e]:Ue=e}function Kn(){if(Ue){var e=Ue,n=$t;if($t=Ue=null,zn(e),n)for(e=0;e<n.length;e++)zn(n[e])}}function kr(e,n){return e(n)}function ho(){}var Qn=!1;function mn(e,n,r){if(Qn)return e(n,r);Qn=!0;try{return kr(e,n,r)}finally{Qn=!1,(Ue!==null||$t!==null)&&(ho(),Kn())}}function ar(e,n){var r=e.stateNode;if(r===null)return null;var i=_i(r);if(i===null)return null;r=i[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,n,typeof r));return r}var Er=!1;if(x)try{var Qe={};Object.defineProperty(Qe,"passive",{get:function(){Er=!0}}),window.addEventListener("test",Qe,Qe),window.removeEventListener("test",Qe,Qe)}catch{Er=!1}function Rt(e,n,r,i,c,u,f,m,v){var R=Array.prototype.slice.call(arguments,3);try{n.apply(r,R)}catch(G){this.onError(G)}}var Ee=!1,Xt=null,On=!1,D=null,de={onError:function(e){Ee=!0,Xt=e}};function Re(e,n,r,i,c,u,f,m,v){Ee=!1,Xt=null,Rt.apply(de,arguments)}function He(e,n,r,i,c,u,f,m,v){if(Re.apply(this,arguments),Ee){if(Ee){var R=Xt;Ee=!1,Xt=null}else throw Error(a(198));On||(On=!0,D=R)}}function Xe(e){var n=e,r=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(r=n.return),e=n.return;while(e)}return n.tag===3?r:null}function wt(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Tt(e){if(Xe(e)!==e)throw Error(a(188))}function De(e){var n=e.alternate;if(!n){if(n=Xe(e),n===null)throw Error(a(188));return n!==e?null:e}for(var r=e,i=n;;){var c=r.return;if(c===null)break;var u=c.alternate;if(u===null){if(i=c.return,i!==null){r=i;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===r)return Tt(c),e;if(u===i)return Tt(c),n;u=u.sibling}throw Error(a(188))}if(r.return!==i.return)r=c,i=u;else{for(var f=!1,m=c.child;m;){if(m===r){f=!0,r=c,i=u;break}if(m===i){f=!0,i=c,r=u;break}m=m.sibling}if(!f){for(m=u.child;m;){if(m===r){f=!0,r=u,i=c;break}if(m===i){f=!0,i=u,r=c;break}m=m.sibling}if(!f)throw Error(a(189))}}if(r.alternate!==i)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:n}function Bt(e){return e=De(e),e!==null?Je(e):null}function Je(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Je(e);if(n!==null)return n;e=e.sibling}return null}var gn=o.unstable_scheduleCallback,Xn=o.unstable_cancelCallback,lr=o.unstable_shouldYield,nt=o.unstable_requestPaint,Be=o.unstable_now,mo=o.unstable_getCurrentPriorityLevel,cr=o.unstable_ImmediatePriority,ur=o.unstable_UserBlockingPriority,Jn=o.unstable_NormalPriority,cs=o.unstable_LowPriority,di=o.unstable_IdlePriority,go=null,jn=null;function Ja(e){if(jn&&typeof jn.onCommitFiberRoot=="function")try{jn.onCommitFiberRoot(go,e,void 0,(e.current.flags&128)===128)}catch{}}var Jt=Math.clz32?Math.clz32:el,xo=Math.log,Za=Math.LN2;function el(e){return e>>>=0,e===0?32:31-(xo(e)/Za|0)|0}var yo=64,bo=4194304;function jr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Wr(e,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,c=e.suspendedLanes,u=e.pingedLanes,f=r&268435455;if(f!==0){var m=f&~c;m!==0?i=jr(m):(u&=f,u!==0&&(i=jr(u)))}else f=r&~c,f!==0?i=jr(f):u!==0&&(i=jr(u));if(i===0)return 0;if(n!==0&&n!==i&&(n&c)===0&&(c=i&-i,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((i&4)!==0&&(i|=r&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=i;0<n;)r=31-Jt(n),c=1<<r,i|=e[r],n&=~c;return i}function fi(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function tl(e,n){for(var r=e.suspendedLanes,i=e.pingedLanes,c=e.expirationTimes,u=e.pendingLanes;0<u;){var f=31-Jt(u),m=1<<f,v=c[f];v===-1?((m&r)===0||(m&i)!==0)&&(c[f]=fi(m,n)):v<=n&&(e.expiredLanes|=m),u&=~m}}function vo(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function pi(){var e=yo;return yo<<=1,(yo&4194240)===0&&(yo=64),e}function us(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function Gr(e,n,r){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Jt(n),e[n]=r}function nl(e,n){var r=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var i=e.eventTimes;for(e=e.expirationTimes;0<r;){var c=31-Jt(r),u=1<<c;n[c]=0,i[c]=-1,e[c]=-1,r&=~u}}function wo(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var i=31-Jt(r),c=1<<i;c&n|e[i]&n&&(e[i]|=n),r&=~c}}var qe=0;function ds(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var fs,So,ps,g,F,C=!1,B=[],re=null,he=null,_e=null,Zt=new Map,Ze=new Map,At=[],qr="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Zn(e,n){switch(e){case"focusin":case"focusout":re=null;break;case"dragenter":case"dragleave":he=null;break;case"mouseover":case"mouseout":_e=null;break;case"pointerover":case"pointerout":Zt.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ze.delete(n.pointerId)}}function dr(e,n,r,i,c,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:r,eventSystemFlags:i,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Ns(n),n!==null&&So(n)),e):(e.eventSystemFlags|=i,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function mm(e,n,r,i,c){switch(n){case"focusin":return re=dr(re,e,n,r,i,c),!0;case"dragenter":return he=dr(he,e,n,r,i,c),!0;case"mouseover":return _e=dr(_e,e,n,r,i,c),!0;case"pointerover":var u=c.pointerId;return Zt.set(u,dr(Zt.get(u)||null,e,n,r,i,c)),!0;case"gotpointercapture":return u=c.pointerId,Ze.set(u,dr(Ze.get(u)||null,e,n,r,i,c)),!0}return!1}function qu(e){var n=Yr(e.target);if(n!==null){var r=Xe(n);if(r!==null){if(n=r.tag,n===13){if(n=wt(r),n!==null){e.blockedOn=n,F(e.priority,function(){ps(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function hi(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=ol(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var i=new r.constructor(r.type,r);Ln=i,r.target.dispatchEvent(i),Ln=null}else return n=Ns(r),n!==null&&So(n),e.blockedOn=r,!1;n.shift()}return!0}function Yu(e,n,r){hi(e)&&r.delete(n)}function gm(){C=!1,re!==null&&hi(re)&&(re=null),he!==null&&hi(he)&&(he=null),_e!==null&&hi(_e)&&(_e=null),Zt.forEach(Yu),Ze.forEach(Yu)}function hs(e,n){e.blockedOn===n&&(e.blockedOn=null,C||(C=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,gm)))}function ms(e){function n(c){return hs(c,e)}if(0<B.length){hs(B[0],e);for(var r=1;r<B.length;r++){var i=B[r];i.blockedOn===e&&(i.blockedOn=null)}}for(re!==null&&hs(re,e),he!==null&&hs(he,e),_e!==null&&hs(_e,e),Zt.forEach(n),Ze.forEach(n),r=0;r<At.length;r++)i=At[r],i.blockedOn===e&&(i.blockedOn=null);for(;0<At.length&&(r=At[0],r.blockedOn===null);)qu(r),r.blockedOn===null&&At.shift()}var ko=ne.ReactCurrentBatchConfig,mi=!0;function xm(e,n,r,i){var c=qe,u=ko.transition;ko.transition=null;try{qe=1,rl(e,n,r,i)}finally{qe=c,ko.transition=u}}function ym(e,n,r,i){var c=qe,u=ko.transition;ko.transition=null;try{qe=4,rl(e,n,r,i)}finally{qe=c,ko.transition=u}}function rl(e,n,r,i){if(mi){var c=ol(e,n,r,i);if(c===null)wl(e,n,i,gi,r),Zn(e,i);else if(mm(c,e,n,r,i))i.stopPropagation();else if(Zn(e,i),n&4&&-1<qr.indexOf(e)){for(;c!==null;){var u=Ns(c);if(u!==null&&fs(u),u=ol(e,n,r,i),u===null&&wl(e,n,i,gi,r),u===c)break;c=u}c!==null&&i.stopPropagation()}else wl(e,n,i,null,r)}}var gi=null;function ol(e,n,r,i){if(gi=null,e=En(i),e=Yr(e),e!==null)if(n=Xe(e),n===null)e=null;else if(r=n.tag,r===13){if(e=wt(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return gi=e,null}function Ku(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(mo()){case cr:return 1;case ur:return 4;case Jn:case cs:return 16;case di:return 536870912;default:return 16}default:return 16}}var Cr=null,sl=null,xi=null;function Qu(){if(xi)return xi;var e,n=sl,r=n.length,i,c="value"in Cr?Cr.value:Cr.textContent,u=c.length;for(e=0;e<r&&n[e]===c[e];e++);var f=r-e;for(i=1;i<=f&&n[r-i]===c[u-i];i++);return xi=c.slice(e,1<i?1-i:void 0)}function yi(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function bi(){return!0}function Xu(){return!1}function xn(e){function n(r,i,c,u,f){this._reactName=r,this._targetInst=c,this.type=i,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var m in e)e.hasOwnProperty(m)&&(r=e[m],this[m]=r?r(u):u[m]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?bi:Xu,this.isPropagationStopped=Xu,this}return V(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=bi)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=bi)},persist:function(){},isPersistent:bi}),n}var Eo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},il=xn(Eo),gs=V({},Eo,{view:0,detail:0}),bm=xn(gs),al,ll,xs,vi=V({},gs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ul,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==xs&&(xs&&e.type==="mousemove"?(al=e.screenX-xs.screenX,ll=e.screenY-xs.screenY):ll=al=0,xs=e),al)},movementY:function(e){return"movementY"in e?e.movementY:ll}}),Ju=xn(vi),vm=V({},vi,{dataTransfer:0}),wm=xn(vm),Sm=V({},gs,{relatedTarget:0}),cl=xn(Sm),km=V({},Eo,{animationName:0,elapsedTime:0,pseudoElement:0}),Em=xn(km),jm=V({},Eo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Cm=xn(jm),Nm=V({},Eo,{data:0}),Zu=xn(Nm),_m={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Im={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$m={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rm(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=$m[e])?!!n[e]:!1}function ul(){return Rm}var Tm=V({},gs,{key:function(e){if(e.key){var n=_m[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=yi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Im[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ul,charCode:function(e){return e.type==="keypress"?yi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?yi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Am=xn(Tm),Mm=V({},vi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ed=xn(Mm),Lm=V({},gs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ul}),zm=xn(Lm),Pm=V({},Eo,{propertyName:0,elapsedTime:0,pseudoElement:0}),Om=xn(Pm),Fm=V({},vi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Dm=xn(Fm),Bm=[9,13,27,32],dl=x&&"CompositionEvent"in window,ys=null;x&&"documentMode"in document&&(ys=document.documentMode);var Hm=x&&"TextEvent"in window&&!ys,td=x&&(!dl||ys&&8<ys&&11>=ys),nd=" ",rd=!1;function od(e,n){switch(e){case"keyup":return Bm.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var jo=!1;function Um(e,n){switch(e){case"compositionend":return sd(n);case"keypress":return n.which!==32?null:(rd=!0,nd);case"textInput":return e=n.data,e===nd&&rd?null:e;default:return null}}function Vm(e,n){if(jo)return e==="compositionend"||!dl&&od(e,n)?(e=Qu(),xi=sl=Cr=null,jo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return td&&n.locale!=="ko"?null:n.data;default:return null}}var Wm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function id(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Wm[e.type]:n==="textarea"}function ad(e,n,r,i){Pn(i),n=ji(n,"onChange"),0<n.length&&(r=new il("onChange","change",null,r,i),e.push({event:r,listeners:n}))}var bs=null,vs=null;function Gm(e){jd(e,0)}function wi(e){var n=$o(e);if(at(n))return e}function qm(e,n){if(e==="change")return n}var ld=!1;if(x){var fl;if(x){var pl="oninput"in document;if(!pl){var cd=document.createElement("div");cd.setAttribute("oninput","return;"),pl=typeof cd.oninput=="function"}fl=pl}else fl=!1;ld=fl&&(!document.documentMode||9<document.documentMode)}function ud(){bs&&(bs.detachEvent("onpropertychange",dd),vs=bs=null)}function dd(e){if(e.propertyName==="value"&&wi(vs)){var n=[];ad(n,vs,e,En(e)),mn(Gm,n)}}function Ym(e,n,r){e==="focusin"?(ud(),bs=n,vs=r,bs.attachEvent("onpropertychange",dd)):e==="focusout"&&ud()}function Km(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return wi(vs)}function Qm(e,n){if(e==="click")return wi(n)}function Xm(e,n){if(e==="input"||e==="change")return wi(n)}function Jm(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Fn=typeof Object.is=="function"?Object.is:Jm;function ws(e,n){if(Fn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var r=Object.keys(e),i=Object.keys(n);if(r.length!==i.length)return!1;for(i=0;i<r.length;i++){var c=r[i];if(!y.call(n,c)||!Fn(e[c],n[c]))return!1}return!0}function fd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function pd(e,n){var r=fd(e);e=0;for(var i;r;){if(r.nodeType===3){if(i=e+r.textContent.length,e<=n&&i>=n)return{node:r,offset:n-e};e=i}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=fd(r)}}function hd(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?hd(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function md(){for(var e=window,n=mt();n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)e=n.contentWindow;else break;n=mt(e.document)}return n}function hl(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Zm(e){var n=md(),r=e.focusedElem,i=e.selectionRange;if(n!==r&&r&&r.ownerDocument&&hd(r.ownerDocument.documentElement,r)){if(i!==null&&hl(r)){if(n=i.start,e=i.end,e===void 0&&(e=n),"selectionStart"in r)r.selectionStart=n,r.selectionEnd=Math.min(e,r.value.length);else if(e=(n=r.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var c=r.textContent.length,u=Math.min(i.start,c);i=i.end===void 0?u:Math.min(i.end,c),!e.extend&&u>i&&(c=i,i=u,u=c),c=pd(r,u);var f=pd(r,i);c&&f&&(e.rangeCount!==1||e.anchorNode!==c.node||e.anchorOffset!==c.offset||e.focusNode!==f.node||e.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),e.removeAllRanges(),u>i?(e.addRange(n),e.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),e.addRange(n)))}}for(n=[],e=r;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<n.length;r++)e=n[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var eg=x&&"documentMode"in document&&11>=document.documentMode,Co=null,ml=null,Ss=null,gl=!1;function gd(e,n,r){var i=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;gl||Co==null||Co!==mt(i)||(i=Co,"selectionStart"in i&&hl(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ss&&ws(Ss,i)||(Ss=i,i=ji(ml,"onSelect"),0<i.length&&(n=new il("onSelect","select",null,n,r),e.push({event:n,listeners:i}),n.target=Co)))}function Si(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r["Webkit"+e]="webkit"+n,r["Moz"+e]="moz"+n,r}var No={animationend:Si("Animation","AnimationEnd"),animationiteration:Si("Animation","AnimationIteration"),animationstart:Si("Animation","AnimationStart"),transitionend:Si("Transition","TransitionEnd")},xl={},xd={};x&&(xd=document.createElement("div").style,"AnimationEvent"in window||(delete No.animationend.animation,delete No.animationiteration.animation,delete No.animationstart.animation),"TransitionEvent"in window||delete No.transitionend.transition);function ki(e){if(xl[e])return xl[e];if(!No[e])return e;var n=No[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in xd)return xl[e]=n[r];return e}var yd=ki("animationend"),bd=ki("animationiteration"),vd=ki("animationstart"),wd=ki("transitionend"),Sd=new Map,kd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Nr(e,n){Sd.set(e,n),p(n,[e])}for(var yl=0;yl<kd.length;yl++){var bl=kd[yl],tg=bl.toLowerCase(),ng=bl[0].toUpperCase()+bl.slice(1);Nr(tg,"on"+ng)}Nr(yd,"onAnimationEnd"),Nr(bd,"onAnimationIteration"),Nr(vd,"onAnimationStart"),Nr("dblclick","onDoubleClick"),Nr("focusin","onFocus"),Nr("focusout","onBlur"),Nr(wd,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ks="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rg=new Set("cancel close invalid load scroll toggle".split(" ").concat(ks));function Ed(e,n,r){var i=e.type||"unknown-event";e.currentTarget=r,He(i,n,void 0,e),e.currentTarget=null}function jd(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var i=e[r],c=i.event;i=i.listeners;e:{var u=void 0;if(n)for(var f=i.length-1;0<=f;f--){var m=i[f],v=m.instance,R=m.currentTarget;if(m=m.listener,v!==u&&c.isPropagationStopped())break e;Ed(c,m,R),u=v}else for(f=0;f<i.length;f++){if(m=i[f],v=m.instance,R=m.currentTarget,m=m.listener,v!==u&&c.isPropagationStopped())break e;Ed(c,m,R),u=v}}}if(On)throw e=D,On=!1,D=null,e}function ot(e,n){var r=n[Nl];r===void 0&&(r=n[Nl]=new Set);var i=e+"__bubble";r.has(i)||(Cd(n,e,2,!1),r.add(i))}function vl(e,n,r){var i=0;n&&(i|=4),Cd(r,e,i,n)}var Ei="_reactListening"+Math.random().toString(36).slice(2);function Es(e){if(!e[Ei]){e[Ei]=!0,l.forEach(function(r){r!=="selectionchange"&&(rg.has(r)||vl(r,!1,e),vl(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ei]||(n[Ei]=!0,vl("selectionchange",!1,n))}}function Cd(e,n,r,i){switch(Ku(n)){case 1:var c=xm;break;case 4:c=ym;break;default:c=rl}r=c.bind(null,n,r,e),c=void 0,!Er||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),i?c!==void 0?e.addEventListener(n,r,{capture:!0,passive:c}):e.addEventListener(n,r,!0):c!==void 0?e.addEventListener(n,r,{passive:c}):e.addEventListener(n,r,!1)}function wl(e,n,r,i,c){var u=i;if((n&1)===0&&(n&2)===0&&i!==null)e:for(;;){if(i===null)return;var f=i.tag;if(f===3||f===4){var m=i.stateNode.containerInfo;if(m===c||m.nodeType===8&&m.parentNode===c)break;if(f===4)for(f=i.return;f!==null;){var v=f.tag;if((v===3||v===4)&&(v=f.stateNode.containerInfo,v===c||v.nodeType===8&&v.parentNode===c))return;f=f.return}for(;m!==null;){if(f=Yr(m),f===null)return;if(v=f.tag,v===5||v===6){i=u=f;continue e}m=m.parentNode}}i=i.return}mn(function(){var R=u,G=En(r),Y=[];e:{var W=Sd.get(e);if(W!==void 0){var ce=il,ye=e;switch(e){case"keypress":if(yi(r)===0)break e;case"keydown":case"keyup":ce=Am;break;case"focusin":ye="focus",ce=cl;break;case"focusout":ye="blur",ce=cl;break;case"beforeblur":case"afterblur":ce=cl;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ce=Ju;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ce=wm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ce=zm;break;case yd:case bd:case vd:ce=Em;break;case wd:ce=Om;break;case"scroll":ce=bm;break;case"wheel":ce=Dm;break;case"copy":case"cut":case"paste":ce=Cm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ce=ed}var ve=(n&4)!==0,xt=!ve&&e==="scroll",j=ve?W!==null?W+"Capture":null:W;ve=[];for(var w=R,N;w!==null;){N=w;var J=N.stateNode;if(N.tag===5&&J!==null&&(N=J,j!==null&&(J=ar(w,j),J!=null&&ve.push(js(w,J,N)))),xt)break;w=w.return}0<ve.length&&(W=new ce(W,ye,null,r,G),Y.push({event:W,listeners:ve}))}}if((n&7)===0){e:{if(W=e==="mouseover"||e==="pointerover",ce=e==="mouseout"||e==="pointerout",W&&r!==Ln&&(ye=r.relatedTarget||r.fromElement)&&(Yr(ye)||ye[fr]))break e;if((ce||W)&&(W=G.window===G?G:(W=G.ownerDocument)?W.defaultView||W.parentWindow:window,ce?(ye=r.relatedTarget||r.toElement,ce=R,ye=ye?Yr(ye):null,ye!==null&&(xt=Xe(ye),ye!==xt||ye.tag!==5&&ye.tag!==6)&&(ye=null)):(ce=null,ye=R),ce!==ye)){if(ve=Ju,J="onMouseLeave",j="onMouseEnter",w="mouse",(e==="pointerout"||e==="pointerover")&&(ve=ed,J="onPointerLeave",j="onPointerEnter",w="pointer"),xt=ce==null?W:$o(ce),N=ye==null?W:$o(ye),W=new ve(J,w+"leave",ce,r,G),W.target=xt,W.relatedTarget=N,J=null,Yr(G)===R&&(ve=new ve(j,w+"enter",ye,r,G),ve.target=N,ve.relatedTarget=xt,J=ve),xt=J,ce&&ye)t:{for(ve=ce,j=ye,w=0,N=ve;N;N=_o(N))w++;for(N=0,J=j;J;J=_o(J))N++;for(;0<w-N;)ve=_o(ve),w--;for(;0<N-w;)j=_o(j),N--;for(;w--;){if(ve===j||j!==null&&ve===j.alternate)break t;ve=_o(ve),j=_o(j)}ve=null}else ve=null;ce!==null&&Nd(Y,W,ce,ve,!1),ye!==null&&xt!==null&&Nd(Y,xt,ye,ve,!0)}}e:{if(W=R?$o(R):window,ce=W.nodeName&&W.nodeName.toLowerCase(),ce==="select"||ce==="input"&&W.type==="file")var we=qm;else if(id(W))if(ld)we=Xm;else{we=Km;var Ce=Ym}else(ce=W.nodeName)&&ce.toLowerCase()==="input"&&(W.type==="checkbox"||W.type==="radio")&&(we=Qm);if(we&&(we=we(e,R))){ad(Y,we,r,G);break e}Ce&&Ce(e,W,R),e==="focusout"&&(Ce=W._wrapperState)&&Ce.controlled&&W.type==="number"&&Ot(W,"number",W.value)}switch(Ce=R?$o(R):window,e){case"focusin":(id(Ce)||Ce.contentEditable==="true")&&(Co=Ce,ml=R,Ss=null);break;case"focusout":Ss=ml=Co=null;break;case"mousedown":gl=!0;break;case"contextmenu":case"mouseup":case"dragend":gl=!1,gd(Y,r,G);break;case"selectionchange":if(eg)break;case"keydown":case"keyup":gd(Y,r,G)}var Ne;if(dl)e:{switch(e){case"compositionstart":var Te="onCompositionStart";break e;case"compositionend":Te="onCompositionEnd";break e;case"compositionupdate":Te="onCompositionUpdate";break e}Te=void 0}else jo?od(e,r)&&(Te="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(Te="onCompositionStart");Te&&(td&&r.locale!=="ko"&&(jo||Te!=="onCompositionStart"?Te==="onCompositionEnd"&&jo&&(Ne=Qu()):(Cr=G,sl="value"in Cr?Cr.value:Cr.textContent,jo=!0)),Ce=ji(R,Te),0<Ce.length&&(Te=new Zu(Te,e,null,r,G),Y.push({event:Te,listeners:Ce}),Ne?Te.data=Ne:(Ne=sd(r),Ne!==null&&(Te.data=Ne)))),(Ne=Hm?Um(e,r):Vm(e,r))&&(R=ji(R,"onBeforeInput"),0<R.length&&(G=new Zu("onBeforeInput","beforeinput",null,r,G),Y.push({event:G,listeners:R}),G.data=Ne))}jd(Y,n)})}function js(e,n,r){return{instance:e,listener:n,currentTarget:r}}function ji(e,n){for(var r=n+"Capture",i=[];e!==null;){var c=e,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=ar(e,r),u!=null&&i.unshift(js(e,u,c)),u=ar(e,n),u!=null&&i.push(js(e,u,c))),e=e.return}return i}function _o(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Nd(e,n,r,i,c){for(var u=n._reactName,f=[];r!==null&&r!==i;){var m=r,v=m.alternate,R=m.stateNode;if(v!==null&&v===i)break;m.tag===5&&R!==null&&(m=R,c?(v=ar(r,u),v!=null&&f.unshift(js(r,v,m))):c||(v=ar(r,u),v!=null&&f.push(js(r,v,m)))),r=r.return}f.length!==0&&e.push({event:n,listeners:f})}var og=/\r\n?/g,sg=/\u0000|\uFFFD/g;function _d(e){return(typeof e=="string"?e:""+e).replace(og,`
`).replace(sg,"")}function Ci(e,n,r){if(n=_d(n),_d(e)!==n&&r)throw Error(a(425))}function Ni(){}var Sl=null,kl=null;function El(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var jl=typeof setTimeout=="function"?setTimeout:void 0,ig=typeof clearTimeout=="function"?clearTimeout:void 0,Id=typeof Promise=="function"?Promise:void 0,ag=typeof queueMicrotask=="function"?queueMicrotask:typeof Id<"u"?function(e){return Id.resolve(null).then(e).catch(lg)}:jl;function lg(e){setTimeout(function(){throw e})}function Cl(e,n){var r=n,i=0;do{var c=r.nextSibling;if(e.removeChild(r),c&&c.nodeType===8)if(r=c.data,r==="/$"){if(i===0){e.removeChild(c),ms(n);return}i--}else r!=="$"&&r!=="$?"&&r!=="$!"||i++;r=c}while(r);ms(n)}function _r(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function $d(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(n===0)return e;n--}else r==="/$"&&n++}e=e.previousSibling}return null}var Io=Math.random().toString(36).slice(2),er="__reactFiber$"+Io,Cs="__reactProps$"+Io,fr="__reactContainer$"+Io,Nl="__reactEvents$"+Io,cg="__reactListeners$"+Io,ug="__reactHandles$"+Io;function Yr(e){var n=e[er];if(n)return n;for(var r=e.parentNode;r;){if(n=r[fr]||r[er]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=$d(e);e!==null;){if(r=e[er])return r;e=$d(e)}return n}e=r,r=e.parentNode}return null}function Ns(e){return e=e[er]||e[fr],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function $o(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(a(33))}function _i(e){return e[Cs]||null}var _l=[],Ro=-1;function Ir(e){return{current:e}}function st(e){0>Ro||(e.current=_l[Ro],_l[Ro]=null,Ro--)}function rt(e,n){Ro++,_l[Ro]=e.current,e.current=n}var $r={},Gt=Ir($r),rn=Ir(!1),Kr=$r;function To(e,n){var r=e.type.contextTypes;if(!r)return $r;var i=e.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===n)return i.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in r)c[u]=n[u];return i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=c),c}function on(e){return e=e.childContextTypes,e!=null}function Ii(){st(rn),st(Gt)}function Rd(e,n,r){if(Gt.current!==$r)throw Error(a(168));rt(Gt,n),rt(rn,r)}function Td(e,n,r){var i=e.stateNode;if(n=n.childContextTypes,typeof i.getChildContext!="function")return r;i=i.getChildContext();for(var c in i)if(!(c in n))throw Error(a(108,ae(e)||"Unknown",c));return V({},r,i)}function $i(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||$r,Kr=Gt.current,rt(Gt,e),rt(rn,rn.current),!0}function Ad(e,n,r){var i=e.stateNode;if(!i)throw Error(a(169));r?(e=Td(e,n,Kr),i.__reactInternalMemoizedMergedChildContext=e,st(rn),st(Gt),rt(Gt,e)):st(rn),rt(rn,r)}var pr=null,Ri=!1,Il=!1;function Md(e){pr===null?pr=[e]:pr.push(e)}function dg(e){Ri=!0,Md(e)}function Rr(){if(!Il&&pr!==null){Il=!0;var e=0,n=qe;try{var r=pr;for(qe=1;e<r.length;e++){var i=r[e];do i=i(!0);while(i!==null)}pr=null,Ri=!1}catch(c){throw pr!==null&&(pr=pr.slice(e+1)),gn(cr,Rr),c}finally{qe=n,Il=!1}}return null}var Ao=[],Mo=0,Ti=null,Ai=0,Cn=[],Nn=0,Qr=null,hr=1,mr="";function Xr(e,n){Ao[Mo++]=Ai,Ao[Mo++]=Ti,Ti=e,Ai=n}function Ld(e,n,r){Cn[Nn++]=hr,Cn[Nn++]=mr,Cn[Nn++]=Qr,Qr=e;var i=hr;e=mr;var c=32-Jt(i)-1;i&=~(1<<c),r+=1;var u=32-Jt(n)+c;if(30<u){var f=c-c%5;u=(i&(1<<f)-1).toString(32),i>>=f,c-=f,hr=1<<32-Jt(n)+c|r<<c|i,mr=u+e}else hr=1<<u|r<<c|i,mr=e}function $l(e){e.return!==null&&(Xr(e,1),Ld(e,1,0))}function Rl(e){for(;e===Ti;)Ti=Ao[--Mo],Ao[Mo]=null,Ai=Ao[--Mo],Ao[Mo]=null;for(;e===Qr;)Qr=Cn[--Nn],Cn[Nn]=null,mr=Cn[--Nn],Cn[Nn]=null,hr=Cn[--Nn],Cn[Nn]=null}var yn=null,bn=null,lt=!1,Dn=null;function zd(e,n){var r=Rn(5,null,null,0);r.elementType="DELETED",r.stateNode=n,r.return=e,n=e.deletions,n===null?(e.deletions=[r],e.flags|=16):n.push(r)}function Pd(e,n){switch(e.tag){case 5:var r=e.type;return n=n.nodeType!==1||r.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,yn=e,bn=_r(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,yn=e,bn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(r=Qr!==null?{id:hr,overflow:mr}:null,e.memoizedState={dehydrated:n,treeContext:r,retryLane:1073741824},r=Rn(18,null,null,0),r.stateNode=n,r.return=e,e.child=r,yn=e,bn=null,!0):!1;default:return!1}}function Tl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Al(e){if(lt){var n=bn;if(n){var r=n;if(!Pd(e,n)){if(Tl(e))throw Error(a(418));n=_r(r.nextSibling);var i=yn;n&&Pd(e,n)?zd(i,r):(e.flags=e.flags&-4097|2,lt=!1,yn=e)}}else{if(Tl(e))throw Error(a(418));e.flags=e.flags&-4097|2,lt=!1,yn=e}}}function Od(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;yn=e}function Mi(e){if(e!==yn)return!1;if(!lt)return Od(e),lt=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!El(e.type,e.memoizedProps)),n&&(n=bn)){if(Tl(e))throw Fd(),Error(a(418));for(;n;)zd(e,n),n=_r(n.nextSibling)}if(Od(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(n===0){bn=_r(e.nextSibling);break e}n--}else r!=="$"&&r!=="$!"&&r!=="$?"||n++}e=e.nextSibling}bn=null}}else bn=yn?_r(e.stateNode.nextSibling):null;return!0}function Fd(){for(var e=bn;e;)e=_r(e.nextSibling)}function Lo(){bn=yn=null,lt=!1}function Ml(e){Dn===null?Dn=[e]:Dn.push(e)}var fg=ne.ReactCurrentBatchConfig;function _s(e,n,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(a(309));var i=r.stateNode}if(!i)throw Error(a(147,e));var c=i,u=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var m=c.refs;f===null?delete m[u]:m[u]=f},n._stringRef=u,n)}if(typeof e!="string")throw Error(a(284));if(!r._owner)throw Error(a(290,e))}return e}function Li(e,n){throw e=Object.prototype.toString.call(n),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Dd(e){var n=e._init;return n(e._payload)}function Bd(e){function n(j,w){if(e){var N=j.deletions;N===null?(j.deletions=[w],j.flags|=16):N.push(w)}}function r(j,w){if(!e)return null;for(;w!==null;)n(j,w),w=w.sibling;return null}function i(j,w){for(j=new Map;w!==null;)w.key!==null?j.set(w.key,w):j.set(w.index,w),w=w.sibling;return j}function c(j,w){return j=Fr(j,w),j.index=0,j.sibling=null,j}function u(j,w,N){return j.index=N,e?(N=j.alternate,N!==null?(N=N.index,N<w?(j.flags|=2,w):N):(j.flags|=2,w)):(j.flags|=1048576,w)}function f(j){return e&&j.alternate===null&&(j.flags|=2),j}function m(j,w,N,J){return w===null||w.tag!==6?(w=jc(N,j.mode,J),w.return=j,w):(w=c(w,N),w.return=j,w)}function v(j,w,N,J){var we=N.type;return we===X?G(j,w,N.props.children,J,N.key):w!==null&&(w.elementType===we||typeof we=="object"&&we!==null&&we.$$typeof===Oe&&Dd(we)===w.type)?(J=c(w,N.props),J.ref=_s(j,w,N),J.return=j,J):(J=sa(N.type,N.key,N.props,null,j.mode,J),J.ref=_s(j,w,N),J.return=j,J)}function R(j,w,N,J){return w===null||w.tag!==4||w.stateNode.containerInfo!==N.containerInfo||w.stateNode.implementation!==N.implementation?(w=Cc(N,j.mode,J),w.return=j,w):(w=c(w,N.children||[]),w.return=j,w)}function G(j,w,N,J,we){return w===null||w.tag!==7?(w=so(N,j.mode,J,we),w.return=j,w):(w=c(w,N),w.return=j,w)}function Y(j,w,N){if(typeof w=="string"&&w!==""||typeof w=="number")return w=jc(""+w,j.mode,N),w.return=j,w;if(typeof w=="object"&&w!==null){switch(w.$$typeof){case q:return N=sa(w.type,w.key,w.props,null,j.mode,N),N.ref=_s(j,null,w),N.return=j,N;case ie:return w=Cc(w,j.mode,N),w.return=j,w;case Oe:var J=w._init;return Y(j,J(w._payload),N)}if(It(w)||T(w))return w=so(w,j.mode,N,null),w.return=j,w;Li(j,w)}return null}function W(j,w,N,J){var we=w!==null?w.key:null;if(typeof N=="string"&&N!==""||typeof N=="number")return we!==null?null:m(j,w,""+N,J);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case q:return N.key===we?v(j,w,N,J):null;case ie:return N.key===we?R(j,w,N,J):null;case Oe:return we=N._init,W(j,w,we(N._payload),J)}if(It(N)||T(N))return we!==null?null:G(j,w,N,J,null);Li(j,N)}return null}function ce(j,w,N,J,we){if(typeof J=="string"&&J!==""||typeof J=="number")return j=j.get(N)||null,m(w,j,""+J,we);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case q:return j=j.get(J.key===null?N:J.key)||null,v(w,j,J,we);case ie:return j=j.get(J.key===null?N:J.key)||null,R(w,j,J,we);case Oe:var Ce=J._init;return ce(j,w,N,Ce(J._payload),we)}if(It(J)||T(J))return j=j.get(N)||null,G(w,j,J,we,null);Li(w,J)}return null}function ye(j,w,N,J){for(var we=null,Ce=null,Ne=w,Te=w=0,zt=null;Ne!==null&&Te<N.length;Te++){Ne.index>Te?(zt=Ne,Ne=null):zt=Ne.sibling;var Ye=W(j,Ne,N[Te],J);if(Ye===null){Ne===null&&(Ne=zt);break}e&&Ne&&Ye.alternate===null&&n(j,Ne),w=u(Ye,w,Te),Ce===null?we=Ye:Ce.sibling=Ye,Ce=Ye,Ne=zt}if(Te===N.length)return r(j,Ne),lt&&Xr(j,Te),we;if(Ne===null){for(;Te<N.length;Te++)Ne=Y(j,N[Te],J),Ne!==null&&(w=u(Ne,w,Te),Ce===null?we=Ne:Ce.sibling=Ne,Ce=Ne);return lt&&Xr(j,Te),we}for(Ne=i(j,Ne);Te<N.length;Te++)zt=ce(Ne,j,Te,N[Te],J),zt!==null&&(e&&zt.alternate!==null&&Ne.delete(zt.key===null?Te:zt.key),w=u(zt,w,Te),Ce===null?we=zt:Ce.sibling=zt,Ce=zt);return e&&Ne.forEach(function(Dr){return n(j,Dr)}),lt&&Xr(j,Te),we}function ve(j,w,N,J){var we=T(N);if(typeof we!="function")throw Error(a(150));if(N=we.call(N),N==null)throw Error(a(151));for(var Ce=we=null,Ne=w,Te=w=0,zt=null,Ye=N.next();Ne!==null&&!Ye.done;Te++,Ye=N.next()){Ne.index>Te?(zt=Ne,Ne=null):zt=Ne.sibling;var Dr=W(j,Ne,Ye.value,J);if(Dr===null){Ne===null&&(Ne=zt);break}e&&Ne&&Dr.alternate===null&&n(j,Ne),w=u(Dr,w,Te),Ce===null?we=Dr:Ce.sibling=Dr,Ce=Dr,Ne=zt}if(Ye.done)return r(j,Ne),lt&&Xr(j,Te),we;if(Ne===null){for(;!Ye.done;Te++,Ye=N.next())Ye=Y(j,Ye.value,J),Ye!==null&&(w=u(Ye,w,Te),Ce===null?we=Ye:Ce.sibling=Ye,Ce=Ye);return lt&&Xr(j,Te),we}for(Ne=i(j,Ne);!Ye.done;Te++,Ye=N.next())Ye=ce(Ne,j,Te,Ye.value,J),Ye!==null&&(e&&Ye.alternate!==null&&Ne.delete(Ye.key===null?Te:Ye.key),w=u(Ye,w,Te),Ce===null?we=Ye:Ce.sibling=Ye,Ce=Ye);return e&&Ne.forEach(function(Wg){return n(j,Wg)}),lt&&Xr(j,Te),we}function xt(j,w,N,J){if(typeof N=="object"&&N!==null&&N.type===X&&N.key===null&&(N=N.props.children),typeof N=="object"&&N!==null){switch(N.$$typeof){case q:e:{for(var we=N.key,Ce=w;Ce!==null;){if(Ce.key===we){if(we=N.type,we===X){if(Ce.tag===7){r(j,Ce.sibling),w=c(Ce,N.props.children),w.return=j,j=w;break e}}else if(Ce.elementType===we||typeof we=="object"&&we!==null&&we.$$typeof===Oe&&Dd(we)===Ce.type){r(j,Ce.sibling),w=c(Ce,N.props),w.ref=_s(j,Ce,N),w.return=j,j=w;break e}r(j,Ce);break}else n(j,Ce);Ce=Ce.sibling}N.type===X?(w=so(N.props.children,j.mode,J,N.key),w.return=j,j=w):(J=sa(N.type,N.key,N.props,null,j.mode,J),J.ref=_s(j,w,N),J.return=j,j=J)}return f(j);case ie:e:{for(Ce=N.key;w!==null;){if(w.key===Ce)if(w.tag===4&&w.stateNode.containerInfo===N.containerInfo&&w.stateNode.implementation===N.implementation){r(j,w.sibling),w=c(w,N.children||[]),w.return=j,j=w;break e}else{r(j,w);break}else n(j,w);w=w.sibling}w=Cc(N,j.mode,J),w.return=j,j=w}return f(j);case Oe:return Ce=N._init,xt(j,w,Ce(N._payload),J)}if(It(N))return ye(j,w,N,J);if(T(N))return ve(j,w,N,J);Li(j,N)}return typeof N=="string"&&N!==""||typeof N=="number"?(N=""+N,w!==null&&w.tag===6?(r(j,w.sibling),w=c(w,N),w.return=j,j=w):(r(j,w),w=jc(N,j.mode,J),w.return=j,j=w),f(j)):r(j,w)}return xt}var zo=Bd(!0),Hd=Bd(!1),zi=Ir(null),Pi=null,Po=null,Ll=null;function zl(){Ll=Po=Pi=null}function Pl(e){var n=zi.current;st(zi),e._currentValue=n}function Ol(e,n,r){for(;e!==null;){var i=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,i!==null&&(i.childLanes|=n)):i!==null&&(i.childLanes&n)!==n&&(i.childLanes|=n),e===r)break;e=e.return}}function Oo(e,n){Pi=e,Ll=Po=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(sn=!0),e.firstContext=null)}function _n(e){var n=e._currentValue;if(Ll!==e)if(e={context:e,memoizedValue:n,next:null},Po===null){if(Pi===null)throw Error(a(308));Po=e,Pi.dependencies={lanes:0,firstContext:e}}else Po=Po.next=e;return n}var Jr=null;function Fl(e){Jr===null?Jr=[e]:Jr.push(e)}function Ud(e,n,r,i){var c=n.interleaved;return c===null?(r.next=r,Fl(n)):(r.next=c.next,c.next=r),n.interleaved=r,gr(e,i)}function gr(e,n){e.lanes|=n;var r=e.alternate;for(r!==null&&(r.lanes|=n),r=e,e=e.return;e!==null;)e.childLanes|=n,r=e.alternate,r!==null&&(r.childLanes|=n),r=e,e=e.return;return r.tag===3?r.stateNode:null}var Tr=!1;function Dl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Vd(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function xr(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Ar(e,n,r){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Ge&2)!==0){var c=i.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),i.pending=n,gr(e,r)}return c=i.interleaved,c===null?(n.next=n,Fl(i)):(n.next=c.next,c.next=n),i.interleaved=n,gr(e,r)}function Oi(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194240)!==0)){var i=n.lanes;i&=e.pendingLanes,r|=i,n.lanes=r,wo(e,r)}}function Wd(e,n){var r=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,r===i)){var c=null,u=null;if(r=r.firstBaseUpdate,r!==null){do{var f={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};u===null?c=u=f:u=u.next=f,r=r.next}while(r!==null);u===null?c=u=n:u=u.next=n}else c=u=n;r={baseState:i.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:i.shared,effects:i.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}function Fi(e,n,r,i){var c=e.updateQueue;Tr=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,m=c.shared.pending;if(m!==null){c.shared.pending=null;var v=m,R=v.next;v.next=null,f===null?u=R:f.next=R,f=v;var G=e.alternate;G!==null&&(G=G.updateQueue,m=G.lastBaseUpdate,m!==f&&(m===null?G.firstBaseUpdate=R:m.next=R,G.lastBaseUpdate=v))}if(u!==null){var Y=c.baseState;f=0,G=R=v=null,m=u;do{var W=m.lane,ce=m.eventTime;if((i&W)===W){G!==null&&(G=G.next={eventTime:ce,lane:0,tag:m.tag,payload:m.payload,callback:m.callback,next:null});e:{var ye=e,ve=m;switch(W=n,ce=r,ve.tag){case 1:if(ye=ve.payload,typeof ye=="function"){Y=ye.call(ce,Y,W);break e}Y=ye;break e;case 3:ye.flags=ye.flags&-65537|128;case 0:if(ye=ve.payload,W=typeof ye=="function"?ye.call(ce,Y,W):ye,W==null)break e;Y=V({},Y,W);break e;case 2:Tr=!0}}m.callback!==null&&m.lane!==0&&(e.flags|=64,W=c.effects,W===null?c.effects=[m]:W.push(m))}else ce={eventTime:ce,lane:W,tag:m.tag,payload:m.payload,callback:m.callback,next:null},G===null?(R=G=ce,v=Y):G=G.next=ce,f|=W;if(m=m.next,m===null){if(m=c.shared.pending,m===null)break;W=m,m=W.next,W.next=null,c.lastBaseUpdate=W,c.shared.pending=null}}while(!0);if(G===null&&(v=Y),c.baseState=v,c.firstBaseUpdate=R,c.lastBaseUpdate=G,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);to|=f,e.lanes=f,e.memoizedState=Y}}function Gd(e,n,r){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var i=e[n],c=i.callback;if(c!==null){if(i.callback=null,i=r,typeof c!="function")throw Error(a(191,c));c.call(i)}}}var Is={},tr=Ir(Is),$s=Ir(Is),Rs=Ir(Is);function Zr(e){if(e===Is)throw Error(a(174));return e}function Bl(e,n){switch(rt(Rs,n),rt($s,e),rt(tr,Is),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Qt(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Qt(n,e)}st(tr),rt(tr,n)}function Fo(){st(tr),st($s),st(Rs)}function qd(e){Zr(Rs.current);var n=Zr(tr.current),r=Qt(n,e.type);n!==r&&(rt($s,e),rt(tr,r))}function Hl(e){$s.current===e&&(st(tr),st($s))}var ut=Ir(0);function Di(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ul=[];function Vl(){for(var e=0;e<Ul.length;e++)Ul[e]._workInProgressVersionPrimary=null;Ul.length=0}var Bi=ne.ReactCurrentDispatcher,Wl=ne.ReactCurrentBatchConfig,eo=0,dt=null,Ct=null,Mt=null,Hi=!1,Ts=!1,As=0,pg=0;function qt(){throw Error(a(321))}function Gl(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!Fn(e[r],n[r]))return!1;return!0}function ql(e,n,r,i,c,u){if(eo=u,dt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Bi.current=e===null||e.memoizedState===null?xg:yg,e=r(i,c),Ts){u=0;do{if(Ts=!1,As=0,25<=u)throw Error(a(301));u+=1,Mt=Ct=null,n.updateQueue=null,Bi.current=bg,e=r(i,c)}while(Ts)}if(Bi.current=Wi,n=Ct!==null&&Ct.next!==null,eo=0,Mt=Ct=dt=null,Hi=!1,n)throw Error(a(300));return e}function Yl(){var e=As!==0;return As=0,e}function nr(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Mt===null?dt.memoizedState=Mt=e:Mt=Mt.next=e,Mt}function In(){if(Ct===null){var e=dt.alternate;e=e!==null?e.memoizedState:null}else e=Ct.next;var n=Mt===null?dt.memoizedState:Mt.next;if(n!==null)Mt=n,Ct=e;else{if(e===null)throw Error(a(310));Ct=e,e={memoizedState:Ct.memoizedState,baseState:Ct.baseState,baseQueue:Ct.baseQueue,queue:Ct.queue,next:null},Mt===null?dt.memoizedState=Mt=e:Mt=Mt.next=e}return Mt}function Ms(e,n){return typeof n=="function"?n(e):n}function Kl(e){var n=In(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var i=Ct,c=i.baseQueue,u=r.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}i.baseQueue=c=u,r.pending=null}if(c!==null){u=c.next,i=i.baseState;var m=f=null,v=null,R=u;do{var G=R.lane;if((eo&G)===G)v!==null&&(v=v.next={lane:0,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null}),i=R.hasEagerState?R.eagerState:e(i,R.action);else{var Y={lane:G,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null};v===null?(m=v=Y,f=i):v=v.next=Y,dt.lanes|=G,to|=G}R=R.next}while(R!==null&&R!==u);v===null?f=i:v.next=m,Fn(i,n.memoizedState)||(sn=!0),n.memoizedState=i,n.baseState=f,n.baseQueue=v,r.lastRenderedState=i}if(e=r.interleaved,e!==null){c=e;do u=c.lane,dt.lanes|=u,to|=u,c=c.next;while(c!==e)}else c===null&&(r.lanes=0);return[n.memoizedState,r.dispatch]}function Ql(e){var n=In(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var i=r.dispatch,c=r.pending,u=n.memoizedState;if(c!==null){r.pending=null;var f=c=c.next;do u=e(u,f.action),f=f.next;while(f!==c);Fn(u,n.memoizedState)||(sn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),r.lastRenderedState=u}return[u,i]}function Yd(){}function Kd(e,n){var r=dt,i=In(),c=n(),u=!Fn(i.memoizedState,c);if(u&&(i.memoizedState=c,sn=!0),i=i.queue,Xl(Jd.bind(null,r,i,e),[e]),i.getSnapshot!==n||u||Mt!==null&&Mt.memoizedState.tag&1){if(r.flags|=2048,Ls(9,Xd.bind(null,r,i,c,n),void 0,null),Lt===null)throw Error(a(349));(eo&30)!==0||Qd(r,n,c)}return c}function Qd(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=dt.updateQueue,n===null?(n={lastEffect:null,stores:null},dt.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function Xd(e,n,r,i){n.value=r,n.getSnapshot=i,Zd(n)&&ef(e)}function Jd(e,n,r){return r(function(){Zd(n)&&ef(e)})}function Zd(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!Fn(e,r)}catch{return!0}}function ef(e){var n=gr(e,1);n!==null&&Vn(n,e,1,-1)}function tf(e){var n=nr();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ms,lastRenderedState:e},n.queue=e,e=e.dispatch=gg.bind(null,dt,e),[n.memoizedState,e]}function Ls(e,n,r,i){return e={tag:e,create:n,destroy:r,deps:i,next:null},n=dt.updateQueue,n===null?(n={lastEffect:null,stores:null},dt.updateQueue=n,n.lastEffect=e.next=e):(r=n.lastEffect,r===null?n.lastEffect=e.next=e:(i=r.next,r.next=e,e.next=i,n.lastEffect=e)),e}function nf(){return In().memoizedState}function Ui(e,n,r,i){var c=nr();dt.flags|=e,c.memoizedState=Ls(1|n,r,void 0,i===void 0?null:i)}function Vi(e,n,r,i){var c=In();i=i===void 0?null:i;var u=void 0;if(Ct!==null){var f=Ct.memoizedState;if(u=f.destroy,i!==null&&Gl(i,f.deps)){c.memoizedState=Ls(n,r,u,i);return}}dt.flags|=e,c.memoizedState=Ls(1|n,r,u,i)}function rf(e,n){return Ui(8390656,8,e,n)}function Xl(e,n){return Vi(2048,8,e,n)}function of(e,n){return Vi(4,2,e,n)}function sf(e,n){return Vi(4,4,e,n)}function af(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function lf(e,n,r){return r=r!=null?r.concat([e]):null,Vi(4,4,af.bind(null,n,e),r)}function Jl(){}function cf(e,n){var r=In();n=n===void 0?null:n;var i=r.memoizedState;return i!==null&&n!==null&&Gl(n,i[1])?i[0]:(r.memoizedState=[e,n],e)}function uf(e,n){var r=In();n=n===void 0?null:n;var i=r.memoizedState;return i!==null&&n!==null&&Gl(n,i[1])?i[0]:(e=e(),r.memoizedState=[e,n],e)}function df(e,n,r){return(eo&21)===0?(e.baseState&&(e.baseState=!1,sn=!0),e.memoizedState=r):(Fn(r,n)||(r=pi(),dt.lanes|=r,to|=r,e.baseState=!0),n)}function hg(e,n){var r=qe;qe=r!==0&&4>r?r:4,e(!0);var i=Wl.transition;Wl.transition={};try{e(!1),n()}finally{qe=r,Wl.transition=i}}function ff(){return In().memoizedState}function mg(e,n,r){var i=Pr(e);if(r={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null},pf(e))hf(n,r);else if(r=Ud(e,n,r,i),r!==null){var c=tn();Vn(r,e,i,c),mf(r,n,i)}}function gg(e,n,r){var i=Pr(e),c={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null};if(pf(e))hf(n,c);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,m=u(f,r);if(c.hasEagerState=!0,c.eagerState=m,Fn(m,f)){var v=n.interleaved;v===null?(c.next=c,Fl(n)):(c.next=v.next,v.next=c),n.interleaved=c;return}}catch{}finally{}r=Ud(e,n,c,i),r!==null&&(c=tn(),Vn(r,e,i,c),mf(r,n,i))}}function pf(e){var n=e.alternate;return e===dt||n!==null&&n===dt}function hf(e,n){Ts=Hi=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function mf(e,n,r){if((r&4194240)!==0){var i=n.lanes;i&=e.pendingLanes,r|=i,n.lanes=r,wo(e,r)}}var Wi={readContext:_n,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useInsertionEffect:qt,useLayoutEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useMutableSource:qt,useSyncExternalStore:qt,useId:qt,unstable_isNewReconciler:!1},xg={readContext:_n,useCallback:function(e,n){return nr().memoizedState=[e,n===void 0?null:n],e},useContext:_n,useEffect:rf,useImperativeHandle:function(e,n,r){return r=r!=null?r.concat([e]):null,Ui(4194308,4,af.bind(null,n,e),r)},useLayoutEffect:function(e,n){return Ui(4194308,4,e,n)},useInsertionEffect:function(e,n){return Ui(4,2,e,n)},useMemo:function(e,n){var r=nr();return n=n===void 0?null:n,e=e(),r.memoizedState=[e,n],e},useReducer:function(e,n,r){var i=nr();return n=r!==void 0?r(n):n,i.memoizedState=i.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},i.queue=e,e=e.dispatch=mg.bind(null,dt,e),[i.memoizedState,e]},useRef:function(e){var n=nr();return e={current:e},n.memoizedState=e},useState:tf,useDebugValue:Jl,useDeferredValue:function(e){return nr().memoizedState=e},useTransition:function(){var e=tf(!1),n=e[0];return e=hg.bind(null,e[1]),nr().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,r){var i=dt,c=nr();if(lt){if(r===void 0)throw Error(a(407));r=r()}else{if(r=n(),Lt===null)throw Error(a(349));(eo&30)!==0||Qd(i,n,r)}c.memoizedState=r;var u={value:r,getSnapshot:n};return c.queue=u,rf(Jd.bind(null,i,u,e),[e]),i.flags|=2048,Ls(9,Xd.bind(null,i,u,r,n),void 0,null),r},useId:function(){var e=nr(),n=Lt.identifierPrefix;if(lt){var r=mr,i=hr;r=(i&~(1<<32-Jt(i)-1)).toString(32)+r,n=":"+n+"R"+r,r=As++,0<r&&(n+="H"+r.toString(32)),n+=":"}else r=pg++,n=":"+n+"r"+r.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},yg={readContext:_n,useCallback:cf,useContext:_n,useEffect:Xl,useImperativeHandle:lf,useInsertionEffect:of,useLayoutEffect:sf,useMemo:uf,useReducer:Kl,useRef:nf,useState:function(){return Kl(Ms)},useDebugValue:Jl,useDeferredValue:function(e){var n=In();return df(n,Ct.memoizedState,e)},useTransition:function(){var e=Kl(Ms)[0],n=In().memoizedState;return[e,n]},useMutableSource:Yd,useSyncExternalStore:Kd,useId:ff,unstable_isNewReconciler:!1},bg={readContext:_n,useCallback:cf,useContext:_n,useEffect:Xl,useImperativeHandle:lf,useInsertionEffect:of,useLayoutEffect:sf,useMemo:uf,useReducer:Ql,useRef:nf,useState:function(){return Ql(Ms)},useDebugValue:Jl,useDeferredValue:function(e){var n=In();return Ct===null?n.memoizedState=e:df(n,Ct.memoizedState,e)},useTransition:function(){var e=Ql(Ms)[0],n=In().memoizedState;return[e,n]},useMutableSource:Yd,useSyncExternalStore:Kd,useId:ff,unstable_isNewReconciler:!1};function Bn(e,n){if(e&&e.defaultProps){n=V({},n),e=e.defaultProps;for(var r in e)n[r]===void 0&&(n[r]=e[r]);return n}return n}function Zl(e,n,r,i){n=e.memoizedState,r=r(i,n),r=r==null?n:V({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Gi={isMounted:function(e){return(e=e._reactInternals)?Xe(e)===e:!1},enqueueSetState:function(e,n,r){e=e._reactInternals;var i=tn(),c=Pr(e),u=xr(i,c);u.payload=n,r!=null&&(u.callback=r),n=Ar(e,u,c),n!==null&&(Vn(n,e,c,i),Oi(n,e,c))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var i=tn(),c=Pr(e),u=xr(i,c);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=Ar(e,u,c),n!==null&&(Vn(n,e,c,i),Oi(n,e,c))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=tn(),i=Pr(e),c=xr(r,i);c.tag=2,n!=null&&(c.callback=n),n=Ar(e,c,i),n!==null&&(Vn(n,e,i,r),Oi(n,e,i))}};function gf(e,n,r,i,c,u,f){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,u,f):n.prototype&&n.prototype.isPureReactComponent?!ws(r,i)||!ws(c,u):!0}function xf(e,n,r){var i=!1,c=$r,u=n.contextType;return typeof u=="object"&&u!==null?u=_n(u):(c=on(n)?Kr:Gt.current,i=n.contextTypes,u=(i=i!=null)?To(e,c):$r),n=new n(r,u),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Gi,e.stateNode=n,n._reactInternals=e,i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=c,e.__reactInternalMemoizedMaskedChildContext=u),n}function yf(e,n,r,i){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,i),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,i),n.state!==e&&Gi.enqueueReplaceState(n,n.state,null)}function ec(e,n,r,i){var c=e.stateNode;c.props=r,c.state=e.memoizedState,c.refs={},Dl(e);var u=n.contextType;typeof u=="object"&&u!==null?c.context=_n(u):(u=on(n)?Kr:Gt.current,c.context=To(e,u)),c.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Zl(e,n,u,r),c.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Gi.enqueueReplaceState(c,c.state,null),Fi(e,r,c,i),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308)}function Do(e,n){try{var r="",i=n;do r+=ke(i),i=i.return;while(i);var c=r}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:e,source:n,stack:c,digest:null}}function tc(e,n,r){return{value:e,source:null,stack:r??null,digest:n??null}}function nc(e,n){try{console.error(n.value)}catch(r){setTimeout(function(){throw r})}}var vg=typeof WeakMap=="function"?WeakMap:Map;function bf(e,n,r){r=xr(-1,r),r.tag=3,r.payload={element:null};var i=n.value;return r.callback=function(){Zi||(Zi=!0,xc=i),nc(e,n)},r}function vf(e,n,r){r=xr(-1,r),r.tag=3;var i=e.type.getDerivedStateFromError;if(typeof i=="function"){var c=n.value;r.payload=function(){return i(c)},r.callback=function(){nc(e,n)}}var u=e.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(r.callback=function(){nc(e,n),typeof i!="function"&&(Lr===null?Lr=new Set([this]):Lr.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),r}function wf(e,n,r){var i=e.pingCache;if(i===null){i=e.pingCache=new vg;var c=new Set;i.set(n,c)}else c=i.get(n),c===void 0&&(c=new Set,i.set(n,c));c.has(r)||(c.add(r),e=Mg.bind(null,e,n,r),n.then(e,e))}function Sf(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function kf(e,n,r,i,c){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(n=xr(-1,1),n.tag=2,Ar(r,n,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=c,e)}var wg=ne.ReactCurrentOwner,sn=!1;function en(e,n,r,i){n.child=e===null?Hd(n,null,r,i):zo(n,e.child,r,i)}function Ef(e,n,r,i,c){r=r.render;var u=n.ref;return Oo(n,c),i=ql(e,n,r,i,u,c),r=Yl(),e!==null&&!sn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~c,yr(e,n,c)):(lt&&r&&$l(n),n.flags|=1,en(e,n,i,c),n.child)}function jf(e,n,r,i,c){if(e===null){var u=r.type;return typeof u=="function"&&!Ec(u)&&u.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(n.tag=15,n.type=u,Cf(e,n,u,i,c)):(e=sa(r.type,null,i,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,(e.lanes&c)===0){var f=u.memoizedProps;if(r=r.compare,r=r!==null?r:ws,r(f,i)&&e.ref===n.ref)return yr(e,n,c)}return n.flags|=1,e=Fr(u,i),e.ref=n.ref,e.return=n,n.child=e}function Cf(e,n,r,i,c){if(e!==null){var u=e.memoizedProps;if(ws(u,i)&&e.ref===n.ref)if(sn=!1,n.pendingProps=i=u,(e.lanes&c)!==0)(e.flags&131072)!==0&&(sn=!0);else return n.lanes=e.lanes,yr(e,n,c)}return rc(e,n,r,i,c)}function Nf(e,n,r){var i=n.pendingProps,c=i.children,u=e!==null?e.memoizedState:null;if(i.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},rt(Ho,vn),vn|=r;else{if((r&1073741824)===0)return e=u!==null?u.baseLanes|r:r,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,rt(Ho,vn),vn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=u!==null?u.baseLanes:r,rt(Ho,vn),vn|=i}else u!==null?(i=u.baseLanes|r,n.memoizedState=null):i=r,rt(Ho,vn),vn|=i;return en(e,n,c,r),n.child}function _f(e,n){var r=n.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(n.flags|=512,n.flags|=2097152)}function rc(e,n,r,i,c){var u=on(r)?Kr:Gt.current;return u=To(n,u),Oo(n,c),r=ql(e,n,r,i,u,c),i=Yl(),e!==null&&!sn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~c,yr(e,n,c)):(lt&&i&&$l(n),n.flags|=1,en(e,n,r,c),n.child)}function If(e,n,r,i,c){if(on(r)){var u=!0;$i(n)}else u=!1;if(Oo(n,c),n.stateNode===null)Yi(e,n),xf(n,r,i),ec(n,r,i,c),i=!0;else if(e===null){var f=n.stateNode,m=n.memoizedProps;f.props=m;var v=f.context,R=r.contextType;typeof R=="object"&&R!==null?R=_n(R):(R=on(r)?Kr:Gt.current,R=To(n,R));var G=r.getDerivedStateFromProps,Y=typeof G=="function"||typeof f.getSnapshotBeforeUpdate=="function";Y||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(m!==i||v!==R)&&yf(n,f,i,R),Tr=!1;var W=n.memoizedState;f.state=W,Fi(n,i,f,c),v=n.memoizedState,m!==i||W!==v||rn.current||Tr?(typeof G=="function"&&(Zl(n,r,G,i),v=n.memoizedState),(m=Tr||gf(n,r,m,i,W,v,R))?(Y||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=i,n.memoizedState=v),f.props=i,f.state=v,f.context=R,i=m):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),i=!1)}else{f=n.stateNode,Vd(e,n),m=n.memoizedProps,R=n.type===n.elementType?m:Bn(n.type,m),f.props=R,Y=n.pendingProps,W=f.context,v=r.contextType,typeof v=="object"&&v!==null?v=_n(v):(v=on(r)?Kr:Gt.current,v=To(n,v));var ce=r.getDerivedStateFromProps;(G=typeof ce=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(m!==Y||W!==v)&&yf(n,f,i,v),Tr=!1,W=n.memoizedState,f.state=W,Fi(n,i,f,c);var ye=n.memoizedState;m!==Y||W!==ye||rn.current||Tr?(typeof ce=="function"&&(Zl(n,r,ce,i),ye=n.memoizedState),(R=Tr||gf(n,r,R,i,W,ye,v)||!1)?(G||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(i,ye,v),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(i,ye,v)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||m===e.memoizedProps&&W===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&W===e.memoizedState||(n.flags|=1024),n.memoizedProps=i,n.memoizedState=ye),f.props=i,f.state=ye,f.context=v,i=R):(typeof f.componentDidUpdate!="function"||m===e.memoizedProps&&W===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&W===e.memoizedState||(n.flags|=1024),i=!1)}return oc(e,n,r,i,u,c)}function oc(e,n,r,i,c,u){_f(e,n);var f=(n.flags&128)!==0;if(!i&&!f)return c&&Ad(n,r,!1),yr(e,n,u);i=n.stateNode,wg.current=n;var m=f&&typeof r.getDerivedStateFromError!="function"?null:i.render();return n.flags|=1,e!==null&&f?(n.child=zo(n,e.child,null,u),n.child=zo(n,null,m,u)):en(e,n,m,u),n.memoizedState=i.state,c&&Ad(n,r,!0),n.child}function $f(e){var n=e.stateNode;n.pendingContext?Rd(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Rd(e,n.context,!1),Bl(e,n.containerInfo)}function Rf(e,n,r,i,c){return Lo(),Ml(c),n.flags|=256,en(e,n,r,i),n.child}var sc={dehydrated:null,treeContext:null,retryLane:0};function ic(e){return{baseLanes:e,cachePool:null,transitions:null}}function Tf(e,n,r){var i=n.pendingProps,c=ut.current,u=!1,f=(n.flags&128)!==0,m;if((m=f)||(m=e!==null&&e.memoizedState===null?!1:(c&2)!==0),m?(u=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(c|=1),rt(ut,c&1),e===null)return Al(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=i.children,e=i.fallback,u?(i=n.mode,u=n.child,f={mode:"hidden",children:f},(i&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=ia(f,i,0,null),e=so(e,i,r,null),u.return=n,e.return=n,u.sibling=e,n.child=u,n.child.memoizedState=ic(r),n.memoizedState=sc,e):ac(n,f));if(c=e.memoizedState,c!==null&&(m=c.dehydrated,m!==null))return Sg(e,n,f,i,m,c,r);if(u){u=i.fallback,f=n.mode,c=e.child,m=c.sibling;var v={mode:"hidden",children:i.children};return(f&1)===0&&n.child!==c?(i=n.child,i.childLanes=0,i.pendingProps=v,n.deletions=null):(i=Fr(c,v),i.subtreeFlags=c.subtreeFlags&14680064),m!==null?u=Fr(m,u):(u=so(u,f,r,null),u.flags|=2),u.return=n,i.return=n,i.sibling=u,n.child=i,i=u,u=n.child,f=e.child.memoizedState,f=f===null?ic(r):{baseLanes:f.baseLanes|r,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=e.childLanes&~r,n.memoizedState=sc,i}return u=e.child,e=u.sibling,i=Fr(u,{mode:"visible",children:i.children}),(n.mode&1)===0&&(i.lanes=r),i.return=n,i.sibling=null,e!==null&&(r=n.deletions,r===null?(n.deletions=[e],n.flags|=16):r.push(e)),n.child=i,n.memoizedState=null,i}function ac(e,n){return n=ia({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function qi(e,n,r,i){return i!==null&&Ml(i),zo(n,e.child,null,r),e=ac(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Sg(e,n,r,i,c,u,f){if(r)return n.flags&256?(n.flags&=-257,i=tc(Error(a(422))),qi(e,n,f,i)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(u=i.fallback,c=n.mode,i=ia({mode:"visible",children:i.children},c,0,null),u=so(u,c,f,null),u.flags|=2,i.return=n,u.return=n,i.sibling=u,n.child=i,(n.mode&1)!==0&&zo(n,e.child,null,f),n.child.memoizedState=ic(f),n.memoizedState=sc,u);if((n.mode&1)===0)return qi(e,n,f,null);if(c.data==="$!"){if(i=c.nextSibling&&c.nextSibling.dataset,i)var m=i.dgst;return i=m,u=Error(a(419)),i=tc(u,i,void 0),qi(e,n,f,i)}if(m=(f&e.childLanes)!==0,sn||m){if(i=Lt,i!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(i.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,gr(e,c),Vn(i,e,c,-1))}return kc(),i=tc(Error(a(421))),qi(e,n,f,i)}return c.data==="$?"?(n.flags|=128,n.child=e.child,n=Lg.bind(null,e),c._reactRetry=n,null):(e=u.treeContext,bn=_r(c.nextSibling),yn=n,lt=!0,Dn=null,e!==null&&(Cn[Nn++]=hr,Cn[Nn++]=mr,Cn[Nn++]=Qr,hr=e.id,mr=e.overflow,Qr=n),n=ac(n,i.children),n.flags|=4096,n)}function Af(e,n,r){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n),Ol(e.return,n,r)}function lc(e,n,r,i,c){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:i,tail:r,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=i,u.tail=r,u.tailMode=c)}function Mf(e,n,r){var i=n.pendingProps,c=i.revealOrder,u=i.tail;if(en(e,n,i.children,r),i=ut.current,(i&2)!==0)i=i&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Af(e,r,n);else if(e.tag===19)Af(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}if(rt(ut,i),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(r=n.child,c=null;r!==null;)e=r.alternate,e!==null&&Di(e)===null&&(c=r),r=r.sibling;r=c,r===null?(c=n.child,n.child=null):(c=r.sibling,r.sibling=null),lc(n,!1,c,r,u);break;case"backwards":for(r=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&Di(e)===null){n.child=c;break}e=c.sibling,c.sibling=r,r=c,c=e}lc(n,!0,r,null,u);break;case"together":lc(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Yi(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function yr(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),to|=n.lanes,(r&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(a(153));if(n.child!==null){for(e=n.child,r=Fr(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=Fr(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function kg(e,n,r){switch(n.tag){case 3:$f(n),Lo();break;case 5:qd(n);break;case 1:on(n.type)&&$i(n);break;case 4:Bl(n,n.stateNode.containerInfo);break;case 10:var i=n.type._context,c=n.memoizedProps.value;rt(zi,i._currentValue),i._currentValue=c;break;case 13:if(i=n.memoizedState,i!==null)return i.dehydrated!==null?(rt(ut,ut.current&1),n.flags|=128,null):(r&n.child.childLanes)!==0?Tf(e,n,r):(rt(ut,ut.current&1),e=yr(e,n,r),e!==null?e.sibling:null);rt(ut,ut.current&1);break;case 19:if(i=(r&n.childLanes)!==0,(e.flags&128)!==0){if(i)return Mf(e,n,r);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),rt(ut,ut.current),i)break;return null;case 22:case 23:return n.lanes=0,Nf(e,n,r)}return yr(e,n,r)}var Lf,cc,zf,Pf;Lf=function(e,n){for(var r=n.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},cc=function(){},zf=function(e,n,r,i){var c=e.memoizedProps;if(c!==i){e=n.stateNode,Zr(tr.current);var u=null;switch(r){case"input":c=yt(e,c),i=yt(e,i),u=[];break;case"select":c=V({},c,{value:void 0}),i=V({},i,{value:void 0}),u=[];break;case"textarea":c=dn(e,c),i=dn(e,i),u=[];break;default:typeof c.onClick!="function"&&typeof i.onClick=="function"&&(e.onclick=Ni)}kn(r,i);var f;r=null;for(R in c)if(!i.hasOwnProperty(R)&&c.hasOwnProperty(R)&&c[R]!=null)if(R==="style"){var m=c[R];for(f in m)m.hasOwnProperty(f)&&(r||(r={}),r[f]="")}else R!=="dangerouslySetInnerHTML"&&R!=="children"&&R!=="suppressContentEditableWarning"&&R!=="suppressHydrationWarning"&&R!=="autoFocus"&&(d.hasOwnProperty(R)?u||(u=[]):(u=u||[]).push(R,null));for(R in i){var v=i[R];if(m=c!=null?c[R]:void 0,i.hasOwnProperty(R)&&v!==m&&(v!=null||m!=null))if(R==="style")if(m){for(f in m)!m.hasOwnProperty(f)||v&&v.hasOwnProperty(f)||(r||(r={}),r[f]="");for(f in v)v.hasOwnProperty(f)&&m[f]!==v[f]&&(r||(r={}),r[f]=v[f])}else r||(u||(u=[]),u.push(R,r)),r=v;else R==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,m=m?m.__html:void 0,v!=null&&m!==v&&(u=u||[]).push(R,v)):R==="children"?typeof v!="string"&&typeof v!="number"||(u=u||[]).push(R,""+v):R!=="suppressContentEditableWarning"&&R!=="suppressHydrationWarning"&&(d.hasOwnProperty(R)?(v!=null&&R==="onScroll"&&ot("scroll",e),u||m===v||(u=[])):(u=u||[]).push(R,v))}r&&(u=u||[]).push("style",r);var R=u;(n.updateQueue=R)&&(n.flags|=4)}},Pf=function(e,n,r,i){r!==i&&(n.flags|=4)};function zs(e,n){if(!lt)switch(e.tailMode){case"hidden":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var i=null;r!==null;)r.alternate!==null&&(i=r),r=r.sibling;i===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Yt(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,i=0;if(n)for(var c=e.child;c!==null;)r|=c.lanes|c.childLanes,i|=c.subtreeFlags&14680064,i|=c.flags&14680064,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)r|=c.lanes|c.childLanes,i|=c.subtreeFlags,i|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=i,e.childLanes=r,n}function Eg(e,n,r){var i=n.pendingProps;switch(Rl(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Yt(n),null;case 1:return on(n.type)&&Ii(),Yt(n),null;case 3:return i=n.stateNode,Fo(),st(rn),st(Gt),Vl(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(Mi(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Dn!==null&&(vc(Dn),Dn=null))),cc(e,n),Yt(n),null;case 5:Hl(n);var c=Zr(Rs.current);if(r=n.type,e!==null&&n.stateNode!=null)zf(e,n,r,i,c),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!i){if(n.stateNode===null)throw Error(a(166));return Yt(n),null}if(e=Zr(tr.current),Mi(n)){i=n.stateNode,r=n.type;var u=n.memoizedProps;switch(i[er]=n,i[Cs]=u,e=(n.mode&1)!==0,r){case"dialog":ot("cancel",i),ot("close",i);break;case"iframe":case"object":case"embed":ot("load",i);break;case"video":case"audio":for(c=0;c<ks.length;c++)ot(ks[c],i);break;case"source":ot("error",i);break;case"img":case"image":case"link":ot("error",i),ot("load",i);break;case"details":ot("toggle",i);break;case"input":gt(i,u),ot("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!u.multiple},ot("invalid",i);break;case"textarea":tt(i,u),ot("invalid",i)}kn(r,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var m=u[f];f==="children"?typeof m=="string"?i.textContent!==m&&(u.suppressHydrationWarning!==!0&&Ci(i.textContent,m,e),c=["children",m]):typeof m=="number"&&i.textContent!==""+m&&(u.suppressHydrationWarning!==!0&&Ci(i.textContent,m,e),c=["children",""+m]):d.hasOwnProperty(f)&&m!=null&&f==="onScroll"&&ot("scroll",i)}switch(r){case"input":jt(i),un(i,u,!0);break;case"textarea":jt(i),Q(i);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(i.onclick=Ni)}i=c,n.updateQueue=i,i!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=fn(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof i.is=="string"?e=f.createElement(r,{is:i.is}):(e=f.createElement(r),r==="select"&&(f=e,i.multiple?f.multiple=!0:i.size&&(f.size=i.size))):e=f.createElementNS(e,r),e[er]=n,e[Cs]=i,Lf(e,n,!1,!1),n.stateNode=e;e:{switch(f=Dt(r,i),r){case"dialog":ot("cancel",e),ot("close",e),c=i;break;case"iframe":case"object":case"embed":ot("load",e),c=i;break;case"video":case"audio":for(c=0;c<ks.length;c++)ot(ks[c],e);c=i;break;case"source":ot("error",e),c=i;break;case"img":case"image":case"link":ot("error",e),ot("load",e),c=i;break;case"details":ot("toggle",e),c=i;break;case"input":gt(e,i),c=yt(e,i),ot("invalid",e);break;case"option":c=i;break;case"select":e._wrapperState={wasMultiple:!!i.multiple},c=V({},i,{value:void 0}),ot("invalid",e);break;case"textarea":tt(e,i),c=dn(e,i),ot("invalid",e);break;default:c=i}kn(r,c),m=c;for(u in m)if(m.hasOwnProperty(u)){var v=m[u];u==="style"?vt(e,v):u==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,v!=null&&ct(e,v)):u==="children"?typeof v=="string"?(r!=="textarea"||v!=="")&&et(e,v):typeof v=="number"&&et(e,""+v):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?v!=null&&u==="onScroll"&&ot("scroll",e):v!=null&&E(e,u,v,f))}switch(r){case"input":jt(e),un(e,i,!1);break;case"textarea":jt(e),Q(e);break;case"option":i.value!=null&&e.setAttribute("value",""+pe(i.value));break;case"select":e.multiple=!!i.multiple,u=i.value,u!=null?Ft(e,!!i.multiple,u,!1):i.defaultValue!=null&&Ft(e,!!i.multiple,i.defaultValue,!0);break;default:typeof c.onClick=="function"&&(e.onclick=Ni)}switch(r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Yt(n),null;case 6:if(e&&n.stateNode!=null)Pf(e,n,e.memoizedProps,i);else{if(typeof i!="string"&&n.stateNode===null)throw Error(a(166));if(r=Zr(Rs.current),Zr(tr.current),Mi(n)){if(i=n.stateNode,r=n.memoizedProps,i[er]=n,(u=i.nodeValue!==r)&&(e=yn,e!==null))switch(e.tag){case 3:Ci(i.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ci(i.nodeValue,r,(e.mode&1)!==0)}u&&(n.flags|=4)}else i=(r.nodeType===9?r:r.ownerDocument).createTextNode(i),i[er]=n,n.stateNode=i}return Yt(n),null;case 13:if(st(ut),i=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(lt&&bn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Fd(),Lo(),n.flags|=98560,u=!1;else if(u=Mi(n),i!==null&&i.dehydrated!==null){if(e===null){if(!u)throw Error(a(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[er]=n}else Lo(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Yt(n),u=!1}else Dn!==null&&(vc(Dn),Dn=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=r,n):(i=i!==null,i!==(e!==null&&e.memoizedState!==null)&&i&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(ut.current&1)!==0?Nt===0&&(Nt=3):kc())),n.updateQueue!==null&&(n.flags|=4),Yt(n),null);case 4:return Fo(),cc(e,n),e===null&&Es(n.stateNode.containerInfo),Yt(n),null;case 10:return Pl(n.type._context),Yt(n),null;case 17:return on(n.type)&&Ii(),Yt(n),null;case 19:if(st(ut),u=n.memoizedState,u===null)return Yt(n),null;if(i=(n.flags&128)!==0,f=u.rendering,f===null)if(i)zs(u,!1);else{if(Nt!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Di(e),f!==null){for(n.flags|=128,zs(u,!1),i=f.updateQueue,i!==null&&(n.updateQueue=i,n.flags|=4),n.subtreeFlags=0,i=r,r=n.child;r!==null;)u=r,e=i,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=e,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,e=f.dependencies,u.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return rt(ut,ut.current&1|2),n.child}e=e.sibling}u.tail!==null&&Be()>Uo&&(n.flags|=128,i=!0,zs(u,!1),n.lanes=4194304)}else{if(!i)if(e=Di(f),e!==null){if(n.flags|=128,i=!0,r=e.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),zs(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!lt)return Yt(n),null}else 2*Be()-u.renderingStartTime>Uo&&r!==1073741824&&(n.flags|=128,i=!0,zs(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(r=u.last,r!==null?r.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=Be(),n.sibling=null,r=ut.current,rt(ut,i?r&1|2:r&1),n):(Yt(n),null);case 22:case 23:return Sc(),i=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(n.flags|=8192),i&&(n.mode&1)!==0?(vn&1073741824)!==0&&(Yt(n),n.subtreeFlags&6&&(n.flags|=8192)):Yt(n),null;case 24:return null;case 25:return null}throw Error(a(156,n.tag))}function jg(e,n){switch(Rl(n),n.tag){case 1:return on(n.type)&&Ii(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Fo(),st(rn),st(Gt),Vl(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return Hl(n),null;case 13:if(st(ut),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(a(340));Lo()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return st(ut),null;case 4:return Fo(),null;case 10:return Pl(n.type._context),null;case 22:case 23:return Sc(),null;case 24:return null;default:return null}}var Ki=!1,Kt=!1,Cg=typeof WeakSet=="function"?WeakSet:Set,me=null;function Bo(e,n){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(i){ht(e,n,i)}else r.current=null}function uc(e,n,r){try{r()}catch(i){ht(e,n,i)}}var Of=!1;function Ng(e,n){if(Sl=mi,e=md(),hl(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var c=i.anchorOffset,u=i.focusNode;i=i.focusOffset;try{r.nodeType,u.nodeType}catch{r=null;break e}var f=0,m=-1,v=-1,R=0,G=0,Y=e,W=null;t:for(;;){for(var ce;Y!==r||c!==0&&Y.nodeType!==3||(m=f+c),Y!==u||i!==0&&Y.nodeType!==3||(v=f+i),Y.nodeType===3&&(f+=Y.nodeValue.length),(ce=Y.firstChild)!==null;)W=Y,Y=ce;for(;;){if(Y===e)break t;if(W===r&&++R===c&&(m=f),W===u&&++G===i&&(v=f),(ce=Y.nextSibling)!==null)break;Y=W,W=Y.parentNode}Y=ce}r=m===-1||v===-1?null:{start:m,end:v}}else r=null}r=r||{start:0,end:0}}else r=null;for(kl={focusedElem:e,selectionRange:r},mi=!1,me=n;me!==null;)if(n=me,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,me=e;else for(;me!==null;){n=me;try{var ye=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(ye!==null){var ve=ye.memoizedProps,xt=ye.memoizedState,j=n.stateNode,w=j.getSnapshotBeforeUpdate(n.elementType===n.type?ve:Bn(n.type,ve),xt);j.__reactInternalSnapshotBeforeUpdate=w}break;case 3:var N=n.stateNode.containerInfo;N.nodeType===1?N.textContent="":N.nodeType===9&&N.documentElement&&N.removeChild(N.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(a(163))}}catch(J){ht(n,n.return,J)}if(e=n.sibling,e!==null){e.return=n.return,me=e;break}me=n.return}return ye=Of,Of=!1,ye}function Ps(e,n,r){var i=n.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var c=i=i.next;do{if((c.tag&e)===e){var u=c.destroy;c.destroy=void 0,u!==void 0&&uc(n,r,u)}c=c.next}while(c!==i)}}function Qi(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var i=r.create;r.destroy=i()}r=r.next}while(r!==n)}}function dc(e){var n=e.ref;if(n!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof n=="function"?n(e):n.current=e}}function Ff(e){var n=e.alternate;n!==null&&(e.alternate=null,Ff(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[er],delete n[Cs],delete n[Nl],delete n[cg],delete n[ug])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Df(e){return e.tag===5||e.tag===3||e.tag===4}function Bf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Df(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fc(e,n,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,n?r.nodeType===8?r.parentNode.insertBefore(e,n):r.insertBefore(e,n):(r.nodeType===8?(n=r.parentNode,n.insertBefore(e,r)):(n=r,n.appendChild(e)),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=Ni));else if(i!==4&&(e=e.child,e!==null))for(fc(e,n,r),e=e.sibling;e!==null;)fc(e,n,r),e=e.sibling}function pc(e,n,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,n?r.insertBefore(e,n):r.appendChild(e);else if(i!==4&&(e=e.child,e!==null))for(pc(e,n,r),e=e.sibling;e!==null;)pc(e,n,r),e=e.sibling}var Ht=null,Hn=!1;function Mr(e,n,r){for(r=r.child;r!==null;)Hf(e,n,r),r=r.sibling}function Hf(e,n,r){if(jn&&typeof jn.onCommitFiberUnmount=="function")try{jn.onCommitFiberUnmount(go,r)}catch{}switch(r.tag){case 5:Kt||Bo(r,n);case 6:var i=Ht,c=Hn;Ht=null,Mr(e,n,r),Ht=i,Hn=c,Ht!==null&&(Hn?(e=Ht,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Ht.removeChild(r.stateNode));break;case 18:Ht!==null&&(Hn?(e=Ht,r=r.stateNode,e.nodeType===8?Cl(e.parentNode,r):e.nodeType===1&&Cl(e,r),ms(e)):Cl(Ht,r.stateNode));break;case 4:i=Ht,c=Hn,Ht=r.stateNode.containerInfo,Hn=!0,Mr(e,n,r),Ht=i,Hn=c;break;case 0:case 11:case 14:case 15:if(!Kt&&(i=r.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){c=i=i.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&uc(r,n,f),c=c.next}while(c!==i)}Mr(e,n,r);break;case 1:if(!Kt&&(Bo(r,n),i=r.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=r.memoizedProps,i.state=r.memoizedState,i.componentWillUnmount()}catch(m){ht(r,n,m)}Mr(e,n,r);break;case 21:Mr(e,n,r);break;case 22:r.mode&1?(Kt=(i=Kt)||r.memoizedState!==null,Mr(e,n,r),Kt=i):Mr(e,n,r);break;default:Mr(e,n,r)}}function Uf(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new Cg),n.forEach(function(i){var c=zg.bind(null,e,i);r.has(i)||(r.add(i),i.then(c,c))})}}function Un(e,n){var r=n.deletions;if(r!==null)for(var i=0;i<r.length;i++){var c=r[i];try{var u=e,f=n,m=f;e:for(;m!==null;){switch(m.tag){case 5:Ht=m.stateNode,Hn=!1;break e;case 3:Ht=m.stateNode.containerInfo,Hn=!0;break e;case 4:Ht=m.stateNode.containerInfo,Hn=!0;break e}m=m.return}if(Ht===null)throw Error(a(160));Hf(u,f,c),Ht=null,Hn=!1;var v=c.alternate;v!==null&&(v.return=null),c.return=null}catch(R){ht(c,n,R)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Vf(n,e),n=n.sibling}function Vf(e,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Un(n,e),rr(e),i&4){try{Ps(3,e,e.return),Qi(3,e)}catch(ve){ht(e,e.return,ve)}try{Ps(5,e,e.return)}catch(ve){ht(e,e.return,ve)}}break;case 1:Un(n,e),rr(e),i&512&&r!==null&&Bo(r,r.return);break;case 5:if(Un(n,e),rr(e),i&512&&r!==null&&Bo(r,r.return),e.flags&32){var c=e.stateNode;try{et(c,"")}catch(ve){ht(e,e.return,ve)}}if(i&4&&(c=e.stateNode,c!=null)){var u=e.memoizedProps,f=r!==null?r.memoizedProps:u,m=e.type,v=e.updateQueue;if(e.updateQueue=null,v!==null)try{m==="input"&&u.type==="radio"&&u.name!=null&&bt(c,u),Dt(m,f);var R=Dt(m,u);for(f=0;f<v.length;f+=2){var G=v[f],Y=v[f+1];G==="style"?vt(c,Y):G==="dangerouslySetInnerHTML"?ct(c,Y):G==="children"?et(c,Y):E(c,G,Y,R)}switch(m){case"input":Mn(c,u);break;case"textarea":Vt(c,u);break;case"select":var W=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var ce=u.value;ce!=null?Ft(c,!!u.multiple,ce,!1):W!==!!u.multiple&&(u.defaultValue!=null?Ft(c,!!u.multiple,u.defaultValue,!0):Ft(c,!!u.multiple,u.multiple?[]:"",!1))}c[Cs]=u}catch(ve){ht(e,e.return,ve)}}break;case 6:if(Un(n,e),rr(e),i&4){if(e.stateNode===null)throw Error(a(162));c=e.stateNode,u=e.memoizedProps;try{c.nodeValue=u}catch(ve){ht(e,e.return,ve)}}break;case 3:if(Un(n,e),rr(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{ms(n.containerInfo)}catch(ve){ht(e,e.return,ve)}break;case 4:Un(n,e),rr(e);break;case 13:Un(n,e),rr(e),c=e.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(gc=Be())),i&4&&Uf(e);break;case 22:if(G=r!==null&&r.memoizedState!==null,e.mode&1?(Kt=(R=Kt)||G,Un(n,e),Kt=R):Un(n,e),rr(e),i&8192){if(R=e.memoizedState!==null,(e.stateNode.isHidden=R)&&!G&&(e.mode&1)!==0)for(me=e,G=e.child;G!==null;){for(Y=me=G;me!==null;){switch(W=me,ce=W.child,W.tag){case 0:case 11:case 14:case 15:Ps(4,W,W.return);break;case 1:Bo(W,W.return);var ye=W.stateNode;if(typeof ye.componentWillUnmount=="function"){i=W,r=W.return;try{n=i,ye.props=n.memoizedProps,ye.state=n.memoizedState,ye.componentWillUnmount()}catch(ve){ht(i,r,ve)}}break;case 5:Bo(W,W.return);break;case 22:if(W.memoizedState!==null){qf(Y);continue}}ce!==null?(ce.return=W,me=ce):qf(Y)}G=G.sibling}e:for(G=null,Y=e;;){if(Y.tag===5){if(G===null){G=Y;try{c=Y.stateNode,R?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(m=Y.stateNode,v=Y.memoizedProps.style,f=v!=null&&v.hasOwnProperty("display")?v.display:null,m.style.display=hn("display",f))}catch(ve){ht(e,e.return,ve)}}}else if(Y.tag===6){if(G===null)try{Y.stateNode.nodeValue=R?"":Y.memoizedProps}catch(ve){ht(e,e.return,ve)}}else if((Y.tag!==22&&Y.tag!==23||Y.memoizedState===null||Y===e)&&Y.child!==null){Y.child.return=Y,Y=Y.child;continue}if(Y===e)break e;for(;Y.sibling===null;){if(Y.return===null||Y.return===e)break e;G===Y&&(G=null),Y=Y.return}G===Y&&(G=null),Y.sibling.return=Y.return,Y=Y.sibling}}break;case 19:Un(n,e),rr(e),i&4&&Uf(e);break;case 21:break;default:Un(n,e),rr(e)}}function rr(e){var n=e.flags;if(n&2){try{e:{for(var r=e.return;r!==null;){if(Df(r)){var i=r;break e}r=r.return}throw Error(a(160))}switch(i.tag){case 5:var c=i.stateNode;i.flags&32&&(et(c,""),i.flags&=-33);var u=Bf(e);pc(e,u,c);break;case 3:case 4:var f=i.stateNode.containerInfo,m=Bf(e);fc(e,m,f);break;default:throw Error(a(161))}}catch(v){ht(e,e.return,v)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function _g(e,n,r){me=e,Wf(e)}function Wf(e,n,r){for(var i=(e.mode&1)!==0;me!==null;){var c=me,u=c.child;if(c.tag===22&&i){var f=c.memoizedState!==null||Ki;if(!f){var m=c.alternate,v=m!==null&&m.memoizedState!==null||Kt;m=Ki;var R=Kt;if(Ki=f,(Kt=v)&&!R)for(me=c;me!==null;)f=me,v=f.child,f.tag===22&&f.memoizedState!==null?Yf(c):v!==null?(v.return=f,me=v):Yf(c);for(;u!==null;)me=u,Wf(u),u=u.sibling;me=c,Ki=m,Kt=R}Gf(e)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,me=u):Gf(e)}}function Gf(e){for(;me!==null;){var n=me;if((n.flags&8772)!==0){var r=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Kt||Qi(5,n);break;case 1:var i=n.stateNode;if(n.flags&4&&!Kt)if(r===null)i.componentDidMount();else{var c=n.elementType===n.type?r.memoizedProps:Bn(n.type,r.memoizedProps);i.componentDidUpdate(c,r.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&Gd(n,u,i);break;case 3:var f=n.updateQueue;if(f!==null){if(r=null,n.child!==null)switch(n.child.tag){case 5:r=n.child.stateNode;break;case 1:r=n.child.stateNode}Gd(n,f,r)}break;case 5:var m=n.stateNode;if(r===null&&n.flags&4){r=m;var v=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":v.autoFocus&&r.focus();break;case"img":v.src&&(r.src=v.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var R=n.alternate;if(R!==null){var G=R.memoizedState;if(G!==null){var Y=G.dehydrated;Y!==null&&ms(Y)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(a(163))}Kt||n.flags&512&&dc(n)}catch(W){ht(n,n.return,W)}}if(n===e){me=null;break}if(r=n.sibling,r!==null){r.return=n.return,me=r;break}me=n.return}}function qf(e){for(;me!==null;){var n=me;if(n===e){me=null;break}var r=n.sibling;if(r!==null){r.return=n.return,me=r;break}me=n.return}}function Yf(e){for(;me!==null;){var n=me;try{switch(n.tag){case 0:case 11:case 15:var r=n.return;try{Qi(4,n)}catch(v){ht(n,r,v)}break;case 1:var i=n.stateNode;if(typeof i.componentDidMount=="function"){var c=n.return;try{i.componentDidMount()}catch(v){ht(n,c,v)}}var u=n.return;try{dc(n)}catch(v){ht(n,u,v)}break;case 5:var f=n.return;try{dc(n)}catch(v){ht(n,f,v)}}}catch(v){ht(n,n.return,v)}if(n===e){me=null;break}var m=n.sibling;if(m!==null){m.return=n.return,me=m;break}me=n.return}}var Ig=Math.ceil,Xi=ne.ReactCurrentDispatcher,hc=ne.ReactCurrentOwner,$n=ne.ReactCurrentBatchConfig,Ge=0,Lt=null,St=null,Ut=0,vn=0,Ho=Ir(0),Nt=0,Os=null,to=0,Ji=0,mc=0,Fs=null,an=null,gc=0,Uo=1/0,br=null,Zi=!1,xc=null,Lr=null,ea=!1,zr=null,ta=0,Ds=0,yc=null,na=-1,ra=0;function tn(){return(Ge&6)!==0?Be():na!==-1?na:na=Be()}function Pr(e){return(e.mode&1)===0?1:(Ge&2)!==0&&Ut!==0?Ut&-Ut:fg.transition!==null?(ra===0&&(ra=pi()),ra):(e=qe,e!==0||(e=window.event,e=e===void 0?16:Ku(e.type)),e)}function Vn(e,n,r,i){if(50<Ds)throw Ds=0,yc=null,Error(a(185));Gr(e,r,i),((Ge&2)===0||e!==Lt)&&(e===Lt&&((Ge&2)===0&&(Ji|=r),Nt===4&&Or(e,Ut)),ln(e,i),r===1&&Ge===0&&(n.mode&1)===0&&(Uo=Be()+500,Ri&&Rr()))}function ln(e,n){var r=e.callbackNode;tl(e,n);var i=Wr(e,e===Lt?Ut:0);if(i===0)r!==null&&Xn(r),e.callbackNode=null,e.callbackPriority=0;else if(n=i&-i,e.callbackPriority!==n){if(r!=null&&Xn(r),n===1)e.tag===0?dg(Qf.bind(null,e)):Md(Qf.bind(null,e)),ag(function(){(Ge&6)===0&&Rr()}),r=null;else{switch(ds(i)){case 1:r=cr;break;case 4:r=ur;break;case 16:r=Jn;break;case 536870912:r=di;break;default:r=Jn}r=op(r,Kf.bind(null,e))}e.callbackPriority=n,e.callbackNode=r}}function Kf(e,n){if(na=-1,ra=0,(Ge&6)!==0)throw Error(a(327));var r=e.callbackNode;if(Vo()&&e.callbackNode!==r)return null;var i=Wr(e,e===Lt?Ut:0);if(i===0)return null;if((i&30)!==0||(i&e.expiredLanes)!==0||n)n=oa(e,i);else{n=i;var c=Ge;Ge|=2;var u=Jf();(Lt!==e||Ut!==n)&&(br=null,Uo=Be()+500,ro(e,n));do try{Tg();break}catch(m){Xf(e,m)}while(!0);zl(),Xi.current=u,Ge=c,St!==null?n=0:(Lt=null,Ut=0,n=Nt)}if(n!==0){if(n===2&&(c=vo(e),c!==0&&(i=c,n=bc(e,c))),n===1)throw r=Os,ro(e,0),Or(e,i),ln(e,Be()),r;if(n===6)Or(e,i);else{if(c=e.current.alternate,(i&30)===0&&!$g(c)&&(n=oa(e,i),n===2&&(u=vo(e),u!==0&&(i=u,n=bc(e,u))),n===1))throw r=Os,ro(e,0),Or(e,i),ln(e,Be()),r;switch(e.finishedWork=c,e.finishedLanes=i,n){case 0:case 1:throw Error(a(345));case 2:oo(e,an,br);break;case 3:if(Or(e,i),(i&130023424)===i&&(n=gc+500-Be(),10<n)){if(Wr(e,0)!==0)break;if(c=e.suspendedLanes,(c&i)!==i){tn(),e.pingedLanes|=e.suspendedLanes&c;break}e.timeoutHandle=jl(oo.bind(null,e,an,br),n);break}oo(e,an,br);break;case 4:if(Or(e,i),(i&4194240)===i)break;for(n=e.eventTimes,c=-1;0<i;){var f=31-Jt(i);u=1<<f,f=n[f],f>c&&(c=f),i&=~u}if(i=c,i=Be()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Ig(i/1960))-i,10<i){e.timeoutHandle=jl(oo.bind(null,e,an,br),i);break}oo(e,an,br);break;case 5:oo(e,an,br);break;default:throw Error(a(329))}}}return ln(e,Be()),e.callbackNode===r?Kf.bind(null,e):null}function bc(e,n){var r=Fs;return e.current.memoizedState.isDehydrated&&(ro(e,n).flags|=256),e=oa(e,n),e!==2&&(n=an,an=r,n!==null&&vc(n)),e}function vc(e){an===null?an=e:an.push.apply(an,e)}function $g(e){for(var n=e;;){if(n.flags&16384){var r=n.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var i=0;i<r.length;i++){var c=r[i],u=c.getSnapshot;c=c.value;try{if(!Fn(u(),c))return!1}catch{return!1}}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Or(e,n){for(n&=~mc,n&=~Ji,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var r=31-Jt(n),i=1<<r;e[r]=-1,n&=~i}}function Qf(e){if((Ge&6)!==0)throw Error(a(327));Vo();var n=Wr(e,0);if((n&1)===0)return ln(e,Be()),null;var r=oa(e,n);if(e.tag!==0&&r===2){var i=vo(e);i!==0&&(n=i,r=bc(e,i))}if(r===1)throw r=Os,ro(e,0),Or(e,n),ln(e,Be()),r;if(r===6)throw Error(a(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,oo(e,an,br),ln(e,Be()),null}function wc(e,n){var r=Ge;Ge|=1;try{return e(n)}finally{Ge=r,Ge===0&&(Uo=Be()+500,Ri&&Rr())}}function no(e){zr!==null&&zr.tag===0&&(Ge&6)===0&&Vo();var n=Ge;Ge|=1;var r=$n.transition,i=qe;try{if($n.transition=null,qe=1,e)return e()}finally{qe=i,$n.transition=r,Ge=n,(Ge&6)===0&&Rr()}}function Sc(){vn=Ho.current,st(Ho)}function ro(e,n){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,ig(r)),St!==null)for(r=St.return;r!==null;){var i=r;switch(Rl(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ii();break;case 3:Fo(),st(rn),st(Gt),Vl();break;case 5:Hl(i);break;case 4:Fo();break;case 13:st(ut);break;case 19:st(ut);break;case 10:Pl(i.type._context);break;case 22:case 23:Sc()}r=r.return}if(Lt=e,St=e=Fr(e.current,null),Ut=vn=n,Nt=0,Os=null,mc=Ji=to=0,an=Fs=null,Jr!==null){for(n=0;n<Jr.length;n++)if(r=Jr[n],i=r.interleaved,i!==null){r.interleaved=null;var c=i.next,u=r.pending;if(u!==null){var f=u.next;u.next=c,i.next=f}r.pending=i}Jr=null}return e}function Xf(e,n){do{var r=St;try{if(zl(),Bi.current=Wi,Hi){for(var i=dt.memoizedState;i!==null;){var c=i.queue;c!==null&&(c.pending=null),i=i.next}Hi=!1}if(eo=0,Mt=Ct=dt=null,Ts=!1,As=0,hc.current=null,r===null||r.return===null){Nt=1,Os=n,St=null;break}e:{var u=e,f=r.return,m=r,v=n;if(n=Ut,m.flags|=32768,v!==null&&typeof v=="object"&&typeof v.then=="function"){var R=v,G=m,Y=G.tag;if((G.mode&1)===0&&(Y===0||Y===11||Y===15)){var W=G.alternate;W?(G.updateQueue=W.updateQueue,G.memoizedState=W.memoizedState,G.lanes=W.lanes):(G.updateQueue=null,G.memoizedState=null)}var ce=Sf(f);if(ce!==null){ce.flags&=-257,kf(ce,f,m,u,n),ce.mode&1&&wf(u,R,n),n=ce,v=R;var ye=n.updateQueue;if(ye===null){var ve=new Set;ve.add(v),n.updateQueue=ve}else ye.add(v);break e}else{if((n&1)===0){wf(u,R,n),kc();break e}v=Error(a(426))}}else if(lt&&m.mode&1){var xt=Sf(f);if(xt!==null){(xt.flags&65536)===0&&(xt.flags|=256),kf(xt,f,m,u,n),Ml(Do(v,m));break e}}u=v=Do(v,m),Nt!==4&&(Nt=2),Fs===null?Fs=[u]:Fs.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var j=bf(u,v,n);Wd(u,j);break e;case 1:m=v;var w=u.type,N=u.stateNode;if((u.flags&128)===0&&(typeof w.getDerivedStateFromError=="function"||N!==null&&typeof N.componentDidCatch=="function"&&(Lr===null||!Lr.has(N)))){u.flags|=65536,n&=-n,u.lanes|=n;var J=vf(u,m,n);Wd(u,J);break e}}u=u.return}while(u!==null)}ep(r)}catch(we){n=we,St===r&&r!==null&&(St=r=r.return);continue}break}while(!0)}function Jf(){var e=Xi.current;return Xi.current=Wi,e===null?Wi:e}function kc(){(Nt===0||Nt===3||Nt===2)&&(Nt=4),Lt===null||(to&268435455)===0&&(Ji&268435455)===0||Or(Lt,Ut)}function oa(e,n){var r=Ge;Ge|=2;var i=Jf();(Lt!==e||Ut!==n)&&(br=null,ro(e,n));do try{Rg();break}catch(c){Xf(e,c)}while(!0);if(zl(),Ge=r,Xi.current=i,St!==null)throw Error(a(261));return Lt=null,Ut=0,Nt}function Rg(){for(;St!==null;)Zf(St)}function Tg(){for(;St!==null&&!lr();)Zf(St)}function Zf(e){var n=rp(e.alternate,e,vn);e.memoizedProps=e.pendingProps,n===null?ep(e):St=n,hc.current=null}function ep(e){var n=e;do{var r=n.alternate;if(e=n.return,(n.flags&32768)===0){if(r=Eg(r,n,vn),r!==null){St=r;return}}else{if(r=jg(r,n),r!==null){r.flags&=32767,St=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Nt=6,St=null;return}}if(n=n.sibling,n!==null){St=n;return}St=n=e}while(n!==null);Nt===0&&(Nt=5)}function oo(e,n,r){var i=qe,c=$n.transition;try{$n.transition=null,qe=1,Ag(e,n,r,i)}finally{$n.transition=c,qe=i}return null}function Ag(e,n,r,i){do Vo();while(zr!==null);if((Ge&6)!==0)throw Error(a(327));r=e.finishedWork;var c=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(a(177));e.callbackNode=null,e.callbackPriority=0;var u=r.lanes|r.childLanes;if(nl(e,u),e===Lt&&(St=Lt=null,Ut=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||ea||(ea=!0,op(Jn,function(){return Vo(),null})),u=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||u){u=$n.transition,$n.transition=null;var f=qe;qe=1;var m=Ge;Ge|=4,hc.current=null,Ng(e,r),Vf(r,e),Zm(kl),mi=!!Sl,kl=Sl=null,e.current=r,_g(r),nt(),Ge=m,qe=f,$n.transition=u}else e.current=r;if(ea&&(ea=!1,zr=e,ta=c),u=e.pendingLanes,u===0&&(Lr=null),Ja(r.stateNode),ln(e,Be()),n!==null)for(i=e.onRecoverableError,r=0;r<n.length;r++)c=n[r],i(c.value,{componentStack:c.stack,digest:c.digest});if(Zi)throw Zi=!1,e=xc,xc=null,e;return(ta&1)!==0&&e.tag!==0&&Vo(),u=e.pendingLanes,(u&1)!==0?e===yc?Ds++:(Ds=0,yc=e):Ds=0,Rr(),null}function Vo(){if(zr!==null){var e=ds(ta),n=$n.transition,r=qe;try{if($n.transition=null,qe=16>e?16:e,zr===null)var i=!1;else{if(e=zr,zr=null,ta=0,(Ge&6)!==0)throw Error(a(331));var c=Ge;for(Ge|=4,me=e.current;me!==null;){var u=me,f=u.child;if((me.flags&16)!==0){var m=u.deletions;if(m!==null){for(var v=0;v<m.length;v++){var R=m[v];for(me=R;me!==null;){var G=me;switch(G.tag){case 0:case 11:case 15:Ps(8,G,u)}var Y=G.child;if(Y!==null)Y.return=G,me=Y;else for(;me!==null;){G=me;var W=G.sibling,ce=G.return;if(Ff(G),G===R){me=null;break}if(W!==null){W.return=ce,me=W;break}me=ce}}}var ye=u.alternate;if(ye!==null){var ve=ye.child;if(ve!==null){ye.child=null;do{var xt=ve.sibling;ve.sibling=null,ve=xt}while(ve!==null)}}me=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,me=f;else e:for(;me!==null;){if(u=me,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Ps(9,u,u.return)}var j=u.sibling;if(j!==null){j.return=u.return,me=j;break e}me=u.return}}var w=e.current;for(me=w;me!==null;){f=me;var N=f.child;if((f.subtreeFlags&2064)!==0&&N!==null)N.return=f,me=N;else e:for(f=w;me!==null;){if(m=me,(m.flags&2048)!==0)try{switch(m.tag){case 0:case 11:case 15:Qi(9,m)}}catch(we){ht(m,m.return,we)}if(m===f){me=null;break e}var J=m.sibling;if(J!==null){J.return=m.return,me=J;break e}me=m.return}}if(Ge=c,Rr(),jn&&typeof jn.onPostCommitFiberRoot=="function")try{jn.onPostCommitFiberRoot(go,e)}catch{}i=!0}return i}finally{qe=r,$n.transition=n}}return!1}function tp(e,n,r){n=Do(r,n),n=bf(e,n,1),e=Ar(e,n,1),n=tn(),e!==null&&(Gr(e,1,n),ln(e,n))}function ht(e,n,r){if(e.tag===3)tp(e,e,r);else for(;n!==null;){if(n.tag===3){tp(n,e,r);break}else if(n.tag===1){var i=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Lr===null||!Lr.has(i))){e=Do(r,e),e=vf(n,e,1),n=Ar(n,e,1),e=tn(),n!==null&&(Gr(n,1,e),ln(n,e));break}}n=n.return}}function Mg(e,n,r){var i=e.pingCache;i!==null&&i.delete(n),n=tn(),e.pingedLanes|=e.suspendedLanes&r,Lt===e&&(Ut&r)===r&&(Nt===4||Nt===3&&(Ut&130023424)===Ut&&500>Be()-gc?ro(e,0):mc|=r),ln(e,n)}function np(e,n){n===0&&((e.mode&1)===0?n=1:(n=bo,bo<<=1,(bo&130023424)===0&&(bo=4194304)));var r=tn();e=gr(e,n),e!==null&&(Gr(e,n,r),ln(e,r))}function Lg(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),np(e,r)}function zg(e,n){var r=0;switch(e.tag){case 13:var i=e.stateNode,c=e.memoizedState;c!==null&&(r=c.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(a(314))}i!==null&&i.delete(n),np(e,r)}var rp;rp=function(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps||rn.current)sn=!0;else{if((e.lanes&r)===0&&(n.flags&128)===0)return sn=!1,kg(e,n,r);sn=(e.flags&131072)!==0}else sn=!1,lt&&(n.flags&1048576)!==0&&Ld(n,Ai,n.index);switch(n.lanes=0,n.tag){case 2:var i=n.type;Yi(e,n),e=n.pendingProps;var c=To(n,Gt.current);Oo(n,r),c=ql(null,n,i,e,c,r);var u=Yl();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,on(i)?(u=!0,$i(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Dl(n),c.updater=Gi,n.stateNode=c,c._reactInternals=n,ec(n,i,e,r),n=oc(null,n,i,!0,u,r)):(n.tag=0,lt&&u&&$l(n),en(null,n,c,r),n=n.child),n;case 16:i=n.elementType;e:{switch(Yi(e,n),e=n.pendingProps,c=i._init,i=c(i._payload),n.type=i,c=n.tag=Og(i),e=Bn(i,e),c){case 0:n=rc(null,n,i,e,r);break e;case 1:n=If(null,n,i,e,r);break e;case 11:n=Ef(null,n,i,e,r);break e;case 14:n=jf(null,n,i,Bn(i.type,e),r);break e}throw Error(a(306,i,""))}return n;case 0:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:Bn(i,c),rc(e,n,i,c,r);case 1:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:Bn(i,c),If(e,n,i,c,r);case 3:e:{if($f(n),e===null)throw Error(a(387));i=n.pendingProps,u=n.memoizedState,c=u.element,Vd(e,n),Fi(n,i,null,r);var f=n.memoizedState;if(i=f.element,u.isDehydrated)if(u={element:i,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Do(Error(a(423)),n),n=Rf(e,n,i,r,c);break e}else if(i!==c){c=Do(Error(a(424)),n),n=Rf(e,n,i,r,c);break e}else for(bn=_r(n.stateNode.containerInfo.firstChild),yn=n,lt=!0,Dn=null,r=Hd(n,null,i,r),n.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(Lo(),i===c){n=yr(e,n,r);break e}en(e,n,i,r)}n=n.child}return n;case 5:return qd(n),e===null&&Al(n),i=n.type,c=n.pendingProps,u=e!==null?e.memoizedProps:null,f=c.children,El(i,c)?f=null:u!==null&&El(i,u)&&(n.flags|=32),_f(e,n),en(e,n,f,r),n.child;case 6:return e===null&&Al(n),null;case 13:return Tf(e,n,r);case 4:return Bl(n,n.stateNode.containerInfo),i=n.pendingProps,e===null?n.child=zo(n,null,i,r):en(e,n,i,r),n.child;case 11:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:Bn(i,c),Ef(e,n,i,c,r);case 7:return en(e,n,n.pendingProps,r),n.child;case 8:return en(e,n,n.pendingProps.children,r),n.child;case 12:return en(e,n,n.pendingProps.children,r),n.child;case 10:e:{if(i=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,rt(zi,i._currentValue),i._currentValue=f,u!==null)if(Fn(u.value,f)){if(u.children===c.children&&!rn.current){n=yr(e,n,r);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var m=u.dependencies;if(m!==null){f=u.child;for(var v=m.firstContext;v!==null;){if(v.context===i){if(u.tag===1){v=xr(-1,r&-r),v.tag=2;var R=u.updateQueue;if(R!==null){R=R.shared;var G=R.pending;G===null?v.next=v:(v.next=G.next,G.next=v),R.pending=v}}u.lanes|=r,v=u.alternate,v!==null&&(v.lanes|=r),Ol(u.return,r,n),m.lanes|=r;break}v=v.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(a(341));f.lanes|=r,m=f.alternate,m!==null&&(m.lanes|=r),Ol(f,r,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}en(e,n,c.children,r),n=n.child}return n;case 9:return c=n.type,i=n.pendingProps.children,Oo(n,r),c=_n(c),i=i(c),n.flags|=1,en(e,n,i,r),n.child;case 14:return i=n.type,c=Bn(i,n.pendingProps),c=Bn(i.type,c),jf(e,n,i,c,r);case 15:return Cf(e,n,n.type,n.pendingProps,r);case 17:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:Bn(i,c),Yi(e,n),n.tag=1,on(i)?(e=!0,$i(n)):e=!1,Oo(n,r),xf(n,i,c),ec(n,i,c,r),oc(null,n,i,!0,e,r);case 19:return Mf(e,n,r);case 22:return Nf(e,n,r)}throw Error(a(156,n.tag))};function op(e,n){return gn(e,n)}function Pg(e,n,r,i){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Rn(e,n,r,i){return new Pg(e,n,r,i)}function Ec(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Og(e){if(typeof e=="function")return Ec(e)?1:0;if(e!=null){if(e=e.$$typeof,e===fe)return 11;if(e===$e)return 14}return 2}function Fr(e,n){var r=e.alternate;return r===null?(r=Rn(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function sa(e,n,r,i,c,u){var f=2;if(i=e,typeof e=="function")Ec(e)&&(f=1);else if(typeof e=="string")f=5;else e:switch(e){case X:return so(r.children,c,u,n);case be:f=8,c|=8;break;case $:return e=Rn(12,r,n,c|2),e.elementType=$,e.lanes=u,e;case K:return e=Rn(13,r,n,c),e.elementType=K,e.lanes=u,e;case Le:return e=Rn(19,r,n,c),e.elementType=Le,e.lanes=u,e;case Se:return ia(r,c,u,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ze:f=10;break e;case Ie:f=9;break e;case fe:f=11;break e;case $e:f=14;break e;case Oe:f=16,i=null;break e}throw Error(a(130,e==null?e:typeof e,""))}return n=Rn(f,r,n,c),n.elementType=e,n.type=i,n.lanes=u,n}function so(e,n,r,i){return e=Rn(7,e,i,n),e.lanes=r,e}function ia(e,n,r,i){return e=Rn(22,e,i,n),e.elementType=Se,e.lanes=r,e.stateNode={isHidden:!1},e}function jc(e,n,r){return e=Rn(6,e,null,n),e.lanes=r,e}function Cc(e,n,r){return n=Rn(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Fg(e,n,r,i,c){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=us(0),this.expirationTimes=us(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=us(0),this.identifierPrefix=i,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function Nc(e,n,r,i,c,u,f,m,v){return e=new Fg(e,n,r,m,v),n===1?(n=1,u===!0&&(n|=8)):n=0,u=Rn(3,null,null,n),e.current=u,u.stateNode=e,u.memoizedState={element:i,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},Dl(u),e}function Dg(e,n,r){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ie,key:i==null?null:""+i,children:e,containerInfo:n,implementation:r}}function sp(e){if(!e)return $r;e=e._reactInternals;e:{if(Xe(e)!==e||e.tag!==1)throw Error(a(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(on(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(a(171))}if(e.tag===1){var r=e.type;if(on(r))return Td(e,r,n)}return n}function ip(e,n,r,i,c,u,f,m,v){return e=Nc(r,i,!0,e,c,u,f,m,v),e.context=sp(null),r=e.current,i=tn(),c=Pr(r),u=xr(i,c),u.callback=n??null,Ar(r,u,c),e.current.lanes=c,Gr(e,c,i),ln(e,i),e}function aa(e,n,r,i){var c=n.current,u=tn(),f=Pr(c);return r=sp(r),n.context===null?n.context=r:n.pendingContext=r,n=xr(u,f),n.payload={element:e},i=i===void 0?null:i,i!==null&&(n.callback=i),e=Ar(c,n,f),e!==null&&(Vn(e,c,f,u),Oi(e,c,f)),f}function la(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function ap(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function _c(e,n){ap(e,n),(e=e.alternate)&&ap(e,n)}function Bg(){return null}var lp=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ic(e){this._internalRoot=e}ca.prototype.render=Ic.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(a(409));aa(e,n,null,null)},ca.prototype.unmount=Ic.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;no(function(){aa(null,e,null,null)}),n[fr]=null}};function ca(e){this._internalRoot=e}ca.prototype.unstable_scheduleHydration=function(e){if(e){var n=g();e={blockedOn:null,target:e,priority:n};for(var r=0;r<At.length&&n!==0&&n<At[r].priority;r++);At.splice(r,0,e),r===0&&qu(e)}};function $c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ua(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function cp(){}function Hg(e,n,r,i,c){if(c){if(typeof i=="function"){var u=i;i=function(){var R=la(f);u.call(R)}}var f=ip(n,i,e,0,null,!1,!1,"",cp);return e._reactRootContainer=f,e[fr]=f.current,Es(e.nodeType===8?e.parentNode:e),no(),f}for(;c=e.lastChild;)e.removeChild(c);if(typeof i=="function"){var m=i;i=function(){var R=la(v);m.call(R)}}var v=Nc(e,0,!1,null,null,!1,!1,"",cp);return e._reactRootContainer=v,e[fr]=v.current,Es(e.nodeType===8?e.parentNode:e),no(function(){aa(n,v,r,i)}),v}function da(e,n,r,i,c){var u=r._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var m=c;c=function(){var v=la(f);m.call(v)}}aa(n,f,e,c)}else f=Hg(r,n,e,c,i);return la(f)}fs=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var r=jr(n.pendingLanes);r!==0&&(wo(n,r|1),ln(n,Be()),(Ge&6)===0&&(Uo=Be()+500,Rr()))}break;case 13:no(function(){var i=gr(e,1);if(i!==null){var c=tn();Vn(i,e,1,c)}}),_c(e,1)}},So=function(e){if(e.tag===13){var n=gr(e,134217728);if(n!==null){var r=tn();Vn(n,e,134217728,r)}_c(e,134217728)}},ps=function(e){if(e.tag===13){var n=Pr(e),r=gr(e,n);if(r!==null){var i=tn();Vn(r,e,n,i)}_c(e,n)}},g=function(){return qe},F=function(e,n){var r=qe;try{return qe=e,n()}finally{qe=r}},H=function(e,n,r){switch(n){case"input":if(Mn(e,r),n=r.name,r.type==="radio"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<r.length;n++){var i=r[n];if(i!==e&&i.form===e.form){var c=_i(i);if(!c)throw Error(a(90));at(i),Mn(i,c)}}}break;case"textarea":Vt(e,r);break;case"select":n=r.value,n!=null&&Ft(e,!!r.multiple,n,!1)}},kr=wc,ho=no;var Ug={usingClientEntryPoint:!1,Events:[Ns,$o,_i,Pn,Kn,wc]},Bs={findFiberByHostInstance:Yr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Vg={bundleType:Bs.bundleType,version:Bs.version,rendererPackageName:Bs.rendererPackageName,rendererConfig:Bs.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ne.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Bt(e),e===null?null:e.stateNode},findFiberByHostInstance:Bs.findFiberByHostInstance||Bg,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fa.isDisabled&&fa.supportsFiber)try{go=fa.inject(Vg),jn=fa}catch{}}return cn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ug,cn.createPortal=function(e,n){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$c(n))throw Error(a(200));return Dg(e,n,null,r)},cn.createRoot=function(e,n){if(!$c(e))throw Error(a(299));var r=!1,i="",c=lp;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=Nc(e,1,!1,null,null,r,!1,i,c),e[fr]=n.current,Es(e.nodeType===8?e.parentNode:e),new Ic(n)},cn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=Bt(n),e=e===null?null:e.stateNode,e},cn.flushSync=function(e){return no(e)},cn.hydrate=function(e,n,r){if(!ua(n))throw Error(a(200));return da(null,e,n,!0,r)},cn.hydrateRoot=function(e,n,r){if(!$c(e))throw Error(a(405));var i=r!=null&&r.hydratedSources||null,c=!1,u="",f=lp;if(r!=null&&(r.unstable_strictMode===!0&&(c=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(f=r.onRecoverableError)),n=ip(n,null,e,1,r??null,c,!1,u,f),e[fr]=n.current,Es(e),i)for(e=0;e<i.length;e++)r=i[e],c=r._getVersion,c=c(r._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[r,c]:n.mutableSourceEagerHydrationData.push(r,c);return new ca(n)},cn.render=function(e,n,r){if(!ua(n))throw Error(a(200));return da(null,e,n,!1,r)},cn.unmountComponentAtNode=function(e){if(!ua(e))throw Error(a(40));return e._reactRootContainer?(no(function(){da(null,null,e,!1,function(){e._reactRootContainer=null,e[fr]=null})}),!0):!1},cn.unstable_batchedUpdates=wc,cn.unstable_renderSubtreeIntoContainer=function(e,n,r,i){if(!ua(r))throw Error(a(200));if(e==null||e._reactInternals===void 0)throw Error(a(38));return da(e,n,r,!1,i)},cn.version="18.3.1-next-f1338f8080-20240426",cn}var xp;function Zg(){if(xp)return Ac.exports;xp=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(o){console.error(o)}}return t(),Ac.exports=Jg(),Ac.exports}var yp;function e0(){if(yp)return pa;yp=1;var t=Zg();return pa.createRoot=t.createRoot,pa.hydrateRoot=t.hydrateRoot,pa}var t0=e0();const n0="modulepreload",r0=function(t){return"/"+t},bp={},po=function(o,a,l){let d=Promise.resolve();if(a&&a.length>0){let h=function(L){return Promise.all(L.map(M=>Promise.resolve(M).then(z=>({status:"fulfilled",value:z}),z=>({status:"rejected",reason:z}))))};document.getElementsByTagName("link");const x=document.querySelector("meta[property=csp-nonce]"),y=(x==null?void 0:x.nonce)||(x==null?void 0:x.getAttribute("nonce"));d=h(a.map(L=>{if(L=r0(L),L in bp)return;bp[L]=!0;const M=L.endsWith(".css"),z=M?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${L}"]${z}`))return;const O=document.createElement("link");if(O.rel=M?"stylesheet":n0,M||(O.as="script"),O.crossOrigin="",O.href=L,y&&O.setAttribute("nonce",y),document.head.appendChild(O),M)return new Promise((ee,te)=>{O.addEventListener("load",ee),O.addEventListener("error",()=>te(new Error(`Unable to preload CSS for ${L}`)))})}))}function p(h){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=h,window.dispatchEvent(x),!x.defaultPrevented)throw h}return d.then(h=>{for(const x of h||[])x.status==="rejected"&&p(x.reason);return o().catch(p)})};var it="-ms-",ri="-moz-",Ke="-webkit-",mh="comm",Wa="rule",$u="decl",o0="@import",s0="@namespace",gh="@keyframes",i0="@layer",xh=Math.abs,Ru=String.fromCharCode,lu=Object.assign;function a0(t,o){return _t(t,0)^45?(((o<<2^_t(t,0))<<2^_t(t,1))<<2^_t(t,2))<<2^_t(t,3):0}function yh(t){return t.trim()}function wr(t,o){return(t=o.exec(t))?t[0]:t}function Pe(t,o,a){return t.replace(o,a)}function Ia(t,o,a){return t.indexOf(o,a)}function _t(t,o){return t.charCodeAt(o)|0}function fo(t,o,a){return t.slice(o,a)}function Wn(t){return t.length}function bh(t){return t.length}function Ks(t,o){return o.push(t),t}function l0(t,o){return t.map(o).join("")}function vp(t,o){return t.filter(function(a){return!wr(a,o)})}var Ga=1,rs=1,vh=0,An=0,kt=0,is="";function qa(t,o,a,l,d,p,h,x){return{value:t,root:o,parent:a,type:l,props:d,children:p,line:Ga,column:rs,length:h,return:"",siblings:x}}function Hr(t,o){return lu(qa("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},o)}function Wo(t){for(;t.root;)t=Hr(t.root,{children:[t]});Ks(t,t.siblings)}function c0(){return kt}function u0(){return kt=An>0?_t(is,--An):0,rs--,kt===10&&(rs=1,Ga--),kt}function Yn(){return kt=An<vh?_t(is,An++):0,rs++,kt===10&&(rs=1,Ga++),kt}function Ur(){return _t(is,An)}function $a(){return An}function Ya(t,o){return fo(is,t,o)}function si(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function d0(t){return Ga=rs=1,vh=Wn(is=t),An=0,[]}function f0(t){return is="",t}function zc(t){return yh(Ya(An-1,cu(t===91?t+2:t===40?t+1:t)))}function p0(t){for(;(kt=Ur())&&kt<33;)Yn();return si(t)>2||si(kt)>3?"":" "}function h0(t,o){for(;--o&&Yn()&&!(kt<48||kt>102||kt>57&&kt<65||kt>70&&kt<97););return Ya(t,$a()+(o<6&&Ur()==32&&Yn()==32))}function cu(t){for(;Yn();)switch(kt){case t:return An;case 34:case 39:t!==34&&t!==39&&cu(kt);break;case 40:t===41&&cu(t);break;case 92:Yn();break}return An}function m0(t,o){for(;Yn()&&t+kt!==57;)if(t+kt===84&&Ur()===47)break;return"/*"+Ya(o,An-1)+"*"+Ru(t===47?t:Yn())}function g0(t){for(;!si(Ur());)Yn();return Ya(t,An)}function x0(t){return f0(Ra("",null,null,null,[""],t=d0(t),0,[0],t))}function Ra(t,o,a,l,d,p,h,x,y){for(var L=0,M=0,z=h,O=0,ee=0,te=0,Z=1,P=1,U=1,S=0,E="",ne=d,q=p,ie=l,X=E;P;)switch(te=S,S=Yn()){case 40:if(te!=108&&_t(X,z-1)==58){Ia(X+=Pe(zc(S),"&","&\f"),"&\f",xh(L?x[L-1]:0))!=-1&&(U=-1);break}case 34:case 39:case 91:X+=zc(S);break;case 9:case 10:case 13:case 32:X+=p0(te);break;case 92:X+=h0($a()-1,7);continue;case 47:switch(Ur()){case 42:case 47:Ks(y0(m0(Yn(),$a()),o,a,y),y),(si(te||1)==5||si(Ur()||1)==5)&&Wn(X)&&fo(X,-1,void 0)!==" "&&(X+=" ");break;default:X+="/"}break;case 123*Z:x[L++]=Wn(X)*U;case 125*Z:case 59:case 0:switch(S){case 0:case 125:P=0;case 59+M:U==-1&&(X=Pe(X,/\f/g,"")),ee>0&&(Wn(X)-z||Z===0&&te===47)&&Ks(ee>32?Sp(X+";",l,a,z-1,y):Sp(Pe(X," ","")+";",l,a,z-2,y),y);break;case 59:X+=";";default:if(Ks(ie=wp(X,o,a,L,M,d,x,E,ne=[],q=[],z,p),p),S===123)if(M===0)Ra(X,o,ie,ie,ne,p,z,x,q);else{switch(O){case 99:if(_t(X,3)===110)break;case 108:if(_t(X,2)===97)break;default:M=0;case 100:case 109:case 115:}M?Ra(t,ie,ie,l&&Ks(wp(t,ie,ie,0,0,d,x,E,d,ne=[],z,q),q),d,q,z,x,l?ne:q):Ra(X,ie,ie,ie,[""],q,0,x,q)}}L=M=ee=0,Z=U=1,E=X="",z=h;break;case 58:z=1+Wn(X),ee=te;default:if(Z<1){if(S==123)--Z;else if(S==125&&Z++==0&&u0()==125)continue}switch(X+=Ru(S),S*Z){case 38:U=M>0?1:(X+="\f",-1);break;case 44:x[L++]=(Wn(X)-1)*U,U=1;break;case 64:Ur()===45&&(X+=zc(Yn())),O=Ur(),M=z=Wn(E=X+=g0($a())),S++;break;case 45:te===45&&Wn(X)==2&&(Z=0)}}return p}function wp(t,o,a,l,d,p,h,x,y,L,M,z){for(var O=d-1,ee=d===0?p:[""],te=bh(ee),Z=0,P=0,U=0;Z<l;++Z)for(var S=0,E=fo(t,O+1,O=xh(P=h[Z])),ne=t;S<te;++S)(ne=yh(P>0?ee[S]+" "+E:Pe(E,/&\f/g,ee[S])))&&(y[U++]=ne);return qa(t,o,a,d===0?Wa:x,y,L,M,z)}function y0(t,o,a,l){return qa(t,o,a,mh,Ru(c0()),fo(t,2,-2),0,l)}function Sp(t,o,a,l,d){return qa(t,o,a,$u,fo(t,0,l),fo(t,l+1,-1),l,d)}function wh(t,o,a){switch(a0(t,o)){case 5103:return Ke+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Ke+t+t;case 4855:return Ke+t.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+t;case 4789:return ri+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return Ke+t+ri+t+it+t+t;case 5936:switch(_t(t,o+11)){case 114:return Ke+t+it+Pe(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return Ke+t+it+Pe(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return Ke+t+it+Pe(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return Ke+t+it+t+t;case 6165:return Ke+t+it+"flex-"+t+t;case 5187:return Ke+t+Pe(t,/(\w+).+(:[^]+)/,Ke+"box-$1$2"+it+"flex-$1$2")+t;case 5443:return Ke+t+it+"flex-item-"+Pe(t,/flex-|-self/g,"")+(wr(t,/flex-|baseline/)?"":it+"grid-row-"+Pe(t,/flex-|-self/g,""))+t;case 4675:return Ke+t+it+"flex-line-pack"+Pe(t,/align-content|flex-|-self/g,"")+t;case 5548:return Ke+t+it+Pe(t,"shrink","negative")+t;case 5292:return Ke+t+it+Pe(t,"basis","preferred-size")+t;case 6060:return Ke+"box-"+Pe(t,"-grow","")+Ke+t+it+Pe(t,"grow","positive")+t;case 4554:return Ke+Pe(t,/([^-])(transform)/g,"$1"+Ke+"$2")+t;case 6187:return Pe(Pe(Pe(t,/(zoom-|grab)/,Ke+"$1"),/(image-set)/,Ke+"$1"),t,"")+t;case 5495:case 3959:return Pe(t,/(image-set\([^]*)/,Ke+"$1$`$1");case 4968:return Pe(Pe(t,/(.+:)(flex-)?(.*)/,Ke+"box-pack:$3"+it+"flex-pack:$3"),/space-between/,"justify")+Ke+t+t;case 4200:if(!wr(t,/flex-|baseline/))return it+"grid-column-align"+fo(t,o)+t;break;case 2592:case 3360:return it+Pe(t,"template-","")+t;case 4384:case 3616:return a&&a.some(function(l,d){return o=d,wr(l.props,/grid-\w+-end/)})?~Ia(t+(a=a[o].value),"span",0)?t:it+Pe(t,"-start","")+t+it+"grid-row-span:"+(~Ia(a,"span",0)?wr(a,/\d+/):+wr(a,/\d+/)-+wr(t,/\d+/))+";":it+Pe(t,"-start","")+t;case 4896:case 4128:return a&&a.some(function(l){return wr(l.props,/grid-\w+-start/)})?t:it+Pe(Pe(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Pe(t,/(.+)-inline(.+)/,Ke+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Wn(t)-1-o>6)switch(_t(t,o+1)){case 109:if(_t(t,o+4)!==45)break;case 102:return Pe(t,/(.+:)(.+)-([^]+)/,"$1"+Ke+"$2-$3$1"+ri+(_t(t,o+3)==108?"$3":"$2-$3"))+t;case 115:return~Ia(t,"stretch",0)?wh(Pe(t,"stretch","fill-available"),o,a)+t:t}break;case 5152:case 5920:return Pe(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,p,h,x,y,L){return it+d+":"+p+L+(h?it+d+"-span:"+(x?y:+y-+p)+L:"")+t});case 4949:if(_t(t,o+6)===121)return Pe(t,":",":"+Ke)+t;break;case 6444:switch(_t(t,_t(t,14)===45?18:11)){case 120:return Pe(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Ke+(_t(t,14)===45?"inline-":"")+"box$3$1"+Ke+"$2$3$1"+it+"$2box$3")+t;case 100:return Pe(t,":",":"+it)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Pe(t,"scroll-","scroll-snap-")+t}return t}function Ha(t,o){for(var a="",l=0;l<t.length;l++)a+=o(t[l],l,t,o)||"";return a}function b0(t,o,a,l){switch(t.type){case i0:if(t.children.length)break;case o0:case s0:case $u:return t.return=t.return||t.value;case mh:return"";case gh:return t.return=t.value+"{"+Ha(t.children,l)+"}";case Wa:if(!Wn(t.value=t.props.join(",")))return""}return Wn(a=Ha(t.children,l))?t.return=t.value+"{"+a+"}":""}function v0(t){var o=bh(t);return function(a,l,d,p){for(var h="",x=0;x<o;x++)h+=t[x](a,l,d,p)||"";return h}}function w0(t){return function(o){o.root||(o=o.return)&&t(o)}}function S0(t,o,a,l){if(t.length>-1&&!t.return)switch(t.type){case $u:t.return=wh(t.value,t.length,a);return;case gh:return Ha([Hr(t,{value:Pe(t.value,"@","@"+Ke)})],l);case Wa:if(t.length)return l0(a=t.props,function(d){switch(wr(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Wo(Hr(t,{props:[Pe(d,/:(read-\w+)/,":"+ri+"$1")]})),Wo(Hr(t,{props:[d]})),lu(t,{props:vp(a,l)});break;case"::placeholder":Wo(Hr(t,{props:[Pe(d,/:(plac\w+)/,":"+Ke+"input-$1")]})),Wo(Hr(t,{props:[Pe(d,/:(plac\w+)/,":"+ri+"$1")]})),Wo(Hr(t,{props:[Pe(d,/:(plac\w+)/,it+"input-$1")]})),Wo(Hr(t,{props:[d]})),lu(t,{props:vp(a,l)});break}return""})}}var Zo={};function Sr(t,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${t} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var Pc,Oc;const os=typeof process<"u"&&Zo!==void 0&&(Zo.REACT_APP_SC_ATTR||Zo.SC_ATTR)||"data-styled",Sh="active",kh="data-styled-version",Ka="6.6.0",Tu=`/*!sc*/
`,oi=typeof window<"u"&&typeof document<"u";if(!Pt.createContext)throw Sr(19);function kp(t){if(typeof process<"u"&&Zo!==void 0){const o=Zo[t];if(o!==void 0&&o!=="")return o!=="false"}}const k0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Oc=(Pc=kp("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Pc!==void 0?Pc:kp("SC_DISABLE_SPEEDY"))!==null&&Oc!==void 0?Oc:typeof process<"u"&&Zo!==void 0&&!1),Eh="sc-keyframes-",E0={};let Ta=new Map,Ua=new Map,Aa=1;const Qs=t=>{if(Ta.has(t))return Ta.get(t);for(;Ua.has(Aa);)Aa++;const o=Aa++;return Ta.set(t,o),Ua.set(o,t),o},j0=t=>Ua.get(t),C0=(t,o)=>{Aa=o+1,Ta.set(t,o),Ua.set(o,t)},Au=Object.freeze([]),ss=Object.freeze({});function jh(t,o,a=ss){return t.theme!==a.theme&&t.theme||o||a.theme}const N0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,_0=/(^-|-$)/g;function Ch(t){return t.replace(N0,"-").replace(_0,"")}const I0=/(a)(d)/gi,Ep=t=>String.fromCharCode(t+(t>25?39:97));function Mu(t){let o,a="";for(o=Math.abs(t);o>52;o=o/52|0)a=Ep(o%52)+a;return(Ep(o%52)+a).replace(I0,"$1-$2")}const uu=5381,co=(t,o)=>{let a=o.length;for(;a;)t=33*t^o.charCodeAt(--a);return t},Nh=t=>co(uu,t);function Lu(t){return Mu(Nh(t)>>>0)}function $0(t){return t.displayName||t.name||"Component"}function du(t){return typeof t=="string"&&!0}function R0(t){return du(t)?`styled.${t}`:`Styled(${$0(t)})`}const _h=Symbol.for("react.memo"),T0=Symbol.for("react.forward_ref"),A0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},M0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Ih={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},L0={[T0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[_h]:Ih};function jp(t){return("type"in(o=t)&&o.type.$$typeof)===_h?Ih:"$$typeof"in t?L0[t.$$typeof]:A0;var o}const z0=Object.defineProperty,P0=Object.getOwnPropertyNames,O0=Object.getOwnPropertySymbols,F0=Object.getOwnPropertyDescriptor,D0=Object.getPrototypeOf,B0=Object.prototype;function $h(t,o,a){if(typeof o!="string"){const l=D0(o);l&&l!==B0&&$h(t,l,a);const d=P0(o).concat(O0(o)),p=jp(t),h=jp(o);for(let x=0;x<d.length;++x){const y=d[x];if(!(y in M0||a&&a[y]||h&&y in h||p&&y in p)){const L=F0(o,y);try{z0(t,y,L)}catch{}}}}return t}function as(t){return typeof t=="function"}const H0=Symbol.for("react.forward_ref");function zu(t){return t!=null&&(typeof t=="object"||typeof t=="function")&&t.$$typeof===H0&&"styledComponentId"in t}function Xs(t,o){return t&&o?t+" "+o:t||o||""}function Va(t,o){return t.join("")}function ii(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function fu(t,o,a=!1){if(!a&&!ii(t)&&!Array.isArray(t))return o;if(Array.isArray(o))for(let l=0;l<o.length;l++)t[l]=fu(t[l],o[l]);else if(ii(o))for(const l in o)t[l]=fu(t[l],o[l]);return t}function Pu(t,o){Object.defineProperty(t,"toString",{value:o})}const U0=class{constructor(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t,this._cGroup=0,this._cIndex=0}indexOfGroup(t){if(t===this._cGroup)return this._cIndex;let o=this._cIndex;if(t>this._cGroup)for(let a=this._cGroup;a<t;a++)o+=this.groupSizes[a];else for(let a=this._cGroup-1;a>=t;a--)o-=this.groupSizes[a];return this._cGroup=t,this._cIndex=o,o}insertRules(t,o){if(t>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let h=p;for(;t>=h;)if(h<<=1,h<0)throw Sr(16,`${t}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let x=p;x<h;x++)this.groupSizes[x]=0}let a=this.indexOfGroup(t+1),l=0;for(let d=0,p=o.length;d<p;d++)this.tag.insertRule(a,o[d])&&(this.groupSizes[t]++,a++,l++);l>0&&this._cGroup>t&&(this._cIndex+=l)}clearGroup(t){if(t<this.length){const o=this.groupSizes[t],a=this.indexOfGroup(t),l=a+o;this.groupSizes[t]=0;for(let d=a;d<l;d++)this.tag.deleteRule(a);o>0&&this._cGroup>t&&(this._cIndex-=o)}}getGroup(t){let o="";if(t>=this.length||this.groupSizes[t]===0)return o;const a=this.groupSizes[t],l=this.indexOfGroup(t),d=l+a;for(let p=l;p<d;p++)o+=this.tag.getRule(p)+Tu;return o}},V0=`style[${os}][${kh}="${Ka}"]`,W0=new RegExp(`^${os}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Cp=t=>typeof ShadowRoot<"u"&&t instanceof ShadowRoot||"host"in t&&t.nodeType===11,pu=t=>{if(!t)return document;if(Cp(t))return t;if("getRootNode"in t){const o=t.getRootNode();if(Cp(o))return o}return document},G0=(t,o,a)=>{const l=a.split(",");let d;for(let p=0,h=l.length;p<h;p++)(d=l[p])&&t.registerName(o,d)},q0=(t,o)=>{var a;const l=((a=o.textContent)!==null&&a!==void 0?a:"").split(Tu),d=[];for(let p=0,h=l.length;p<h;p++){const x=l[p].trim();if(!x)continue;const y=x.match(W0);if(y){const L=0|parseInt(y[1],10),M=y[2];L!==0&&(C0(M,L),G0(t,M,y[3]),t.getTag().insertRules(L,d)),d.length=0}else d.push(x)}},Fc=t=>{const a=pu(t.options.target).querySelectorAll(V0);for(let l=0,d=a.length;l<d;l++){const p=a[l];p&&p.getAttribute(os)!==Sh&&(q0(t,p),p.parentNode&&p.parentNode.removeChild(p))}};let Us=!1;function Y0(){if(Us!==!1)return Us;if(typeof document<"u"){const t=document.head.querySelector('meta[property="csp-nonce"]');if(t)return Us=t.nonce||t.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return Us=o.getAttribute("content")||void 0}return Us=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Rh=(t,o)=>{if(typeof document>"u")throw Sr(20);const a=document.head,l=t||a,d=document.createElement("style"),p=(y=>{const L=Array.from(y.querySelectorAll(`style[${os}]`));return L[L.length-1]})(l),h=p!==void 0?p.nextSibling:null;d.setAttribute(os,Sh),d.setAttribute(kh,Ka);const x=o||Y0();return x&&d.setAttribute("nonce",x),l.insertBefore(d,h),d},K0=class{constructor(t,o){this.element=Rh(t,o),this.element.appendChild(document.createTextNode("")),this.sheet=(a=>{var l;if(a.sheet)return a.sheet;const d=(l=a.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,h=d.length;p<h;p++){const x=d[p];if(x.ownerNode===a)return x}throw Sr(17)})(this.element),this.length=0}insertRule(t,o){try{return this.sheet.insertRule(o,t),this.length++,!0}catch{return!1}}deleteRule(t){this.sheet.deleteRule(t),this.length--}getRule(t){const o=this.sheet.cssRules[t];return o&&o.cssText?o.cssText:""}},Q0=class{constructor(t,o){this.element=Rh(t,o),this.nodes=this.element.childNodes,this.length=0}insertRule(t,o){if(t<=this.length&&t>=0){const a=document.createTextNode(o);return this.element.insertBefore(a,this.nodes[t]||null),this.length++,!0}return!1}deleteRule(t){this.element.removeChild(this.nodes[t]),this.length--}getRule(t){return t<this.length?this.nodes[t].textContent:""}};let Np=oi;const X0={isServer:!oi,useCSSOMInjection:!k0};class ci{static registerId(o){return Qs(o)}constructor(o=ss,a={},l){this.options=Object.assign(Object.assign({},X0),o),this.gs=a,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!o.isServer,!this.server&&oi&&Np&&(Np=!1,Fc(this)),Pu(this,()=>(d=>{const p=d.getTag(),{length:h}=p;let x="";for(let y=0;y<h;y++){const L=j0(y);if(L===void 0)continue;const M=d.names.get(L);if(M===void 0||!M.size)continue;const z=p.getGroup(y);if(z.length===0)continue;const O=os+".g"+y+'[id="'+L+'"]';let ee="";for(const te of M)te.length>0&&(ee+=te+",");x+=z+O+'{content:"'+ee+'"}'+Tu}return x})(this))}rehydrate(){!this.server&&oi&&Fc(this)}reconstructWithOptions(o,a=!0){const l=new ci(Object.assign(Object.assign({},this.options),o),this.gs,a&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&oi&&o.target!==this.options.target&&pu(this.options.target)!==pu(o.target)&&Fc(l),l}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:a,target:l,nonce:d})=>a?new K0(l,d):new Q0(l,d))(this.options),new U0(o)));var o}hasNameForId(o,a){var l,d;return(d=(l=this.names.get(o))===null||l===void 0?void 0:l.has(a))!==null&&d!==void 0&&d}registerName(o,a){Qs(o),o.startsWith(Eh)&&this.keyframeIds.add(o);const l=this.names.get(o);l?l.add(a):this.names.set(o,new Set([a]))}insertRules(o,a,l){this.registerName(o,a),this.getTag().insertRules(Qs(o),l)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(Qs(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const Th=new WeakSet,J0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function Z0(t,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||t in J0||t.startsWith("--")?String(o).trim():o+"px"}const lo=47;function _p(t){if(t.charCodeAt(0)===45&&t.charCodeAt(1)===45)return t;let o="";for(let a=0;a<t.length;a++){const l=t.charCodeAt(a);o+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):t[a]}return o.startsWith("ms-")?"-"+o:o}const Ah=Symbol.for("sc-keyframes");function ex(t){return typeof t=="object"&&t!==null&&Ah in t}function Mh(t){return as(t)&&!(t.prototype&&t.prototype.isReactComponent)}const Lh=t=>t==null||t===!1||t==="",tx=Symbol.for("react.client.reference");function Ip(t){return t.$$typeof===tx}function zh(t,o){for(const a in t){const l=t[a];t.hasOwnProperty(a)&&!Lh(l)&&(Array.isArray(l)&&Th.has(l)||as(l)?o.push(_p(a)+":",l,";"):ii(l)?(o.push(a+" {"),zh(l,o),o.push("}")):o.push(_p(a)+": "+Z0(a,l)+";"))}}function Vr(t,o,a,l,d=[]){if(Lh(t))return d;const p=typeof t;if(p==="string")return d.push(t),d;if(p==="function"){if(Ip(t))return d;if(Mh(t)&&o){const h=t(o);return Vr(h,o,a,l,d)}return d.push(t),d}if(Array.isArray(t)){for(let h=0;h<t.length;h++)Vr(t[h],o,a,l,d);return d}return zu(t)?(d.push(`.${t.styledComponentId}`),d):ex(t)?(a?(t.inject(a,l),d.push(t.getName(l))):d.push(t),d):Ip(t)?d:ii(t)?t.toString!==Object.prototype.toString?(d.push(t.toString()),d):(zh(t,d),d):(d.push(t.toString()),d)}const nx=Nh(Ka);class rx{constructor(o,a,l){this.rules=o,this.componentId=a,this.baseHash=co(nx,a),this.baseStyle=l,ci.registerId(a)}generateAndInjectStyles(o,a,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,a,l):"";{let p="";for(let h=0;h<this.rules.length;h++){const x=this.rules[h];if(typeof x=="string")p+=x;else if(x)if(Mh(x)){const y=x(o);typeof y=="string"?p+=y:y!=null&&y!==!1&&(p+=Va(Vr(y,o,a,l)))}else p+=Va(Vr(x,o,a,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+p:p;let x=this.dynamicNameCache.get(h);if(!x){if(x=Mu(co(co(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const y=this.dynamicNameCache.keys().next().value;y!==void 0&&this.dynamicNameCache.delete(y)}this.dynamicNameCache.set(h,x)}if(!a.hasNameForId(this.componentId,x)){const y=l(p,"."+x,void 0,this.componentId);a.insertRules(this.componentId,x,y)}d=Xs(d,x)}}return d}}const ox=/&/g;function Ph(t,o){let a=0;for(;--o>=0&&t.charCodeAt(o)===92;)a++;return!(1&~a)}function Dc(t){const o=t.length;let a="",l=0,d=0,p=0,h=!1,x=!1;for(let y=0;y<o;y++){const L=t.charCodeAt(y);if(p!==0||h||L!==lo||t.charCodeAt(y+1)!==42)if(h)L===42&&t.charCodeAt(y+1)===lo&&(h=!1,y++);else if(L!==34&&L!==39||Ph(t,y)){if(p===0)if(L===123)d++;else if(L===125){if(d--,d<0){x=!0;let M=y+1;for(;M<o;){const z=t.charCodeAt(M);if(z===59||z===10)break;M++}M<o&&t.charCodeAt(M)===59&&M++,d=0,y=M-1,l=M;continue}d===0&&(a+=t.substring(l,y+1),l=y+1)}else L===59&&d===0&&(a+=t.substring(l,y+1),l=y+1)}else p===0?p=L:p===L&&(p=0);else h=!0,y++}return x||d!==0||p!==0?(l<o&&d===0&&p===0&&(a+=t.substring(l)),a):t}function Oh(t,o){const a=o+" ",l=","+a;for(let d=0;d<t.length;d++){const p=t[d];if(p.type==="rule"){p.value=(a+p.value).replaceAll(",",l);const h=p.props,x=[];for(let y=0;y<h.length;y++)x[y]=a+h[y];p.props=x}Array.isArray(p.children)&&p.type!=="@keyframes"&&Oh(p.children,o)}return t}function sx({options:t=ss,plugins:o=Au}=ss){let a,l,d;const p=(O,ee,te)=>te.startsWith(l)&&te.endsWith(l)&&te.replaceAll(l,"").length>0?`.${a}`:O,h=o.slice();h.push(O=>{O.type===Wa&&O.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),O.props[0]=O.props[0].replace(ox,l).replace(d,p))}),t.prefix&&h.push(S0),h.push(b0);let x=[];const y=v0(h.concat(w0(O=>x.push(O)))),L=(O,ee="",te="",Z="&")=>{a=Z,l=ee,d=void 0;const P=(function(S){const E=S.indexOf("//")!==-1,ne=S.indexOf("}")!==-1;if(!E&&!ne)return S;if(!E)return Dc(S);const q=S.length;let ie="",X=0,be=0,$=0,ze=0,Ie=0,fe=!1;for(;be<q;){const K=S.charCodeAt(be);if(K!==34&&K!==39||Ph(S,be))if($===0)if(K===lo&&be+1<q&&S.charCodeAt(be+1)===42){for(be+=2;be+1<q&&(S.charCodeAt(be)!==42||S.charCodeAt(be+1)!==lo);)be++;be+=2}else if(K!==40)if(K!==41)if(ze>0)be++;else if(K===42&&be+1<q&&S.charCodeAt(be+1)===lo)ie+=S.substring(X,be),be+=2,X=be,fe=!0;else if(K===lo&&be+1<q&&S.charCodeAt(be+1)===lo){for(ie+=S.substring(X,be);be<q&&S.charCodeAt(be)!==10;)be++;X=be,fe=!0}else K===123?Ie++:K===125&&Ie--,be++;else ze>0&&ze--,be++;else ze++,be++;else be++;else $===0?$=K:$===K&&($=0),be++}return fe?(X<q&&(ie+=S.substring(X)),Ie===0?ie:Dc(ie)):Ie===0?S:Dc(S)})(O);let U=x0(te||ee?te+" "+ee+" { "+P+" }":P);return t.namespace&&(U=Oh(U,t.namespace)),x=[],Ha(U,y),x},M=t;let z=uu;for(let O=0;O<o.length;O++)o[O].name||Sr(15),z=co(z,o[O].name);return M!=null&&M.namespace&&(z=co(z,M.namespace)),M!=null&&M.prefix&&(z=co(z,"p")),L.hash=z!==uu?z.toString():"",L}const ix=new ci,hu=sx(),Fh=Pt.createContext({shouldForwardProp:void 0,styleSheet:ix,stylis:hu,stylisPlugins:void 0});Fh.Consumer;function Dh(){return Pt.useContext(Fh)}const ai=Pt.createContext(void 0);ai.Consumer;function Ma(t){const o=Pt.useContext(ai),a=Pt.useMemo(()=>(function(l,d){if(!l)throw Sr(14);if(as(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw Sr(8);return d?Object.assign(Object.assign({},d),l):l})(t.theme,o),[t.theme,o]);return t.children?Pt.createElement(ai.Provider,{value:a},t.children):null}const Bc={};function ax(t,o){const a=typeof t!="string"?"sc":Ch(t);Bc[a]=(Bc[a]||0)+1;const l=a+"-"+Lu(Ka+a+Bc[a]);return o?o+"-"+l:l}function lx(t,o,a){const l=zu(t),d=t,p=!du(t),{attrs:h=Au,componentId:x=ax(o.displayName,o.parentComponentId),displayName:y=R0(t)}=o,L=o.displayName&&o.componentId?Ch(o.displayName)+"-"+o.componentId:o.componentId||x,M=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:z}=o;if(l&&d.shouldForwardProp){const Z=d.shouldForwardProp;if(o.shouldForwardProp){const P=o.shouldForwardProp;z=(U,S)=>Z(U,S)&&P(U,S)}else z=Z}const O=new rx(a,L,l?d.componentStyle:void 0);function ee(Z,P){return(function(U,S,E){const{attrs:ne,componentStyle:q,defaultProps:ie,foldedComponentIds:X,styledComponentId:be,target:$}=U,ze=Pt.useContext(ai),Ie=Dh(),fe=U.shouldForwardProp||Ie.shouldForwardProp,K=jh(S,ze,ie)||ss,[Le,$e]=(function(b,A,xe){const oe=Object.assign(Object.assign({},A),{className:void 0,theme:xe});let ke=null;const le=b.length>1;for(let ae=0;ae<b.length;ae++){const pe=b[ae],se=as(pe)?pe(le?Object.assign({},oe):oe):pe;for(const Me in se)Me==="className"?oe.className=Xs(oe.className,se[Me]):Me==="style"?oe.style=Object.assign(Object.assign({},oe.style),se[Me]):se[Me]===void 0?Me in oe&&(oe[Me]!==void 0&&(ke||(ke=[])).push(Me),oe[Me]=void 0):oe[Me]=se[Me]}return"className"in A&&typeof A.className=="string"&&(oe.className=Xs(oe.className,A.className)),[oe,ke]})(ne,S,K),Oe=q.generateAndInjectStyles(Le,Ie.styleSheet,Ie.stylis),Se=Le.as||$,_=du(Se),T=(function(b,A,xe,oe,ke,le){const ae={};for(const pe in b)pe[0]==="$"||pe==="as"||pe==="theme"&&b.theme===xe||(pe==="forwardedAs"?b.forwardedAs!==void 0&&(ae.as=b.forwardedAs):b[pe]===void 0?pe==="className"||ke||le!==null&&le.indexOf(pe)!==-1||oe&&!oe(pe,A)||(ae[pe]=void 0):oe&&!oe(pe,A)||(ae[pe]=b[pe]));return ae})(Le,Se,K,fe,_,$e);let V=Xs(X,be);return Oe&&(V+=" "+Oe),Le.className&&(V+=" "+Le.className),T[_&&Se.includes("-")?"class":"className"]=V,E&&(T.ref=E),k.createElement(Se,T)})(te,Z,P)}ee.displayName=y;let te=Pt.forwardRef(ee);return te.attrs=M,te.componentStyle=O,te.displayName=y,te.shouldForwardProp=z,te.foldedComponentIds=l?Xs(d.foldedComponentIds,d.styledComponentId):"",te.styledComponentId=L,te.target=l?d.target:t,Object.defineProperty(te,"defaultProps",{get(){return this._foldedDefaultProps},set(Z){this._foldedDefaultProps=l?(function(P,...U){for(const S of U)fu(P,S,!0);return P})({},d.defaultProps,Z):Z}}),Pu(te,()=>`.${te.styledComponentId}`),p&&$h(te,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),te}var cx=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function $p(t,o){const a=[t[0]];for(let l=0,d=o.length;l<d;l+=1)a.push(o[l],t[l+1]);return a}const Rp=t=>(Th.add(t),t);function Ou(t,...o){if(as(t)||ii(t))return Rp(Vr($p(Au,[t,...o])));const a=t;return o.length===0&&a.length===1&&typeof a[0]=="string"?Vr(a):Rp(Vr($p(a,o)))}function mu(t,o,a=ss){if(!o)throw Sr(1,o);const l=(d,...p)=>t(o,a,Ou(d,...p));return l.attrs=d=>mu(t,o,Object.assign(Object.assign({},a),{attrs:Array.prototype.concat(a.attrs,d).filter(Boolean)})),l.withConfig=d=>mu(t,o,Object.assign(Object.assign({},a),d)),l}const Bh=t=>mu(lx,t),I=Bh;cx.forEach(t=>{I[t]=Bh(t)});class ux{constructor(o,a){this.instanceRules=new Map,this.rules=o,this.componentId=a,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const p=l[d];if(as(p)&&!zu(p))return!1}return!0})(o),ci.registerId(this.componentId)}removeStyles(o,a){this.instanceRules.delete(o),this.rebuildGroup(a)}renderStyles(o,a,l,d){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,a,l,d);else{const x=this.computeRules(o,a,l,d);l.insertRules(p,x.name,x.rules)}return}const h=this.instanceRules.get(o);if(this.computeRules(o,a,l,d),!l.server&&h){const x=h.rules,y=this.instanceRules.get(o).rules;if(x.length===y.length){let L=!0;for(let M=0;M<x.length;M++)if(x[M]!==y[M]){L=!1;break}if(L)return}}this.rebuildGroup(l)}computeRules(o,a,l,d){const p=Va(Vr(this.rules,a,l,d)),h={name:this.componentId+o,rules:d(p,"")};return this.instanceRules.set(o,h),h}rebuildGroup(o){const a=this.componentId;o.clearRules(a);for(const l of this.instanceRules.values())o.insertRules(a,l.name,l.rules)}}function dx(t,...o){const a=Ou(t,...o),l=`sc-global-${Lu(JSON.stringify(a))}`,d=new ux(a,l),p=x=>{const y=Dh(),L=Pt.useContext(ai);let M;{const z=Pt.useRef(null);z.current===null&&(z.current=y.styleSheet.allocateGSInstance(l)),M=z.current}y.styleSheet.server&&h(M,x,y.styleSheet,L,y.stylis);{const z=d.isStatic?[M,y.styleSheet,d]:[M,x,y.styleSheet,L,y.stylis,d],O=Pt.useRef(d);Pt.useLayoutEffect(()=>{y.styleSheet.server||(O.current!==d&&(y.styleSheet.clearRules(l),O.current=d),h(M,x,y.styleSheet,L,y.stylis))},z),Pt.useLayoutEffect(()=>()=>{y.styleSheet.server||d.removeStyles(M,y.styleSheet)},[M,y.styleSheet,d])}return y.styleSheet.server&&d.instanceRules.delete(M),null};function h(x,y,L,M,z){if(d.isStatic)d.renderStyles(x,E0,L,z);else{const O=Object.assign(Object.assign({},y),{theme:jh(y,M,p.defaultProps)});d.renderStyles(x,O,L,z)}}return Pt.memo(p)}var Hh;class fx{constructor(o,a){this[Hh]=!0,this.inject=(l,d=hu)=>{const p=this.getName(d);if(!l.hasNameForId(this.id,p)){const h=d(this.rules,p,"@keyframes");l.insertRules(this.id,p,h)}},this.name=o,this.id=Eh+o,this.rules=a,Qs(this.id),Pu(this,()=>{throw Sr(12,String(this.name))})}getName(o=hu){return o.hash?this.name+Mu(+o.hash>>>0):this.name}}function ui(t,...o){const a=Va(Ou(t,...o)),l=Lu(a);return new fx(l,a)}Hh=Ah;const ue={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},px={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Fu(t,o="2.3.0"){if(!t||typeof t!="string")return!1;const a=p=>{const h=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=a(t),d=a(o);if(!l||!d)return!1;for(let p=0;p<3;p+=1){if(l[p]<d[p])return!0;if(l[p]>d[p])return!1}return!1}function ge(t){if(!t||typeof t!="string")return t||"";if(!t.includes("Ã")&&!t.includes("Â"))return t;try{const o=new Uint8Array(t.length);for(let l=0;l<t.length;l++)o[l]=t.charCodeAt(l)&255;const a=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!a.includes("�"))return a}catch{}return t.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const La=dx`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body, #root {
    width: 100vw;
    height: 100vh;
    background-color: ${({theme:t})=>t.colors.bgCanvas};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-family: ${({theme:t})=>t.fonts.sans};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    overflow: hidden;
  }

  button, a, input, select {
    font-family: inherit;
  }

  :focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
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
`,ir=Object.create(null);ir.open="0";ir.close="1";ir.ping="2";ir.pong="3";ir.message="4";ir.upgrade="5";ir.noop="6";const za=Object.create(null);Object.keys(ir).forEach(t=>{za[ir[t]]=t});const gu={type:"error",data:"parser error"},Uh=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Vh=typeof ArrayBuffer=="function",Wh=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t&&t.buffer instanceof ArrayBuffer,Du=({type:t,data:o},a,l)=>Uh&&o instanceof Blob?a?l(o):Tp(o,l):Vh&&(o instanceof ArrayBuffer||Wh(o))?a?l(o):Tp(new Blob([o]),l):l(ir[t]+(o||"")),Tp=(t,o)=>{const a=new FileReader;return a.onload=function(){const l=a.result.split(",")[1];o("b"+(l||""))},a.readAsDataURL(t)};function Ap(t){return t instanceof Uint8Array?t:t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}let Hc;function hx(t,o){if(Uh&&t.data instanceof Blob)return t.data.arrayBuffer().then(Ap).then(o);if(Vh&&(t.data instanceof ArrayBuffer||Wh(t.data)))return o(Ap(t.data));Du(t,!1,a=>{Hc||(Hc=new TextEncoder),o(Hc.encode(a))})}const Mp="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Js=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let t=0;t<Mp.length;t++)Js[Mp.charCodeAt(t)]=t;const mx=t=>{let o=t.length*.75,a=t.length,l,d=0,p,h,x,y;t[t.length-1]==="="&&(o--,t[t.length-2]==="="&&o--);const L=new ArrayBuffer(o),M=new Uint8Array(L);for(l=0;l<a;l+=4)p=Js[t.charCodeAt(l)],h=Js[t.charCodeAt(l+1)],x=Js[t.charCodeAt(l+2)],y=Js[t.charCodeAt(l+3)],M[d++]=p<<2|h>>4,M[d++]=(h&15)<<4|x>>2,M[d++]=(x&3)<<6|y&63;return L},gx=typeof ArrayBuffer=="function",Bu=(t,o)=>{if(typeof t!="string")return{type:"message",data:Gh(t,o)};const a=t.charAt(0);return a==="b"?{type:"message",data:xx(t.substring(1),o)}:za[a]?t.length>1?{type:za[a],data:t.substring(1)}:{type:za[a]}:gu},xx=(t,o)=>{if(gx){const a=mx(t);return Gh(a,o)}else return{base64:!0,data:t}},Gh=(t,o)=>{switch(o){case"blob":return t instanceof Blob?t:new Blob([t]);case"arraybuffer":default:return t instanceof ArrayBuffer?t:t.buffer}},qh="",yx=(t,o)=>{const a=t.length,l=new Array(a);let d=0;t.forEach((p,h)=>{Du(p,!1,x=>{l[h]=x,++d===a&&o(l.join(qh))})})},bx=(t,o)=>{const a=t.split(qh),l=[];for(let d=0;d<a.length;d++){const p=Bu(a[d],o);if(l.push(p),p.type==="error")break}return l};function vx(){return new TransformStream({transform(t,o){hx(t,a=>{const l=a.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}t.data&&typeof t.data!="string"&&(d[0]|=128),o.enqueue(d),o.enqueue(a)})}})}let Uc;function ha(t){return t.reduce((o,a)=>o+a.length,0)}function ma(t,o){if(t[0].length===o)return t.shift();const a=new Uint8Array(o);let l=0;for(let d=0;d<o;d++)a[d]=t[0][l++],l===t[0].length&&(t.shift(),l=0);return t.length&&l<t[0].length&&(t[0]=t[0].slice(l)),a}function wx(t,o){Uc||(Uc=new TextDecoder);const a=[];let l=0,d=-1,p=!1;return new TransformStream({transform(h,x){for(a.push(h);;){if(l===0){if(ha(a)<1)break;const y=ma(a,1);p=(y[0]&128)===128,d=y[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(ha(a)<2)break;const y=ma(a,2);d=new DataView(y.buffer,y.byteOffset,y.length).getUint16(0),l=3}else if(l===2){if(ha(a)<8)break;const y=ma(a,8),L=new DataView(y.buffer,y.byteOffset,y.length),M=L.getUint32(0);if(M>Math.pow(2,21)-1){x.enqueue(gu);break}d=M*Math.pow(2,32)+L.getUint32(4),l=3}else{if(ha(a)<d)break;const y=ma(a,d);x.enqueue(Bu(p?y:Uc.decode(y),o)),l=0}if(d===0||d>t){x.enqueue(gu);break}}}})}const Yh=4;function Et(t){if(t)return Sx(t)}function Sx(t){for(var o in Et.prototype)t[o]=Et.prototype[o];return t}Et.prototype.on=Et.prototype.addEventListener=function(t,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+t]=this._callbacks["$"+t]||[]).push(o),this};Et.prototype.once=function(t,o){function a(){this.off(t,a),o.apply(this,arguments)}return a.fn=o,this.on(t,a),this};Et.prototype.off=Et.prototype.removeListener=Et.prototype.removeAllListeners=Et.prototype.removeEventListener=function(t,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var a=this._callbacks["$"+t];if(!a)return this;if(arguments.length==1)return delete this._callbacks["$"+t],this;for(var l,d=0;d<a.length;d++)if(l=a[d],l===o||l.fn===o){a.splice(d,1);break}return a.length===0&&delete this._callbacks["$"+t],this};Et.prototype.emit=function(t){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),a=this._callbacks["$"+t],l=1;l<arguments.length;l++)o[l-1]=arguments[l];if(a){a=a.slice(0);for(var l=0,d=a.length;l<d;++l)a[l].apply(this,o)}return this};Et.prototype.emitReserved=Et.prototype.emit;Et.prototype.listeners=function(t){return this._callbacks=this._callbacks||{},this._callbacks["$"+t]||[]};Et.prototype.hasListeners=function(t){return!!this.listeners(t).length};const Qa=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,a)=>a(o,0),Tn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),kx="arraybuffer";function Kh(t,...o){return o.reduce((a,l)=>(t.hasOwnProperty(l)&&(a[l]=t[l]),a),{})}const Ex=Tn.setTimeout,jx=Tn.clearTimeout;function Xa(t,o){o.useNativeTimers?(t.setTimeoutFn=Ex.bind(Tn),t.clearTimeoutFn=jx.bind(Tn)):(t.setTimeoutFn=Tn.setTimeout.bind(Tn),t.clearTimeoutFn=Tn.clearTimeout.bind(Tn))}const Cx=1.33;function Nx(t){return typeof t=="string"?_x(t):Math.ceil((t.byteLength||t.size)*Cx)}function _x(t){let o=0,a=0;for(let l=0,d=t.length;l<d;l++)o=t.charCodeAt(l),o<128?a+=1:o<2048?a+=2:o<55296||o>=57344?a+=3:(l++,a+=4);return a}function Qh(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Ix(t){let o="";for(let a in t)t.hasOwnProperty(a)&&(o.length&&(o+="&"),o+=encodeURIComponent(a)+"="+encodeURIComponent(t[a]));return o}function $x(t){let o={},a=t.split("&");for(let l=0,d=a.length;l<d;l++){let p=a[l].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class Rx extends Error{constructor(o,a,l){super(o),this.description=a,this.context=l,this.type="TransportError"}}class Hu extends Et{constructor(o){super(),this.writable=!1,Xa(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,a,l){return super.emitReserved("error",new Rx(o,a,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const a=Bu(o,this.socket.binaryType);this.onPacket(a)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,a={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(a)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const a=Ix(o);return a.length?"?"+a:""}}class Tx extends Hu{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const a=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||a()})),this.writable||(l++,this.once("drain",function(){--l||a()}))}else a()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const a=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};bx(o,this.socket.binaryType).forEach(a),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,yx(o,a=>{this.doWrite(a,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",a=this.query||{};return this.opts.timestampRequests!==!1&&(a[this.opts.timestampParam]=Qh()),!this.supportsBinary&&!a.sid&&(a.b64=1),this.createUri(o,a)}}let Xh=!1;try{Xh=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Ax=Xh;function Mx(){}class Lx extends Tx{constructor(o){if(super(o),typeof location<"u"){const a=location.protocol==="https:";let l=location.port;l||(l=a?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||l!==o.port}}doWrite(o,a){const l=this.request({method:"POST",data:o});l.on("success",a),l.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(a,l)=>{this.onError("xhr poll error",a,l)}),this.pollXhr=o}}class sr extends Et{constructor(o,a,l){super(),this.createRequest=o,Xa(this,l),this._opts=l,this._method=l.method||"GET",this._uri=a,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var o;const a=Kh(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");a.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(a);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=sr.requestsCount++,sr.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Mx,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete sr.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}sr.requestsCount=0;sr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Lp);else if(typeof addEventListener=="function"){const t="onpagehide"in Tn?"pagehide":"unload";addEventListener(t,Lp,!1)}}function Lp(){for(let t in sr.requests)sr.requests.hasOwnProperty(t)&&sr.requests[t].abort()}const zx=(function(){const t=Jh({xdomain:!1});return t&&t.responseType!==null})();class Px extends Lx{constructor(o){super(o);const a=o&&o.forceBase64;this.supportsBinary=zx&&!a}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new sr(Jh,this.uri(),o)}}function Jh(t){const o=t.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||Ax))return new XMLHttpRequest}catch{}if(!o)try{return new Tn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Zh=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Ox extends Hu{get name(){return"websocket"}doOpen(){const o=this.uri(),a=this.opts.protocols,l=Zh?{}:Kh(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,a,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let a=0;a<o.length;a++){const l=o[a],d=a===o.length-1;Du(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}d&&Qa(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",a=this.query||{};return this.opts.timestampRequests&&(a[this.opts.timestampParam]=Qh()),this.supportsBinary||(a.b64=1),this.createUri(o,a)}}const Vc=Tn.WebSocket||Tn.MozWebSocket;class Fx extends Ox{createSocket(o,a,l){return Zh?new Vc(o,a,l):a?new Vc(o,a):new Vc(o)}doWrite(o,a){this.ws.send(a)}}class Dx extends Hu{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const a=wx(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=o.readable.pipeThrough(a).getReader(),d=vx();d.readable.pipeTo(o.writable),this._writer=d.writable.getWriter();const p=()=>{l.read().then(({done:x,value:y})=>{x||(this.onPacket(y),p())}).catch(x=>{})};p();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let a=0;a<o.length;a++){const l=o[a],d=a===o.length-1;this._writer.write(l).then(()=>{d&&Qa(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Bx={websocket:Fx,webtransport:Dx,polling:Px},Hx=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Ux=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function xu(t){if(t.length>8e3)throw"URI too long";const o=t,a=t.indexOf("["),l=t.indexOf("]");a!=-1&&l!=-1&&(t=t.substring(0,a)+t.substring(a,l).replace(/:/g,";")+t.substring(l,t.length));let d=Hx.exec(t||""),p={},h=14;for(;h--;)p[Ux[h]]=d[h]||"";return a!=-1&&l!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Vx(p,p.path),p.queryKey=Wx(p,p.query),p}function Vx(t,o){const a=/\/{2,9}/g,l=o.replace(a,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&l.splice(0,1),o.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Wx(t,o){const a={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,p){d&&(a[d]=p)}),a}const yu=typeof addEventListener=="function"&&typeof removeEventListener=="function",Pa=[];yu&&addEventListener("offline",()=>{Pa.forEach(t=>t())},!1);let em=class Xo extends Et{constructor(o,a={}){var l,d;if(super(),this.binaryType=kx,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(a=o,o=null),o){const p=xu(o);a.hostname=p.host,a.secure=p.protocol==="https"||p.protocol==="wss",a.port=p.port,p.query&&(a.query=p.query)}else a.host&&(a.hostname=xu(a.host).host);if(Xa(this,a),this.secure=a.secure!=null?a.secure:typeof location<"u"&&location.protocol==="https:",a.hostname&&!a.port&&(a.port=this.secure?"443":"80"),this.hostname=a.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=a.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),a.transportImplementations&&a.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");a.transportImplementations||!((l=a.transports)===null||l===void 0)&&l.length&&typeof a.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=a.transportImplementations)!==null&&d!==void 0?d:a.transports).forEach(p=>{const h=p.prototype.name;this.transports.push(h),this._transportsByName[h]=p})):(this.transports=a.transports?[...a.transports]:["polling","websocket","webtransport"],this._transportsByName=Bx),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},a),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=$x(this.opts.query)),yu&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Pa.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const a=Object.assign({},this.opts.query);a.EIO=Yh,a.transport=o,this.id&&(a.sid=this.id);const l=Object.assign({},this.opts,{query:a,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&Xo.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const a=this.createTransport(o);a.open(),this.setTransport(a)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",a=>this._onClose("transport close",a))}_probe(o){let a=this.createTransport(o),l=!1;Xo.priorWebsocketSuccess=!1;const d=()=>{l||(a.send([{type:"ping",data:"probe"}]),a.once("packet",z=>{if(!l)if(z.type==="pong"&&z.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",a),!a)return;Xo.priorWebsocketSuccess=a.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(M(),this.setTransport(a),a.send([{type:"upgrade"}]),this.emitReserved("upgrade",a),a=null,this.upgrading=!1,this.flush())})}else{const O=new Error("probe error");O.transport=a.name,this.emitReserved("upgradeError",O)}}))};function p(){l||(l=!0,M(),a.close(),a=null)}const h=z=>{const O=new Error("probe error: "+z);O.transport=a.name,p(),this.emitReserved("upgradeError",O)};function x(){h("transport closed")}function y(){h("socket closed")}function L(z){a&&z.name!==a.name&&p()}const M=()=>{a.removeListener("open",d),a.removeListener("error",h),a.removeListener("close",x),this.off("close",y),this.off("upgrading",L)};a.once("open",d),a.once("error",h),a.once("close",x),this.once("close",y),this.once("upgrading",L),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{l||a.open()},200):a.open()}onOpen(){if(this.readyState="open",Xo.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const a=new Error("server error");a.code=o.data,this._onError(a);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let a=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(a+=Nx(d)),l>0&&a>this._maxPayload)return this.writeBuffer.slice(0,l);a+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,Qa(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,a,l){return this._sendPacket("message",o,a,l),this}send(o,a,l){return this._sendPacket("message",o,a,l),this}_sendPacket(o,a,l,d){if(typeof a=="function"&&(d=a,a=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:o,data:a,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},a=()=>{this.off("upgrade",a),this.off("upgradeError",a),o()},l=()=>{this.once("upgrade",a),this.once("upgradeError",a)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():o()}):this.upgrading?l():o()),this}_onError(o){if(Xo.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,a){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),yu&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=Pa.indexOf(this._offlineEventListener);l!==-1&&Pa.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,a),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const a=[];for(let l=0;l<o.length;l++)~this.transports.indexOf(o[l])&&a.push(o[l]);return a}};em.protocol=Yh;function Gx(t,o="",a){let l=t;a=a||typeof location<"u"&&location,t==null&&(t=a.protocol+"//"+a.host),typeof t=="string"&&(t.charAt(0)==="/"&&(t.charAt(1)==="/"?t=a.protocol+t:t=a.host+t),/^(https?|wss?):\/\//.test(t)||(typeof a<"u"?t=a.protocol+"//"+t:t="https://"+t),l=xu(t)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+o,l.href=l.protocol+"://"+p+(a&&a.port===l.port?"":":"+l.port),l}const qx=typeof ArrayBuffer=="function",Yx=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t.buffer instanceof ArrayBuffer,tm=Object.prototype.toString,Kx=typeof Blob=="function"||typeof Blob<"u"&&tm.call(Blob)==="[object BlobConstructor]",Qx=typeof File=="function"||typeof File<"u"&&tm.call(File)==="[object FileConstructor]";function Uu(t){return qx&&(t instanceof ArrayBuffer||Yx(t))||Kx&&t instanceof Blob||Qx&&t instanceof File}function Oa(t,o){if(!t||typeof t!="object")return!1;if(Array.isArray(t)){for(let a=0,l=t.length;a<l;a++)if(Oa(t[a]))return!0;return!1}if(Uu(t))return!0;if(t.toJSON&&typeof t.toJSON=="function"&&arguments.length===1)return Oa(t.toJSON(),!0);for(const a in t)if(Object.prototype.hasOwnProperty.call(t,a)&&Oa(t[a]))return!0;return!1}function Xx(t){const o=[],a=t.data,l=t;return l.data=Fa(a,o),l.attachments=o.length,{packet:l,buffers:o}}function Fa(t,o,a){if(!t)return t;if(Uu(t)){const l={_placeholder:!0,num:o.length};return o.push(t),l}else if(Array.isArray(t)){const l=new Array(t.length);for(let d=0;d<t.length;d++)l[d]=Fa(t[d],o);return l}else if(typeof t=="object"&&!(t instanceof Date)){if(t.toJSON&&typeof t.toJSON=="function"&&!a)return Fa(t.toJSON(),o,!0);const l={};for(const d in t)Object.prototype.hasOwnProperty.call(t,d)&&(l[d]=Fa(t[d],o));return l}return t}function Jx(t,o){return t.data=bu(t.data,o),delete t.attachments,t}function bu(t,o){if(!t)return t;if(t&&t._placeholder===!0){if(typeof t.num=="number"&&t.num>=0&&t.num<o.length)return o[t.num];throw new Error("illegal attachments")}else if(Array.isArray(t))for(let a=0;a<t.length;a++)t[a]=bu(t[a],o);else if(typeof t=="object")for(const a in t)Object.prototype.hasOwnProperty.call(t,a)&&(t[a]=bu(t[a],o));return t}const Zx=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var We;(function(t){t[t.CONNECT=0]="CONNECT",t[t.DISCONNECT=1]="DISCONNECT",t[t.EVENT=2]="EVENT",t[t.ACK=3]="ACK",t[t.CONNECT_ERROR=4]="CONNECT_ERROR",t[t.BINARY_EVENT=5]="BINARY_EVENT",t[t.BINARY_ACK=6]="BINARY_ACK"})(We||(We={}));class e1{constructor(o){this.replacer=o}encode(o){return(o.type===We.EVENT||o.type===We.ACK)&&Oa(o)?this.encodeAsBinary({type:o.type===We.EVENT?We.BINARY_EVENT:We.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let a=""+o.type;return(o.type===We.BINARY_EVENT||o.type===We.BINARY_ACK)&&(a+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(a+=o.nsp+","),o.id!=null&&(a+=o.id),o.data!=null&&(a+=JSON.stringify(o.data,this.replacer)),a}encodeAsBinary(o){const a=Xx(o),l=this.encodeAsString(a.packet),d=a.buffers;return d.unshift(l),d}}class Vu extends Et{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let a;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");a=this.decodeString(o);const l=a.type===We.BINARY_EVENT;l||a.type===We.BINARY_ACK?(a.type=l?We.EVENT:We.ACK,this.reconstructor=new t1(a)):super.emitReserved("decoded",a)}else if(Uu(o)||o.base64)if(this.reconstructor)a=this.reconstructor.takeBinaryData(o),a&&(this.reconstructor=null,super.emitReserved("decoded",a));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let a=0;const l={type:Number(o.charAt(0))};if(We[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===We.BINARY_EVENT||l.type===We.BINARY_ACK){const p=a+1;for(;o.charAt(++a)!=="-"&&a!=o.length;);const h=o.substring(p,a);if(h!=Number(h)||o.charAt(a)!=="-")throw new Error("Illegal attachments");const x=Number(h);if(!n1(x)||x<1)throw new Error("Illegal attachments");if(x>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=x}if(o.charAt(a+1)==="/"){const p=a+1;for(;++a&&!(o.charAt(a)===","||a===o.length););l.nsp=o.substring(p,a)}else l.nsp="/";const d=o.charAt(a+1);if(d!==""&&Number(d)==d){const p=a+1;for(;++a;){const h=o.charAt(a);if(h==null||Number(h)!=h){--a;break}if(a===o.length)break}l.id=Number(o.substring(p,a+1))}if(o.charAt(++a)){const p=this.tryParse(o.substr(a));if(Vu.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,a){switch(o){case We.CONNECT:return zp(a);case We.DISCONNECT:return a===void 0;case We.CONNECT_ERROR:return typeof a=="string"||zp(a);case We.EVENT:case We.BINARY_EVENT:return Array.isArray(a)&&(typeof a[0]=="number"||typeof a[0]=="string"&&Zx.indexOf(a[0])===-1);case We.ACK:case We.BINARY_ACK:return Array.isArray(a)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class t1{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const a=Jx(this.reconPack,this.buffers);return this.finishedReconstruction(),a}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const n1=Number.isInteger||function(t){return typeof t=="number"&&isFinite(t)&&Math.floor(t)===t};function zp(t){return Object.prototype.toString.call(t)==="[object Object]"}const r1=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Vu,Encoder:e1,get PacketType(){return We}},Symbol.toStringTag,{value:"Module"}));function Gn(t,o,a){return t.on(o,a),function(){t.off(o,a)}}const o1=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class nm extends Et{constructor(o,a,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=a,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[Gn(o,"open",this.onopen.bind(this)),Gn(o,"packet",this.onpacket.bind(this)),Gn(o,"error",this.onerror.bind(this)),Gn(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...a){var l,d,p;if(o1.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(a.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(a),this;const h={type:We.EVENT,data:a};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof a[a.length-1]=="function"){const M=this.ids++,z=a.pop();this._registerAckCallback(M,z),h.id=M}const x=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,y=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!x||(y?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(o,a){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[o]=a;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let x=0;x<this.sendBuffer.length;x++)this.sendBuffer[x].id===o&&this.sendBuffer.splice(x,1);a.call(this,new Error("operation has timed out"))},d),h=(...x)=>{this.io.clearTimeoutFn(p),a.apply(this,x)};h.withError=!0,this.acks[o]=h}emitWithAck(o,...a){return new Promise((l,d)=>{const p=(h,x)=>h?d(h):l(x);p.withError=!0,a.push(p),this.emit(o,...a)})}_addToQueue(o){let a;typeof o[o.length-1]=="function"&&(a=o.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((d,...p)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),a&&a(d)):(this._queue.shift(),a&&a(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const a=this._queue[0];a.pending&&!o||(a.pending=!0,a.tryCount++,this.flags=a.flags,this.emit.apply(this,a.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:We.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,a){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,a),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(l=>String(l.id)===o)){const l=this.acks[o];delete this.acks[o],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case We.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case We.EVENT:case We.BINARY_EVENT:this.onevent(o);break;case We.ACK:case We.BINARY_ACK:this.onack(o);break;case We.DISCONNECT:this.ondisconnect();break;case We.CONNECT_ERROR:this.destroy();const l=new Error(o.data.message);l.data=o.data.data,this.emitReserved("connect_error",l);break}}onevent(o){const a=o.data||[];o.id!=null&&a.push(this.ack(o.id)),this.connected?this.emitEvent(a):this.receiveBuffer.push(Object.freeze(a))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const a=this._anyListeners.slice();for(const l of a)l.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const a=this;let l=!1;return function(...d){l||(l=!0,a.packet({type:We.ACK,id:o,data:d}))}}onack(o){const a=this.acks[o.id];typeof a=="function"&&(delete this.acks[o.id],a.withError&&o.data.unshift(null),a.apply(this,o.data))}onconnect(o,a){this.id=o,this.recovered=a&&this._pid===a,this._pid=a,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:We.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const a=this._anyListeners;for(let l=0;l<a.length;l++)if(o===a[l])return a.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const a=this._anyOutgoingListeners;for(let l=0;l<a.length;l++)if(o===a[l])return a.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const a=this._anyOutgoingListeners.slice();for(const l of a)l.apply(this,o.data)}}}function ls(t){t=t||{},this.ms=t.min||100,this.max=t.max||1e4,this.factor=t.factor||2,this.jitter=t.jitter>0&&t.jitter<=1?t.jitter:0,this.attempts=0}ls.prototype.duration=function(){var t=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),a=Math.floor(o*this.jitter*t);t=(Math.floor(o*10)&1)==0?t-a:t+a}return Math.min(t,this.max)|0};ls.prototype.reset=function(){this.attempts=0};ls.prototype.setMin=function(t){this.ms=t};ls.prototype.setMax=function(t){this.max=t};ls.prototype.setJitter=function(t){this.jitter=t};class vu extends Et{constructor(o,a){var l;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(a=o,o=void 0),a=a||{},a.path=a.path||"/socket.io",this.opts=a,Xa(this,a),this.reconnection(a.reconnection!==!1),this.reconnectionAttempts(a.reconnectionAttempts||1/0),this.reconnectionDelay(a.reconnectionDelay||1e3),this.reconnectionDelayMax(a.reconnectionDelayMax||5e3),this.randomizationFactor((l=a.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new ls({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(a.timeout==null?2e4:a.timeout),this._readyState="closed",this.uri=o;const d=a.parser||r1;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=a.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var a;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(a=this.backoff)===null||a===void 0||a.setMin(o),this)}randomizationFactor(o){var a;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(a=this.backoff)===null||a===void 0||a.setJitter(o),this)}reconnectionDelayMax(o){var a;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(a=this.backoff)===null||a===void 0||a.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new em(this.uri,this.opts);const a=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=Gn(a,"open",function(){l.onopen(),o&&o()}),p=x=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",x),o?o(x):this.maybeReconnectOnOpen()},h=Gn(a,"error",p);if(this._timeout!==!1){const x=this._timeout,y=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),a.close()},x);this.opts.autoUnref&&y.unref(),this.subs.push(()=>{this.clearTimeoutFn(y)})}return this.subs.push(d),this.subs.push(h),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(Gn(o,"ping",this.onping.bind(this)),Gn(o,"data",this.ondata.bind(this)),Gn(o,"error",this.onerror.bind(this)),Gn(o,"close",this.onclose.bind(this)),Gn(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(a){this.onclose("parse error",a)}}ondecoded(o){Qa(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,a){let l=this.nsps[o];return l?this._autoConnect&&!l.active&&l.connect():(l=new nm(this,o,a),this.nsps[o]=l),l}_destroy(o){const a=Object.keys(this.nsps);for(const l of a)if(this.nsps[l].active)return;this._close()}_packet(o){const a=this.encoder.encode(o);for(let l=0;l<a.length;l++)this.engine.write(a[l],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,a){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,a),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const a=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(d=>{d?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",d)):o.onreconnect()}))},a);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const Vs={};function Da(t,o){typeof t=="object"&&(o=t,t=void 0),o=o||{};const a=Gx(t,o.path||"/socket.io"),l=a.source,d=a.id,p=a.path,h=Vs[d]&&p in Vs[d].nsps,x=o.forceNew||o["force new connection"]||o.multiplex===!1||h;let y;return x?y=new vu(l,o):(Vs[d]||(Vs[d]=new vu(l,o)),y=Vs[d]),a.query&&!o.query&&(o.query=a.queryKey),y.socket(a.path,o)}Object.assign(Da,{Manager:vu,Socket:nm,io:Da,connect:Da});const rm="";async function Ae(t,{method:o="GET",token:a,body:l,headers:d={}}={}){const p=await fetch(`${rm}${t}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...a?{Authorization:`Bearer ${a}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await p.json().catch(()=>({}));if(!p.ok){const x=new Error(h.error||`Falha na requisição (${p.status})`);throw x.status=p.status,x}return h}const Ve={login(t,o){return Ae("/api/auth/login",{method:"POST",body:{email:t,password:o}})},getMe(t){return Ae("/api/auth/me",{token:t})},logout(t){return t?Ae("/api/auth/logout",{method:"POST",token:t}).catch(()=>{}):Promise.resolve()},changePassword(t,{currentPassword:o,newPassword:a}){return Ae("/api/auth/change-password",{method:"POST",token:t,body:{current_password:o,new_password:a}})},getUsers(t){return Ae("/api/users",{token:t})},createUser(t,{name:o,email:a,password:l,role:d}){return Ae("/api/users",{method:"POST",token:t,body:{name:o,email:a,password:l,role:d}})},updateUser(t,o,a){return Ae(`/api/users/${o}`,{method:"PUT",token:t,body:a})},deleteUser(t,o){return Ae(`/api/users/${o}`,{method:"DELETE",token:t})},getAuditLogs(t){return Ae("/api/audit-logs",{token:t})},getInventoryChanges(t,{machineId:o,limit:a=120}={}){const l=new URLSearchParams;o&&l.set("machine_id",o),a&&l.set("limit",a);const d=l.toString();return Ae(`/api/inventory/changes${d?`?${d}`:""}`,{token:t})},async downloadAgentInstaller(t){const o=await fetch(`${rm}/api/agent/download`,{method:"GET",headers:t?{Authorization:`Bearer ${t}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),h=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw h.status=o.status,h}const a=await o.blob(),l=window.URL.createObjectURL(a),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(t,o,a=!0,l=""){return Ae(`/api/machines/${o}/revoke`,{method:"POST",token:t,body:{revoked:a,reason:l}})},getUnits(t){return Ae("/api/units",{token:t})},createUnit(t,o){return Ae("/api/units",{method:"POST",token:t,body:o})},updateUnit(t,o,a){return Ae(`/api/units/${o}`,{method:"PUT",token:t,body:a})},applyCorporateTemplate(t,o){return Ae(`/api/units/${o}/apply-corporate-template`,{method:"POST",token:t})},reorganizeUnitLayout(t,o,{floorLevel:a=null}={}){return Ae(`/api/units/${o}/reorganize-layout`,{method:"POST",token:t,body:a?{floor_level:Number(a)}:{}})},deleteUnit(t,o,a={}){const l=new URLSearchParams;a.target_unit_id&&l.set("target_unit_id",a.target_unit_id),a.target_sector_id&&l.set("target_sector_id",a.target_sector_id);const d=l.toString();return Ae(`/api/units/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:a})},createSector(t,o,a){return Ae(`/api/units/${o}/sectors`,{method:"POST",token:t,body:a})},updateSector(t,o,a){return Ae(`/api/sectors/${o}`,{method:"PUT",token:t,body:a})},deleteSector(t,o,a={}){const l=new URLSearchParams;a.target_sector_id&&l.set("target_sector_id",a.target_sector_id);const d=l.toString();return Ae(`/api/sectors/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:a})},getMachines(t,{unitId:o,status:a}={}){const l=new URLSearchParams;o&&l.set("unit_id",o),a&&l.set("status",a);const d=l.toString();return Ae(`/api/machines${d?`?${d}`:""}`,{token:t})},getMachineDiagnostics(t,o){return Ae(`/api/machines/${o}/diagnostics`,{token:t})},refreshMachineTelemetryNow(t,o){return Ae(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:t})},deleteMachine(t,o){return Ae(`/api/machines/${o}`,{method:"DELETE",token:t})},getAgentVersionInfo(){return Ae("/api/agent/version")},updateMachineAgent(t,o){return Ae(`/api/machines/${o}/update-agent`,{method:"POST",token:t})},updateAllAgents(t){return Ae("/api/agent/update-all",{method:"POST",token:t})},getMessagesInbox(t,{filter:o,unitId:a,neighborhood:l,q:d,sort:p,limit:h}={}){const x=new URLSearchParams;o&&o!=="ALL"&&x.set("filter",o),a&&x.set("unit_id",String(a)),l&&x.set("neighborhood",l),d&&x.set("q",d),p&&x.set("sort",p),h&&x.set("limit",String(h));const y=x.toString();return Ae(`/api/messages/inbox${y?`?${y}`:""}`,{token:t})},getMachineMessages(t,o){return Ae(`/api/machines/${o}/messages`,{token:t})},sendMachineMessage(t,o,a){return Ae(`/api/machines/${o}/messages`,{method:"POST",token:t,body:{message:a}})},ackMachineMessages(t,o){return Ae(`/api/machines/${o}/messages/ack`,{method:"POST",token:t})},updateMachineLocation(t,o,{unitId:a,sectorId:l}){return Ae(`/api/machines/${o}/location`,{method:"POST",token:t,body:{unit_id:a,sector_id:l}})},getTaskCatalog(t){return Ae("/api/catalog/tasks",{token:t})},getApprovedPrinters(t,o,a){const l=new URLSearchParams;o&&l.set("unit_id",o),a&&l.set("machine_id",a);const d=l.toString()?`?${l.toString()}`:"";return Ae(`/api/printers${d}`,{token:t})},dispatchAuthorizedTask(t,{machineId:o,taskCode:a,parameters:l,reason:d}){return Ae("/api/command",{method:"POST",token:t,body:{machine_id:o,task_code:a,parameters:l,reason:d}})},getAlerts(t){return Ae("/api/alerts",{token:t})},getPolicyCatalog(t){return Ae("/api/policies/catalog",{token:t})},createPolicyCategory(t,o){return Ae("/api/policies/categories",{method:"POST",token:t,body:o})},updatePolicyCategory(t,o,a){return Ae(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"PUT",token:t,body:a})},resetPolicyCategory(t,o){return Ae(`/api/policies/categories/${encodeURIComponent(o)}/reset`,{method:"POST",token:t})},deletePolicyCategory(t,o){return Ae(`/api/policies/categories/${encodeURIComponent(o)}`,{method:"DELETE",token:t})},getPolicies(t){return Ae("/api/policies",{token:t})},createPolicy(t,o){return Ae("/api/policies",{method:"POST",token:t,body:o})},updatePolicy(t,o,a){return Ae(`/api/policies/${o}`,{method:"PUT",token:t,body:a})},deletePolicy(t,o){return Ae(`/api/policies/${o}`,{method:"DELETE",token:t})},getMachineEffectivePolicy(t,o){return Ae(`/api/machines/${o}/effective-policy`,{token:t})},simulateAgentHeartbeat({agentUuid:t,agentToken:o,inventory:a,metrics:l}){return Ae("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":t,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:a,metrics:l}})}};function s1(t,o={}){const l=Da("/dashboard",{auth:{token:t},reconnection:!0});return o.onMachineUpdated&&l.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&l.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&l.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&l.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&l.on("agent:message",o.onAgentMessage),o.onAgentMessagesAck&&l.on("agent:messages_ack",o.onAgentMessagesAck),o.onAgentMessagesDelivered&&l.on("agent:messages_delivered",o.onAgentMessagesDelivered),o.onUnitsUpdated&&l.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&l.on("audit:created",o.onAuditCreated),o.onPoliciesUpdated&&l.on("policies:updated",o.onPoliciesUpdated),o.onPolicyMachineSynced&&l.on("policy:machine_synced",o.onPolicyMachineSynced),o.onConnect&&l.on("connect",o.onConnect),o.onDisconnect&&l.on("disconnect",o.onDisconnect),l}function je({size:t=15,strokeWidth:o=1.65,children:a,...l}){return s.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:a})}function wu({size:t=24}){return s.jsxs("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[s.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),s.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Pp(t){return s.jsx(je,{...t,children:s.jsx("path",{d:"M12 5v14M5 12h14"})})}function Op(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M12 20h9"}),s.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function Su(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M8 6V4h8v2"}),s.jsx("path",{d:"M19 6l-1 14H6L5 6"}),s.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Zs(t){return s.jsx(je,{...t,children:s.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Ba(t){return s.jsx(je,{...t,children:s.jsx("path",{d:"M6 9l6 6 6-6"})})}function Wu(t){return s.jsx(je,{...t,children:s.jsx("path",{d:"M15 18l-6-6 6-6"})})}function ku(t){return s.jsx(je,{...t,children:s.jsx("path",{d:"M9 18l6-6-6-6"})})}function Fp(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),s.jsx("path",{d:"M3 3v5h5"})]})}function i1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M12 3v12"}),s.jsx("path",{d:"M7 10l5 5 5-5"}),s.jsx("path",{d:"M5 20h14"})]})}function om(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M12 16V7"}),s.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),s.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function a1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),s.jsx("path",{d:"M16 17l5-5-5-5"}),s.jsx("path",{d:"M21 12H9"})]})}function sm(t){return s.jsxs(je,{...t,children:[s.jsx("circle",{cx:"11",cy:"11",r:"7"}),s.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function l1(t){return s.jsxs(je,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"7"}),s.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function es(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M6 9V3h12v6"}),s.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),s.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Eu(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),s.jsx("path",{d:"M3 3v5h5"}),s.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),s.jsx("path",{d:"M21 21v-5h-5"})]})}function im(t){return s.jsx(je,{...t,children:s.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function c1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M4 17l6-6-6-6"}),s.jsx("path",{d:"M12 19h8"})]})}function u1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M22 2L11 13"}),s.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function li(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),s.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function d1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),s.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),s.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function f1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),s.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function p1(t){return s.jsxs(je,{...t,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M9 4v16"})]})}function h1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function m1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),s.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),s.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),s.jsx("path",{d:"M2 2l20 20"})]})}function am(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),s.jsx("path",{d:"M9 12l2 2 4-4"})]})}function Wc(t){return s.jsxs(je,{...t,children:[s.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),s.jsx("path",{d:"M8 21h8M12 17v4"})]})}function ga(t){return s.jsxs(je,{...t,children:[s.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),s.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function or(t){return s.jsx(je,{...t,children:s.jsx("path",{d:"M20 6L9 17l-5-5"})})}function ju(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),s.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function ei(t){return s.jsx(je,{...t,children:s.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function Cu(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M12 2v10"}),s.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function g1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M22 12H2"}),s.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),s.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),s.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function x1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),s.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),s.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function y1(t){return s.jsxs(je,{...t,children:[s.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),s.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),s.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function lm(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),s.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function ts(t){return s.jsxs(je,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M12 7v5l3 2"})]})}function b1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),s.jsx("path",{d:"M9 4v14M15 6v14"})]})}function v1(t){return s.jsxs(je,{...t,children:[s.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),s.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),s.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function w1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),s.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function S1(t){return s.jsxs(je,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"3"}),s.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Zb(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"9",cy:"7",r:"4"}),s.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),s.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function ev(t){return s.jsxs(je,{...t,children:[s.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),s.jsx("path",{d:"M21 2l-9.6 9.6"}),s.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function k1(t){return s.jsxs(je,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function tv(t){return s.jsxs(je,{...t,children:[s.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),s.jsx("path",{d:"M9 21v-4h6v4"}),s.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function E1(t){return s.jsxs(je,{...t,children:[s.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),s.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function Dp(t){return s.jsx(je,{...t,children:s.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function nv(t){return s.jsxs(je,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function rv(t){return s.jsxs(je,{...t,children:[s.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),s.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function ov(t){return s.jsxs(je,{...t,children:[s.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),s.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function sv(t){return s.jsx(je,{...t,children:s.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function iv(t){return s.jsxs(je,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"4"}),s.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function av(t){return s.jsx(je,{...t,children:s.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Bp(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),s.jsx("path",{d:"M2 20h20"}),s.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),s.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function j1(t){return s.jsxs(je,{...t,children:[s.jsx("path",{d:"M18 6L7 17l-5-5"}),s.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function lv(t){return s.jsxs(je,{...t,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),s.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function cv(t){return s.jsxs(je,{...t,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function uv(t){return s.jsxs(je,{...t,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M15 4v16"})]})}const C1=ui`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,N1=I.div`
  min-height: 100vh;
  width: 100%;
  background: ${({theme:t})=>t.colors.bgCanvas};
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(420px, 0.85fr);
  overflow-y: auto;
  overflow-x: hidden;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    background: ${({theme:t})=>t.colors.bgSurface};
  }
`,_1=I.section`
  background: ${({theme:t})=>t.colors.bgCanvas};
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
`,I1=I.header`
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
    color: ${({theme:t})=>t.colors.textPrimary};
    letter-spacing: -0.02em;
  }

  .brand-org {
    font-size: 0.78rem;
    font-weight: 500;
    color: ${({theme:t})=>t.colors.textSecondary};
  }
`,$1=I.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  max-width: 620px;

  h1 {
    font-size: clamp(1.75rem, 2.35vw, 2.35rem);
    font-weight: 700;
    line-height: 1.16;
    letter-spacing: -0.03em;
    color: ${({theme:t})=>t.colors.textPrimary};

    .muted {
      color: ${({theme:t})=>t.colors.textSecondary};
      font-weight: 600;
    }
  }
`,R1=I.div`
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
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
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .topo-proto {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.brandPrimary};
    background: ${({theme:t})=>t.colors.brandPrimarySubtle};
    padding: 3px 9px;
    border-radius: 999px;
  }
`,T1=I.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,A1=I.div`
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  border-radius: 10px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .hub-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: ${({theme:t})=>t.colors.brandPrimarySubtle};
    color: ${({theme:t})=>t.colors.brandPrimary};
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .hub-title {
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    letter-spacing: -0.01em;
  }

  .hub-sub {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.7rem;
    color: ${({theme:t})=>t.colors.textSecondary};
  }
`,M1=I.svg`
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
    animation: ${C1} 3.2s linear infinite;
  }
`,L1=I.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Gc=I.div`
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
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
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.78rem;
    font-weight: 600;
  }

  .ep-icon {
    color: ${({theme:t})=>t.colors.brandPrimary};
    display: inline-flex;
  }

  .ep-tag {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
  }
`,z1=I.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  padding-top: 20px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  .pillar {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .p-title {
    font-size: 0.82rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    letter-spacing: -0.01em;
  }

  .p-desc {
    font-size: 0.78rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    line-height: 1.45;
  }
`,P1=I.main`
  background: ${({theme:t})=>t.colors.bgSurface};
  border-left: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  padding: 36px 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;

  @media (max-width: 960px) {
    border-left: none;
    padding: 24px 20px 28px;
  }
`,O1=I.header`
  display: none;

  @media (max-width: 960px) {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-bottom: 18px;
    border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

    .m-title {
      font-size: 0.94rem;
      font-weight: 700;
      color: ${({theme:t})=>t.colors.textPrimary};
      letter-spacing: -0.02em;
    }

    .m-sub {
      font-size: 0.74rem;
      color: ${({theme:t})=>t.colors.textSecondary};
    }
  }
`,F1=I.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,D1=I.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  h2 {
    font-size: 1.48rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    letter-spacing: -0.025em;
    line-height: 1.2;
  }

  p {
    font-size: 0.9rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    line-height: 1.5;
  }
`,B1=I.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Hp=I.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 0.84rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  .input-box {
    position: relative;
    display: flex;
    align-items: center;
  }

  input {
    width: 100%;
    height: 44px;
    padding: ${({$hasToggle:t})=>t?"0 44px 0 13px":"0 13px"};
    border-radius: 8px;
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.95rem;
    transition: border-color 140ms ease, box-shadow 140ms ease;

    &::placeholder {
      color: ${({theme:t})=>t.colors.textMuted};
    }

    &:focus {
      outline: none;
      border-color: ${({theme:t})=>t.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.14);
    }

    &:disabled {
      background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
      color: ${({theme:t})=>t.colors.textSecondary};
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
    color: ${({theme:t})=>t.colors.textSecondary};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 140ms ease, color 140ms ease;

    &:hover {
      background: ${({theme:t})=>t.colors.bgSurfaceHover};
      color: ${({theme:t})=>t.colors.textPrimary};
    }
  }
`,H1=I.button`
  margin-top: 4px;
  height: 44px;
  padding: 0 18px;
  border-radius: 8px;
  border: none;
  background: ${({theme:t})=>t.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({theme:t})=>t.colors.brandPrimaryHover};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: translateY(0) scale(0.985);
  }

  &:disabled {
    opacity: 0.55;
    cursor: wait;
  }
`,U1=I.div`
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 11px 13px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid ${({theme:t})=>t.colors.status.CRITICAL};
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
`;I.div`
  padding: 12px 14px;
  border-radius: 8px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border: 1px dashed ${({theme:t})=>t.colors.borderStrong};
  display: flex;
  flex-direction: column;
  gap: 8px;

  span {
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  button {
    align-self: flex-start;
    height: 32px;
    padding: 0 12px;
    border-radius: 6px;
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;

    &:hover {
      background: ${({theme:t})=>t.colors.bgSurfaceHover};
    }
  }
`;const V1=I.footer`
  width: 100%;
  max-width: 380px;
  margin: 0 auto;
  padding-top: 16px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: flex;
  flex-direction: column;
  gap: 8px;

  .health-row {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 0.76rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .health-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    display: inline-block;
  }

  .audit-line {
    font-size: 0.74rem;
    color: ${({theme:t})=>t.colors.textMuted};
    line-height: 1.48;
  }
`;function W1({onAuthenticated:t,sessionNotice:o=""}){const[a,l]=k.useState(""),[d,p]=k.useState(""),[h,x]=k.useState(!1),[y,L]=k.useState(!1),[M,z]=k.useState(""),[O,ee]=k.useState("checking"),te=!1;k.useEffect(()=>{let U=!0;const S=new AbortController;return fetch("/api/health",{signal:S.signal}).then(E=>E.ok?E.json():Promise.reject(new Error("HTTP"))).then(E=>{U&&ee((E==null?void 0:E.status)==="ok"?"ok":"down")}).catch(()=>{U&&ee("down")}),()=>{U=!1,S.abort()}},[]);async function Z(U){U.preventDefault(),z("");const S=a.trim();if(!S||!d){z("Informe seu e-mail e senha para continuar.");return}L(!0);try{await t(S,d)}catch(E){z((E==null?void 0:E.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{L(!1)}}const P=O==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:O==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return s.jsxs(N1,{children:[s.jsxs(_1,{"aria-label":"Visão geral do Pulso RMM",children:[s.jsxs(I1,{children:[s.jsxs("div",{className:"brand-left",children:[s.jsx(wu,{size:28}),s.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),s.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),s.jsxs($1,{children:[s.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",s.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),s.jsxs(R1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[s.jsxs("div",{className:"topo-head",children:[s.jsx("span",{children:"Arquitetura de comunicação autenticada"}),s.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),s.jsxs(T1,{children:[s.jsxs(A1,{children:[s.jsx("span",{className:"hub-icon",children:s.jsx(am,{size:17})}),s.jsx("div",{className:"hub-title",children:"Central TI"}),s.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),s.jsxs(M1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),s.jsxs(L1,{children:[s.jsxs(Gc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Wc,{size:14})}),s.jsx("span",{children:"Recepção"})]}),s.jsx("span",{className:"ep-tag",children:"REC"})]}),s.jsxs(Gc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Wc,{size:14})}),s.jsx("span",{children:"Consultórios"})]}),s.jsx("span",{className:"ep-tag",children:"CONS"})]}),s.jsxs(Gc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Wc,{size:14})}),s.jsx("span",{children:"Farmácia"})]}),s.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),s.jsxs(z1,{children:[s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Telemetria contínua"}),s.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Manutenção homologada"}),s.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),s.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),s.jsxs(P1,{"aria-label":"Autenticação do painel Pulso RMM",children:[s.jsxs(O1,{children:[s.jsx(wu,{size:28}),s.jsxs("div",{children:[s.jsx("div",{className:"m-title",children:"Pulso RMM"}),s.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),s.jsxs(F1,{children:[s.jsxs(D1,{children:[s.jsx("h2",{children:"Entrar no painel"}),s.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(M||o)&&s.jsxs(U1,{role:"alert",children:[s.jsx("span",{className:"err-icon",children:s.jsx(li,{size:16})}),s.jsx("span",{children:M||o})]}),s.jsxs(B1,{onSubmit:Z,noValidate:!0,children:[s.jsxs(Hp,{children:[s.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),s.jsx("div",{className:"input-box",children:s.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:a,onChange:U=>l(U.target.value),disabled:y,required:!0})})]}),s.jsxs(Hp,{$hasToggle:!0,children:[s.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),s.jsxs("div",{className:"input-box",children:[s.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:U=>p(U.target.value),disabled:y,required:!0}),s.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>x(U=>!U),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:y,children:h?s.jsx(m1,{size:17}):s.jsx(h1,{size:17})})]})]}),s.jsx(H1,{type:"submit",disabled:y,children:y?"Validando credenciais...":"Entrar no painel"})]}),te]}),s.jsxs(V1,{children:[s.jsxs("div",{className:"health-row",children:[s.jsx("span",{className:"health-dot",style:{background:P.color}}),s.jsx("span",{children:P.label})]}),s.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const Up=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],G1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:im},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:x1},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:g1},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:y1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:es},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:lm},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Eu},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:om},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:es},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:Cu}};function Ws(t){const o=G1[t==null?void 0:t.code];return o||{group:(t==null?void 0:t.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:ge((t==null?void 0:t.title)||(t==null?void 0:t.code)||"Tarefa remota"),subtitle:ge((t==null?void 0:t.description)||"Comando remoto homologado"),Icon:c1}}const q1=ui`
  from { opacity: 0; }
  to { opacity: 1; }
`,Y1=ui`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Gu=ui`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,K1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Vp(t){const o=String(t||"2.3.0").trim(),a=o.match(/(\d+\.\d+(?:\.\d+)?)/);return a?`v${a[1]}`:`v${o}`}function xa(t,o=80,a=92){return t>=a?ue.colors.status.CRITICAL:t>=o?ue.colors.status.WARNING:ue.colors.textPrimary}function ya(t,o=80,a=92,l=ue.colors.brandPrimary){return t>=a?ue.colors.status.CRITICAL:t>=o?ue.colors.status.WARNING:l}const Wp=I.aside`
  width: ${({$collapsed:t})=>t?"296px":"436px"};
  max-height: 100%;
  min-height: 0;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  box-shadow: ${({theme:t})=>t.shadows.sm};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  pointer-events: auto;
  transition: width 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (max-width: 1120px) {
    width: ${({$collapsed:t})=>t?"268px":"384px"};
  }
`,Gp=I.header`
  flex-shrink: 0;
  padding: 11px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,Q1=I.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,X1=I.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,qp=I.span`
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.textSecondary};
  white-space: nowrap;
`,Yp=I.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 600;
  color: ${({$color:t})=>t};
  background: ${({$bgColor:t})=>t||"rgba(30, 36, 32, 0.06)"};
  white-space: nowrap;

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`,J1=I.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,io=I.button`
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: ${({$danger:t,$active:o,theme:a})=>t?a.colors.status.CRITICAL:o?a.colors.brandPrimary:a.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({$danger:t,theme:o})=>t?"rgba(200, 30, 30, 0.08)":o.colors.bgSurfaceHover};
    color: ${({$danger:t,theme:o})=>t?o.colors.status.CRITICAL:o.colors.textPrimary};
  }

  &:active {
    transform: scale(0.95);
  }
`,Kp=I.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:t})=>t.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;
`,Qp=I.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 2px;

  .loc-text {
    font-size: 0.78rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    line-height: 1.35;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Z1=I.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid
    ${({$open:t,theme:o})=>t?"rgba(45, 106, 79, 0.3)":o.colors.borderSubtle};
  background: ${({$open:t,theme:o})=>t?o.colors.brandPrimarySubtle:"transparent"};
  color: ${({$open:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 150ms ease, color 150ms ease, border-color 150ms ease;

  &:hover {
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
    color: ${({theme:t})=>t.colors.textPrimary};
    border-color: ${({theme:t})=>t.colors.borderStrong};
  }
`,ey=I.select`
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border-radius: 7px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  color: ${({theme:t})=>t.colors.textPrimary};
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  font-size: 0.76rem;
  font-weight: 500;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: ${({theme:t})=>t.colors.brandPrimary};
    background: ${({theme:t})=>t.colors.bgSurface};
    box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
  }
`,ty=I.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 9px;
  border-radius: 7px;
  background: ${({$bg:t})=>t};
  font-size: 0.73rem;

  .act-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    color: ${({theme:t})=>t.colors.textPrimary};
    font-weight: 600;
  }

  .act-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({$color:t})=>t};
    flex-shrink: 0;
  }

  .act-headline {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .act-right {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({$color:t})=>t};
    white-space: nowrap;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
`,ny=I.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,qc=I.button`
  position: relative;
  height: 34px;
  padding: 0 2px;
  border: none;
  background: transparent;
  color: ${({$active:t,theme:o})=>t?o.colors.textPrimary:o.colors.textSecondary};
  font-size: 0.78rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    border-radius: 2px 2px 0 0;
    background: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:"transparent"};
    transition: background 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .tab-count {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.66rem;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${({$active:t,$highlight:o})=>t||o?"rgba(45, 106, 79, 0.11)":"rgba(30, 36, 32, 0.06)"};
    color: ${({$active:t,$highlight:o,theme:a})=>t||o?a.colors.brandPrimary:a.colors.textSecondary};
  }
`,ry=I.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Yc=I.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,oy=I.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,ba=I.div`
  padding: 0 10px;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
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
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .m-val {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.06rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: ${({$tone:t})=>t};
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
`,sy=I.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 8px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  .spark-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .spark-legend {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.66rem;
    color: ${({theme:t})=>t.colors.textSecondary};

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
    color: ${({theme:t})=>t.colors.textMuted};
  }
`,iy=I.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Br=I.div`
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
    color: ${({theme:t})=>t.colors.textSecondary};
    flex-shrink: 0;
  }

  dd {
    margin: 0;
    font-size: 0.78rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textPrimary};
    text-align: right;
    word-break: break-word;
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
    min-width: 0;

    &.mono {
      font-family: ${({theme:t})=>t.fonts.mono};
      font-variant-numeric: tabular-nums;
      font-size: 0.74rem;
    }
  }
`,Kc=I.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 5px;
  margin: -2px -5px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: ${({$copied:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textPrimary};
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  .copy-ico {
    display: inline-flex;
    color: ${({$copied:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textMuted};
    opacity: ${({$copied:t})=>t?1:.6};
    transition: opacity 150ms ease, color 150ms ease;
  }

  &:hover {
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  }

  &:hover .copy-ico {
    opacity: 1;
    color: ${({theme:t})=>t.colors.brandPrimary};
  }
`,ay=I.div`
  font-size: 0.74rem;
  color: ${({theme:t})=>t.colors.textSecondary};
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px dashed ${({theme:t})=>t.colors.borderStrong};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  line-height: 1.42;

  strong {
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,ly=I.button`
  width: 100%;
  height: 34px;
  padding: 0 14px;
  border-radius: 8px;
  border: none;
  background: ${({theme:t})=>t.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  cursor: ${({disabled:t})=>t?"wait":"pointer"};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({theme:t})=>t.colors.brandPrimaryHover};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: translateY(0) scale(0.985);
  }

  &:disabled {
    opacity: 0.55;
  }
`,cy=I.div`
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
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
    color: ${({theme:t})=>t.colors.textPrimary};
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
    color: ${({theme:t})=>t.colors.textSecondary};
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
    color: ${({theme:t})=>t.colors.textMuted};
  }
  .ps-link {
    border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    background: #ffffff;
    color: ${({theme:t})=>t.colors.brandPrimary};
    border-radius: 6px;
    padding: 4px 8px;
    font-size: 0.69rem;
    font-weight: 700;
    cursor: pointer;

    &:hover {
      background: ${({theme:t})=>t.colors.brandPrimarySubtle};
    }
  }
`,uy=I.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.76rem;
  font-weight: 700;
  color: ${({theme:t})=>t.colors.textPrimary};

  .lead-meta {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.68rem;
    font-weight: 500;
    color: ${({theme:t})=>t.colors.textSecondary};
  }
`,dy=I.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,Xp=I.button`
  height: 25px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid
    ${({$active:t,theme:o})=>t?"rgba(45, 106, 79, 0.28)":o.colors.borderSubtle};
  background: ${({$active:t,theme:o})=>t?o.colors.brandPrimarySubtle:o.colors.bgSurface};
  color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease;

  &:hover {
    color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textPrimary};
    border-color: ${({$active:t,theme:o})=>t?"rgba(45, 106, 79, 0.35)":o.colors.borderStrong};
  }
`,fy=I.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,py=I.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 2px 4px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  font-size: 0.69rem;
  font-weight: 700;
  color: ${({theme:t})=>t.colors.textSecondary};

  .grp-count {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.65rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textMuted};
  }
`,hy=I.div`
  display: flex;
  flex-direction: column;
`,my=I.button`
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
  color: ${({disabled:t,theme:o})=>t?o.colors.textMuted:o.colors.textPrimary};
  cursor: ${({disabled:t})=>t?"not-allowed":"pointer"};
  opacity: ${({disabled:t})=>t?.56:1};
  transition: background 140ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 140ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    border-bottom-color: transparent;
  }

  &:hover:not(:disabled) {
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
    border-color: ${({theme:t})=>t.colors.borderSubtle};
  }

  &:hover:not(:disabled) .act-ico {
    background: ${({$risk:t,theme:o})=>t==="HIGH"?"rgba(200, 30, 30, 0.12)":t==="MEDIUM"?"rgba(180, 83, 9, 0.12)":o.colors.brandPrimarySubtle};
    color: ${({$risk:t,theme:o})=>t==="HIGH"?o.colors.status.CRITICAL:t==="MEDIUM"?o.colors.status.WARNING:o.colors.brandPrimary};
  }

  &:hover:not(:disabled) .act-chev {
    color: ${({theme:t})=>t.colors.brandPrimary};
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
    background: ${({$risk:t,theme:o})=>t==="HIGH"?"rgba(200, 30, 30, 0.07)":t==="MEDIUM"?"rgba(180, 83, 9, 0.07)":o.colors.bgSurfaceSubtle};
    color: ${({$risk:t,theme:o})=>t==="HIGH"?o.colors.status.CRITICAL:t==="MEDIUM"?o.colors.status.WARNING:o.colors.textSecondary};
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
    color: ${({theme:t})=>t.colors.textSecondary};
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
    background: ${({$risk:t})=>t==="HIGH"?"rgba(200, 30, 30, 0.08)":"rgba(180, 83, 9, 0.09)"};
    color: ${({$risk:t,theme:o})=>t==="HIGH"?o.colors.status.CRITICAL:o.colors.status.WARNING};
  }

  .act-locked {
    font-size: 0.66rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textMuted};
  }

  .act-busy {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.68rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.brandPrimary};

    i {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
      animation: ${Gu} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:t})=>t.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,gy=I.div`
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
    background: ${({$tone:t})=>t};
    animation: ${({$pulsing:t})=>t?Gu:"none"} 1.2s ease-in-out infinite;
  }

  .le-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .le-title {
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .le-meta {
    font-size: 0.68rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .le-btn {
    height: 28px;
    padding: 0 10px;
    border-radius: 6px;
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.72rem;
    font-weight: 600;
    flex-shrink: 0;
    cursor: pointer;
    transition: background 140ms ease, border-color 140ms ease;

    &:hover {
      background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
      border-color: ${({theme:t})=>t.colors.brandPrimary};
      color: ${({theme:t})=>t.colors.brandPrimary};
    }
  }
`,xy=I.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,yy=I.div`
  margin: auto 0;
  padding: 20px 12px;
  text-align: center;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-size: 0.8rem;
  line-height: 1.5;

  strong {
    display: block;
    color: ${({theme:t})=>t.colors.textPrimary};
    margin-bottom: 4px;
    font-size: 0.84rem;
  }
`,by=I.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:t})=>t?"flex-end":"flex-start"};
`,vy=I.div`
  max-width: 86%;
  padding: 8px 11px;
  border-radius: ${({$fromTi:t})=>t?"11px 11px 3px 11px":"11px 11px 11px 3px"};
  background: ${({$fromTi:t})=>t?"#E9F4EE":"#F3F5F2"};
  border: 1px solid
    ${({$fromTi:t})=>t?"rgba(45, 106, 79, 0.16)":"rgba(30, 36, 32, 0.08)"};
  font-size: 0.8rem;
  line-height: 1.44;
  color: ${({theme:t})=>t.colors.textPrimary};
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
    color: ${({$fromTi:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textPrimary};
  }

  .cb-time {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.64rem;
    color: ${({theme:t})=>t.colors.textMuted};
  }
`,wy=I.form`
  display: flex;
  gap: 6px;

  input {
    flex: 1;
    height: 36px;
    padding: 0 11px;
    border-radius: 8px;
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.8rem;
    transition: border-color 140ms ease, background 140ms ease;

    &::placeholder {
      color: ${({theme:t})=>t.colors.textMuted};
    }

    &:focus {
      outline: none;
      border-color: ${({theme:t})=>t.colors.brandPrimary};
      background: ${({theme:t})=>t.colors.bgSurface};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
    }
  }

  button {
    height: 36px;
    padding: 0 14px;
    border-radius: 8px;
    border: none;
    background: ${({theme:t})=>t.colors.brandPrimary};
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
      background: ${({theme:t})=>t.colors.brandPrimaryHover};
    }

    &:active:not(:disabled) {
      transform: scale(0.985);
    }

    &:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  }
`,va=I.div`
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
  animation: ${q1} 160ms ease-out;
`,wa=I.div`
  width: 100%;
  max-width: 520px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: 14px;
  padding: 20px 22px 18px;
  box-shadow: 0 20px 44px -12px rgba(24, 32, 27, 0.22), 0 4px 12px rgba(24, 32, 27, 0.08);
  display: flex;
  flex-direction: column;
  gap: 14px;
  color: ${({theme:t})=>t.colors.textPrimary};
  animation: ${Y1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Sa=I.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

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
    color: ${({theme:t})=>t.colors.textPrimary};
    line-height: 1.25;
  }

  .m-sub {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    font-size: 0.74rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    margin-top: 3px;

    .m-mono {
      font-family: ${({theme:t})=>t.fonts.mono};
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
`,ka=I.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:t,theme:o})=>t==="danger"?"rgba(200, 30, 30, 0.09)":t==="warning"?"rgba(180, 83, 9, 0.1)":o.colors.brandPrimarySubtle};
  color: ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:t==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
`,Sy=I.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Qc=I.li`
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
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.65rem;
    font-weight: 700;
    background: ${({$state:t,theme:o})=>t==="done"?o.colors.brandPrimary:t==="error"?o.colors.status.CRITICAL:t==="active"?"rgba(45, 106, 79, 0.15)":"rgba(30, 36, 32, 0.08)"};
    color: ${({$state:t,theme:o})=>t==="done"||t==="error"?"#FFFFFF":t==="active"?o.colors.brandPrimary:o.colors.textMuted};
    animation: ${({$state:t})=>t==="active"?Gu:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:t})=>t==="pending"?500:600};
    color: ${({$state:t,theme:o})=>t==="error"?o.colors.status.CRITICAL:t==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Jp=I.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding: 10px 12px;
  border-radius: 9px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  .ts-cell {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 0 10px;
    border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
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
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .ts-v {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.77rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Zp=I.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-left: 3px solid
    ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:t==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
  background: ${({$tone:t,theme:o})=>t==="danger"?"rgba(200, 30, 30, 0.05)":t==="warning"?"rgba(180, 83, 9, 0.06)":o.colors.bgSurfaceSubtle};

  .on-ico {
    margin-top: 1px;
    flex-shrink: 0;
    color: ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:t==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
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
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  .on-msg {
    font-size: 0.8rem;
    line-height: 1.5;
    color: ${({theme:t})=>t.colors.textSecondary};
    word-break: break-word;
  }
`,ky=I.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,Ey=I.div`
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
    color: ${({theme:t})=>t.colors.textSecondary};
    flex-shrink: 0;
  }

  dd {
    margin: 0;
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.76rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textPrimary};
    text-align: right;
    word-break: break-word;
  }
`,jy=I.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,Cy=I.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 9px;
  border: 1px solid
    ${({$selected:t,theme:o})=>t?o.colors.brandPrimary:o.colors.borderSubtle};
  background: ${({$selected:t,theme:o})=>t?"rgba(45, 106, 79, 0.06)":o.colors.bgSurface};
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;

  &:hover {
    border-color: ${({$selected:t,theme:o})=>t?o.colors.brandPrimary:o.colors.borderStrong};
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
    background: ${({$selected:t,theme:o})=>t?o.colors.brandPrimarySubtle:o.colors.bgSurfaceSubtle};
    color: ${({$selected:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textSecondary};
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
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  .pr-tag {
    padding: 1px 6px;
    border-radius: 999px;
    font-size: 0.64rem;
    font-weight: 600;
    background: ${({$source:t})=>t==="NETWORK"?"rgba(29, 78, 216, 0.09)":t==="INSTALLED"?"rgba(45, 106, 79, 0.1)":"rgba(180, 83, 9, 0.1)"};
    color: ${({$source:t})=>t==="NETWORK"?"#1D4ED8":t==="INSTALLED"?"#2D6A4F":"#92400E"};
  }

  .pr-ip {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    color: ${({theme:t})=>t.colors.textSecondary};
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
      ${({$selected:t,theme:o})=>t?o.colors.brandPrimary:o.colors.borderStrong};
    background: ${({$selected:t,theme:o})=>t?o.colors.brandPrimary:"transparent"};
    color: #ffffff;
  }
`,Xc=I.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:o.colors.status.WARNING};
  background: ${({$tone:t})=>t==="danger"?"rgba(200, 30, 30, 0.06)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,Ea=I.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  .mf-left,
  .mf-right {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
`,vr=I.button`
  height: 35px;
  padding: 0 14px;
  border-radius: 8px;
  font-size: 0.79rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: ${({disabled:t})=>t?"not-allowed":"pointer"};
  border: 1px solid
    ${({$variant:t,theme:o})=>t==="primary"?o.colors.brandPrimary:t==="danger"?o.colors.status.CRITICAL:t==="ghost"?"transparent":o.colors.borderStrong};
  background: ${({$variant:t,theme:o})=>t==="primary"?o.colors.brandPrimary:t==="danger"?o.colors.status.CRITICAL:t==="ghost"?"transparent":o.colors.bgSurface};
  color: ${({$variant:t,$copied:o,theme:a})=>t==="primary"||t==="danger"?"#FFFFFF":o?a.colors.brandPrimary:a.colors.textPrimary};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms ease,
    color 150ms ease,
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({$variant:t,theme:o})=>t==="primary"?o.colors.brandPrimaryHover:t==="danger"?"#B41A1A":o.colors.bgSurfaceSubtle};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.45;
  }
`;function Gs(t,o=!0){const a=Math.max(0,Math.floor(Number(t||0)));if(a<60)return`${a}s`;const l=Math.floor(a/60),d=a%60;if(l<60)return o&&d>0?`${l}m ${d}s`:`${l} min`;const p=Math.floor(l/60),h=l%60;if(p<24)return h>0?`${p}h ${h}m`:`${p}h`;const x=Math.floor(p/24),y=p%24;return y>0?`${x}d ${y}h`:`${x} dia(s)`}function Ny(t){const o=ge(t||"").trim();if(!o)return{structured:!1,items:[],message:""};const a=o.split("|").map(p=>p.trim()).filter(Boolean),l=[];let d=a.length>=2;for(const p of a){const h=p.indexOf(":");h>0&&h<36&&h<p.length-1?l.push({label:p.slice(0,h).trim(),value:p.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:o}:{structured:!1,items:[],message:o}}function eh(t){return t==="FAILED"?{label:"Falha",tone:"danger",color:ue.colors.status.CRITICAL,bg:ue.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:t==="EXPIRED"?{label:"Expirado",tone:"danger",color:ue.colors.status.CRITICAL,bg:ue.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:t==="RUNNING"?{label:"Executando",tone:"brand",color:ue.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:t==="DISPATCHED"||t==="PENDING"?{label:"Na fila do agente",tone:"warning",color:ue.colors.status.WARNING,bg:ue.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:ue.colors.status.NORMAL,bg:ue.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function _y({telemetryHistory:t=[]}){const o=Array.isArray(t)&&t.length>=2,{cpuPath:a,cpuAreaPath:l,ramPath:d,lastCpuPt:p}=k.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=t.slice(0,14).reverse(),x=400,y=36,L=(x-6)/Math.max(1,h.length-1),M=P=>h.map((U,S)=>{const E=Math.min(100,Math.max(0,Number(U[P]||0)));return{x:Number((S*L+2).toFixed(1)),y:Number((y-E/100*(y-8)-4).toFixed(1))}}),z=M("cpu_usage_pct"),O=M("ram_usage_pct"),ee=P=>P.map((U,S)=>`${S===0?"M":"L"}${U.x},${U.y}`).join(" "),te=ee(z),Z=`${te} L${z[z.length-1].x},${y} L${z[0].x},${y} Z`;return{cpuPath:te,cpuAreaPath:Z,ramPath:ee(O),lastCpuPt:z[z.length-1]}},[o,t]);return s.jsxs(sy,{children:[s.jsxs("div",{className:"spark-head",children:[s.jsxs("span",{children:["Histórico de uso (",t.length,")"]}),s.jsxs("div",{className:"spark-legend",children:[s.jsxs("span",{children:[s.jsx("i",{style:{background:ue.colors.brandPrimary}})," CPU"]}),s.jsxs("span",{children:[s.jsx("i",{style:{background:ue.colors.status.OFFLINE}})," RAM"]})]})]}),o?s.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),s.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),s.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),s.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),s.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),s.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),s.jsx("path",{d:a,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&s.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):s.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function Iy({token:t=null,diagnostics:o,units:a=[],chatMessages:l=[],taskCatalog:d=[],currentUser:p,requestedTab:h=null,policySyncNonce:x=0,onManageMachinePolicies:y=null,onDispatchTask:L,onLoadPrinters:M,onRefreshTelemetryNow:z,onUpdateMachineAgent:O,onSendMessage:ee,onUpdateLocation:te,onDeleteMachine:Z,onFocusCamera:P}){var Ee,Xt,On;const[U,S]=k.useState(null),[E,ne]=k.useState(null),[q,ie]=k.useState(!1),[X,be]=k.useState(""),[$,ze]=k.useState(!1),[Ie,fe]=k.useState(null),[K,Le]=k.useState(null),[$e,Oe]=k.useState(null),[Se,_]=k.useState("ALL"),[T,V]=k.useState(!1),[b,A]=k.useState("DIAG"),[xe,oe]=k.useState(!1),[ke,le]=k.useState(null),[ae,pe]=k.useState(Date.now()),[se,Me]=k.useState(null),[jt,at]=k.useState({open:!1,task:null}),[mt,yt]=k.useState(!1),gt=k.useRef(null),bt=k.useRef(null),Mn=k.useRef(0),un=k.useRef(0);function Ot(){un.current=Mn.current,Le(null)}k.useEffect(()=>{const D=setInterval(()=>pe(Date.now()),1e3);return()=>clearInterval(D)},[]);const It=((Ee=o==null?void 0:o.machine)==null?void 0:Ee.id)||null;k.useEffect(()=>{if(!t||!It){ne(null);return}let D=!1;return Ve.getMachineEffectivePolicy(t,It).then(de=>{D||ne(de||null)}).catch(()=>{D||ne(null)}),()=>{D=!0}},[t,It,x]),k.useEffect(()=>()=>{bt.current&&clearTimeout(bt.current)},[]);const Ft=!!(K||se!=null&&se.open||jt.open||mt);k.useEffect(()=>{if(!Ft)return;function D(de){de.key==="Escape"&&(K?Ot():se!=null&&se.open?Me(null):jt.open?at({open:!1,task:null}):mt&&yt(!1))}return window.addEventListener("keydown",D),()=>window.removeEventListener("keydown",D)},[Ft,K,se==null?void 0:se.open,jt.open,mt]),k.useEffect(()=>{b==="CHAT"&&gt.current&&(gt.current.scrollTop=gt.current.scrollHeight)},[l.length,b]);const dn=((Xt=o==null?void 0:o.machine)==null?void 0:Xt.id)||null;k.useEffect(()=>{oe(!1),Oe(null)},[dn]),k.useEffect(()=>{h!=null&&h.tab&&["DIAG","ACTIONS","CHAT"].includes(h.tab)&&(A(h.tab),V(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const tt=((On=o==null?void 0:o.tasks)==null?void 0:On[0])||null;k.useEffect(()=>{if(!(!tt||!K)&&(K.taskId===tt.task_id||K.taskCode===tt.task_code&&K.status==="RUNNING")&&tt.output_summary){const D={...K,taskId:tt.task_id,status:tt.status||"COMPLETED",summary:ge(tt.output_summary),timestamp:new Date(tt.completed_at||tt.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Le(D),Oe(D),fe({type:"ok",text:`${K.title}: ${ge(tt.output_summary)}`})}},[tt==null?void 0:tt.task_id,tt==null?void 0:tt.status,tt==null?void 0:tt.output_summary]);function Vt(D,de){var He;const Re=String(de||"").trim();Re&&((He=navigator==null?void 0:navigator.clipboard)!=null&&He.writeText&&navigator.clipboard.writeText(Re).catch(()=>{}),le(D),bt.current&&clearTimeout(bt.current),bt.current=setTimeout(()=>le(null),1800))}const Q=(o==null?void 0:o.machine)||null;if(!Q)return s.jsx(Wp,{$collapsed:T,"aria-label":"Painel de diagnóstico da estação",children:s.jsxs(Gp,{style:{borderBottom:"none"},children:[s.jsx(qp,{children:"Aguardando agentes"}),s.jsx(Kp,{children:"Nenhuma estação selecionada"}),s.jsx(Qp,{children:s.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:fn=[],telemetry:Qt=[],telemetryHistory:Sn=[]}=o,ct=Qt.length>0?Qt:Sn,et=ct[0]||null,pt=Number(Q.cpu_usage_pct)>0?Number(Q.cpu_usage_pct):Number((et==null?void 0:et.cpu_usage_pct)||0),pn=Number(Q.ram_usage_pct)>0?Number(Q.ram_usage_pct):Number((et==null?void 0:et.ram_usage_pct)||0),hn=Number(Q.disk_usage_pct)>0?Number(Q.disk_usage_pct):Number((et==null?void 0:et.disk_usage_pct)||0),vt=Number(Q.temperature_c)>0?Number(Q.temperature_c):Number((et==null?void 0:et.temperature_c)||0),Wt=ue.colors.status[Q.health_status]||ue.colors.status.NORMAL,kn=ue.colors.statusBg[Q.health_status]||"rgba(30, 36, 32, 0.06)",Dt=Math.max(0,Number(Q.idle_seconds||0)),Ln=Q.health_status==="OFFLINE",En=Q.last_seen_at?Math.max(0,Math.floor((ae-new Date(Q.last_seen_at).getTime())/1e3)):0,H=Q.last_seen_at?Math.max(0,Math.floor((ae-new Date(Q.last_seen_at).getTime())/1e3)):0,Ue=!Ln&&Dt>0?Dt+Math.min(H,3):Dt,$t=Fu(Q.agent_version,"2.3.0"),zn=Gs(Q.uptime_seconds||0,!1),Pn=Ln?En>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ue.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Gs(En)}`}:{badge:"Offline",alertIcon:!1,color:ue.colors.status.OFFLINE,bg:ue.colors.bgSurfaceSubtle,headline:`Desligado há ${Gs(En)}`}:Ue>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ue.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Gs(Ue)}`}:$t?{badge:Vp(Q.agent_version||"2.2.0"),alertIcon:!1,color:ue.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:Ue<180?{badge:`Ligado ${zn}`,alertIcon:!1,color:ue.colors.status.NORMAL,bg:ue.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${zn}`,alertIcon:!1,color:ue.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Gs(Ue)}`};async function Kn(){ie(!0),fe(null);try{const D=await z(Q.id);fe({type:"ok",text:D.message||"Telemetria atualizada em tempo real."})}catch(D){fe({type:"err",text:`Falha na coleta: ${D.message}`})}finally{ie(!1)}}async function kr(D){if(D.preventDefault(),!(!X.trim()||!ee)){ze(!0);try{await ee(Q.id,X.trim()),fe({type:"ok",text:`Mensagem enviada para ${Q.hostname}.`}),be("")}catch(de){fe({type:"err",text:`Falha ao enviar mensagem: ${de.message}`})}finally{ze(!1)}}}async function ho(D){const de=D.target.value;if(!de||!te)return;const[Re,He]=de.split(":").map(Number);if(!(!Re||!He))try{await te(Q.id,{unitId:Re,sectorId:He}),oe(!1),fe({type:"ok",text:"Localização da estação atualizada."})}catch(Xe){fe({type:"err",text:`Erro ao mover estação: ${Xe.message}`})}}async function Qn(D){if(D.code==="INSTALL_APPROVED_PRINTER"){ar(D);return}if(D.code==="REBOOT_WORKSTATION"){at({open:!0,task:D});return}await mn(D)}async function mn(D,de={}){var De,Bt;const He=Ws(D).label||ge(D.title),Xe=++Mn.current,wt=Je=>{Oe(Je),un.current!==Xe&&Le(Je)};S(D.code),fe({type:"busy",text:`Executando "${He}" em ${Q.hostname}...`});const Tt={taskId:null,taskCode:D.code,title:He,status:"RUNNING",summary:`Enviando "${He}" para o Agente Windows (${Q.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:D,paramsRef:de};Le(Tt),Oe(Tt);try{if(D.code==="SYNC_TELEMETRY_NOW"&&z){const lr=await z(Q.id),nt=`Estação: ${Q.hostname} | IPv4: ${Q.ip_address} | CPU: ${pt.toFixed(1)}% | RAM: ${pn.toFixed(1)}% | Disco: ${hn.toFixed(1)}% | Temperatura: ${vt>0?`${vt.toFixed(1)}°C`:"N/D"}`;fe({type:"ok",text:lr.message||nt}),wt({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:D.code,title:He,status:"COMPLETED",summary:nt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:D,paramsRef:de});return}if(D.code==="UPDATE_AGENT"&&O){const nt=(await O(Q.id)).message||"Atualização OTA silenciosa despachada para o computador.";fe({type:"ok",text:`${He}: ${nt}`}),wt({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:D.code,title:He,status:"COMPLETED",summary:nt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:D,paramsRef:de});return}const Je=await L({machineId:Q.id,taskCode:D.code,parameters:de}),gn=((De=Je==null?void 0:Je.task)==null?void 0:De.status)||"DISPATCHED",Xn=gn==="DISPATCHED"||gn==="PENDING";fe({type:Xn?"busy":gn==="FAILED"?"err":"ok",text:Xn?`Ordem enfileirada para ${Q.hostname} (aguardando execução real do agente).`:`Retorno de ${Q.hostname}: ${ge(((Bt=Je==null?void 0:Je.task)==null?void 0:Bt.output_summary)||gn)}`}),Je!=null&&Je.task&&wt({taskId:Je.task.task_id,taskCode:Je.task.task_code,title:He,status:gn,summary:ge(Je.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Je.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:D,paramsRef:de})}catch(Je){fe({type:"err",text:`Falha: ${Je.message}`}),wt({taskId:null,taskCode:D.code,title:He,status:"FAILED",summary:`Erro ao despachar comando: ${Je.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:D,paramsRef:de})}finally{S(null)}}async function ar(D){Me({open:!0,task:D,loading:!0,printers:[],selectedId:null,error:null});try{const de=M?await M(Q.unit_id,Q.id):[];Me(Re=>{var He;return Re&&{...Re,loading:!1,printers:de,selectedId:((He=de[0])==null?void 0:He.id)??null,error:de.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(de){const Re=String((de==null?void 0:de.message)||""),He=/Rota n[ãa]o encontrada|404/i.test(Re);Me(Xe=>Xe&&{...Xe,loading:!1,error:He?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${Re}`})}}async function Er(){if(!se)return;const D=se.printers.find(Re=>Re.id===se.selectedId);if(!D)return;const de=se.task;Me(null),await mn(de,{printer_ip:D.ip_address,printer_name:D.name})}async function Qe(){const D=jt.task;at({open:!1,task:null}),D&&await mn(D)}const Rt=a.length>0&&!!te&&(p==null?void 0:p.role)!=="VIEWER";return s.jsxs(s.Fragment,{children:[s.jsxs(Wp,{$collapsed:T,"aria-label":"Painel inspetor do computador",children:[s.jsxs(Gp,{children:[s.jsxs(Q1,{children:[s.jsxs(X1,{children:[s.jsxs(qp,{children:["#",Q.id," · ",Vp(Q.agent_version)]}),s.jsxs(Yp,{$color:Wt,$bgColor:kn,children:[s.jsx("span",{className:"dot"}),K1[Q.health_status]||Q.health_status]})]}),s.jsxs(J1,{children:[s.jsx(io,{type:"button",onClick:P,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:s.jsx(l1,{size:15})}),s.jsx(io,{type:"button",onClick:()=>V(D=>!D),title:T?"Expandir painel":"Recolher painel","aria-label":T?"Expandir painel":"Recolher painel",children:T?s.jsx(Wu,{size:15}):s.jsx(ku,{size:15})}),Z&&(p==null?void 0:p.role)!=="VIEWER"&&s.jsx(io,{type:"button",$danger:!0,onClick:()=>yt(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:s.jsx(Su,{size:15})})]})]}),s.jsxs("div",{children:[s.jsx(Kp,{children:ge(Q.hostname)}),s.jsxs(Qp,{children:[s.jsxs("span",{className:"loc-text",title:`${ge(Q.unit_name)} · ${ge(Q.sector_name)}`,children:[ge(Q.unit_name)," · ",ge(Q.sector_name)]}),Rt&&!T&&s.jsxs(Z1,{type:"button",$open:xe,onClick:()=>oe(D=>!D),"aria-expanded":xe,title:"Mover estação para outra unidade ou setor",children:[s.jsx(ju,{size:11}),s.jsx("span",{children:xe?"Fechar":"Mover"})]})]})]}),xe&&Rt&&!T&&s.jsx(ey,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${Q.unit_id}:${Q.sector_id}`,onChange:ho,children:a.map(D=>(D.sectors||[]).map(de=>s.jsxs("option",{value:`${D.id}:${de.id}`,children:[ge(D.name)," — ",ge(de.name)]},`${D.id}:${de.id}`)))}),s.jsxs(ty,{$bg:Pn.bg,$color:Pn.color,children:[s.jsxs("span",{className:"act-left",children:[s.jsx("span",{className:"act-dot"}),s.jsx("span",{className:"act-headline",children:Pn.headline})]}),s.jsxs("span",{className:"act-right",children:[Pn.alertIcon&&s.jsx(li,{size:12}),s.jsx("span",{children:Pn.badge})]})]})]}),!T&&s.jsxs(ny,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[s.jsx(qc,{type:"button",role:"tab","aria-selected":b==="DIAG",$active:b==="DIAG",onClick:()=>A("DIAG"),children:s.jsx("span",{children:"Visão geral"})}),s.jsxs(qc,{type:"button",role:"tab","aria-selected":b==="ACTIONS",$active:b==="ACTIONS",onClick:()=>A("ACTIONS"),children:[s.jsx("span",{children:"Ações"}),s.jsx("span",{className:"tab-count",children:d.length})]}),ee&&s.jsxs(qc,{type:"button",role:"tab","aria-selected":b==="CHAT",$active:b==="CHAT",$highlight:l.length>0,onClick:()=>A("CHAT"),children:[s.jsx("span",{children:"Chat"}),s.jsx("span",{className:"tab-count",children:l.length})]})]}),s.jsxs(ry,{ref:b==="CHAT"?gt:null,children:[(T||b==="DIAG")&&s.jsxs(s.Fragment,{children:[s.jsxs(oy,{children:[s.jsxs(ba,{$tone:xa(pt,80,92),children:[s.jsx("span",{className:"m-lbl",children:"CPU"}),s.jsxs("span",{className:"m-val",children:[pt.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,pt)}%`,background:ya(pt,80,92)}})})]}),s.jsxs(ba,{$tone:xa(pn,80,92),children:[s.jsx("span",{className:"m-lbl",children:"RAM"}),s.jsxs("span",{className:"m-val",children:[pn.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,pn)}%`,background:ya(pn,80,92,ue.colors.brandPrimaryLight)}})})]}),s.jsxs(ba,{$tone:xa(hn,82,92),children:[s.jsx("span",{className:"m-lbl",children:"Disco"}),s.jsxs("span",{className:"m-val",children:[hn.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,hn)}%`,background:ya(hn,82,92,ue.colors.status.OFFLINE)}})})]}),s.jsxs(ba,{$tone:vt>0?xa(vt,75,85):ue.colors.textMuted,children:[s.jsx("span",{className:"m-lbl",children:"Temp."}),s.jsx("span",{className:"m-val",children:vt>0?`${vt.toFixed(0)}°C`:"N/D"}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${vt>0?Math.min(100,vt/95*100):0}%`,background:ya(vt,75,85,ue.colors.brandPrimaryLight)}})})]})]}),Ln&&s.jsxs(ay,{children:[s.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",Q.last_seen_at?new Date(Q.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!T&&s.jsxs(s.Fragment,{children:[s.jsx(_y,{telemetryHistory:ct}),s.jsxs(iy,{children:[s.jsxs(Br,{children:[s.jsx("dt",{children:"Endereço IP"}),s.jsx("dd",{className:"mono",children:s.jsxs(Kc,{type:"button",$copied:ke==="ip",onClick:()=>Vt("ip",Q.ip_address),title:"Copiar endereço IPv4",children:[s.jsx("span",{children:Q.ip_address||"0.0.0.0"}),s.jsx("span",{className:"copy-ico",children:ke==="ip"?s.jsx(or,{size:13}):s.jsx(ga,{size:12})})]})})]}),s.jsxs(Br,{children:[s.jsx("dt",{children:"Endereço MAC"}),s.jsx("dd",{className:"mono",children:Q.mac_address?s.jsxs(Kc,{type:"button",$copied:ke==="mac",onClick:()=>Vt("mac",Q.mac_address),title:"Copiar endereço MAC",children:[s.jsx("span",{children:Q.mac_address}),s.jsx("span",{className:"copy-ico",children:ke==="mac"?s.jsx(or,{size:13}):s.jsx(ga,{size:12})})]}):s.jsx("span",{style:{color:ue.colors.textMuted},children:"Não informado"})})]}),s.jsxs(Br,{children:[s.jsx("dt",{children:"Spooler de impressão"}),s.jsxs("dd",{style:{color:Q.spooler_running?ue.colors.status.NORMAL:ue.colors.status.CRITICAL},children:[s.jsx(es,{size:13}),s.jsx("span",{children:Q.spooler_running?"Ativo":"Parado"})]})]}),s.jsxs(Br,{children:[s.jsx("dt",{children:"Equipamento"}),s.jsxs("dd",{children:[ge(Q.manufacturer||"N/D")," ",ge(Q.model||"")]})]}),s.jsxs(Br,{children:[s.jsx("dt",{children:"Serial"}),s.jsx("dd",{className:"mono",children:Q.serial_number?s.jsxs(Kc,{type:"button",$copied:ke==="serial",onClick:()=>Vt("serial",Q.serial_number),title:`Copiar serial (confiança ${Q.identity_confidence||"LOW"})`,children:[s.jsx("span",{children:Q.serial_number}),s.jsx("span",{style:{color:ue.colors.textMuted,fontSize:"0.68rem"},children:Q.identity_confidence||"LOW"}),s.jsx("span",{className:"copy-ico",children:ke==="serial"?s.jsx(or,{size:13}):s.jsx(ga,{size:12})})]}):s.jsx("span",{style:{color:ue.colors.textMuted},children:"Não informado"})})]}),s.jsxs(Br,{children:[s.jsx("dt",{children:"Processador"}),s.jsx("dd",{children:ge(Q.cpu_model||Q.processor||"Não informado")})]}),s.jsxs(Br,{children:[s.jsx("dt",{children:"Memória e disco"}),s.jsxs("dd",{className:"mono",children:[(Number(Q.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",Q.disk_total_gb||0," GB ",Q.disk_type||"N/D"]})]}),s.jsxs(Br,{children:[s.jsx("dt",{children:"Sistema"}),s.jsx("dd",{children:ge(Q.os_version||"Windows")})]})]})]})]}),!T&&b==="ACTIONS"&&(()=>{var De,Bt,Je,gn,Xn,lr;const D=Up.map(nt=>({...nt,items:d.filter(Be=>Ws(Be).group===nt.id)})).filter(nt=>nt.items.length>0&&(Se==="ALL"||Se===nt.id)),de=((De=E==null?void 0:E.sync)==null?void 0:De.status)||"NONE",Re=de==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:de==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:de==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},He=((Bt=E==null?void 0:E.blocked_domains)==null?void 0:Bt.length)||0,Xe=((Je=E==null?void 0:E.blocked_apps)==null?void 0:Je.length)||0,wt=((gn=E==null?void 0:E.allowed_domains)==null?void 0:gn.length)||0,Tt=(p==null?void 0:p.role)==="ADMIN_N2"&&!!y;return s.jsxs(s.Fragment,{children:[E&&s.jsxs(cy,{"data-machine-policy-card":"true",children:[s.jsxs("div",{className:"ps-top",children:[s.jsxs("span",{className:"ps-title",children:[He+Xe>0?s.jsx(k1,{size:13}):s.jsx(am,{size:13}),s.jsx("span",{children:"Bloqueios nesta estação"})]}),s.jsx("span",{className:"ps-pill","data-machine-policy-sync":de,style:{background:Re.bg,color:Re.color},children:Re.label})]}),s.jsx("div",{className:"ps-counts",children:He+Xe>0?s.jsxs(s.Fragment,{children:[s.jsx("strong",{children:He})," ",He===1?"site bloqueado":"sites bloqueados"," ·"," ",s.jsx("strong",{children:Xe})," ",Xe===1?"programa bloqueado":"programas bloqueados",wt>0?` · ${wt} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),de==="ERROR"&&((Xn=E.sync)==null?void 0:Xn.last_error)&&s.jsx("div",{className:"ps-error",children:ge(E.sync.last_error)}),((lr=E.sync)==null?void 0:lr.last_blocked_event)&&s.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",ge(E.sync.last_blocked_event)]}),s.jsxs("div",{className:"ps-foot",children:[s.jsx("span",{children:(E.matched_policies||[]).length>0?`Regras: ${E.matched_policies.map(nt=>ge(nt.name)).slice(0,2).join(", ")}${E.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),Tt&&s.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>y(Q),children:"Gerenciar bloqueios"})]})]}),s.jsxs(uy,{children:[s.jsx("span",{children:"Catálogo homologado"}),s.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),s.jsxs(dy,{role:"group","aria-label":"Filtrar ações por categoria",children:[s.jsxs(Xp,{type:"button",$active:Se==="ALL",onClick:()=>_("ALL"),children:["Todas (",d.length,")"]}),Up.map(nt=>s.jsx(Xp,{type:"button",$active:Se===nt.id,onClick:()=>_(nt.id),children:nt.id==="SYSTEM"?"Sistema":nt.label},nt.id))]}),D.map(nt=>s.jsxs(fy,{children:[s.jsxs(py,{children:[s.jsx("span",{children:nt.label}),s.jsx("span",{className:"grp-count",children:nt.items.length})]}),s.jsx(hy,{children:nt.items.map(Be=>{const mo=Be.permittedForCurrentUser,cr=U===Be.code,ur=Ws(Be),Jn=ur.Icon,cs=Be.riskLevel==="MEDIUM"||Be.riskLevel==="HIGH";return s.jsxs(my,{type:"button",$risk:Be.riskLevel,disabled:!mo||cr,onClick:()=>Qn(Be),title:ge(Be.description),children:[s.jsx("span",{className:"act-ico",children:s.jsx(Jn,{size:15})}),s.jsxs("span",{className:"act-copy",children:[s.jsx("span",{className:"act-title",children:ur.label}),s.jsx("span",{className:"act-sub",children:ur.subtitle})]}),s.jsx("span",{className:"act-trail",children:mo?cr?s.jsxs("span",{className:"act-busy",children:[s.jsx("i",{}),"Enviando"]}):s.jsxs(s.Fragment,{children:[cs&&s.jsx("span",{className:"act-risk-pill",children:px[Be.riskLevel]||Be.riskLevel}),s.jsx("span",{className:"act-chev",children:s.jsx(ku,{size:14})})]}):s.jsx("span",{className:"act-locked",children:"Restrito"})})]},Be.code)})})]},nt.id))]})})(),!T&&b==="CHAT"&&ee&&s.jsx(xy,{children:l.length===0?s.jsxs(yy,{children:[s.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(D=>{const de=D.direction==="SERVER_TO_CLIENT",Re=D.created_at?new Date(D.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return s.jsx(by,{$fromTi:de,children:s.jsxs(vy,{$fromTi:de,children:[s.jsxs("div",{className:"cb-head",children:[s.jsx("span",{className:"cb-sender",children:ge(D.sender)}),Re&&s.jsx("span",{className:"cb-time",children:Re})]}),s.jsx("div",{children:ge(D.message)}),de&&s.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(D.delivered_to_agent)?s.jsxs(s.Fragment,{children:[s.jsx(j1,{size:11}),s.jsx("span",{children:"Entregue no PC"})]}):s.jsxs(s.Fragment,{children:[s.jsx(ts,{size:10}),s.jsx("span",{children:"Na fila do agente"})]})})]})},D.id)})})]}),!T&&b==="DIAG"&&s.jsx(Yc,{children:s.jsxs(ly,{type:"button",onClick:Kn,disabled:q,children:[s.jsx(Eu,{size:14}),s.jsx("span",{children:q?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!T&&b==="ACTIONS"&&(()=>{const D=fn[0]||null,de=$e||(D?{taskId:D.task_id,taskCode:D.task_code,title:Ws({code:D.task_code,title:D.task_code}).label,status:D.status||"COMPLETED",summary:ge(D.output_summary||"Execução registrada no histórico."),timestamp:new Date(D.completed_at||D.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(Xe=>Xe.code===D.task_code)||null}:null),Re=de?eh(de.status):null,He=de&&(de.status==="RUNNING"||de.status==="DISPATCHED"||de.status==="PENDING");return s.jsx(Yc,{children:s.jsxs(gy,{$tone:Re?Re.color:ue.colors.textMuted,$pulsing:!!He,children:[s.jsxs("div",{className:"le-left",children:[s.jsx("span",{className:"le-dot"}),s.jsxs("div",{className:"le-text",children:[s.jsx("span",{className:"le-title",children:de?`Última ação: ${de.title}`:"Pronto para executar ações"}),s.jsx("span",{className:"le-meta",children:de?`${Re.label} · ${de.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),de&&s.jsx("button",{type:"button",className:"le-btn",onClick:()=>Le(de),children:"Ver retorno"})]})})})(),!T&&b==="CHAT"&&ee&&s.jsx(Yc,{children:(p==null?void 0:p.role)!=="VIEWER"?s.jsxs(wy,{onSubmit:kr,children:[s.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:X,onChange:D=>be(D.target.value)}),s.jsxs("button",{type:"submit",disabled:$||!X.trim(),children:[s.jsx(u1,{size:13}),s.jsx("span",{children:"Enviar"})]})]}):s.jsx("div",{style:{fontSize:"0.74rem",color:ue.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(se==null?void 0:se.open)&&s.jsx(va,{onClick:()=>Me(null),children:s.jsxs(wa,{onClick:D=>D.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[s.jsxs(Sa,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ka,{$tone:"brand",children:s.jsx(es,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Instalar impressora homologada"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ge(Q.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:Q.ip_address})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(io,{type:"button",onClick:()=>Me(null),"aria-label":"Fechar",children:s.jsx(Zs,{size:15})})})]}),se.loading&&s.jsxs(Zp,{$tone:"warning",children:[s.jsx("span",{className:"on-ico",children:s.jsx(ts,{size:15})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),s.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),se.error&&s.jsx(Xc,{$tone:"danger",children:se.error}),!se.loading&&se.printers.length>0&&s.jsx(jy,{children:se.printers.map(D=>{const de=D.id===se.selectedId;return s.jsxs(Cy,{$selected:de,$source:D.source,children:[s.jsx("input",{type:"radio",name:"approved_printer",checked:de,onChange:()=>Me(Re=>Re&&{...Re,selectedId:D.id})}),s.jsxs("span",{className:"pr-left",children:[s.jsx("span",{className:"pr-ico",children:s.jsx(es,{size:15})}),s.jsxs("span",{className:"pr-info",children:[s.jsxs("span",{className:"pr-name",children:[s.jsx("span",{children:D.name}),s.jsx("span",{className:"pr-tag",children:D.source==="NETWORK"?"Rede":D.source==="INSTALLED"?"Instalada":"Homologada"})]}),s.jsxs("span",{className:"pr-ip",children:[D.ip_address,D.model?` · ${D.model}`:""]})]})]}),s.jsx("span",{className:"pr-check",children:de&&s.jsx(or,{size:11,strokeWidth:2.4})})]},D.id)})}),s.jsxs(Ea,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Risco Alto · Admin N2"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(vr,{type:"button",onClick:()=>Me(null),children:"Cancelar"}),s.jsx(vr,{type:"button",$variant:"primary",disabled:!se.selectedId,onClick:Er,children:"Instalar impressora"})]})]})]})}),jt.open&&s.jsx(va,{onClick:()=>at({open:!1,task:null}),children:s.jsxs(wa,{onClick:D=>D.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[s.jsxs(Sa,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ka,{$tone:"danger",children:s.jsx(Cu,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Reiniciar estação de trabalho"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação de alto impacto"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Requer confirmação"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(io,{type:"button",onClick:()=>at({open:!1,task:null}),"aria-label":"Fechar",children:s.jsx(Zs,{size:15})})})]}),s.jsxs(Jp,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ge(Q.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:Q.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Aviso na tela"}),s.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),s.jsx(Xc,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),s.jsxs(Ea,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(vr,{type:"button",onClick:()=>at({open:!1,task:null}),children:"Cancelar"}),s.jsxs(vr,{type:"button",$variant:"danger",onClick:Qe,children:[s.jsx(Cu,{size:13}),s.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),K&&(()=>{const de=Ws({code:K.taskCode,title:K.title}).Icon,Re=eh(K.status),He=Ny(K.summary),Xe=K.status==="RUNNING"||K.status==="DISPATCHED"||K.status==="PENDING",wt=K.status==="FAILED"||K.status==="EXPIRED",Tt=wt?"error":Xe?"active":"done",De=wt?"error":Xe?"pending":"done";return s.jsx(va,{onClick:Ot,children:s.jsxs(wa,{onClick:Bt=>Bt.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${K.title}`,children:[s.jsxs(Sa,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ka,{$tone:Re.tone==="danger"?"danger":Re.tone==="warning"?"warning":"brand",children:s.jsx(de,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:K.title}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ge(Q.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:Q.ip_address}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:K.timestamp})]})]})]}),s.jsxs("div",{className:"mh-right",children:[s.jsxs(Yp,{$color:Re.color,$bgColor:Re.bg,children:[s.jsx("span",{className:"dot"}),Re.label]}),s.jsx(io,{type:"button",onClick:Ot,"aria-label":"Fechar",children:s.jsx(Zs,{size:15})})]})]}),s.jsxs(Sy,{"aria-label":"Etapas da execução remota",children:[s.jsxs(Qc,{$state:"done",children:[s.jsx("span",{className:"st-mark",children:s.jsx(or,{size:10,strokeWidth:2.5})}),s.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),s.jsxs(Qc,{$state:Tt,children:[s.jsx("span",{className:"st-mark",children:Tt==="done"?s.jsx(or,{size:10,strokeWidth:2.5}):Tt==="error"?"!":"2"}),s.jsx("span",{className:"st-lbl",children:Tt==="active"?"Na fila do agente":"Enviada ao agente"})]}),s.jsxs(Qc,{$state:De,children:[s.jsx("span",{className:"st-mark",children:De==="done"?s.jsx(or,{size:10,strokeWidth:2.5}):De==="error"?"!":"3"}),s.jsx("span",{className:"st-lbl",children:De==="error"?"Falha / TTL":"Retorno recebido"})]})]}),He.structured?s.jsx(ky,{children:He.items.map((Bt,Je)=>s.jsxs(Ey,{children:[s.jsx("dt",{children:Bt.label}),s.jsx("dd",{children:Bt.value})]},Je))}):s.jsxs(Zp,{$tone:Re.tone==="danger"?"danger":Re.tone==="warning"?"warning":"brand",children:[s.jsx("span",{className:"on-ico",children:wt?s.jsx(li,{size:16}):Xe?s.jsx(ts,{size:16}):s.jsx(or,{size:16})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:Re.lead}),s.jsx("span",{className:"on-msg",children:He.message})]})]}),s.jsxs(Ea,{children:[s.jsx("div",{className:"mf-left",children:s.jsxs(vr,{type:"button",$variant:"ghost",$copied:ke==="report",onClick:()=>Vt("report",He.message),title:"Copiar saída completa da tarefa",children:[ke==="report"?s.jsx(or,{size:13}):s.jsx(ga,{size:13}),s.jsx("span",{children:ke==="report"?"Copiado":"Copiar resultado"})]})}),s.jsxs("div",{className:"mf-right",children:[K.taskRef&&!Xe&&s.jsxs(vr,{type:"button",onClick:()=>mn(K.taskRef,K.paramsRef||{}),children:[s.jsx(Eu,{size:13}),s.jsx("span",{children:"Executar novamente"})]}),s.jsx(vr,{type:"button",$variant:"primary",onClick:Ot,children:"Fechar"})]})]})]})})})(),mt&&s.jsx(va,{onClick:()=>yt(!1),children:s.jsxs(wa,{onClick:D=>D.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[s.jsxs(Sa,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ka,{$tone:"danger",children:s.jsx(Su,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Remover equipamento do painel"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação permanente"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Registrada na auditoria"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(io,{type:"button",onClick:()=>yt(!1),"aria-label":"Fechar",children:s.jsx(Zs,{size:15})})})]}),s.jsxs(Jp,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ge(Q.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:Q.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Setor"}),s.jsx("span",{className:"ts-v",children:ge(Q.sector_name||"N/D")})]})]}),s.jsx(Xc,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),s.jsxs(Ea,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:ue.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(vr,{type:"button",onClick:()=>yt(!1),children:"Cancelar"}),s.jsx(vr,{type:"button",$variant:"danger",onClick:async()=>{yt(!1),Z&&await Z(Q.id)},children:"Confirmar remoção"})]})]})]})})]})}const th=86400,$y=180,Ry=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],ft={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},dv="#2563EB",ti="#0F766E",fv="#475569";function Jc(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return"<1M";const a=Math.floor(o/60);if(a<60)return`${a}M`;const l=Math.floor(a/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function pv(t,o=14){const a=String(t||"ESTAÇÃO").trim();if(a.length<=o)return a;const l=a.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],p=Math.max(5,o-d.length-1);return`${a.slice(0,p)}…${d}`}return`${a.slice(0,o-1)}…`}function cm(t,o=Date.now()){const a=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(t==null?void 0:t.health_status)?t.health_status:"NORMAL",l=a==="OFFLINE",d=t!=null&&t.last_seen_at?Date.parse(t.last_seen_at):NaN,p=Number.isFinite(d),h=l&&p?Math.max(0,Math.floor((o-d)/1e3)):null,x=!!(l&&p&&h>=th),y=Fu(t==null?void 0:t.agent_version,"2.3.0"),L=t==null?void 0:t.idle_seconds,M=!l&&!y&&L!==null&&L!==void 0&&Number.isFinite(Number(L)),z=M?Math.max(0,Math.floor(Number(L))):null,O=!!(M&&z>=$y),ee=!!(M&&z>=th),te=Math.max(0,Math.floor(Number((t==null?void 0:t.pending_messages_count)||0))),Z=x?"OFFLINE_24H":a,P=ft[Z]||ft.NORMAL;let U="ONLINE",S="ONLINE";if(a==="CRITICAL")U="CRÍTICO",S="CRÍTICO";else if(a==="WARNING")U="ATENÇÃO",S="ATENÇÃO";else if(l)if(p){const ne=Jc(h);U=`OFFLINE · ${ne}`,S=x?`OFF · ${ne}`:`OFFLINE · ${ne}`}else U="OFFLINE",S="OFFLINE";else O&&(U="ONLINE · OCIOSO",S="OCIOSO");let E=15;return a==="CRITICAL"?E=90:x?E=72:a==="WARNING"?E=58:l?E=34:O&&(E=24),te>0&&(E+=50+Math.min(20,te*4)),{rawHealth:a,visualKey:Z,visual:P,isOnline:!l,isOffline:l,isOffline24h:x,hasValidLastSeen:p,offlineSeconds:h,offlineDurationShort:l&&p?Jc(h):null,hasReliableIdle:M,idleSeconds:z,idleDurationShort:M&&z>=60?Jc(z):null,isOnlineIdle:O,isIdle24h:ee,pendingMessages:te,statusLabel:U,compactStatusLabel:S,priority:E}}function Ty(t,o="ALL",a=Date.now()){if(!o||o==="ALL")return!0;const l=cm(t,a);switch(o){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function Ay(t=[],o=Date.now()){const a={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of t){const d=cm(l,o);a.total+=1,d.isOnline&&(a.online+=1),d.rawHealth==="NORMAL"?a.normal+=1:d.rawHealth==="WARNING"?a.warning+=1:d.rawHealth==="CRITICAL"?a.critical+=1:d.rawHealth==="OFFLINE"&&(a.offline+=1),d.isOffline24h&&(a.offline24h+=1),d.hasReliableIdle&&(a.supportsIdleCount+=1),d.isOnlineIdle&&(a.idle+=1),d.pendingMessages>0&&(a.withMessages+=1,a.totalPendingMessages+=d.pendingMessages)}return a}const Jo="__NO_NEIGHBORHOOD__",My=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],nh={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function uo(t){return ge(String((t==null?void 0:t.neighborhood)||"").trim())}function ns(t){return uo(t)||Jo}function ja(t){return t===Jo?"Sem bairro":t}function rh(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const Ly=ui`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,zy=I.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1;
`,Py=I.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 9px;
  max-width: min(410px, 100%);
  min-width: 0;
  overflow: hidden;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$open:t,$hasFilter:o,theme:a})=>t?a.colors.brandPrimary:o?"rgba(45, 106, 79, 0.34)":a.colors.borderStrong};
  background: ${({$open:t,theme:o})=>t?o.colors.bgSurfaceSubtle:o.colors.bgSurface};
  color: ${({theme:t})=>t.colors.textPrimary};
  font-size: 0.77rem;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
    border-color: ${({$open:t,theme:o})=>t?o.colors.brandPrimary:"rgba(30, 36, 32, 0.28)"};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
    outline-offset: 2px;
  }

  .p-bairro {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 0.72rem;
    font-weight: ${({$hasFilter:t})=>t?700:500};
    color: ${({$hasFilter:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textSecondary};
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
    background: ${({theme:t})=>t.colors.borderSubtle};
    flex-shrink: 0;
  }

  .p-unit {
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textPrimary};
    max-width: 195px;
    overflow: hidden;
    text-overflow: ellipsis;
    flex-shrink: 1;
  }

  .p-cnt {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.69rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textSecondary};
    flex-shrink: 0;
  }

  .p-alert-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({$dotColor:t})=>t||ft.CRITICAL.accent};
    flex-shrink: 0;
  }

  .p-chev {
    display: inline-flex;
    align-items: center;
    color: ${({theme:t})=>t.colors.textSecondary};
    transform: rotate(${({$open:t})=>t?"180deg":"0deg"});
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
`,Oy=I.div`
  display: inline-flex;
  align-items: center;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  background: ${({theme:t})=>t.colors.bgSurface};
  flex-shrink: 0;

  @media (max-width: 1340px) {
    display: none;
  }
  flex-shrink: 0;
`,oh=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 30px;
  border: none;
  background: transparent;
  color: ${({theme:t})=>t.colors.textSecondary};
  cursor: pointer;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:first-child {
    border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    border-radius: 5px 0 0 5px;
  }

  &:last-child {
    border-radius: 0 5px 5px 0;
  }

  &:hover:not(:disabled) {
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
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
`,Fy=I.div`
  position: absolute;
  top: calc(100% + 7px);
  left: 0;
  width: min(448px, calc(100vw - 32px));
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  border-radius: ${({theme:t})=>t.radius.lg};
  box-shadow: ${({theme:t})=>t.shadows.lg};
  z-index: 90;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  pointer-events: auto;
  animation: ${Ly} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Dy=I.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};

  .s-ico {
    color: ${({theme:t})=>t.colors.textSecondary};
    display: inline-flex;
    flex-shrink: 0;
  }

  input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    color: ${({theme:t})=>t.colors.textPrimary};
    font-family: ${({theme:t})=>t.fonts.sans};
    font-size: 0.82rem;

    &::placeholder {
      color: ${({theme:t})=>t.colors.textSecondary};
      opacity: 0.85;
    }
  }
`,By=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 5px;
  border: none;
  background: transparent;
  color: ${({theme:t})=>t.colors.textSecondary};
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
    outline-offset: 2px;
  }
`,Hy=I.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
`,sh=I.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:t,theme:o})=>t?"rgba(45, 106, 79, 0.48)":o.colors.borderSubtle};
  background: ${({$active:t,theme:o})=>t?"rgba(45, 106, 79, 0.11)":o.colors.bgSurface};
  color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.72rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition:
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({$active:t,theme:o})=>t?"rgba(45, 106, 79, 0.15)":o.colors.bgSurfaceHover};
    color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
    outline-offset: 2px;
  }

  .n-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${ft.CRITICAL.accent};
    flex-shrink: 0;
  }

  .n-cnt {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.67rem;
    font-weight: 600;
    color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textSecondary};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:active {
      transform: none;
    }
  }
`,Uy=I.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,Vy=I.div`
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px 5px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  font-size: 0.69rem;
  font-weight: 700;
  color: ${({theme:t})=>t.colors.textSecondary};

  .g-left {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .g-cnt {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
  }
`,Wy=I.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 40px;
  padding: 7px 12px;
  border: none;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({$highlighted:t,$selected:o,theme:a})=>o?"rgba(45, 106, 79, 0.08)":t?a.colors.bgSurfaceHover:a.colors.bgSurface};
  color: ${({theme:t})=>t.colors.textPrimary};
  text-align: left;
  cursor: pointer;
  transition: background 120ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$selected:t,theme:o})=>t?"rgba(45, 106, 79, 0.12)":o.colors.bgSurfaceHover};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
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
    font-weight: ${({$selected:t})=>t?700:600};
    color: ${({$selected:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textPrimary};
    min-width: 0;
  }

  .u-name-txt {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .u-sub {
    font-size: 0.69rem;
    color: ${({theme:t})=>t.colors.textSecondary};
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
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    font-weight: 700;
  }

  .u-stat-crit {
    color: ${ft.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${ft.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${ti};
  }

  .u-pcs {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.71rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
    min-width: 44px;
    text-align: right;
  }

  .u-check {
    width: 14px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: ${({theme:t})=>t.colors.brandPrimary};
  }
`,Gy=I.div`
  padding: 24px 16px;
  text-align: center;
  font-size: 0.79rem;
  color: ${({theme:t})=>t.colors.textSecondary};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  button {
    border: 1px solid ${({theme:t})=>t.colors.borderStrong};
    background: ${({theme:t})=>t.colors.bgSurface};
    color: ${({theme:t})=>t.colors.brandPrimary};
    font-size: 0.75rem;
    font-weight: 600;
    padding: 5px 10px;
    border-radius: 6px;
    cursor: pointer;
    transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

    &:hover {
      background: ${({theme:t})=>t.colors.bgSurfaceHover};
    }

    &:active {
      transform: scale(0.985);
    }

    &:focus-visible {
      outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
      outline-offset: 2px;
    }
  }
`,qy=I.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  font-size: 0.68rem;
  color: ${({theme:t})=>t.colors.textSecondary};
  font-variant-numeric: tabular-nums;
`;function Yy({units:t=[],selectedUnitId:o=null,neighborhoodFilter:a="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var $e,Oe,Se;const[p,h]=k.useState(!1),[x,y]=k.useState(""),[L,M]=k.useState(0),z=k.useRef(null),O=k.useRef(null),ee=k.useMemo(()=>t.find(_=>Number(_.id)===Number(o))||t[0]||null,[t,o]),te=k.useMemo(()=>{var T,V;const _=new Map;for(const b of t){const A=ns(b),xe=_.get(A)||{key:A,label:ja(A),count:0,criticalCount:0,totalMachines:0};xe.count+=1,xe.criticalCount+=Number(((T=b.summary)==null?void 0:T.CRITICAL)||0),xe.totalMachines+=Number(((V=b.summary)==null?void 0:V.total)||0),_.set(A,xe)}return[..._.values()].sort((b,A)=>b.key===Jo?1:A.key===Jo?-1:b.label.localeCompare(A.label,"pt-BR"))},[t]),Z=k.useMemo(()=>a==="ALL"?"ALL":te.some(_=>_.key===a)?a:"ALL",[a,te]),P=k.useMemo(()=>Z==="ALL"?t:t.filter(_=>ns(_)===Z),[t,Z]),U=k.useMemo(()=>{const _=rh(x.trim());return _?P.filter(T=>rh(`${ge(T.name)} ${T.code||""} ${uo(T)} ${nh[T.unit_type]||T.unit_type||""}`).includes(_)):P},[P,x]),S=k.useMemo(()=>{if(!(Z==="ALL"&&!x.trim()&&te.length>1))return[{key:"FLAT",label:null,items:U}];const T=new Map;for(const V of U){const b=ns(V);T.has(b)||T.set(b,{key:b,label:ja(b),items:[]}),T.get(b).items.push(V)}return[...T.values()].sort((V,b)=>V.key===Jo?1:b.key===Jo?-1:V.label.localeCompare(b.label,"pt-BR"))},[U,Z,x,te.length]),E=k.useMemo(()=>S.flatMap(_=>_.items),[S]);k.useEffect(()=>{if(!p)return;const _=T=>{z.current&&!z.current.contains(T.target)&&h(!1)};return document.addEventListener("mousedown",_),()=>document.removeEventListener("mousedown",_)},[p]),k.useEffect(()=>{const _=T=>{var V,b;if((T.ctrlKey||T.metaKey)&&T.key.toLowerCase()==="k"){const A=String(((V=document.activeElement)==null?void 0:V.tagName)||"").toLowerCase();if(!!((b=document.activeElement)!=null&&b.closest('[role="dialog"]'))&&(A==="input"||A==="textarea"||A==="select"))return;T.preventDefault(),h(oe=>!oe)}else T.key==="Escape"&&p&&h(!1)};return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)},[p]),k.useEffect(()=>{if(p){const _=E.findIndex(T=>Number(T.id)===Number(o));M(_>=0?_:0),setTimeout(()=>{var T;return(T=O.current)==null?void 0:T.focus()},20)}else y("")},[p]),k.useEffect(()=>{M(0)},[Z,x]);const ne=_=>{_&&(d&&d(_.id),h(!1))},q=_=>{if(P.length<=1)return;const T=P.findIndex(b=>Number(b.id)===Number(o)),V=T<0?0:(T+_+P.length)%P.length;d&&d(P[V].id)},ie=_=>{if(_.key==="ArrowDown")_.preventDefault(),E.length>0&&M(T=>(T+1)%E.length);else if(_.key==="ArrowUp")_.preventDefault(),E.length>0&&M(T=>(T-1+E.length)%E.length);else if(_.key==="Enter"){_.preventDefault();const T=E[L];T&&ne(T)}else _.key==="Escape"&&(_.preventDefault(),h(!1))},X=Z!=="ALL"?ja(Z):uo(ee)||"Todas",be=ge((ee==null?void 0:ee.name)||"Selecionar unidade"),$=Number((($e=ee==null?void 0:ee.summary)==null?void 0:$e.total)||0),ze=Number(((Oe=ee==null?void 0:ee.summary)==null?void 0:Oe.CRITICAL)||0)>0,Ie=Number(((Se=ee==null?void 0:ee.summary)==null?void 0:Se.OFFLINE_24H)||0)>0,fe=ze?ft.CRITICAL.accent:Ie?ft.OFFLINE_24H.accent:null,K=P.findIndex(_=>Number(_.id)===Number(o)),Le=Z==="ALL"?"todas as unidades":`bairro ${ja(Z)}`;return s.jsxs(zy,{ref:z,"data-unit-picker":"root",children:[s.jsxs(Py,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:Z!=="ALL",$dotColor:fe,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${be} · ${X} (${$} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h(_=>!_),children:[s.jsxs("span",{className:"p-bairro",children:[s.jsx(ju,{size:12}),s.jsx("span",{children:X})]}),s.jsx("span",{className:"p-sep","aria-hidden":"true"}),s.jsx("span",{className:"p-unit",children:be}),s.jsx("span",{className:"p-cnt",children:$}),fe&&s.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),s.jsx("span",{className:"p-chev","aria-hidden":"true",children:s.jsx(Ba,{size:13})})]}),P.length>1&&s.jsxs(Oy,{"aria-label":"Alternar rapidamente entre unidades",children:[s.jsx(oh,{type:"button","data-unit-picker":"prev",onClick:()=>q(-1),title:`Unidade anterior em ${Le} (${K>=0?`${K+1}/${P.length}`:P.length})`,"aria-label":`Unidade anterior em ${Le}`,children:s.jsx(Wu,{size:13})}),s.jsx(oh,{type:"button","data-unit-picker":"next",onClick:()=>q(1),title:`Próxima unidade em ${Le} (${K>=0?`${K+1}/${P.length}`:P.length})`,"aria-label":`Próxima unidade em ${Le}`,children:s.jsx(ku,{size:13})})]}),p&&s.jsxs(Fy,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[s.jsxs(Dy,{children:[s.jsx("span",{className:"s-ico","aria-hidden":"true",children:s.jsx(sm,{size:14})}),s.jsx("input",{ref:O,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:x,onChange:_=>y(_.target.value),onKeyDown:ie}),x&&s.jsx(By,{type:"button",onClick:()=>y(""),title:"Limpar busca","aria-label":"Limpar busca",children:s.jsx(Zs,{size:13})})]}),s.jsxs(Hy,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[s.jsxs(sh,{type:"button",role:"tab","aria-selected":Z==="ALL","data-neighborhood-chip":"ALL",$active:Z==="ALL",onClick:()=>l&&l("ALL"),children:[s.jsx("span",{children:"Todos"}),s.jsx("span",{className:"n-cnt",children:t.length})]}),te.map(_=>{const T=Z===_.key;return s.jsxs(sh,{type:"button",role:"tab","aria-selected":T,"data-neighborhood-chip":_.key,$active:T,onClick:()=>l&&l(T?"ALL":_.key),title:`${_.label}: ${_.count} ${_.count===1?"unidade":"unidades"} (${_.totalMachines} PCs)`,children:[_.criticalCount>0&&s.jsx("span",{className:"n-dot","aria-hidden":"true"}),s.jsx("span",{children:_.label}),s.jsx("span",{className:"n-cnt",children:_.count})]},_.key)})]}),s.jsx(Uy,{role:"listbox","aria-label":"Lista de unidades de saúde",children:E.length===0?s.jsxs(Gy,{children:[s.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),s.jsx("button",{type:"button",onClick:()=>{y(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):S.map(_=>s.jsxs(Pt.Fragment,{children:[_.label&&s.jsxs(Vy,{children:[s.jsxs("span",{className:"g-left",children:[s.jsx(ju,{size:11}),s.jsx("span",{children:_.label})]}),s.jsxs("span",{className:"g-cnt",children:[_.items.length," ",_.items.length===1?"unidade":"unidades"]})]}),_.items.map(T=>{var Me,jt,at,mt;const V=E.findIndex(yt=>Number(yt.id)===Number(T.id)),b=Number(T.id)===Number(o),A=V===L,xe=ge(T.name),oe=uo(T),ke=nh[T.unit_type]||T.unit_type||"USF",le=Number(((Me=T.summary)==null?void 0:Me.total)||0),ae=Number(((jt=T.summary)==null?void 0:jt.CRITICAL)||0),pe=Number(((at=T.summary)==null?void 0:at.OFFLINE_24H)||0),se=Number(((mt=T.summary)==null?void 0:mt.pending_messages)||0);return s.jsxs(Wy,{type:"button",role:"option","aria-selected":b,"data-unit-option":T.id,$selected:b,$highlighted:A,onMouseEnter:()=>M(V),onClick:()=>ne(T),children:[s.jsxs("div",{className:"u-main",children:[s.jsx("div",{className:"u-title",children:s.jsx("span",{className:"u-name-txt",children:xe})}),s.jsxs("div",{className:"u-sub",children:[s.jsx("span",{children:ke}),T.code&&s.jsxs("span",{children:["· ",T.code]}),!_.label&&oe&&s.jsxs("span",{children:["· ",oe]})]})]}),s.jsxs("div",{className:"u-right",children:[ae>0&&s.jsxs("span",{className:"u-stat u-stat-crit",title:`${ae} em estado crítico`,children:["● ",ae]}),pe>0&&s.jsxs("span",{className:"u-stat u-stat-off24",title:`${pe} offline há mais de 24h`,children:[s.jsx(ts,{size:10}),pe]}),se>0&&s.jsxs("span",{className:"u-stat u-stat-msg",title:`${se} mensagem(ns) pendente(s)`,children:[s.jsx(ei,{size:10}),se]}),s.jsxs("span",{className:"u-pcs",children:[le," ",le===1?"PC":"PCs"]}),s.jsx("span",{className:"u-check","aria-hidden":"true",children:b&&s.jsx(or,{size:13,strokeWidth:2.4})})]})]},T.id)})]},_.key))}),s.jsxs(qy,{children:[s.jsxs("span",{children:[E.length," de ",t.length," ",t.length===1?"unidade":"unidades"," · ",te.length," ",te.length===1?"bairro":"bairros"]}),s.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Ky=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Zc=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Qy=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function ih(t,o="SETOR"){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function ah(t,o=""){const a=String((t==null?void 0:t.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(a))return a;const l=`${(t==null?void 0:t.code)||""} ${(t==null?void 0:t.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(t==null?void 0:t.id)===8?"TI":String(o||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(t==null?void 0:t.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(t==null?void 0:t.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(t==null?void 0:t.id)===3?"FARM":"ADM"}const Xy=I.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,Jy=I.div`
  width: 100%;
  max-width: 560px;
  max-height: 90vh;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  box-shadow: ${({theme:t})=>t.shadows.lg};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font-family: ${({theme:t})=>t.fonts.sans};
`,Zy=I.div`
  padding: 16px 20px 12px;
  border-bottom: 1px solid #e4e8e3;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;

  .m-kicker {
    font-family: ${({theme:t})=>t.fonts.mono};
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
`,eb=I.button`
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
`,lh=I.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,Go=I.button`
  padding: 7px 12px;
  border: 1px solid ${({$active:t,$danger:o})=>t?o?"#DC2626":"#52796B":"transparent"};
  border-bottom: none;
  border-radius: 6px 6px 0 0;
  background: ${({$active:t})=>t?"#FFFFFF":"transparent"};
  color: ${({$active:t,$danger:o})=>o?"#DC2626":t?"#242925":"#737B75"};
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  margin-bottom: -1px;

  &:hover {
    color: ${({$danger:t})=>t?"#B91C1C":"#242925"};
  }
`,tb=I.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,qo=I.div`
  display: grid;
  grid-template-columns: ${({$cols:t})=>t||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,nn=I.div`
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
    font-family: ${({theme:t})=>t.fonts.sans};
    font-size: 0.78rem;
    outline: none;

    &:focus {
      border-color: #52796b;
      box-shadow: 0 0 0 2px rgba(82, 121, 107, 0.14);
    }
  }
`,nb=I.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,rb=I.button`
  padding: 8px 6px;
  border-radius: 7px;
  border: 1px solid ${({$selected:t})=>t?"#52796B":"#E4E8E3"};
  background: ${({$selected:t})=>t?"rgba(82, 121, 107, 0.10)":"#F8FAF8"};
  cursor: pointer;
  text-align: left;
  transition: all 0.14s ease;

  &:hover {
    border-color: #52796b;
  }

  .t-code {
    font-family: ${({theme:t})=>t.fonts.mono};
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
`,eu=I.label`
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
`,ob=I.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,sb=I.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,qs=I.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
`,ib=I.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,ch=I.button`
  height: 36px;
  padding: 0 16px;
  border-radius: 7px;
  font-family: ${({theme:t})=>t.fonts.sans};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${({$variant:t,theme:o})=>t==="primary"?o.colors.brandPrimary:t==="danger"?o.colors.status.CRITICAL:o.colors.borderStrong};
  background: ${({$variant:t,theme:o})=>t==="primary"?o.colors.brandPrimary:t==="danger"?o.colors.status.CRITICAL:o.colors.bgSurface};
  color: ${({$variant:t,theme:o})=>t==="primary"||t==="danger"?"#FFFFFF":o.colors.textPrimary};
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
`;function ab({isOpen:t,initialMode:o="CREATE_UNIT",units:a=[],activeUnit:l=null,targetSector:d=null,machines:p=[],onClose:h,onCreateUnit:x,onUpdateUnit:y,onDeleteUnit:L,onCreateSector:M,onUpdateSector:z,onDeleteSector:O,onApplyCorporateTemplate:ee=null,onReorganizeUnitLayout:te=null,defaultFloorLevel:Z=1}){var En;const[P,U]=k.useState(o),[S,E]=k.useState(!1),[ne,q]=k.useState(""),[ie,X]=k.useState(""),[be,$]=k.useState(""),[ze,Ie]=k.useState(!1),[fe,K]=k.useState("USF"),[Le,$e]=k.useState(""),[Oe,Se]=k.useState(""),[_,T]=k.useState(!0),[V,b]=k.useState(""),A=k.useMemo(()=>{const H=new Set(My);for(const Ue of a){const $t=uo(Ue);$t&&H.add($t)}return[...H].sort((Ue,$t)=>Ue.localeCompare($t,"pt-BR"))},[a]),[xe,oe]=k.useState(""),[ke,le]=k.useState(""),[ae,pe]=k.useState(!1),[se,Me]=k.useState("CONS"),[jt,at]=k.useState(1),[mt,yt]=k.useState(!0),[gt,bt]=k.useState(!0),[Mn,un]=k.useState(!1),[Ot,It]=k.useState(""),[Ft,dn]=k.useState(""),[tt,Vt]=k.useState("9"),[Q,fn]=k.useState("5"),[Qt,Sn]=k.useState(""),ct=k.useMemo(()=>a.filter(H=>Number(H.id)!==Number(l==null?void 0:l.id)),[a,l]),et=k.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(H=>Number(H.id)!==Number(d==null?void 0:d.id)),[l,d]),pt=k.useMemo(()=>d?p.filter(H=>Number(H.sector_id)===Number(d.id)).length:0,[p,d]),pn=Number(((En=l==null?void 0:l.summary)==null?void 0:En.total)??p.length??0),hn=l==null?void 0:l.id,vt=d==null?void 0:d.id;if(k.useEffect(()=>{var H,Ue;t&&(U(o),q(""),E(!1),o==="CREATE_UNIT"?(X(""),$(""),Ie(!1),K("USF"),$e(""),Se(""),T(!0)):o==="EDIT_UNIT"&&l?(X(ge(l.name||"")),$(l.code||""),Ie(!0),K(l.unit_type||"USF"),$e(uo(l)),Se(ge(l.address||""))):o==="DELETE_UNIT"?b((H=ct[0])!=null&&H.id?String(ct[0].id):""):o==="CREATE_SECTOR"?(oe(""),le(""),pe(!1),Me((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),at(Math.max(1,Number(Z||1))),yt(!0),bt(!0),un(!1),It(""),dn(""),Vt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),fn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):o==="EDIT_SECTOR"&&d?(oe(ge(d.name||"")),le(d.code||""),pe(!0),Me(ah(d,l==null?void 0:l.unit_type)),at(Math.max(1,Number(d.floor_level||1))),yt(!1),un(!1),It(String(d.bounds_x??0)),dn(String(d.bounds_z??0)),Vt(String(d.width_3d??9)),fn(String(d.depth_3d??5))):o==="DELETE_SECTOR"&&Sn((Ue=et[0])!=null&&Ue.id?String(et[0].id):""))},[t,o,hn,vt]),!t)return null;const Wt=H=>{var Ue,$t;q(""),U(H),H==="CREATE_UNIT"?(X(""),$(""),Ie(!1),K("USF"),$e(""),Se(""),T(!0)):H==="EDIT_UNIT"&&l?(X(ge(l.name||"")),$(l.code||""),Ie(!0),K(l.unit_type||"USF"),$e(uo(l)),Se(ge(l.address||""))):H==="DELETE_UNIT"?b((Ue=ct[0])!=null&&Ue.id?String(ct[0].id):""):H==="CREATE_SECTOR"?(oe(""),le(""),pe(!1),Me((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),at(Math.max(1,Number(Z||1))),yt(!0),bt(!0),un(!1),It(""),dn(""),Vt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),fn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):H==="EDIT_SECTOR"&&d?(oe(ge(d.name||"")),le(d.code||""),pe(!0),Me(ah(d,l==null?void 0:l.unit_type)),at(Math.max(1,Number(d.floor_level||1))),yt(!1),un(!1),It(String(d.bounds_x??0)),dn(String(d.bounds_z??0)),Vt(String(d.width_3d??9)),fn(String(d.depth_3d??5))):H==="DELETE_SECTOR"&&Sn(($t=et[0])!=null&&$t.id?String(et[0].id):"")},kn=async H=>{H.preventDefault(),q(""),E(!0);try{P==="CREATE_UNIT"?await x({name:ie,code:be,unit_type:fe,neighborhood:Le,address:Oe,create_default_sectors:_,corporate_template:fe==="SEDE"?_:!1}):P==="EDIT_UNIT"&&l?await y(l.id,{name:ie,code:be,unit_type:fe,neighborhood:Le,address:Oe}):P==="DELETE_UNIT"&&l?await L(l.id,{target_unit_id:V?Number(V):void 0}):P==="CREATE_SECTOR"&&l?await M(l.id,{name:xe,code:ke,room_theme:se,floor_level:Number(jt||1),auto_size:gt,...gt?{}:{width_3d:Number(tt||9),depth_3d:Number(Q||5)},...mt?{}:{bounds_x:Ot===""?void 0:Number(Ot),bounds_z:Ft===""?void 0:Number(Ft)}}):P==="EDIT_SECTOR"&&d?await z(d.id,{name:xe,code:ke,room_theme:se,floor_level:Number(jt||1),width_3d:Number(tt||9),depth_3d:Number(Q||5),bounds_x:Ot===""?void 0:Number(Ot),bounds_z:Ft===""?void 0:Number(Ft)}):P==="DELETE_SECTOR"&&d&&await O(d.id,{target_sector_id:Qt?Number(Qt):void 0}),h()}catch(Ue){q((Ue==null?void 0:Ue.message)||"Não foi possível concluir a operação.")}finally{E(!1)}},Dt=P==="EDIT_SECTOR"||P==="DELETE_SECTOR",Ln={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${ge((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${ge((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${ge((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${ge((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${ge((d==null?void 0:d.name)||"")}`}[P];return s.jsx(Xy,{onClick:()=>!S&&h(),children:s.jsxs(Jy,{onClick:H=>H.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsxs(Zy,{children:[s.jsxs("div",{children:[s.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?ge(l.code):"RMM"]}),s.jsx("div",{className:"m-title",children:Ln})]}),s.jsx(eb,{type:"button",onClick:()=>!S&&h(),title:"Fechar",children:"✕"})]}),Dt?s.jsxs(lh,{children:[s.jsx(Go,{type:"button",$active:P==="EDIT_SECTOR",onClick:()=>Wt("EDIT_SECTOR"),children:"Editar Setor"}),s.jsx(Go,{type:"button",$danger:!0,$active:P==="DELETE_SECTOR",onClick:()=>Wt("DELETE_SECTOR"),children:"Excluir Setor"})]}):s.jsxs(lh,{children:[s.jsx(Go,{type:"button",$active:P==="CREATE_UNIT",onClick:()=>Wt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&s.jsxs(s.Fragment,{children:[s.jsx(Go,{type:"button",$active:P==="CREATE_SECTOR",onClick:()=>Wt("CREATE_SECTOR"),children:"+ Novo Setor"}),s.jsx(Go,{type:"button",$active:P==="EDIT_UNIT",onClick:()=>Wt("EDIT_UNIT"),children:"Editar Unidade"}),s.jsx(Go,{type:"button",$danger:!0,$active:P==="DELETE_UNIT",onClick:()=>Wt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),s.jsxs(tb,{onSubmit:kn,children:[ne&&s.jsx(qs,{$tone:"danger",children:ne}),(P==="CREATE_UNIT"||P==="EDIT_UNIT")&&s.jsxs(s.Fragment,{children:[s.jsxs(qo,{$cols:"2fr 1fr",children:[s.jsxs(nn,{children:[s.jsx("label",{children:"Nome da Unidade de Saúde *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:ie,onChange:H=>{const Ue=H.target.value;X(Ue),!ze&&P==="CREATE_UNIT"&&$(ih(Ue,"UNI"))}})]}),s.jsxs(nn,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única"})]}),s.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:be,onChange:H=>{Ie(!0),$(H.target.value.toUpperCase())}})]})]}),s.jsxs(qo,{$cols:"1fr 1fr",children:[s.jsxs(nn,{children:[s.jsx("label",{children:"Tipo de Estabelecimento"}),s.jsx("select",{value:fe,onChange:H=>K(H.target.value),children:Ky.map(H=>s.jsx("option",{value:H.value,children:H.label},H.value))})]}),s.jsxs(nn,{children:[s.jsxs("label",{children:["Bairro / Distrito",s.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),s.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:Le,onChange:H=>$e(H.target.value)}),s.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:A.map(H=>s.jsx("option",{value:H},H))})]})]}),s.jsxs(nn,{children:[s.jsx("label",{children:"Endereço / Referência"}),s.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Oe,onChange:H=>Se(H.target.value)})]}),P==="CREATE_UNIT"&&s.jsxs(eu,{children:[s.jsx("input",{type:"checkbox",checked:_,onChange:H=>T(H.target.checked)}),s.jsx("span",{children:fe==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),P==="EDIT_UNIT"&&l&&ee&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",s.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),s.jsx("button",{type:"button",disabled:S,onClick:async()=>{E(!0),q("");try{await ee(l.id),h()}catch(H){q((H==null?void 0:H.message)||"Falha ao aplicar planta empresarial.")}finally{E(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),P==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&te&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),s.jsx("button",{type:"button",disabled:S,"data-modal-reorganize":"true",onClick:async()=>{E(!0),q("");try{await te(l.id),h()}catch(H){q((H==null?void 0:H.message)||"Falha ao reorganizar corredores da planta.")}finally{E(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),P==="DELETE_UNIT"&&l&&s.jsxs(s.Fragment,{children:[ct.length===0?s.jsxs(qs,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",s.jsx("strong",{children:ge(l.name)}),"."]}):s.jsxs(qs,{$tone:"warning",children:["A unidade ",s.jsx("strong",{children:ge(l.name)})," possui"," ",s.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",s.jsxs("strong",{children:[pn," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),ct.length>0&&pn>0&&s.jsxs(nn,{children:[s.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),s.jsx("select",{value:V,onChange:H=>b(H.target.value),required:!0,children:ct.map(H=>s.jsxs("option",{value:H.id,children:["[",H.code,"] ",ge(H.name)]},H.id))})]})]}),(P==="CREATE_SECTOR"||P==="EDIT_SECTOR")&&s.jsxs(s.Fragment,{children:[s.jsxs(qo,{$cols:"2fr 1fr",children:[s.jsxs(nn,{children:[s.jsx("label",{children:"Nome do Setor *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:xe,onChange:H=>{const Ue=H.target.value;oe(Ue),!ae&&P==="CREATE_SECTOR"&&le(ih(Ue,"SETOR"))}})]}),s.jsxs(nn,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única na unidade"})]}),s.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:ke,onChange:H=>{pe(!0),le(H.target.value.toUpperCase())}})]})]}),s.jsx(qo,{$cols:"1fr",children:s.jsxs(nn,{children:[s.jsxs("label",{children:["Pavimento (Andar)",s.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),s.jsx("select",{value:jt,onChange:H=>at(Number(H.target.value)),children:Qy.map(H=>s.jsx("option",{value:H.value,children:H.label},H.value))})]})}),s.jsxs(nn,{children:[s.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",s.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),s.jsx(nb,{children:((l==null?void 0:l.unit_type)==="SEDE"?Zc:[...Zc.filter(H=>H.group==="CLINIC"),...Zc.filter(H=>H.group==="CORP")]).map(H=>s.jsxs(rb,{type:"button",$selected:se===H.value,onClick:()=>Me(H.value),children:[s.jsx("div",{className:"t-code",children:H.value}),s.jsx("div",{className:"t-name",children:H.label}),s.jsx("div",{className:"t-desc",children:H.desc})]},H.value))})]}),s.jsx(sb,{type:"button",onClick:()=>un(H=>!H),children:Mn?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Mn&&s.jsxs(ob,{children:[P==="CREATE_SECTOR"&&s.jsxs(eu,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:mt,onChange:H=>yt(H.target.checked)}),s.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),P==="CREATE_SECTOR"&&s.jsxs(eu,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:gt,onChange:H=>bt(H.target.checked)}),s.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),s.jsxs(qo,{$cols:"repeat(2, 1fr)",children:[s.jsxs(nn,{children:[s.jsx("label",{children:"Largura da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:tt,disabled:P==="CREATE_SECTOR"&&gt,onChange:H=>Vt(H.target.value)})]}),s.jsxs(nn,{children:[s.jsx("label",{children:"Profundidade da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:Q,disabled:P==="CREATE_SECTOR"&&gt,onChange:H=>fn(H.target.value)})]})]}),(!mt||P==="EDIT_SECTOR")&&s.jsxs(qo,{$cols:"repeat(2, 1fr)",children:[s.jsxs(nn,{children:[s.jsx("label",{children:"Posição X Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:Ot,placeholder:"-4.5, 4.5, 13.5...",onChange:H=>It(H.target.value)})]}),s.jsxs(nn,{children:[s.jsx("label",{children:"Posição Z Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:Ft,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:H=>dn(H.target.value)})]})]})]})]}),P==="DELETE_SECTOR"&&d&&s.jsxs(s.Fragment,{children:[et.length===0&&pt>0?s.jsxs(qs,{$tone:"danger",children:["O setor ",s.jsx("strong",{children:ge(d.name)})," é o único setor desta unidade e contém ",s.jsxs("strong",{children:[pt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):s.jsxs(qs,{$tone:"warning",children:["Confirma a exclusão do setor"," ",s.jsx("strong",{children:ge(d.name)})," (",d.code,") da unidade ",s.jsx("strong",{children:ge((l==null?void 0:l.name)||"")}),"?",pt>0?` Os ${pt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),et.length>0&&pt>0&&s.jsxs(nn,{children:[s.jsx("label",{children:"Transferir computadores deste setor para:"}),s.jsx("select",{value:Qt,onChange:H=>Sn(H.target.value),required:!0,children:et.map(H=>s.jsxs("option",{value:H.id,children:["[",H.code,"] ",ge(H.name)]},H.id))})]})]}),s.jsxs(ib,{children:[s.jsx(ch,{type:"button",onClick:()=>!S&&h(),disabled:S,children:"Cancelar"}),s.jsx(ch,{type:"submit",$variant:P==="DELETE_UNIT"||P==="DELETE_SECTOR"?"danger":"primary",disabled:S||P==="DELETE_UNIT"&&ct.length===0||P==="DELETE_SECTOR"&&et.length===0&&pt>0,children:S?"Processando...":P==="CREATE_UNIT"?"Criar Unidade":P==="EDIT_UNIT"?"Salvar Unidade":P==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":P==="CREATE_SECTOR"?"Criar Setor 3D":P==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Ca=.38,uh=.35,um=1.24,lb=.18,cb=3.25;function qn(t){const o=Math.round(Number((t==null?void 0:t.floor_level)||1));return!Number.isFinite(o)||o<1?1:Math.min(5,o)}function dm(t=1){return(Math.max(1,Math.round(Number(t||1))||1)-1)*cb}function Yo(t=[]){const o=new Set;for(const a of t)o.add(qn(a));return o.size===0?[1]:Array.from(o).sort((a,l)=>a-l)}function fm(t){const o=Number(t.bounds_x||0),a=Number(t.bounds_z||0),l=Number(t.width_3d||9),d=Number(t.depth_3d||5),p=l/2,h=d/2,x=qn(t);return{id:Number(t.id),name:t.name||t.code||`Setor ${t.id}`,roomTheme:String(t.room_theme||"").trim().toUpperCase(),floorLevel:x,floorY:dm(x),bx:o,bz:a,w:l,d,hw:p,hd:h,x0:o-p,x1:o+p,z0:a-h,z1:a+h}}function ni(t,o,a,l){return Math.min(o,l)-Math.max(t,a)}function tu(t,o,a=[]){const l=a.map(([h,x])=>[Math.max(t,h),Math.min(o,x)]).filter(([h,x])=>x-h>.04).sort((h,x)=>h[0]-x[0]),d=[];let p=t;for(const[h,x]of l)h-p>.04&&d.push([p,h]),p=Math.max(p,x);return o-p>.04&&d.push([p,o]),d}function pm(t=[],o=1){var U;if(!t.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const a=t.map(fm),l=((U=a[0])==null?void 0:U.floorLevel)||Number(o||1),d=new Map;for(const S of a){let E=!1,ne=!1,q=!1,ie=!1;for(const X of a)X.id!==S.id&&(ni(S.x0,S.x1,X.x0,X.x1)>uh&&(Math.abs(X.z1-S.z0)<Ca&&(E=!0),Math.abs(X.z0-S.z1)<Ca&&(ne=!0)),ni(S.z0,S.z1,X.z0,X.z1)>uh&&(Math.abs(X.x1-S.x0)<Ca&&(q=!0),Math.abs(X.x0-S.x1)<Ca&&(ie=!0)));d.set(S.id,{north:E,south:ne,west:q,east:ie})}const p=[...a].sort((S,E)=>S.bz-E.bz||S.bx-E.bx),h=[];for(const S of p){let E=h.find(ne=>Math.abs(ne.bz-S.bz)<.45);E||(E={bz:S.bz,z0:S.z0,z1:S.z1,x0:S.x0,x1:S.x1,boxes:[]},h.push(E)),E.boxes.push(S),E.z0=Math.min(E.z0,S.z0),E.z1=Math.max(E.z1,S.z1),E.x0=Math.min(E.x0,S.x0),E.x1=Math.max(E.x1,S.x1)}h.sort((S,E)=>S.z0-E.z0);const x=a.reduce((S,E)=>Math.min(S,E.x0),1/0),y=[];for(let S=0;S<h.length-1;S+=1){const E=h[S],ne=h[S+1],q=ne.z0-E.z1;q>=.8&&y.push({kind:"horizontal",x0:Math.min(E.x0,ne.x0),x1:Math.max(E.x1,ne.x1),z0:E.z1,z1:ne.z0,width:q,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const L=y.length>0?Math.min(2.8,Math.max(1.8,y[0].width)):a.some(S=>S.w>=10)?2.2:2;if(h.length>=2)for(let S=0;S<h.length;S+=1){const E=h[S];if(y.some(X=>Math.abs(E.z0-X.z1)<.55||Math.abs(E.z1-X.z0)<.55))continue;const q=S>0&&Math.abs(E.z0-h[S-1].z1)<.55,ie=S<h.length-1&&Math.abs(h[S+1].z0-E.z1)<.55;q&&!ie?y.push({kind:"horizontal",x0:Math.min(x,E.x0),x1:E.x1,z0:E.z1,z1:E.z1+L,width:L,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):ie&&!q&&y.push({kind:"horizontal",x0:Math.min(x,E.x0),x1:E.x1,z0:E.z0-L,z1:E.z0,width:L,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}y.sort((S,E)=>S.z0-E.z0),y.forEach((S,E)=>{S.index=E,y.length===1?S.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":S.label=l>1?`Corredor ${E+1} (${l}º Andar)`:`Corredor ${E+1}`});const M=a.some(S=>{const E=d.get(S.id);return(E==null?void 0:E.north)&&(E==null?void 0:E.south)}),z=[];if(y.length>=2||y.length>=1&&M){const S=Math.min(2.5,Math.max(2,L));for(const q of y)q.x0=Math.min(q.x0,x);let E=Math.min(...y.map(q=>q.z0)),ne=Math.max(...y.map(q=>q.z1));if(M)for(const q of a){const ie=d.get(q.id);ie!=null&&ie.north&&(ie!=null&&ie.south)&&(E=Math.min(E,q.z0),ne=Math.max(ne,q.z1))}z.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:x-S,x1:x,z0:E,z1:ne,width:S})}const O=[...y,...z],ee=[],te=new Map;for(const S of a){const E=d.get(S.id)||{north:!1,south:!1,west:!1};let ne=null;for(const q of y)if(!(ni(S.x0,S.x1,q.x0,q.x1)<.5)){if(!E.south){const ie=Math.abs(S.z1-q.z0);ie<.6&&(!ne||ie<ne.distance)&&(ne={distance:ie,side:"north",wallSide:"south",x:(S.x0+S.x1)/2,z:S.z1,corridorIndex:q.index})}if(!E.north){const ie=Math.abs(S.z0-q.z1);ie<.6&&(!ne||ie<ne.distance)&&(ne={distance:ie,side:"south",wallSide:"north",x:(S.x0+S.x1)/2,z:S.z0,corridorIndex:q.index})}}if(!ne&&!E.west&&z.length>0){const q=z[0];Math.abs(S.x0-q.x1)<.6&&ni(S.z0,S.z1,q.z0,q.z1)>um&&(ne={distance:Math.abs(S.x0-q.x1),side:"east",wallSide:"west",x:S.x0,z:(S.z0+S.z1)/2,corridorIndex:-1})}if(ne){const q={id:S.id,x:ne.x,z:ne.z,side:ne.side,wallSide:ne.wallSide,corridorIndex:ne.corridorIndex};ee.push(q),te.set(S.id,q)}}let Z=!1,P="";if(M)Z=!0,P="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(a.length>=2&&ee.length<a.length)Z=!0,P="Algumas salas estão sem acesso direto a um corredor.";else if(a.length>=4)for(const S of y){const E=ee.filter(q=>q.corridorIndex===S.index&&q.wallSide==="south").length,ne=ee.filter(q=>q.corridorIndex===S.index&&q.wallSide==="north").length;if(Math.abs(E-ne)>=2){Z=!0,P="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:a,neighborsBySector:d,horizontalBands:y,transversalBands:z,corridorBands:O,doors:ee,doorBySector:te,hasLayoutWarning:Z,layoutWarningReason:P}}function hv(t=[],o=null,a=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),p=t.filter($=>qn($)===d),h=p.length>0?p:t,x=dm(d),y=pm(h,d),{boxes:L,horizontalBands:M,transversalBands:z,corridorBands:O,doors:ee,doorBySector:te}=y,Z=[],P=new Map,U=lb/2,S=um/2,E=($,ze,Ie,fe)=>{ze-$>.04&&fe-Ie>.04&&Z.push({minX:$,maxX:ze,minZ:Ie,maxZ:fe})};for(const $ of L){const ze=te.get($.id)||null,Ie=(ze==null?void 0:ze.wallSide)||null,fe=Ie==="south",K=Ie==="north",Le=Ie==="west";if(K){const V=ze.x;E($.x0,V-S,$.z0-U,$.z0+U),E(V+S,$.x1,$.z0-U,$.z0+U)}else E($.x0,$.x1,$.z0-U,$.z0+U);if(fe){const V=ze.x;E($.x0,V-S,$.z1-U,$.z1+U),E(V+S,$.x1,$.z1-U,$.z1+U)}else E($.x0,$.x1,$.z1-U,$.z1+U);if(Le){const V=ze.z;E($.x0-U,$.x0+U,$.z0,V-S),E($.x0-U,$.x0+U,V+S,$.z1)}else E($.x0-U,$.x0+U,$.z0,$.z1);E($.x1-U,$.x1+U,$.z0,$.z1);const $e=$.roomTheme==="MEET";let Oe=$.bx,Se=$.bz,_=$.bx,T=$.bz;Le?(Oe=$.x0+Math.min(1.02,$.w*.2),Se=$.bz,_=$.bx+$.w*.25,T=$.bz):K?(Oe=ze?ze.x:$.bx,Se=$.z0+Math.min(1.02,$.d*.22),_=$e?$.bx:Oe,T=$.bz+$.d*.28):(Oe=ze?ze.x:$.bx,Se=$.z1-Math.min(1.02,$.d*.22),_=$e?$.bx:Oe,T=$.bz-$.d*.28),P.set($.id,{sectorId:$.id,name:$.name,floorLevel:$.floorLevel,floorY:$.floorY,doorWallSide:Ie,entry:[Oe,$.floorY+1.62,Se],lookAt:[_,$.floorY+1.32,T],box:$})}const ne=z[0]||null;for(const $ of M){!!ne&&Math.abs($.x0-ne.x1)<.45&&ni($.z0,$.z1,ne.z0,ne.z1)>.6||E($.x0-U,$.x0+U,$.z0,$.z1),E($.x1-U,$.x1+U,$.z0,$.z1);const Ie=L.filter(K=>Math.abs(K.z1-$.z0)<.45).map(K=>[K.x0,K.x1]);for(const[K,Le]of tu($.x0,$.x1,Ie))E(K,Le,$.z0-U,$.z0+U);const fe=L.filter(K=>Math.abs(K.z0-$.z1)<.45).map(K=>[K.x0,K.x1]);for(const[K,Le]of tu($.x0,$.x1,fe))E(K,Le,$.z1-U,$.z1+U)}for(const $ of z){E($.x0-U,$.x0+U,$.z0,$.z1),E($.x0,$.x1,$.z0-U,$.z0+U),E($.x0,$.x1,$.z1-U,$.z1+U);const ze=[...M.filter(Ie=>Math.abs(Ie.x0-$.x1)<.45).map(Ie=>[Ie.z0,Ie.z1]),...L.filter(Ie=>Math.abs(Ie.x0-$.x1)<.45).map(Ie=>[Ie.z0,Ie.z1])];for(const[Ie,fe]of tu($.z0,$.z1,ze))E($.x1-U,$.x1+U,Ie,fe)}let q=1/0,ie=-1/0,X=1/0,be=-1/0;for(const $ of L)q=Math.min(q,$.x0),ie=Math.max(ie,$.x1),X=Math.min(X,$.z0),be=Math.max(be,$.z1);for(const $ of O)q=Math.min(q,$.x0),ie=Math.max(ie,$.x1),X=Math.min(X,$.z0),be=Math.max(be,$.z1);return Number.isFinite(q)||(q=-9,ie=9,X=-6,be=6),{floorLevel:d,baseY:x,topology:y,horizontalBands:M,transversalBands:z,corridorBands:O,doors:ee,wallColliders:Z,roomEntries:P,roomBoxes:L,walkBounds:{minX:q+.32,maxX:ie-.32,minZ:X+.32,maxZ:be-.32}}}function mv(t,o,a=[],l=[],d=null){const p=d!=null?a.filter(h=>qn(h)===Number(d)):a;for(const h of p){const x=fm(h);if(t>=x.x0&&t<=x.x1&&o>=x.z0&&o<=x.z1)return{type:"SECTOR",sectorId:x.id,name:x.name,floorLevel:x.floorLevel}}for(const h of l)if(t>=h.x0&&t<=h.x1&&o>=h.z0&&o<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const ub=k.lazy(()=>po(()=>import("./DigitalTwin3D-BKSPq098.js"),__vite__mapDeps([0,1])).then(t=>({default:t.DigitalTwin3D}))),db=k.lazy(()=>po(()=>import("./ModelShowcase-DN82qBJ6.js"),__vite__mapDeps([2,1]))),fb=k.lazy(()=>po(()=>import("./InventoryView-Demy1uwW.js"),[]).then(t=>({default:t.InventoryView}))),pb=k.lazy(()=>po(()=>import("./MonitoringAuditView-C80zjO89.js"),[]).then(t=>({default:t.MonitoringAuditView}))),hb=k.lazy(()=>po(()=>import("./SettingsView-Dq7Hkw2k.js"),[]).then(t=>({default:t.SettingsView}))),mb=k.lazy(()=>po(()=>import("./NetworkOverviewView-59cB403w.js"),[]).then(t=>({default:t.NetworkOverviewView}))),gb=k.lazy(()=>po(()=>import("./MessagesInboxView-C3BkPums.js"),[])),xb={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function hm(t){return String(t||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function yb(t){const o=hm(t).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const bb=I.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,vb=I.header`
  position: relative;
  z-index: 30;
  pointer-events: auto;
  height: 54px;
  flex-shrink: 0;
  background: ${({theme:t})=>t.colors.bgSurface};
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`,wb=I.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  flex-shrink: 0;
`,Ko=I.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:t,theme:o})=>t?o.colors.borderSubtle:"transparent"};
  background: ${({$active:t,theme:o})=>t?o.colors.bgSurface:"transparent"};
  box-shadow: ${({$active:t,theme:o})=>t?o.shadows.sm:"none"};
  color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textPrimary};
  }

  .m-badge {
    font-family: ${({theme:t})=>t.fonts.mono};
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
`,Sb=I.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:t})=>t?"hidden":"auto"};
  background: ${({theme:t})=>t.colors.bgCanvas};
`,kb=I.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,Eb=I.div`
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
    color: ${({theme:t})=>t.colors.textPrimary};
    letter-spacing: -0.02em;
    white-space: nowrap;
  }

  .brand-status {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.72rem;
    font-weight: 500;
    color: ${({theme:t})=>t.colors.textSecondary};
    margin-top: 1px;
    white-space: nowrap;
  }
`,dh=I.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:t})=>t||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,jb=I.nav`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`;I.div`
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
`;const Cb=I.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
`;I.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 10px;
  max-width: 210px;
  flex-shrink: 0;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$active:t,theme:o})=>t?o.colors.borderStrong:"transparent"};
  background: ${({$active:t,theme:o})=>t?o.colors.bgSurfaceSubtle:"transparent"};
  color: ${({$active:t,theme:o})=>t?o.colors.textPrimary:o.colors.textSecondary};
  font-size: 0.76rem;
  font-weight: ${({$active:t})=>t?600:500};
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
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }

  .u-count {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    font-weight: 600;
    flex-shrink: 0;
    color: ${({$active:t,theme:o})=>t?o.colors.brandPrimary:o.colors.textMuted};
    background: ${({$active:t})=>t?"rgba(45, 106, 79, 0.1)":"rgba(30, 36, 32, 0.05)"};
    padding: 1px 6px;
    border-radius: 999px;
  }

  @media (max-width: 1360px) {
    max-width: 165px;
    padding: 0 8px;
  }
`;const Na=I.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 32px;
  padding: ${({$iconOnly:t})=>t?"0 8px":"0 10px"};
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid
    ${({$accent:t,theme:o})=>t?"rgba(45, 106, 79, 0.26)":o.colors.borderSubtle};
  background: ${({$accent:t,theme:o})=>t?o.colors.brandPrimarySubtle:o.colors.bgSurface};
  color: ${({$accent:t,$danger:o,theme:a})=>o?a.colors.status.CRITICAL:t?a.colors.brandPrimary:a.colors.textSecondary};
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
    background: ${({$accent:t,$danger:o,theme:a})=>o?"rgba(200, 30, 30, 0.08)":t?"rgba(45, 106, 79, 0.16)":a.colors.bgSurfaceHover};
    border-color: ${({$danger:t,theme:o})=>t?"rgba(200, 30, 30, 0.35)":o.colors.borderStrong};
    color: ${({$danger:t,$accent:o,theme:a})=>t?a.colors.status.CRITICAL:o?a.colors.brandPrimaryHover:a.colors.textPrimary};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Nb=I.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }
`,ao=I.span`
  width: 1px;
  height: 20px;
  background: ${({theme:t})=>t.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;
`,_b=I.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 3px 4px 3px 5px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};

  .u-avatar {
    width: 26px;
    height: 26px;
    border-radius: 6px;
    background: rgba(45, 106, 79, 0.12);
    color: ${({theme:t})=>t.colors.brandPrimary};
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
    color: ${({theme:t})=>t.colors.textPrimary};
    max-width: 132px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .u-role {
    font-size: 0.66rem;
    font-weight: 500;
    color: ${({theme:t})=>t.colors.textSecondary};
  }
`,Ib=I.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 16px 14px;
  gap: 8px;
  pointer-events: none;
`,$b=I.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,Rb=I.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(6px);
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.md};
  box-shadow: 0 1px 4px rgba(30, 36, 32, 0.05);
  padding: 2px 4px;
  max-width: min(96vw, 980px);
`,Tb=I.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:t,$tone:o})=>t?o||"rgba(45, 106, 79, 0.44)":"transparent"};
  background: ${({$active:t,$activeBg:o})=>t?o||"rgba(45, 106, 79, 0.09)":"transparent"};
  color: ${({$active:t,$tone:o,theme:a})=>t?o||a.colors.textPrimary:a.colors.textSecondary};
  opacity: ${({$zero:t,$active:o})=>t&&!o?.46:1};
  font-size: 0.7rem;
  font-weight: ${({$active:t})=>t?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease, opacity 140ms ease;

  &:hover {
    opacity: 1;
    background: ${({$active:t,$activeBg:o,theme:a})=>t?o||"rgba(45, 106, 79, 0.14)":a.colors.bgSurfaceHover};
    color: ${({$tone:t,theme:o})=>t||o.colors.textPrimary};
  }

  .f-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({$dot:t})=>t||"#2D6A4F"};
    flex-shrink: 0;
  }

  .f-cnt {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.66rem;
    font-weight: ${({$active:t})=>t?700:600};
    color: ${({$active:t,$tone:o,theme:a})=>t?o||a.colors.textPrimary:a.colors.textSecondary};
    margin-left: 1px;
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.brandPrimary};
    outline-offset: 2px;
  }
`,Ab=I.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,nu=I.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid ${({$border:t})=>t};
  background: ${({$bg:t})=>t};
  color: ${({$color:t})=>t};
  font-size: 0.69rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 90ms ease, opacity 140ms ease;

  &:hover {
    transform: translateY(-1px);
  }

  strong {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
  }
`,Mb=I.div`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 3px;
  background: ${({theme:t})=>t.colors.bgGlassHeavy};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.md};
  box-shadow: ${({theme:t})=>t.shadows.sm};
  padding: 4px;
  max-width: 100%;
`,wn=I.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid
    ${({$active:t,theme:o})=>t?o.colors.borderStrong:"transparent"};
  background: ${({$active:t,theme:o})=>t?o.colors.bgSurfaceSubtle:"transparent"};
  color: ${({$active:t,theme:o})=>t?o.colors.textPrimary:o.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: ${({$active:t})=>t?600:500};
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  &:active {
    transform: scale(0.985);
  }
`,Lb=I.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,zb=I.button`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 12px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.md};
  box-shadow: ${({theme:t})=>t.shadows.sm};
  color: ${({theme:t})=>t.colors.textPrimary};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    transform: translateY(-1px);
    border-color: ${({theme:t})=>t.colors.borderStrong};
    box-shadow: ${({theme:t})=>t.shadows.md};
  }

  .alert-pill {
    font-family: ${({theme:t})=>t.fonts.mono};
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
`,Pb=I.aside`
  pointer-events: auto;
  width: 280px;
  max-height: 100%;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  box-shadow: ${({theme:t})=>t.shadows.sm};
  display: flex;
  flex-direction: column;
  overflow-y: auto;

  @media (max-width: 960px) {
    display: none;
  }
`,ru=I.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,ou=I.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;

  .sec-title {
    font-size: 0.78rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    letter-spacing: -0.01em;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .sec-meta {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
  }

  .sec-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
`,Ob=I.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,_a=I.div`
  display: flex;
  flex-direction: column;
  padding-top: 7px;
  border-top: 2px solid ${({$color:t})=>t};

  .num {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.15rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    line-height: 1.15;
  }

  .lbl {
    font-size: 0.68rem;
    font-weight: 500;
    color: ${({theme:t})=>t.colors.textSecondary};
    margin-top: 2px;
  }
`,su=I.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  padding: 2px 4px;
  border-radius: 4px;
  color: ${({theme:t})=>t.colors.brandPrimary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({theme:t})=>t.colors.brandPrimarySubtle};
  }
`,Ys=I.button`
  width: 24px;
  height: 24px;
  border-radius: 5px;
  border: 1px solid transparent;
  background: transparent;
  color: ${({$danger:t,theme:o})=>t?o.colors.status.CRITICAL:o.colors.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    background: ${({$danger:t,theme:o})=>t?"rgba(200, 30, 30, 0.08)":o.colors.bgSurfaceHover};
    color: ${({$danger:t,theme:o})=>t?o.colors.status.CRITICAL:o.colors.textPrimary};
  }
`,Fb=I.div`
  display: flex;
  flex-direction: column;
`,Db=I.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 8px 8px 8px 10px;
  border-bottom: 1px solid rgba(30, 36, 32, 0.06);
  border-radius: 6px;
  background: ${({$selected:t,theme:o})=>t?o.colors.brandPrimarySubtle:"transparent"};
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
    background: ${({$selected:t,theme:o})=>t?o.colors.brandPrimary:"transparent"};
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({$selected:t,theme:o})=>t?"rgba(45, 106, 79, 0.13)":o.colors.bgSurfaceSubtle};
  }

  .s-info {
    min-width: 0;
  }

  .s-name {
    font-size: 0.8rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textPrimary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .s-code {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.68rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    margin-top: 1px;
  }

  .s-right {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
  }

  .s-count {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.textSecondary};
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
`,Bb=I.button`
  width: 100%;
  text-align: left;
  padding: 8px 10px;
  border: none;
  border-left: 2.5px solid
    ${({$severity:t,theme:o})=>t==="CRITICAL"?o.colors.status.CRITICAL:o.colors.status.WARNING};
  border-radius: 0 6px 6px 0;
  background: ${({$severity:t})=>t==="CRITICAL"?"rgba(200, 30, 30, 0.05)":"rgba(180, 83, 9, 0.05)"};
  margin-bottom: 6px;
  cursor: ${({$clickable:t})=>t?"pointer":"default"};
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    background: ${({$severity:t,$clickable:o})=>o?t==="CRITICAL"?"rgba(200, 30, 30, 0.09)":"rgba(180, 83, 9, 0.09)":void 0};
  }

  .a-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
    font-size: 0.76rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  .a-tag {
    font-size: 0.66rem;
    font-weight: 700;
    color: ${({$severity:t,theme:o})=>t==="CRITICAL"?o.colors.status.CRITICAL:o.colors.status.WARNING};
    white-space: nowrap;
  }

  .a-msg {
    font-size: 0.74rem;
    color: ${({theme:t})=>t.colors.textSecondary};
    line-height: 1.38;
    margin-top: 2px;
  }

  .a-meta {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.66rem;
    color: ${({theme:t})=>t.colors.textMuted};
    margin-top: 3px;
  }
`,fh=I.p`
  font-size: 0.76rem;
  color: ${({theme:t})=>t.colors.textSecondary};
  line-height: 1.45;
`,Hb=I.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Ub=I.button`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 14px;
  margin-bottom: -1px;
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({theme:t})=>t.colors.textSecondary};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-bottom: ${({$collapsed:t,theme:o})=>t?`1px solid ${o.colors.borderSubtle}`:"1px solid transparent"};
  border-radius: 8px 8px 0 0;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    background 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  .arrow {
    display: inline-flex;
    transition: transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
    transform: rotate(${({$collapsed:t})=>t?"180deg":"0deg"});
  }

  &:hover {
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
    color: ${({theme:t})=>t.colors.textPrimary};
  }
`,Vb=I.footer`
  pointer-events: auto;
  align-self: stretch;
  background: ${({theme:t})=>t.colors.bgGlassHeavy};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  box-shadow: ${({theme:t})=>t.shadows.sm};
  padding: ${({$collapsed:t})=>t?"0 14px":"10px 14px"};
  max-height: ${({$collapsed:t})=>t?"0px":"168px"};
  opacity: ${({$collapsed:t})=>t?0:1};
  border-width: ${({$collapsed:t})=>t?"0":"1px"};
  visibility: ${({$collapsed:t})=>t?"hidden":"visible"};
  display: flex;
  align-items: center;
  gap: 10px;
  overflow-x: auto;
  overflow-y: hidden;
  transition: max-height 220ms cubic-bezier(0.2, 0.8, 0.2, 1),
    padding 220ms cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 180ms ease,
    visibility 220ms;
`,Wb=I.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-right: 14px;
  border-right: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  min-width: 204px;
  flex-shrink: 0;

  .dock-title {
    font-size: 0.78rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
    white-space: nowrap;
    letter-spacing: -0.01em;
  }

  .dock-sub {
    font-size: 0.7rem;
    font-weight: 500;
    color: ${({theme:t})=>t.colors.textSecondary};
    font-variant-numeric: tabular-nums;
  }

  .search-wrap {
    position: relative;
    display: flex;
    align-items: center;
    color: ${({theme:t})=>t.colors.textMuted};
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
    background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
    border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
    border-radius: 7px;
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: 0.76rem;
    padding: 0 10px 0 30px;
    transition: border-color 140ms ease, background 140ms ease;

    &::placeholder {
      color: ${({theme:t})=>t.colors.textMuted};
    }

    &:focus {
      outline: none;
      border-color: ${({theme:t})=>t.colors.brandPrimary};
      background: ${({theme:t})=>t.colors.bgSurface};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
    }
  }
`,Gb=I.button`
  min-width: 188px;
  flex-shrink: 0;
  padding: 9px 12px;
  background: ${({$selected:t,$inact:o})=>t?"#F1F7F4":o?"#FFFDF5":"#FFFFFF"};
  border: 1px solid
    ${({$selected:t,$inact:o,theme:a})=>t?a.colors.brandPrimary:o?"rgba(180, 83, 9, 0.45)":a.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.md};
  color: ${({theme:t})=>t.colors.textPrimary};
  text-align: left;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 150ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    border-color: ${({theme:t})=>t.colors.brandPrimary};
    transform: translateY(-2px);
    box-shadow: ${({theme:t})=>t.shadows.md};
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
    color: ${({theme:t})=>t.colors.textSecondary};
    font-weight: 500;
  }

  .n-sector {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: ${({theme:t})=>t.fonts.mono};
    font-size: 0.68rem;
  }

  .n-host {
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({theme:t})=>t.colors.textPrimary};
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
    color: ${({$prnOk:t,theme:o})=>t?o.colors.brandPrimary:o.colors.status.CRITICAL};
    opacity: ${({$prnOk:t})=>t?.72:1};
  }

  .n-metrics {
    font-family: ${({theme:t})=>t.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.68rem;
    color: ${({theme:t})=>t.colors.textSecondary};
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
`,qb=I.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Yb=I.div`
  width: 100%;
  max-width: 460px;
  background: ${({theme:t})=>t.colors.bgSurface};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.lg};
  padding: 22px 24px;
  box-shadow: ${({theme:t})=>t.shadows.lg};
  display: flex;
  flex-direction: column;
  gap: 14px;
  color: ${({theme:t})=>t.colors.textPrimary};

  h3 {
    font-size: 1.02rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    color: ${({theme:t})=>t.colors.textPrimary};
  }

  p {
    font-size: 0.84rem;
    color: ${({theme:t})=>t.colors.textSecondary};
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
    border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  }
`,Kb=I.button`
  height: 36px;
  padding: 0 16px;
  border-radius: 7px;
  border: none;
  background: ${({theme:t})=>t.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({theme:t})=>t.colors.brandPrimaryHover};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,Qb=I.button`
  height: 36px;
  padding: 0 14px;
  border-radius: 7px;
  border: 1px solid ${({theme:t})=>t.colors.borderStrong};
  background: ${({theme:t})=>t.colors.bgSurface};
  color: ${({theme:t})=>t.colors.textPrimary};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover:not(:disabled) {
    background: ${({theme:t})=>t.colors.bgSurfaceHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }
`,Nu=I.div`
  position: fixed;
  inset: 0;
  background: ${({theme:t})=>t.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,ph=86400;function iu(t,o){if(!t)return{isInactive24h:!1,mode:null,seconds:0};const a=t.health_status==="OFFLINE",l=t.last_seen_at?Math.max(0,Math.floor((o-new Date(t.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(t.idle_seconds||0)));return a&&l>=ph?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!a&&d>=ph?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:a?l:d}}function Qo(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return`${o}s`;const a=Math.floor(o/60);if(a<60)return`${a}m`;const l=Math.floor(a/60);return l<24?`${l}h ${a%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const _u="rmm.authToken";function hh(){try{return window.sessionStorage.getItem(_u)||null}catch{return null}}function au(t){try{t?window.sessionStorage.setItem(_u,t):window.sessionStorage.removeItem(_u)}catch{}}function Xb(){const t=k.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return t?s.jsxs(Ma,{theme:ue,children:[s.jsx(La,{}),s.jsx(k.Suspense,{fallback:s.jsx(Nu,{children:"Carregando cena de homologação 3D..."}),children:s.jsx(db,{angle:t.angle})})]}):s.jsx(Jb,{})}function Jb(){var wo,qe,ds,fs,So,ps;const[t,o]=k.useState({token:null,user:null,checking:!0}),[a,l]=k.useState(""),[d,p]=k.useState({open:!1,busy:!1,resultMsg:""}),[h,x]=k.useState([]),[y,L]=k.useState(1),[M,z]=k.useState([]),[O,ee]=k.useState("MAP"),[te,Z]=k.useState(null),[P,U]=k.useState(null),[S,E]=k.useState(null),[ne,q]=k.useState(null),[ie,X]=k.useState(null),[be,$]=k.useState(null),[ze,Ie]=k.useState(null),[fe,K]=k.useState(null),[Le,$e]=k.useState(null),[Oe,Se]=k.useState(null),[_,T]=k.useState([]),[V,b]=k.useState([]),[A,xe]=k.useState([]),[oe,ke]=k.useState(!1),[le,ae]=k.useState("ISO"),[pe,se]=k.useState("ALL"),[Me,jt]=k.useState(0),at=k.useRef(le);at.current=le;const[mt,yt]=k.useState(()=>{var g;try{const F=window.localStorage.getItem("rmm.twinQuality");if(F==="FAST"||F==="BALANCED"||F==="HIGH")return F;const C=Number(((g=window.navigator)==null?void 0:g.hardwareConcurrency)||8);return C<=2?"FAST":C<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[gt,bt]=k.useState("ALL"),[Mn,un]=k.useState(null),[Ot,It]=k.useState(0),[Ft,dn]=k.useState(null),[tt,Vt]=k.useState(null),[Q,fn]=k.useState(()=>{try{return window.localStorage.getItem("rmm.topControlsCollapsed")==="1"}catch{return!1}}),[Qt,Sn]=k.useState(""),[ct,et]=k.useState(()=>{try{return window.localStorage.getItem("rmm.dockCollapsed")==="1"}catch{return!1}}),[pt,pn]=k.useState(()=>{try{return window.localStorage.getItem("rmm.leftRailCollapsed")==="1"}catch{return!1}}),hn=k.useRef(y),vt=k.useRef(fe);k.useEffect(()=>{hn.current=y},[y]),k.useEffect(()=>{vt.current=fe},[fe]);const[Wt,kn]=k.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});k.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Wt||"ALL")}catch{}},[Wt]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",ct?"1":"0")}catch{}},[ct]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Q?"1":"0")}catch{}},[Q]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",pt?"1":"0")}catch{}},[pt]);const[Dt,Ln]=k.useState(Date.now()),[En,H]=k.useState(()=>Date.now()),[Ue,$t]=k.useState({furniture:!0,labels:!0}),[zn,Pn]=k.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Kn=k.useCallback((g="")=>{const F=hh();F&&Ve.logout(F),au(null),o({token:null,user:null,checking:!1}),ke(!1),x([]),z([]),ee("MAP"),Se(null),T([]),xe([]),l(g)},[]),kr=k.useCallback(async()=>{if(t.token)try{await Ve.downloadAgentInstaller(t.token)}catch(g){(g==null?void 0:g.status)===401&&Kn("Sua sessão expirou. Faça login novamente.")}},[t.token,Kn]),ho=k.useCallback(async(g,F)=>{const C=await Ve.login(g,F);return au(C.token),l(""),o({token:C.token,user:C.user,checking:!1}),C},[]);k.useEffect(()=>{const g=hh();if(!g){o({token:null,user:null,checking:!1});return}Ve.getMe(g).then(F=>{o({token:g,user:F.user,checking:!1})}).catch(()=>{au(null),o({token:null,user:null,checking:!1})})},[]);const Qn=((wo=t.user)==null?void 0:wo.role)==="ADMIN_N2"||((qe=t.user)==null?void 0:qe.role)==="TECH_N1",mn=(g,F=null)=>{Pn({isOpen:!0,mode:g,targetSector:F})},ar=()=>{Pn(g=>({...g,isOpen:!1}))};k.useEffect(()=>{const g=setInterval(()=>Ln(Date.now()),1e3),F=setInterval(()=>H(Date.now()),3e4);return()=>{clearInterval(g),clearInterval(F)}},[]);const Er=g=>{$t(F=>({...F,[g]:!F[g]}))},Qe=k.useCallback(async(g,F,C)=>{var B;try{const[re,he,_e,Zt]=await Promise.all([Ve.getUnits(g),Ve.getMachines(g),Ve.getTaskCatalog(g),Ve.getAlerts(g)]),Ze=he.machines||[],At=Ze.filter(Zn=>Number(Zn.unit_id)===Number(F));x(re.units||[]),z(Ze),b(_e.tasks||[]),xe(Zt.alerts||[]);const qr=C&&At.some(Zn=>Zn.id===Number(C))?C:((B=At[0])==null?void 0:B.id)||null;if(qr){const[Zn,dr]=await Promise.all([Ve.getMachineDiagnostics(g,qr),Ve.getMachineMessages(g,qr).catch(()=>({messages:[]}))]);Se(Zn),T(dr.messages||[])}else Se(null),T([])}catch(re){if((re==null?void 0:re.status)===401){Kn("Sua sessão expirou. Faça login novamente.");return}throw re}},[Kn]);k.useEffect(()=>{t.token&&Ve.getAgentVersionInfo().then(g=>Z(g)).catch(()=>{})},[t.token]),k.useEffect(()=>{if(!t.token)return;const g=t.token,F=s1(g,{onConnect:()=>ke(!0),onDisconnect:()=>ke(!1),onMachineUpdated:C=>{const B=Number(hn.current),re=Number(C.unit_id),he=B>0&&re===B;z(_e=>_e.some(Ze=>Ze.id===C.id)?_e.map(Ze=>Ze.id===C.id?C:Ze):[..._e,C]),Se(_e=>!_e||!_e.machine?_e:_e.machine.id===C.id?he?{..._e,machine:C}:null:_e),Ve.getUnits(g).then(_e=>x(_e.units||[])).catch(()=>{})},onMachineDeleted:({id:C})=>{z(B=>B.filter(re=>re.id!==Number(C))),Se(B=>{var re;return((re=B==null?void 0:B.machine)==null?void 0:re.id)===Number(C)?null:B}),Ve.getUnits(g).then(B=>x(B.units||[])).catch(()=>{})},onAlertTriggered:C=>{xe(B=>[C,...B.filter(re=>re.id!==C.id).slice(0,99)])},onTaskUpdated:C=>{C&&Ie({event:C,nonce:Date.now()});const B=vt.current;C&&C.machine_id&&Se(re=>{var Ze;if(!re||Number((Ze=re.machine)==null?void 0:Ze.id)!==Number(C.machine_id))return re;const he=re.tasks||[],Zt=he.some(At=>At.task_id===C.task_id)?he.map(At=>At.task_id===C.task_id?C:At):[C,...he];return{...re,tasks:Zt}}),C!=null&&C.machine_id&&Number(C.machine_id)===Number(B)&&Ve.getMachineDiagnostics(g,C.machine_id).then(re=>{Number(vt.current)===Number(C.machine_id)&&Se(re)}).catch(()=>{})},onAgentMessage:C=>{if(!C||!C.machine_id)return;const B=Number(C.machine_id);q({event:C,nonce:Date.now()}),z(he=>he.map(_e=>Number(_e.id)!==B?_e:C.direction==="CLIENT_TO_SERVER"?{..._e,pending_messages_count:Math.max(0,Number(_e.pending_messages_count||0))+1,last_client_message_at:C.created_at||new Date().toISOString(),last_client_message_id:C.id||_e.last_client_message_id||null}:C.direction==="SERVER_TO_CLIENT"?{..._e,pending_messages_count:0}:_e)),Ve.getUnits(g).then(he=>x(he.units||[])).catch(()=>{});const re=Number(vt.current);!re||B!==re||T(he=>C.id!==void 0&&he.some(_e=>_e.id===C.id)?he:[...he,C])},onAgentMessagesAck:C=>{if(!C||!C.machine_id)return;const B=Number(C.machine_id);X({event:C,nonce:Date.now()}),z(re=>re.map(he=>Number(he.id)===B?{...he,pending_messages_count:0}:he)),Ve.getUnits(g).then(re=>x(re.units||[])).catch(()=>{})},onAgentMessagesDelivered:C=>{if(!C||!C.machine_id)return;const B=Number(C.machine_id);if($({event:C,nonce:Date.now()}),Number(vt.current)===B&&Array.isArray(C.message_ids)){const re=new Set(C.message_ids.map(he=>Number(he)));T(he=>he.map(_e=>re.has(Number(_e.id))?{..._e,delivered_to_agent:1}:_e))}},onUnitsUpdated:C=>{Array.isArray(C==null?void 0:C.units)&&x(C.units)},onAuditCreated:C=>{C&&C.id&&U(C)},onPoliciesUpdated:()=>{It(C=>C+1)},onPolicyMachineSynced:()=>{It(C=>C+1)}});return()=>{F.close()}},[t.token]),k.useEffect(()=>{if(!t.token)return;Qe(t.token,y,fe).catch(()=>{});const g=setInterval(()=>{Qe(t.token,y,fe).catch(()=>{})},12e3);return()=>clearInterval(g)},[t.token,y,fe,Qe]),k.useEffect(()=>{h.length>0&&!h.some(g=>g.id===Number(y))&&(L(h[0].id),$e(null),K(null),Se(null))},[h,y]);const Rt=k.useMemo(()=>M.filter(g=>Number(g.unit_id)===Number(y)),[M,y]),Ee=h.find(g=>g.id===Number(y))||h[0],Xt=k.useMemo(()=>Yo((Ee==null?void 0:Ee.sectors)||[]),[Ee==null?void 0:Ee.sectors]),On=Xt.length>1,D=k.useRef(Ee);D.current=Ee,k.useEffect(()=>{se(Xt.length>1?"ALL":Xt[0]||1)},[Ee==null?void 0:Ee.id,Xt.length]);const de=k.useCallback(g=>{var B;if(!(g!=null&&g.sector_id))return;const F=((B=D.current)==null?void 0:B.sectors)||[];if(Yo(F).length<=1)return;const C=F.find(re=>Number(re.id)===Number(g.sector_id));C&&se(qn(C))},[]),Re=Rt.find(g=>g.id===Number(fe))||Rt[0]||null,He=k.useMemo(()=>((Ee==null?void 0:Ee.sectors)||[]).find(g=>g.id===Number(Le))||null,[Ee,Le]),Xe=k.useMemo(()=>{const g=A.filter(C=>C.status!=="RESOLVED").length,F=M.filter(C=>iu(C,Dt).isInactive24h?!A.some(re=>Number(re.machine_id)===Number(C.id)&&re.metric_name==="INACTIVITY_24H"&&re.status!=="RESOLVED"):!1).length;return g+F},[A,M,Dt]),wt=k.useMemo(()=>M.reduce((g,F)=>g+Math.max(0,Number(F.pending_messages_count||0)),0),[M]);k.useEffect(()=>{document.title=wt>0?`(${wt}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[wt]);const Tt=En,De=k.useMemo(()=>Ay(Rt,Tt),[Rt,Tt]),Bt=k.useMemo(()=>{let g=Rt;if(gt!=="ALL"&&(g=g.filter(C=>Ty(C,gt,Tt))),!Qt.trim())return g;const F=Qt.toLowerCase();return g.filter(C=>String(C.hostname||"").toLowerCase().includes(F)||String(C.ip_address||"").toLowerCase().includes(F)||String(C.sector_name||"").toLowerCase().includes(F))},[Rt,gt,Tt,Qt]),Je=h.reduce((g,F)=>{var C,B,re,he,_e;return{total:g.total+(((C=F.summary)==null?void 0:C.total)||0),NORMAL:g.NORMAL+(((B=F.summary)==null?void 0:B.NORMAL)||0),WARNING:g.WARNING+(((re=F.summary)==null?void 0:re.WARNING)||0),CRITICAL:g.CRITICAL+(((he=F.summary)==null?void 0:he.CRITICAL)||0),OFFLINE:g.OFFLINE+(((_e=F.summary)==null?void 0:_e.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function gn(g){const F=await Ve.dispatchAuthorizedTask(t.token,g);return await Qe(t.token,y,g.machineId),F}async function Xn(g,F){return(await Ve.getApprovedPrinters(t.token,g,F)).printers||[]}async function lr(g){const F=await Ve.refreshMachineTelemetryNow(t.token,g);return await Qe(t.token,y,g),F}async function nt(g){const F=await Ve.updateMachineAgent(t.token,g);return await Qe(t.token,y,g),F}async function Be(){p(g=>({...g,busy:!0,resultMsg:""}));try{const g=await Ve.updateAllAgents(t.token);await Qe(t.token,y,fe),p({open:!0,busy:!1,resultMsg:g.message||"Ordem de atualização enviada para todas as máquinas."})}catch(g){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${g.message}`})}}async function mo(g,F){const C=await Ve.sendMachineMessage(t.token,g,F);return await Qe(t.token,y,g),C}async function cr(g,{unitId:F,sectorId:C}){const B=await Ve.updateMachineLocation(t.token,g,{unitId:F,sectorId:C}),re=O==="MAP"?Number(F):y;return O==="MAP"&&L(Number(F)),await Qe(t.token,re,g),B}async function ur(g,F){const C=await Ve.revokeMachine(t.token,g,F,F?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Qe(t.token,y,fe),C}function Jn(g){if(!g)return;const F=h.find(C=>Number(C.id)===Number(g.unit_id));if(g.unit_id&&L(Number(g.unit_id)),F&&Yo(F.sectors||[]).length>1){const C=(F.sectors||[]).find(B=>Number(B.id)===Number(g.sector_id));C&&setTimeout(()=>se(qn(C)),0)}K(Number(g.id)),$e(null),ae("FOCUS"),ee("MAP")}function cs(g){g&&(L(Number(g.id)),kn(ns(g)),K(null),$e(null),bt("ALL"),Se(null),ae("ISO"),ee("MAP"))}function di(g,F){!g||!F||(L(Number(g.id)),kn(ns(g)),K(Number(F.id)),E({machineId:Number(F.id),nonce:Date.now()}),ee("MESSAGES"))}const go=k.useCallback(g=>{g&&(K(g.id),de(g),at.current!=="FIRST_PERSON"&&($e(null),ae("FOCUS")))},[de]),jn=k.useCallback(g=>{g&&(K(g.id),de(g),at.current!=="FIRST_PERSON"&&($e(null),ae("FOCUS")),un({tab:"CHAT",nonce:Date.now()}))},[de]),Ja=k.useCallback(g=>{var F;g&&(Yo(((F=D.current)==null?void 0:F.sectors)||[]).length>1&&se(qn(g)),$e(Number(g.id)),ae("SECTOR"))},[]),Jt=k.useCallback(g=>{var F;g!=null&&g.id&&($e(Number(g.id)),Yo(((F=D.current)==null?void 0:F.sectors)||[]).length>1&&se(qn(g))),jt(C=>C+1),ae("FIRST_PERSON")},[]),xo=k.useCallback(()=>{$e(null),ae("ISO")},[]),Za=k.useCallback(()=>{at.current!=="FREE"&&at.current!=="FIRST_PERSON"&&ae("FREE")},[]);k.useEffect(()=>{if(O!=="MAP"||le!=="FIRST_PERSON")return;const g=F=>{var B;if(F.key!=="Escape")return;const C=(((B=document.activeElement)==null?void 0:B.tagName)||"").toUpperCase();C==="INPUT"||C==="TEXTAREA"||C==="SELECT"||zn.open||d.open||(F.preventDefault(),xo())};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[O,le,zn.open,d.open,xo]);async function el(g){await Ve.deleteMachine(t.token,g),K(null),await Qe(t.token,y,null)}async function yo(g){var B;const F=await Ve.createUnit(t.token,g);Array.isArray(F.units)&&x(F.units);const C=((B=F.unit)==null?void 0:B.id)||y;if(F.unit&&Wt!=="ALL"){const re=ns(F.unit);re!==Wt&&kn(re)}return L(C),K(null),$e(null),Se(null),ae("ISO"),await Qe(t.token,C,null),F}async function bo(g,F){const C=await Ve.updateUnit(t.token,g,F);return Array.isArray(C.units)&&x(C.units),await Qe(t.token,y,fe),C}const[jr,Wr]=k.useState(!1),fi=k.useMemo(()=>{const g=(Ee==null?void 0:Ee.sectors)||[];if(g.length<2)return{hasWarning:!1,reason:""};const F=Yo(g);for(const C of F){const B=g.filter(he=>qn(he)===C),re=pm(B,C);if(re.hasLayoutWarning)return{hasWarning:!0,reason:re.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Ee]);async function tl(g){const F=await Ve.applyCorporateTemplate(t.token,g);return Array.isArray(F.units)&&x(F.units),se("ALL"),$e(null),ae("ISO"),await Qe(t.token,Number(g),null),F}async function vo(g,F=null){Wr(!0);try{const C=await Ve.reorganizeUnitLayout(t.token,g,{floorLevel:F});return Array.isArray(C.units)&&x(C.units),$e(null),le==="FIRST_PERSON"&&ae("ISO"),await Qe(t.token,Number(g),fe),C}finally{Wr(!1)}}async function pi(g,F){var he;const C=await Ve.deleteUnit(t.token,g,F),B=Array.isArray(C.units)?C.units:[];x(B);const re=C.target_unit_id||((he=B[0])==null?void 0:he.id)||1;return L(re),K(null),$e(null),Se(null),ae("ISO"),await Qe(t.token,re,null),C}async function us(g,F){var B;const C=await Ve.createSector(t.token,g,F);return Array.isArray(C.units)&&x(C.units),(B=C.sector)!=null&&B.id&&($e(C.sector.id),ae("SECTOR")),await Qe(t.token,y,fe),C}async function Gr(g,F){const C=await Ve.updateSector(t.token,g,F);return Array.isArray(C.units)&&x(C.units),await Qe(t.token,y,fe),C}async function nl(g,F){const C=await Ve.deleteSector(t.token,g,F);return Array.isArray(C.units)&&x(C.units),Number(Le)===Number(g)&&($e(null),ae("ISO")),await Qe(t.token,y,fe),C}return t.checking?s.jsxs(Ma,{theme:ue,children:[s.jsx(La,{}),s.jsx(Nu,{children:"Validando sessão Pulso RMM..."})]}):!t.token||!t.user?s.jsxs(Ma,{theme:ue,children:[s.jsx(La,{}),s.jsx(W1,{onAuthenticated:ho,sessionNotice:a})]}):s.jsxs(Ma,{theme:ue,children:[s.jsx(La,{}),O==="MAP"&&s.jsx(k.Suspense,{fallback:s.jsx(Nu,{children:"Carregando Gêmeo Digital 3D..."}),children:s.jsx(ub,{activeUnit:Ee,machines:Rt,selectedMachine:Re,selectedSector:He,activeFloor:pe,activeFilter:gt,nowTimestamp:Tt,cameraMode:le,fpEntryNonce:Me,qualityMode:mt,sceneLayers:Ue,onUserOrbit:Za,onSelectMachine:go,onOpenMachineChat:jn,onSelectSector:Ja,onEnterSector:Jt,onExitToOverview:xo})}),s.jsxs(bb,{children:[s.jsxs(vb,{children:[s.jsxs(Eb,{children:[s.jsx(wu,{size:26}),s.jsxs("div",{className:"brand-copy",children:[s.jsx("span",{className:"brand-title",children:"Pulso RMM"}),s.jsxs("span",{className:"brand-status",children:[s.jsx(dh,{$color:oe?ue.colors.status.NORMAL:ue.colors.status.WARNING}),s.jsx("span",{children:oe?"Tempo real ativo":"Reconectando"})]})]})]}),s.jsx(ao,{"aria-hidden":"true"}),s.jsxs(wb,{"aria-label":"Módulos do Pulso RMM",children:[s.jsxs(Ko,{type:"button",$active:O==="NETWORK","aria-current":O==="NETWORK"?"page":void 0,onClick:()=>ee("NETWORK"),children:[s.jsx(im,{size:13}),s.jsx("span",{children:"Rede"})]}),s.jsxs(Ko,{type:"button",$active:O==="MAP","aria-current":O==="MAP"?"page":void 0,onClick:()=>ee("MAP"),children:[s.jsx(b1,{size:13}),s.jsx("span",{children:"Mapa"})]}),s.jsxs(Ko,{type:"button",$active:O==="MESSAGES","aria-current":O==="MESSAGES"?"page":void 0,onClick:()=>ee("MESSAGES"),"data-testid":"nav-messages-tab",children:[s.jsx(ei,{size:13}),s.jsx("span",{children:"Mensagens"}),wt>0&&s.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:wt})]}),s.jsxs(Ko,{type:"button",$active:O==="INVENTORY","aria-current":O==="INVENTORY"?"page":void 0,onClick:()=>ee("INVENTORY"),children:[s.jsx(v1,{size:13}),s.jsx("span",{children:"Inventário"})]}),s.jsxs(Ko,{type:"button",$active:O==="MONITORING","aria-current":O==="MONITORING"?"page":void 0,onClick:()=>ee("MONITORING"),children:[s.jsx(w1,{size:13}),s.jsx("span",{children:"Monitoramento"}),Xe>0&&s.jsx("span",{className:"m-badge",children:Xe})]}),s.jsxs(Ko,{type:"button",$active:O==="SETTINGS","aria-current":O==="SETTINGS"?"page":void 0,onClick:()=>ee("SETTINGS"),children:[s.jsx(S1,{size:13}),s.jsx("span",{children:"Configurações"})]})]}),O==="MAP"?s.jsxs(s.Fragment,{children:[s.jsx(ao,{"aria-hidden":"true"}),s.jsxs(jb,{"aria-label":"Unidades de Saúde",children:[s.jsx(Yy,{units:h,selectedUnitId:y,neighborhoodFilter:Wt,onNeighborhoodFilterChange:kn,onSelectUnit:g=>{L(g),K(null),$e(null),bt("ALL"),Se(null),ae("ISO")}}),Qn&&s.jsxs(Cb,{children:[s.jsx(Na,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>mn("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:s.jsx(Pp,{size:14})}),Ee&&s.jsx(Na,{type:"button",$iconOnly:!0,onClick:()=>mn("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:s.jsx(Op,{size:14})})]})]})]}):s.jsx("div",{style:{flex:1}}),s.jsxs(Nb,{children:[s.jsxs(Na,{type:"button",onClick:kr,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[s.jsx(i1,{size:14}),s.jsx("span",{className:"hide-compact",children:"Agente"})]}),((ds=t.user)==null?void 0:ds.role)==="ADMIN_N2"&&s.jsxs(Na,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[s.jsx(om,{size:14}),s.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),s.jsx(ao,{"aria-hidden":"true"}),s.jsxs(_b,{title:t.user.email,children:[s.jsx("span",{className:"u-avatar",children:yb(t.user.name)}),s.jsxs("div",{className:"u-meta",children:[s.jsx("span",{className:"u-name",children:hm(t.user.name)}),s.jsx("span",{className:"u-role",children:xb[t.user.role]||t.user.role})]}),s.jsx(Ys,{type:"button",$danger:!0,onClick:()=>Kn(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:s.jsx(a1,{size:14})})]})]})]}),O==="MAP"?s.jsxs(Ib,{children:[s.jsxs($b,{children:[s.jsx(Mb,{children:Q?s.jsxs(s.Fragment,{children:[s.jsx("span",{style:{fontFamily:ue.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:ue.colors.textSecondary,padding:"0 8px"},children:`3D · ${le}`}),s.jsxs(wn,{type:"button",onClick:()=>fn(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[s.jsx(Ba,{size:14}),s.jsx("span",{children:"Visualização"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(wn,{type:"button",$active:le==="ISO",onClick:()=>{$e(null),ae("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),s.jsx(wn,{type:"button",$active:le==="TOP",onClick:()=>ae("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),s.jsxs(wn,{type:"button",$active:le==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(le==="FIRST_PERSON")xo();else{const g=He||((Ee==null?void 0:Ee.sectors)||[]).find(F=>Number(F.id)===Number(Re==null?void 0:Re.sector_id))||((Ee==null?void 0:Ee.sectors)||[])[0]||null;Jt(g)}},title:le==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[s.jsx(Bp,{size:13}),s.jsx("span",{children:le==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),s.jsx(wn,{type:"button",$active:le==="FOCUS",onClick:()=>ae("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),s.jsx(wn,{type:"button",$active:le==="ORBIT",onClick:()=>ae(g=>g==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),On&&s.jsxs(s.Fragment,{children:[s.jsx(ao,{"aria-hidden":"true"}),s.jsxs(wn,{type:"button","data-floor-btn":"ALL",$active:pe==="ALL",onClick:()=>{se("ALL"),$e(null),(le==="FIRST_PERSON"||le==="SECTOR")&&ae("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",Xt.length,")"]}),Xt.map(g=>s.jsxs(wn,{type:"button","data-floor-btn":String(g),$active:Number(pe)===g,onClick:()=>{se(g),$e(null),(le==="FIRST_PERSON"||le==="SECTOR")&&ae("ISO")},title:`Exibir ${g}º andar em corte aberto`,children:[g,"º Andar"]},`fl-btn-${g}`))]}),s.jsx(ao,{"aria-hidden":"true"}),s.jsxs(wn,{type:"button",$active:Ue.furniture,onClick:()=>Er("furniture"),title:"Alternar mobiliário 3D",children:[s.jsx(d1,{size:13}),s.jsx("span",{children:"Mobiliário"})]}),s.jsxs(wn,{type:"button",$active:Ue.labels,onClick:()=>Er("labels"),title:"Alternar rótulos das estações",children:[s.jsx(f1,{size:13}),s.jsx("span",{children:"Rótulos"})]}),s.jsxs(wn,{type:"button","data-quality-toggle":"true",$active:mt==="HIGH",onClick:()=>{yt(g=>{const F=g==="HIGH"?"BALANCED":g==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",F)}catch{}return F})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[s.jsx(lm,{size:13}),s.jsx("span",{children:mt==="HIGH"?"Realista":mt==="BALANCED"?"Equilibrado":"Fluido"})]}),((fs=t.user)==null?void 0:fs.role)==="ADMIN_N2"&&Ee&&fi.hasWarning&&s.jsxs(s.Fragment,{children:[s.jsx(ao,{"aria-hidden":"true"}),s.jsxs(wn,{type:"button","data-reorganize-layout":"true",disabled:jr,onClick:()=>vo(Ee.id),title:`${fi.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[s.jsx(li,{size:13}),s.jsx("span",{children:jr?"Organizando...":"Organizar corredores"})]})]}),s.jsx(ao,{"aria-hidden":"true"}),s.jsx(wn,{type:"button",onClick:()=>fn(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:s.jsx(Ba,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Q||gt!=="ALL")&&s.jsxs(Rb,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[Ry.filter(g=>g.id!=="IDLE"||De.supportsIdleCount>0||De.idle>0).map(g=>{const F={ALL:De.total,ONLINE:De.online,WARNING:De.warning,CRITICAL:De.critical,OFFLINE:De.offline,OFFLINE_24H:De.offline24h,IDLE:De.idle,MESSAGES:De.withMessages},C={ALL:{dot:ue.colors.textSecondary,tone:ue.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:ft.NORMAL.accent,tone:ft.NORMAL.text,bg:ft.NORMAL.pillBg},WARNING:{dot:ft.WARNING.accent,tone:ft.WARNING.text,bg:ft.WARNING.pillBg},CRITICAL:{dot:ft.CRITICAL.accent,tone:ft.CRITICAL.text,bg:ft.CRITICAL.pillBg},OFFLINE:{dot:ft.OFFLINE.accent,tone:ft.OFFLINE.text,bg:ft.OFFLINE.pillBg},OFFLINE_24H:{dot:ft.OFFLINE_24H.accent,tone:ft.OFFLINE_24H.text,bg:ft.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:ti,tone:ti,bg:"rgba(15, 118, 110, 0.12)"}},B=C[g.id]||C.ALL,re=F[g.id]??0,he=gt===g.id;return s.jsxs(Tb,{type:"button","data-map-filter":g.id,$active:he,$zero:re===0&&g.id!=="ALL",$dot:B.dot,$tone:B.tone,$activeBg:B.bg,"aria-pressed":he,onClick:()=>bt(_e=>_e===g.id&&g.id!=="ALL"?"ALL":g.id),children:[g.id==="MESSAGES"?s.jsx(ei,{size:11}):g.id==="OFFLINE_24H"?s.jsx(ts,{size:11}):g.id==="IDLE"?s.jsx(Dp,{size:11}):g.id==="CRITICAL"?s.jsx(E1,{size:11}):s.jsx("span",{className:"f-dot"}),s.jsx("span",{children:g.label}),s.jsx("span",{className:"f-cnt",children:re})]},g.id)}),gt!=="ALL"&&s.jsxs(su,{type:"button",onClick:()=>bt("ALL"),title:"Limpar filtro e voltar à visão geral",children:[s.jsx(Fp,{size:11}),s.jsx("span",{children:"Limpar"})]})]})]}),s.jsxs(Lb,{children:[(()=>{const F=[...Rt.map(B=>({machine:B,info:iu(B,Dt)})).filter(({info:B})=>B.isInactive24h).filter(({machine:B})=>!A.some(re=>Number(re.machine_id)===Number(B.id)&&re.metric_name==="INACTIVITY_24H"&&re.status!=="RESOLVED")).map(({machine:B,info:re})=>({id:`live-inact-${B.id}`,machine_id:B.id,hostname:B.hostname,unit_name:B.unit_name||(Ee==null?void 0:Ee.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:re.mode==="OFFLINE"?`Sem comunicação há ${Qo(re.seconds)} (>24h).`:`Ligado sem interação há ${Qo(re.seconds)} (>24h).`})),...A],C=F.filter(B=>B.status!=="RESOLVED").length;return pt?s.jsxs(zb,{type:"button",onClick:()=>pn(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[s.jsx(p1,{size:15}),s.jsx("span",{children:"Painel"}),C>0&&s.jsx("span",{className:"alert-pill",children:C})]}):s.jsxs(Pb,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[s.jsxs(ru,{children:[s.jsxs(ou,{children:[s.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),s.jsxs("div",{className:"sec-actions",children:[s.jsxs("span",{className:"sec-meta",title:`Total global: ${Je.total} PCs`,children:[De.total," PCs"]}),s.jsx(Ys,{type:"button",onClick:()=>pn(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:s.jsx(Wu,{size:14})})]})]}),s.jsxs(Ob,{children:[s.jsxs(_a,{$color:ue.colors.status.NORMAL,children:[s.jsx("span",{className:"num",children:De.online}),s.jsx("span",{className:"lbl",children:"Online"})]}),s.jsxs(_a,{$color:ue.colors.status.WARNING,children:[s.jsx("span",{className:"num",children:De.warning}),s.jsx("span",{className:"lbl",children:"Atenção"})]}),s.jsxs(_a,{$color:ue.colors.status.CRITICAL,children:[s.jsx("span",{className:"num",children:De.critical}),s.jsx("span",{className:"lbl",children:"Crítico"})]}),s.jsxs(_a,{$color:ue.colors.status.OFFLINE,children:[s.jsx("span",{className:"num",children:De.offline}),s.jsx("span",{className:"lbl",children:"Offline"})]})]}),(De.offline24h>0||De.totalPendingMessages>0||De.idle>0)&&s.jsxs(Ab,{children:[De.offline24h>0&&s.jsxs(nu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>bt(B=>B==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[s.jsx(ts,{size:11}),s.jsxs("span",{children:["Offline >24h: ",s.jsx("strong",{children:De.offline24h})]})]}),De.totalPendingMessages>0&&s.jsxs(nu,{type:"button",$color:ti,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>bt(B=>B==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[s.jsx(ei,{size:11}),s.jsxs("span",{children:["Mensagens: ",s.jsx("strong",{children:De.totalPendingMessages})]})]}),De.idle>0&&s.jsxs(nu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>bt(B=>B==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[s.jsx(Dp,{size:11}),s.jsxs("span",{children:["Ociosos: ",s.jsx("strong",{children:De.idle})]})]})]})]}),s.jsxs(ru,{children:[s.jsxs(ou,{children:[s.jsxs("span",{className:"sec-title",children:["Setores",s.jsxs("span",{className:"sec-meta",children:["(",((Ee==null?void 0:Ee.sectors)||[]).length,")"]})]}),s.jsxs("div",{className:"sec-actions",children:[Le&&s.jsxs(su,{type:"button",onClick:()=>{$e(null),ae("ISO")},title:"Voltar para a visão geral da maquete",children:[s.jsx(Fp,{size:12}),s.jsx("span",{children:"Geral"})]}),Qn&&Ee&&s.jsxs(su,{type:"button",onClick:()=>mn("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[s.jsx(Pp,{size:12}),s.jsx("span",{children:"Setor"})]})]})]}),((Ee==null?void 0:Ee.sectors)||[]).length===0?s.jsxs(fh,{children:["Nenhum setor cadastrado."," ",Qn&&'Use "+ Setor" para adicionar uma sala.']}):s.jsx(Fb,{children:(On?Xt:[null]).map(B=>{const re=B===null?(Ee==null?void 0:Ee.sectors)||[]:((Ee==null?void 0:Ee.sectors)||[]).filter(he=>qn(he)===B);return s.jsxs(Pt.Fragment,{children:[B!==null&&s.jsxs("button",{type:"button",onClick:()=>{se(B),$e(null),ae("ISO")},style:{border:"none",background:Number(pe)===B?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(pe)===B?ue.colors.brandPrimary:ue.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:B>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[s.jsx("span",{children:B===1?"1º Andar (Térreo)":`${B}º Andar`}),s.jsxs("span",{children:[re.length," salas"]})]}),re.map(he=>{const _e=Rt.filter(Ze=>Number(Ze.sector_id)===Number(he.id)),Zt=Le===he.id;return s.jsxs(Db,{$selected:Zt,onClick:()=>{Zt?($e(null),ae("ISO")):(On&&se(qn(he)),$e(he.id),ae("SECTOR"))},title:`Filtrar e aproximar no setor ${ge(he.name)}`,children:[s.jsxs("div",{className:"s-info",children:[s.jsx("div",{className:"s-name",children:ge(he.name)}),s.jsx("div",{className:"s-code",children:he.code})]}),s.jsxs("div",{className:"s-right",children:[s.jsx("span",{className:"s-count",children:_e.length}),s.jsxs("div",{className:"s-controls",children:[s.jsx(Ys,{type:"button",title:`Entrar em ${ge(he.name)} (1ª pessoa)`,"aria-label":`Entrar em ${ge(he.name)} em primeira pessoa`,onClick:Ze=>{Ze.stopPropagation(),Jt(he)},children:s.jsx(Bp,{size:13})}),Qn&&s.jsxs(s.Fragment,{children:[s.jsx(Ys,{type:"button",title:`Editar setor ${ge(he.name)}`,"aria-label":`Editar setor ${ge(he.name)}`,onClick:Ze=>{Ze.stopPropagation(),mn("EDIT_SECTOR",he)},children:s.jsx(Op,{size:13})}),s.jsx(Ys,{type:"button",$danger:!0,title:`Excluir setor ${ge(he.name)}`,"aria-label":`Excluir setor ${ge(he.name)}`,onClick:Ze=>{Ze.stopPropagation(),mn("DELETE_SECTOR",he)},children:s.jsx(Su,{size:13})})]})]})]})]},he.id)})]},`rail-fl-${B??"all"}`)})})]}),s.jsxs(ru,{children:[s.jsxs(ou,{children:[s.jsx("span",{className:"sec-title",children:"Alertas recentes"}),s.jsxs("span",{className:"sec-meta",children:[C," ",C===1?"ativo":"ativos"]})]}),F.length===0?s.jsx(fh,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):F.slice(0,5).map(B=>s.jsxs(Bb,{type:"button",$severity:B.severity,$clickable:!!B.machine_id,onClick:()=>{B.machine_id&&(K(Number(B.machine_id)),ae("FOCUS"))},title:B.machine_id?"Clique para focar esta estação":void 0,children:[s.jsxs("div",{className:"a-top",children:[s.jsx("span",{children:ge(B.hostname||`PC #${B.machine_id}`)}),s.jsx("span",{className:"a-tag",children:B.metric_name==="INACTIVITY_24H"&&B.status!=="RESOLVED"?"Inativo >24h":B.status||B.severity})]}),s.jsx("div",{className:"a-msg",children:ge(B.message)}),s.jsxs("div",{className:"a-meta",children:[ge(B.unit_name||""),B.external_ticket_id?` · #${B.external_ticket_id}`:""]})]},B.id||B.incident_key))]})]})})(),s.jsx(Iy,{token:t.token,diagnostics:Oe,units:h,chatMessages:_,taskCatalog:V,currentUser:t.user||{name:"Operador",role:"VIEWER"},requestedTab:Mn,policySyncNonce:Ot,onManageMachinePolicies:g=>{dn("POLICIES"),Vt(g||null),ee("SETTINGS")},onDispatchTask:gn,onLoadPrinters:Xn,onRefreshTelemetryNow:lr,onUpdateMachineAgent:nt,onSendMessage:mo,onUpdateLocation:cr,onDeleteMachine:el,onFocusCamera:()=>ae("FOCUS")})]}),s.jsxs(Hb,{children:[s.jsxs(Ub,{type:"button",$collapsed:ct,onClick:()=>et(g=>!g),"aria-expanded":!ct,"aria-controls":"rmm-bottom-dock","aria-label":ct?"Expandir lista de computadores":"Recolher lista de computadores",children:[s.jsx("span",{className:"arrow","aria-hidden":"true",children:s.jsx(Ba,{size:13})}),s.jsx("span",{children:ct?`${Rt.length} ${Rt.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),s.jsxs(Vb,{id:"rmm-bottom-dock",$collapsed:ct,"aria-hidden":ct,children:[s.jsxs(Wb,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"dock-title",children:ge((Ee==null?void 0:Ee.name)||"Unidade")}),s.jsxs("div",{className:"dock-sub",children:[Bt.length," de ",Rt.length," estações"]})]}),s.jsxs("div",{className:"search-wrap",children:[s.jsx("span",{className:"search-icon",children:s.jsx(sm,{size:13})}),s.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:Qt,onChange:g=>Sn(g.target.value)})]})]}),Bt.length===0&&s.jsxs("div",{style:{fontSize:"0.78rem",color:ue.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[s.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),s.jsx("button",{type:"button",onClick:kr,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:ue.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),Bt.map(g=>{const F=ue.colors.status[g.health_status]||ue.colors.status.NORMAL,C=(Re==null?void 0:Re.id)===g.id,B=Math.min(100,Math.max(0,Number(g.cpu_usage_pct||0))),re=Math.min(100,Math.max(0,Number(g.ram_usage_pct||0))),he=Math.min(100,Math.max(0,Number(g.disk_usage_pct||0))),_e=Math.max(0,Math.floor(Number(g.idle_seconds||0))),Zt=Fu(g.agent_version,"2.3.0"),Ze=iu(g,Dt),At=g.last_seen_at?Math.max(0,Math.floor((Dt-new Date(g.last_seen_at).getTime())/1e3)):0,qr=Ze.isInactive24h?`Inativo >24h (${Qo(Ze.seconds)})`:g.health_status==="OFFLINE"?`Desligado há ${Qo(At)}`:Zt?`Ativo (${g.agent_version||"2.2.0"})`:_e<180?`Em uso (${Qo(_e)})`:`Ocioso há ${Qo(_e)}`,Zn=Ze.isInactive24h?ue.colors.status.CRITICAL:g.health_status==="OFFLINE"?ue.colors.status.OFFLINE:_e<180?ue.colors.status.NORMAL:ue.colors.status.WARNING,dr=g.health_status==="NORMAL"?"Online":g.health_status==="WARNING"?"Atenção":g.health_status==="CRITICAL"?"Crítico":"Offline";return s.jsxs(Gb,{type:"button",$selected:C,$inact:Ze.isInactive24h,$prnOk:!!g.spooler_running,onClick:()=>{K(g.id),de(g),ae("FOCUS")},children:[s.jsxs("div",{className:"n-top",children:[s.jsxs("span",{className:"n-sector",children:[s.jsx(dh,{$color:F}),g.sector_code]}),s.jsx("span",{children:dr})]}),s.jsxs("div",{className:"n-host",children:[s.jsx("span",{children:g.hostname}),s.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(g.pending_messages_count||0)>0&&s.jsxs("span",{title:`${g.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:ti,fontSize:"0.64rem",fontWeight:700},children:[s.jsx(ei,{size:10}),g.pending_messages_count]}),s.jsx("span",{className:"n-prn",title:g.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:s.jsx(es,{size:13})})]})]}),s.jsxs("div",{className:"n-metrics",children:["CPU ",B.toFixed(0),"% · RAM ",re.toFixed(0),"% · ",g.ip_address]}),s.jsxs("div",{className:"n-activity",style:{color:Zn},children:[Ze.isInactive24h&&s.jsx(li,{size:12}),s.jsx("span",{children:qr})]}),s.jsxs("div",{className:"n-bars",children:[s.jsx("div",{className:"bar-track",title:`CPU: ${B.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${B}%`,background:ue.colors.status.NORMAL}})}),s.jsx("div",{className:"bar-track",title:`RAM: ${re.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${re}%`,background:ue.colors.brandPrimaryLight}})}),s.jsx("div",{className:"bar-track",title:`Disco: ${he.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${he}%`,background:ue.colors.status.OFFLINE}})})]})]},g.id)})]})]})]}):s.jsx(Sb,{$lockScroll:O==="MESSAGES",children:s.jsxs(k.Suspense,{fallback:s.jsx(kb,{children:"Carregando módulo..."}),children:[O==="NETWORK"&&s.jsx(mb,{units:h,allMachines:M,nowTimestamp:Dt,socketConnected:oe,onOpenUnitInMap:cs,onOpenMachineChatInMap:di,onRefreshFleet:()=>Qe(t.token,y,fe)}),O==="MESSAGES"&&s.jsx(gb,{token:t.token,currentUser:t.user,units:h,allMachines:M,alerts:A,nowTimestamp:Dt,targetMachineRequest:S,latestMessageEvent:ne,latestAckEvent:ie,latestDeliveredEvent:be,latestTaskEvent:ze,onOpenMachineInMap:Jn,onRefreshUnits:()=>Ve.getUnits(t.token).then(g=>x(g.units||[])).catch(()=>{})}),O==="INVENTORY"&&s.jsx(fb,{token:t.token,units:h,allMachines:M,currentUser:t.user,latestAgentVersion:(te==null?void 0:te.latest_version)||"2.7.0-native-exe",onOpenMachineInMap:Jn,onUpdateLocation:cr,onRevokeMachine:ur,onRefreshFleet:()=>Qe(t.token,y,fe)}),O==="MONITORING"&&s.jsx(pb,{token:t.token,units:h,allMachines:M,alerts:A,currentUser:t.user,latestAuditEvent:P,onOpenMachineInMap:Jn,onRefreshFleet:()=>Qe(t.token,y,fe)}),O==="SETTINGS"&&s.jsx(hb,{token:t.token,currentUser:t.user,units:h,allMachines:M,agentInfo:te,onDownloadAgent:kr,onRevokeMachine:ur,initialSection:Ft,policySyncNonce:Ot,policyTargetMachine:tt,onClearPolicyTarget:()=>Vt(null)})]})})]}),s.jsx(ab,{isOpen:zn.isOpen,initialMode:zn.mode,units:h,activeUnit:Ee,targetSector:zn.targetSector,machines:Rt,onClose:ar,onCreateUnit:yo,onUpdateUnit:bo,onDeleteUnit:pi,onCreateSector:us,onUpdateSector:Gr,onDeleteSector:nl,onApplyCorporateTemplate:((So=t.user)==null?void 0:So.role)==="ADMIN_N2"?tl:null,onReorganizeUnitLayout:((ps=t.user)==null?void 0:ps.role)==="ADMIN_N2"?vo:null,defaultFloorLevel:pe!=="ALL"?Number(pe):1}),d.open&&s.jsx(qb,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:s.jsxs(Yb,{onClick:g=>g.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsx("h3",{children:"Confirmar atualização global de agentes"}),s.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",s.jsxs("strong",{children:[Je.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&s.jsx("div",{className:"modal-result",children:d.resultMsg}),s.jsxs("div",{className:"modal-actions",children:[s.jsx(Qb,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&s.jsx(Kb,{type:"button",disabled:d.busy,onClick:Be,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}t0.createRoot(document.getElementById("root")).render(s.jsx(Pt.StrictMode,{children:s.jsx(Xb,{})}));export{ev as $,uo as A,Fu as B,Eu as C,um as D,i1 as E,cb as F,tv as G,d1 as H,Dp as I,sm as J,or as K,ga as L,ti as M,Jo as N,ju as O,Op as P,am as Q,Pt as R,dv as S,k1 as T,Zs as U,Ve as V,lb as W,ja as X,Pp as Y,Su as Z,h1 as _,pv as a,Zb as a0,m1 as a1,Ay as a2,wu as a3,ft as a4,iv as a5,Wu as a6,sv as a7,ov as a8,ku as a9,rv as aa,av as ab,lv as ac,cv as ad,ue as ae,b1 as af,uv as ag,j1 as ah,u1 as ai,Jc as aj,im as ak,es as al,x1 as am,lm as an,ei as b,fv as c,cm as d,E1 as e,ge as f,I as g,li as h,ts as i,s as j,Cu as k,nv as l,Yo as m,qn as n,pm as o,dm as p,mv as q,k as r,Bp as s,Fp as t,hv as u,Ty as v,t0 as w,Iu as x,Gg as y,ns as z};
