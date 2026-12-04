const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-DZXE7Zgc.js","assets/assetLoader-DiSlXY3G.js","assets/ModelShowcase-BnWyDnoI.js"])))=>i.map(i=>d[i]);
(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const h of p.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function a(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=a(d);fetch(d.href,p)}})();function Wg(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Ic={exports:{}},Ms={},$c={exports:{}},Fe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cp;function Gg(){if(cp)return Fe;cp=1;var t=Symbol.for("react.element"),o=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),h=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),z=Symbol.for("react.memo"),M=Symbol.for("react.lazy"),O=Symbol.iterator;function F(b){return b===null||typeof b!="object"?null:(b=O&&b[O]||b["@@iterator"],typeof b=="function"?b:null)}var te={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ne=Object.assign,Z={};function P(b,A,xe){this.props=b,this.context=A,this.refs=Z,this.updater=xe||te}P.prototype.isReactComponent={},P.prototype.setState=function(b,A){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,A,"setState")},P.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function V(){}V.prototype=P.prototype;function S(b,A,xe){this.props=b,this.context=A,this.refs=Z,this.updater=xe||te}var I=S.prototype=new V;I.constructor=S,ne(I,P.prototype),I.isPureReactComponent=!0;var re=Array.isArray,K=Object.prototype.hasOwnProperty,ce={current:null},q={key:!0,ref:!0,__self:!0,__source:!0};function ee(b,A,xe){var Y,Se={},ae=null,se=null;if(A!=null)for(Y in A.ref!==void 0&&(se=A.ref),A.key!==void 0&&(ae=""+A.key),A)K.call(A,Y)&&!q.hasOwnProperty(Y)&&(Se[Y]=A[Y]);var de=arguments.length-2;if(de===1)Se.children=xe;else if(1<de){for(var je=Array(de),ze=0;ze<de;ze++)je[ze]=arguments[ze+2];Se.children=je}if(b&&b.defaultProps)for(Y in de=b.defaultProps,de)Se[Y]===void 0&&(Se[Y]=de[Y]);return{$$typeof:t,type:b,key:ae,ref:se,props:Se,_owner:ce.current}}function j(b,A){return{$$typeof:t,type:b.type,key:A,ref:b.ref,props:b.props,_owner:b._owner}}function Le(b){return typeof b=="object"&&b!==null&&b.$$typeof===t}function _e(b){var A={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(xe){return A[xe]})}var ke=/\/+/g;function le(b,A){return typeof b=="object"&&b!==null&&b.key!=null?_e(""+b.key):A.toString(36)}function Ne(b,A,xe,Y,Se){var ae=typeof b;(ae==="undefined"||ae==="boolean")&&(b=null);var se=!1;if(b===null)se=!0;else switch(ae){case"string":case"number":se=!0;break;case"object":switch(b.$$typeof){case t:case o:se=!0}}if(se)return se=b,Se=Se(se),b=Y===""?"."+le(se,0):Y,re(Se)?(xe="",b!=null&&(xe=b.replace(ke,"$&/")+"/"),Ne(Se,A,xe,"",function(ze){return ze})):Se!=null&&(Le(Se)&&(Se=j(Se,xe+(!Se.key||se&&se.key===Se.key?"":(""+Se.key).replace(ke,"$&/")+"/")+b)),A.push(Se)),1;if(se=0,Y=Y===""?".":Y+":",re(b))for(var de=0;de<b.length;de++){ae=b[de];var je=Y+le(ae,de);se+=Ne(ae,A,xe,je,Se)}else if(je=F(b),typeof je=="function")for(b=je.call(b),de=0;!(ae=b.next()).done;)ae=ae.value,je=Y+le(ae,de++),se+=Ne(ae,A,xe,je,Se);else if(ae==="object")throw A=String(b),Error("Objects are not valid as a React child (found: "+(A==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":A)+"). If you meant to render a collection of children, use an array instead.");return se}function Re(b,A,xe){if(b==null)return b;var Y=[],Se=0;return Ne(b,Y,"","",function(ae){return A.call(xe,ae,Se++)}),Y}function Te(b){if(b._status===-1){var A=b._result;A=A(),A.then(function(xe){(b._status===0||b._status===-1)&&(b._status=1,b._result=xe)},function(xe){(b._status===0||b._status===-1)&&(b._status=2,b._result=xe)}),b._status===-1&&(b._status=0,b._result=A)}if(b._status===1)return b._result.default;throw b._result}var we={current:null},C={transition:null},L={ReactCurrentDispatcher:we,ReactCurrentBatchConfig:C,ReactCurrentOwner:ce};function D(){throw Error("act(...) is not supported in production builds of React.")}return Fe.Children={map:Re,forEach:function(b,A,xe){Re(b,function(){A.apply(this,arguments)},xe)},count:function(b){var A=0;return Re(b,function(){A++}),A},toArray:function(b){return Re(b,function(A){return A})||[]},only:function(b){if(!Le(b))throw Error("React.Children.only expected to receive a single React element child.");return b}},Fe.Component=P,Fe.Fragment=a,Fe.Profiler=d,Fe.PureComponent=S,Fe.StrictMode=l,Fe.Suspense=x,Fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=L,Fe.act=D,Fe.cloneElement=function(b,A,xe){if(b==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+b+".");var Y=ne({},b.props),Se=b.key,ae=b.ref,se=b._owner;if(A!=null){if(A.ref!==void 0&&(ae=A.ref,se=ce.current),A.key!==void 0&&(Se=""+A.key),b.type&&b.type.defaultProps)var de=b.type.defaultProps;for(je in A)K.call(A,je)&&!q.hasOwnProperty(je)&&(Y[je]=A[je]===void 0&&de!==void 0?de[je]:A[je])}var je=arguments.length-2;if(je===1)Y.children=xe;else if(1<je){de=Array(je);for(var ze=0;ze<je;ze++)de[ze]=arguments[ze+2];Y.children=de}return{$$typeof:t,type:b.type,key:Se,ref:ae,props:Y,_owner:se}},Fe.createContext=function(b){return b={$$typeof:h,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},b.Provider={$$typeof:p,_context:b},b.Consumer=b},Fe.createElement=ee,Fe.createFactory=function(b){var A=ee.bind(null,b);return A.type=b,A},Fe.createRef=function(){return{current:null}},Fe.forwardRef=function(b){return{$$typeof:g,render:b}},Fe.isValidElement=Le,Fe.lazy=function(b){return{$$typeof:M,_payload:{_status:-1,_result:b},_init:Te}},Fe.memo=function(b,A){return{$$typeof:z,type:b,compare:A===void 0?null:A}},Fe.startTransition=function(b){var A=C.transition;C.transition={};try{b()}finally{C.transition=A}},Fe.unstable_act=D,Fe.useCallback=function(b,A){return we.current.useCallback(b,A)},Fe.useContext=function(b){return we.current.useContext(b)},Fe.useDebugValue=function(){},Fe.useDeferredValue=function(b){return we.current.useDeferredValue(b)},Fe.useEffect=function(b,A){return we.current.useEffect(b,A)},Fe.useId=function(){return we.current.useId()},Fe.useImperativeHandle=function(b,A,xe){return we.current.useImperativeHandle(b,A,xe)},Fe.useInsertionEffect=function(b,A){return we.current.useInsertionEffect(b,A)},Fe.useLayoutEffect=function(b,A){return we.current.useLayoutEffect(b,A)},Fe.useMemo=function(b,A){return we.current.useMemo(b,A)},Fe.useReducer=function(b,A,xe){return we.current.useReducer(b,A,xe)},Fe.useRef=function(b){return we.current.useRef(b)},Fe.useState=function(b){return we.current.useState(b)},Fe.useSyncExternalStore=function(b,A,xe){return we.current.useSyncExternalStore(b,A,xe)},Fe.useTransition=function(){return we.current.useTransition()},Fe.version="18.3.1",Fe}var up;function Nu(){return up||(up=1,$c.exports=Gg()),$c.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dp;function qg(){if(dp)return Ms;dp=1;var t=Nu(),o=Symbol.for("react.element"),a=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function h(g,x,z){var M,O={},F=null,te=null;z!==void 0&&(F=""+z),x.key!==void 0&&(F=""+x.key),x.ref!==void 0&&(te=x.ref);for(M in x)l.call(x,M)&&!p.hasOwnProperty(M)&&(O[M]=x[M]);if(g&&g.defaultProps)for(M in x=g.defaultProps,x)O[M]===void 0&&(O[M]=x[M]);return{$$typeof:o,type:g,key:F,ref:te,props:O,_owner:d.current}}return Ms.Fragment=a,Ms.jsx=h,Ms.jsxs=h,Ms}var fp;function Yg(){return fp||(fp=1,Ic.exports=qg()),Ic.exports}var s=Yg(),k=Nu();const zt=Wg(k);var ua={},Rc={exports:{}},fn={},Tc={exports:{}},Ac={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pp;function Kg(){return pp||(pp=1,(function(t){function o(C,L){var D=C.length;C.push(L);e:for(;0<D;){var b=D-1>>>1,A=C[b];if(0<d(A,L))C[b]=L,C[D]=A,D=b;else break e}}function a(C){return C.length===0?null:C[0]}function l(C){if(C.length===0)return null;var L=C[0],D=C.pop();if(D!==L){C[0]=D;e:for(var b=0,A=C.length,xe=A>>>1;b<xe;){var Y=2*(b+1)-1,Se=C[Y],ae=Y+1,se=C[ae];if(0>d(Se,D))ae<A&&0>d(se,Se)?(C[b]=se,C[ae]=D,b=ae):(C[b]=Se,C[Y]=D,b=Y);else if(ae<A&&0>d(se,D))C[b]=se,C[ae]=D,b=ae;else break e}}return L}function d(C,L){var D=C.sortIndex-L.sortIndex;return D!==0?D:C.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;t.unstable_now=function(){return p.now()}}else{var h=Date,g=h.now();t.unstable_now=function(){return h.now()-g}}var x=[],z=[],M=1,O=null,F=3,te=!1,ne=!1,Z=!1,P=typeof setTimeout=="function"?setTimeout:null,V=typeof clearTimeout=="function"?clearTimeout:null,S=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(C){for(var L=a(z);L!==null;){if(L.callback===null)l(z);else if(L.startTime<=C)l(z),L.sortIndex=L.expirationTime,o(x,L);else break;L=a(z)}}function re(C){if(Z=!1,I(C),!ne)if(a(x)!==null)ne=!0,Te(K);else{var L=a(z);L!==null&&we(re,L.startTime-C)}}function K(C,L){ne=!1,Z&&(Z=!1,V(ee),ee=-1),te=!0;var D=F;try{for(I(L),O=a(x);O!==null&&(!(O.expirationTime>L)||C&&!_e());){var b=O.callback;if(typeof b=="function"){O.callback=null,F=O.priorityLevel;var A=b(O.expirationTime<=L);L=t.unstable_now(),typeof A=="function"?O.callback=A:O===a(x)&&l(x),I(L)}else l(x);O=a(x)}if(O!==null)var xe=!0;else{var Y=a(z);Y!==null&&we(re,Y.startTime-L),xe=!1}return xe}finally{O=null,F=D,te=!1}}var ce=!1,q=null,ee=-1,j=5,Le=-1;function _e(){return!(t.unstable_now()-Le<j)}function ke(){if(q!==null){var C=t.unstable_now();Le=C;var L=!0;try{L=q(!0,C)}finally{L?le():(ce=!1,q=null)}}else ce=!1}var le;if(typeof S=="function")le=function(){S(ke)};else if(typeof MessageChannel<"u"){var Ne=new MessageChannel,Re=Ne.port2;Ne.port1.onmessage=ke,le=function(){Re.postMessage(null)}}else le=function(){P(ke,0)};function Te(C){q=C,ce||(ce=!0,le())}function we(C,L){ee=P(function(){C(t.unstable_now())},L)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(C){C.callback=null},t.unstable_continueExecution=function(){ne||te||(ne=!0,Te(K))},t.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):j=0<C?Math.floor(1e3/C):5},t.unstable_getCurrentPriorityLevel=function(){return F},t.unstable_getFirstCallbackNode=function(){return a(x)},t.unstable_next=function(C){switch(F){case 1:case 2:case 3:var L=3;break;default:L=F}var D=F;F=L;try{return C()}finally{F=D}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(C,L){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var D=F;F=C;try{return L()}finally{F=D}},t.unstable_scheduleCallback=function(C,L,D){var b=t.unstable_now();switch(typeof D=="object"&&D!==null?(D=D.delay,D=typeof D=="number"&&0<D?b+D:b):D=b,C){case 1:var A=-1;break;case 2:A=250;break;case 5:A=1073741823;break;case 4:A=1e4;break;default:A=5e3}return A=D+A,C={id:M++,callback:L,priorityLevel:C,startTime:D,expirationTime:A,sortIndex:-1},D>b?(C.sortIndex=D,o(z,C),a(x)===null&&C===a(z)&&(Z?(V(ee),ee=-1):Z=!0,we(re,D-b))):(C.sortIndex=A,o(x,C),ne||te||(ne=!0,Te(K))),C},t.unstable_shouldYield=_e,t.unstable_wrapCallback=function(C){var L=F;return function(){var D=F;F=L;try{return C.apply(this,arguments)}finally{F=D}}}})(Ac)),Ac}var hp;function Qg(){return hp||(hp=1,Tc.exports=Kg()),Tc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mp;function Xg(){if(mp)return fn;mp=1;var t=Nu(),o=Qg();function a(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function p(e,n){h(e,n),h(e+"Capture",n)}function h(e,n){for(d[e]=n,e=0;e<n.length;e++)l.add(n[e])}var g=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,z=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,M={},O={};function F(e){return x.call(O,e)?!0:x.call(M,e)?!1:z.test(e)?O[e]=!0:(M[e]=!0,!1)}function te(e,n,r,i){if(r!==null&&r.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return i?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ne(e,n,r,i){if(n===null||typeof n>"u"||te(e,n,r,i))return!0;if(i)return!1;if(r!==null)switch(r.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Z(e,n,r,i,c,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=i,this.attributeNamespace=c,this.mustUseProperty=r,this.propertyName=e,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var P={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){P[e]=new Z(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];P[n]=new Z(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){P[e]=new Z(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){P[e]=new Z(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){P[e]=new Z(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){P[e]=new Z(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){P[e]=new Z(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){P[e]=new Z(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){P[e]=new Z(e,5,!1,e.toLowerCase(),null,!1,!1)});var V=/[\-:]([a-z])/g;function S(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(V,S);P[n]=new Z(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(V,S);P[n]=new Z(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(V,S);P[n]=new Z(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){P[e]=new Z(e,1,!1,e.toLowerCase(),null,!1,!1)}),P.xlinkHref=new Z("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){P[e]=new Z(e,1,!1,e.toLowerCase(),null,!0,!0)});function I(e,n,r,i){var c=P.hasOwnProperty(n)?P[n]:null;(c!==null?c.type!==0:i||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(ne(n,r,c,i)&&(r=null),i||c===null?F(n)&&(r===null?e.removeAttribute(n):e.setAttribute(n,""+r)):c.mustUseProperty?e[c.propertyName]=r===null?c.type===3?!1:"":r:(n=c.attributeName,i=c.attributeNamespace,r===null?e.removeAttribute(n):(c=c.type,r=c===3||c===4&&r===!0?"":""+r,i?e.setAttributeNS(i,n,r):e.setAttribute(n,r))))}var re=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,K=Symbol.for("react.element"),ce=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),ee=Symbol.for("react.strict_mode"),j=Symbol.for("react.profiler"),Le=Symbol.for("react.provider"),_e=Symbol.for("react.context"),ke=Symbol.for("react.forward_ref"),le=Symbol.for("react.suspense"),Ne=Symbol.for("react.suspense_list"),Re=Symbol.for("react.memo"),Te=Symbol.for("react.lazy"),we=Symbol.for("react.offscreen"),C=Symbol.iterator;function L(e){return e===null||typeof e!="object"?null:(e=C&&e[C]||e["@@iterator"],typeof e=="function"?e:null)}var D=Object.assign,b;function A(e){if(b===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);b=n&&n[1]||""}return`
`+b+e}var xe=!1;function Y(e,n){if(!e||xe)return"";xe=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(R){var i=R}Reflect.construct(e,[],n)}else{try{n.call()}catch(R){i=R}e.call(n.prototype)}else{try{throw Error()}catch(R){i=R}e()}}catch(R){if(R&&i&&typeof R.stack=="string"){for(var c=R.stack.split(`
`),u=i.stack.split(`
`),f=c.length-1,m=u.length-1;1<=f&&0<=m&&c[f]!==u[m];)m--;for(;1<=f&&0<=m;f--,m--)if(c[f]!==u[m]){if(f!==1||m!==1)do if(f--,m--,0>m||c[f]!==u[m]){var v=`
`+c[f].replace(" at new "," at ");return e.displayName&&v.includes("<anonymous>")&&(v=v.replace("<anonymous>",e.displayName)),v}while(1<=f&&0<=m);break}}}finally{xe=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?A(e):""}function Se(e){switch(e.tag){case 5:return A(e.type);case 16:return A("Lazy");case 13:return A("Suspense");case 19:return A("SuspenseList");case 0:case 2:case 15:return e=Y(e.type,!1),e;case 11:return e=Y(e.type.render,!1),e;case 1:return e=Y(e.type,!0),e;default:return""}}function ae(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case q:return"Fragment";case ce:return"Portal";case j:return"Profiler";case ee:return"StrictMode";case le:return"Suspense";case Ne:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case _e:return(e.displayName||"Context")+".Consumer";case Le:return(e._context.displayName||"Context")+".Provider";case ke:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Re:return n=e.displayName||null,n!==null?n:ae(e.type)||"Memo";case Te:n=e._payload,e=e._init;try{return ae(e(n))}catch{}}return null}function se(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ae(n);case 8:return n===ee?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function de(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function je(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ze(e){var n=je(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),i=""+e[n];if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(f){i=""+f,u.call(this,f)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(f){i=""+f},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function St(e){e._valueTracker||(e._valueTracker=ze(e))}function mt(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),i="";return e&&(i=je(e)?e.checked?"true":"false":e.value),e=i,e!==r?(n.setValue(e),!0):!1}function kt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Rt(e,n){var r=n.checked;return D({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function Et(e,n){var r=n.defaultValue==null?"":n.defaultValue,i=n.checked!=null?n.checked:n.defaultChecked;r=de(n.value!=null?n.value:r),e._wrapperState={initialChecked:i,initialValue:r,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Bt(e,n){n=n.checked,n!=null&&I(e,"checked",n,!1)}function Ye(e,n){Bt(e,n);var r=de(n.value),i=n.type;if(r!=null)i==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(i==="submit"||i==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?X(e,n.type,r):n.hasOwnProperty("defaultValue")&&X(e,n.type,de(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Qt(e,n,r){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var i=n.type;if(!(i!=="submit"&&i!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,r||n===e.value||(e.value=n),e.defaultValue=n}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function X(e,n,r){(n!=="number"||kt(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Ht=Array.isArray;function gt(e,n,r,i){if(e=e.options,n){n={};for(var c=0;c<r.length;c++)n["$"+r[c]]=!0;for(r=0;r<e.length;r++)c=n.hasOwnProperty("$"+e[r].value),e[r].selected!==c&&(e[r].selected=c),c&&i&&(e[r].defaultSelected=!0)}else{for(r=""+de(r),n=null,c=0;c<e.length;c++){if(e[c].value===r){e[c].selected=!0,i&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function pn(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(a(91));return D({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Tt(e,n){var r=n.value;if(r==null){if(r=n.children,n=n.defaultValue,r!=null){if(n!=null)throw Error(a(92));if(Ht(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}n==null&&(n=""),r=n}e._wrapperState={initialValue:de(r)}}function it(e,n){var r=de(n.value),i=de(n.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),n.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),i!=null&&(e.defaultValue=""+i)}function Ut(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Ot(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vt(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Ot(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var rt,jt=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,r,i,c){MSApp.execUnsafeLocalFunction(function(){return e(n,r,i,c)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(rt=rt||document.createElement("div"),rt.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=rt.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function ft(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var ot={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Un=["Webkit","ms","Moz","O"];Object.keys(ot).forEach(function(e){Un.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),ot[n]=ot[e]})});function Vn(e,n,r){return n==null||typeof n=="boolean"||n===""?"":r||typeof n!="number"||n===0||ot.hasOwnProperty(e)&&ot[e]?(""+n).trim():n+"px"}function fr(e,n){e=e.style;for(var r in n)if(n.hasOwnProperty(r)){var i=r.indexOf("--")===0,c=Vn(r,n[r],i);r==="float"&&(r="cssFloat"),i?e.setProperty(r,c):e[r]=c}}var Pt=D({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function er(e,n){if(n){if(Pt[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(a(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(a(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(a(61))}if(n.style!=null&&typeof n.style!="object")throw Error(a(62))}}function en(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var tn=null;function nn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var H=null,qe=null,pt=null;function hn(e){if(e=bs(e)){if(typeof H!="function")throw Error(a(280));var n=e.stateNode;n&&(n=ji(n),H(e.stateNode,e.type,n))}}function oo(e){qe?pt?pt.push(e):pt=[e]:qe=e}function Lr(){if(qe){var e=qe,n=pt;if(pt=qe=null,hn(e),n)for(e=0;e<n.length;e++)hn(n[e])}}function Qe(e,n){return e(n)}function Ct(){}var Ce=!1;function mn(e,n,r){if(Ce)return e(n,r);Ce=!0;try{return Qe(e,n,r)}finally{Ce=!1,(qe!==null||pt!==null)&&(Ct(),Lr())}}function U(e,n){var r=e.stateNode;if(r===null)return null;var i=ji(r);if(i===null)return null;r=i[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,n,typeof r));return r}var oe=!1;if(g)try{var ye={};Object.defineProperty(ye,"passive",{get:function(){oe=!0}}),window.addEventListener("test",ye,ye),window.removeEventListener("test",ye,ye)}catch{oe=!1}function Pe(e,n,r,i,c,u,f,m,v){var R=Array.prototype.slice.call(arguments,3);try{n.apply(r,R)}catch(G){this.onError(G)}}var Je=!1,xt=null,yt=!1,Nt=null,He={onError:function(e){Je=!0,xt=e}};function Xe(e,n,r,i,c,u,f,m,v){Je=!1,xt=null,Pe.apply(He,arguments)}function Wn(e,n,r,i,c,u,f,m,v){if(Xe.apply(this,arguments),Je){if(Je){var R=xt;Je=!1,xt=null}else throw Error(a(198));yt||(yt=!0,Nt=R)}}function wn(e){var n=e,r=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(r=n.return),e=n.return;while(e)}return n.tag===3?r:null}function zr(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Gn(e){if(wn(e)!==e)throw Error(a(188))}function Ka(e){var n=e.alternate;if(!n){if(n=wn(e),n===null)throw Error(a(188));return n!==e?null:e}for(var r=e,i=n;;){var c=r.return;if(c===null)break;var u=c.alternate;if(u===null){if(i=c.return,i!==null){r=i;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===r)return Gn(c),e;if(u===i)return Gn(c),n;u=u.sibling}throw Error(a(188))}if(r.return!==i.return)r=c,i=u;else{for(var f=!1,m=c.child;m;){if(m===r){f=!0,r=c,i=u;break}if(m===i){f=!0,i=c,r=u;break}m=m.sibling}if(!f){for(m=u.child;m;){if(m===r){f=!0,r=u,i=c;break}if(m===i){f=!0,i=u,r=c;break}m=m.sibling}if(!f)throw Error(a(189))}}if(r.alternate!==i)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:n}function ri(e){return e=Ka(e),e!==null?oi(e):null}function oi(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=oi(e);if(n!==null)return n;e=e.sibling}return null}var Jo=o.unstable_scheduleCallback,Zo=o.unstable_cancelCallback,es=o.unstable_shouldYield,Qa=o.unstable_requestPaint,at=o.unstable_now,Xa=o.unstable_getCurrentPriorityLevel,ts=o.unstable_ImmediatePriority,si=o.unstable_UserBlockingPriority,pr=o.unstable_NormalPriority,so=o.unstable_LowPriority,ii=o.unstable_IdlePriority,io=null,Sn=null;function Ja(e){if(Sn&&typeof Sn.onCommitFiberRoot=="function")try{Sn.onCommitFiberRoot(io,e,void 0,(e.current.flags&128)===128)}catch{}}var rn=Math.clz32?Math.clz32:Za,ai=Math.log,li=Math.LN2;function Za(e){return e>>>=0,e===0?32:31-(ai(e)/li|0)|0}var Or=64,ao=4194304;function Pr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function lo(e,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,c=e.suspendedLanes,u=e.pingedLanes,f=r&268435455;if(f!==0){var m=f&~c;m!==0?i=Pr(m):(u&=f,u!==0&&(i=Pr(u)))}else f=r&~c,f!==0?i=Pr(f):u!==0&&(i=Pr(u));if(i===0)return 0;if(n!==0&&n!==i&&(n&c)===0&&(c=i&-i,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((i&4)!==0&&(i|=r&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=i;0<n;)r=31-rn(n),c=1<<r,i|=e[r],n&=~c;return i}function el(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ci(e,n){for(var r=e.suspendedLanes,i=e.pingedLanes,c=e.expirationTimes,u=e.pendingLanes;0<u;){var f=31-rn(u),m=1<<f,v=c[f];v===-1?((m&r)===0||(m&i)!==0)&&(c[f]=el(m,n)):v<=n&&(e.expiredLanes|=m),u&=~m}}function co(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ns(){var e=Or;return Or<<=1,(Or&4194240)===0&&(Or=64),e}function uo(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function hr(e,n,r){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-rn(n),e[n]=r}function ui(e,n){var r=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var i=e.eventTimes;for(e=e.expirationTimes;0<r;){var c=31-rn(r),u=1<<c;n[c]=0,i[c]=-1,e[c]=-1,r&=~u}}function y(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var i=31-rn(r),c=1<<i;c&n|e[i]&n&&(e[i]|=n),r&=~c}}var T=0;function _(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var B,ie,be,Me,kn,Ke=!1,on=[],sn=null,Wt=null,En=null,rs=new Map,os=new Map,mr=[],pm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wu(e,n){switch(e){case"focusin":case"focusout":sn=null;break;case"dragenter":case"dragleave":Wt=null;break;case"mouseover":case"mouseout":En=null;break;case"pointerover":case"pointerout":rs.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":os.delete(n.pointerId)}}function ss(e,n,r,i,c,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:r,eventSystemFlags:i,nativeEvent:u,targetContainers:[c]},n!==null&&(n=bs(n),n!==null&&ie(n)),e):(e.eventSystemFlags|=i,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function hm(e,n,r,i,c){switch(n){case"focusin":return sn=ss(sn,e,n,r,i,c),!0;case"dragenter":return Wt=ss(Wt,e,n,r,i,c),!0;case"mouseover":return En=ss(En,e,n,r,i,c),!0;case"pointerover":var u=c.pointerId;return rs.set(u,ss(rs.get(u)||null,e,n,r,i,c)),!0;case"gotpointercapture":return u=c.pointerId,os.set(u,ss(os.get(u)||null,e,n,r,i,c)),!0}return!1}function Gu(e){var n=Fr(e.target);if(n!==null){var r=wn(n);if(r!==null){if(n=r.tag,n===13){if(n=zr(r),n!==null){e.blockedOn=n,kn(e.priority,function(){be(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function di(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=nl(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var i=new r.constructor(r.type,r);tn=i,r.target.dispatchEvent(i),tn=null}else return n=bs(r),n!==null&&ie(n),e.blockedOn=r,!1;n.shift()}return!0}function qu(e,n,r){di(e)&&r.delete(n)}function mm(){Ke=!1,sn!==null&&di(sn)&&(sn=null),Wt!==null&&di(Wt)&&(Wt=null),En!==null&&di(En)&&(En=null),rs.forEach(qu),os.forEach(qu)}function is(e,n){e.blockedOn===n&&(e.blockedOn=null,Ke||(Ke=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,mm)))}function as(e){function n(c){return is(c,e)}if(0<on.length){is(on[0],e);for(var r=1;r<on.length;r++){var i=on[r];i.blockedOn===e&&(i.blockedOn=null)}}for(sn!==null&&is(sn,e),Wt!==null&&is(Wt,e),En!==null&&is(En,e),rs.forEach(n),os.forEach(n),r=0;r<mr.length;r++)i=mr[r],i.blockedOn===e&&(i.blockedOn=null);for(;0<mr.length&&(r=mr[0],r.blockedOn===null);)Gu(r),r.blockedOn===null&&mr.shift()}var fo=re.ReactCurrentBatchConfig,fi=!0;function gm(e,n,r,i){var c=T,u=fo.transition;fo.transition=null;try{T=1,tl(e,n,r,i)}finally{T=c,fo.transition=u}}function xm(e,n,r,i){var c=T,u=fo.transition;fo.transition=null;try{T=4,tl(e,n,r,i)}finally{T=c,fo.transition=u}}function tl(e,n,r,i){if(fi){var c=nl(e,n,r,i);if(c===null)bl(e,n,i,pi,r),Wu(e,i);else if(hm(c,e,n,r,i))i.stopPropagation();else if(Wu(e,i),n&4&&-1<pm.indexOf(e)){for(;c!==null;){var u=bs(c);if(u!==null&&B(u),u=nl(e,n,r,i),u===null&&bl(e,n,i,pi,r),u===c)break;c=u}c!==null&&i.stopPropagation()}else bl(e,n,i,null,r)}}var pi=null;function nl(e,n,r,i){if(pi=null,e=nn(i),e=Fr(e),e!==null)if(n=wn(e),n===null)e=null;else if(r=n.tag,r===13){if(e=zr(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return pi=e,null}function Yu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xa()){case ts:return 1;case si:return 4;case pr:case so:return 16;case ii:return 536870912;default:return 16}default:return 16}}var gr=null,rl=null,hi=null;function Ku(){if(hi)return hi;var e,n=rl,r=n.length,i,c="value"in gr?gr.value:gr.textContent,u=c.length;for(e=0;e<r&&n[e]===c[e];e++);var f=r-e;for(i=1;i<=f&&n[r-i]===c[u-i];i++);return hi=c.slice(e,1<i?1-i:void 0)}function mi(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function gi(){return!0}function Qu(){return!1}function gn(e){function n(r,i,c,u,f){this._reactName=r,this._targetInst=c,this.type=i,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var m in e)e.hasOwnProperty(m)&&(r=e[m],this[m]=r?r(u):u[m]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?gi:Qu,this.isPropagationStopped=Qu,this}return D(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=gi)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=gi)},persist:function(){},isPersistent:gi}),n}var po={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ol=gn(po),ls=D({},po,{view:0,detail:0}),ym=gn(ls),sl,il,cs,xi=D({},ls,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ll,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==cs&&(cs&&e.type==="mousemove"?(sl=e.screenX-cs.screenX,il=e.screenY-cs.screenY):il=sl=0,cs=e),sl)},movementY:function(e){return"movementY"in e?e.movementY:il}}),Xu=gn(xi),bm=D({},xi,{dataTransfer:0}),vm=gn(bm),wm=D({},ls,{relatedTarget:0}),al=gn(wm),Sm=D({},po,{animationName:0,elapsedTime:0,pseudoElement:0}),km=gn(Sm),Em=D({},po,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),jm=gn(Em),Cm=D({},po,{data:0}),Ju=gn(Cm),Nm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_m={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Im={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $m(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Im[e])?!!n[e]:!1}function ll(){return $m}var Rm=D({},ls,{key:function(e){if(e.key){var n=Nm[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=mi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?_m[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ll,charCode:function(e){return e.type==="keypress"?mi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?mi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Tm=gn(Rm),Am=D({},xi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zu=gn(Am),Mm=D({},ls,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ll}),Lm=gn(Mm),zm=D({},po,{propertyName:0,elapsedTime:0,pseudoElement:0}),Om=gn(zm),Pm=D({},xi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Fm=gn(Pm),Dm=[9,13,27,32],cl=g&&"CompositionEvent"in window,us=null;g&&"documentMode"in document&&(us=document.documentMode);var Bm=g&&"TextEvent"in window&&!us,ed=g&&(!cl||us&&8<us&&11>=us),td=" ",nd=!1;function rd(e,n){switch(e){case"keyup":return Dm.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function od(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ho=!1;function Hm(e,n){switch(e){case"compositionend":return od(n);case"keypress":return n.which!==32?null:(nd=!0,td);case"textInput":return e=n.data,e===td&&nd?null:e;default:return null}}function Um(e,n){if(ho)return e==="compositionend"||!cl&&rd(e,n)?(e=Ku(),hi=rl=gr=null,ho=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return ed&&n.locale!=="ko"?null:n.data;default:return null}}var Vm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Vm[e.type]:n==="textarea"}function id(e,n,r,i){oo(i),n=Si(n,"onChange"),0<n.length&&(r=new ol("onChange","change",null,r,i),e.push({event:r,listeners:n}))}var ds=null,fs=null;function Wm(e){Ed(e,0)}function yi(e){var n=bo(e);if(mt(n))return e}function Gm(e,n){if(e==="change")return n}var ad=!1;if(g){var ul;if(g){var dl="oninput"in document;if(!dl){var ld=document.createElement("div");ld.setAttribute("oninput","return;"),dl=typeof ld.oninput=="function"}ul=dl}else ul=!1;ad=ul&&(!document.documentMode||9<document.documentMode)}function cd(){ds&&(ds.detachEvent("onpropertychange",ud),fs=ds=null)}function ud(e){if(e.propertyName==="value"&&yi(fs)){var n=[];id(n,fs,e,nn(e)),mn(Wm,n)}}function qm(e,n,r){e==="focusin"?(cd(),ds=n,fs=r,ds.attachEvent("onpropertychange",ud)):e==="focusout"&&cd()}function Ym(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return yi(fs)}function Km(e,n){if(e==="click")return yi(n)}function Qm(e,n){if(e==="input"||e==="change")return yi(n)}function Xm(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var An=typeof Object.is=="function"?Object.is:Xm;function ps(e,n){if(An(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var r=Object.keys(e),i=Object.keys(n);if(r.length!==i.length)return!1;for(i=0;i<r.length;i++){var c=r[i];if(!x.call(n,c)||!An(e[c],n[c]))return!1}return!0}function dd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function fd(e,n){var r=dd(e);e=0;for(var i;r;){if(r.nodeType===3){if(i=e+r.textContent.length,e<=n&&i>=n)return{node:r,offset:n-e};e=i}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=dd(r)}}function pd(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?pd(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function hd(){for(var e=window,n=kt();n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)e=n.contentWindow;else break;n=kt(e.document)}return n}function fl(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Jm(e){var n=hd(),r=e.focusedElem,i=e.selectionRange;if(n!==r&&r&&r.ownerDocument&&pd(r.ownerDocument.documentElement,r)){if(i!==null&&fl(r)){if(n=i.start,e=i.end,e===void 0&&(e=n),"selectionStart"in r)r.selectionStart=n,r.selectionEnd=Math.min(e,r.value.length);else if(e=(n=r.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var c=r.textContent.length,u=Math.min(i.start,c);i=i.end===void 0?u:Math.min(i.end,c),!e.extend&&u>i&&(c=i,i=u,u=c),c=fd(r,u);var f=fd(r,i);c&&f&&(e.rangeCount!==1||e.anchorNode!==c.node||e.anchorOffset!==c.offset||e.focusNode!==f.node||e.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),e.removeAllRanges(),u>i?(e.addRange(n),e.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),e.addRange(n)))}}for(n=[],e=r;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<n.length;r++)e=n[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Zm=g&&"documentMode"in document&&11>=document.documentMode,mo=null,pl=null,hs=null,hl=!1;function md(e,n,r){var i=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;hl||mo==null||mo!==kt(i)||(i=mo,"selectionStart"in i&&fl(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),hs&&ps(hs,i)||(hs=i,i=Si(pl,"onSelect"),0<i.length&&(n=new ol("onSelect","select",null,n,r),e.push({event:n,listeners:i}),n.target=mo)))}function bi(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r["Webkit"+e]="webkit"+n,r["Moz"+e]="moz"+n,r}var go={animationend:bi("Animation","AnimationEnd"),animationiteration:bi("Animation","AnimationIteration"),animationstart:bi("Animation","AnimationStart"),transitionend:bi("Transition","TransitionEnd")},ml={},gd={};g&&(gd=document.createElement("div").style,"AnimationEvent"in window||(delete go.animationend.animation,delete go.animationiteration.animation,delete go.animationstart.animation),"TransitionEvent"in window||delete go.transitionend.transition);function vi(e){if(ml[e])return ml[e];if(!go[e])return e;var n=go[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in gd)return ml[e]=n[r];return e}var xd=vi("animationend"),yd=vi("animationiteration"),bd=vi("animationstart"),vd=vi("transitionend"),wd=new Map,Sd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function xr(e,n){wd.set(e,n),p(n,[e])}for(var gl=0;gl<Sd.length;gl++){var xl=Sd[gl],eg=xl.toLowerCase(),tg=xl[0].toUpperCase()+xl.slice(1);xr(eg,"on"+tg)}xr(xd,"onAnimationEnd"),xr(yd,"onAnimationIteration"),xr(bd,"onAnimationStart"),xr("dblclick","onDoubleClick"),xr("focusin","onFocus"),xr("focusout","onBlur"),xr(vd,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ms="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ng=new Set("cancel close invalid load scroll toggle".split(" ").concat(ms));function kd(e,n,r){var i=e.type||"unknown-event";e.currentTarget=r,Wn(i,n,void 0,e),e.currentTarget=null}function Ed(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var i=e[r],c=i.event;i=i.listeners;e:{var u=void 0;if(n)for(var f=i.length-1;0<=f;f--){var m=i[f],v=m.instance,R=m.currentTarget;if(m=m.listener,v!==u&&c.isPropagationStopped())break e;kd(c,m,R),u=v}else for(f=0;f<i.length;f++){if(m=i[f],v=m.instance,R=m.currentTarget,m=m.listener,v!==u&&c.isPropagationStopped())break e;kd(c,m,R),u=v}}}if(yt)throw e=Nt,yt=!1,Nt=null,e}function et(e,n){var r=n[jl];r===void 0&&(r=n[jl]=new Set);var i=e+"__bubble";r.has(i)||(jd(n,e,2,!1),r.add(i))}function yl(e,n,r){var i=0;n&&(i|=4),jd(r,e,i,n)}var wi="_reactListening"+Math.random().toString(36).slice(2);function gs(e){if(!e[wi]){e[wi]=!0,l.forEach(function(r){r!=="selectionchange"&&(ng.has(r)||yl(r,!1,e),yl(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[wi]||(n[wi]=!0,yl("selectionchange",!1,n))}}function jd(e,n,r,i){switch(Yu(n)){case 1:var c=gm;break;case 4:c=xm;break;default:c=tl}r=c.bind(null,n,r,e),c=void 0,!oe||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),i?c!==void 0?e.addEventListener(n,r,{capture:!0,passive:c}):e.addEventListener(n,r,!0):c!==void 0?e.addEventListener(n,r,{passive:c}):e.addEventListener(n,r,!1)}function bl(e,n,r,i,c){var u=i;if((n&1)===0&&(n&2)===0&&i!==null)e:for(;;){if(i===null)return;var f=i.tag;if(f===3||f===4){var m=i.stateNode.containerInfo;if(m===c||m.nodeType===8&&m.parentNode===c)break;if(f===4)for(f=i.return;f!==null;){var v=f.tag;if((v===3||v===4)&&(v=f.stateNode.containerInfo,v===c||v.nodeType===8&&v.parentNode===c))return;f=f.return}for(;m!==null;){if(f=Fr(m),f===null)return;if(v=f.tag,v===5||v===6){i=u=f;continue e}m=m.parentNode}}i=i.return}mn(function(){var R=u,G=nn(r),Q=[];e:{var W=wd.get(e);if(W!==void 0){var ue=ol,he=e;switch(e){case"keypress":if(mi(r)===0)break e;case"keydown":case"keyup":ue=Tm;break;case"focusin":he="focus",ue=al;break;case"focusout":he="blur",ue=al;break;case"beforeblur":case"afterblur":ue=al;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ue=Xu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ue=vm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ue=Lm;break;case xd:case yd:case bd:ue=km;break;case vd:ue=Om;break;case"scroll":ue=ym;break;case"wheel":ue=Fm;break;case"copy":case"cut":case"paste":ue=jm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ue=Zu}var ge=(n&4)!==0,ht=!ge&&e==="scroll",E=ge?W!==null?W+"Capture":null:W;ge=[];for(var w=R,N;w!==null;){N=w;var J=N.stateNode;if(N.tag===5&&J!==null&&(N=J,E!==null&&(J=U(w,E),J!=null&&ge.push(xs(w,J,N)))),ht)break;w=w.return}0<ge.length&&(W=new ue(W,he,null,r,G),Q.push({event:W,listeners:ge}))}}if((n&7)===0){e:{if(W=e==="mouseover"||e==="pointerover",ue=e==="mouseout"||e==="pointerout",W&&r!==tn&&(he=r.relatedTarget||r.fromElement)&&(Fr(he)||he[tr]))break e;if((ue||W)&&(W=G.window===G?G:(W=G.ownerDocument)?W.defaultView||W.parentWindow:window,ue?(he=r.relatedTarget||r.toElement,ue=R,he=he?Fr(he):null,he!==null&&(ht=wn(he),he!==ht||he.tag!==5&&he.tag!==6)&&(he=null)):(ue=null,he=R),ue!==he)){if(ge=Xu,J="onMouseLeave",E="onMouseEnter",w="mouse",(e==="pointerout"||e==="pointerover")&&(ge=Zu,J="onPointerLeave",E="onPointerEnter",w="pointer"),ht=ue==null?W:bo(ue),N=he==null?W:bo(he),W=new ge(J,w+"leave",ue,r,G),W.target=ht,W.relatedTarget=N,J=null,Fr(G)===R&&(ge=new ge(E,w+"enter",he,r,G),ge.target=N,ge.relatedTarget=ht,J=ge),ht=J,ue&&he)t:{for(ge=ue,E=he,w=0,N=ge;N;N=xo(N))w++;for(N=0,J=E;J;J=xo(J))N++;for(;0<w-N;)ge=xo(ge),w--;for(;0<N-w;)E=xo(E),N--;for(;w--;){if(ge===E||E!==null&&ge===E.alternate)break t;ge=xo(ge),E=xo(E)}ge=null}else ge=null;ue!==null&&Cd(Q,W,ue,ge,!1),he!==null&&ht!==null&&Cd(Q,ht,he,ge,!0)}}e:{if(W=R?bo(R):window,ue=W.nodeName&&W.nodeName.toLowerCase(),ue==="select"||ue==="input"&&W.type==="file")var ve=Gm;else if(sd(W))if(ad)ve=Qm;else{ve=Ym;var Ie=qm}else(ue=W.nodeName)&&ue.toLowerCase()==="input"&&(W.type==="checkbox"||W.type==="radio")&&(ve=Km);if(ve&&(ve=ve(e,R))){id(Q,ve,r,G);break e}Ie&&Ie(e,W,R),e==="focusout"&&(Ie=W._wrapperState)&&Ie.controlled&&W.type==="number"&&X(W,"number",W.value)}switch(Ie=R?bo(R):window,e){case"focusin":(sd(Ie)||Ie.contentEditable==="true")&&(mo=Ie,pl=R,hs=null);break;case"focusout":hs=pl=mo=null;break;case"mousedown":hl=!0;break;case"contextmenu":case"mouseup":case"dragend":hl=!1,md(Q,r,G);break;case"selectionchange":if(Zm)break;case"keydown":case"keyup":md(Q,r,G)}var $e;if(cl)e:{switch(e){case"compositionstart":var Ae="onCompositionStart";break e;case"compositionend":Ae="onCompositionEnd";break e;case"compositionupdate":Ae="onCompositionUpdate";break e}Ae=void 0}else ho?rd(e,r)&&(Ae="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(Ae="onCompositionStart");Ae&&(ed&&r.locale!=="ko"&&(ho||Ae!=="onCompositionStart"?Ae==="onCompositionEnd"&&ho&&($e=Ku()):(gr=G,rl="value"in gr?gr.value:gr.textContent,ho=!0)),Ie=Si(R,Ae),0<Ie.length&&(Ae=new Ju(Ae,e,null,r,G),Q.push({event:Ae,listeners:Ie}),$e?Ae.data=$e:($e=od(r),$e!==null&&(Ae.data=$e)))),($e=Bm?Hm(e,r):Um(e,r))&&(R=Si(R,"onBeforeInput"),0<R.length&&(G=new Ju("onBeforeInput","beforeinput",null,r,G),Q.push({event:G,listeners:R}),G.data=$e))}Ed(Q,n)})}function xs(e,n,r){return{instance:e,listener:n,currentTarget:r}}function Si(e,n){for(var r=n+"Capture",i=[];e!==null;){var c=e,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=U(e,r),u!=null&&i.unshift(xs(e,u,c)),u=U(e,n),u!=null&&i.push(xs(e,u,c))),e=e.return}return i}function xo(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Cd(e,n,r,i,c){for(var u=n._reactName,f=[];r!==null&&r!==i;){var m=r,v=m.alternate,R=m.stateNode;if(v!==null&&v===i)break;m.tag===5&&R!==null&&(m=R,c?(v=U(r,u),v!=null&&f.unshift(xs(r,v,m))):c||(v=U(r,u),v!=null&&f.push(xs(r,v,m)))),r=r.return}f.length!==0&&e.push({event:n,listeners:f})}var rg=/\r\n?/g,og=/\u0000|\uFFFD/g;function Nd(e){return(typeof e=="string"?e:""+e).replace(rg,`
`).replace(og,"")}function ki(e,n,r){if(n=Nd(n),Nd(e)!==n&&r)throw Error(a(425))}function Ei(){}var vl=null,wl=null;function Sl(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var kl=typeof setTimeout=="function"?setTimeout:void 0,sg=typeof clearTimeout=="function"?clearTimeout:void 0,_d=typeof Promise=="function"?Promise:void 0,ig=typeof queueMicrotask=="function"?queueMicrotask:typeof _d<"u"?function(e){return _d.resolve(null).then(e).catch(ag)}:kl;function ag(e){setTimeout(function(){throw e})}function El(e,n){var r=n,i=0;do{var c=r.nextSibling;if(e.removeChild(r),c&&c.nodeType===8)if(r=c.data,r==="/$"){if(i===0){e.removeChild(c),as(n);return}i--}else r!=="$"&&r!=="$?"&&r!=="$!"||i++;r=c}while(r);as(n)}function yr(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function Id(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(n===0)return e;n--}else r==="/$"&&n++}e=e.previousSibling}return null}var yo=Math.random().toString(36).slice(2),qn="__reactFiber$"+yo,ys="__reactProps$"+yo,tr="__reactContainer$"+yo,jl="__reactEvents$"+yo,lg="__reactListeners$"+yo,cg="__reactHandles$"+yo;function Fr(e){var n=e[qn];if(n)return n;for(var r=e.parentNode;r;){if(n=r[tr]||r[qn]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=Id(e);e!==null;){if(r=e[qn])return r;e=Id(e)}return n}e=r,r=e.parentNode}return null}function bs(e){return e=e[qn]||e[tr],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function bo(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(a(33))}function ji(e){return e[ys]||null}var Cl=[],vo=-1;function br(e){return{current:e}}function tt(e){0>vo||(e.current=Cl[vo],Cl[vo]=null,vo--)}function Ze(e,n){vo++,Cl[vo]=e.current,e.current=n}var vr={},Gt=br(vr),an=br(!1),Dr=vr;function wo(e,n){var r=e.type.contextTypes;if(!r)return vr;var i=e.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===n)return i.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in r)c[u]=n[u];return i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=c),c}function ln(e){return e=e.childContextTypes,e!=null}function Ci(){tt(an),tt(Gt)}function $d(e,n,r){if(Gt.current!==vr)throw Error(a(168));Ze(Gt,n),Ze(an,r)}function Rd(e,n,r){var i=e.stateNode;if(n=n.childContextTypes,typeof i.getChildContext!="function")return r;i=i.getChildContext();for(var c in i)if(!(c in n))throw Error(a(108,se(e)||"Unknown",c));return D({},r,i)}function Ni(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||vr,Dr=Gt.current,Ze(Gt,e),Ze(an,an.current),!0}function Td(e,n,r){var i=e.stateNode;if(!i)throw Error(a(169));r?(e=Rd(e,n,Dr),i.__reactInternalMemoizedMergedChildContext=e,tt(an),tt(Gt),Ze(Gt,e)):tt(an),Ze(an,r)}var nr=null,_i=!1,Nl=!1;function Ad(e){nr===null?nr=[e]:nr.push(e)}function ug(e){_i=!0,Ad(e)}function wr(){if(!Nl&&nr!==null){Nl=!0;var e=0,n=T;try{var r=nr;for(T=1;e<r.length;e++){var i=r[e];do i=i(!0);while(i!==null)}nr=null,_i=!1}catch(c){throw nr!==null&&(nr=nr.slice(e+1)),Jo(ts,wr),c}finally{T=n,Nl=!1}}return null}var So=[],ko=0,Ii=null,$i=0,jn=[],Cn=0,Br=null,rr=1,or="";function Hr(e,n){So[ko++]=$i,So[ko++]=Ii,Ii=e,$i=n}function Md(e,n,r){jn[Cn++]=rr,jn[Cn++]=or,jn[Cn++]=Br,Br=e;var i=rr;e=or;var c=32-rn(i)-1;i&=~(1<<c),r+=1;var u=32-rn(n)+c;if(30<u){var f=c-c%5;u=(i&(1<<f)-1).toString(32),i>>=f,c-=f,rr=1<<32-rn(n)+c|r<<c|i,or=u+e}else rr=1<<u|r<<c|i,or=e}function _l(e){e.return!==null&&(Hr(e,1),Md(e,1,0))}function Il(e){for(;e===Ii;)Ii=So[--ko],So[ko]=null,$i=So[--ko],So[ko]=null;for(;e===Br;)Br=jn[--Cn],jn[Cn]=null,or=jn[--Cn],jn[Cn]=null,rr=jn[--Cn],jn[Cn]=null}var xn=null,yn=null,st=!1,Mn=null;function Ld(e,n){var r=$n(5,null,null,0);r.elementType="DELETED",r.stateNode=n,r.return=e,n=e.deletions,n===null?(e.deletions=[r],e.flags|=16):n.push(r)}function zd(e,n){switch(e.tag){case 5:var r=e.type;return n=n.nodeType!==1||r.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,xn=e,yn=yr(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,xn=e,yn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(r=Br!==null?{id:rr,overflow:or}:null,e.memoizedState={dehydrated:n,treeContext:r,retryLane:1073741824},r=$n(18,null,null,0),r.stateNode=n,r.return=e,e.child=r,xn=e,yn=null,!0):!1;default:return!1}}function $l(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Rl(e){if(st){var n=yn;if(n){var r=n;if(!zd(e,n)){if($l(e))throw Error(a(418));n=yr(r.nextSibling);var i=xn;n&&zd(e,n)?Ld(i,r):(e.flags=e.flags&-4097|2,st=!1,xn=e)}}else{if($l(e))throw Error(a(418));e.flags=e.flags&-4097|2,st=!1,xn=e}}}function Od(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;xn=e}function Ri(e){if(e!==xn)return!1;if(!st)return Od(e),st=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Sl(e.type,e.memoizedProps)),n&&(n=yn)){if($l(e))throw Pd(),Error(a(418));for(;n;)Ld(e,n),n=yr(n.nextSibling)}if(Od(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(n===0){yn=yr(e.nextSibling);break e}n--}else r!=="$"&&r!=="$!"&&r!=="$?"||n++}e=e.nextSibling}yn=null}}else yn=xn?yr(e.stateNode.nextSibling):null;return!0}function Pd(){for(var e=yn;e;)e=yr(e.nextSibling)}function Eo(){yn=xn=null,st=!1}function Tl(e){Mn===null?Mn=[e]:Mn.push(e)}var dg=re.ReactCurrentBatchConfig;function vs(e,n,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(a(309));var i=r.stateNode}if(!i)throw Error(a(147,e));var c=i,u=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var m=c.refs;f===null?delete m[u]:m[u]=f},n._stringRef=u,n)}if(typeof e!="string")throw Error(a(284));if(!r._owner)throw Error(a(290,e))}return e}function Ti(e,n){throw e=Object.prototype.toString.call(n),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Fd(e){var n=e._init;return n(e._payload)}function Dd(e){function n(E,w){if(e){var N=E.deletions;N===null?(E.deletions=[w],E.flags|=16):N.push(w)}}function r(E,w){if(!e)return null;for(;w!==null;)n(E,w),w=w.sibling;return null}function i(E,w){for(E=new Map;w!==null;)w.key!==null?E.set(w.key,w):E.set(w.index,w),w=w.sibling;return E}function c(E,w){return E=Ir(E,w),E.index=0,E.sibling=null,E}function u(E,w,N){return E.index=N,e?(N=E.alternate,N!==null?(N=N.index,N<w?(E.flags|=2,w):N):(E.flags|=2,w)):(E.flags|=1048576,w)}function f(E){return e&&E.alternate===null&&(E.flags|=2),E}function m(E,w,N,J){return w===null||w.tag!==6?(w=kc(N,E.mode,J),w.return=E,w):(w=c(w,N),w.return=E,w)}function v(E,w,N,J){var ve=N.type;return ve===q?G(E,w,N.props.children,J,N.key):w!==null&&(w.elementType===ve||typeof ve=="object"&&ve!==null&&ve.$$typeof===Te&&Fd(ve)===w.type)?(J=c(w,N.props),J.ref=vs(E,w,N),J.return=E,J):(J=na(N.type,N.key,N.props,null,E.mode,J),J.ref=vs(E,w,N),J.return=E,J)}function R(E,w,N,J){return w===null||w.tag!==4||w.stateNode.containerInfo!==N.containerInfo||w.stateNode.implementation!==N.implementation?(w=Ec(N,E.mode,J),w.return=E,w):(w=c(w,N.children||[]),w.return=E,w)}function G(E,w,N,J,ve){return w===null||w.tag!==7?(w=Qr(N,E.mode,J,ve),w.return=E,w):(w=c(w,N),w.return=E,w)}function Q(E,w,N){if(typeof w=="string"&&w!==""||typeof w=="number")return w=kc(""+w,E.mode,N),w.return=E,w;if(typeof w=="object"&&w!==null){switch(w.$$typeof){case K:return N=na(w.type,w.key,w.props,null,E.mode,N),N.ref=vs(E,null,w),N.return=E,N;case ce:return w=Ec(w,E.mode,N),w.return=E,w;case Te:var J=w._init;return Q(E,J(w._payload),N)}if(Ht(w)||L(w))return w=Qr(w,E.mode,N,null),w.return=E,w;Ti(E,w)}return null}function W(E,w,N,J){var ve=w!==null?w.key:null;if(typeof N=="string"&&N!==""||typeof N=="number")return ve!==null?null:m(E,w,""+N,J);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case K:return N.key===ve?v(E,w,N,J):null;case ce:return N.key===ve?R(E,w,N,J):null;case Te:return ve=N._init,W(E,w,ve(N._payload),J)}if(Ht(N)||L(N))return ve!==null?null:G(E,w,N,J,null);Ti(E,N)}return null}function ue(E,w,N,J,ve){if(typeof J=="string"&&J!==""||typeof J=="number")return E=E.get(N)||null,m(w,E,""+J,ve);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case K:return E=E.get(J.key===null?N:J.key)||null,v(w,E,J,ve);case ce:return E=E.get(J.key===null?N:J.key)||null,R(w,E,J,ve);case Te:var Ie=J._init;return ue(E,w,N,Ie(J._payload),ve)}if(Ht(J)||L(J))return E=E.get(N)||null,G(w,E,J,ve,null);Ti(w,J)}return null}function he(E,w,N,J){for(var ve=null,Ie=null,$e=w,Ae=w=0,Lt=null;$e!==null&&Ae<N.length;Ae++){$e.index>Ae?(Lt=$e,$e=null):Lt=$e.sibling;var We=W(E,$e,N[Ae],J);if(We===null){$e===null&&($e=Lt);break}e&&$e&&We.alternate===null&&n(E,$e),w=u(We,w,Ae),Ie===null?ve=We:Ie.sibling=We,Ie=We,$e=Lt}if(Ae===N.length)return r(E,$e),st&&Hr(E,Ae),ve;if($e===null){for(;Ae<N.length;Ae++)$e=Q(E,N[Ae],J),$e!==null&&(w=u($e,w,Ae),Ie===null?ve=$e:Ie.sibling=$e,Ie=$e);return st&&Hr(E,Ae),ve}for($e=i(E,$e);Ae<N.length;Ae++)Lt=ue($e,E,Ae,N[Ae],J),Lt!==null&&(e&&Lt.alternate!==null&&$e.delete(Lt.key===null?Ae:Lt.key),w=u(Lt,w,Ae),Ie===null?ve=Lt:Ie.sibling=Lt,Ie=Lt);return e&&$e.forEach(function($r){return n(E,$r)}),st&&Hr(E,Ae),ve}function ge(E,w,N,J){var ve=L(N);if(typeof ve!="function")throw Error(a(150));if(N=ve.call(N),N==null)throw Error(a(151));for(var Ie=ve=null,$e=w,Ae=w=0,Lt=null,We=N.next();$e!==null&&!We.done;Ae++,We=N.next()){$e.index>Ae?(Lt=$e,$e=null):Lt=$e.sibling;var $r=W(E,$e,We.value,J);if($r===null){$e===null&&($e=Lt);break}e&&$e&&$r.alternate===null&&n(E,$e),w=u($r,w,Ae),Ie===null?ve=$r:Ie.sibling=$r,Ie=$r,$e=Lt}if(We.done)return r(E,$e),st&&Hr(E,Ae),ve;if($e===null){for(;!We.done;Ae++,We=N.next())We=Q(E,We.value,J),We!==null&&(w=u(We,w,Ae),Ie===null?ve=We:Ie.sibling=We,Ie=We);return st&&Hr(E,Ae),ve}for($e=i(E,$e);!We.done;Ae++,We=N.next())We=ue($e,E,Ae,We.value,J),We!==null&&(e&&We.alternate!==null&&$e.delete(We.key===null?Ae:We.key),w=u(We,w,Ae),Ie===null?ve=We:Ie.sibling=We,Ie=We);return e&&$e.forEach(function(Vg){return n(E,Vg)}),st&&Hr(E,Ae),ve}function ht(E,w,N,J){if(typeof N=="object"&&N!==null&&N.type===q&&N.key===null&&(N=N.props.children),typeof N=="object"&&N!==null){switch(N.$$typeof){case K:e:{for(var ve=N.key,Ie=w;Ie!==null;){if(Ie.key===ve){if(ve=N.type,ve===q){if(Ie.tag===7){r(E,Ie.sibling),w=c(Ie,N.props.children),w.return=E,E=w;break e}}else if(Ie.elementType===ve||typeof ve=="object"&&ve!==null&&ve.$$typeof===Te&&Fd(ve)===Ie.type){r(E,Ie.sibling),w=c(Ie,N.props),w.ref=vs(E,Ie,N),w.return=E,E=w;break e}r(E,Ie);break}else n(E,Ie);Ie=Ie.sibling}N.type===q?(w=Qr(N.props.children,E.mode,J,N.key),w.return=E,E=w):(J=na(N.type,N.key,N.props,null,E.mode,J),J.ref=vs(E,w,N),J.return=E,E=J)}return f(E);case ce:e:{for(Ie=N.key;w!==null;){if(w.key===Ie)if(w.tag===4&&w.stateNode.containerInfo===N.containerInfo&&w.stateNode.implementation===N.implementation){r(E,w.sibling),w=c(w,N.children||[]),w.return=E,E=w;break e}else{r(E,w);break}else n(E,w);w=w.sibling}w=Ec(N,E.mode,J),w.return=E,E=w}return f(E);case Te:return Ie=N._init,ht(E,w,Ie(N._payload),J)}if(Ht(N))return he(E,w,N,J);if(L(N))return ge(E,w,N,J);Ti(E,N)}return typeof N=="string"&&N!==""||typeof N=="number"?(N=""+N,w!==null&&w.tag===6?(r(E,w.sibling),w=c(w,N),w.return=E,E=w):(r(E,w),w=kc(N,E.mode,J),w.return=E,E=w),f(E)):r(E,w)}return ht}var jo=Dd(!0),Bd=Dd(!1),Ai=br(null),Mi=null,Co=null,Al=null;function Ml(){Al=Co=Mi=null}function Ll(e){var n=Ai.current;tt(Ai),e._currentValue=n}function zl(e,n,r){for(;e!==null;){var i=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,i!==null&&(i.childLanes|=n)):i!==null&&(i.childLanes&n)!==n&&(i.childLanes|=n),e===r)break;e=e.return}}function No(e,n){Mi=e,Al=Co=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(cn=!0),e.firstContext=null)}function Nn(e){var n=e._currentValue;if(Al!==e)if(e={context:e,memoizedValue:n,next:null},Co===null){if(Mi===null)throw Error(a(308));Co=e,Mi.dependencies={lanes:0,firstContext:e}}else Co=Co.next=e;return n}var Ur=null;function Ol(e){Ur===null?Ur=[e]:Ur.push(e)}function Hd(e,n,r,i){var c=n.interleaved;return c===null?(r.next=r,Ol(n)):(r.next=c.next,c.next=r),n.interleaved=r,sr(e,i)}function sr(e,n){e.lanes|=n;var r=e.alternate;for(r!==null&&(r.lanes|=n),r=e,e=e.return;e!==null;)e.childLanes|=n,r=e.alternate,r!==null&&(r.childLanes|=n),r=e,e=e.return;return r.tag===3?r.stateNode:null}var Sr=!1;function Pl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ud(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function ir(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function kr(e,n,r){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Ve&2)!==0){var c=i.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),i.pending=n,sr(e,r)}return c=i.interleaved,c===null?(n.next=n,Ol(i)):(n.next=c.next,c.next=n),i.interleaved=n,sr(e,r)}function Li(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194240)!==0)){var i=n.lanes;i&=e.pendingLanes,r|=i,n.lanes=r,y(e,r)}}function Vd(e,n){var r=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,r===i)){var c=null,u=null;if(r=r.firstBaseUpdate,r!==null){do{var f={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};u===null?c=u=f:u=u.next=f,r=r.next}while(r!==null);u===null?c=u=n:u=u.next=n}else c=u=n;r={baseState:i.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:i.shared,effects:i.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}function zi(e,n,r,i){var c=e.updateQueue;Sr=!1;var u=c.firstBaseUpdate,f=c.lastBaseUpdate,m=c.shared.pending;if(m!==null){c.shared.pending=null;var v=m,R=v.next;v.next=null,f===null?u=R:f.next=R,f=v;var G=e.alternate;G!==null&&(G=G.updateQueue,m=G.lastBaseUpdate,m!==f&&(m===null?G.firstBaseUpdate=R:m.next=R,G.lastBaseUpdate=v))}if(u!==null){var Q=c.baseState;f=0,G=R=v=null,m=u;do{var W=m.lane,ue=m.eventTime;if((i&W)===W){G!==null&&(G=G.next={eventTime:ue,lane:0,tag:m.tag,payload:m.payload,callback:m.callback,next:null});e:{var he=e,ge=m;switch(W=n,ue=r,ge.tag){case 1:if(he=ge.payload,typeof he=="function"){Q=he.call(ue,Q,W);break e}Q=he;break e;case 3:he.flags=he.flags&-65537|128;case 0:if(he=ge.payload,W=typeof he=="function"?he.call(ue,Q,W):he,W==null)break e;Q=D({},Q,W);break e;case 2:Sr=!0}}m.callback!==null&&m.lane!==0&&(e.flags|=64,W=c.effects,W===null?c.effects=[m]:W.push(m))}else ue={eventTime:ue,lane:W,tag:m.tag,payload:m.payload,callback:m.callback,next:null},G===null?(R=G=ue,v=Q):G=G.next=ue,f|=W;if(m=m.next,m===null){if(m=c.shared.pending,m===null)break;W=m,m=W.next,W.next=null,c.lastBaseUpdate=W,c.shared.pending=null}}while(!0);if(G===null&&(v=Q),c.baseState=v,c.firstBaseUpdate=R,c.lastBaseUpdate=G,n=c.shared.interleaved,n!==null){c=n;do f|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);Gr|=f,e.lanes=f,e.memoizedState=Q}}function Wd(e,n,r){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var i=e[n],c=i.callback;if(c!==null){if(i.callback=null,i=r,typeof c!="function")throw Error(a(191,c));c.call(i)}}}var ws={},Yn=br(ws),Ss=br(ws),ks=br(ws);function Vr(e){if(e===ws)throw Error(a(174));return e}function Fl(e,n){switch(Ze(ks,n),Ze(Ss,e),Ze(Yn,ws),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Vt(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Vt(n,e)}tt(Yn),Ze(Yn,n)}function _o(){tt(Yn),tt(Ss),tt(ks)}function Gd(e){Vr(ks.current);var n=Vr(Yn.current),r=Vt(n,e.type);n!==r&&(Ze(Ss,e),Ze(Yn,r))}function Dl(e){Ss.current===e&&(tt(Yn),tt(Ss))}var lt=br(0);function Oi(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Bl=[];function Hl(){for(var e=0;e<Bl.length;e++)Bl[e]._workInProgressVersionPrimary=null;Bl.length=0}var Pi=re.ReactCurrentDispatcher,Ul=re.ReactCurrentBatchConfig,Wr=0,ct=null,_t=null,At=null,Fi=!1,Es=!1,js=0,fg=0;function qt(){throw Error(a(321))}function Vl(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!An(e[r],n[r]))return!1;return!0}function Wl(e,n,r,i,c,u){if(Wr=u,ct=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Pi.current=e===null||e.memoizedState===null?gg:xg,e=r(i,c),Es){u=0;do{if(Es=!1,js=0,25<=u)throw Error(a(301));u+=1,At=_t=null,n.updateQueue=null,Pi.current=yg,e=r(i,c)}while(Es)}if(Pi.current=Hi,n=_t!==null&&_t.next!==null,Wr=0,At=_t=ct=null,Fi=!1,n)throw Error(a(300));return e}function Gl(){var e=js!==0;return js=0,e}function Kn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return At===null?ct.memoizedState=At=e:At=At.next=e,At}function _n(){if(_t===null){var e=ct.alternate;e=e!==null?e.memoizedState:null}else e=_t.next;var n=At===null?ct.memoizedState:At.next;if(n!==null)At=n,_t=e;else{if(e===null)throw Error(a(310));_t=e,e={memoizedState:_t.memoizedState,baseState:_t.baseState,baseQueue:_t.baseQueue,queue:_t.queue,next:null},At===null?ct.memoizedState=At=e:At=At.next=e}return At}function Cs(e,n){return typeof n=="function"?n(e):n}function ql(e){var n=_n(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var i=_t,c=i.baseQueue,u=r.pending;if(u!==null){if(c!==null){var f=c.next;c.next=u.next,u.next=f}i.baseQueue=c=u,r.pending=null}if(c!==null){u=c.next,i=i.baseState;var m=f=null,v=null,R=u;do{var G=R.lane;if((Wr&G)===G)v!==null&&(v=v.next={lane:0,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null}),i=R.hasEagerState?R.eagerState:e(i,R.action);else{var Q={lane:G,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null};v===null?(m=v=Q,f=i):v=v.next=Q,ct.lanes|=G,Gr|=G}R=R.next}while(R!==null&&R!==u);v===null?f=i:v.next=m,An(i,n.memoizedState)||(cn=!0),n.memoizedState=i,n.baseState=f,n.baseQueue=v,r.lastRenderedState=i}if(e=r.interleaved,e!==null){c=e;do u=c.lane,ct.lanes|=u,Gr|=u,c=c.next;while(c!==e)}else c===null&&(r.lanes=0);return[n.memoizedState,r.dispatch]}function Yl(e){var n=_n(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var i=r.dispatch,c=r.pending,u=n.memoizedState;if(c!==null){r.pending=null;var f=c=c.next;do u=e(u,f.action),f=f.next;while(f!==c);An(u,n.memoizedState)||(cn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),r.lastRenderedState=u}return[u,i]}function qd(){}function Yd(e,n){var r=ct,i=_n(),c=n(),u=!An(i.memoizedState,c);if(u&&(i.memoizedState=c,cn=!0),i=i.queue,Kl(Xd.bind(null,r,i,e),[e]),i.getSnapshot!==n||u||At!==null&&At.memoizedState.tag&1){if(r.flags|=2048,Ns(9,Qd.bind(null,r,i,c,n),void 0,null),Mt===null)throw Error(a(349));(Wr&30)!==0||Kd(r,n,c)}return c}function Kd(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=ct.updateQueue,n===null?(n={lastEffect:null,stores:null},ct.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function Qd(e,n,r,i){n.value=r,n.getSnapshot=i,Jd(n)&&Zd(e)}function Xd(e,n,r){return r(function(){Jd(n)&&Zd(e)})}function Jd(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!An(e,r)}catch{return!0}}function Zd(e){var n=sr(e,1);n!==null&&Pn(n,e,1,-1)}function ef(e){var n=Kn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Cs,lastRenderedState:e},n.queue=e,e=e.dispatch=mg.bind(null,ct,e),[n.memoizedState,e]}function Ns(e,n,r,i){return e={tag:e,create:n,destroy:r,deps:i,next:null},n=ct.updateQueue,n===null?(n={lastEffect:null,stores:null},ct.updateQueue=n,n.lastEffect=e.next=e):(r=n.lastEffect,r===null?n.lastEffect=e.next=e:(i=r.next,r.next=e,e.next=i,n.lastEffect=e)),e}function tf(){return _n().memoizedState}function Di(e,n,r,i){var c=Kn();ct.flags|=e,c.memoizedState=Ns(1|n,r,void 0,i===void 0?null:i)}function Bi(e,n,r,i){var c=_n();i=i===void 0?null:i;var u=void 0;if(_t!==null){var f=_t.memoizedState;if(u=f.destroy,i!==null&&Vl(i,f.deps)){c.memoizedState=Ns(n,r,u,i);return}}ct.flags|=e,c.memoizedState=Ns(1|n,r,u,i)}function nf(e,n){return Di(8390656,8,e,n)}function Kl(e,n){return Bi(2048,8,e,n)}function rf(e,n){return Bi(4,2,e,n)}function of(e,n){return Bi(4,4,e,n)}function sf(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function af(e,n,r){return r=r!=null?r.concat([e]):null,Bi(4,4,sf.bind(null,n,e),r)}function Ql(){}function lf(e,n){var r=_n();n=n===void 0?null:n;var i=r.memoizedState;return i!==null&&n!==null&&Vl(n,i[1])?i[0]:(r.memoizedState=[e,n],e)}function cf(e,n){var r=_n();n=n===void 0?null:n;var i=r.memoizedState;return i!==null&&n!==null&&Vl(n,i[1])?i[0]:(e=e(),r.memoizedState=[e,n],e)}function uf(e,n,r){return(Wr&21)===0?(e.baseState&&(e.baseState=!1,cn=!0),e.memoizedState=r):(An(r,n)||(r=ns(),ct.lanes|=r,Gr|=r,e.baseState=!0),n)}function pg(e,n){var r=T;T=r!==0&&4>r?r:4,e(!0);var i=Ul.transition;Ul.transition={};try{e(!1),n()}finally{T=r,Ul.transition=i}}function df(){return _n().memoizedState}function hg(e,n,r){var i=Nr(e);if(r={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null},ff(e))pf(n,r);else if(r=Hd(e,n,r,i),r!==null){var c=Jt();Pn(r,e,i,c),hf(r,n,i)}}function mg(e,n,r){var i=Nr(e),c={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null};if(ff(e))pf(n,c);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,m=u(f,r);if(c.hasEagerState=!0,c.eagerState=m,An(m,f)){var v=n.interleaved;v===null?(c.next=c,Ol(n)):(c.next=v.next,v.next=c),n.interleaved=c;return}}catch{}finally{}r=Hd(e,n,c,i),r!==null&&(c=Jt(),Pn(r,e,i,c),hf(r,n,i))}}function ff(e){var n=e.alternate;return e===ct||n!==null&&n===ct}function pf(e,n){Es=Fi=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function hf(e,n,r){if((r&4194240)!==0){var i=n.lanes;i&=e.pendingLanes,r|=i,n.lanes=r,y(e,r)}}var Hi={readContext:Nn,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useInsertionEffect:qt,useLayoutEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useMutableSource:qt,useSyncExternalStore:qt,useId:qt,unstable_isNewReconciler:!1},gg={readContext:Nn,useCallback:function(e,n){return Kn().memoizedState=[e,n===void 0?null:n],e},useContext:Nn,useEffect:nf,useImperativeHandle:function(e,n,r){return r=r!=null?r.concat([e]):null,Di(4194308,4,sf.bind(null,n,e),r)},useLayoutEffect:function(e,n){return Di(4194308,4,e,n)},useInsertionEffect:function(e,n){return Di(4,2,e,n)},useMemo:function(e,n){var r=Kn();return n=n===void 0?null:n,e=e(),r.memoizedState=[e,n],e},useReducer:function(e,n,r){var i=Kn();return n=r!==void 0?r(n):n,i.memoizedState=i.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},i.queue=e,e=e.dispatch=hg.bind(null,ct,e),[i.memoizedState,e]},useRef:function(e){var n=Kn();return e={current:e},n.memoizedState=e},useState:ef,useDebugValue:Ql,useDeferredValue:function(e){return Kn().memoizedState=e},useTransition:function(){var e=ef(!1),n=e[0];return e=pg.bind(null,e[1]),Kn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,r){var i=ct,c=Kn();if(st){if(r===void 0)throw Error(a(407));r=r()}else{if(r=n(),Mt===null)throw Error(a(349));(Wr&30)!==0||Kd(i,n,r)}c.memoizedState=r;var u={value:r,getSnapshot:n};return c.queue=u,nf(Xd.bind(null,i,u,e),[e]),i.flags|=2048,Ns(9,Qd.bind(null,i,u,r,n),void 0,null),r},useId:function(){var e=Kn(),n=Mt.identifierPrefix;if(st){var r=or,i=rr;r=(i&~(1<<32-rn(i)-1)).toString(32)+r,n=":"+n+"R"+r,r=js++,0<r&&(n+="H"+r.toString(32)),n+=":"}else r=fg++,n=":"+n+"r"+r.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},xg={readContext:Nn,useCallback:lf,useContext:Nn,useEffect:Kl,useImperativeHandle:af,useInsertionEffect:rf,useLayoutEffect:of,useMemo:cf,useReducer:ql,useRef:tf,useState:function(){return ql(Cs)},useDebugValue:Ql,useDeferredValue:function(e){var n=_n();return uf(n,_t.memoizedState,e)},useTransition:function(){var e=ql(Cs)[0],n=_n().memoizedState;return[e,n]},useMutableSource:qd,useSyncExternalStore:Yd,useId:df,unstable_isNewReconciler:!1},yg={readContext:Nn,useCallback:lf,useContext:Nn,useEffect:Kl,useImperativeHandle:af,useInsertionEffect:rf,useLayoutEffect:of,useMemo:cf,useReducer:Yl,useRef:tf,useState:function(){return Yl(Cs)},useDebugValue:Ql,useDeferredValue:function(e){var n=_n();return _t===null?n.memoizedState=e:uf(n,_t.memoizedState,e)},useTransition:function(){var e=Yl(Cs)[0],n=_n().memoizedState;return[e,n]},useMutableSource:qd,useSyncExternalStore:Yd,useId:df,unstable_isNewReconciler:!1};function Ln(e,n){if(e&&e.defaultProps){n=D({},n),e=e.defaultProps;for(var r in e)n[r]===void 0&&(n[r]=e[r]);return n}return n}function Xl(e,n,r,i){n=e.memoizedState,r=r(i,n),r=r==null?n:D({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Ui={isMounted:function(e){return(e=e._reactInternals)?wn(e)===e:!1},enqueueSetState:function(e,n,r){e=e._reactInternals;var i=Jt(),c=Nr(e),u=ir(i,c);u.payload=n,r!=null&&(u.callback=r),n=kr(e,u,c),n!==null&&(Pn(n,e,c,i),Li(n,e,c))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var i=Jt(),c=Nr(e),u=ir(i,c);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=kr(e,u,c),n!==null&&(Pn(n,e,c,i),Li(n,e,c))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=Jt(),i=Nr(e),c=ir(r,i);c.tag=2,n!=null&&(c.callback=n),n=kr(e,c,i),n!==null&&(Pn(n,e,i,r),Li(n,e,i))}};function mf(e,n,r,i,c,u,f){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,u,f):n.prototype&&n.prototype.isPureReactComponent?!ps(r,i)||!ps(c,u):!0}function gf(e,n,r){var i=!1,c=vr,u=n.contextType;return typeof u=="object"&&u!==null?u=Nn(u):(c=ln(n)?Dr:Gt.current,i=n.contextTypes,u=(i=i!=null)?wo(e,c):vr),n=new n(r,u),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ui,e.stateNode=n,n._reactInternals=e,i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=c,e.__reactInternalMemoizedMaskedChildContext=u),n}function xf(e,n,r,i){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,i),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,i),n.state!==e&&Ui.enqueueReplaceState(n,n.state,null)}function Jl(e,n,r,i){var c=e.stateNode;c.props=r,c.state=e.memoizedState,c.refs={},Pl(e);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Nn(u):(u=ln(n)?Dr:Gt.current,c.context=wo(e,u)),c.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Xl(e,n,u,r),c.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Ui.enqueueReplaceState(c,c.state,null),zi(e,r,c,i),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308)}function Io(e,n){try{var r="",i=n;do r+=Se(i),i=i.return;while(i);var c=r}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:e,source:n,stack:c,digest:null}}function Zl(e,n,r){return{value:e,source:null,stack:r??null,digest:n??null}}function ec(e,n){try{console.error(n.value)}catch(r){setTimeout(function(){throw r})}}var bg=typeof WeakMap=="function"?WeakMap:Map;function yf(e,n,r){r=ir(-1,r),r.tag=3,r.payload={element:null};var i=n.value;return r.callback=function(){Qi||(Qi=!0,mc=i),ec(e,n)},r}function bf(e,n,r){r=ir(-1,r),r.tag=3;var i=e.type.getDerivedStateFromError;if(typeof i=="function"){var c=n.value;r.payload=function(){return i(c)},r.callback=function(){ec(e,n)}}var u=e.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(r.callback=function(){ec(e,n),typeof i!="function"&&(jr===null?jr=new Set([this]):jr.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),r}function vf(e,n,r){var i=e.pingCache;if(i===null){i=e.pingCache=new bg;var c=new Set;i.set(n,c)}else c=i.get(n),c===void 0&&(c=new Set,i.set(n,c));c.has(r)||(c.add(r),e=Ag.bind(null,e,n,r),n.then(e,e))}function wf(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Sf(e,n,r,i,c){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(n=ir(-1,1),n.tag=2,kr(r,n,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=c,e)}var vg=re.ReactCurrentOwner,cn=!1;function Xt(e,n,r,i){n.child=e===null?Bd(n,null,r,i):jo(n,e.child,r,i)}function kf(e,n,r,i,c){r=r.render;var u=n.ref;return No(n,c),i=Wl(e,n,r,i,u,c),r=Gl(),e!==null&&!cn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~c,ar(e,n,c)):(st&&r&&_l(n),n.flags|=1,Xt(e,n,i,c),n.child)}function Ef(e,n,r,i,c){if(e===null){var u=r.type;return typeof u=="function"&&!Sc(u)&&u.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(n.tag=15,n.type=u,jf(e,n,u,i,c)):(e=na(r.type,null,i,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,(e.lanes&c)===0){var f=u.memoizedProps;if(r=r.compare,r=r!==null?r:ps,r(f,i)&&e.ref===n.ref)return ar(e,n,c)}return n.flags|=1,e=Ir(u,i),e.ref=n.ref,e.return=n,n.child=e}function jf(e,n,r,i,c){if(e!==null){var u=e.memoizedProps;if(ps(u,i)&&e.ref===n.ref)if(cn=!1,n.pendingProps=i=u,(e.lanes&c)!==0)(e.flags&131072)!==0&&(cn=!0);else return n.lanes=e.lanes,ar(e,n,c)}return tc(e,n,r,i,c)}function Cf(e,n,r){var i=n.pendingProps,c=i.children,u=e!==null?e.memoizedState:null;if(i.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ze(Ro,bn),bn|=r;else{if((r&1073741824)===0)return e=u!==null?u.baseLanes|r:r,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,Ze(Ro,bn),bn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=u!==null?u.baseLanes:r,Ze(Ro,bn),bn|=i}else u!==null?(i=u.baseLanes|r,n.memoizedState=null):i=r,Ze(Ro,bn),bn|=i;return Xt(e,n,c,r),n.child}function Nf(e,n){var r=n.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(n.flags|=512,n.flags|=2097152)}function tc(e,n,r,i,c){var u=ln(r)?Dr:Gt.current;return u=wo(n,u),No(n,c),r=Wl(e,n,r,i,u,c),i=Gl(),e!==null&&!cn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~c,ar(e,n,c)):(st&&i&&_l(n),n.flags|=1,Xt(e,n,r,c),n.child)}function _f(e,n,r,i,c){if(ln(r)){var u=!0;Ni(n)}else u=!1;if(No(n,c),n.stateNode===null)Wi(e,n),gf(n,r,i),Jl(n,r,i,c),i=!0;else if(e===null){var f=n.stateNode,m=n.memoizedProps;f.props=m;var v=f.context,R=r.contextType;typeof R=="object"&&R!==null?R=Nn(R):(R=ln(r)?Dr:Gt.current,R=wo(n,R));var G=r.getDerivedStateFromProps,Q=typeof G=="function"||typeof f.getSnapshotBeforeUpdate=="function";Q||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(m!==i||v!==R)&&xf(n,f,i,R),Sr=!1;var W=n.memoizedState;f.state=W,zi(n,i,f,c),v=n.memoizedState,m!==i||W!==v||an.current||Sr?(typeof G=="function"&&(Xl(n,r,G,i),v=n.memoizedState),(m=Sr||mf(n,r,m,i,W,v,R))?(Q||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=i,n.memoizedState=v),f.props=i,f.state=v,f.context=R,i=m):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),i=!1)}else{f=n.stateNode,Ud(e,n),m=n.memoizedProps,R=n.type===n.elementType?m:Ln(n.type,m),f.props=R,Q=n.pendingProps,W=f.context,v=r.contextType,typeof v=="object"&&v!==null?v=Nn(v):(v=ln(r)?Dr:Gt.current,v=wo(n,v));var ue=r.getDerivedStateFromProps;(G=typeof ue=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(m!==Q||W!==v)&&xf(n,f,i,v),Sr=!1,W=n.memoizedState,f.state=W,zi(n,i,f,c);var he=n.memoizedState;m!==Q||W!==he||an.current||Sr?(typeof ue=="function"&&(Xl(n,r,ue,i),he=n.memoizedState),(R=Sr||mf(n,r,R,i,W,he,v)||!1)?(G||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(i,he,v),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(i,he,v)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||m===e.memoizedProps&&W===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&W===e.memoizedState||(n.flags|=1024),n.memoizedProps=i,n.memoizedState=he),f.props=i,f.state=he,f.context=v,i=R):(typeof f.componentDidUpdate!="function"||m===e.memoizedProps&&W===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&W===e.memoizedState||(n.flags|=1024),i=!1)}return nc(e,n,r,i,u,c)}function nc(e,n,r,i,c,u){Nf(e,n);var f=(n.flags&128)!==0;if(!i&&!f)return c&&Td(n,r,!1),ar(e,n,u);i=n.stateNode,vg.current=n;var m=f&&typeof r.getDerivedStateFromError!="function"?null:i.render();return n.flags|=1,e!==null&&f?(n.child=jo(n,e.child,null,u),n.child=jo(n,null,m,u)):Xt(e,n,m,u),n.memoizedState=i.state,c&&Td(n,r,!0),n.child}function If(e){var n=e.stateNode;n.pendingContext?$d(e,n.pendingContext,n.pendingContext!==n.context):n.context&&$d(e,n.context,!1),Fl(e,n.containerInfo)}function $f(e,n,r,i,c){return Eo(),Tl(c),n.flags|=256,Xt(e,n,r,i),n.child}var rc={dehydrated:null,treeContext:null,retryLane:0};function oc(e){return{baseLanes:e,cachePool:null,transitions:null}}function Rf(e,n,r){var i=n.pendingProps,c=lt.current,u=!1,f=(n.flags&128)!==0,m;if((m=f)||(m=e!==null&&e.memoizedState===null?!1:(c&2)!==0),m?(u=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(c|=1),Ze(lt,c&1),e===null)return Rl(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=i.children,e=i.fallback,u?(i=n.mode,u=n.child,f={mode:"hidden",children:f},(i&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=ra(f,i,0,null),e=Qr(e,i,r,null),u.return=n,e.return=n,u.sibling=e,n.child=u,n.child.memoizedState=oc(r),n.memoizedState=rc,e):sc(n,f));if(c=e.memoizedState,c!==null&&(m=c.dehydrated,m!==null))return wg(e,n,f,i,m,c,r);if(u){u=i.fallback,f=n.mode,c=e.child,m=c.sibling;var v={mode:"hidden",children:i.children};return(f&1)===0&&n.child!==c?(i=n.child,i.childLanes=0,i.pendingProps=v,n.deletions=null):(i=Ir(c,v),i.subtreeFlags=c.subtreeFlags&14680064),m!==null?u=Ir(m,u):(u=Qr(u,f,r,null),u.flags|=2),u.return=n,i.return=n,i.sibling=u,n.child=i,i=u,u=n.child,f=e.child.memoizedState,f=f===null?oc(r):{baseLanes:f.baseLanes|r,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=e.childLanes&~r,n.memoizedState=rc,i}return u=e.child,e=u.sibling,i=Ir(u,{mode:"visible",children:i.children}),(n.mode&1)===0&&(i.lanes=r),i.return=n,i.sibling=null,e!==null&&(r=n.deletions,r===null?(n.deletions=[e],n.flags|=16):r.push(e)),n.child=i,n.memoizedState=null,i}function sc(e,n){return n=ra({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Vi(e,n,r,i){return i!==null&&Tl(i),jo(n,e.child,null,r),e=sc(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function wg(e,n,r,i,c,u,f){if(r)return n.flags&256?(n.flags&=-257,i=Zl(Error(a(422))),Vi(e,n,f,i)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(u=i.fallback,c=n.mode,i=ra({mode:"visible",children:i.children},c,0,null),u=Qr(u,c,f,null),u.flags|=2,i.return=n,u.return=n,i.sibling=u,n.child=i,(n.mode&1)!==0&&jo(n,e.child,null,f),n.child.memoizedState=oc(f),n.memoizedState=rc,u);if((n.mode&1)===0)return Vi(e,n,f,null);if(c.data==="$!"){if(i=c.nextSibling&&c.nextSibling.dataset,i)var m=i.dgst;return i=m,u=Error(a(419)),i=Zl(u,i,void 0),Vi(e,n,f,i)}if(m=(f&e.childLanes)!==0,cn||m){if(i=Mt,i!==null){switch(f&-f){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(i.suspendedLanes|f))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,sr(e,c),Pn(i,e,c,-1))}return wc(),i=Zl(Error(a(421))),Vi(e,n,f,i)}return c.data==="$?"?(n.flags|=128,n.child=e.child,n=Mg.bind(null,e),c._reactRetry=n,null):(e=u.treeContext,yn=yr(c.nextSibling),xn=n,st=!0,Mn=null,e!==null&&(jn[Cn++]=rr,jn[Cn++]=or,jn[Cn++]=Br,rr=e.id,or=e.overflow,Br=n),n=sc(n,i.children),n.flags|=4096,n)}function Tf(e,n,r){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n),zl(e.return,n,r)}function ic(e,n,r,i,c){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:i,tail:r,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=i,u.tail=r,u.tailMode=c)}function Af(e,n,r){var i=n.pendingProps,c=i.revealOrder,u=i.tail;if(Xt(e,n,i.children,r),i=lt.current,(i&2)!==0)i=i&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Tf(e,r,n);else if(e.tag===19)Tf(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}if(Ze(lt,i),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(r=n.child,c=null;r!==null;)e=r.alternate,e!==null&&Oi(e)===null&&(c=r),r=r.sibling;r=c,r===null?(c=n.child,n.child=null):(c=r.sibling,r.sibling=null),ic(n,!1,c,r,u);break;case"backwards":for(r=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&Oi(e)===null){n.child=c;break}e=c.sibling,c.sibling=r,r=c,c=e}ic(n,!0,r,null,u);break;case"together":ic(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Wi(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function ar(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),Gr|=n.lanes,(r&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(a(153));if(n.child!==null){for(e=n.child,r=Ir(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=Ir(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function Sg(e,n,r){switch(n.tag){case 3:If(n),Eo();break;case 5:Gd(n);break;case 1:ln(n.type)&&Ni(n);break;case 4:Fl(n,n.stateNode.containerInfo);break;case 10:var i=n.type._context,c=n.memoizedProps.value;Ze(Ai,i._currentValue),i._currentValue=c;break;case 13:if(i=n.memoizedState,i!==null)return i.dehydrated!==null?(Ze(lt,lt.current&1),n.flags|=128,null):(r&n.child.childLanes)!==0?Rf(e,n,r):(Ze(lt,lt.current&1),e=ar(e,n,r),e!==null?e.sibling:null);Ze(lt,lt.current&1);break;case 19:if(i=(r&n.childLanes)!==0,(e.flags&128)!==0){if(i)return Af(e,n,r);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Ze(lt,lt.current),i)break;return null;case 22:case 23:return n.lanes=0,Cf(e,n,r)}return ar(e,n,r)}var Mf,ac,Lf,zf;Mf=function(e,n){for(var r=n.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},ac=function(){},Lf=function(e,n,r,i){var c=e.memoizedProps;if(c!==i){e=n.stateNode,Vr(Yn.current);var u=null;switch(r){case"input":c=Rt(e,c),i=Rt(e,i),u=[];break;case"select":c=D({},c,{value:void 0}),i=D({},i,{value:void 0}),u=[];break;case"textarea":c=pn(e,c),i=pn(e,i),u=[];break;default:typeof c.onClick!="function"&&typeof i.onClick=="function"&&(e.onclick=Ei)}er(r,i);var f;r=null;for(R in c)if(!i.hasOwnProperty(R)&&c.hasOwnProperty(R)&&c[R]!=null)if(R==="style"){var m=c[R];for(f in m)m.hasOwnProperty(f)&&(r||(r={}),r[f]="")}else R!=="dangerouslySetInnerHTML"&&R!=="children"&&R!=="suppressContentEditableWarning"&&R!=="suppressHydrationWarning"&&R!=="autoFocus"&&(d.hasOwnProperty(R)?u||(u=[]):(u=u||[]).push(R,null));for(R in i){var v=i[R];if(m=c!=null?c[R]:void 0,i.hasOwnProperty(R)&&v!==m&&(v!=null||m!=null))if(R==="style")if(m){for(f in m)!m.hasOwnProperty(f)||v&&v.hasOwnProperty(f)||(r||(r={}),r[f]="");for(f in v)v.hasOwnProperty(f)&&m[f]!==v[f]&&(r||(r={}),r[f]=v[f])}else r||(u||(u=[]),u.push(R,r)),r=v;else R==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,m=m?m.__html:void 0,v!=null&&m!==v&&(u=u||[]).push(R,v)):R==="children"?typeof v!="string"&&typeof v!="number"||(u=u||[]).push(R,""+v):R!=="suppressContentEditableWarning"&&R!=="suppressHydrationWarning"&&(d.hasOwnProperty(R)?(v!=null&&R==="onScroll"&&et("scroll",e),u||m===v||(u=[])):(u=u||[]).push(R,v))}r&&(u=u||[]).push("style",r);var R=u;(n.updateQueue=R)&&(n.flags|=4)}},zf=function(e,n,r,i){r!==i&&(n.flags|=4)};function _s(e,n){if(!st)switch(e.tailMode){case"hidden":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var i=null;r!==null;)r.alternate!==null&&(i=r),r=r.sibling;i===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Yt(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,i=0;if(n)for(var c=e.child;c!==null;)r|=c.lanes|c.childLanes,i|=c.subtreeFlags&14680064,i|=c.flags&14680064,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)r|=c.lanes|c.childLanes,i|=c.subtreeFlags,i|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=i,e.childLanes=r,n}function kg(e,n,r){var i=n.pendingProps;switch(Il(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Yt(n),null;case 1:return ln(n.type)&&Ci(),Yt(n),null;case 3:return i=n.stateNode,_o(),tt(an),tt(Gt),Hl(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(Ri(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Mn!==null&&(yc(Mn),Mn=null))),ac(e,n),Yt(n),null;case 5:Dl(n);var c=Vr(ks.current);if(r=n.type,e!==null&&n.stateNode!=null)Lf(e,n,r,i,c),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!i){if(n.stateNode===null)throw Error(a(166));return Yt(n),null}if(e=Vr(Yn.current),Ri(n)){i=n.stateNode,r=n.type;var u=n.memoizedProps;switch(i[qn]=n,i[ys]=u,e=(n.mode&1)!==0,r){case"dialog":et("cancel",i),et("close",i);break;case"iframe":case"object":case"embed":et("load",i);break;case"video":case"audio":for(c=0;c<ms.length;c++)et(ms[c],i);break;case"source":et("error",i);break;case"img":case"image":case"link":et("error",i),et("load",i);break;case"details":et("toggle",i);break;case"input":Et(i,u),et("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!u.multiple},et("invalid",i);break;case"textarea":Tt(i,u),et("invalid",i)}er(r,u),c=null;for(var f in u)if(u.hasOwnProperty(f)){var m=u[f];f==="children"?typeof m=="string"?i.textContent!==m&&(u.suppressHydrationWarning!==!0&&ki(i.textContent,m,e),c=["children",m]):typeof m=="number"&&i.textContent!==""+m&&(u.suppressHydrationWarning!==!0&&ki(i.textContent,m,e),c=["children",""+m]):d.hasOwnProperty(f)&&m!=null&&f==="onScroll"&&et("scroll",i)}switch(r){case"input":St(i),Qt(i,u,!0);break;case"textarea":St(i),Ut(i);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(i.onclick=Ei)}i=c,n.updateQueue=i,i!==null&&(n.flags|=4)}else{f=c.nodeType===9?c:c.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ot(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof i.is=="string"?e=f.createElement(r,{is:i.is}):(e=f.createElement(r),r==="select"&&(f=e,i.multiple?f.multiple=!0:i.size&&(f.size=i.size))):e=f.createElementNS(e,r),e[qn]=n,e[ys]=i,Mf(e,n,!1,!1),n.stateNode=e;e:{switch(f=en(r,i),r){case"dialog":et("cancel",e),et("close",e),c=i;break;case"iframe":case"object":case"embed":et("load",e),c=i;break;case"video":case"audio":for(c=0;c<ms.length;c++)et(ms[c],e);c=i;break;case"source":et("error",e),c=i;break;case"img":case"image":case"link":et("error",e),et("load",e),c=i;break;case"details":et("toggle",e),c=i;break;case"input":Et(e,i),c=Rt(e,i),et("invalid",e);break;case"option":c=i;break;case"select":e._wrapperState={wasMultiple:!!i.multiple},c=D({},i,{value:void 0}),et("invalid",e);break;case"textarea":Tt(e,i),c=pn(e,i),et("invalid",e);break;default:c=i}er(r,c),m=c;for(u in m)if(m.hasOwnProperty(u)){var v=m[u];u==="style"?fr(e,v):u==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,v!=null&&jt(e,v)):u==="children"?typeof v=="string"?(r!=="textarea"||v!=="")&&ft(e,v):typeof v=="number"&&ft(e,""+v):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?v!=null&&u==="onScroll"&&et("scroll",e):v!=null&&I(e,u,v,f))}switch(r){case"input":St(e),Qt(e,i,!1);break;case"textarea":St(e),Ut(e);break;case"option":i.value!=null&&e.setAttribute("value",""+de(i.value));break;case"select":e.multiple=!!i.multiple,u=i.value,u!=null?gt(e,!!i.multiple,u,!1):i.defaultValue!=null&&gt(e,!!i.multiple,i.defaultValue,!0);break;default:typeof c.onClick=="function"&&(e.onclick=Ei)}switch(r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Yt(n),null;case 6:if(e&&n.stateNode!=null)zf(e,n,e.memoizedProps,i);else{if(typeof i!="string"&&n.stateNode===null)throw Error(a(166));if(r=Vr(ks.current),Vr(Yn.current),Ri(n)){if(i=n.stateNode,r=n.memoizedProps,i[qn]=n,(u=i.nodeValue!==r)&&(e=xn,e!==null))switch(e.tag){case 3:ki(i.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ki(i.nodeValue,r,(e.mode&1)!==0)}u&&(n.flags|=4)}else i=(r.nodeType===9?r:r.ownerDocument).createTextNode(i),i[qn]=n,n.stateNode=i}return Yt(n),null;case 13:if(tt(lt),i=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(st&&yn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Pd(),Eo(),n.flags|=98560,u=!1;else if(u=Ri(n),i!==null&&i.dehydrated!==null){if(e===null){if(!u)throw Error(a(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[qn]=n}else Eo(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Yt(n),u=!1}else Mn!==null&&(yc(Mn),Mn=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=r,n):(i=i!==null,i!==(e!==null&&e.memoizedState!==null)&&i&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(lt.current&1)!==0?It===0&&(It=3):wc())),n.updateQueue!==null&&(n.flags|=4),Yt(n),null);case 4:return _o(),ac(e,n),e===null&&gs(n.stateNode.containerInfo),Yt(n),null;case 10:return Ll(n.type._context),Yt(n),null;case 17:return ln(n.type)&&Ci(),Yt(n),null;case 19:if(tt(lt),u=n.memoizedState,u===null)return Yt(n),null;if(i=(n.flags&128)!==0,f=u.rendering,f===null)if(i)_s(u,!1);else{if(It!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Oi(e),f!==null){for(n.flags|=128,_s(u,!1),i=f.updateQueue,i!==null&&(n.updateQueue=i,n.flags|=4),n.subtreeFlags=0,i=r,r=n.child;r!==null;)u=r,e=i,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=e,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,e=f.dependencies,u.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return Ze(lt,lt.current&1|2),n.child}e=e.sibling}u.tail!==null&&at()>To&&(n.flags|=128,i=!0,_s(u,!1),n.lanes=4194304)}else{if(!i)if(e=Oi(f),e!==null){if(n.flags|=128,i=!0,r=e.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),_s(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!st)return Yt(n),null}else 2*at()-u.renderingStartTime>To&&r!==1073741824&&(n.flags|=128,i=!0,_s(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(r=u.last,r!==null?r.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=at(),n.sibling=null,r=lt.current,Ze(lt,i?r&1|2:r&1),n):(Yt(n),null);case 22:case 23:return vc(),i=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(n.flags|=8192),i&&(n.mode&1)!==0?(bn&1073741824)!==0&&(Yt(n),n.subtreeFlags&6&&(n.flags|=8192)):Yt(n),null;case 24:return null;case 25:return null}throw Error(a(156,n.tag))}function Eg(e,n){switch(Il(n),n.tag){case 1:return ln(n.type)&&Ci(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return _o(),tt(an),tt(Gt),Hl(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return Dl(n),null;case 13:if(tt(lt),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(a(340));Eo()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return tt(lt),null;case 4:return _o(),null;case 10:return Ll(n.type._context),null;case 22:case 23:return vc(),null;case 24:return null;default:return null}}var Gi=!1,Kt=!1,jg=typeof WeakSet=="function"?WeakSet:Set,pe=null;function $o(e,n){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(i){dt(e,n,i)}else r.current=null}function lc(e,n,r){try{r()}catch(i){dt(e,n,i)}}var Of=!1;function Cg(e,n){if(vl=fi,e=hd(),fl(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var c=i.anchorOffset,u=i.focusNode;i=i.focusOffset;try{r.nodeType,u.nodeType}catch{r=null;break e}var f=0,m=-1,v=-1,R=0,G=0,Q=e,W=null;t:for(;;){for(var ue;Q!==r||c!==0&&Q.nodeType!==3||(m=f+c),Q!==u||i!==0&&Q.nodeType!==3||(v=f+i),Q.nodeType===3&&(f+=Q.nodeValue.length),(ue=Q.firstChild)!==null;)W=Q,Q=ue;for(;;){if(Q===e)break t;if(W===r&&++R===c&&(m=f),W===u&&++G===i&&(v=f),(ue=Q.nextSibling)!==null)break;Q=W,W=Q.parentNode}Q=ue}r=m===-1||v===-1?null:{start:m,end:v}}else r=null}r=r||{start:0,end:0}}else r=null;for(wl={focusedElem:e,selectionRange:r},fi=!1,pe=n;pe!==null;)if(n=pe,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,pe=e;else for(;pe!==null;){n=pe;try{var he=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(he!==null){var ge=he.memoizedProps,ht=he.memoizedState,E=n.stateNode,w=E.getSnapshotBeforeUpdate(n.elementType===n.type?ge:Ln(n.type,ge),ht);E.__reactInternalSnapshotBeforeUpdate=w}break;case 3:var N=n.stateNode.containerInfo;N.nodeType===1?N.textContent="":N.nodeType===9&&N.documentElement&&N.removeChild(N.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(a(163))}}catch(J){dt(n,n.return,J)}if(e=n.sibling,e!==null){e.return=n.return,pe=e;break}pe=n.return}return he=Of,Of=!1,he}function Is(e,n,r){var i=n.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var c=i=i.next;do{if((c.tag&e)===e){var u=c.destroy;c.destroy=void 0,u!==void 0&&lc(n,r,u)}c=c.next}while(c!==i)}}function qi(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var i=r.create;r.destroy=i()}r=r.next}while(r!==n)}}function cc(e){var n=e.ref;if(n!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof n=="function"?n(e):n.current=e}}function Pf(e){var n=e.alternate;n!==null&&(e.alternate=null,Pf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[qn],delete n[ys],delete n[jl],delete n[lg],delete n[cg])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ff(e){return e.tag===5||e.tag===3||e.tag===4}function Df(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ff(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function uc(e,n,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,n?r.nodeType===8?r.parentNode.insertBefore(e,n):r.insertBefore(e,n):(r.nodeType===8?(n=r.parentNode,n.insertBefore(e,r)):(n=r,n.appendChild(e)),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=Ei));else if(i!==4&&(e=e.child,e!==null))for(uc(e,n,r),e=e.sibling;e!==null;)uc(e,n,r),e=e.sibling}function dc(e,n,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,n?r.insertBefore(e,n):r.appendChild(e);else if(i!==4&&(e=e.child,e!==null))for(dc(e,n,r),e=e.sibling;e!==null;)dc(e,n,r),e=e.sibling}var Ft=null,zn=!1;function Er(e,n,r){for(r=r.child;r!==null;)Bf(e,n,r),r=r.sibling}function Bf(e,n,r){if(Sn&&typeof Sn.onCommitFiberUnmount=="function")try{Sn.onCommitFiberUnmount(io,r)}catch{}switch(r.tag){case 5:Kt||$o(r,n);case 6:var i=Ft,c=zn;Ft=null,Er(e,n,r),Ft=i,zn=c,Ft!==null&&(zn?(e=Ft,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Ft.removeChild(r.stateNode));break;case 18:Ft!==null&&(zn?(e=Ft,r=r.stateNode,e.nodeType===8?El(e.parentNode,r):e.nodeType===1&&El(e,r),as(e)):El(Ft,r.stateNode));break;case 4:i=Ft,c=zn,Ft=r.stateNode.containerInfo,zn=!0,Er(e,n,r),Ft=i,zn=c;break;case 0:case 11:case 14:case 15:if(!Kt&&(i=r.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){c=i=i.next;do{var u=c,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&lc(r,n,f),c=c.next}while(c!==i)}Er(e,n,r);break;case 1:if(!Kt&&($o(r,n),i=r.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=r.memoizedProps,i.state=r.memoizedState,i.componentWillUnmount()}catch(m){dt(r,n,m)}Er(e,n,r);break;case 21:Er(e,n,r);break;case 22:r.mode&1?(Kt=(i=Kt)||r.memoizedState!==null,Er(e,n,r),Kt=i):Er(e,n,r);break;default:Er(e,n,r)}}function Hf(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new jg),n.forEach(function(i){var c=Lg.bind(null,e,i);r.has(i)||(r.add(i),i.then(c,c))})}}function On(e,n){var r=n.deletions;if(r!==null)for(var i=0;i<r.length;i++){var c=r[i];try{var u=e,f=n,m=f;e:for(;m!==null;){switch(m.tag){case 5:Ft=m.stateNode,zn=!1;break e;case 3:Ft=m.stateNode.containerInfo,zn=!0;break e;case 4:Ft=m.stateNode.containerInfo,zn=!0;break e}m=m.return}if(Ft===null)throw Error(a(160));Bf(u,f,c),Ft=null,zn=!1;var v=c.alternate;v!==null&&(v.return=null),c.return=null}catch(R){dt(c,n,R)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Uf(n,e),n=n.sibling}function Uf(e,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(On(n,e),Qn(e),i&4){try{Is(3,e,e.return),qi(3,e)}catch(ge){dt(e,e.return,ge)}try{Is(5,e,e.return)}catch(ge){dt(e,e.return,ge)}}break;case 1:On(n,e),Qn(e),i&512&&r!==null&&$o(r,r.return);break;case 5:if(On(n,e),Qn(e),i&512&&r!==null&&$o(r,r.return),e.flags&32){var c=e.stateNode;try{ft(c,"")}catch(ge){dt(e,e.return,ge)}}if(i&4&&(c=e.stateNode,c!=null)){var u=e.memoizedProps,f=r!==null?r.memoizedProps:u,m=e.type,v=e.updateQueue;if(e.updateQueue=null,v!==null)try{m==="input"&&u.type==="radio"&&u.name!=null&&Bt(c,u),en(m,f);var R=en(m,u);for(f=0;f<v.length;f+=2){var G=v[f],Q=v[f+1];G==="style"?fr(c,Q):G==="dangerouslySetInnerHTML"?jt(c,Q):G==="children"?ft(c,Q):I(c,G,Q,R)}switch(m){case"input":Ye(c,u);break;case"textarea":it(c,u);break;case"select":var W=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var ue=u.value;ue!=null?gt(c,!!u.multiple,ue,!1):W!==!!u.multiple&&(u.defaultValue!=null?gt(c,!!u.multiple,u.defaultValue,!0):gt(c,!!u.multiple,u.multiple?[]:"",!1))}c[ys]=u}catch(ge){dt(e,e.return,ge)}}break;case 6:if(On(n,e),Qn(e),i&4){if(e.stateNode===null)throw Error(a(162));c=e.stateNode,u=e.memoizedProps;try{c.nodeValue=u}catch(ge){dt(e,e.return,ge)}}break;case 3:if(On(n,e),Qn(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{as(n.containerInfo)}catch(ge){dt(e,e.return,ge)}break;case 4:On(n,e),Qn(e);break;case 13:On(n,e),Qn(e),c=e.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(hc=at())),i&4&&Hf(e);break;case 22:if(G=r!==null&&r.memoizedState!==null,e.mode&1?(Kt=(R=Kt)||G,On(n,e),Kt=R):On(n,e),Qn(e),i&8192){if(R=e.memoizedState!==null,(e.stateNode.isHidden=R)&&!G&&(e.mode&1)!==0)for(pe=e,G=e.child;G!==null;){for(Q=pe=G;pe!==null;){switch(W=pe,ue=W.child,W.tag){case 0:case 11:case 14:case 15:Is(4,W,W.return);break;case 1:$o(W,W.return);var he=W.stateNode;if(typeof he.componentWillUnmount=="function"){i=W,r=W.return;try{n=i,he.props=n.memoizedProps,he.state=n.memoizedState,he.componentWillUnmount()}catch(ge){dt(i,r,ge)}}break;case 5:$o(W,W.return);break;case 22:if(W.memoizedState!==null){Gf(Q);continue}}ue!==null?(ue.return=W,pe=ue):Gf(Q)}G=G.sibling}e:for(G=null,Q=e;;){if(Q.tag===5){if(G===null){G=Q;try{c=Q.stateNode,R?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(m=Q.stateNode,v=Q.memoizedProps.style,f=v!=null&&v.hasOwnProperty("display")?v.display:null,m.style.display=Vn("display",f))}catch(ge){dt(e,e.return,ge)}}}else if(Q.tag===6){if(G===null)try{Q.stateNode.nodeValue=R?"":Q.memoizedProps}catch(ge){dt(e,e.return,ge)}}else if((Q.tag!==22&&Q.tag!==23||Q.memoizedState===null||Q===e)&&Q.child!==null){Q.child.return=Q,Q=Q.child;continue}if(Q===e)break e;for(;Q.sibling===null;){if(Q.return===null||Q.return===e)break e;G===Q&&(G=null),Q=Q.return}G===Q&&(G=null),Q.sibling.return=Q.return,Q=Q.sibling}}break;case 19:On(n,e),Qn(e),i&4&&Hf(e);break;case 21:break;default:On(n,e),Qn(e)}}function Qn(e){var n=e.flags;if(n&2){try{e:{for(var r=e.return;r!==null;){if(Ff(r)){var i=r;break e}r=r.return}throw Error(a(160))}switch(i.tag){case 5:var c=i.stateNode;i.flags&32&&(ft(c,""),i.flags&=-33);var u=Df(e);dc(e,u,c);break;case 3:case 4:var f=i.stateNode.containerInfo,m=Df(e);uc(e,m,f);break;default:throw Error(a(161))}}catch(v){dt(e,e.return,v)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Ng(e,n,r){pe=e,Vf(e)}function Vf(e,n,r){for(var i=(e.mode&1)!==0;pe!==null;){var c=pe,u=c.child;if(c.tag===22&&i){var f=c.memoizedState!==null||Gi;if(!f){var m=c.alternate,v=m!==null&&m.memoizedState!==null||Kt;m=Gi;var R=Kt;if(Gi=f,(Kt=v)&&!R)for(pe=c;pe!==null;)f=pe,v=f.child,f.tag===22&&f.memoizedState!==null?qf(c):v!==null?(v.return=f,pe=v):qf(c);for(;u!==null;)pe=u,Vf(u),u=u.sibling;pe=c,Gi=m,Kt=R}Wf(e)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,pe=u):Wf(e)}}function Wf(e){for(;pe!==null;){var n=pe;if((n.flags&8772)!==0){var r=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Kt||qi(5,n);break;case 1:var i=n.stateNode;if(n.flags&4&&!Kt)if(r===null)i.componentDidMount();else{var c=n.elementType===n.type?r.memoizedProps:Ln(n.type,r.memoizedProps);i.componentDidUpdate(c,r.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&Wd(n,u,i);break;case 3:var f=n.updateQueue;if(f!==null){if(r=null,n.child!==null)switch(n.child.tag){case 5:r=n.child.stateNode;break;case 1:r=n.child.stateNode}Wd(n,f,r)}break;case 5:var m=n.stateNode;if(r===null&&n.flags&4){r=m;var v=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":v.autoFocus&&r.focus();break;case"img":v.src&&(r.src=v.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var R=n.alternate;if(R!==null){var G=R.memoizedState;if(G!==null){var Q=G.dehydrated;Q!==null&&as(Q)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(a(163))}Kt||n.flags&512&&cc(n)}catch(W){dt(n,n.return,W)}}if(n===e){pe=null;break}if(r=n.sibling,r!==null){r.return=n.return,pe=r;break}pe=n.return}}function Gf(e){for(;pe!==null;){var n=pe;if(n===e){pe=null;break}var r=n.sibling;if(r!==null){r.return=n.return,pe=r;break}pe=n.return}}function qf(e){for(;pe!==null;){var n=pe;try{switch(n.tag){case 0:case 11:case 15:var r=n.return;try{qi(4,n)}catch(v){dt(n,r,v)}break;case 1:var i=n.stateNode;if(typeof i.componentDidMount=="function"){var c=n.return;try{i.componentDidMount()}catch(v){dt(n,c,v)}}var u=n.return;try{cc(n)}catch(v){dt(n,u,v)}break;case 5:var f=n.return;try{cc(n)}catch(v){dt(n,f,v)}}}catch(v){dt(n,n.return,v)}if(n===e){pe=null;break}var m=n.sibling;if(m!==null){m.return=n.return,pe=m;break}pe=n.return}}var _g=Math.ceil,Yi=re.ReactCurrentDispatcher,fc=re.ReactCurrentOwner,In=re.ReactCurrentBatchConfig,Ve=0,Mt=null,bt=null,Dt=0,bn=0,Ro=br(0),It=0,$s=null,Gr=0,Ki=0,pc=0,Rs=null,un=null,hc=0,To=1/0,lr=null,Qi=!1,mc=null,jr=null,Xi=!1,Cr=null,Ji=0,Ts=0,gc=null,Zi=-1,ea=0;function Jt(){return(Ve&6)!==0?at():Zi!==-1?Zi:Zi=at()}function Nr(e){return(e.mode&1)===0?1:(Ve&2)!==0&&Dt!==0?Dt&-Dt:dg.transition!==null?(ea===0&&(ea=ns()),ea):(e=T,e!==0||(e=window.event,e=e===void 0?16:Yu(e.type)),e)}function Pn(e,n,r,i){if(50<Ts)throw Ts=0,gc=null,Error(a(185));hr(e,r,i),((Ve&2)===0||e!==Mt)&&(e===Mt&&((Ve&2)===0&&(Ki|=r),It===4&&_r(e,Dt)),dn(e,i),r===1&&Ve===0&&(n.mode&1)===0&&(To=at()+500,_i&&wr()))}function dn(e,n){var r=e.callbackNode;ci(e,n);var i=lo(e,e===Mt?Dt:0);if(i===0)r!==null&&Zo(r),e.callbackNode=null,e.callbackPriority=0;else if(n=i&-i,e.callbackPriority!==n){if(r!=null&&Zo(r),n===1)e.tag===0?ug(Kf.bind(null,e)):Ad(Kf.bind(null,e)),ig(function(){(Ve&6)===0&&wr()}),r=null;else{switch(_(i)){case 1:r=ts;break;case 4:r=si;break;case 16:r=pr;break;case 536870912:r=ii;break;default:r=pr}r=rp(r,Yf.bind(null,e))}e.callbackPriority=n,e.callbackNode=r}}function Yf(e,n){if(Zi=-1,ea=0,(Ve&6)!==0)throw Error(a(327));var r=e.callbackNode;if(Ao()&&e.callbackNode!==r)return null;var i=lo(e,e===Mt?Dt:0);if(i===0)return null;if((i&30)!==0||(i&e.expiredLanes)!==0||n)n=ta(e,i);else{n=i;var c=Ve;Ve|=2;var u=Xf();(Mt!==e||Dt!==n)&&(lr=null,To=at()+500,Yr(e,n));do try{Rg();break}catch(m){Qf(e,m)}while(!0);Ml(),Yi.current=u,Ve=c,bt!==null?n=0:(Mt=null,Dt=0,n=It)}if(n!==0){if(n===2&&(c=co(e),c!==0&&(i=c,n=xc(e,c))),n===1)throw r=$s,Yr(e,0),_r(e,i),dn(e,at()),r;if(n===6)_r(e,i);else{if(c=e.current.alternate,(i&30)===0&&!Ig(c)&&(n=ta(e,i),n===2&&(u=co(e),u!==0&&(i=u,n=xc(e,u))),n===1))throw r=$s,Yr(e,0),_r(e,i),dn(e,at()),r;switch(e.finishedWork=c,e.finishedLanes=i,n){case 0:case 1:throw Error(a(345));case 2:Kr(e,un,lr);break;case 3:if(_r(e,i),(i&130023424)===i&&(n=hc+500-at(),10<n)){if(lo(e,0)!==0)break;if(c=e.suspendedLanes,(c&i)!==i){Jt(),e.pingedLanes|=e.suspendedLanes&c;break}e.timeoutHandle=kl(Kr.bind(null,e,un,lr),n);break}Kr(e,un,lr);break;case 4:if(_r(e,i),(i&4194240)===i)break;for(n=e.eventTimes,c=-1;0<i;){var f=31-rn(i);u=1<<f,f=n[f],f>c&&(c=f),i&=~u}if(i=c,i=at()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*_g(i/1960))-i,10<i){e.timeoutHandle=kl(Kr.bind(null,e,un,lr),i);break}Kr(e,un,lr);break;case 5:Kr(e,un,lr);break;default:throw Error(a(329))}}}return dn(e,at()),e.callbackNode===r?Yf.bind(null,e):null}function xc(e,n){var r=Rs;return e.current.memoizedState.isDehydrated&&(Yr(e,n).flags|=256),e=ta(e,n),e!==2&&(n=un,un=r,n!==null&&yc(n)),e}function yc(e){un===null?un=e:un.push.apply(un,e)}function Ig(e){for(var n=e;;){if(n.flags&16384){var r=n.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var i=0;i<r.length;i++){var c=r[i],u=c.getSnapshot;c=c.value;try{if(!An(u(),c))return!1}catch{return!1}}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function _r(e,n){for(n&=~pc,n&=~Ki,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var r=31-rn(n),i=1<<r;e[r]=-1,n&=~i}}function Kf(e){if((Ve&6)!==0)throw Error(a(327));Ao();var n=lo(e,0);if((n&1)===0)return dn(e,at()),null;var r=ta(e,n);if(e.tag!==0&&r===2){var i=co(e);i!==0&&(n=i,r=xc(e,i))}if(r===1)throw r=$s,Yr(e,0),_r(e,n),dn(e,at()),r;if(r===6)throw Error(a(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Kr(e,un,lr),dn(e,at()),null}function bc(e,n){var r=Ve;Ve|=1;try{return e(n)}finally{Ve=r,Ve===0&&(To=at()+500,_i&&wr())}}function qr(e){Cr!==null&&Cr.tag===0&&(Ve&6)===0&&Ao();var n=Ve;Ve|=1;var r=In.transition,i=T;try{if(In.transition=null,T=1,e)return e()}finally{T=i,In.transition=r,Ve=n,(Ve&6)===0&&wr()}}function vc(){bn=Ro.current,tt(Ro)}function Yr(e,n){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,sg(r)),bt!==null)for(r=bt.return;r!==null;){var i=r;switch(Il(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ci();break;case 3:_o(),tt(an),tt(Gt),Hl();break;case 5:Dl(i);break;case 4:_o();break;case 13:tt(lt);break;case 19:tt(lt);break;case 10:Ll(i.type._context);break;case 22:case 23:vc()}r=r.return}if(Mt=e,bt=e=Ir(e.current,null),Dt=bn=n,It=0,$s=null,pc=Ki=Gr=0,un=Rs=null,Ur!==null){for(n=0;n<Ur.length;n++)if(r=Ur[n],i=r.interleaved,i!==null){r.interleaved=null;var c=i.next,u=r.pending;if(u!==null){var f=u.next;u.next=c,i.next=f}r.pending=i}Ur=null}return e}function Qf(e,n){do{var r=bt;try{if(Ml(),Pi.current=Hi,Fi){for(var i=ct.memoizedState;i!==null;){var c=i.queue;c!==null&&(c.pending=null),i=i.next}Fi=!1}if(Wr=0,At=_t=ct=null,Es=!1,js=0,fc.current=null,r===null||r.return===null){It=1,$s=n,bt=null;break}e:{var u=e,f=r.return,m=r,v=n;if(n=Dt,m.flags|=32768,v!==null&&typeof v=="object"&&typeof v.then=="function"){var R=v,G=m,Q=G.tag;if((G.mode&1)===0&&(Q===0||Q===11||Q===15)){var W=G.alternate;W?(G.updateQueue=W.updateQueue,G.memoizedState=W.memoizedState,G.lanes=W.lanes):(G.updateQueue=null,G.memoizedState=null)}var ue=wf(f);if(ue!==null){ue.flags&=-257,Sf(ue,f,m,u,n),ue.mode&1&&vf(u,R,n),n=ue,v=R;var he=n.updateQueue;if(he===null){var ge=new Set;ge.add(v),n.updateQueue=ge}else he.add(v);break e}else{if((n&1)===0){vf(u,R,n),wc();break e}v=Error(a(426))}}else if(st&&m.mode&1){var ht=wf(f);if(ht!==null){(ht.flags&65536)===0&&(ht.flags|=256),Sf(ht,f,m,u,n),Tl(Io(v,m));break e}}u=v=Io(v,m),It!==4&&(It=2),Rs===null?Rs=[u]:Rs.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var E=yf(u,v,n);Vd(u,E);break e;case 1:m=v;var w=u.type,N=u.stateNode;if((u.flags&128)===0&&(typeof w.getDerivedStateFromError=="function"||N!==null&&typeof N.componentDidCatch=="function"&&(jr===null||!jr.has(N)))){u.flags|=65536,n&=-n,u.lanes|=n;var J=bf(u,m,n);Vd(u,J);break e}}u=u.return}while(u!==null)}Zf(r)}catch(ve){n=ve,bt===r&&r!==null&&(bt=r=r.return);continue}break}while(!0)}function Xf(){var e=Yi.current;return Yi.current=Hi,e===null?Hi:e}function wc(){(It===0||It===3||It===2)&&(It=4),Mt===null||(Gr&268435455)===0&&(Ki&268435455)===0||_r(Mt,Dt)}function ta(e,n){var r=Ve;Ve|=2;var i=Xf();(Mt!==e||Dt!==n)&&(lr=null,Yr(e,n));do try{$g();break}catch(c){Qf(e,c)}while(!0);if(Ml(),Ve=r,Yi.current=i,bt!==null)throw Error(a(261));return Mt=null,Dt=0,It}function $g(){for(;bt!==null;)Jf(bt)}function Rg(){for(;bt!==null&&!es();)Jf(bt)}function Jf(e){var n=np(e.alternate,e,bn);e.memoizedProps=e.pendingProps,n===null?Zf(e):bt=n,fc.current=null}function Zf(e){var n=e;do{var r=n.alternate;if(e=n.return,(n.flags&32768)===0){if(r=kg(r,n,bn),r!==null){bt=r;return}}else{if(r=Eg(r,n),r!==null){r.flags&=32767,bt=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{It=6,bt=null;return}}if(n=n.sibling,n!==null){bt=n;return}bt=n=e}while(n!==null);It===0&&(It=5)}function Kr(e,n,r){var i=T,c=In.transition;try{In.transition=null,T=1,Tg(e,n,r,i)}finally{In.transition=c,T=i}return null}function Tg(e,n,r,i){do Ao();while(Cr!==null);if((Ve&6)!==0)throw Error(a(327));r=e.finishedWork;var c=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(a(177));e.callbackNode=null,e.callbackPriority=0;var u=r.lanes|r.childLanes;if(ui(e,u),e===Mt&&(bt=Mt=null,Dt=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||Xi||(Xi=!0,rp(pr,function(){return Ao(),null})),u=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||u){u=In.transition,In.transition=null;var f=T;T=1;var m=Ve;Ve|=4,fc.current=null,Cg(e,r),Uf(r,e),Jm(wl),fi=!!vl,wl=vl=null,e.current=r,Ng(r),Qa(),Ve=m,T=f,In.transition=u}else e.current=r;if(Xi&&(Xi=!1,Cr=e,Ji=c),u=e.pendingLanes,u===0&&(jr=null),Ja(r.stateNode),dn(e,at()),n!==null)for(i=e.onRecoverableError,r=0;r<n.length;r++)c=n[r],i(c.value,{componentStack:c.stack,digest:c.digest});if(Qi)throw Qi=!1,e=mc,mc=null,e;return(Ji&1)!==0&&e.tag!==0&&Ao(),u=e.pendingLanes,(u&1)!==0?e===gc?Ts++:(Ts=0,gc=e):Ts=0,wr(),null}function Ao(){if(Cr!==null){var e=_(Ji),n=In.transition,r=T;try{if(In.transition=null,T=16>e?16:e,Cr===null)var i=!1;else{if(e=Cr,Cr=null,Ji=0,(Ve&6)!==0)throw Error(a(331));var c=Ve;for(Ve|=4,pe=e.current;pe!==null;){var u=pe,f=u.child;if((pe.flags&16)!==0){var m=u.deletions;if(m!==null){for(var v=0;v<m.length;v++){var R=m[v];for(pe=R;pe!==null;){var G=pe;switch(G.tag){case 0:case 11:case 15:Is(8,G,u)}var Q=G.child;if(Q!==null)Q.return=G,pe=Q;else for(;pe!==null;){G=pe;var W=G.sibling,ue=G.return;if(Pf(G),G===R){pe=null;break}if(W!==null){W.return=ue,pe=W;break}pe=ue}}}var he=u.alternate;if(he!==null){var ge=he.child;if(ge!==null){he.child=null;do{var ht=ge.sibling;ge.sibling=null,ge=ht}while(ge!==null)}}pe=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,pe=f;else e:for(;pe!==null;){if(u=pe,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Is(9,u,u.return)}var E=u.sibling;if(E!==null){E.return=u.return,pe=E;break e}pe=u.return}}var w=e.current;for(pe=w;pe!==null;){f=pe;var N=f.child;if((f.subtreeFlags&2064)!==0&&N!==null)N.return=f,pe=N;else e:for(f=w;pe!==null;){if(m=pe,(m.flags&2048)!==0)try{switch(m.tag){case 0:case 11:case 15:qi(9,m)}}catch(ve){dt(m,m.return,ve)}if(m===f){pe=null;break e}var J=m.sibling;if(J!==null){J.return=m.return,pe=J;break e}pe=m.return}}if(Ve=c,wr(),Sn&&typeof Sn.onPostCommitFiberRoot=="function")try{Sn.onPostCommitFiberRoot(io,e)}catch{}i=!0}return i}finally{T=r,In.transition=n}}return!1}function ep(e,n,r){n=Io(r,n),n=yf(e,n,1),e=kr(e,n,1),n=Jt(),e!==null&&(hr(e,1,n),dn(e,n))}function dt(e,n,r){if(e.tag===3)ep(e,e,r);else for(;n!==null;){if(n.tag===3){ep(n,e,r);break}else if(n.tag===1){var i=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(jr===null||!jr.has(i))){e=Io(r,e),e=bf(n,e,1),n=kr(n,e,1),e=Jt(),n!==null&&(hr(n,1,e),dn(n,e));break}}n=n.return}}function Ag(e,n,r){var i=e.pingCache;i!==null&&i.delete(n),n=Jt(),e.pingedLanes|=e.suspendedLanes&r,Mt===e&&(Dt&r)===r&&(It===4||It===3&&(Dt&130023424)===Dt&&500>at()-hc?Yr(e,0):pc|=r),dn(e,n)}function tp(e,n){n===0&&((e.mode&1)===0?n=1:(n=ao,ao<<=1,(ao&130023424)===0&&(ao=4194304)));var r=Jt();e=sr(e,n),e!==null&&(hr(e,n,r),dn(e,r))}function Mg(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),tp(e,r)}function Lg(e,n){var r=0;switch(e.tag){case 13:var i=e.stateNode,c=e.memoizedState;c!==null&&(r=c.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(a(314))}i!==null&&i.delete(n),tp(e,r)}var np;np=function(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps||an.current)cn=!0;else{if((e.lanes&r)===0&&(n.flags&128)===0)return cn=!1,Sg(e,n,r);cn=(e.flags&131072)!==0}else cn=!1,st&&(n.flags&1048576)!==0&&Md(n,$i,n.index);switch(n.lanes=0,n.tag){case 2:var i=n.type;Wi(e,n),e=n.pendingProps;var c=wo(n,Gt.current);No(n,r),c=Wl(null,n,i,e,c,r);var u=Gl();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,ln(i)?(u=!0,Ni(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Pl(n),c.updater=Ui,n.stateNode=c,c._reactInternals=n,Jl(n,i,e,r),n=nc(null,n,i,!0,u,r)):(n.tag=0,st&&u&&_l(n),Xt(null,n,c,r),n=n.child),n;case 16:i=n.elementType;e:{switch(Wi(e,n),e=n.pendingProps,c=i._init,i=c(i._payload),n.type=i,c=n.tag=Og(i),e=Ln(i,e),c){case 0:n=tc(null,n,i,e,r);break e;case 1:n=_f(null,n,i,e,r);break e;case 11:n=kf(null,n,i,e,r);break e;case 14:n=Ef(null,n,i,Ln(i.type,e),r);break e}throw Error(a(306,i,""))}return n;case 0:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:Ln(i,c),tc(e,n,i,c,r);case 1:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:Ln(i,c),_f(e,n,i,c,r);case 3:e:{if(If(n),e===null)throw Error(a(387));i=n.pendingProps,u=n.memoizedState,c=u.element,Ud(e,n),zi(n,i,null,r);var f=n.memoizedState;if(i=f.element,u.isDehydrated)if(u={element:i,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Io(Error(a(423)),n),n=$f(e,n,i,r,c);break e}else if(i!==c){c=Io(Error(a(424)),n),n=$f(e,n,i,r,c);break e}else for(yn=yr(n.stateNode.containerInfo.firstChild),xn=n,st=!0,Mn=null,r=Bd(n,null,i,r),n.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(Eo(),i===c){n=ar(e,n,r);break e}Xt(e,n,i,r)}n=n.child}return n;case 5:return Gd(n),e===null&&Rl(n),i=n.type,c=n.pendingProps,u=e!==null?e.memoizedProps:null,f=c.children,Sl(i,c)?f=null:u!==null&&Sl(i,u)&&(n.flags|=32),Nf(e,n),Xt(e,n,f,r),n.child;case 6:return e===null&&Rl(n),null;case 13:return Rf(e,n,r);case 4:return Fl(n,n.stateNode.containerInfo),i=n.pendingProps,e===null?n.child=jo(n,null,i,r):Xt(e,n,i,r),n.child;case 11:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:Ln(i,c),kf(e,n,i,c,r);case 7:return Xt(e,n,n.pendingProps,r),n.child;case 8:return Xt(e,n,n.pendingProps.children,r),n.child;case 12:return Xt(e,n,n.pendingProps.children,r),n.child;case 10:e:{if(i=n.type._context,c=n.pendingProps,u=n.memoizedProps,f=c.value,Ze(Ai,i._currentValue),i._currentValue=f,u!==null)if(An(u.value,f)){if(u.children===c.children&&!an.current){n=ar(e,n,r);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var m=u.dependencies;if(m!==null){f=u.child;for(var v=m.firstContext;v!==null;){if(v.context===i){if(u.tag===1){v=ir(-1,r&-r),v.tag=2;var R=u.updateQueue;if(R!==null){R=R.shared;var G=R.pending;G===null?v.next=v:(v.next=G.next,G.next=v),R.pending=v}}u.lanes|=r,v=u.alternate,v!==null&&(v.lanes|=r),zl(u.return,r,n),m.lanes|=r;break}v=v.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(a(341));f.lanes|=r,m=f.alternate,m!==null&&(m.lanes|=r),zl(f,r,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}Xt(e,n,c.children,r),n=n.child}return n;case 9:return c=n.type,i=n.pendingProps.children,No(n,r),c=Nn(c),i=i(c),n.flags|=1,Xt(e,n,i,r),n.child;case 14:return i=n.type,c=Ln(i,n.pendingProps),c=Ln(i.type,c),Ef(e,n,i,c,r);case 15:return jf(e,n,n.type,n.pendingProps,r);case 17:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:Ln(i,c),Wi(e,n),n.tag=1,ln(i)?(e=!0,Ni(n)):e=!1,No(n,r),gf(n,i,c),Jl(n,i,c,r),nc(null,n,i,!0,e,r);case 19:return Af(e,n,r);case 22:return Cf(e,n,r)}throw Error(a(156,n.tag))};function rp(e,n){return Jo(e,n)}function zg(e,n,r,i){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(e,n,r,i){return new zg(e,n,r,i)}function Sc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Og(e){if(typeof e=="function")return Sc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ke)return 11;if(e===Re)return 14}return 2}function Ir(e,n){var r=e.alternate;return r===null?(r=$n(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function na(e,n,r,i,c,u){var f=2;if(i=e,typeof e=="function")Sc(e)&&(f=1);else if(typeof e=="string")f=5;else e:switch(e){case q:return Qr(r.children,c,u,n);case ee:f=8,c|=8;break;case j:return e=$n(12,r,n,c|2),e.elementType=j,e.lanes=u,e;case le:return e=$n(13,r,n,c),e.elementType=le,e.lanes=u,e;case Ne:return e=$n(19,r,n,c),e.elementType=Ne,e.lanes=u,e;case we:return ra(r,c,u,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Le:f=10;break e;case _e:f=9;break e;case ke:f=11;break e;case Re:f=14;break e;case Te:f=16,i=null;break e}throw Error(a(130,e==null?e:typeof e,""))}return n=$n(f,r,n,c),n.elementType=e,n.type=i,n.lanes=u,n}function Qr(e,n,r,i){return e=$n(7,e,i,n),e.lanes=r,e}function ra(e,n,r,i){return e=$n(22,e,i,n),e.elementType=we,e.lanes=r,e.stateNode={isHidden:!1},e}function kc(e,n,r){return e=$n(6,e,null,n),e.lanes=r,e}function Ec(e,n,r){return n=$n(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Pg(e,n,r,i,c){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=uo(0),this.expirationTimes=uo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=uo(0),this.identifierPrefix=i,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function jc(e,n,r,i,c,u,f,m,v){return e=new Pg(e,n,r,m,v),n===1?(n=1,u===!0&&(n|=8)):n=0,u=$n(3,null,null,n),e.current=u,u.stateNode=e,u.memoizedState={element:i,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},Pl(u),e}function Fg(e,n,r){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ce,key:i==null?null:""+i,children:e,containerInfo:n,implementation:r}}function op(e){if(!e)return vr;e=e._reactInternals;e:{if(wn(e)!==e||e.tag!==1)throw Error(a(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(ln(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(a(171))}if(e.tag===1){var r=e.type;if(ln(r))return Rd(e,r,n)}return n}function sp(e,n,r,i,c,u,f,m,v){return e=jc(r,i,!0,e,c,u,f,m,v),e.context=op(null),r=e.current,i=Jt(),c=Nr(r),u=ir(i,c),u.callback=n??null,kr(r,u,c),e.current.lanes=c,hr(e,c,i),dn(e,i),e}function oa(e,n,r,i){var c=n.current,u=Jt(),f=Nr(c);return r=op(r),n.context===null?n.context=r:n.pendingContext=r,n=ir(u,f),n.payload={element:e},i=i===void 0?null:i,i!==null&&(n.callback=i),e=kr(c,n,f),e!==null&&(Pn(e,c,f,u),Li(e,c,f)),f}function sa(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function ip(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function Cc(e,n){ip(e,n),(e=e.alternate)&&ip(e,n)}function Dg(){return null}var ap=typeof reportError=="function"?reportError:function(e){console.error(e)};function Nc(e){this._internalRoot=e}ia.prototype.render=Nc.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(a(409));oa(e,n,null,null)},ia.prototype.unmount=Nc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;qr(function(){oa(null,e,null,null)}),n[tr]=null}};function ia(e){this._internalRoot=e}ia.prototype.unstable_scheduleHydration=function(e){if(e){var n=Me();e={blockedOn:null,target:e,priority:n};for(var r=0;r<mr.length&&n!==0&&n<mr[r].priority;r++);mr.splice(r,0,e),r===0&&Gu(e)}};function _c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function aa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function lp(){}function Bg(e,n,r,i,c){if(c){if(typeof i=="function"){var u=i;i=function(){var R=sa(f);u.call(R)}}var f=sp(n,i,e,0,null,!1,!1,"",lp);return e._reactRootContainer=f,e[tr]=f.current,gs(e.nodeType===8?e.parentNode:e),qr(),f}for(;c=e.lastChild;)e.removeChild(c);if(typeof i=="function"){var m=i;i=function(){var R=sa(v);m.call(R)}}var v=jc(e,0,!1,null,null,!1,!1,"",lp);return e._reactRootContainer=v,e[tr]=v.current,gs(e.nodeType===8?e.parentNode:e),qr(function(){oa(n,v,r,i)}),v}function la(e,n,r,i,c){var u=r._reactRootContainer;if(u){var f=u;if(typeof c=="function"){var m=c;c=function(){var v=sa(f);m.call(v)}}oa(n,f,e,c)}else f=Bg(r,n,e,c,i);return sa(f)}B=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var r=Pr(n.pendingLanes);r!==0&&(y(n,r|1),dn(n,at()),(Ve&6)===0&&(To=at()+500,wr()))}break;case 13:qr(function(){var i=sr(e,1);if(i!==null){var c=Jt();Pn(i,e,1,c)}}),Cc(e,1)}},ie=function(e){if(e.tag===13){var n=sr(e,134217728);if(n!==null){var r=Jt();Pn(n,e,134217728,r)}Cc(e,134217728)}},be=function(e){if(e.tag===13){var n=Nr(e),r=sr(e,n);if(r!==null){var i=Jt();Pn(r,e,n,i)}Cc(e,n)}},Me=function(){return T},kn=function(e,n){var r=T;try{return T=e,n()}finally{T=r}},H=function(e,n,r){switch(n){case"input":if(Ye(e,r),n=r.name,r.type==="radio"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<r.length;n++){var i=r[n];if(i!==e&&i.form===e.form){var c=ji(i);if(!c)throw Error(a(90));mt(i),Ye(i,c)}}}break;case"textarea":it(e,r);break;case"select":n=r.value,n!=null&&gt(e,!!r.multiple,n,!1)}},Qe=bc,Ct=qr;var Hg={usingClientEntryPoint:!1,Events:[bs,bo,ji,oo,Lr,bc]},As={findFiberByHostInstance:Fr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ug={bundleType:As.bundleType,version:As.version,rendererPackageName:As.rendererPackageName,rendererConfig:As.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:re.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ri(e),e===null?null:e.stateNode},findFiberByHostInstance:As.findFiberByHostInstance||Dg,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ca=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ca.isDisabled&&ca.supportsFiber)try{io=ca.inject(Ug),Sn=ca}catch{}}return fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Hg,fn.createPortal=function(e,n){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_c(n))throw Error(a(200));return Fg(e,n,null,r)},fn.createRoot=function(e,n){if(!_c(e))throw Error(a(299));var r=!1,i="",c=ap;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=jc(e,1,!1,null,null,r,!1,i,c),e[tr]=n.current,gs(e.nodeType===8?e.parentNode:e),new Nc(n)},fn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=ri(n),e=e===null?null:e.stateNode,e},fn.flushSync=function(e){return qr(e)},fn.hydrate=function(e,n,r){if(!aa(n))throw Error(a(200));return la(null,e,n,!0,r)},fn.hydrateRoot=function(e,n,r){if(!_c(e))throw Error(a(405));var i=r!=null&&r.hydratedSources||null,c=!1,u="",f=ap;if(r!=null&&(r.unstable_strictMode===!0&&(c=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(f=r.onRecoverableError)),n=sp(n,null,e,1,r??null,c,!1,u,f),e[tr]=n.current,gs(e),i)for(e=0;e<i.length;e++)r=i[e],c=r._getVersion,c=c(r._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[r,c]:n.mutableSourceEagerHydrationData.push(r,c);return new ia(n)},fn.render=function(e,n,r){if(!aa(n))throw Error(a(200));return la(null,e,n,!1,r)},fn.unmountComponentAtNode=function(e){if(!aa(e))throw Error(a(40));return e._reactRootContainer?(qr(function(){la(null,null,e,!1,function(){e._reactRootContainer=null,e[tr]=null})}),!0):!1},fn.unstable_batchedUpdates=bc,fn.unstable_renderSubtreeIntoContainer=function(e,n,r,i){if(!aa(r))throw Error(a(200));if(e==null||e._reactInternals===void 0)throw Error(a(38));return la(e,n,r,!1,i)},fn.version="18.3.1-next-f1338f8080-20240426",fn}var gp;function Jg(){if(gp)return Rc.exports;gp=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(o){console.error(o)}}return t(),Rc.exports=Xg(),Rc.exports}var xp;function Zg(){if(xp)return ua;xp=1;var t=Jg();return ua.createRoot=t.createRoot,ua.hydrateRoot=t.hydrateRoot,ua}var e0=Zg();const t0="modulepreload",n0=function(t){return"/"+t},yp={},ro=function(o,a,l){let d=Promise.resolve();if(a&&a.length>0){let h=function(z){return Promise.all(z.map(M=>Promise.resolve(M).then(O=>({status:"fulfilled",value:O}),O=>({status:"rejected",reason:O}))))};document.getElementsByTagName("link");const g=document.querySelector("meta[property=csp-nonce]"),x=(g==null?void 0:g.nonce)||(g==null?void 0:g.getAttribute("nonce"));d=h(a.map(z=>{if(z=n0(z),z in yp)return;yp[z]=!0;const M=z.endsWith(".css"),O=M?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${z}"]${O}`))return;const F=document.createElement("link");if(F.rel=M?"stylesheet":t0,M||(F.as="script"),F.crossOrigin="",F.href=z,x&&F.setAttribute("nonce",x),document.head.appendChild(F),M)return new Promise((te,ne)=>{F.addEventListener("load",te),F.addEventListener("error",()=>ne(new Error(`Unable to preload CSS for ${z}`)))})}))}function p(h){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=h,window.dispatchEvent(g),!g.defaultPrevented)throw h}return d.then(h=>{for(const g of h||[])g.status==="rejected"&&p(g.reason);return o().catch(p)})};var nt="-ms-",Ks="-moz-",Ge="-webkit-",hh="comm",Ha="rule",_u="decl",r0="@import",o0="@namespace",mh="@keyframes",s0="@layer",gh=Math.abs,Iu=String.fromCharCode,iu=Object.assign;function i0(t,o){return $t(t,0)^45?(((o<<2^$t(t,0))<<2^$t(t,1))<<2^$t(t,2))<<2^$t(t,3):0}function xh(t){return t.trim()}function ur(t,o){return(t=o.exec(t))?t[0]:t}function Oe(t,o,a){return t.replace(o,a)}function Ca(t,o,a){return t.indexOf(o,a)}function $t(t,o){return t.charCodeAt(o)|0}function no(t,o,a){return t.slice(o,a)}function Fn(t){return t.length}function yh(t){return t.length}function Bs(t,o){return o.push(t),t}function a0(t,o){return t.map(o).join("")}function bp(t,o){return t.filter(function(a){return!ur(a,o)})}var Ua=1,Go=1,bh=0,Tn=0,vt=0,Ko="";function Va(t,o,a,l,d,p,h,g){return{value:t,root:o,parent:a,type:l,props:d,children:p,line:Ua,column:Go,length:h,return:"",siblings:g}}function Tr(t,o){return iu(Va("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},o)}function Mo(t){for(;t.root;)t=Tr(t.root,{children:[t]});Bs(t,t.siblings)}function l0(){return vt}function c0(){return vt=Tn>0?$t(Ko,--Tn):0,Go--,vt===10&&(Go=1,Ua--),vt}function Hn(){return vt=Tn<bh?$t(Ko,Tn++):0,Go++,vt===10&&(Go=1,Ua++),vt}function Ar(){return $t(Ko,Tn)}function Na(){return Tn}function Wa(t,o){return no(Ko,t,o)}function Xs(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function u0(t){return Ua=Go=1,bh=Fn(Ko=t),Tn=0,[]}function d0(t){return Ko="",t}function Mc(t){return xh(Wa(Tn-1,au(t===91?t+2:t===40?t+1:t)))}function f0(t){for(;(vt=Ar())&&vt<33;)Hn();return Xs(t)>2||Xs(vt)>3?"":" "}function p0(t,o){for(;--o&&Hn()&&!(vt<48||vt>102||vt>57&&vt<65||vt>70&&vt<97););return Wa(t,Na()+(o<6&&Ar()==32&&Hn()==32))}function au(t){for(;Hn();)switch(vt){case t:return Tn;case 34:case 39:t!==34&&t!==39&&au(vt);break;case 40:t===41&&au(t);break;case 92:Hn();break}return Tn}function h0(t,o){for(;Hn()&&t+vt!==57;)if(t+vt===84&&Ar()===47)break;return"/*"+Wa(o,Tn-1)+"*"+Iu(t===47?t:Hn())}function m0(t){for(;!Xs(Ar());)Hn();return Wa(t,Tn)}function g0(t){return d0(_a("",null,null,null,[""],t=u0(t),0,[0],t))}function _a(t,o,a,l,d,p,h,g,x){for(var z=0,M=0,O=h,F=0,te=0,ne=0,Z=1,P=1,V=1,S=0,I="",re=d,K=p,ce=l,q=I;P;)switch(ne=S,S=Hn()){case 40:if(ne!=108&&$t(q,O-1)==58){Ca(q+=Oe(Mc(S),"&","&\f"),"&\f",gh(z?g[z-1]:0))!=-1&&(V=-1);break}case 34:case 39:case 91:q+=Mc(S);break;case 9:case 10:case 13:case 32:q+=f0(ne);break;case 92:q+=p0(Na()-1,7);continue;case 47:switch(Ar()){case 42:case 47:Bs(x0(h0(Hn(),Na()),o,a,x),x),(Xs(ne||1)==5||Xs(Ar()||1)==5)&&Fn(q)&&no(q,-1,void 0)!==" "&&(q+=" ");break;default:q+="/"}break;case 123*Z:g[z++]=Fn(q)*V;case 125*Z:case 59:case 0:switch(S){case 0:case 125:P=0;case 59+M:V==-1&&(q=Oe(q,/\f/g,"")),te>0&&(Fn(q)-O||Z===0&&ne===47)&&Bs(te>32?wp(q+";",l,a,O-1,x):wp(Oe(q," ","")+";",l,a,O-2,x),x);break;case 59:q+=";";default:if(Bs(ce=vp(q,o,a,z,M,d,g,I,re=[],K=[],O,p),p),S===123)if(M===0)_a(q,o,ce,ce,re,p,O,g,K);else{switch(F){case 99:if($t(q,3)===110)break;case 108:if($t(q,2)===97)break;default:M=0;case 100:case 109:case 115:}M?_a(t,ce,ce,l&&Bs(vp(t,ce,ce,0,0,d,g,I,d,re=[],O,K),K),d,K,O,g,l?re:K):_a(q,ce,ce,ce,[""],K,0,g,K)}}z=M=te=0,Z=V=1,I=q="",O=h;break;case 58:O=1+Fn(q),te=ne;default:if(Z<1){if(S==123)--Z;else if(S==125&&Z++==0&&c0()==125)continue}switch(q+=Iu(S),S*Z){case 38:V=M>0?1:(q+="\f",-1);break;case 44:g[z++]=(Fn(q)-1)*V,V=1;break;case 64:Ar()===45&&(q+=Mc(Hn())),F=Ar(),M=O=Fn(I=q+=m0(Na())),S++;break;case 45:ne===45&&Fn(q)==2&&(Z=0)}}return p}function vp(t,o,a,l,d,p,h,g,x,z,M,O){for(var F=d-1,te=d===0?p:[""],ne=yh(te),Z=0,P=0,V=0;Z<l;++Z)for(var S=0,I=no(t,F+1,F=gh(P=h[Z])),re=t;S<ne;++S)(re=xh(P>0?te[S]+" "+I:Oe(I,/&\f/g,te[S])))&&(x[V++]=re);return Va(t,o,a,d===0?Ha:g,x,z,M,O)}function x0(t,o,a,l){return Va(t,o,a,hh,Iu(l0()),no(t,2,-2),0,l)}function wp(t,o,a,l,d){return Va(t,o,a,_u,no(t,0,l),no(t,l+1,-1),l,d)}function vh(t,o,a){switch(i0(t,o)){case 5103:return Ge+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Ge+t+t;case 4855:return Ge+t.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+t;case 4789:return Ks+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return Ge+t+Ks+t+nt+t+t;case 5936:switch($t(t,o+11)){case 114:return Ge+t+nt+Oe(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return Ge+t+nt+Oe(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return Ge+t+nt+Oe(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return Ge+t+nt+t+t;case 6165:return Ge+t+nt+"flex-"+t+t;case 5187:return Ge+t+Oe(t,/(\w+).+(:[^]+)/,Ge+"box-$1$2"+nt+"flex-$1$2")+t;case 5443:return Ge+t+nt+"flex-item-"+Oe(t,/flex-|-self/g,"")+(ur(t,/flex-|baseline/)?"":nt+"grid-row-"+Oe(t,/flex-|-self/g,""))+t;case 4675:return Ge+t+nt+"flex-line-pack"+Oe(t,/align-content|flex-|-self/g,"")+t;case 5548:return Ge+t+nt+Oe(t,"shrink","negative")+t;case 5292:return Ge+t+nt+Oe(t,"basis","preferred-size")+t;case 6060:return Ge+"box-"+Oe(t,"-grow","")+Ge+t+nt+Oe(t,"grow","positive")+t;case 4554:return Ge+Oe(t,/([^-])(transform)/g,"$1"+Ge+"$2")+t;case 6187:return Oe(Oe(Oe(t,/(zoom-|grab)/,Ge+"$1"),/(image-set)/,Ge+"$1"),t,"")+t;case 5495:case 3959:return Oe(t,/(image-set\([^]*)/,Ge+"$1$`$1");case 4968:return Oe(Oe(t,/(.+:)(flex-)?(.*)/,Ge+"box-pack:$3"+nt+"flex-pack:$3"),/space-between/,"justify")+Ge+t+t;case 4200:if(!ur(t,/flex-|baseline/))return nt+"grid-column-align"+no(t,o)+t;break;case 2592:case 3360:return nt+Oe(t,"template-","")+t;case 4384:case 3616:return a&&a.some(function(l,d){return o=d,ur(l.props,/grid-\w+-end/)})?~Ca(t+(a=a[o].value),"span",0)?t:nt+Oe(t,"-start","")+t+nt+"grid-row-span:"+(~Ca(a,"span",0)?ur(a,/\d+/):+ur(a,/\d+/)-+ur(t,/\d+/))+";":nt+Oe(t,"-start","")+t;case 4896:case 4128:return a&&a.some(function(l){return ur(l.props,/grid-\w+-start/)})?t:nt+Oe(Oe(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Oe(t,/(.+)-inline(.+)/,Ge+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Fn(t)-1-o>6)switch($t(t,o+1)){case 109:if($t(t,o+4)!==45)break;case 102:return Oe(t,/(.+:)(.+)-([^]+)/,"$1"+Ge+"$2-$3$1"+Ks+($t(t,o+3)==108?"$3":"$2-$3"))+t;case 115:return~Ca(t,"stretch",0)?vh(Oe(t,"stretch","fill-available"),o,a)+t:t}break;case 5152:case 5920:return Oe(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,p,h,g,x,z){return nt+d+":"+p+z+(h?nt+d+"-span:"+(g?x:+x-+p)+z:"")+t});case 4949:if($t(t,o+6)===121)return Oe(t,":",":"+Ge)+t;break;case 6444:switch($t(t,$t(t,14)===45?18:11)){case 120:return Oe(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Ge+($t(t,14)===45?"inline-":"")+"box$3$1"+Ge+"$2$3$1"+nt+"$2box$3")+t;case 100:return Oe(t,":",":"+nt)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Oe(t,"scroll-","scroll-snap-")+t}return t}function Fa(t,o){for(var a="",l=0;l<t.length;l++)a+=o(t[l],l,t,o)||"";return a}function y0(t,o,a,l){switch(t.type){case s0:if(t.children.length)break;case r0:case o0:case _u:return t.return=t.return||t.value;case hh:return"";case mh:return t.return=t.value+"{"+Fa(t.children,l)+"}";case Ha:if(!Fn(t.value=t.props.join(",")))return""}return Fn(a=Fa(t.children,l))?t.return=t.value+"{"+a+"}":""}function b0(t){var o=yh(t);return function(a,l,d,p){for(var h="",g=0;g<o;g++)h+=t[g](a,l,d,p)||"";return h}}function v0(t){return function(o){o.root||(o=o.return)&&t(o)}}function w0(t,o,a,l){if(t.length>-1&&!t.return)switch(t.type){case _u:t.return=vh(t.value,t.length,a);return;case mh:return Fa([Tr(t,{value:Oe(t.value,"@","@"+Ge)})],l);case Ha:if(t.length)return a0(a=t.props,function(d){switch(ur(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Mo(Tr(t,{props:[Oe(d,/:(read-\w+)/,":"+Ks+"$1")]})),Mo(Tr(t,{props:[d]})),iu(t,{props:bp(a,l)});break;case"::placeholder":Mo(Tr(t,{props:[Oe(d,/:(plac\w+)/,":"+Ge+"input-$1")]})),Mo(Tr(t,{props:[Oe(d,/:(plac\w+)/,":"+Ks+"$1")]})),Mo(Tr(t,{props:[Oe(d,/:(plac\w+)/,nt+"input-$1")]})),Mo(Tr(t,{props:[d]})),iu(t,{props:bp(a,l)});break}return""})}}var Ho={};function dr(t,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${t} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var Lc,zc;const qo=typeof process<"u"&&Ho!==void 0&&(Ho.REACT_APP_SC_ATTR||Ho.SC_ATTR)||"data-styled",wh="active",Sh="data-styled-version",Ga="6.6.0",$u=`/*!sc*/
`,Qs=typeof window<"u"&&typeof document<"u";if(!zt.createContext)throw dr(19);function Sp(t){if(typeof process<"u"&&Ho!==void 0){const o=Ho[t];if(o!==void 0&&o!=="")return o!=="false"}}const S0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(zc=(Lc=Sp("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Lc!==void 0?Lc:Sp("SC_DISABLE_SPEEDY"))!==null&&zc!==void 0?zc:typeof process<"u"&&Ho!==void 0&&!1),kh="sc-keyframes-",k0={};let Ia=new Map,Da=new Map,$a=1;const Hs=t=>{if(Ia.has(t))return Ia.get(t);for(;Da.has($a);)$a++;const o=$a++;return Ia.set(t,o),Da.set(o,t),o},E0=t=>Da.get(t),j0=(t,o)=>{$a=o+1,Ia.set(t,o),Da.set(o,t)},Ru=Object.freeze([]),Yo=Object.freeze({});function Eh(t,o,a=Yo){return t.theme!==a.theme&&t.theme||o||a.theme}const C0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,N0=/(^-|-$)/g;function jh(t){return t.replace(C0,"-").replace(N0,"")}const _0=/(a)(d)/gi,kp=t=>String.fromCharCode(t+(t>25?39:97));function Tu(t){let o,a="";for(o=Math.abs(t);o>52;o=o/52|0)a=kp(o%52)+a;return(kp(o%52)+a).replace(_0,"$1-$2")}const lu=5381,eo=(t,o)=>{let a=o.length;for(;a;)t=33*t^o.charCodeAt(--a);return t},Ch=t=>eo(lu,t);function Au(t){return Tu(Ch(t)>>>0)}function I0(t){return t.displayName||t.name||"Component"}function cu(t){return typeof t=="string"&&!0}function $0(t){return cu(t)?`styled.${t}`:`Styled(${I0(t)})`}const Nh=Symbol.for("react.memo"),R0=Symbol.for("react.forward_ref"),T0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},A0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},_h={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},M0={[R0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Nh]:_h};function Ep(t){return("type"in(o=t)&&o.type.$$typeof)===Nh?_h:"$$typeof"in t?M0[t.$$typeof]:T0;var o}const L0=Object.defineProperty,z0=Object.getOwnPropertyNames,O0=Object.getOwnPropertySymbols,P0=Object.getOwnPropertyDescriptor,F0=Object.getPrototypeOf,D0=Object.prototype;function Ih(t,o,a){if(typeof o!="string"){const l=F0(o);l&&l!==D0&&Ih(t,l,a);const d=z0(o).concat(O0(o)),p=Ep(t),h=Ep(o);for(let g=0;g<d.length;++g){const x=d[g];if(!(x in A0||a&&a[x]||h&&x in h||p&&x in p)){const z=P0(o,x);try{L0(t,x,z)}catch{}}}}return t}function Qo(t){return typeof t=="function"}const B0=Symbol.for("react.forward_ref");function Mu(t){return t!=null&&(typeof t=="object"||typeof t=="function")&&t.$$typeof===B0&&"styledComponentId"in t}function Us(t,o){return t&&o?t+" "+o:t||o||""}function Ba(t,o){return t.join("")}function Js(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function uu(t,o,a=!1){if(!a&&!Js(t)&&!Array.isArray(t))return o;if(Array.isArray(o))for(let l=0;l<o.length;l++)t[l]=uu(t[l],o[l]);else if(Js(o))for(const l in o)t[l]=uu(t[l],o[l]);return t}function Lu(t,o){Object.defineProperty(t,"toString",{value:o})}const H0=class{constructor(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t,this._cGroup=0,this._cIndex=0}indexOfGroup(t){if(t===this._cGroup)return this._cIndex;let o=this._cIndex;if(t>this._cGroup)for(let a=this._cGroup;a<t;a++)o+=this.groupSizes[a];else for(let a=this._cGroup-1;a>=t;a--)o-=this.groupSizes[a];return this._cGroup=t,this._cIndex=o,o}insertRules(t,o){if(t>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let h=p;for(;t>=h;)if(h<<=1,h<0)throw dr(16,`${t}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let g=p;g<h;g++)this.groupSizes[g]=0}let a=this.indexOfGroup(t+1),l=0;for(let d=0,p=o.length;d<p;d++)this.tag.insertRule(a,o[d])&&(this.groupSizes[t]++,a++,l++);l>0&&this._cGroup>t&&(this._cIndex+=l)}clearGroup(t){if(t<this.length){const o=this.groupSizes[t],a=this.indexOfGroup(t),l=a+o;this.groupSizes[t]=0;for(let d=a;d<l;d++)this.tag.deleteRule(a);o>0&&this._cGroup>t&&(this._cIndex-=o)}}getGroup(t){let o="";if(t>=this.length||this.groupSizes[t]===0)return o;const a=this.groupSizes[t],l=this.indexOfGroup(t),d=l+a;for(let p=l;p<d;p++)o+=this.tag.getRule(p)+$u;return o}},U0=`style[${qo}][${Sh}="${Ga}"]`,V0=new RegExp(`^${qo}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),jp=t=>typeof ShadowRoot<"u"&&t instanceof ShadowRoot||"host"in t&&t.nodeType===11,du=t=>{if(!t)return document;if(jp(t))return t;if("getRootNode"in t){const o=t.getRootNode();if(jp(o))return o}return document},W0=(t,o,a)=>{const l=a.split(",");let d;for(let p=0,h=l.length;p<h;p++)(d=l[p])&&t.registerName(o,d)},G0=(t,o)=>{var a;const l=((a=o.textContent)!==null&&a!==void 0?a:"").split($u),d=[];for(let p=0,h=l.length;p<h;p++){const g=l[p].trim();if(!g)continue;const x=g.match(V0);if(x){const z=0|parseInt(x[1],10),M=x[2];z!==0&&(j0(M,z),W0(t,M,x[3]),t.getTag().insertRules(z,d)),d.length=0}else d.push(g)}},Oc=t=>{const a=du(t.options.target).querySelectorAll(U0);for(let l=0,d=a.length;l<d;l++){const p=a[l];p&&p.getAttribute(qo)!==wh&&(G0(t,p),p.parentNode&&p.parentNode.removeChild(p))}};let Ls=!1;function q0(){if(Ls!==!1)return Ls;if(typeof document<"u"){const t=document.head.querySelector('meta[property="csp-nonce"]');if(t)return Ls=t.nonce||t.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return Ls=o.getAttribute("content")||void 0}return Ls=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const $h=(t,o)=>{if(typeof document>"u")throw dr(20);const a=document.head,l=t||a,d=document.createElement("style"),p=(x=>{const z=Array.from(x.querySelectorAll(`style[${qo}]`));return z[z.length-1]})(l),h=p!==void 0?p.nextSibling:null;d.setAttribute(qo,wh),d.setAttribute(Sh,Ga);const g=o||q0();return g&&d.setAttribute("nonce",g),l.insertBefore(d,h),d},Y0=class{constructor(t,o){this.element=$h(t,o),this.element.appendChild(document.createTextNode("")),this.sheet=(a=>{var l;if(a.sheet)return a.sheet;const d=(l=a.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let p=0,h=d.length;p<h;p++){const g=d[p];if(g.ownerNode===a)return g}throw dr(17)})(this.element),this.length=0}insertRule(t,o){try{return this.sheet.insertRule(o,t),this.length++,!0}catch{return!1}}deleteRule(t){this.sheet.deleteRule(t),this.length--}getRule(t){const o=this.sheet.cssRules[t];return o&&o.cssText?o.cssText:""}},K0=class{constructor(t,o){this.element=$h(t,o),this.nodes=this.element.childNodes,this.length=0}insertRule(t,o){if(t<=this.length&&t>=0){const a=document.createTextNode(o);return this.element.insertBefore(a,this.nodes[t]||null),this.length++,!0}return!1}deleteRule(t){this.element.removeChild(this.nodes[t]),this.length--}getRule(t){return t<this.length?this.nodes[t].textContent:""}};let Cp=Qs;const Q0={isServer:!Qs,useCSSOMInjection:!S0};class ti{static registerId(o){return Hs(o)}constructor(o=Yo,a={},l){this.options=Object.assign(Object.assign({},Q0),o),this.gs=a,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!o.isServer,!this.server&&Qs&&Cp&&(Cp=!1,Oc(this)),Lu(this,()=>(d=>{const p=d.getTag(),{length:h}=p;let g="";for(let x=0;x<h;x++){const z=E0(x);if(z===void 0)continue;const M=d.names.get(z);if(M===void 0||!M.size)continue;const O=p.getGroup(x);if(O.length===0)continue;const F=qo+".g"+x+'[id="'+z+'"]';let te="";for(const ne of M)ne.length>0&&(te+=ne+",");g+=O+F+'{content:"'+te+'"}'+$u}return g})(this))}rehydrate(){!this.server&&Qs&&Oc(this)}reconstructWithOptions(o,a=!0){const l=new ti(Object.assign(Object.assign({},this.options),o),this.gs,a&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&Qs&&o.target!==this.options.target&&du(this.options.target)!==du(o.target)&&Oc(l),l}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:a,target:l,nonce:d})=>a?new Y0(l,d):new K0(l,d))(this.options),new H0(o)));var o}hasNameForId(o,a){var l,d;return(d=(l=this.names.get(o))===null||l===void 0?void 0:l.has(a))!==null&&d!==void 0&&d}registerName(o,a){Hs(o),o.startsWith(kh)&&this.keyframeIds.add(o);const l=this.names.get(o);l?l.add(a):this.names.set(o,new Set([a]))}insertRules(o,a,l){this.registerName(o,a),this.getTag().insertRules(Hs(o),l)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(Hs(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const Rh=new WeakSet,X0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function J0(t,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||t in X0||t.startsWith("--")?String(o).trim():o+"px"}const Zr=47;function Np(t){if(t.charCodeAt(0)===45&&t.charCodeAt(1)===45)return t;let o="";for(let a=0;a<t.length;a++){const l=t.charCodeAt(a);o+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):t[a]}return o.startsWith("ms-")?"-"+o:o}const Th=Symbol.for("sc-keyframes");function Z0(t){return typeof t=="object"&&t!==null&&Th in t}function Ah(t){return Qo(t)&&!(t.prototype&&t.prototype.isReactComponent)}const Mh=t=>t==null||t===!1||t==="",ex=Symbol.for("react.client.reference");function _p(t){return t.$$typeof===ex}function Lh(t,o){for(const a in t){const l=t[a];t.hasOwnProperty(a)&&!Mh(l)&&(Array.isArray(l)&&Rh.has(l)||Qo(l)?o.push(Np(a)+":",l,";"):Js(l)?(o.push(a+" {"),Lh(l,o),o.push("}")):o.push(Np(a)+": "+J0(a,l)+";"))}}function Mr(t,o,a,l,d=[]){if(Mh(t))return d;const p=typeof t;if(p==="string")return d.push(t),d;if(p==="function"){if(_p(t))return d;if(Ah(t)&&o){const h=t(o);return Mr(h,o,a,l,d)}return d.push(t),d}if(Array.isArray(t)){for(let h=0;h<t.length;h++)Mr(t[h],o,a,l,d);return d}return Mu(t)?(d.push(`.${t.styledComponentId}`),d):Z0(t)?(a?(t.inject(a,l),d.push(t.getName(l))):d.push(t),d):_p(t)?d:Js(t)?t.toString!==Object.prototype.toString?(d.push(t.toString()),d):(Lh(t,d),d):(d.push(t.toString()),d)}const tx=Ch(Ga);class nx{constructor(o,a,l){this.rules=o,this.componentId=a,this.baseHash=eo(tx,a),this.baseStyle=l,ti.registerId(a)}generateAndInjectStyles(o,a,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,a,l):"";{let p="";for(let h=0;h<this.rules.length;h++){const g=this.rules[h];if(typeof g=="string")p+=g;else if(g)if(Ah(g)){const x=g(o);typeof x=="string"?p+=x:x!=null&&x!==!1&&(p+=Ba(Mr(x,o,a,l)))}else p+=Ba(Mr(g,o,a,l))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+p:p;let g=this.dynamicNameCache.get(h);if(!g){if(g=Tu(eo(eo(this.baseHash,l.hash),p)>>>0),this.dynamicNameCache.size>=200){const x=this.dynamicNameCache.keys().next().value;x!==void 0&&this.dynamicNameCache.delete(x)}this.dynamicNameCache.set(h,g)}if(!a.hasNameForId(this.componentId,g)){const x=l(p,"."+g,void 0,this.componentId);a.insertRules(this.componentId,g,x)}d=Us(d,g)}}return d}}const rx=/&/g;function zh(t,o){let a=0;for(;--o>=0&&t.charCodeAt(o)===92;)a++;return!(1&~a)}function Pc(t){const o=t.length;let a="",l=0,d=0,p=0,h=!1,g=!1;for(let x=0;x<o;x++){const z=t.charCodeAt(x);if(p!==0||h||z!==Zr||t.charCodeAt(x+1)!==42)if(h)z===42&&t.charCodeAt(x+1)===Zr&&(h=!1,x++);else if(z!==34&&z!==39||zh(t,x)){if(p===0)if(z===123)d++;else if(z===125){if(d--,d<0){g=!0;let M=x+1;for(;M<o;){const O=t.charCodeAt(M);if(O===59||O===10)break;M++}M<o&&t.charCodeAt(M)===59&&M++,d=0,x=M-1,l=M;continue}d===0&&(a+=t.substring(l,x+1),l=x+1)}else z===59&&d===0&&(a+=t.substring(l,x+1),l=x+1)}else p===0?p=z:p===z&&(p=0);else h=!0,x++}return g||d!==0||p!==0?(l<o&&d===0&&p===0&&(a+=t.substring(l)),a):t}function Oh(t,o){const a=o+" ",l=","+a;for(let d=0;d<t.length;d++){const p=t[d];if(p.type==="rule"){p.value=(a+p.value).replaceAll(",",l);const h=p.props,g=[];for(let x=0;x<h.length;x++)g[x]=a+h[x];p.props=g}Array.isArray(p.children)&&p.type!=="@keyframes"&&Oh(p.children,o)}return t}function ox({options:t=Yo,plugins:o=Ru}=Yo){let a,l,d;const p=(F,te,ne)=>ne.startsWith(l)&&ne.endsWith(l)&&ne.replaceAll(l,"").length>0?`.${a}`:F,h=o.slice();h.push(F=>{F.type===Ha&&F.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),F.props[0]=F.props[0].replace(rx,l).replace(d,p))}),t.prefix&&h.push(w0),h.push(y0);let g=[];const x=b0(h.concat(v0(F=>g.push(F)))),z=(F,te="",ne="",Z="&")=>{a=Z,l=te,d=void 0;const P=(function(S){const I=S.indexOf("//")!==-1,re=S.indexOf("}")!==-1;if(!I&&!re)return S;if(!I)return Pc(S);const K=S.length;let ce="",q=0,ee=0,j=0,Le=0,_e=0,ke=!1;for(;ee<K;){const le=S.charCodeAt(ee);if(le!==34&&le!==39||zh(S,ee))if(j===0)if(le===Zr&&ee+1<K&&S.charCodeAt(ee+1)===42){for(ee+=2;ee+1<K&&(S.charCodeAt(ee)!==42||S.charCodeAt(ee+1)!==Zr);)ee++;ee+=2}else if(le!==40)if(le!==41)if(Le>0)ee++;else if(le===42&&ee+1<K&&S.charCodeAt(ee+1)===Zr)ce+=S.substring(q,ee),ee+=2,q=ee,ke=!0;else if(le===Zr&&ee+1<K&&S.charCodeAt(ee+1)===Zr){for(ce+=S.substring(q,ee);ee<K&&S.charCodeAt(ee)!==10;)ee++;q=ee,ke=!0}else le===123?_e++:le===125&&_e--,ee++;else Le>0&&Le--,ee++;else Le++,ee++;else ee++;else j===0?j=le:j===le&&(j=0),ee++}return ke?(q<K&&(ce+=S.substring(q)),_e===0?ce:Pc(ce)):_e===0?S:Pc(S)})(F);let V=g0(ne||te?ne+" "+te+" { "+P+" }":P);return t.namespace&&(V=Oh(V,t.namespace)),g=[],Fa(V,x),g},M=t;let O=lu;for(let F=0;F<o.length;F++)o[F].name||dr(15),O=eo(O,o[F].name);return M!=null&&M.namespace&&(O=eo(O,M.namespace)),M!=null&&M.prefix&&(O=eo(O,"p")),z.hash=O!==lu?O.toString():"",z}const sx=new ti,fu=ox(),Ph=zt.createContext({shouldForwardProp:void 0,styleSheet:sx,stylis:fu,stylisPlugins:void 0});Ph.Consumer;function Fh(){return zt.useContext(Ph)}const Zs=zt.createContext(void 0);Zs.Consumer;function Ra(t){const o=zt.useContext(Zs),a=zt.useMemo(()=>(function(l,d){if(!l)throw dr(14);if(Qo(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw dr(8);return d?Object.assign(Object.assign({},d),l):l})(t.theme,o),[t.theme,o]);return t.children?zt.createElement(Zs.Provider,{value:a},t.children):null}const Fc={};function ix(t,o){const a=typeof t!="string"?"sc":jh(t);Fc[a]=(Fc[a]||0)+1;const l=a+"-"+Au(Ga+a+Fc[a]);return o?o+"-"+l:l}function ax(t,o,a){const l=Mu(t),d=t,p=!cu(t),{attrs:h=Ru,componentId:g=ix(o.displayName,o.parentComponentId),displayName:x=$0(t)}=o,z=o.displayName&&o.componentId?jh(o.displayName)+"-"+o.componentId:o.componentId||g,M=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:O}=o;if(l&&d.shouldForwardProp){const Z=d.shouldForwardProp;if(o.shouldForwardProp){const P=o.shouldForwardProp;O=(V,S)=>Z(V,S)&&P(V,S)}else O=Z}const F=new nx(a,z,l?d.componentStyle:void 0);function te(Z,P){return(function(V,S,I){const{attrs:re,componentStyle:K,defaultProps:ce,foldedComponentIds:q,styledComponentId:ee,target:j}=V,Le=zt.useContext(Zs),_e=Fh(),ke=V.shouldForwardProp||_e.shouldForwardProp,le=Eh(S,Le,ce)||Yo,[Ne,Re]=(function(b,A,xe){const Y=Object.assign(Object.assign({},A),{className:void 0,theme:xe});let Se=null;const ae=b.length>1;for(let se=0;se<b.length;se++){const de=b[se],je=Qo(de)?de(ae?Object.assign({},Y):Y):de;for(const ze in je)ze==="className"?Y.className=Us(Y.className,je[ze]):ze==="style"?Y.style=Object.assign(Object.assign({},Y.style),je[ze]):je[ze]===void 0?ze in Y&&(Y[ze]!==void 0&&(Se||(Se=[])).push(ze),Y[ze]=void 0):Y[ze]=je[ze]}return"className"in A&&typeof A.className=="string"&&(Y.className=Us(Y.className,A.className)),[Y,Se]})(re,S,le),Te=K.generateAndInjectStyles(Ne,_e.styleSheet,_e.stylis),we=Ne.as||j,C=cu(we),L=(function(b,A,xe,Y,Se,ae){const se={};for(const de in b)de[0]==="$"||de==="as"||de==="theme"&&b.theme===xe||(de==="forwardedAs"?b.forwardedAs!==void 0&&(se.as=b.forwardedAs):b[de]===void 0?de==="className"||Se||ae!==null&&ae.indexOf(de)!==-1||Y&&!Y(de,A)||(se[de]=void 0):Y&&!Y(de,A)||(se[de]=b[de]));return se})(Ne,we,le,ke,C,Re);let D=Us(q,ee);return Te&&(D+=" "+Te),Ne.className&&(D+=" "+Ne.className),L[C&&we.includes("-")?"class":"className"]=D,I&&(L.ref=I),k.createElement(we,L)})(ne,Z,P)}te.displayName=x;let ne=zt.forwardRef(te);return ne.attrs=M,ne.componentStyle=F,ne.displayName=x,ne.shouldForwardProp=O,ne.foldedComponentIds=l?Us(d.foldedComponentIds,d.styledComponentId):"",ne.styledComponentId=z,ne.target=l?d.target:t,Object.defineProperty(ne,"defaultProps",{get(){return this._foldedDefaultProps},set(Z){this._foldedDefaultProps=l?(function(P,...V){for(const S of V)uu(P,S,!0);return P})({},d.defaultProps,Z):Z}}),Lu(ne,()=>`.${ne.styledComponentId}`),p&&Ih(ne,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),ne}var lx=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Ip(t,o){const a=[t[0]];for(let l=0,d=o.length;l<d;l+=1)a.push(o[l],t[l+1]);return a}const $p=t=>(Rh.add(t),t);function zu(t,...o){if(Qo(t)||Js(t))return $p(Mr(Ip(Ru,[t,...o])));const a=t;return o.length===0&&a.length===1&&typeof a[0]=="string"?Mr(a):$p(Mr(Ip(a,o)))}function pu(t,o,a=Yo){if(!o)throw dr(1,o);const l=(d,...p)=>t(o,a,zu(d,...p));return l.attrs=d=>pu(t,o,Object.assign(Object.assign({},a),{attrs:Array.prototype.concat(a.attrs,d).filter(Boolean)})),l.withConfig=d=>pu(t,o,Object.assign(Object.assign({},a),d)),l}const Dh=t=>pu(ax,t),$=Dh;lx.forEach(t=>{$[t]=Dh(t)});class cx{constructor(o,a){this.instanceRules=new Map,this.rules=o,this.componentId=a,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const p=l[d];if(Qo(p)&&!Mu(p))return!1}return!0})(o),ti.registerId(this.componentId)}removeStyles(o,a){this.instanceRules.delete(o),this.rebuildGroup(a)}renderStyles(o,a,l,d){const p=this.componentId;if(this.isStatic){if(l.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,a,l,d);else{const g=this.computeRules(o,a,l,d);l.insertRules(p,g.name,g.rules)}return}const h=this.instanceRules.get(o);if(this.computeRules(o,a,l,d),!l.server&&h){const g=h.rules,x=this.instanceRules.get(o).rules;if(g.length===x.length){let z=!0;for(let M=0;M<g.length;M++)if(g[M]!==x[M]){z=!1;break}if(z)return}}this.rebuildGroup(l)}computeRules(o,a,l,d){const p=Ba(Mr(this.rules,a,l,d)),h={name:this.componentId+o,rules:d(p,"")};return this.instanceRules.set(o,h),h}rebuildGroup(o){const a=this.componentId;o.clearRules(a);for(const l of this.instanceRules.values())o.insertRules(a,l.name,l.rules)}}function ux(t,...o){const a=zu(t,...o),l=`sc-global-${Au(JSON.stringify(a))}`,d=new cx(a,l),p=g=>{const x=Fh(),z=zt.useContext(Zs);let M;{const O=zt.useRef(null);O.current===null&&(O.current=x.styleSheet.allocateGSInstance(l)),M=O.current}x.styleSheet.server&&h(M,g,x.styleSheet,z,x.stylis);{const O=d.isStatic?[M,x.styleSheet,d]:[M,g,x.styleSheet,z,x.stylis,d],F=zt.useRef(d);zt.useLayoutEffect(()=>{x.styleSheet.server||(F.current!==d&&(x.styleSheet.clearRules(l),F.current=d),h(M,g,x.styleSheet,z,x.stylis))},O),zt.useLayoutEffect(()=>()=>{x.styleSheet.server||d.removeStyles(M,x.styleSheet)},[M,x.styleSheet,d])}return x.styleSheet.server&&d.instanceRules.delete(M),null};function h(g,x,z,M,O){if(d.isStatic)d.renderStyles(g,k0,z,O);else{const F=Object.assign(Object.assign({},x),{theme:Eh(x,M,p.defaultProps)});d.renderStyles(g,F,z,O)}}return zt.memo(p)}var Bh;class dx{constructor(o,a){this[Bh]=!0,this.inject=(l,d=fu)=>{const p=this.getName(d);if(!l.hasNameForId(this.id,p)){const h=d(this.rules,p,"@keyframes");l.insertRules(this.id,p,h)}},this.name=o,this.id=kh+o,this.rules=a,Hs(this.id),Lu(this,()=>{throw dr(12,String(this.name))})}getName(o=fu){return o.hash?this.name+Tu(+o.hash>>>0):this.name}}function ni(t,...o){const a=Ba(zu(t,...o)),l=Au(a);return new dx(l,a)}Bh=Th;const fe={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},fx={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Ou(t,o="2.3.0"){if(!t||typeof t!="string")return!1;const a=p=>{const h=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=a(t),d=a(o);if(!l||!d)return!1;for(let p=0;p<3;p+=1){if(l[p]<d[p])return!0;if(l[p]>d[p])return!1}return!1}function me(t){if(!t||typeof t!="string")return t||"";if(!t.includes("Ã")&&!t.includes("Â"))return t;try{const o=new Uint8Array(t.length);for(let l=0;l<t.length;l++)o[l]=t.charCodeAt(l)&255;const a=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!a.includes("�"))return a}catch{}return t.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const Ta=ux`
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
`,Zn=Object.create(null);Zn.open="0";Zn.close="1";Zn.ping="2";Zn.pong="3";Zn.message="4";Zn.upgrade="5";Zn.noop="6";const Aa=Object.create(null);Object.keys(Zn).forEach(t=>{Aa[Zn[t]]=t});const hu={type:"error",data:"parser error"},Hh=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Uh=typeof ArrayBuffer=="function",Vh=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t&&t.buffer instanceof ArrayBuffer,Pu=({type:t,data:o},a,l)=>Hh&&o instanceof Blob?a?l(o):Rp(o,l):Uh&&(o instanceof ArrayBuffer||Vh(o))?a?l(o):Rp(new Blob([o]),l):l(Zn[t]+(o||"")),Rp=(t,o)=>{const a=new FileReader;return a.onload=function(){const l=a.result.split(",")[1];o("b"+(l||""))},a.readAsDataURL(t)};function Tp(t){return t instanceof Uint8Array?t:t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}let Dc;function px(t,o){if(Hh&&t.data instanceof Blob)return t.data.arrayBuffer().then(Tp).then(o);if(Uh&&(t.data instanceof ArrayBuffer||Vh(t.data)))return o(Tp(t.data));Pu(t,!1,a=>{Dc||(Dc=new TextEncoder),o(Dc.encode(a))})}const Ap="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Vs=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let t=0;t<Ap.length;t++)Vs[Ap.charCodeAt(t)]=t;const hx=t=>{let o=t.length*.75,a=t.length,l,d=0,p,h,g,x;t[t.length-1]==="="&&(o--,t[t.length-2]==="="&&o--);const z=new ArrayBuffer(o),M=new Uint8Array(z);for(l=0;l<a;l+=4)p=Vs[t.charCodeAt(l)],h=Vs[t.charCodeAt(l+1)],g=Vs[t.charCodeAt(l+2)],x=Vs[t.charCodeAt(l+3)],M[d++]=p<<2|h>>4,M[d++]=(h&15)<<4|g>>2,M[d++]=(g&3)<<6|x&63;return z},mx=typeof ArrayBuffer=="function",Fu=(t,o)=>{if(typeof t!="string")return{type:"message",data:Wh(t,o)};const a=t.charAt(0);return a==="b"?{type:"message",data:gx(t.substring(1),o)}:Aa[a]?t.length>1?{type:Aa[a],data:t.substring(1)}:{type:Aa[a]}:hu},gx=(t,o)=>{if(mx){const a=hx(t);return Wh(a,o)}else return{base64:!0,data:t}},Wh=(t,o)=>{switch(o){case"blob":return t instanceof Blob?t:new Blob([t]);case"arraybuffer":default:return t instanceof ArrayBuffer?t:t.buffer}},Gh="",xx=(t,o)=>{const a=t.length,l=new Array(a);let d=0;t.forEach((p,h)=>{Pu(p,!1,g=>{l[h]=g,++d===a&&o(l.join(Gh))})})},yx=(t,o)=>{const a=t.split(Gh),l=[];for(let d=0;d<a.length;d++){const p=Fu(a[d],o);if(l.push(p),p.type==="error")break}return l};function bx(){return new TransformStream({transform(t,o){px(t,a=>{const l=a.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,l)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(l))}t.data&&typeof t.data!="string"&&(d[0]|=128),o.enqueue(d),o.enqueue(a)})}})}let Bc;function da(t){return t.reduce((o,a)=>o+a.length,0)}function fa(t,o){if(t[0].length===o)return t.shift();const a=new Uint8Array(o);let l=0;for(let d=0;d<o;d++)a[d]=t[0][l++],l===t[0].length&&(t.shift(),l=0);return t.length&&l<t[0].length&&(t[0]=t[0].slice(l)),a}function vx(t,o){Bc||(Bc=new TextDecoder);const a=[];let l=0,d=-1,p=!1;return new TransformStream({transform(h,g){for(a.push(h);;){if(l===0){if(da(a)<1)break;const x=fa(a,1);p=(x[0]&128)===128,d=x[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(da(a)<2)break;const x=fa(a,2);d=new DataView(x.buffer,x.byteOffset,x.length).getUint16(0),l=3}else if(l===2){if(da(a)<8)break;const x=fa(a,8),z=new DataView(x.buffer,x.byteOffset,x.length),M=z.getUint32(0);if(M>Math.pow(2,21)-1){g.enqueue(hu);break}d=M*Math.pow(2,32)+z.getUint32(4),l=3}else{if(da(a)<d)break;const x=fa(a,d);g.enqueue(Fu(p?x:Bc.decode(x),o)),l=0}if(d===0||d>t){g.enqueue(hu);break}}}})}const qh=4;function wt(t){if(t)return wx(t)}function wx(t){for(var o in wt.prototype)t[o]=wt.prototype[o];return t}wt.prototype.on=wt.prototype.addEventListener=function(t,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+t]=this._callbacks["$"+t]||[]).push(o),this};wt.prototype.once=function(t,o){function a(){this.off(t,a),o.apply(this,arguments)}return a.fn=o,this.on(t,a),this};wt.prototype.off=wt.prototype.removeListener=wt.prototype.removeAllListeners=wt.prototype.removeEventListener=function(t,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var a=this._callbacks["$"+t];if(!a)return this;if(arguments.length==1)return delete this._callbacks["$"+t],this;for(var l,d=0;d<a.length;d++)if(l=a[d],l===o||l.fn===o){a.splice(d,1);break}return a.length===0&&delete this._callbacks["$"+t],this};wt.prototype.emit=function(t){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),a=this._callbacks["$"+t],l=1;l<arguments.length;l++)o[l-1]=arguments[l];if(a){a=a.slice(0);for(var l=0,d=a.length;l<d;++l)a[l].apply(this,o)}return this};wt.prototype.emitReserved=wt.prototype.emit;wt.prototype.listeners=function(t){return this._callbacks=this._callbacks||{},this._callbacks["$"+t]||[]};wt.prototype.hasListeners=function(t){return!!this.listeners(t).length};const qa=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,a)=>a(o,0),Rn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),Sx="arraybuffer";function Yh(t,...o){return o.reduce((a,l)=>(t.hasOwnProperty(l)&&(a[l]=t[l]),a),{})}const kx=Rn.setTimeout,Ex=Rn.clearTimeout;function Ya(t,o){o.useNativeTimers?(t.setTimeoutFn=kx.bind(Rn),t.clearTimeoutFn=Ex.bind(Rn)):(t.setTimeoutFn=Rn.setTimeout.bind(Rn),t.clearTimeoutFn=Rn.clearTimeout.bind(Rn))}const jx=1.33;function Cx(t){return typeof t=="string"?Nx(t):Math.ceil((t.byteLength||t.size)*jx)}function Nx(t){let o=0,a=0;for(let l=0,d=t.length;l<d;l++)o=t.charCodeAt(l),o<128?a+=1:o<2048?a+=2:o<55296||o>=57344?a+=3:(l++,a+=4);return a}function Kh(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function _x(t){let o="";for(let a in t)t.hasOwnProperty(a)&&(o.length&&(o+="&"),o+=encodeURIComponent(a)+"="+encodeURIComponent(t[a]));return o}function Ix(t){let o={},a=t.split("&");for(let l=0,d=a.length;l<d;l++){let p=a[l].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class $x extends Error{constructor(o,a,l){super(o),this.description=a,this.context=l,this.type="TransportError"}}class Du extends wt{constructor(o){super(),this.writable=!1,Ya(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,a,l){return super.emitReserved("error",new $x(o,a,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const a=Fu(o,this.socket.binaryType);this.onPacket(a)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,a={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(a)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const a=_x(o);return a.length?"?"+a:""}}class Rx extends Du{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const a=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||a()})),this.writable||(l++,this.once("drain",function(){--l||a()}))}else a()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const a=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};yx(o,this.socket.binaryType).forEach(a),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,xx(o,a=>{this.doWrite(a,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",a=this.query||{};return this.opts.timestampRequests!==!1&&(a[this.opts.timestampParam]=Kh()),!this.supportsBinary&&!a.sid&&(a.b64=1),this.createUri(o,a)}}let Qh=!1;try{Qh=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Tx=Qh;function Ax(){}class Mx extends Rx{constructor(o){if(super(o),typeof location<"u"){const a=location.protocol==="https:";let l=location.port;l||(l=a?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||l!==o.port}}doWrite(o,a){const l=this.request({method:"POST",data:o});l.on("success",a),l.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(a,l)=>{this.onError("xhr poll error",a,l)}),this.pollXhr=o}}class Jn extends wt{constructor(o,a,l){super(),this.createRequest=o,Ya(this,l),this._opts=l,this._method=l.method||"GET",this._uri=a,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var o;const a=Yh(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");a.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(a);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Jn.requestsCount++,Jn.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Ax,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Jn.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Jn.requestsCount=0;Jn.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Mp);else if(typeof addEventListener=="function"){const t="onpagehide"in Rn?"pagehide":"unload";addEventListener(t,Mp,!1)}}function Mp(){for(let t in Jn.requests)Jn.requests.hasOwnProperty(t)&&Jn.requests[t].abort()}const Lx=(function(){const t=Xh({xdomain:!1});return t&&t.responseType!==null})();class zx extends Mx{constructor(o){super(o);const a=o&&o.forceBase64;this.supportsBinary=Lx&&!a}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new Jn(Xh,this.uri(),o)}}function Xh(t){const o=t.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||Tx))return new XMLHttpRequest}catch{}if(!o)try{return new Rn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Jh=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Ox extends Du{get name(){return"websocket"}doOpen(){const o=this.uri(),a=this.opts.protocols,l=Jh?{}:Yh(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,a,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let a=0;a<o.length;a++){const l=o[a],d=a===o.length-1;Pu(l,this.supportsBinary,p=>{try{this.doWrite(l,p)}catch{}d&&qa(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",a=this.query||{};return this.opts.timestampRequests&&(a[this.opts.timestampParam]=Kh()),this.supportsBinary||(a.b64=1),this.createUri(o,a)}}const Hc=Rn.WebSocket||Rn.MozWebSocket;class Px extends Ox{createSocket(o,a,l){return Jh?new Hc(o,a,l):a?new Hc(o,a):new Hc(o)}doWrite(o,a){this.ws.send(a)}}class Fx extends Du{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const a=vx(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=o.readable.pipeThrough(a).getReader(),d=bx();d.readable.pipeTo(o.writable),this._writer=d.writable.getWriter();const p=()=>{l.read().then(({done:g,value:x})=>{g||(this.onPacket(x),p())}).catch(g=>{})};p();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let a=0;a<o.length;a++){const l=o[a],d=a===o.length-1;this._writer.write(l).then(()=>{d&&qa(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Dx={websocket:Px,webtransport:Fx,polling:zx},Bx=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Hx=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function mu(t){if(t.length>8e3)throw"URI too long";const o=t,a=t.indexOf("["),l=t.indexOf("]");a!=-1&&l!=-1&&(t=t.substring(0,a)+t.substring(a,l).replace(/:/g,";")+t.substring(l,t.length));let d=Bx.exec(t||""),p={},h=14;for(;h--;)p[Hx[h]]=d[h]||"";return a!=-1&&l!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Ux(p,p.path),p.queryKey=Vx(p,p.query),p}function Ux(t,o){const a=/\/{2,9}/g,l=o.replace(a,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&l.splice(0,1),o.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Vx(t,o){const a={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,p){d&&(a[d]=p)}),a}const gu=typeof addEventListener=="function"&&typeof removeEventListener=="function",Ma=[];gu&&addEventListener("offline",()=>{Ma.forEach(t=>t())},!1);let Zh=class Do extends wt{constructor(o,a={}){var l,d;if(super(),this.binaryType=Sx,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(a=o,o=null),o){const p=mu(o);a.hostname=p.host,a.secure=p.protocol==="https"||p.protocol==="wss",a.port=p.port,p.query&&(a.query=p.query)}else a.host&&(a.hostname=mu(a.host).host);if(Ya(this,a),this.secure=a.secure!=null?a.secure:typeof location<"u"&&location.protocol==="https:",a.hostname&&!a.port&&(a.port=this.secure?"443":"80"),this.hostname=a.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=a.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),a.transportImplementations&&a.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");a.transportImplementations||!((l=a.transports)===null||l===void 0)&&l.length&&typeof a.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=a.transportImplementations)!==null&&d!==void 0?d:a.transports).forEach(p=>{const h=p.prototype.name;this.transports.push(h),this._transportsByName[h]=p})):(this.transports=a.transports?[...a.transports]:["polling","websocket","webtransport"],this._transportsByName=Dx),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},a),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Ix(this.opts.query)),gu&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Ma.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const a=Object.assign({},this.opts.query);a.EIO=qh,a.transport=o,this.id&&(a.sid=this.id);const l=Object.assign({},this.opts,{query:a,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&Do.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const a=this.createTransport(o);a.open(),this.setTransport(a)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",a=>this._onClose("transport close",a))}_probe(o){let a=this.createTransport(o),l=!1;Do.priorWebsocketSuccess=!1;const d=()=>{l||(a.send([{type:"ping",data:"probe"}]),a.once("packet",O=>{if(!l)if(O.type==="pong"&&O.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",a),!a)return;Do.priorWebsocketSuccess=a.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(M(),this.setTransport(a),a.send([{type:"upgrade"}]),this.emitReserved("upgrade",a),a=null,this.upgrading=!1,this.flush())})}else{const F=new Error("probe error");F.transport=a.name,this.emitReserved("upgradeError",F)}}))};function p(){l||(l=!0,M(),a.close(),a=null)}const h=O=>{const F=new Error("probe error: "+O);F.transport=a.name,p(),this.emitReserved("upgradeError",F)};function g(){h("transport closed")}function x(){h("socket closed")}function z(O){a&&O.name!==a.name&&p()}const M=()=>{a.removeListener("open",d),a.removeListener("error",h),a.removeListener("close",g),this.off("close",x),this.off("upgrading",z)};a.once("open",d),a.once("error",h),a.once("close",g),this.once("close",x),this.once("upgrading",z),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{l||a.open()},200):a.open()}onOpen(){if(this.readyState="open",Do.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const a=new Error("server error");a.code=o.data,this._onError(a);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let a=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(a+=Cx(d)),l>0&&a>this._maxPayload)return this.writeBuffer.slice(0,l);a+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,qa(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,a,l){return this._sendPacket("message",o,a,l),this}send(o,a,l){return this._sendPacket("message",o,a,l),this}_sendPacket(o,a,l,d){if(typeof a=="function"&&(d=a,a=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const p={type:o,data:a,options:l};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},a=()=>{this.off("upgrade",a),this.off("upgradeError",a),o()},l=()=>{this.once("upgrade",a),this.once("upgradeError",a)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():o()}):this.upgrading?l():o()),this}_onError(o){if(Do.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,a){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),gu&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=Ma.indexOf(this._offlineEventListener);l!==-1&&Ma.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,a),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const a=[];for(let l=0;l<o.length;l++)~this.transports.indexOf(o[l])&&a.push(o[l]);return a}};Zh.protocol=qh;function Wx(t,o="",a){let l=t;a=a||typeof location<"u"&&location,t==null&&(t=a.protocol+"//"+a.host),typeof t=="string"&&(t.charAt(0)==="/"&&(t.charAt(1)==="/"?t=a.protocol+t:t=a.host+t),/^(https?|wss?):\/\//.test(t)||(typeof a<"u"?t=a.protocol+"//"+t:t="https://"+t),l=mu(t)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const p=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+p+":"+l.port+o,l.href=l.protocol+"://"+p+(a&&a.port===l.port?"":":"+l.port),l}const Gx=typeof ArrayBuffer=="function",qx=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t.buffer instanceof ArrayBuffer,em=Object.prototype.toString,Yx=typeof Blob=="function"||typeof Blob<"u"&&em.call(Blob)==="[object BlobConstructor]",Kx=typeof File=="function"||typeof File<"u"&&em.call(File)==="[object FileConstructor]";function Bu(t){return Gx&&(t instanceof ArrayBuffer||qx(t))||Yx&&t instanceof Blob||Kx&&t instanceof File}function La(t,o){if(!t||typeof t!="object")return!1;if(Array.isArray(t)){for(let a=0,l=t.length;a<l;a++)if(La(t[a]))return!0;return!1}if(Bu(t))return!0;if(t.toJSON&&typeof t.toJSON=="function"&&arguments.length===1)return La(t.toJSON(),!0);for(const a in t)if(Object.prototype.hasOwnProperty.call(t,a)&&La(t[a]))return!0;return!1}function Qx(t){const o=[],a=t.data,l=t;return l.data=za(a,o),l.attachments=o.length,{packet:l,buffers:o}}function za(t,o,a){if(!t)return t;if(Bu(t)){const l={_placeholder:!0,num:o.length};return o.push(t),l}else if(Array.isArray(t)){const l=new Array(t.length);for(let d=0;d<t.length;d++)l[d]=za(t[d],o);return l}else if(typeof t=="object"&&!(t instanceof Date)){if(t.toJSON&&typeof t.toJSON=="function"&&!a)return za(t.toJSON(),o,!0);const l={};for(const d in t)Object.prototype.hasOwnProperty.call(t,d)&&(l[d]=za(t[d],o));return l}return t}function Xx(t,o){return t.data=xu(t.data,o),delete t.attachments,t}function xu(t,o){if(!t)return t;if(t&&t._placeholder===!0){if(typeof t.num=="number"&&t.num>=0&&t.num<o.length)return o[t.num];throw new Error("illegal attachments")}else if(Array.isArray(t))for(let a=0;a<t.length;a++)t[a]=xu(t[a],o);else if(typeof t=="object")for(const a in t)Object.prototype.hasOwnProperty.call(t,a)&&(t[a]=xu(t[a],o));return t}const Jx=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Be;(function(t){t[t.CONNECT=0]="CONNECT",t[t.DISCONNECT=1]="DISCONNECT",t[t.EVENT=2]="EVENT",t[t.ACK=3]="ACK",t[t.CONNECT_ERROR=4]="CONNECT_ERROR",t[t.BINARY_EVENT=5]="BINARY_EVENT",t[t.BINARY_ACK=6]="BINARY_ACK"})(Be||(Be={}));class Zx{constructor(o){this.replacer=o}encode(o){return(o.type===Be.EVENT||o.type===Be.ACK)&&La(o)?this.encodeAsBinary({type:o.type===Be.EVENT?Be.BINARY_EVENT:Be.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let a=""+o.type;return(o.type===Be.BINARY_EVENT||o.type===Be.BINARY_ACK)&&(a+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(a+=o.nsp+","),o.id!=null&&(a+=o.id),o.data!=null&&(a+=JSON.stringify(o.data,this.replacer)),a}encodeAsBinary(o){const a=Qx(o),l=this.encodeAsString(a.packet),d=a.buffers;return d.unshift(l),d}}class Hu extends wt{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let a;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");a=this.decodeString(o);const l=a.type===Be.BINARY_EVENT;l||a.type===Be.BINARY_ACK?(a.type=l?Be.EVENT:Be.ACK,this.reconstructor=new e1(a)):super.emitReserved("decoded",a)}else if(Bu(o)||o.base64)if(this.reconstructor)a=this.reconstructor.takeBinaryData(o),a&&(this.reconstructor=null,super.emitReserved("decoded",a));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let a=0;const l={type:Number(o.charAt(0))};if(Be[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Be.BINARY_EVENT||l.type===Be.BINARY_ACK){const p=a+1;for(;o.charAt(++a)!=="-"&&a!=o.length;);const h=o.substring(p,a);if(h!=Number(h)||o.charAt(a)!=="-")throw new Error("Illegal attachments");const g=Number(h);if(!t1(g)||g<1)throw new Error("Illegal attachments");if(g>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=g}if(o.charAt(a+1)==="/"){const p=a+1;for(;++a&&!(o.charAt(a)===","||a===o.length););l.nsp=o.substring(p,a)}else l.nsp="/";const d=o.charAt(a+1);if(d!==""&&Number(d)==d){const p=a+1;for(;++a;){const h=o.charAt(a);if(h==null||Number(h)!=h){--a;break}if(a===o.length)break}l.id=Number(o.substring(p,a+1))}if(o.charAt(++a)){const p=this.tryParse(o.substr(a));if(Hu.isPayloadValid(l.type,p))l.data=p;else throw new Error("invalid payload")}return l}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,a){switch(o){case Be.CONNECT:return Lp(a);case Be.DISCONNECT:return a===void 0;case Be.CONNECT_ERROR:return typeof a=="string"||Lp(a);case Be.EVENT:case Be.BINARY_EVENT:return Array.isArray(a)&&(typeof a[0]=="number"||typeof a[0]=="string"&&Jx.indexOf(a[0])===-1);case Be.ACK:case Be.BINARY_ACK:return Array.isArray(a)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class e1{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const a=Xx(this.reconPack,this.buffers);return this.finishedReconstruction(),a}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const t1=Number.isInteger||function(t){return typeof t=="number"&&isFinite(t)&&Math.floor(t)===t};function Lp(t){return Object.prototype.toString.call(t)==="[object Object]"}const n1=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Hu,Encoder:Zx,get PacketType(){return Be}},Symbol.toStringTag,{value:"Module"}));function Dn(t,o,a){return t.on(o,a),function(){t.off(o,a)}}const r1=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class tm extends wt{constructor(o,a,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=a,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[Dn(o,"open",this.onopen.bind(this)),Dn(o,"packet",this.onpacket.bind(this)),Dn(o,"error",this.onerror.bind(this)),Dn(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...a){var l,d,p;if(r1.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(a.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(a),this;const h={type:Be.EVENT,data:a};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof a[a.length-1]=="function"){const M=this.ids++,O=a.pop();this._registerAckCallback(M,O),h.id=M}const g=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,x=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!g||(x?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(o,a){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[o]=a;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let g=0;g<this.sendBuffer.length;g++)this.sendBuffer[g].id===o&&this.sendBuffer.splice(g,1);a.call(this,new Error("operation has timed out"))},d),h=(...g)=>{this.io.clearTimeoutFn(p),a.apply(this,g)};h.withError=!0,this.acks[o]=h}emitWithAck(o,...a){return new Promise((l,d)=>{const p=(h,g)=>h?d(h):l(g);p.withError=!0,a.push(p),this.emit(o,...a)})}_addToQueue(o){let a;typeof o[o.length-1]=="function"&&(a=o.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((d,...p)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),a&&a(d)):(this._queue.shift(),a&&a(null,...p)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const a=this._queue[0];a.pending&&!o||(a.pending=!0,a.tryCount++,this.flags=a.flags,this.emit.apply(this,a.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:Be.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,a){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,a),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(l=>String(l.id)===o)){const l=this.acks[o];delete this.acks[o],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case Be.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Be.EVENT:case Be.BINARY_EVENT:this.onevent(o);break;case Be.ACK:case Be.BINARY_ACK:this.onack(o);break;case Be.DISCONNECT:this.ondisconnect();break;case Be.CONNECT_ERROR:this.destroy();const l=new Error(o.data.message);l.data=o.data.data,this.emitReserved("connect_error",l);break}}onevent(o){const a=o.data||[];o.id!=null&&a.push(this.ack(o.id)),this.connected?this.emitEvent(a):this.receiveBuffer.push(Object.freeze(a))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const a=this._anyListeners.slice();for(const l of a)l.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const a=this;let l=!1;return function(...d){l||(l=!0,a.packet({type:Be.ACK,id:o,data:d}))}}onack(o){const a=this.acks[o.id];typeof a=="function"&&(delete this.acks[o.id],a.withError&&o.data.unshift(null),a.apply(this,o.data))}onconnect(o,a){this.id=o,this.recovered=a&&this._pid===a,this._pid=a,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Be.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const a=this._anyListeners;for(let l=0;l<a.length;l++)if(o===a[l])return a.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const a=this._anyOutgoingListeners;for(let l=0;l<a.length;l++)if(o===a[l])return a.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const a=this._anyOutgoingListeners.slice();for(const l of a)l.apply(this,o.data)}}}function Xo(t){t=t||{},this.ms=t.min||100,this.max=t.max||1e4,this.factor=t.factor||2,this.jitter=t.jitter>0&&t.jitter<=1?t.jitter:0,this.attempts=0}Xo.prototype.duration=function(){var t=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),a=Math.floor(o*this.jitter*t);t=(Math.floor(o*10)&1)==0?t-a:t+a}return Math.min(t,this.max)|0};Xo.prototype.reset=function(){this.attempts=0};Xo.prototype.setMin=function(t){this.ms=t};Xo.prototype.setMax=function(t){this.max=t};Xo.prototype.setJitter=function(t){this.jitter=t};class yu extends wt{constructor(o,a){var l;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(a=o,o=void 0),a=a||{},a.path=a.path||"/socket.io",this.opts=a,Ya(this,a),this.reconnection(a.reconnection!==!1),this.reconnectionAttempts(a.reconnectionAttempts||1/0),this.reconnectionDelay(a.reconnectionDelay||1e3),this.reconnectionDelayMax(a.reconnectionDelayMax||5e3),this.randomizationFactor((l=a.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new Xo({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(a.timeout==null?2e4:a.timeout),this._readyState="closed",this.uri=o;const d=a.parser||n1;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=a.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var a;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(a=this.backoff)===null||a===void 0||a.setMin(o),this)}randomizationFactor(o){var a;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(a=this.backoff)===null||a===void 0||a.setJitter(o),this)}reconnectionDelayMax(o){var a;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(a=this.backoff)===null||a===void 0||a.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new Zh(this.uri,this.opts);const a=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=Dn(a,"open",function(){l.onopen(),o&&o()}),p=g=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",g),o?o(g):this.maybeReconnectOnOpen()},h=Dn(a,"error",p);if(this._timeout!==!1){const g=this._timeout,x=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),a.close()},g);this.opts.autoUnref&&x.unref(),this.subs.push(()=>{this.clearTimeoutFn(x)})}return this.subs.push(d),this.subs.push(h),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push(Dn(o,"ping",this.onping.bind(this)),Dn(o,"data",this.ondata.bind(this)),Dn(o,"error",this.onerror.bind(this)),Dn(o,"close",this.onclose.bind(this)),Dn(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(a){this.onclose("parse error",a)}}ondecoded(o){qa(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,a){let l=this.nsps[o];return l?this._autoConnect&&!l.active&&l.connect():(l=new tm(this,o,a),this.nsps[o]=l),l}_destroy(o){const a=Object.keys(this.nsps);for(const l of a)if(this.nsps[l].active)return;this._close()}_packet(o){const a=this.encoder.encode(o);for(let l=0;l<a.length;l++)this.engine.write(a[l],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,a){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,a),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const a=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(d=>{d?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",d)):o.onreconnect()}))},a);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const zs={};function Oa(t,o){typeof t=="object"&&(o=t,t=void 0),o=o||{};const a=Wx(t,o.path||"/socket.io"),l=a.source,d=a.id,p=a.path,h=zs[d]&&p in zs[d].nsps,g=o.forceNew||o["force new connection"]||o.multiplex===!1||h;let x;return g?x=new yu(l,o):(zs[d]||(zs[d]=new yu(l,o)),x=zs[d]),a.query&&!o.query&&(o.query=a.queryKey),x.socket(a.path,o)}Object.assign(Oa,{Manager:yu,Socket:tm,io:Oa,connect:Oa});const nm="";async function De(t,{method:o="GET",token:a,body:l,headers:d={}}={}){const p=await fetch(`${nm}${t}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...a?{Authorization:`Bearer ${a}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await p.json().catch(()=>({}));if(!p.ok){const g=new Error(h.error||`Falha na requisição (${p.status})`);throw g.status=p.status,g}return h}const Ue={login(t,o){return De("/api/auth/login",{method:"POST",body:{email:t,password:o}})},getMe(t){return De("/api/auth/me",{token:t})},logout(t){return t?De("/api/auth/logout",{method:"POST",token:t}).catch(()=>{}):Promise.resolve()},changePassword(t,{currentPassword:o,newPassword:a}){return De("/api/auth/change-password",{method:"POST",token:t,body:{current_password:o,new_password:a}})},getUsers(t){return De("/api/users",{token:t})},createUser(t,{name:o,email:a,password:l,role:d}){return De("/api/users",{method:"POST",token:t,body:{name:o,email:a,password:l,role:d}})},updateUser(t,o,a){return De(`/api/users/${o}`,{method:"PUT",token:t,body:a})},deleteUser(t,o){return De(`/api/users/${o}`,{method:"DELETE",token:t})},getAuditLogs(t){return De("/api/audit-logs",{token:t})},getInventoryChanges(t,{machineId:o,limit:a=120}={}){const l=new URLSearchParams;o&&l.set("machine_id",o),a&&l.set("limit",a);const d=l.toString();return De(`/api/inventory/changes${d?`?${d}`:""}`,{token:t})},async downloadAgentInstaller(t){const o=await fetch(`${nm}/api/agent/download`,{method:"GET",headers:t?{Authorization:`Bearer ${t}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),h=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw h.status=o.status,h}const a=await o.blob(),l=window.URL.createObjectURL(a),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(t,o,a=!0,l=""){return De(`/api/machines/${o}/revoke`,{method:"POST",token:t,body:{revoked:a,reason:l}})},getUnits(t){return De("/api/units",{token:t})},createUnit(t,o){return De("/api/units",{method:"POST",token:t,body:o})},updateUnit(t,o,a){return De(`/api/units/${o}`,{method:"PUT",token:t,body:a})},applyCorporateTemplate(t,o){return De(`/api/units/${o}/apply-corporate-template`,{method:"POST",token:t})},reorganizeUnitLayout(t,o,{floorLevel:a=null}={}){return De(`/api/units/${o}/reorganize-layout`,{method:"POST",token:t,body:a?{floor_level:Number(a)}:{}})},deleteUnit(t,o,a={}){const l=new URLSearchParams;a.target_unit_id&&l.set("target_unit_id",a.target_unit_id),a.target_sector_id&&l.set("target_sector_id",a.target_sector_id);const d=l.toString();return De(`/api/units/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:a})},createSector(t,o,a){return De(`/api/units/${o}/sectors`,{method:"POST",token:t,body:a})},updateSector(t,o,a){return De(`/api/sectors/${o}`,{method:"PUT",token:t,body:a})},deleteSector(t,o,a={}){const l=new URLSearchParams;a.target_sector_id&&l.set("target_sector_id",a.target_sector_id);const d=l.toString();return De(`/api/sectors/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:a})},getMachines(t,{unitId:o,status:a}={}){const l=new URLSearchParams;o&&l.set("unit_id",o),a&&l.set("status",a);const d=l.toString();return De(`/api/machines${d?`?${d}`:""}`,{token:t})},getMachineDiagnostics(t,o){return De(`/api/machines/${o}/diagnostics`,{token:t})},refreshMachineTelemetryNow(t,o){return De(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:t})},deleteMachine(t,o){return De(`/api/machines/${o}`,{method:"DELETE",token:t})},getAgentVersionInfo(){return De("/api/agent/version")},updateMachineAgent(t,o){return De(`/api/machines/${o}/update-agent`,{method:"POST",token:t})},updateAllAgents(t){return De("/api/agent/update-all",{method:"POST",token:t})},getMessagesInbox(t,{filter:o,unitId:a,neighborhood:l,q:d,sort:p,limit:h}={}){const g=new URLSearchParams;o&&o!=="ALL"&&g.set("filter",o),a&&g.set("unit_id",String(a)),l&&g.set("neighborhood",l),d&&g.set("q",d),p&&g.set("sort",p),h&&g.set("limit",String(h));const x=g.toString();return De(`/api/messages/inbox${x?`?${x}`:""}`,{token:t})},getMachineMessages(t,o){return De(`/api/machines/${o}/messages`,{token:t})},sendMachineMessage(t,o,a){return De(`/api/machines/${o}/messages`,{method:"POST",token:t,body:{message:a}})},ackMachineMessages(t,o){return De(`/api/machines/${o}/messages/ack`,{method:"POST",token:t})},updateMachineLocation(t,o,{unitId:a,sectorId:l}){return De(`/api/machines/${o}/location`,{method:"POST",token:t,body:{unit_id:a,sector_id:l}})},getTaskCatalog(t){return De("/api/catalog/tasks",{token:t})},getApprovedPrinters(t,o,a){const l=new URLSearchParams;o&&l.set("unit_id",o),a&&l.set("machine_id",a);const d=l.toString()?`?${l.toString()}`:"";return De(`/api/printers${d}`,{token:t})},dispatchAuthorizedTask(t,{machineId:o,taskCode:a,parameters:l,reason:d}){return De("/api/command",{method:"POST",token:t,body:{machine_id:o,task_code:a,parameters:l,reason:d}})},getAlerts(t){return De("/api/alerts",{token:t})},simulateAgentHeartbeat({agentUuid:t,agentToken:o,inventory:a,metrics:l}){return De("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":t,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:a,metrics:l}})}};function o1(t,o={}){const l=Oa("/dashboard",{auth:{token:t},reconnection:!0});return o.onMachineUpdated&&l.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&l.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&l.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&l.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&l.on("agent:message",o.onAgentMessage),o.onAgentMessagesAck&&l.on("agent:messages_ack",o.onAgentMessagesAck),o.onAgentMessagesDelivered&&l.on("agent:messages_delivered",o.onAgentMessagesDelivered),o.onUnitsUpdated&&l.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&l.on("audit:created",o.onAuditCreated),o.onConnect&&l.on("connect",o.onConnect),o.onDisconnect&&l.on("disconnect",o.onDisconnect),l}function Ee({size:t=15,strokeWidth:o=1.65,children:a,...l}){return s.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:a})}function bu({size:t=24}){return s.jsxs("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[s.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),s.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function zp(t){return s.jsx(Ee,{...t,children:s.jsx("path",{d:"M12 5v14M5 12h14"})})}function Op(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M12 20h9"}),s.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function vu(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M8 6V4h8v2"}),s.jsx("path",{d:"M19 6l-1 14H6L5 6"}),s.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Ws(t){return s.jsx(Ee,{...t,children:s.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Pa(t){return s.jsx(Ee,{...t,children:s.jsx("path",{d:"M6 9l6 6 6-6"})})}function Uu(t){return s.jsx(Ee,{...t,children:s.jsx("path",{d:"M15 18l-6-6 6-6"})})}function wu(t){return s.jsx(Ee,{...t,children:s.jsx("path",{d:"M9 18l6-6-6-6"})})}function Pp(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),s.jsx("path",{d:"M3 3v5h5"})]})}function s1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M12 3v12"}),s.jsx("path",{d:"M7 10l5 5 5-5"}),s.jsx("path",{d:"M5 20h14"})]})}function rm(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M12 16V7"}),s.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),s.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function i1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),s.jsx("path",{d:"M16 17l5-5-5-5"}),s.jsx("path",{d:"M21 12H9"})]})}function om(t){return s.jsxs(Ee,{...t,children:[s.jsx("circle",{cx:"11",cy:"11",r:"7"}),s.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function a1(t){return s.jsxs(Ee,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"7"}),s.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Uo(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M6 9V3h12v6"}),s.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),s.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Su(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),s.jsx("path",{d:"M3 3v5h5"}),s.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),s.jsx("path",{d:"M21 21v-5h-5"})]})}function sm(t){return s.jsx(Ee,{...t,children:s.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function l1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M4 17l6-6-6-6"}),s.jsx("path",{d:"M12 19h8"})]})}function c1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M22 2L11 13"}),s.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function ei(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),s.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function u1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),s.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),s.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function d1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),s.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function f1(t){return s.jsxs(Ee,{...t,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M9 4v16"})]})}function p1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function h1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),s.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),s.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),s.jsx("path",{d:"M2 2l20 20"})]})}function m1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),s.jsx("path",{d:"M9 12l2 2 4-4"})]})}function Uc(t){return s.jsxs(Ee,{...t,children:[s.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),s.jsx("path",{d:"M8 21h8M12 17v4"})]})}function pa(t){return s.jsxs(Ee,{...t,children:[s.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),s.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Xn(t){return s.jsx(Ee,{...t,children:s.jsx("path",{d:"M20 6L9 17l-5-5"})})}function ku(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),s.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Gs(t){return s.jsx(Ee,{...t,children:s.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function Eu(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M12 2v10"}),s.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function g1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M22 12H2"}),s.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),s.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),s.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function x1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),s.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),s.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function y1(t){return s.jsxs(Ee,{...t,children:[s.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),s.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),s.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function im(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),s.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function Vo(t){return s.jsxs(Ee,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M12 7v5l3 2"})]})}function b1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),s.jsx("path",{d:"M9 4v14M15 6v14"})]})}function v1(t){return s.jsxs(Ee,{...t,children:[s.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),s.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),s.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function w1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),s.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function S1(t){return s.jsxs(Ee,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"3"}),s.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Xb(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"9",cy:"7",r:"4"}),s.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),s.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Jb(t){return s.jsxs(Ee,{...t,children:[s.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),s.jsx("path",{d:"M21 2l-9.6 9.6"}),s.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function Zb(t){return s.jsxs(Ee,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function ev(t){return s.jsxs(Ee,{...t,children:[s.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),s.jsx("path",{d:"M9 21v-4h6v4"}),s.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function k1(t){return s.jsxs(Ee,{...t,children:[s.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),s.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function Fp(t){return s.jsx(Ee,{...t,children:s.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function tv(t){return s.jsxs(Ee,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function nv(t){return s.jsxs(Ee,{...t,children:[s.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),s.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function rv(t){return s.jsxs(Ee,{...t,children:[s.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),s.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function ov(t){return s.jsx(Ee,{...t,children:s.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function sv(t){return s.jsxs(Ee,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"4"}),s.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function iv(t){return s.jsx(Ee,{...t,children:s.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Dp(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),s.jsx("path",{d:"M2 20h20"}),s.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),s.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function E1(t){return s.jsxs(Ee,{...t,children:[s.jsx("path",{d:"M18 6L7 17l-5-5"}),s.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function av(t){return s.jsxs(Ee,{...t,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),s.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function lv(t){return s.jsxs(Ee,{...t,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function cv(t){return s.jsxs(Ee,{...t,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M15 4v16"})]})}const j1=ni`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,C1=$.div`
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
`,N1=$.section`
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
`,_1=$.header`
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
`,I1=$.div`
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
`,$1=$.div`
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
`,R1=$.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,T1=$.div`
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
`,A1=$.svg`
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
    animation: ${j1} 3.2s linear infinite;
  }
`,M1=$.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Vc=$.div`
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
`,L1=$.div`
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
`,z1=$.main`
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
`,O1=$.header`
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
`,P1=$.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,F1=$.div`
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
`,D1=$.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Bp=$.div`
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
`,B1=$.button`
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
`,H1=$.div`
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
`;$.div`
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
`;const U1=$.footer`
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
`;function V1({onAuthenticated:t,sessionNotice:o=""}){const[a,l]=k.useState(""),[d,p]=k.useState(""),[h,g]=k.useState(!1),[x,z]=k.useState(!1),[M,O]=k.useState(""),[F,te]=k.useState("checking"),ne=!1;k.useEffect(()=>{let V=!0;const S=new AbortController;return fetch("/api/health",{signal:S.signal}).then(I=>I.ok?I.json():Promise.reject(new Error("HTTP"))).then(I=>{V&&te((I==null?void 0:I.status)==="ok"?"ok":"down")}).catch(()=>{V&&te("down")}),()=>{V=!1,S.abort()}},[]);async function Z(V){V.preventDefault(),O("");const S=a.trim();if(!S||!d){O("Informe seu e-mail e senha para continuar.");return}z(!0);try{await t(S,d)}catch(I){O((I==null?void 0:I.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{z(!1)}}const P=F==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:F==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return s.jsxs(C1,{children:[s.jsxs(N1,{"aria-label":"Visão geral do Pulso RMM",children:[s.jsxs(_1,{children:[s.jsxs("div",{className:"brand-left",children:[s.jsx(bu,{size:28}),s.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),s.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),s.jsxs(I1,{children:[s.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",s.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),s.jsxs($1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[s.jsxs("div",{className:"topo-head",children:[s.jsx("span",{children:"Arquitetura de comunicação autenticada"}),s.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),s.jsxs(R1,{children:[s.jsxs(T1,{children:[s.jsx("span",{className:"hub-icon",children:s.jsx(m1,{size:17})}),s.jsx("div",{className:"hub-title",children:"Central TI"}),s.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),s.jsxs(A1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),s.jsxs(M1,{children:[s.jsxs(Vc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Uc,{size:14})}),s.jsx("span",{children:"Recepção"})]}),s.jsx("span",{className:"ep-tag",children:"REC"})]}),s.jsxs(Vc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Uc,{size:14})}),s.jsx("span",{children:"Consultórios"})]}),s.jsx("span",{className:"ep-tag",children:"CONS"})]}),s.jsxs(Vc,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(Uc,{size:14})}),s.jsx("span",{children:"Farmácia"})]}),s.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),s.jsxs(L1,{children:[s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Telemetria contínua"}),s.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Manutenção homologada"}),s.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),s.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),s.jsxs(z1,{"aria-label":"Autenticação do painel Pulso RMM",children:[s.jsxs(O1,{children:[s.jsx(bu,{size:28}),s.jsxs("div",{children:[s.jsx("div",{className:"m-title",children:"Pulso RMM"}),s.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),s.jsxs(P1,{children:[s.jsxs(F1,{children:[s.jsx("h2",{children:"Entrar no painel"}),s.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(M||o)&&s.jsxs(H1,{role:"alert",children:[s.jsx("span",{className:"err-icon",children:s.jsx(ei,{size:16})}),s.jsx("span",{children:M||o})]}),s.jsxs(D1,{onSubmit:Z,noValidate:!0,children:[s.jsxs(Bp,{children:[s.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),s.jsx("div",{className:"input-box",children:s.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:a,onChange:V=>l(V.target.value),disabled:x,required:!0})})]}),s.jsxs(Bp,{$hasToggle:!0,children:[s.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),s.jsxs("div",{className:"input-box",children:[s.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:V=>p(V.target.value),disabled:x,required:!0}),s.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>g(V=>!V),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:x,children:h?s.jsx(h1,{size:17}):s.jsx(p1,{size:17})})]})]}),s.jsx(B1,{type:"submit",disabled:x,children:x?"Validando credenciais...":"Entrar no painel"})]}),ne]}),s.jsxs(U1,{children:[s.jsxs("div",{className:"health-row",children:[s.jsx("span",{className:"health-dot",style:{background:P.color}}),s.jsx("span",{children:P.label})]}),s.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const Hp=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],W1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:sm},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:x1},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:g1},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:y1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Uo},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:im},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Su},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:rm},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Uo},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:Eu}};function Os(t){const o=W1[t==null?void 0:t.code];return o||{group:(t==null?void 0:t.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:me((t==null?void 0:t.title)||(t==null?void 0:t.code)||"Tarefa remota"),subtitle:me((t==null?void 0:t.description)||"Comando remoto homologado"),Icon:l1}}const G1=ni`
  from { opacity: 0; }
  to { opacity: 1; }
`,q1=ni`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Vu=ni`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,Y1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Up(t){const o=String(t||"2.3.0").trim(),a=o.match(/(\d+\.\d+(?:\.\d+)?)/);return a?`v${a[1]}`:`v${o}`}function ha(t,o=80,a=92){return t>=a?fe.colors.status.CRITICAL:t>=o?fe.colors.status.WARNING:fe.colors.textPrimary}function ma(t,o=80,a=92,l=fe.colors.brandPrimary){return t>=a?fe.colors.status.CRITICAL:t>=o?fe.colors.status.WARNING:l}const Vp=$.aside`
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
`,Wp=$.header`
  flex-shrink: 0;
  padding: 11px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,K1=$.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,Q1=$.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,Gp=$.span`
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.textSecondary};
  white-space: nowrap;
`,qp=$.span`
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
`,X1=$.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,Xr=$.button`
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
`,Yp=$.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:t})=>t.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;
`,Kp=$.div`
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
`,J1=$.button`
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
`,Z1=$.select`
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
`,ey=$.div`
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
`,ty=$.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,Wc=$.button`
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
`,ny=$.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Gc=$.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,ry=$.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,ga=$.div`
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
`,oy=$.div`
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
`,sy=$.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Rr=$.div`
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
`,qc=$.button`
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
`,iy=$.div`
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
`,ay=$.button`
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
`,ly=$.div`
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
`,cy=$.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,Qp=$.button`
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
`,uy=$.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,dy=$.div`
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
`,fy=$.div`
  display: flex;
  flex-direction: column;
`,py=$.button`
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
      animation: ${Vu} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:t})=>t.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,hy=$.div`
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
    animation: ${({$pulsing:t})=>t?Vu:"none"} 1.2s ease-in-out infinite;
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
`,my=$.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,gy=$.div`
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
`,xy=$.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:t})=>t?"flex-end":"flex-start"};
`,yy=$.div`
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
`,by=$.form`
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
`,xa=$.div`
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
  animation: ${G1} 160ms ease-out;
`,ya=$.div`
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
  animation: ${q1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ba=$.div`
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
`,va=$.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:t,theme:o})=>t==="danger"?"rgba(200, 30, 30, 0.09)":t==="warning"?"rgba(180, 83, 9, 0.1)":o.colors.brandPrimarySubtle};
  color: ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:t==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
`,vy=$.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Yc=$.li`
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
    animation: ${({$state:t})=>t==="active"?Vu:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:t})=>t==="pending"?500:600};
    color: ${({$state:t,theme:o})=>t==="error"?o.colors.status.CRITICAL:t==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Xp=$.div`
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
`,Jp=$.div`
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
`,wy=$.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,Sy=$.div`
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
`,ky=$.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,Ey=$.label`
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
`,Kc=$.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:o.colors.status.WARNING};
  background: ${({$tone:t})=>t==="danger"?"rgba(200, 30, 30, 0.06)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,wa=$.div`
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
`,cr=$.button`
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
`;function Ps(t,o=!0){const a=Math.max(0,Math.floor(Number(t||0)));if(a<60)return`${a}s`;const l=Math.floor(a/60),d=a%60;if(l<60)return o&&d>0?`${l}m ${d}s`:`${l} min`;const p=Math.floor(l/60),h=l%60;if(p<24)return h>0?`${p}h ${h}m`:`${p}h`;const g=Math.floor(p/24),x=p%24;return x>0?`${g}d ${x}h`:`${g} dia(s)`}function jy(t){const o=me(t||"").trim();if(!o)return{structured:!1,items:[],message:""};const a=o.split("|").map(p=>p.trim()).filter(Boolean),l=[];let d=a.length>=2;for(const p of a){const h=p.indexOf(":");h>0&&h<36&&h<p.length-1?l.push({label:p.slice(0,h).trim(),value:p.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:o}:{structured:!1,items:[],message:o}}function Zp(t){return t==="FAILED"?{label:"Falha",tone:"danger",color:fe.colors.status.CRITICAL,bg:fe.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:t==="EXPIRED"?{label:"Expirado",tone:"danger",color:fe.colors.status.CRITICAL,bg:fe.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:t==="RUNNING"?{label:"Executando",tone:"brand",color:fe.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:t==="DISPATCHED"||t==="PENDING"?{label:"Na fila do agente",tone:"warning",color:fe.colors.status.WARNING,bg:fe.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:fe.colors.status.NORMAL,bg:fe.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function Cy({telemetryHistory:t=[]}){const o=Array.isArray(t)&&t.length>=2,{cpuPath:a,cpuAreaPath:l,ramPath:d,lastCpuPt:p}=k.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=t.slice(0,14).reverse(),g=400,x=36,z=(g-6)/Math.max(1,h.length-1),M=P=>h.map((V,S)=>{const I=Math.min(100,Math.max(0,Number(V[P]||0)));return{x:Number((S*z+2).toFixed(1)),y:Number((x-I/100*(x-8)-4).toFixed(1))}}),O=M("cpu_usage_pct"),F=M("ram_usage_pct"),te=P=>P.map((V,S)=>`${S===0?"M":"L"}${V.x},${V.y}`).join(" "),ne=te(O),Z=`${ne} L${O[O.length-1].x},${x} L${O[0].x},${x} Z`;return{cpuPath:ne,cpuAreaPath:Z,ramPath:te(F),lastCpuPt:O[O.length-1]}},[o,t]);return s.jsxs(oy,{children:[s.jsxs("div",{className:"spark-head",children:[s.jsxs("span",{children:["Histórico de uso (",t.length,")"]}),s.jsxs("div",{className:"spark-legend",children:[s.jsxs("span",{children:[s.jsx("i",{style:{background:fe.colors.brandPrimary}})," CPU"]}),s.jsxs("span",{children:[s.jsx("i",{style:{background:fe.colors.status.OFFLINE}})," RAM"]})]})]}),o?s.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),s.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),s.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),s.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),s.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),s.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),s.jsx("path",{d:a,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&s.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):s.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function Ny({diagnostics:t,units:o=[],chatMessages:a=[],taskCatalog:l=[],currentUser:d,requestedTab:p=null,onDispatchTask:h,onLoadPrinters:g,onRefreshTelemetryNow:x,onUpdateMachineAgent:z,onSendMessage:M,onUpdateLocation:O,onDeleteMachine:F,onFocusCamera:te}){var Ce,mn;const[ne,Z]=k.useState(null),[P,V]=k.useState(!1),[S,I]=k.useState(""),[re,K]=k.useState(!1),[ce,q]=k.useState(null),[ee,j]=k.useState(null),[Le,_e]=k.useState(null),[ke,le]=k.useState("ALL"),[Ne,Re]=k.useState(!1),[Te,we]=k.useState("DIAG"),[C,L]=k.useState(!1),[D,b]=k.useState(null),[A,xe]=k.useState(Date.now()),[Y,Se]=k.useState(null),[ae,se]=k.useState({open:!1,task:null}),[de,je]=k.useState(!1),ze=k.useRef(null),St=k.useRef(null),mt=k.useRef(0),kt=k.useRef(0);function Rt(){kt.current=mt.current,j(null)}k.useEffect(()=>{const U=setInterval(()=>xe(Date.now()),1e3);return()=>clearInterval(U)},[]),k.useEffect(()=>()=>{St.current&&clearTimeout(St.current)},[]);const Et=!!(ee||Y!=null&&Y.open||ae.open||de);k.useEffect(()=>{if(!Et)return;function U(oe){oe.key==="Escape"&&(ee?Rt():Y!=null&&Y.open?Se(null):ae.open?se({open:!1,task:null}):de&&je(!1))}return window.addEventListener("keydown",U),()=>window.removeEventListener("keydown",U)},[Et,ee,Y==null?void 0:Y.open,ae.open,de]),k.useEffect(()=>{Te==="CHAT"&&ze.current&&(ze.current.scrollTop=ze.current.scrollHeight)},[a.length,Te]);const Bt=((Ce=t==null?void 0:t.machine)==null?void 0:Ce.id)||null;k.useEffect(()=>{L(!1),_e(null)},[Bt]),k.useEffect(()=>{p!=null&&p.tab&&["DIAG","ACTIONS","CHAT"].includes(p.tab)&&(we(p.tab),Re(!1))},[p==null?void 0:p.nonce,p==null?void 0:p.tab]);const Ye=((mn=t==null?void 0:t.tasks)==null?void 0:mn[0])||null;k.useEffect(()=>{if(!(!Ye||!ee)&&(ee.taskId===Ye.task_id||ee.taskCode===Ye.task_code&&ee.status==="RUNNING")&&Ye.output_summary){const U={...ee,taskId:Ye.task_id,status:Ye.status||"COMPLETED",summary:me(Ye.output_summary),timestamp:new Date(Ye.completed_at||Ye.issued_at||Date.now()).toLocaleTimeString("pt-BR")};j(U),_e(U),q({type:"ok",text:`${ee.title}: ${me(Ye.output_summary)}`})}},[Ye==null?void 0:Ye.task_id,Ye==null?void 0:Ye.status,Ye==null?void 0:Ye.output_summary]);function Qt(U,oe){var Pe;const ye=String(oe||"").trim();ye&&((Pe=navigator==null?void 0:navigator.clipboard)!=null&&Pe.writeText&&navigator.clipboard.writeText(ye).catch(()=>{}),b(U),St.current&&clearTimeout(St.current),St.current=setTimeout(()=>b(null),1800))}const X=(t==null?void 0:t.machine)||null;if(!X)return s.jsx(Vp,{$collapsed:Ne,"aria-label":"Painel de diagnóstico da estação",children:s.jsxs(Wp,{style:{borderBottom:"none"},children:[s.jsx(Gp,{children:"Aguardando agentes"}),s.jsx(Yp,{children:"Nenhuma estação selecionada"}),s.jsx(Kp,{children:s.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:Ht=[],telemetry:gt=[],telemetryHistory:pn=[]}=t,Tt=gt.length>0?gt:pn,it=Tt[0]||null,Ut=Number(X.cpu_usage_pct)>0?Number(X.cpu_usage_pct):Number((it==null?void 0:it.cpu_usage_pct)||0),Ot=Number(X.ram_usage_pct)>0?Number(X.ram_usage_pct):Number((it==null?void 0:it.ram_usage_pct)||0),Vt=Number(X.disk_usage_pct)>0?Number(X.disk_usage_pct):Number((it==null?void 0:it.disk_usage_pct)||0),rt=Number(X.temperature_c)>0?Number(X.temperature_c):Number((it==null?void 0:it.temperature_c)||0),jt=fe.colors.status[X.health_status]||fe.colors.status.NORMAL,ft=fe.colors.statusBg[X.health_status]||"rgba(30, 36, 32, 0.06)",ot=Math.max(0,Number(X.idle_seconds||0)),Un=X.health_status==="OFFLINE",Vn=X.last_seen_at?Math.max(0,Math.floor((A-new Date(X.last_seen_at).getTime())/1e3)):0,fr=X.last_seen_at?Math.max(0,Math.floor((A-new Date(X.last_seen_at).getTime())/1e3)):0,Pt=!Un&&ot>0?ot+Math.min(fr,3):ot,er=Ou(X.agent_version,"2.3.0"),en=Ps(X.uptime_seconds||0,!1),tn=Un?Vn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:fe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Ps(Vn)}`}:{badge:"Offline",alertIcon:!1,color:fe.colors.status.OFFLINE,bg:fe.colors.bgSurfaceSubtle,headline:`Desligado há ${Ps(Vn)}`}:Pt>=86400?{badge:"Inativo >24h",alertIcon:!0,color:fe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Ps(Pt)}`}:er?{badge:Up(X.agent_version||"2.2.0"),alertIcon:!1,color:fe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:Pt<180?{badge:`Ligado ${en}`,alertIcon:!1,color:fe.colors.status.NORMAL,bg:fe.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${en}`,alertIcon:!1,color:fe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Ps(Pt)}`};async function nn(){V(!0),q(null);try{const U=await x(X.id);q({type:"ok",text:U.message||"Telemetria atualizada em tempo real."})}catch(U){q({type:"err",text:`Falha na coleta: ${U.message}`})}finally{V(!1)}}async function H(U){if(U.preventDefault(),!(!S.trim()||!M)){K(!0);try{await M(X.id,S.trim()),q({type:"ok",text:`Mensagem enviada para ${X.hostname}.`}),I("")}catch(oe){q({type:"err",text:`Falha ao enviar mensagem: ${oe.message}`})}finally{K(!1)}}}async function qe(U){const oe=U.target.value;if(!oe||!O)return;const[ye,Pe]=oe.split(":").map(Number);if(!(!ye||!Pe))try{await O(X.id,{unitId:ye,sectorId:Pe}),L(!1),q({type:"ok",text:"Localização da estação atualizada."})}catch(Je){q({type:"err",text:`Erro ao mover estação: ${Je.message}`})}}async function pt(U){if(U.code==="INSTALL_APPROVED_PRINTER"){oo(U);return}if(U.code==="REBOOT_WORKSTATION"){se({open:!0,task:U});return}await hn(U)}async function hn(U,oe={}){var Nt,He;const Pe=Os(U).label||me(U.title),Je=++mt.current,xt=Xe=>{_e(Xe),kt.current!==Je&&j(Xe)};Z(U.code),q({type:"busy",text:`Executando "${Pe}" em ${X.hostname}...`});const yt={taskId:null,taskCode:U.code,title:Pe,status:"RUNNING",summary:`Enviando "${Pe}" para o Agente Windows (${X.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:U,paramsRef:oe};j(yt),_e(yt);try{if(U.code==="SYNC_TELEMETRY_NOW"&&x){const zr=await x(X.id),Gn=`Estação: ${X.hostname} | IPv4: ${X.ip_address} | CPU: ${Ut.toFixed(1)}% | RAM: ${Ot.toFixed(1)}% | Disco: ${Vt.toFixed(1)}% | Temperatura: ${rt>0?`${rt.toFixed(1)}°C`:"N/D"}`;q({type:"ok",text:zr.message||Gn}),xt({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:U.code,title:Pe,status:"COMPLETED",summary:Gn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:U,paramsRef:oe});return}if(U.code==="UPDATE_AGENT"&&z){const Gn=(await z(X.id)).message||"Atualização OTA silenciosa despachada para o computador.";q({type:"ok",text:`${Pe}: ${Gn}`}),xt({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:U.code,title:Pe,status:"COMPLETED",summary:Gn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:U,paramsRef:oe});return}const Xe=await h({machineId:X.id,taskCode:U.code,parameters:oe}),Wn=((Nt=Xe==null?void 0:Xe.task)==null?void 0:Nt.status)||"DISPATCHED",wn=Wn==="DISPATCHED"||Wn==="PENDING";q({type:wn?"busy":Wn==="FAILED"?"err":"ok",text:wn?`Ordem enfileirada para ${X.hostname} (aguardando execução real do agente).`:`Retorno de ${X.hostname}: ${me(((He=Xe==null?void 0:Xe.task)==null?void 0:He.output_summary)||Wn)}`}),Xe!=null&&Xe.task&&xt({taskId:Xe.task.task_id,taskCode:Xe.task.task_code,title:Pe,status:Wn,summary:me(Xe.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Xe.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:U,paramsRef:oe})}catch(Xe){q({type:"err",text:`Falha: ${Xe.message}`}),xt({taskId:null,taskCode:U.code,title:Pe,status:"FAILED",summary:`Erro ao despachar comando: ${Xe.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:U,paramsRef:oe})}finally{Z(null)}}async function oo(U){Se({open:!0,task:U,loading:!0,printers:[],selectedId:null,error:null});try{const oe=g?await g(X.unit_id,X.id):[];Se(ye=>{var Pe;return ye&&{...ye,loading:!1,printers:oe,selectedId:((Pe=oe[0])==null?void 0:Pe.id)??null,error:oe.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(oe){const ye=String((oe==null?void 0:oe.message)||""),Pe=/Rota n[ãa]o encontrada|404/i.test(ye);Se(Je=>Je&&{...Je,loading:!1,error:Pe?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ye}`})}}async function Lr(){if(!Y)return;const U=Y.printers.find(ye=>ye.id===Y.selectedId);if(!U)return;const oe=Y.task;Se(null),await hn(oe,{printer_ip:U.ip_address,printer_name:U.name})}async function Qe(){const U=ae.task;se({open:!1,task:null}),U&&await hn(U)}const Ct=o.length>0&&!!O&&(d==null?void 0:d.role)!=="VIEWER";return s.jsxs(s.Fragment,{children:[s.jsxs(Vp,{$collapsed:Ne,"aria-label":"Painel inspetor do computador",children:[s.jsxs(Wp,{children:[s.jsxs(K1,{children:[s.jsxs(Q1,{children:[s.jsxs(Gp,{children:["#",X.id," · ",Up(X.agent_version)]}),s.jsxs(qp,{$color:jt,$bgColor:ft,children:[s.jsx("span",{className:"dot"}),Y1[X.health_status]||X.health_status]})]}),s.jsxs(X1,{children:[s.jsx(Xr,{type:"button",onClick:te,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:s.jsx(a1,{size:15})}),s.jsx(Xr,{type:"button",onClick:()=>Re(U=>!U),title:Ne?"Expandir painel":"Recolher painel","aria-label":Ne?"Expandir painel":"Recolher painel",children:Ne?s.jsx(Uu,{size:15}):s.jsx(wu,{size:15})}),F&&(d==null?void 0:d.role)!=="VIEWER"&&s.jsx(Xr,{type:"button",$danger:!0,onClick:()=>je(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:s.jsx(vu,{size:15})})]})]}),s.jsxs("div",{children:[s.jsx(Yp,{children:me(X.hostname)}),s.jsxs(Kp,{children:[s.jsxs("span",{className:"loc-text",title:`${me(X.unit_name)} · ${me(X.sector_name)}`,children:[me(X.unit_name)," · ",me(X.sector_name)]}),Ct&&!Ne&&s.jsxs(J1,{type:"button",$open:C,onClick:()=>L(U=>!U),"aria-expanded":C,title:"Mover estação para outra unidade ou setor",children:[s.jsx(ku,{size:11}),s.jsx("span",{children:C?"Fechar":"Mover"})]})]})]}),C&&Ct&&!Ne&&s.jsx(Z1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${X.unit_id}:${X.sector_id}`,onChange:qe,children:o.map(U=>(U.sectors||[]).map(oe=>s.jsxs("option",{value:`${U.id}:${oe.id}`,children:[me(U.name)," — ",me(oe.name)]},`${U.id}:${oe.id}`)))}),s.jsxs(ey,{$bg:tn.bg,$color:tn.color,children:[s.jsxs("span",{className:"act-left",children:[s.jsx("span",{className:"act-dot"}),s.jsx("span",{className:"act-headline",children:tn.headline})]}),s.jsxs("span",{className:"act-right",children:[tn.alertIcon&&s.jsx(ei,{size:12}),s.jsx("span",{children:tn.badge})]})]})]}),!Ne&&s.jsxs(ty,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[s.jsx(Wc,{type:"button",role:"tab","aria-selected":Te==="DIAG",$active:Te==="DIAG",onClick:()=>we("DIAG"),children:s.jsx("span",{children:"Visão geral"})}),s.jsxs(Wc,{type:"button",role:"tab","aria-selected":Te==="ACTIONS",$active:Te==="ACTIONS",onClick:()=>we("ACTIONS"),children:[s.jsx("span",{children:"Ações"}),s.jsx("span",{className:"tab-count",children:l.length})]}),M&&s.jsxs(Wc,{type:"button",role:"tab","aria-selected":Te==="CHAT",$active:Te==="CHAT",$highlight:a.length>0,onClick:()=>we("CHAT"),children:[s.jsx("span",{children:"Chat"}),s.jsx("span",{className:"tab-count",children:a.length})]})]}),s.jsxs(ny,{ref:Te==="CHAT"?ze:null,children:[(Ne||Te==="DIAG")&&s.jsxs(s.Fragment,{children:[s.jsxs(ry,{children:[s.jsxs(ga,{$tone:ha(Ut,80,92),children:[s.jsx("span",{className:"m-lbl",children:"CPU"}),s.jsxs("span",{className:"m-val",children:[Ut.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,Ut)}%`,background:ma(Ut,80,92)}})})]}),s.jsxs(ga,{$tone:ha(Ot,80,92),children:[s.jsx("span",{className:"m-lbl",children:"RAM"}),s.jsxs("span",{className:"m-val",children:[Ot.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,Ot)}%`,background:ma(Ot,80,92,fe.colors.brandPrimaryLight)}})})]}),s.jsxs(ga,{$tone:ha(Vt,82,92),children:[s.jsx("span",{className:"m-lbl",children:"Disco"}),s.jsxs("span",{className:"m-val",children:[Vt.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,Vt)}%`,background:ma(Vt,82,92,fe.colors.status.OFFLINE)}})})]}),s.jsxs(ga,{$tone:rt>0?ha(rt,75,85):fe.colors.textMuted,children:[s.jsx("span",{className:"m-lbl",children:"Temp."}),s.jsx("span",{className:"m-val",children:rt>0?`${rt.toFixed(0)}°C`:"N/D"}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${rt>0?Math.min(100,rt/95*100):0}%`,background:ma(rt,75,85,fe.colors.brandPrimaryLight)}})})]})]}),Un&&s.jsxs(iy,{children:[s.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",X.last_seen_at?new Date(X.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!Ne&&s.jsxs(s.Fragment,{children:[s.jsx(Cy,{telemetryHistory:Tt}),s.jsxs(sy,{children:[s.jsxs(Rr,{children:[s.jsx("dt",{children:"Endereço IP"}),s.jsx("dd",{className:"mono",children:s.jsxs(qc,{type:"button",$copied:D==="ip",onClick:()=>Qt("ip",X.ip_address),title:"Copiar endereço IPv4",children:[s.jsx("span",{children:X.ip_address||"0.0.0.0"}),s.jsx("span",{className:"copy-ico",children:D==="ip"?s.jsx(Xn,{size:13}):s.jsx(pa,{size:12})})]})})]}),s.jsxs(Rr,{children:[s.jsx("dt",{children:"Endereço MAC"}),s.jsx("dd",{className:"mono",children:X.mac_address?s.jsxs(qc,{type:"button",$copied:D==="mac",onClick:()=>Qt("mac",X.mac_address),title:"Copiar endereço MAC",children:[s.jsx("span",{children:X.mac_address}),s.jsx("span",{className:"copy-ico",children:D==="mac"?s.jsx(Xn,{size:13}):s.jsx(pa,{size:12})})]}):s.jsx("span",{style:{color:fe.colors.textMuted},children:"Não informado"})})]}),s.jsxs(Rr,{children:[s.jsx("dt",{children:"Spooler de impressão"}),s.jsxs("dd",{style:{color:X.spooler_running?fe.colors.status.NORMAL:fe.colors.status.CRITICAL},children:[s.jsx(Uo,{size:13}),s.jsx("span",{children:X.spooler_running?"Ativo":"Parado"})]})]}),s.jsxs(Rr,{children:[s.jsx("dt",{children:"Equipamento"}),s.jsxs("dd",{children:[me(X.manufacturer||"N/D")," ",me(X.model||"")]})]}),s.jsxs(Rr,{children:[s.jsx("dt",{children:"Serial"}),s.jsx("dd",{className:"mono",children:X.serial_number?s.jsxs(qc,{type:"button",$copied:D==="serial",onClick:()=>Qt("serial",X.serial_number),title:`Copiar serial (confiança ${X.identity_confidence||"LOW"})`,children:[s.jsx("span",{children:X.serial_number}),s.jsx("span",{style:{color:fe.colors.textMuted,fontSize:"0.68rem"},children:X.identity_confidence||"LOW"}),s.jsx("span",{className:"copy-ico",children:D==="serial"?s.jsx(Xn,{size:13}):s.jsx(pa,{size:12})})]}):s.jsx("span",{style:{color:fe.colors.textMuted},children:"Não informado"})})]}),s.jsxs(Rr,{children:[s.jsx("dt",{children:"Processador"}),s.jsx("dd",{children:me(X.cpu_model||X.processor||"Não informado")})]}),s.jsxs(Rr,{children:[s.jsx("dt",{children:"Memória e disco"}),s.jsxs("dd",{className:"mono",children:[(Number(X.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",X.disk_total_gb||0," GB ",X.disk_type||"N/D"]})]}),s.jsxs(Rr,{children:[s.jsx("dt",{children:"Sistema"}),s.jsx("dd",{children:me(X.os_version||"Windows")})]})]})]})]}),!Ne&&Te==="ACTIONS"&&(()=>{const U=Hp.map(oe=>({...oe,items:l.filter(ye=>Os(ye).group===oe.id)})).filter(oe=>oe.items.length>0&&(ke==="ALL"||ke===oe.id));return s.jsxs(s.Fragment,{children:[s.jsxs(ly,{children:[s.jsx("span",{children:"Catálogo homologado"}),s.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),s.jsxs(cy,{role:"group","aria-label":"Filtrar ações por categoria",children:[s.jsxs(Qp,{type:"button",$active:ke==="ALL",onClick:()=>le("ALL"),children:["Todas (",l.length,")"]}),Hp.map(oe=>s.jsx(Qp,{type:"button",$active:ke===oe.id,onClick:()=>le(oe.id),children:oe.id==="SYSTEM"?"Sistema":oe.label},oe.id))]}),U.map(oe=>s.jsxs(uy,{children:[s.jsxs(dy,{children:[s.jsx("span",{children:oe.label}),s.jsx("span",{className:"grp-count",children:oe.items.length})]}),s.jsx(fy,{children:oe.items.map(ye=>{const Pe=ye.permittedForCurrentUser,Je=ne===ye.code,xt=Os(ye),yt=xt.Icon,Nt=ye.riskLevel==="MEDIUM"||ye.riskLevel==="HIGH";return s.jsxs(py,{type:"button",$risk:ye.riskLevel,disabled:!Pe||Je,onClick:()=>pt(ye),title:me(ye.description),children:[s.jsx("span",{className:"act-ico",children:s.jsx(yt,{size:15})}),s.jsxs("span",{className:"act-copy",children:[s.jsx("span",{className:"act-title",children:xt.label}),s.jsx("span",{className:"act-sub",children:xt.subtitle})]}),s.jsx("span",{className:"act-trail",children:Pe?Je?s.jsxs("span",{className:"act-busy",children:[s.jsx("i",{}),"Enviando"]}):s.jsxs(s.Fragment,{children:[Nt&&s.jsx("span",{className:"act-risk-pill",children:fx[ye.riskLevel]||ye.riskLevel}),s.jsx("span",{className:"act-chev",children:s.jsx(wu,{size:14})})]}):s.jsx("span",{className:"act-locked",children:"Restrito"})})]},ye.code)})})]},oe.id))]})})(),!Ne&&Te==="CHAT"&&M&&s.jsx(my,{children:a.length===0?s.jsxs(gy,{children:[s.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):a.slice(-40).map(U=>{const oe=U.direction==="SERVER_TO_CLIENT",ye=U.created_at?new Date(U.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return s.jsx(xy,{$fromTi:oe,children:s.jsxs(yy,{$fromTi:oe,children:[s.jsxs("div",{className:"cb-head",children:[s.jsx("span",{className:"cb-sender",children:me(U.sender)}),ye&&s.jsx("span",{className:"cb-time",children:ye})]}),s.jsx("div",{children:me(U.message)}),oe&&s.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(U.delivered_to_agent)?s.jsxs(s.Fragment,{children:[s.jsx(E1,{size:11}),s.jsx("span",{children:"Entregue no PC"})]}):s.jsxs(s.Fragment,{children:[s.jsx(Vo,{size:10}),s.jsx("span",{children:"Na fila do agente"})]})})]})},U.id)})})]}),!Ne&&Te==="DIAG"&&s.jsx(Gc,{children:s.jsxs(ay,{type:"button",onClick:nn,disabled:P,children:[s.jsx(Su,{size:14}),s.jsx("span",{children:P?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!Ne&&Te==="ACTIONS"&&(()=>{const U=Ht[0]||null,oe=Le||(U?{taskId:U.task_id,taskCode:U.task_code,title:Os({code:U.task_code,title:U.task_code}).label,status:U.status||"COMPLETED",summary:me(U.output_summary||"Execução registrada no histórico."),timestamp:new Date(U.completed_at||U.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:l.find(Je=>Je.code===U.task_code)||null}:null),ye=oe?Zp(oe.status):null,Pe=oe&&(oe.status==="RUNNING"||oe.status==="DISPATCHED"||oe.status==="PENDING");return s.jsx(Gc,{children:s.jsxs(hy,{$tone:ye?ye.color:fe.colors.textMuted,$pulsing:!!Pe,children:[s.jsxs("div",{className:"le-left",children:[s.jsx("span",{className:"le-dot"}),s.jsxs("div",{className:"le-text",children:[s.jsx("span",{className:"le-title",children:oe?`Última ação: ${oe.title}`:"Pronto para executar ações"}),s.jsx("span",{className:"le-meta",children:oe?`${ye.label} · ${oe.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),oe&&s.jsx("button",{type:"button",className:"le-btn",onClick:()=>j(oe),children:"Ver retorno"})]})})})(),!Ne&&Te==="CHAT"&&M&&s.jsx(Gc,{children:(d==null?void 0:d.role)!=="VIEWER"?s.jsxs(by,{onSubmit:H,children:[s.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:S,onChange:U=>I(U.target.value)}),s.jsxs("button",{type:"submit",disabled:re||!S.trim(),children:[s.jsx(c1,{size:13}),s.jsx("span",{children:"Enviar"})]})]}):s.jsx("div",{style:{fontSize:"0.74rem",color:fe.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(Y==null?void 0:Y.open)&&s.jsx(xa,{onClick:()=>Se(null),children:s.jsxs(ya,{onClick:U=>U.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[s.jsxs(ba,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(va,{$tone:"brand",children:s.jsx(Uo,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Instalar impressora homologada"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:me(X.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:X.ip_address})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Xr,{type:"button",onClick:()=>Se(null),"aria-label":"Fechar",children:s.jsx(Ws,{size:15})})})]}),Y.loading&&s.jsxs(Jp,{$tone:"warning",children:[s.jsx("span",{className:"on-ico",children:s.jsx(Vo,{size:15})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),s.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),Y.error&&s.jsx(Kc,{$tone:"danger",children:Y.error}),!Y.loading&&Y.printers.length>0&&s.jsx(ky,{children:Y.printers.map(U=>{const oe=U.id===Y.selectedId;return s.jsxs(Ey,{$selected:oe,$source:U.source,children:[s.jsx("input",{type:"radio",name:"approved_printer",checked:oe,onChange:()=>Se(ye=>ye&&{...ye,selectedId:U.id})}),s.jsxs("span",{className:"pr-left",children:[s.jsx("span",{className:"pr-ico",children:s.jsx(Uo,{size:15})}),s.jsxs("span",{className:"pr-info",children:[s.jsxs("span",{className:"pr-name",children:[s.jsx("span",{children:U.name}),s.jsx("span",{className:"pr-tag",children:U.source==="NETWORK"?"Rede":U.source==="INSTALLED"?"Instalada":"Homologada"})]}),s.jsxs("span",{className:"pr-ip",children:[U.ip_address,U.model?` · ${U.model}`:""]})]})]}),s.jsx("span",{className:"pr-check",children:oe&&s.jsx(Xn,{size:11,strokeWidth:2.4})})]},U.id)})}),s.jsxs(wa,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Risco Alto · Admin N2"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(cr,{type:"button",onClick:()=>Se(null),children:"Cancelar"}),s.jsx(cr,{type:"button",$variant:"primary",disabled:!Y.selectedId,onClick:Lr,children:"Instalar impressora"})]})]})]})}),ae.open&&s.jsx(xa,{onClick:()=>se({open:!1,task:null}),children:s.jsxs(ya,{onClick:U=>U.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[s.jsxs(ba,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(va,{$tone:"danger",children:s.jsx(Eu,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Reiniciar estação de trabalho"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação de alto impacto"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Requer confirmação"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Xr,{type:"button",onClick:()=>se({open:!1,task:null}),"aria-label":"Fechar",children:s.jsx(Ws,{size:15})})})]}),s.jsxs(Xp,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:me(X.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:X.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Aviso na tela"}),s.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),s.jsx(Kc,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),s.jsxs(wa,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(cr,{type:"button",onClick:()=>se({open:!1,task:null}),children:"Cancelar"}),s.jsxs(cr,{type:"button",$variant:"danger",onClick:Qe,children:[s.jsx(Eu,{size:13}),s.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),ee&&(()=>{const oe=Os({code:ee.taskCode,title:ee.title}).Icon,ye=Zp(ee.status),Pe=jy(ee.summary),Je=ee.status==="RUNNING"||ee.status==="DISPATCHED"||ee.status==="PENDING",xt=ee.status==="FAILED"||ee.status==="EXPIRED",yt=xt?"error":Je?"active":"done",Nt=xt?"error":Je?"pending":"done";return s.jsx(xa,{onClick:Rt,children:s.jsxs(ya,{onClick:He=>He.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${ee.title}`,children:[s.jsxs(ba,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(va,{$tone:ye.tone==="danger"?"danger":ye.tone==="warning"?"warning":"brand",children:s.jsx(oe,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:ee.title}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:me(X.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:X.ip_address}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:ee.timestamp})]})]})]}),s.jsxs("div",{className:"mh-right",children:[s.jsxs(qp,{$color:ye.color,$bgColor:ye.bg,children:[s.jsx("span",{className:"dot"}),ye.label]}),s.jsx(Xr,{type:"button",onClick:Rt,"aria-label":"Fechar",children:s.jsx(Ws,{size:15})})]})]}),s.jsxs(vy,{"aria-label":"Etapas da execução remota",children:[s.jsxs(Yc,{$state:"done",children:[s.jsx("span",{className:"st-mark",children:s.jsx(Xn,{size:10,strokeWidth:2.5})}),s.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),s.jsxs(Yc,{$state:yt,children:[s.jsx("span",{className:"st-mark",children:yt==="done"?s.jsx(Xn,{size:10,strokeWidth:2.5}):yt==="error"?"!":"2"}),s.jsx("span",{className:"st-lbl",children:yt==="active"?"Na fila do agente":"Enviada ao agente"})]}),s.jsxs(Yc,{$state:Nt,children:[s.jsx("span",{className:"st-mark",children:Nt==="done"?s.jsx(Xn,{size:10,strokeWidth:2.5}):Nt==="error"?"!":"3"}),s.jsx("span",{className:"st-lbl",children:Nt==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Pe.structured?s.jsx(wy,{children:Pe.items.map((He,Xe)=>s.jsxs(Sy,{children:[s.jsx("dt",{children:He.label}),s.jsx("dd",{children:He.value})]},Xe))}):s.jsxs(Jp,{$tone:ye.tone==="danger"?"danger":ye.tone==="warning"?"warning":"brand",children:[s.jsx("span",{className:"on-ico",children:xt?s.jsx(ei,{size:16}):Je?s.jsx(Vo,{size:16}):s.jsx(Xn,{size:16})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:ye.lead}),s.jsx("span",{className:"on-msg",children:Pe.message})]})]}),s.jsxs(wa,{children:[s.jsx("div",{className:"mf-left",children:s.jsxs(cr,{type:"button",$variant:"ghost",$copied:D==="report",onClick:()=>Qt("report",Pe.message),title:"Copiar saída completa da tarefa",children:[D==="report"?s.jsx(Xn,{size:13}):s.jsx(pa,{size:13}),s.jsx("span",{children:D==="report"?"Copiado":"Copiar resultado"})]})}),s.jsxs("div",{className:"mf-right",children:[ee.taskRef&&!Je&&s.jsxs(cr,{type:"button",onClick:()=>hn(ee.taskRef,ee.paramsRef||{}),children:[s.jsx(Su,{size:13}),s.jsx("span",{children:"Executar novamente"})]}),s.jsx(cr,{type:"button",$variant:"primary",onClick:Rt,children:"Fechar"})]})]})]})})})(),de&&s.jsx(xa,{onClick:()=>je(!1),children:s.jsxs(ya,{onClick:U=>U.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[s.jsxs(ba,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(va,{$tone:"danger",children:s.jsx(vu,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Remover equipamento do painel"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação permanente"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Registrada na auditoria"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Xr,{type:"button",onClick:()=>je(!1),"aria-label":"Fechar",children:s.jsx(Ws,{size:15})})})]}),s.jsxs(Xp,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:me(X.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:X.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Setor"}),s.jsx("span",{className:"ts-v",children:me(X.sector_name||"N/D")})]})]}),s.jsx(Kc,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),s.jsxs(wa,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(cr,{type:"button",onClick:()=>je(!1),children:"Cancelar"}),s.jsx(cr,{type:"button",$variant:"danger",onClick:async()=>{je(!1),F&&await F(X.id)},children:"Confirmar remoção"})]})]})]})})]})}const eh=86400,_y=180,Iy=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],ut={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},uv="#2563EB",qs="#0F766E",dv="#475569";function Qc(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return"<1M";const a=Math.floor(o/60);if(a<60)return`${a}M`;const l=Math.floor(a/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function fv(t,o=14){const a=String(t||"ESTAÇÃO").trim();if(a.length<=o)return a;const l=a.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],p=Math.max(5,o-d.length-1);return`${a.slice(0,p)}…${d}`}return`${a.slice(0,o-1)}…`}function am(t,o=Date.now()){const a=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(t==null?void 0:t.health_status)?t.health_status:"NORMAL",l=a==="OFFLINE",d=t!=null&&t.last_seen_at?Date.parse(t.last_seen_at):NaN,p=Number.isFinite(d),h=l&&p?Math.max(0,Math.floor((o-d)/1e3)):null,g=!!(l&&p&&h>=eh),x=Ou(t==null?void 0:t.agent_version,"2.3.0"),z=t==null?void 0:t.idle_seconds,M=!l&&!x&&z!==null&&z!==void 0&&Number.isFinite(Number(z)),O=M?Math.max(0,Math.floor(Number(z))):null,F=!!(M&&O>=_y),te=!!(M&&O>=eh),ne=Math.max(0,Math.floor(Number((t==null?void 0:t.pending_messages_count)||0))),Z=g?"OFFLINE_24H":a,P=ut[Z]||ut.NORMAL;let V="ONLINE",S="ONLINE";if(a==="CRITICAL")V="CRÍTICO",S="CRÍTICO";else if(a==="WARNING")V="ATENÇÃO",S="ATENÇÃO";else if(l)if(p){const re=Qc(h);V=`OFFLINE · ${re}`,S=g?`OFF · ${re}`:`OFFLINE · ${re}`}else V="OFFLINE",S="OFFLINE";else F&&(V="ONLINE · OCIOSO",S="OCIOSO");let I=15;return a==="CRITICAL"?I=90:g?I=72:a==="WARNING"?I=58:l?I=34:F&&(I=24),ne>0&&(I+=50+Math.min(20,ne*4)),{rawHealth:a,visualKey:Z,visual:P,isOnline:!l,isOffline:l,isOffline24h:g,hasValidLastSeen:p,offlineSeconds:h,offlineDurationShort:l&&p?Qc(h):null,hasReliableIdle:M,idleSeconds:O,idleDurationShort:M&&O>=60?Qc(O):null,isOnlineIdle:F,isIdle24h:te,pendingMessages:ne,statusLabel:V,compactStatusLabel:S,priority:I}}function $y(t,o="ALL",a=Date.now()){if(!o||o==="ALL")return!0;const l=am(t,a);switch(o){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function Ry(t=[],o=Date.now()){const a={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of t){const d=am(l,o);a.total+=1,d.isOnline&&(a.online+=1),d.rawHealth==="NORMAL"?a.normal+=1:d.rawHealth==="WARNING"?a.warning+=1:d.rawHealth==="CRITICAL"?a.critical+=1:d.rawHealth==="OFFLINE"&&(a.offline+=1),d.isOffline24h&&(a.offline24h+=1),d.hasReliableIdle&&(a.supportsIdleCount+=1),d.isOnlineIdle&&(a.idle+=1),d.pendingMessages>0&&(a.withMessages+=1,a.totalPendingMessages+=d.pendingMessages)}return a}const Bo="__NO_NEIGHBORHOOD__",Ty=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],th={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function to(t){return me(String((t==null?void 0:t.neighborhood)||"").trim())}function Wo(t){return to(t)||Bo}function Sa(t){return t===Bo?"Sem bairro":t}function nh(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const Ay=ni`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,My=$.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1;
`,Ly=$.button`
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
    background: ${({$dotColor:t})=>t||ut.CRITICAL.accent};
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
`,zy=$.div`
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
`,rh=$.button`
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
`,Oy=$.div`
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
  animation: ${Ay} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Py=$.div`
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
`,Fy=$.button`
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
`,Dy=$.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
`,oh=$.button`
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
    background: ${ut.CRITICAL.accent};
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
`,By=$.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,Hy=$.div`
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
`,Uy=$.button`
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
    color: ${ut.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${ut.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${qs};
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
`,Vy=$.div`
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
`,Wy=$.div`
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
`;function Gy({units:t=[],selectedUnitId:o=null,neighborhoodFilter:a="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Re,Te,we;const[p,h]=k.useState(!1),[g,x]=k.useState(""),[z,M]=k.useState(0),O=k.useRef(null),F=k.useRef(null),te=k.useMemo(()=>t.find(C=>Number(C.id)===Number(o))||t[0]||null,[t,o]),ne=k.useMemo(()=>{var L,D;const C=new Map;for(const b of t){const A=Wo(b),xe=C.get(A)||{key:A,label:Sa(A),count:0,criticalCount:0,totalMachines:0};xe.count+=1,xe.criticalCount+=Number(((L=b.summary)==null?void 0:L.CRITICAL)||0),xe.totalMachines+=Number(((D=b.summary)==null?void 0:D.total)||0),C.set(A,xe)}return[...C.values()].sort((b,A)=>b.key===Bo?1:A.key===Bo?-1:b.label.localeCompare(A.label,"pt-BR"))},[t]),Z=k.useMemo(()=>a==="ALL"?"ALL":ne.some(C=>C.key===a)?a:"ALL",[a,ne]),P=k.useMemo(()=>Z==="ALL"?t:t.filter(C=>Wo(C)===Z),[t,Z]),V=k.useMemo(()=>{const C=nh(g.trim());return C?P.filter(L=>nh(`${me(L.name)} ${L.code||""} ${to(L)} ${th[L.unit_type]||L.unit_type||""}`).includes(C)):P},[P,g]),S=k.useMemo(()=>{if(!(Z==="ALL"&&!g.trim()&&ne.length>1))return[{key:"FLAT",label:null,items:V}];const L=new Map;for(const D of V){const b=Wo(D);L.has(b)||L.set(b,{key:b,label:Sa(b),items:[]}),L.get(b).items.push(D)}return[...L.values()].sort((D,b)=>D.key===Bo?1:b.key===Bo?-1:D.label.localeCompare(b.label,"pt-BR"))},[V,Z,g,ne.length]),I=k.useMemo(()=>S.flatMap(C=>C.items),[S]);k.useEffect(()=>{if(!p)return;const C=L=>{O.current&&!O.current.contains(L.target)&&h(!1)};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[p]),k.useEffect(()=>{const C=L=>{var D,b;if((L.ctrlKey||L.metaKey)&&L.key.toLowerCase()==="k"){const A=String(((D=document.activeElement)==null?void 0:D.tagName)||"").toLowerCase();if(!!((b=document.activeElement)!=null&&b.closest('[role="dialog"]'))&&(A==="input"||A==="textarea"||A==="select"))return;L.preventDefault(),h(Y=>!Y)}else L.key==="Escape"&&p&&h(!1)};return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[p]),k.useEffect(()=>{if(p){const C=I.findIndex(L=>Number(L.id)===Number(o));M(C>=0?C:0),setTimeout(()=>{var L;return(L=F.current)==null?void 0:L.focus()},20)}else x("")},[p]),k.useEffect(()=>{M(0)},[Z,g]);const re=C=>{C&&(d&&d(C.id),h(!1))},K=C=>{if(P.length<=1)return;const L=P.findIndex(b=>Number(b.id)===Number(o)),D=L<0?0:(L+C+P.length)%P.length;d&&d(P[D].id)},ce=C=>{if(C.key==="ArrowDown")C.preventDefault(),I.length>0&&M(L=>(L+1)%I.length);else if(C.key==="ArrowUp")C.preventDefault(),I.length>0&&M(L=>(L-1+I.length)%I.length);else if(C.key==="Enter"){C.preventDefault();const L=I[z];L&&re(L)}else C.key==="Escape"&&(C.preventDefault(),h(!1))},q=Z!=="ALL"?Sa(Z):to(te)||"Todas",ee=me((te==null?void 0:te.name)||"Selecionar unidade"),j=Number(((Re=te==null?void 0:te.summary)==null?void 0:Re.total)||0),Le=Number(((Te=te==null?void 0:te.summary)==null?void 0:Te.CRITICAL)||0)>0,_e=Number(((we=te==null?void 0:te.summary)==null?void 0:we.OFFLINE_24H)||0)>0,ke=Le?ut.CRITICAL.accent:_e?ut.OFFLINE_24H.accent:null,le=P.findIndex(C=>Number(C.id)===Number(o)),Ne=Z==="ALL"?"todas as unidades":`bairro ${Sa(Z)}`;return s.jsxs(My,{ref:O,"data-unit-picker":"root",children:[s.jsxs(Ly,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:Z!=="ALL",$dotColor:ke,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${ee} · ${q} (${j} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h(C=>!C),children:[s.jsxs("span",{className:"p-bairro",children:[s.jsx(ku,{size:12}),s.jsx("span",{children:q})]}),s.jsx("span",{className:"p-sep","aria-hidden":"true"}),s.jsx("span",{className:"p-unit",children:ee}),s.jsx("span",{className:"p-cnt",children:j}),ke&&s.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),s.jsx("span",{className:"p-chev","aria-hidden":"true",children:s.jsx(Pa,{size:13})})]}),P.length>1&&s.jsxs(zy,{"aria-label":"Alternar rapidamente entre unidades",children:[s.jsx(rh,{type:"button","data-unit-picker":"prev",onClick:()=>K(-1),title:`Unidade anterior em ${Ne} (${le>=0?`${le+1}/${P.length}`:P.length})`,"aria-label":`Unidade anterior em ${Ne}`,children:s.jsx(Uu,{size:13})}),s.jsx(rh,{type:"button","data-unit-picker":"next",onClick:()=>K(1),title:`Próxima unidade em ${Ne} (${le>=0?`${le+1}/${P.length}`:P.length})`,"aria-label":`Próxima unidade em ${Ne}`,children:s.jsx(wu,{size:13})})]}),p&&s.jsxs(Oy,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[s.jsxs(Py,{children:[s.jsx("span",{className:"s-ico","aria-hidden":"true",children:s.jsx(om,{size:14})}),s.jsx("input",{ref:F,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:g,onChange:C=>x(C.target.value),onKeyDown:ce}),g&&s.jsx(Fy,{type:"button",onClick:()=>x(""),title:"Limpar busca","aria-label":"Limpar busca",children:s.jsx(Ws,{size:13})})]}),s.jsxs(Dy,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[s.jsxs(oh,{type:"button",role:"tab","aria-selected":Z==="ALL","data-neighborhood-chip":"ALL",$active:Z==="ALL",onClick:()=>l&&l("ALL"),children:[s.jsx("span",{children:"Todos"}),s.jsx("span",{className:"n-cnt",children:t.length})]}),ne.map(C=>{const L=Z===C.key;return s.jsxs(oh,{type:"button",role:"tab","aria-selected":L,"data-neighborhood-chip":C.key,$active:L,onClick:()=>l&&l(L?"ALL":C.key),title:`${C.label}: ${C.count} ${C.count===1?"unidade":"unidades"} (${C.totalMachines} PCs)`,children:[C.criticalCount>0&&s.jsx("span",{className:"n-dot","aria-hidden":"true"}),s.jsx("span",{children:C.label}),s.jsx("span",{className:"n-cnt",children:C.count})]},C.key)})]}),s.jsx(By,{role:"listbox","aria-label":"Lista de unidades de saúde",children:I.length===0?s.jsxs(Vy,{children:[s.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),s.jsx("button",{type:"button",onClick:()=>{x(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):S.map(C=>s.jsxs(zt.Fragment,{children:[C.label&&s.jsxs(Hy,{children:[s.jsxs("span",{className:"g-left",children:[s.jsx(ku,{size:11}),s.jsx("span",{children:C.label})]}),s.jsxs("span",{className:"g-cnt",children:[C.items.length," ",C.items.length===1?"unidade":"unidades"]})]}),C.items.map(L=>{var ze,St,mt,kt;const D=I.findIndex(Rt=>Number(Rt.id)===Number(L.id)),b=Number(L.id)===Number(o),A=D===z,xe=me(L.name),Y=to(L),Se=th[L.unit_type]||L.unit_type||"USF",ae=Number(((ze=L.summary)==null?void 0:ze.total)||0),se=Number(((St=L.summary)==null?void 0:St.CRITICAL)||0),de=Number(((mt=L.summary)==null?void 0:mt.OFFLINE_24H)||0),je=Number(((kt=L.summary)==null?void 0:kt.pending_messages)||0);return s.jsxs(Uy,{type:"button",role:"option","aria-selected":b,"data-unit-option":L.id,$selected:b,$highlighted:A,onMouseEnter:()=>M(D),onClick:()=>re(L),children:[s.jsxs("div",{className:"u-main",children:[s.jsx("div",{className:"u-title",children:s.jsx("span",{className:"u-name-txt",children:xe})}),s.jsxs("div",{className:"u-sub",children:[s.jsx("span",{children:Se}),L.code&&s.jsxs("span",{children:["· ",L.code]}),!C.label&&Y&&s.jsxs("span",{children:["· ",Y]})]})]}),s.jsxs("div",{className:"u-right",children:[se>0&&s.jsxs("span",{className:"u-stat u-stat-crit",title:`${se} em estado crítico`,children:["● ",se]}),de>0&&s.jsxs("span",{className:"u-stat u-stat-off24",title:`${de} offline há mais de 24h`,children:[s.jsx(Vo,{size:10}),de]}),je>0&&s.jsxs("span",{className:"u-stat u-stat-msg",title:`${je} mensagem(ns) pendente(s)`,children:[s.jsx(Gs,{size:10}),je]}),s.jsxs("span",{className:"u-pcs",children:[ae," ",ae===1?"PC":"PCs"]}),s.jsx("span",{className:"u-check","aria-hidden":"true",children:b&&s.jsx(Xn,{size:13,strokeWidth:2.4})})]})]},L.id)})]},C.key))}),s.jsxs(Wy,{children:[s.jsxs("span",{children:[I.length," de ",t.length," ",t.length===1?"unidade":"unidades"," · ",ne.length," ",ne.length===1?"bairro":"bairros"]}),s.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const qy=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Xc=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Yy=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function sh(t,o="SETOR"){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function ih(t,o=""){const a=String((t==null?void 0:t.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(a))return a;const l=`${(t==null?void 0:t.code)||""} ${(t==null?void 0:t.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(t==null?void 0:t.id)===8?"TI":String(o||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(t==null?void 0:t.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(t==null?void 0:t.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(t==null?void 0:t.id)===3?"FARM":"ADM"}const Ky=$.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,Qy=$.div`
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
`,Xy=$.div`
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
`,Jy=$.button`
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
`,ah=$.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,Lo=$.button`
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
`,Zy=$.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,zo=$.div`
  display: grid;
  grid-template-columns: ${({$cols:t})=>t||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,Zt=$.div`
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
`,eb=$.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,tb=$.button`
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
`,Jc=$.label`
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
`,nb=$.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,rb=$.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,Fs=$.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
`,ob=$.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,lh=$.button`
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
`;function sb({isOpen:t,initialMode:o="CREATE_UNIT",units:a=[],activeUnit:l=null,targetSector:d=null,machines:p=[],onClose:h,onCreateUnit:g,onUpdateUnit:x,onDeleteUnit:z,onCreateSector:M,onUpdateSector:O,onDeleteSector:F,onApplyCorporateTemplate:te=null,onReorganizeUnitLayout:ne=null,defaultFloorLevel:Z=1}){var nn;const[P,V]=k.useState(o),[S,I]=k.useState(!1),[re,K]=k.useState(""),[ce,q]=k.useState(""),[ee,j]=k.useState(""),[Le,_e]=k.useState(!1),[ke,le]=k.useState("USF"),[Ne,Re]=k.useState(""),[Te,we]=k.useState(""),[C,L]=k.useState(!0),[D,b]=k.useState(""),A=k.useMemo(()=>{const H=new Set(Ty);for(const qe of a){const pt=to(qe);pt&&H.add(pt)}return[...H].sort((qe,pt)=>qe.localeCompare(pt,"pt-BR"))},[a]),[xe,Y]=k.useState(""),[Se,ae]=k.useState(""),[se,de]=k.useState(!1),[je,ze]=k.useState("CONS"),[St,mt]=k.useState(1),[kt,Rt]=k.useState(!0),[Et,Bt]=k.useState(!0),[Ye,Qt]=k.useState(!1),[X,Ht]=k.useState(""),[gt,pn]=k.useState(""),[Tt,it]=k.useState("9"),[Ut,Ot]=k.useState("5"),[Vt,rt]=k.useState(""),jt=k.useMemo(()=>a.filter(H=>Number(H.id)!==Number(l==null?void 0:l.id)),[a,l]),ft=k.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(H=>Number(H.id)!==Number(d==null?void 0:d.id)),[l,d]),ot=k.useMemo(()=>d?p.filter(H=>Number(H.sector_id)===Number(d.id)).length:0,[p,d]),Un=Number(((nn=l==null?void 0:l.summary)==null?void 0:nn.total)??p.length??0),Vn=l==null?void 0:l.id,fr=d==null?void 0:d.id;if(k.useEffect(()=>{var H,qe;t&&(V(o),K(""),I(!1),o==="CREATE_UNIT"?(q(""),j(""),_e(!1),le("USF"),Re(""),we(""),L(!0)):o==="EDIT_UNIT"&&l?(q(me(l.name||"")),j(l.code||""),_e(!0),le(l.unit_type||"USF"),Re(to(l)),we(me(l.address||""))):o==="DELETE_UNIT"?b((H=jt[0])!=null&&H.id?String(jt[0].id):""):o==="CREATE_SECTOR"?(Y(""),ae(""),de(!1),ze((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),mt(Math.max(1,Number(Z||1))),Rt(!0),Bt(!0),Qt(!1),Ht(""),pn(""),it((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Ot((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):o==="EDIT_SECTOR"&&d?(Y(me(d.name||"")),ae(d.code||""),de(!0),ze(ih(d,l==null?void 0:l.unit_type)),mt(Math.max(1,Number(d.floor_level||1))),Rt(!1),Qt(!1),Ht(String(d.bounds_x??0)),pn(String(d.bounds_z??0)),it(String(d.width_3d??9)),Ot(String(d.depth_3d??5))):o==="DELETE_SECTOR"&&rt((qe=ft[0])!=null&&qe.id?String(ft[0].id):""))},[t,o,Vn,fr]),!t)return null;const Pt=H=>{var qe,pt;K(""),V(H),H==="CREATE_UNIT"?(q(""),j(""),_e(!1),le("USF"),Re(""),we(""),L(!0)):H==="EDIT_UNIT"&&l?(q(me(l.name||"")),j(l.code||""),_e(!0),le(l.unit_type||"USF"),Re(to(l)),we(me(l.address||""))):H==="DELETE_UNIT"?b((qe=jt[0])!=null&&qe.id?String(jt[0].id):""):H==="CREATE_SECTOR"?(Y(""),ae(""),de(!1),ze((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),mt(Math.max(1,Number(Z||1))),Rt(!0),Bt(!0),Qt(!1),Ht(""),pn(""),it((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Ot((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):H==="EDIT_SECTOR"&&d?(Y(me(d.name||"")),ae(d.code||""),de(!0),ze(ih(d,l==null?void 0:l.unit_type)),mt(Math.max(1,Number(d.floor_level||1))),Rt(!1),Qt(!1),Ht(String(d.bounds_x??0)),pn(String(d.bounds_z??0)),it(String(d.width_3d??9)),Ot(String(d.depth_3d??5))):H==="DELETE_SECTOR"&&rt((pt=ft[0])!=null&&pt.id?String(ft[0].id):"")},er=async H=>{H.preventDefault(),K(""),I(!0);try{P==="CREATE_UNIT"?await g({name:ce,code:ee,unit_type:ke,neighborhood:Ne,address:Te,create_default_sectors:C,corporate_template:ke==="SEDE"?C:!1}):P==="EDIT_UNIT"&&l?await x(l.id,{name:ce,code:ee,unit_type:ke,neighborhood:Ne,address:Te}):P==="DELETE_UNIT"&&l?await z(l.id,{target_unit_id:D?Number(D):void 0}):P==="CREATE_SECTOR"&&l?await M(l.id,{name:xe,code:Se,room_theme:je,floor_level:Number(St||1),auto_size:Et,...Et?{}:{width_3d:Number(Tt||9),depth_3d:Number(Ut||5)},...kt?{}:{bounds_x:X===""?void 0:Number(X),bounds_z:gt===""?void 0:Number(gt)}}):P==="EDIT_SECTOR"&&d?await O(d.id,{name:xe,code:Se,room_theme:je,floor_level:Number(St||1),width_3d:Number(Tt||9),depth_3d:Number(Ut||5),bounds_x:X===""?void 0:Number(X),bounds_z:gt===""?void 0:Number(gt)}):P==="DELETE_SECTOR"&&d&&await F(d.id,{target_sector_id:Vt?Number(Vt):void 0}),h()}catch(qe){K((qe==null?void 0:qe.message)||"Não foi possível concluir a operação.")}finally{I(!1)}},en=P==="EDIT_SECTOR"||P==="DELETE_SECTOR",tn={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${me((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${me((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${me((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${me((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${me((d==null?void 0:d.name)||"")}`}[P];return s.jsx(Ky,{onClick:()=>!S&&h(),children:s.jsxs(Qy,{onClick:H=>H.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsxs(Xy,{children:[s.jsxs("div",{children:[s.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?me(l.code):"RMM"]}),s.jsx("div",{className:"m-title",children:tn})]}),s.jsx(Jy,{type:"button",onClick:()=>!S&&h(),title:"Fechar",children:"✕"})]}),en?s.jsxs(ah,{children:[s.jsx(Lo,{type:"button",$active:P==="EDIT_SECTOR",onClick:()=>Pt("EDIT_SECTOR"),children:"Editar Setor"}),s.jsx(Lo,{type:"button",$danger:!0,$active:P==="DELETE_SECTOR",onClick:()=>Pt("DELETE_SECTOR"),children:"Excluir Setor"})]}):s.jsxs(ah,{children:[s.jsx(Lo,{type:"button",$active:P==="CREATE_UNIT",onClick:()=>Pt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&s.jsxs(s.Fragment,{children:[s.jsx(Lo,{type:"button",$active:P==="CREATE_SECTOR",onClick:()=>Pt("CREATE_SECTOR"),children:"+ Novo Setor"}),s.jsx(Lo,{type:"button",$active:P==="EDIT_UNIT",onClick:()=>Pt("EDIT_UNIT"),children:"Editar Unidade"}),s.jsx(Lo,{type:"button",$danger:!0,$active:P==="DELETE_UNIT",onClick:()=>Pt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),s.jsxs(Zy,{onSubmit:er,children:[re&&s.jsx(Fs,{$tone:"danger",children:re}),(P==="CREATE_UNIT"||P==="EDIT_UNIT")&&s.jsxs(s.Fragment,{children:[s.jsxs(zo,{$cols:"2fr 1fr",children:[s.jsxs(Zt,{children:[s.jsx("label",{children:"Nome da Unidade de Saúde *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:ce,onChange:H=>{const qe=H.target.value;q(qe),!Le&&P==="CREATE_UNIT"&&j(sh(qe,"UNI"))}})]}),s.jsxs(Zt,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única"})]}),s.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:ee,onChange:H=>{_e(!0),j(H.target.value.toUpperCase())}})]})]}),s.jsxs(zo,{$cols:"1fr 1fr",children:[s.jsxs(Zt,{children:[s.jsx("label",{children:"Tipo de Estabelecimento"}),s.jsx("select",{value:ke,onChange:H=>le(H.target.value),children:qy.map(H=>s.jsx("option",{value:H.value,children:H.label},H.value))})]}),s.jsxs(Zt,{children:[s.jsxs("label",{children:["Bairro / Distrito",s.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),s.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:Ne,onChange:H=>Re(H.target.value)}),s.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:A.map(H=>s.jsx("option",{value:H},H))})]})]}),s.jsxs(Zt,{children:[s.jsx("label",{children:"Endereço / Referência"}),s.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Te,onChange:H=>we(H.target.value)})]}),P==="CREATE_UNIT"&&s.jsxs(Jc,{children:[s.jsx("input",{type:"checkbox",checked:C,onChange:H=>L(H.target.checked)}),s.jsx("span",{children:ke==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),P==="EDIT_UNIT"&&l&&te&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",s.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),s.jsx("button",{type:"button",disabled:S,onClick:async()=>{I(!0),K("");try{await te(l.id),h()}catch(H){K((H==null?void 0:H.message)||"Falha ao aplicar planta empresarial.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),P==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&ne&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),s.jsx("button",{type:"button",disabled:S,"data-modal-reorganize":"true",onClick:async()=>{I(!0),K("");try{await ne(l.id),h()}catch(H){K((H==null?void 0:H.message)||"Falha ao reorganizar corredores da planta.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),P==="DELETE_UNIT"&&l&&s.jsxs(s.Fragment,{children:[jt.length===0?s.jsxs(Fs,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",s.jsx("strong",{children:me(l.name)}),"."]}):s.jsxs(Fs,{$tone:"warning",children:["A unidade ",s.jsx("strong",{children:me(l.name)})," possui"," ",s.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",s.jsxs("strong",{children:[Un," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),jt.length>0&&Un>0&&s.jsxs(Zt,{children:[s.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),s.jsx("select",{value:D,onChange:H=>b(H.target.value),required:!0,children:jt.map(H=>s.jsxs("option",{value:H.id,children:["[",H.code,"] ",me(H.name)]},H.id))})]})]}),(P==="CREATE_SECTOR"||P==="EDIT_SECTOR")&&s.jsxs(s.Fragment,{children:[s.jsxs(zo,{$cols:"2fr 1fr",children:[s.jsxs(Zt,{children:[s.jsx("label",{children:"Nome do Setor *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:xe,onChange:H=>{const qe=H.target.value;Y(qe),!se&&P==="CREATE_SECTOR"&&ae(sh(qe,"SETOR"))}})]}),s.jsxs(Zt,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única na unidade"})]}),s.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Se,onChange:H=>{de(!0),ae(H.target.value.toUpperCase())}})]})]}),s.jsx(zo,{$cols:"1fr",children:s.jsxs(Zt,{children:[s.jsxs("label",{children:["Pavimento (Andar)",s.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),s.jsx("select",{value:St,onChange:H=>mt(Number(H.target.value)),children:Yy.map(H=>s.jsx("option",{value:H.value,children:H.label},H.value))})]})}),s.jsxs(Zt,{children:[s.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",s.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),s.jsx(eb,{children:((l==null?void 0:l.unit_type)==="SEDE"?Xc:[...Xc.filter(H=>H.group==="CLINIC"),...Xc.filter(H=>H.group==="CORP")]).map(H=>s.jsxs(tb,{type:"button",$selected:je===H.value,onClick:()=>ze(H.value),children:[s.jsx("div",{className:"t-code",children:H.value}),s.jsx("div",{className:"t-name",children:H.label}),s.jsx("div",{className:"t-desc",children:H.desc})]},H.value))})]}),s.jsx(rb,{type:"button",onClick:()=>Qt(H=>!H),children:Ye?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Ye&&s.jsxs(nb,{children:[P==="CREATE_SECTOR"&&s.jsxs(Jc,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:kt,onChange:H=>Rt(H.target.checked)}),s.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),P==="CREATE_SECTOR"&&s.jsxs(Jc,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:Et,onChange:H=>Bt(H.target.checked)}),s.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),s.jsxs(zo,{$cols:"repeat(2, 1fr)",children:[s.jsxs(Zt,{children:[s.jsx("label",{children:"Largura da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:Tt,disabled:P==="CREATE_SECTOR"&&Et,onChange:H=>it(H.target.value)})]}),s.jsxs(Zt,{children:[s.jsx("label",{children:"Profundidade da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:Ut,disabled:P==="CREATE_SECTOR"&&Et,onChange:H=>Ot(H.target.value)})]})]}),(!kt||P==="EDIT_SECTOR")&&s.jsxs(zo,{$cols:"repeat(2, 1fr)",children:[s.jsxs(Zt,{children:[s.jsx("label",{children:"Posição X Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:X,placeholder:"-4.5, 4.5, 13.5...",onChange:H=>Ht(H.target.value)})]}),s.jsxs(Zt,{children:[s.jsx("label",{children:"Posição Z Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:gt,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:H=>pn(H.target.value)})]})]})]})]}),P==="DELETE_SECTOR"&&d&&s.jsxs(s.Fragment,{children:[ft.length===0&&ot>0?s.jsxs(Fs,{$tone:"danger",children:["O setor ",s.jsx("strong",{children:me(d.name)})," é o único setor desta unidade e contém ",s.jsxs("strong",{children:[ot," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):s.jsxs(Fs,{$tone:"warning",children:["Confirma a exclusão do setor"," ",s.jsx("strong",{children:me(d.name)})," (",d.code,") da unidade ",s.jsx("strong",{children:me((l==null?void 0:l.name)||"")}),"?",ot>0?` Os ${ot} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),ft.length>0&&ot>0&&s.jsxs(Zt,{children:[s.jsx("label",{children:"Transferir computadores deste setor para:"}),s.jsx("select",{value:Vt,onChange:H=>rt(H.target.value),required:!0,children:ft.map(H=>s.jsxs("option",{value:H.id,children:["[",H.code,"] ",me(H.name)]},H.id))})]})]}),s.jsxs(ob,{children:[s.jsx(lh,{type:"button",onClick:()=>!S&&h(),disabled:S,children:"Cancelar"}),s.jsx(lh,{type:"submit",$variant:P==="DELETE_UNIT"||P==="DELETE_SECTOR"?"danger":"primary",disabled:S||P==="DELETE_UNIT"&&jt.length===0||P==="DELETE_SECTOR"&&ft.length===0&&ot>0,children:S?"Processando...":P==="CREATE_UNIT"?"Criar Unidade":P==="EDIT_UNIT"?"Salvar Unidade":P==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":P==="CREATE_SECTOR"?"Criar Setor 3D":P==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const ka=.38,ch=.35,lm=1.24,ib=.18,ab=3.25;function Bn(t){const o=Math.round(Number((t==null?void 0:t.floor_level)||1));return!Number.isFinite(o)||o<1?1:Math.min(5,o)}function cm(t=1){return(Math.max(1,Math.round(Number(t||1))||1)-1)*ab}function Oo(t=[]){const o=new Set;for(const a of t)o.add(Bn(a));return o.size===0?[1]:Array.from(o).sort((a,l)=>a-l)}function um(t){const o=Number(t.bounds_x||0),a=Number(t.bounds_z||0),l=Number(t.width_3d||9),d=Number(t.depth_3d||5),p=l/2,h=d/2,g=Bn(t);return{id:Number(t.id),name:t.name||t.code||`Setor ${t.id}`,roomTheme:String(t.room_theme||"").trim().toUpperCase(),floorLevel:g,floorY:cm(g),bx:o,bz:a,w:l,d,hw:p,hd:h,x0:o-p,x1:o+p,z0:a-h,z1:a+h}}function Ys(t,o,a,l){return Math.min(o,l)-Math.max(t,a)}function Zc(t,o,a=[]){const l=a.map(([h,g])=>[Math.max(t,h),Math.min(o,g)]).filter(([h,g])=>g-h>.04).sort((h,g)=>h[0]-g[0]),d=[];let p=t;for(const[h,g]of l)h-p>.04&&d.push([p,h]),p=Math.max(p,g);return o-p>.04&&d.push([p,o]),d}function dm(t=[],o=1){var V;if(!t.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const a=t.map(um),l=((V=a[0])==null?void 0:V.floorLevel)||Number(o||1),d=new Map;for(const S of a){let I=!1,re=!1,K=!1,ce=!1;for(const q of a)q.id!==S.id&&(Ys(S.x0,S.x1,q.x0,q.x1)>ch&&(Math.abs(q.z1-S.z0)<ka&&(I=!0),Math.abs(q.z0-S.z1)<ka&&(re=!0)),Ys(S.z0,S.z1,q.z0,q.z1)>ch&&(Math.abs(q.x1-S.x0)<ka&&(K=!0),Math.abs(q.x0-S.x1)<ka&&(ce=!0)));d.set(S.id,{north:I,south:re,west:K,east:ce})}const p=[...a].sort((S,I)=>S.bz-I.bz||S.bx-I.bx),h=[];for(const S of p){let I=h.find(re=>Math.abs(re.bz-S.bz)<.45);I||(I={bz:S.bz,z0:S.z0,z1:S.z1,x0:S.x0,x1:S.x1,boxes:[]},h.push(I)),I.boxes.push(S),I.z0=Math.min(I.z0,S.z0),I.z1=Math.max(I.z1,S.z1),I.x0=Math.min(I.x0,S.x0),I.x1=Math.max(I.x1,S.x1)}h.sort((S,I)=>S.z0-I.z0);const g=a.reduce((S,I)=>Math.min(S,I.x0),1/0),x=[];for(let S=0;S<h.length-1;S+=1){const I=h[S],re=h[S+1],K=re.z0-I.z1;K>=.8&&x.push({kind:"horizontal",x0:Math.min(I.x0,re.x0),x1:Math.max(I.x1,re.x1),z0:I.z1,z1:re.z0,width:K,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const z=x.length>0?Math.min(2.8,Math.max(1.8,x[0].width)):a.some(S=>S.w>=10)?2.2:2;if(h.length>=2)for(let S=0;S<h.length;S+=1){const I=h[S];if(x.some(q=>Math.abs(I.z0-q.z1)<.55||Math.abs(I.z1-q.z0)<.55))continue;const K=S>0&&Math.abs(I.z0-h[S-1].z1)<.55,ce=S<h.length-1&&Math.abs(h[S+1].z0-I.z1)<.55;K&&!ce?x.push({kind:"horizontal",x0:Math.min(g,I.x0),x1:I.x1,z0:I.z1,z1:I.z1+z,width:z,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):ce&&!K&&x.push({kind:"horizontal",x0:Math.min(g,I.x0),x1:I.x1,z0:I.z0-z,z1:I.z0,width:z,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}x.sort((S,I)=>S.z0-I.z0),x.forEach((S,I)=>{S.index=I,x.length===1?S.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":S.label=l>1?`Corredor ${I+1} (${l}º Andar)`:`Corredor ${I+1}`});const M=a.some(S=>{const I=d.get(S.id);return(I==null?void 0:I.north)&&(I==null?void 0:I.south)}),O=[];if(x.length>=2||x.length>=1&&M){const S=Math.min(2.5,Math.max(2,z));for(const K of x)K.x0=Math.min(K.x0,g);let I=Math.min(...x.map(K=>K.z0)),re=Math.max(...x.map(K=>K.z1));if(M)for(const K of a){const ce=d.get(K.id);ce!=null&&ce.north&&(ce!=null&&ce.south)&&(I=Math.min(I,K.z0),re=Math.max(re,K.z1))}O.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:g-S,x1:g,z0:I,z1:re,width:S})}const F=[...x,...O],te=[],ne=new Map;for(const S of a){const I=d.get(S.id)||{north:!1,south:!1,west:!1};let re=null;for(const K of x)if(!(Ys(S.x0,S.x1,K.x0,K.x1)<.5)){if(!I.south){const ce=Math.abs(S.z1-K.z0);ce<.6&&(!re||ce<re.distance)&&(re={distance:ce,side:"north",wallSide:"south",x:(S.x0+S.x1)/2,z:S.z1,corridorIndex:K.index})}if(!I.north){const ce=Math.abs(S.z0-K.z1);ce<.6&&(!re||ce<re.distance)&&(re={distance:ce,side:"south",wallSide:"north",x:(S.x0+S.x1)/2,z:S.z0,corridorIndex:K.index})}}if(!re&&!I.west&&O.length>0){const K=O[0];Math.abs(S.x0-K.x1)<.6&&Ys(S.z0,S.z1,K.z0,K.z1)>lm&&(re={distance:Math.abs(S.x0-K.x1),side:"east",wallSide:"west",x:S.x0,z:(S.z0+S.z1)/2,corridorIndex:-1})}if(re){const K={id:S.id,x:re.x,z:re.z,side:re.side,wallSide:re.wallSide,corridorIndex:re.corridorIndex};te.push(K),ne.set(S.id,K)}}let Z=!1,P="";if(M)Z=!0,P="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(a.length>=2&&te.length<a.length)Z=!0,P="Algumas salas estão sem acesso direto a um corredor.";else if(a.length>=4)for(const S of x){const I=te.filter(K=>K.corridorIndex===S.index&&K.wallSide==="south").length,re=te.filter(K=>K.corridorIndex===S.index&&K.wallSide==="north").length;if(Math.abs(I-re)>=2){Z=!0,P="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:a,neighborsBySector:d,horizontalBands:x,transversalBands:O,corridorBands:F,doors:te,doorBySector:ne,hasLayoutWarning:Z,layoutWarningReason:P}}function pv(t=[],o=null,a=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),p=t.filter(j=>Bn(j)===d),h=p.length>0?p:t,g=cm(d),x=dm(h,d),{boxes:z,horizontalBands:M,transversalBands:O,corridorBands:F,doors:te,doorBySector:ne}=x,Z=[],P=new Map,V=ib/2,S=lm/2,I=(j,Le,_e,ke)=>{Le-j>.04&&ke-_e>.04&&Z.push({minX:j,maxX:Le,minZ:_e,maxZ:ke})};for(const j of z){const Le=ne.get(j.id)||null,_e=(Le==null?void 0:Le.wallSide)||null,ke=_e==="south",le=_e==="north",Ne=_e==="west";if(le){const D=Le.x;I(j.x0,D-S,j.z0-V,j.z0+V),I(D+S,j.x1,j.z0-V,j.z0+V)}else I(j.x0,j.x1,j.z0-V,j.z0+V);if(ke){const D=Le.x;I(j.x0,D-S,j.z1-V,j.z1+V),I(D+S,j.x1,j.z1-V,j.z1+V)}else I(j.x0,j.x1,j.z1-V,j.z1+V);if(Ne){const D=Le.z;I(j.x0-V,j.x0+V,j.z0,D-S),I(j.x0-V,j.x0+V,D+S,j.z1)}else I(j.x0-V,j.x0+V,j.z0,j.z1);I(j.x1-V,j.x1+V,j.z0,j.z1);const Re=j.roomTheme==="MEET";let Te=j.bx,we=j.bz,C=j.bx,L=j.bz;Ne?(Te=j.x0+Math.min(1.02,j.w*.2),we=j.bz,C=j.bx+j.w*.25,L=j.bz):le?(Te=Le?Le.x:j.bx,we=j.z0+Math.min(1.02,j.d*.22),C=Re?j.bx:Te,L=j.bz+j.d*.28):(Te=Le?Le.x:j.bx,we=j.z1-Math.min(1.02,j.d*.22),C=Re?j.bx:Te,L=j.bz-j.d*.28),P.set(j.id,{sectorId:j.id,name:j.name,floorLevel:j.floorLevel,floorY:j.floorY,doorWallSide:_e,entry:[Te,j.floorY+1.62,we],lookAt:[C,j.floorY+1.32,L],box:j})}const re=O[0]||null;for(const j of M){!!re&&Math.abs(j.x0-re.x1)<.45&&Ys(j.z0,j.z1,re.z0,re.z1)>.6||I(j.x0-V,j.x0+V,j.z0,j.z1),I(j.x1-V,j.x1+V,j.z0,j.z1);const _e=z.filter(le=>Math.abs(le.z1-j.z0)<.45).map(le=>[le.x0,le.x1]);for(const[le,Ne]of Zc(j.x0,j.x1,_e))I(le,Ne,j.z0-V,j.z0+V);const ke=z.filter(le=>Math.abs(le.z0-j.z1)<.45).map(le=>[le.x0,le.x1]);for(const[le,Ne]of Zc(j.x0,j.x1,ke))I(le,Ne,j.z1-V,j.z1+V)}for(const j of O){I(j.x0-V,j.x0+V,j.z0,j.z1),I(j.x0,j.x1,j.z0-V,j.z0+V),I(j.x0,j.x1,j.z1-V,j.z1+V);const Le=[...M.filter(_e=>Math.abs(_e.x0-j.x1)<.45).map(_e=>[_e.z0,_e.z1]),...z.filter(_e=>Math.abs(_e.x0-j.x1)<.45).map(_e=>[_e.z0,_e.z1])];for(const[_e,ke]of Zc(j.z0,j.z1,Le))I(j.x1-V,j.x1+V,_e,ke)}let K=1/0,ce=-1/0,q=1/0,ee=-1/0;for(const j of z)K=Math.min(K,j.x0),ce=Math.max(ce,j.x1),q=Math.min(q,j.z0),ee=Math.max(ee,j.z1);for(const j of F)K=Math.min(K,j.x0),ce=Math.max(ce,j.x1),q=Math.min(q,j.z0),ee=Math.max(ee,j.z1);return Number.isFinite(K)||(K=-9,ce=9,q=-6,ee=6),{floorLevel:d,baseY:g,topology:x,horizontalBands:M,transversalBands:O,corridorBands:F,doors:te,wallColliders:Z,roomEntries:P,roomBoxes:z,walkBounds:{minX:K+.32,maxX:ce-.32,minZ:q+.32,maxZ:ee-.32}}}function hv(t,o,a=[],l=[],d=null){const p=d!=null?a.filter(h=>Bn(h)===Number(d)):a;for(const h of p){const g=um(h);if(t>=g.x0&&t<=g.x1&&o>=g.z0&&o<=g.z1)return{type:"SECTOR",sectorId:g.id,name:g.name,floorLevel:g.floorLevel}}for(const h of l)if(t>=h.x0&&t<=h.x1&&o>=h.z0&&o<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const lb=k.lazy(()=>ro(()=>import("./DigitalTwin3D-DZXE7Zgc.js"),__vite__mapDeps([0,1])).then(t=>({default:t.DigitalTwin3D}))),cb=k.lazy(()=>ro(()=>import("./ModelShowcase-BnWyDnoI.js"),__vite__mapDeps([2,1]))),ub=k.lazy(()=>ro(()=>import("./InventoryView-BmGQbZ66.js"),[]).then(t=>({default:t.InventoryView}))),db=k.lazy(()=>ro(()=>import("./MonitoringAuditView-D4GdZr_u.js"),[]).then(t=>({default:t.MonitoringAuditView}))),fb=k.lazy(()=>ro(()=>import("./SettingsView-C0WViTg7.js"),[]).then(t=>({default:t.SettingsView}))),pb=k.lazy(()=>ro(()=>import("./NetworkOverviewView-BkY4ZPvO.js"),[]).then(t=>({default:t.NetworkOverviewView}))),hb=k.lazy(()=>ro(()=>import("./MessagesInboxView-D69shSo7.js"),[])),mb={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function fm(t){return String(t||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function gb(t){const o=fm(t).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const xb=$.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,yb=$.header`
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
`,bb=$.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  flex-shrink: 0;
`,Po=$.button`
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
`,vb=$.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:t})=>t?"hidden":"auto"};
  background: ${({theme:t})=>t.colors.bgCanvas};
`,wb=$.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,Sb=$.div`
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
`,uh=$.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:t})=>t||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,kb=$.nav`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`;$.div`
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
`;const Eb=$.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
`;$.button`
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
`;const Ea=$.button`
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
`,jb=$.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }
`,Jr=$.span`
  width: 1px;
  height: 20px;
  background: ${({theme:t})=>t.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;
`,Cb=$.div`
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
`,Nb=$.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 16px 14px;
  gap: 8px;
  pointer-events: none;
`,_b=$.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,Ib=$.div`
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
`,$b=$.button`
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
`,Rb=$.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,eu=$.button`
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
`,Tb=$.div`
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
`,vn=$.button`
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
`,Ab=$.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,Mb=$.button`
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
`,Lb=$.aside`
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
`,tu=$.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,nu=$.div`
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
`,zb=$.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,ja=$.div`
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
`,ru=$.button`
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
`,Ds=$.button`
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
`,Ob=$.div`
  display: flex;
  flex-direction: column;
`,Pb=$.div`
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
`,Fb=$.button`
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
`,dh=$.p`
  font-size: 0.76rem;
  color: ${({theme:t})=>t.colors.textSecondary};
  line-height: 1.45;
`,Db=$.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Bb=$.button`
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
`,Hb=$.footer`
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
`,Ub=$.div`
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
`,Vb=$.button`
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
`,Wb=$.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Gb=$.div`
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
`,qb=$.button`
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
`,Yb=$.button`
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
`,ju=$.div`
  position: fixed;
  inset: 0;
  background: ${({theme:t})=>t.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,fh=86400;function ou(t,o){if(!t)return{isInactive24h:!1,mode:null,seconds:0};const a=t.health_status==="OFFLINE",l=t.last_seen_at?Math.max(0,Math.floor((o-new Date(t.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(t.idle_seconds||0)));return a&&l>=fh?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!a&&d>=fh?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:a?l:d}}function Fo(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return`${o}s`;const a=Math.floor(o/60);if(a<60)return`${a}m`;const l=Math.floor(a/60);return l<24?`${l}h ${a%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const Cu="rmm.authToken";function ph(){try{return window.sessionStorage.getItem(Cu)||null}catch{return null}}function su(t){try{t?window.sessionStorage.setItem(Cu,t):window.sessionStorage.removeItem(Cu)}catch{}}function Kb(){const t=k.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return t?s.jsxs(Ra,{theme:fe,children:[s.jsx(Ta,{}),s.jsx(k.Suspense,{fallback:s.jsx(ju,{children:"Carregando cena de homologação 3D..."}),children:s.jsx(cb,{angle:t.angle})})]}):s.jsx(Qb,{})}function Qb(){var ci,co,ns,uo,hr,ui;const[t,o]=k.useState({token:null,user:null,checking:!0}),[a,l]=k.useState(""),[d,p]=k.useState({open:!1,busy:!1,resultMsg:""}),[h,g]=k.useState([]),[x,z]=k.useState(1),[M,O]=k.useState([]),[F,te]=k.useState("MAP"),[ne,Z]=k.useState(null),[P,V]=k.useState(null),[S,I]=k.useState(null),[re,K]=k.useState(null),[ce,q]=k.useState(null),[ee,j]=k.useState(null),[Le,_e]=k.useState(null),[ke,le]=k.useState(null),[Ne,Re]=k.useState(null),[Te,we]=k.useState(null),[C,L]=k.useState([]),[D,b]=k.useState([]),[A,xe]=k.useState([]),[Y,Se]=k.useState(!1),[ae,se]=k.useState("ISO"),[de,je]=k.useState("ALL"),[ze,St]=k.useState(0),mt=k.useRef(ae);mt.current=ae;const[kt,Rt]=k.useState(()=>{var y;try{const T=window.localStorage.getItem("rmm.twinQuality");if(T==="FAST"||T==="BALANCED"||T==="HIGH")return T;const _=Number(((y=window.navigator)==null?void 0:y.hardwareConcurrency)||8);return _<=2?"FAST":_<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[Et,Bt]=k.useState("ALL"),[Ye,Qt]=k.useState(null),[X,Ht]=k.useState(()=>{try{return window.localStorage.getItem("rmm.topControlsCollapsed")==="1"}catch{return!1}}),[gt,pn]=k.useState(""),[Tt,it]=k.useState(()=>{try{return window.localStorage.getItem("rmm.dockCollapsed")==="1"}catch{return!1}}),[Ut,Ot]=k.useState(()=>{try{return window.localStorage.getItem("rmm.leftRailCollapsed")==="1"}catch{return!1}}),Vt=k.useRef(x),rt=k.useRef(ke);k.useEffect(()=>{Vt.current=x},[x]),k.useEffect(()=>{rt.current=ke},[ke]);const[jt,ft]=k.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});k.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",jt||"ALL")}catch{}},[jt]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",Tt?"1":"0")}catch{}},[Tt]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",X?"1":"0")}catch{}},[X]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Ut?"1":"0")}catch{}},[Ut]);const[ot,Un]=k.useState(Date.now()),[Vn,fr]=k.useState(()=>Date.now()),[Pt,er]=k.useState({furniture:!0,labels:!0}),[en,tn]=k.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),nn=k.useCallback((y="")=>{const T=ph();T&&Ue.logout(T),su(null),o({token:null,user:null,checking:!1}),Se(!1),g([]),O([]),te("MAP"),we(null),L([]),xe([]),l(y)},[]),H=k.useCallback(async()=>{if(t.token)try{await Ue.downloadAgentInstaller(t.token)}catch(y){(y==null?void 0:y.status)===401&&nn("Sua sessão expirou. Faça login novamente.")}},[t.token,nn]),qe=k.useCallback(async(y,T)=>{const _=await Ue.login(y,T);return su(_.token),l(""),o({token:_.token,user:_.user,checking:!1}),_},[]);k.useEffect(()=>{const y=ph();if(!y){o({token:null,user:null,checking:!1});return}Ue.getMe(y).then(T=>{o({token:y,user:T.user,checking:!1})}).catch(()=>{su(null),o({token:null,user:null,checking:!1})})},[]);const pt=((ci=t.user)==null?void 0:ci.role)==="ADMIN_N2"||((co=t.user)==null?void 0:co.role)==="TECH_N1",hn=(y,T=null)=>{tn({isOpen:!0,mode:y,targetSector:T})},oo=()=>{tn(y=>({...y,isOpen:!1}))};k.useEffect(()=>{const y=setInterval(()=>Un(Date.now()),1e3),T=setInterval(()=>fr(Date.now()),3e4);return()=>{clearInterval(y),clearInterval(T)}},[]);const Lr=y=>{er(T=>({...T,[y]:!T[y]}))},Qe=k.useCallback(async(y,T,_)=>{var B;try{const[ie,be,Me,kn]=await Promise.all([Ue.getUnits(y),Ue.getMachines(y),Ue.getTaskCatalog(y),Ue.getAlerts(y)]),Ke=be.machines||[],on=Ke.filter(Wt=>Number(Wt.unit_id)===Number(T));g(ie.units||[]),O(Ke),b(Me.tasks||[]),xe(kn.alerts||[]);const sn=_&&on.some(Wt=>Wt.id===Number(_))?_:((B=on[0])==null?void 0:B.id)||null;if(sn){const[Wt,En]=await Promise.all([Ue.getMachineDiagnostics(y,sn),Ue.getMachineMessages(y,sn).catch(()=>({messages:[]}))]);we(Wt),L(En.messages||[])}else we(null),L([])}catch(ie){if((ie==null?void 0:ie.status)===401){nn("Sua sessão expirou. Faça login novamente.");return}throw ie}},[nn]);k.useEffect(()=>{t.token&&Ue.getAgentVersionInfo().then(y=>Z(y)).catch(()=>{})},[t.token]),k.useEffect(()=>{if(!t.token)return;const y=t.token,T=o1(y,{onConnect:()=>Se(!0),onDisconnect:()=>Se(!1),onMachineUpdated:_=>{const B=Number(Vt.current),ie=Number(_.unit_id),be=B>0&&ie===B;O(Me=>Me.some(Ke=>Ke.id===_.id)?Me.map(Ke=>Ke.id===_.id?_:Ke):[...Me,_]),we(Me=>!Me||!Me.machine?Me:Me.machine.id===_.id?be?{...Me,machine:_}:null:Me),Ue.getUnits(y).then(Me=>g(Me.units||[])).catch(()=>{})},onMachineDeleted:({id:_})=>{O(B=>B.filter(ie=>ie.id!==Number(_))),we(B=>{var ie;return((ie=B==null?void 0:B.machine)==null?void 0:ie.id)===Number(_)?null:B}),Ue.getUnits(y).then(B=>g(B.units||[])).catch(()=>{})},onAlertTriggered:_=>{xe(B=>[_,...B.filter(ie=>ie.id!==_.id).slice(0,99)])},onTaskUpdated:_=>{_&&_e({event:_,nonce:Date.now()});const B=rt.current;_&&_.machine_id&&we(ie=>{var Ke;if(!ie||Number((Ke=ie.machine)==null?void 0:Ke.id)!==Number(_.machine_id))return ie;const be=ie.tasks||[],kn=be.some(on=>on.task_id===_.task_id)?be.map(on=>on.task_id===_.task_id?_:on):[_,...be];return{...ie,tasks:kn}}),_!=null&&_.machine_id&&Number(_.machine_id)===Number(B)&&Ue.getMachineDiagnostics(y,_.machine_id).then(ie=>{Number(rt.current)===Number(_.machine_id)&&we(ie)}).catch(()=>{})},onAgentMessage:_=>{if(!_||!_.machine_id)return;const B=Number(_.machine_id);K({event:_,nonce:Date.now()}),O(be=>be.map(Me=>Number(Me.id)!==B?Me:_.direction==="CLIENT_TO_SERVER"?{...Me,pending_messages_count:Math.max(0,Number(Me.pending_messages_count||0))+1,last_client_message_at:_.created_at||new Date().toISOString(),last_client_message_id:_.id||Me.last_client_message_id||null}:_.direction==="SERVER_TO_CLIENT"?{...Me,pending_messages_count:0}:Me)),Ue.getUnits(y).then(be=>g(be.units||[])).catch(()=>{});const ie=Number(rt.current);!ie||B!==ie||L(be=>_.id!==void 0&&be.some(Me=>Me.id===_.id)?be:[...be,_])},onAgentMessagesAck:_=>{if(!_||!_.machine_id)return;const B=Number(_.machine_id);q({event:_,nonce:Date.now()}),O(ie=>ie.map(be=>Number(be.id)===B?{...be,pending_messages_count:0}:be)),Ue.getUnits(y).then(ie=>g(ie.units||[])).catch(()=>{})},onAgentMessagesDelivered:_=>{if(!_||!_.machine_id)return;const B=Number(_.machine_id);if(j({event:_,nonce:Date.now()}),Number(rt.current)===B&&Array.isArray(_.message_ids)){const ie=new Set(_.message_ids.map(be=>Number(be)));L(be=>be.map(Me=>ie.has(Number(Me.id))?{...Me,delivered_to_agent:1}:Me))}},onUnitsUpdated:_=>{Array.isArray(_==null?void 0:_.units)&&g(_.units)},onAuditCreated:_=>{_&&_.id&&V(_)}});return()=>{T.close()}},[t.token]),k.useEffect(()=>{if(!t.token)return;Qe(t.token,x,ke).catch(()=>{});const y=setInterval(()=>{Qe(t.token,x,ke).catch(()=>{})},12e3);return()=>clearInterval(y)},[t.token,x,ke,Qe]),k.useEffect(()=>{h.length>0&&!h.some(y=>y.id===Number(x))&&(z(h[0].id),Re(null),le(null),we(null))},[h,x]);const Ct=k.useMemo(()=>M.filter(y=>Number(y.unit_id)===Number(x)),[M,x]),Ce=h.find(y=>y.id===Number(x))||h[0],mn=k.useMemo(()=>Oo((Ce==null?void 0:Ce.sectors)||[]),[Ce==null?void 0:Ce.sectors]),U=mn.length>1,oe=k.useRef(Ce);oe.current=Ce,k.useEffect(()=>{je(mn.length>1?"ALL":mn[0]||1)},[Ce==null?void 0:Ce.id,mn.length]);const ye=k.useCallback(y=>{var B;if(!(y!=null&&y.sector_id))return;const T=((B=oe.current)==null?void 0:B.sectors)||[];if(Oo(T).length<=1)return;const _=T.find(ie=>Number(ie.id)===Number(y.sector_id));_&&je(Bn(_))},[]),Pe=Ct.find(y=>y.id===Number(ke))||Ct[0]||null,Je=k.useMemo(()=>((Ce==null?void 0:Ce.sectors)||[]).find(y=>y.id===Number(Ne))||null,[Ce,Ne]),xt=k.useMemo(()=>{const y=A.filter(_=>_.status!=="RESOLVED").length,T=M.filter(_=>ou(_,ot).isInactive24h?!A.some(ie=>Number(ie.machine_id)===Number(_.id)&&ie.metric_name==="INACTIVITY_24H"&&ie.status!=="RESOLVED"):!1).length;return y+T},[A,M,ot]),yt=k.useMemo(()=>M.reduce((y,T)=>y+Math.max(0,Number(T.pending_messages_count||0)),0),[M]);k.useEffect(()=>{document.title=yt>0?`(${yt}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[yt]);const Nt=Vn,He=k.useMemo(()=>Ry(Ct,Nt),[Ct,Nt]),Xe=k.useMemo(()=>{let y=Ct;if(Et!=="ALL"&&(y=y.filter(_=>$y(_,Et,Nt))),!gt.trim())return y;const T=gt.toLowerCase();return y.filter(_=>String(_.hostname||"").toLowerCase().includes(T)||String(_.ip_address||"").toLowerCase().includes(T)||String(_.sector_name||"").toLowerCase().includes(T))},[Ct,Et,Nt,gt]),Wn=h.reduce((y,T)=>{var _,B,ie,be,Me;return{total:y.total+(((_=T.summary)==null?void 0:_.total)||0),NORMAL:y.NORMAL+(((B=T.summary)==null?void 0:B.NORMAL)||0),WARNING:y.WARNING+(((ie=T.summary)==null?void 0:ie.WARNING)||0),CRITICAL:y.CRITICAL+(((be=T.summary)==null?void 0:be.CRITICAL)||0),OFFLINE:y.OFFLINE+(((Me=T.summary)==null?void 0:Me.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function wn(y){const T=await Ue.dispatchAuthorizedTask(t.token,y);return await Qe(t.token,x,y.machineId),T}async function zr(y,T){return(await Ue.getApprovedPrinters(t.token,y,T)).printers||[]}async function Gn(y){const T=await Ue.refreshMachineTelemetryNow(t.token,y);return await Qe(t.token,x,y),T}async function Ka(y){const T=await Ue.updateMachineAgent(t.token,y);return await Qe(t.token,x,y),T}async function ri(){p(y=>({...y,busy:!0,resultMsg:""}));try{const y=await Ue.updateAllAgents(t.token);await Qe(t.token,x,ke),p({open:!0,busy:!1,resultMsg:y.message||"Ordem de atualização enviada para todas as máquinas."})}catch(y){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${y.message}`})}}async function oi(y,T){const _=await Ue.sendMachineMessage(t.token,y,T);return await Qe(t.token,x,y),_}async function Jo(y,{unitId:T,sectorId:_}){const B=await Ue.updateMachineLocation(t.token,y,{unitId:T,sectorId:_}),ie=F==="MAP"?Number(T):x;return F==="MAP"&&z(Number(T)),await Qe(t.token,ie,y),B}async function Zo(y,T){const _=await Ue.revokeMachine(t.token,y,T,T?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Qe(t.token,x,ke),_}function es(y){if(!y)return;const T=h.find(_=>Number(_.id)===Number(y.unit_id));if(y.unit_id&&z(Number(y.unit_id)),T&&Oo(T.sectors||[]).length>1){const _=(T.sectors||[]).find(B=>Number(B.id)===Number(y.sector_id));_&&setTimeout(()=>je(Bn(_)),0)}le(Number(y.id)),Re(null),se("FOCUS"),te("MAP")}function Qa(y){y&&(z(Number(y.id)),ft(Wo(y)),le(null),Re(null),Bt("ALL"),we(null),se("ISO"),te("MAP"))}function at(y,T){!y||!T||(z(Number(y.id)),ft(Wo(y)),le(Number(T.id)),I({machineId:Number(T.id),nonce:Date.now()}),te("MESSAGES"))}const Xa=k.useCallback(y=>{y&&(le(y.id),ye(y),mt.current!=="FIRST_PERSON"&&(Re(null),se("FOCUS")))},[ye]),ts=k.useCallback(y=>{y&&(le(y.id),ye(y),mt.current!=="FIRST_PERSON"&&(Re(null),se("FOCUS")),Qt({tab:"CHAT",nonce:Date.now()}))},[ye]),si=k.useCallback(y=>{var T;y&&(Oo(((T=oe.current)==null?void 0:T.sectors)||[]).length>1&&je(Bn(y)),Re(Number(y.id)),se("SECTOR"))},[]),pr=k.useCallback(y=>{var T;y!=null&&y.id&&(Re(Number(y.id)),Oo(((T=oe.current)==null?void 0:T.sectors)||[]).length>1&&je(Bn(y))),St(_=>_+1),se("FIRST_PERSON")},[]),so=k.useCallback(()=>{Re(null),se("ISO")},[]),ii=k.useCallback(()=>{mt.current!=="FREE"&&mt.current!=="FIRST_PERSON"&&se("FREE")},[]);k.useEffect(()=>{if(F!=="MAP"||ae!=="FIRST_PERSON")return;const y=T=>{var B;if(T.key!=="Escape")return;const _=(((B=document.activeElement)==null?void 0:B.tagName)||"").toUpperCase();_==="INPUT"||_==="TEXTAREA"||_==="SELECT"||en.open||d.open||(T.preventDefault(),so())};return window.addEventListener("keydown",y),()=>window.removeEventListener("keydown",y)},[F,ae,en.open,d.open,so]);async function io(y){await Ue.deleteMachine(t.token,y),le(null),await Qe(t.token,x,null)}async function Sn(y){var B;const T=await Ue.createUnit(t.token,y);Array.isArray(T.units)&&g(T.units);const _=((B=T.unit)==null?void 0:B.id)||x;if(T.unit&&jt!=="ALL"){const ie=Wo(T.unit);ie!==jt&&ft(ie)}return z(_),le(null),Re(null),we(null),se("ISO"),await Qe(t.token,_,null),T}async function Ja(y,T){const _=await Ue.updateUnit(t.token,y,T);return Array.isArray(_.units)&&g(_.units),await Qe(t.token,x,ke),_}const[rn,ai]=k.useState(!1),li=k.useMemo(()=>{const y=(Ce==null?void 0:Ce.sectors)||[];if(y.length<2)return{hasWarning:!1,reason:""};const T=Oo(y);for(const _ of T){const B=y.filter(be=>Bn(be)===_),ie=dm(B,_);if(ie.hasLayoutWarning)return{hasWarning:!0,reason:ie.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Ce]);async function Za(y){const T=await Ue.applyCorporateTemplate(t.token,y);return Array.isArray(T.units)&&g(T.units),je("ALL"),Re(null),se("ISO"),await Qe(t.token,Number(y),null),T}async function Or(y,T=null){ai(!0);try{const _=await Ue.reorganizeUnitLayout(t.token,y,{floorLevel:T});return Array.isArray(_.units)&&g(_.units),Re(null),ae==="FIRST_PERSON"&&se("ISO"),await Qe(t.token,Number(y),ke),_}finally{ai(!1)}}async function ao(y,T){var be;const _=await Ue.deleteUnit(t.token,y,T),B=Array.isArray(_.units)?_.units:[];g(B);const ie=_.target_unit_id||((be=B[0])==null?void 0:be.id)||1;return z(ie),le(null),Re(null),we(null),se("ISO"),await Qe(t.token,ie,null),_}async function Pr(y,T){var B;const _=await Ue.createSector(t.token,y,T);return Array.isArray(_.units)&&g(_.units),(B=_.sector)!=null&&B.id&&(Re(_.sector.id),se("SECTOR")),await Qe(t.token,x,ke),_}async function lo(y,T){const _=await Ue.updateSector(t.token,y,T);return Array.isArray(_.units)&&g(_.units),await Qe(t.token,x,ke),_}async function el(y,T){const _=await Ue.deleteSector(t.token,y,T);return Array.isArray(_.units)&&g(_.units),Number(Ne)===Number(y)&&(Re(null),se("ISO")),await Qe(t.token,x,ke),_}return t.checking?s.jsxs(Ra,{theme:fe,children:[s.jsx(Ta,{}),s.jsx(ju,{children:"Validando sessão Pulso RMM..."})]}):!t.token||!t.user?s.jsxs(Ra,{theme:fe,children:[s.jsx(Ta,{}),s.jsx(V1,{onAuthenticated:qe,sessionNotice:a})]}):s.jsxs(Ra,{theme:fe,children:[s.jsx(Ta,{}),F==="MAP"&&s.jsx(k.Suspense,{fallback:s.jsx(ju,{children:"Carregando Gêmeo Digital 3D..."}),children:s.jsx(lb,{activeUnit:Ce,machines:Ct,selectedMachine:Pe,selectedSector:Je,activeFloor:de,activeFilter:Et,nowTimestamp:Nt,cameraMode:ae,fpEntryNonce:ze,qualityMode:kt,sceneLayers:Pt,onUserOrbit:ii,onSelectMachine:Xa,onOpenMachineChat:ts,onSelectSector:si,onEnterSector:pr,onExitToOverview:so})}),s.jsxs(xb,{children:[s.jsxs(yb,{children:[s.jsxs(Sb,{children:[s.jsx(bu,{size:26}),s.jsxs("div",{className:"brand-copy",children:[s.jsx("span",{className:"brand-title",children:"Pulso RMM"}),s.jsxs("span",{className:"brand-status",children:[s.jsx(uh,{$color:Y?fe.colors.status.NORMAL:fe.colors.status.WARNING}),s.jsx("span",{children:Y?"Tempo real ativo":"Reconectando"})]})]})]}),s.jsx(Jr,{"aria-hidden":"true"}),s.jsxs(bb,{"aria-label":"Módulos do Pulso RMM",children:[s.jsxs(Po,{type:"button",$active:F==="NETWORK","aria-current":F==="NETWORK"?"page":void 0,onClick:()=>te("NETWORK"),children:[s.jsx(sm,{size:13}),s.jsx("span",{children:"Rede"})]}),s.jsxs(Po,{type:"button",$active:F==="MAP","aria-current":F==="MAP"?"page":void 0,onClick:()=>te("MAP"),children:[s.jsx(b1,{size:13}),s.jsx("span",{children:"Mapa"})]}),s.jsxs(Po,{type:"button",$active:F==="MESSAGES","aria-current":F==="MESSAGES"?"page":void 0,onClick:()=>te("MESSAGES"),"data-testid":"nav-messages-tab",children:[s.jsx(Gs,{size:13}),s.jsx("span",{children:"Mensagens"}),yt>0&&s.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:yt})]}),s.jsxs(Po,{type:"button",$active:F==="INVENTORY","aria-current":F==="INVENTORY"?"page":void 0,onClick:()=>te("INVENTORY"),children:[s.jsx(v1,{size:13}),s.jsx("span",{children:"Inventário"})]}),s.jsxs(Po,{type:"button",$active:F==="MONITORING","aria-current":F==="MONITORING"?"page":void 0,onClick:()=>te("MONITORING"),children:[s.jsx(w1,{size:13}),s.jsx("span",{children:"Monitoramento"}),xt>0&&s.jsx("span",{className:"m-badge",children:xt})]}),s.jsxs(Po,{type:"button",$active:F==="SETTINGS","aria-current":F==="SETTINGS"?"page":void 0,onClick:()=>te("SETTINGS"),children:[s.jsx(S1,{size:13}),s.jsx("span",{children:"Configurações"})]})]}),F==="MAP"?s.jsxs(s.Fragment,{children:[s.jsx(Jr,{"aria-hidden":"true"}),s.jsxs(kb,{"aria-label":"Unidades de Saúde",children:[s.jsx(Gy,{units:h,selectedUnitId:x,neighborhoodFilter:jt,onNeighborhoodFilterChange:ft,onSelectUnit:y=>{z(y),le(null),Re(null),Bt("ALL"),we(null),se("ISO")}}),pt&&s.jsxs(Eb,{children:[s.jsx(Ea,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>hn("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:s.jsx(zp,{size:14})}),Ce&&s.jsx(Ea,{type:"button",$iconOnly:!0,onClick:()=>hn("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:s.jsx(Op,{size:14})})]})]})]}):s.jsx("div",{style:{flex:1}}),s.jsxs(jb,{children:[s.jsxs(Ea,{type:"button",onClick:H,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[s.jsx(s1,{size:14}),s.jsx("span",{className:"hide-compact",children:"Agente"})]}),((ns=t.user)==null?void 0:ns.role)==="ADMIN_N2"&&s.jsxs(Ea,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[s.jsx(rm,{size:14}),s.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),s.jsx(Jr,{"aria-hidden":"true"}),s.jsxs(Cb,{title:t.user.email,children:[s.jsx("span",{className:"u-avatar",children:gb(t.user.name)}),s.jsxs("div",{className:"u-meta",children:[s.jsx("span",{className:"u-name",children:fm(t.user.name)}),s.jsx("span",{className:"u-role",children:mb[t.user.role]||t.user.role})]}),s.jsx(Ds,{type:"button",$danger:!0,onClick:()=>nn(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:s.jsx(i1,{size:14})})]})]})]}),F==="MAP"?s.jsxs(Nb,{children:[s.jsxs(_b,{children:[s.jsx(Tb,{children:X?s.jsxs(s.Fragment,{children:[s.jsx("span",{style:{fontFamily:fe.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:fe.colors.textSecondary,padding:"0 8px"},children:`3D · ${ae}`}),s.jsxs(vn,{type:"button",onClick:()=>Ht(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[s.jsx(Pa,{size:14}),s.jsx("span",{children:"Visualização"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(vn,{type:"button",$active:ae==="ISO",onClick:()=>{Re(null),se("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),s.jsx(vn,{type:"button",$active:ae==="TOP",onClick:()=>se("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),s.jsxs(vn,{type:"button",$active:ae==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(ae==="FIRST_PERSON")so();else{const y=Je||((Ce==null?void 0:Ce.sectors)||[]).find(T=>Number(T.id)===Number(Pe==null?void 0:Pe.sector_id))||((Ce==null?void 0:Ce.sectors)||[])[0]||null;pr(y)}},title:ae==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[s.jsx(Dp,{size:13}),s.jsx("span",{children:ae==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),s.jsx(vn,{type:"button",$active:ae==="FOCUS",onClick:()=>se("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),s.jsx(vn,{type:"button",$active:ae==="ORBIT",onClick:()=>se(y=>y==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),U&&s.jsxs(s.Fragment,{children:[s.jsx(Jr,{"aria-hidden":"true"}),s.jsxs(vn,{type:"button","data-floor-btn":"ALL",$active:de==="ALL",onClick:()=>{je("ALL"),Re(null),(ae==="FIRST_PERSON"||ae==="SECTOR")&&se("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",mn.length,")"]}),mn.map(y=>s.jsxs(vn,{type:"button","data-floor-btn":String(y),$active:Number(de)===y,onClick:()=>{je(y),Re(null),(ae==="FIRST_PERSON"||ae==="SECTOR")&&se("ISO")},title:`Exibir ${y}º andar em corte aberto`,children:[y,"º Andar"]},`fl-btn-${y}`))]}),s.jsx(Jr,{"aria-hidden":"true"}),s.jsxs(vn,{type:"button",$active:Pt.furniture,onClick:()=>Lr("furniture"),title:"Alternar mobiliário 3D",children:[s.jsx(u1,{size:13}),s.jsx("span",{children:"Mobiliário"})]}),s.jsxs(vn,{type:"button",$active:Pt.labels,onClick:()=>Lr("labels"),title:"Alternar rótulos das estações",children:[s.jsx(d1,{size:13}),s.jsx("span",{children:"Rótulos"})]}),s.jsxs(vn,{type:"button","data-quality-toggle":"true",$active:kt==="HIGH",onClick:()=>{Rt(y=>{const T=y==="HIGH"?"BALANCED":y==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",T)}catch{}return T})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[s.jsx(im,{size:13}),s.jsx("span",{children:kt==="HIGH"?"Realista":kt==="BALANCED"?"Equilibrado":"Fluido"})]}),((uo=t.user)==null?void 0:uo.role)==="ADMIN_N2"&&Ce&&li.hasWarning&&s.jsxs(s.Fragment,{children:[s.jsx(Jr,{"aria-hidden":"true"}),s.jsxs(vn,{type:"button","data-reorganize-layout":"true",disabled:rn,onClick:()=>Or(Ce.id),title:`${li.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[s.jsx(ei,{size:13}),s.jsx("span",{children:rn?"Organizando...":"Organizar corredores"})]})]}),s.jsx(Jr,{"aria-hidden":"true"}),s.jsx(vn,{type:"button",onClick:()=>Ht(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:s.jsx(Pa,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!X||Et!=="ALL")&&s.jsxs(Ib,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[Iy.filter(y=>y.id!=="IDLE"||He.supportsIdleCount>0||He.idle>0).map(y=>{const T={ALL:He.total,ONLINE:He.online,WARNING:He.warning,CRITICAL:He.critical,OFFLINE:He.offline,OFFLINE_24H:He.offline24h,IDLE:He.idle,MESSAGES:He.withMessages},_={ALL:{dot:fe.colors.textSecondary,tone:fe.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:ut.NORMAL.accent,tone:ut.NORMAL.text,bg:ut.NORMAL.pillBg},WARNING:{dot:ut.WARNING.accent,tone:ut.WARNING.text,bg:ut.WARNING.pillBg},CRITICAL:{dot:ut.CRITICAL.accent,tone:ut.CRITICAL.text,bg:ut.CRITICAL.pillBg},OFFLINE:{dot:ut.OFFLINE.accent,tone:ut.OFFLINE.text,bg:ut.OFFLINE.pillBg},OFFLINE_24H:{dot:ut.OFFLINE_24H.accent,tone:ut.OFFLINE_24H.text,bg:ut.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:qs,tone:qs,bg:"rgba(15, 118, 110, 0.12)"}},B=_[y.id]||_.ALL,ie=T[y.id]??0,be=Et===y.id;return s.jsxs($b,{type:"button","data-map-filter":y.id,$active:be,$zero:ie===0&&y.id!=="ALL",$dot:B.dot,$tone:B.tone,$activeBg:B.bg,"aria-pressed":be,onClick:()=>Bt(Me=>Me===y.id&&y.id!=="ALL"?"ALL":y.id),children:[y.id==="MESSAGES"?s.jsx(Gs,{size:11}):y.id==="OFFLINE_24H"?s.jsx(Vo,{size:11}):y.id==="IDLE"?s.jsx(Fp,{size:11}):y.id==="CRITICAL"?s.jsx(k1,{size:11}):s.jsx("span",{className:"f-dot"}),s.jsx("span",{children:y.label}),s.jsx("span",{className:"f-cnt",children:ie})]},y.id)}),Et!=="ALL"&&s.jsxs(ru,{type:"button",onClick:()=>Bt("ALL"),title:"Limpar filtro e voltar à visão geral",children:[s.jsx(Pp,{size:11}),s.jsx("span",{children:"Limpar"})]})]})]}),s.jsxs(Ab,{children:[(()=>{const T=[...Ct.map(B=>({machine:B,info:ou(B,ot)})).filter(({info:B})=>B.isInactive24h).filter(({machine:B})=>!A.some(ie=>Number(ie.machine_id)===Number(B.id)&&ie.metric_name==="INACTIVITY_24H"&&ie.status!=="RESOLVED")).map(({machine:B,info:ie})=>({id:`live-inact-${B.id}`,machine_id:B.id,hostname:B.hostname,unit_name:B.unit_name||(Ce==null?void 0:Ce.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:ie.mode==="OFFLINE"?`Sem comunicação há ${Fo(ie.seconds)} (>24h).`:`Ligado sem interação há ${Fo(ie.seconds)} (>24h).`})),...A],_=T.filter(B=>B.status!=="RESOLVED").length;return Ut?s.jsxs(Mb,{type:"button",onClick:()=>Ot(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[s.jsx(f1,{size:15}),s.jsx("span",{children:"Painel"}),_>0&&s.jsx("span",{className:"alert-pill",children:_})]}):s.jsxs(Lb,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[s.jsxs(tu,{children:[s.jsxs(nu,{children:[s.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),s.jsxs("div",{className:"sec-actions",children:[s.jsxs("span",{className:"sec-meta",title:`Total global: ${Wn.total} PCs`,children:[He.total," PCs"]}),s.jsx(Ds,{type:"button",onClick:()=>Ot(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:s.jsx(Uu,{size:14})})]})]}),s.jsxs(zb,{children:[s.jsxs(ja,{$color:fe.colors.status.NORMAL,children:[s.jsx("span",{className:"num",children:He.online}),s.jsx("span",{className:"lbl",children:"Online"})]}),s.jsxs(ja,{$color:fe.colors.status.WARNING,children:[s.jsx("span",{className:"num",children:He.warning}),s.jsx("span",{className:"lbl",children:"Atenção"})]}),s.jsxs(ja,{$color:fe.colors.status.CRITICAL,children:[s.jsx("span",{className:"num",children:He.critical}),s.jsx("span",{className:"lbl",children:"Crítico"})]}),s.jsxs(ja,{$color:fe.colors.status.OFFLINE,children:[s.jsx("span",{className:"num",children:He.offline}),s.jsx("span",{className:"lbl",children:"Offline"})]})]}),(He.offline24h>0||He.totalPendingMessages>0||He.idle>0)&&s.jsxs(Rb,{children:[He.offline24h>0&&s.jsxs(eu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>Bt(B=>B==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[s.jsx(Vo,{size:11}),s.jsxs("span",{children:["Offline >24h: ",s.jsx("strong",{children:He.offline24h})]})]}),He.totalPendingMessages>0&&s.jsxs(eu,{type:"button",$color:qs,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>Bt(B=>B==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[s.jsx(Gs,{size:11}),s.jsxs("span",{children:["Mensagens: ",s.jsx("strong",{children:He.totalPendingMessages})]})]}),He.idle>0&&s.jsxs(eu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>Bt(B=>B==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[s.jsx(Fp,{size:11}),s.jsxs("span",{children:["Ociosos: ",s.jsx("strong",{children:He.idle})]})]})]})]}),s.jsxs(tu,{children:[s.jsxs(nu,{children:[s.jsxs("span",{className:"sec-title",children:["Setores",s.jsxs("span",{className:"sec-meta",children:["(",((Ce==null?void 0:Ce.sectors)||[]).length,")"]})]}),s.jsxs("div",{className:"sec-actions",children:[Ne&&s.jsxs(ru,{type:"button",onClick:()=>{Re(null),se("ISO")},title:"Voltar para a visão geral da maquete",children:[s.jsx(Pp,{size:12}),s.jsx("span",{children:"Geral"})]}),pt&&Ce&&s.jsxs(ru,{type:"button",onClick:()=>hn("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[s.jsx(zp,{size:12}),s.jsx("span",{children:"Setor"})]})]})]}),((Ce==null?void 0:Ce.sectors)||[]).length===0?s.jsxs(dh,{children:["Nenhum setor cadastrado."," ",pt&&'Use "+ Setor" para adicionar uma sala.']}):s.jsx(Ob,{children:(U?mn:[null]).map(B=>{const ie=B===null?(Ce==null?void 0:Ce.sectors)||[]:((Ce==null?void 0:Ce.sectors)||[]).filter(be=>Bn(be)===B);return s.jsxs(zt.Fragment,{children:[B!==null&&s.jsxs("button",{type:"button",onClick:()=>{je(B),Re(null),se("ISO")},style:{border:"none",background:Number(de)===B?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(de)===B?fe.colors.brandPrimary:fe.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:B>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[s.jsx("span",{children:B===1?"1º Andar (Térreo)":`${B}º Andar`}),s.jsxs("span",{children:[ie.length," salas"]})]}),ie.map(be=>{const Me=Ct.filter(Ke=>Number(Ke.sector_id)===Number(be.id)),kn=Ne===be.id;return s.jsxs(Pb,{$selected:kn,onClick:()=>{kn?(Re(null),se("ISO")):(U&&je(Bn(be)),Re(be.id),se("SECTOR"))},title:`Filtrar e aproximar no setor ${me(be.name)}`,children:[s.jsxs("div",{className:"s-info",children:[s.jsx("div",{className:"s-name",children:me(be.name)}),s.jsx("div",{className:"s-code",children:be.code})]}),s.jsxs("div",{className:"s-right",children:[s.jsx("span",{className:"s-count",children:Me.length}),s.jsxs("div",{className:"s-controls",children:[s.jsx(Ds,{type:"button",title:`Entrar em ${me(be.name)} (1ª pessoa)`,"aria-label":`Entrar em ${me(be.name)} em primeira pessoa`,onClick:Ke=>{Ke.stopPropagation(),pr(be)},children:s.jsx(Dp,{size:13})}),pt&&s.jsxs(s.Fragment,{children:[s.jsx(Ds,{type:"button",title:`Editar setor ${me(be.name)}`,"aria-label":`Editar setor ${me(be.name)}`,onClick:Ke=>{Ke.stopPropagation(),hn("EDIT_SECTOR",be)},children:s.jsx(Op,{size:13})}),s.jsx(Ds,{type:"button",$danger:!0,title:`Excluir setor ${me(be.name)}`,"aria-label":`Excluir setor ${me(be.name)}`,onClick:Ke=>{Ke.stopPropagation(),hn("DELETE_SECTOR",be)},children:s.jsx(vu,{size:13})})]})]})]})]},be.id)})]},`rail-fl-${B??"all"}`)})})]}),s.jsxs(tu,{children:[s.jsxs(nu,{children:[s.jsx("span",{className:"sec-title",children:"Alertas recentes"}),s.jsxs("span",{className:"sec-meta",children:[_," ",_===1?"ativo":"ativos"]})]}),T.length===0?s.jsx(dh,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):T.slice(0,5).map(B=>s.jsxs(Fb,{type:"button",$severity:B.severity,$clickable:!!B.machine_id,onClick:()=>{B.machine_id&&(le(Number(B.machine_id)),se("FOCUS"))},title:B.machine_id?"Clique para focar esta estação":void 0,children:[s.jsxs("div",{className:"a-top",children:[s.jsx("span",{children:me(B.hostname||`PC #${B.machine_id}`)}),s.jsx("span",{className:"a-tag",children:B.metric_name==="INACTIVITY_24H"&&B.status!=="RESOLVED"?"Inativo >24h":B.status||B.severity})]}),s.jsx("div",{className:"a-msg",children:me(B.message)}),s.jsxs("div",{className:"a-meta",children:[me(B.unit_name||""),B.external_ticket_id?` · #${B.external_ticket_id}`:""]})]},B.id||B.incident_key))]})]})})(),s.jsx(Ny,{diagnostics:Te,units:h,chatMessages:C,taskCatalog:D,currentUser:t.user||{name:"Operador",role:"VIEWER"},requestedTab:Ye,onDispatchTask:wn,onLoadPrinters:zr,onRefreshTelemetryNow:Gn,onUpdateMachineAgent:Ka,onSendMessage:oi,onUpdateLocation:Jo,onDeleteMachine:io,onFocusCamera:()=>se("FOCUS")})]}),s.jsxs(Db,{children:[s.jsxs(Bb,{type:"button",$collapsed:Tt,onClick:()=>it(y=>!y),"aria-expanded":!Tt,"aria-controls":"rmm-bottom-dock","aria-label":Tt?"Expandir lista de computadores":"Recolher lista de computadores",children:[s.jsx("span",{className:"arrow","aria-hidden":"true",children:s.jsx(Pa,{size:13})}),s.jsx("span",{children:Tt?`${Ct.length} ${Ct.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),s.jsxs(Hb,{id:"rmm-bottom-dock",$collapsed:Tt,"aria-hidden":Tt,children:[s.jsxs(Ub,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"dock-title",children:me((Ce==null?void 0:Ce.name)||"Unidade")}),s.jsxs("div",{className:"dock-sub",children:[Xe.length," de ",Ct.length," estações"]})]}),s.jsxs("div",{className:"search-wrap",children:[s.jsx("span",{className:"search-icon",children:s.jsx(om,{size:13})}),s.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:gt,onChange:y=>pn(y.target.value)})]})]}),Xe.length===0&&s.jsxs("div",{style:{fontSize:"0.78rem",color:fe.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[s.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),s.jsx("button",{type:"button",onClick:H,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:fe.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),Xe.map(y=>{const T=fe.colors.status[y.health_status]||fe.colors.status.NORMAL,_=(Pe==null?void 0:Pe.id)===y.id,B=Math.min(100,Math.max(0,Number(y.cpu_usage_pct||0))),ie=Math.min(100,Math.max(0,Number(y.ram_usage_pct||0))),be=Math.min(100,Math.max(0,Number(y.disk_usage_pct||0))),Me=Math.max(0,Math.floor(Number(y.idle_seconds||0))),kn=Ou(y.agent_version,"2.3.0"),Ke=ou(y,ot),on=y.last_seen_at?Math.max(0,Math.floor((ot-new Date(y.last_seen_at).getTime())/1e3)):0,sn=Ke.isInactive24h?`Inativo >24h (${Fo(Ke.seconds)})`:y.health_status==="OFFLINE"?`Desligado há ${Fo(on)}`:kn?`Ativo (${y.agent_version||"2.2.0"})`:Me<180?`Em uso (${Fo(Me)})`:`Ocioso há ${Fo(Me)}`,Wt=Ke.isInactive24h?fe.colors.status.CRITICAL:y.health_status==="OFFLINE"?fe.colors.status.OFFLINE:Me<180?fe.colors.status.NORMAL:fe.colors.status.WARNING,En=y.health_status==="NORMAL"?"Online":y.health_status==="WARNING"?"Atenção":y.health_status==="CRITICAL"?"Crítico":"Offline";return s.jsxs(Vb,{type:"button",$selected:_,$inact:Ke.isInactive24h,$prnOk:!!y.spooler_running,onClick:()=>{le(y.id),ye(y),se("FOCUS")},children:[s.jsxs("div",{className:"n-top",children:[s.jsxs("span",{className:"n-sector",children:[s.jsx(uh,{$color:T}),y.sector_code]}),s.jsx("span",{children:En})]}),s.jsxs("div",{className:"n-host",children:[s.jsx("span",{children:y.hostname}),s.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(y.pending_messages_count||0)>0&&s.jsxs("span",{title:`${y.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:qs,fontSize:"0.64rem",fontWeight:700},children:[s.jsx(Gs,{size:10}),y.pending_messages_count]}),s.jsx("span",{className:"n-prn",title:y.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:s.jsx(Uo,{size:13})})]})]}),s.jsxs("div",{className:"n-metrics",children:["CPU ",B.toFixed(0),"% · RAM ",ie.toFixed(0),"% · ",y.ip_address]}),s.jsxs("div",{className:"n-activity",style:{color:Wt},children:[Ke.isInactive24h&&s.jsx(ei,{size:12}),s.jsx("span",{children:sn})]}),s.jsxs("div",{className:"n-bars",children:[s.jsx("div",{className:"bar-track",title:`CPU: ${B.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${B}%`,background:fe.colors.status.NORMAL}})}),s.jsx("div",{className:"bar-track",title:`RAM: ${ie.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${ie}%`,background:fe.colors.brandPrimaryLight}})}),s.jsx("div",{className:"bar-track",title:`Disco: ${be.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${be}%`,background:fe.colors.status.OFFLINE}})})]})]},y.id)})]})]})]}):s.jsx(vb,{$lockScroll:F==="MESSAGES",children:s.jsxs(k.Suspense,{fallback:s.jsx(wb,{children:"Carregando módulo..."}),children:[F==="NETWORK"&&s.jsx(pb,{units:h,allMachines:M,nowTimestamp:ot,socketConnected:Y,onOpenUnitInMap:Qa,onOpenMachineChatInMap:at,onRefreshFleet:()=>Qe(t.token,x,ke)}),F==="MESSAGES"&&s.jsx(hb,{token:t.token,currentUser:t.user,units:h,allMachines:M,alerts:A,nowTimestamp:ot,targetMachineRequest:S,latestMessageEvent:re,latestAckEvent:ce,latestDeliveredEvent:ee,latestTaskEvent:Le,onOpenMachineInMap:es,onRefreshUnits:()=>Ue.getUnits(t.token).then(y=>g(y.units||[])).catch(()=>{})}),F==="INVENTORY"&&s.jsx(ub,{token:t.token,units:h,allMachines:M,currentUser:t.user,latestAgentVersion:(ne==null?void 0:ne.latest_version)||"2.7.0-native-exe",onOpenMachineInMap:es,onUpdateLocation:Jo,onRevokeMachine:Zo,onRefreshFleet:()=>Qe(t.token,x,ke)}),F==="MONITORING"&&s.jsx(db,{token:t.token,units:h,allMachines:M,alerts:A,currentUser:t.user,latestAuditEvent:P,onOpenMachineInMap:es,onRefreshFleet:()=>Qe(t.token,x,ke)}),F==="SETTINGS"&&s.jsx(fb,{token:t.token,currentUser:t.user,allMachines:M,agentInfo:ne,onDownloadAgent:H,onRevokeMachine:Zo})]})})]}),s.jsx(sb,{isOpen:en.isOpen,initialMode:en.mode,units:h,activeUnit:Ce,targetSector:en.targetSector,machines:Ct,onClose:oo,onCreateUnit:Sn,onUpdateUnit:Ja,onDeleteUnit:ao,onCreateSector:Pr,onUpdateSector:lo,onDeleteSector:el,onApplyCorporateTemplate:((hr=t.user)==null?void 0:hr.role)==="ADMIN_N2"?Za:null,onReorganizeUnitLayout:((ui=t.user)==null?void 0:ui.role)==="ADMIN_N2"?Or:null,defaultFloorLevel:de!=="ALL"?Number(de):1}),d.open&&s.jsx(Wb,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:s.jsxs(Gb,{onClick:y=>y.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsx("h3",{children:"Confirmar atualização global de agentes"}),s.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",s.jsxs("strong",{children:[Wn.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&s.jsx("div",{className:"modal-result",children:d.resultMsg}),s.jsxs("div",{className:"modal-actions",children:[s.jsx(Yb,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&s.jsx(qb,{type:"button",disabled:d.busy,onClick:ri,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}e0.createRoot(document.getElementById("root")).render(s.jsx(zt.StrictMode,{children:s.jsx(Kb,{})}));export{p1 as $,to as A,Ou as B,Su as C,lm as D,s1 as E,ab as F,ev as G,u1 as H,Fp as I,om as J,Xn as K,pa as L,qs as M,Bo as N,ku as O,Op as P,m1 as Q,zt as R,uv as S,Zb as T,Ws as U,Ue as V,ib as W,Sa as X,Jb as Y,Xb as Z,h1 as _,fv as a,zp as a0,vu as a1,Ry as a2,bu as a3,ut as a4,sv as a5,Uu as a6,ov as a7,rv as a8,wu as a9,nv as aa,iv as ab,av as ac,lv as ad,fe as ae,b1 as af,cv as ag,E1 as ah,c1 as ai,Qc as aj,sm as ak,Uo as al,x1 as am,im as an,Gs as b,dv as c,am as d,k1 as e,me as f,$ as g,ei as h,Vo as i,s as j,Eu as k,tv as l,Oo as m,Bn as n,dm as o,cm as p,hv as q,k as r,Dp as s,Pp as t,pv as u,$y as v,e0 as w,Nu as x,Wg as y,Wo as z};
