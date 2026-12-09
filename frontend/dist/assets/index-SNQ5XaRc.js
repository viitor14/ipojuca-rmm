const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-D3Q4MvIr.js","assets/assetLoader-wsw7jP_3.js","assets/ModelShowcase-CWcKSJtM.js"])))=>i.map(i=>d[i]);
(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const f of d)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function i(d){const f={};return d.integrity&&(f.integrity=d.integrity),d.referrerPolicy&&(f.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?f.credentials="include":d.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function l(d){if(d.ep)return;d.ep=!0;const f=i(d);fetch(d.href,f)}})();function d0(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Zc={exports:{}},xi={},eu={exports:{}},Ue={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nf;function p0(){if(Nf)return Ue;Nf=1;var e=Symbol.for("react.element"),r=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),h=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),b=Symbol.for("react.suspense"),O=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),B=Symbol.iterator;function U(v){return v===null||typeof v!="object"?null:(v=B&&v[B]||v["@@iterator"],typeof v=="function"?v:null)}var ne={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},re=Object.assign,oe={};function L(v,z,Se){this.props=v,this.context=z,this.refs=oe,this.updater=Se||ne}L.prototype.isReactComponent={},L.prototype.setState=function(v,z){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,z,"setState")},L.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function V(){}V.prototype=L.prototype;function _(v,z,Se){this.props=v,this.context=z,this.refs=oe,this.updater=Se||ne}var I=_.prototype=new V;I.constructor=_,re(I,L.prototype),I.isPureReactComponent=!0;var le=Array.isArray,Y=Object.prototype.hasOwnProperty,X={current:null},ee={key:!0,ref:!0,__self:!0,__source:!0};function Z(v,z,Se){var ce,Re={},he=null,de=null;if(z!=null)for(ce in z.ref!==void 0&&(de=z.ref),z.key!==void 0&&(he=""+z.key),z)Y.call(z,ce)&&!ee.hasOwnProperty(ce)&&(Re[ce]=z[ce]);var ye=arguments.length-2;if(ye===1)Re.children=Se;else if(1<ye){for(var me=Array(ye),C=0;C<ye;C++)me[C]=arguments[C+2];Re.children=me}if(v&&v.defaultProps)for(ce in ye=v.defaultProps,ye)Re[ce]===void 0&&(Re[ce]=ye[ce]);return{$$typeof:e,type:v,key:he,ref:de,props:Re,_owner:X.current}}function m(v,z){return{$$typeof:e,type:v.type,key:z,ref:v.ref,props:v.props,_owner:v._owner}}function Te(v){return typeof v=="object"&&v!==null&&v.$$typeof===e}function Ce(v){var z={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(Se){return z[Se]})}var be=/\/+/g;function G(v,z){return typeof v=="object"&&v!==null&&v.key!=null?Ce(""+v.key):z.toString(36)}function se(v,z,Se,ce,Re){var he=typeof v;(he==="undefined"||he==="boolean")&&(v=null);var de=!1;if(v===null)de=!0;else switch(he){case"string":case"number":de=!0;break;case"object":switch(v.$$typeof){case e:case r:de=!0}}if(de)return de=v,Re=Re(de),v=ce===""?"."+G(de,0):ce,le(Re)?(Se="",v!=null&&(Se=v.replace(be,"$&/")+"/"),se(Re,z,Se,"",function(C){return C})):Re!=null&&(Te(Re)&&(Re=m(Re,Se+(!Re.key||de&&de.key===Re.key?"":(""+Re.key).replace(be,"$&/")+"/")+v)),z.push(Re)),1;if(de=0,ce=ce===""?".":ce+":",le(v))for(var ye=0;ye<v.length;ye++){he=v[ye];var me=ce+G(he,ye);de+=se(he,z,Se,me,Re)}else if(me=U(v),typeof me=="function")for(v=me.call(v),ye=0;!(he=v.next()).done;)he=he.value,me=ce+G(he,ye++),de+=se(he,z,Se,me,Re);else if(he==="object")throw z=String(v),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.");return de}function Ae(v,z,Se){if(v==null)return v;var ce=[],Re=0;return se(v,ce,"","",function(he){return z.call(Se,he,Re++)}),ce}function Fe(v){if(v._status===-1){var z=v._result;z=z(),z.then(function(Se){(v._status===0||v._status===-1)&&(v._status=1,v._result=Se)},function(Se){(v._status===0||v._status===-1)&&(v._status=2,v._result=Se)}),v._status===-1&&(v._status=0,v._result=z)}if(v._status===1)return v._result.default;throw v._result}var _e={current:null},A={transition:null},D={ReactCurrentDispatcher:_e,ReactCurrentBatchConfig:A,ReactCurrentOwner:X};function M(){throw Error("act(...) is not supported in production builds of React.")}return Ue.Children={map:Ae,forEach:function(v,z,Se){Ae(v,function(){z.apply(this,arguments)},Se)},count:function(v){var z=0;return Ae(v,function(){z++}),z},toArray:function(v){return Ae(v,function(z){return z})||[]},only:function(v){if(!Te(v))throw Error("React.Children.only expected to receive a single React element child.");return v}},Ue.Component=L,Ue.Fragment=i,Ue.Profiler=d,Ue.PureComponent=_,Ue.StrictMode=l,Ue.Suspense=b,Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=D,Ue.act=M,Ue.cloneElement=function(v,z,Se){if(v==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+v+".");var ce=re({},v.props),Re=v.key,he=v.ref,de=v._owner;if(z!=null){if(z.ref!==void 0&&(he=z.ref,de=X.current),z.key!==void 0&&(Re=""+z.key),v.type&&v.type.defaultProps)var ye=v.type.defaultProps;for(me in z)Y.call(z,me)&&!ee.hasOwnProperty(me)&&(ce[me]=z[me]===void 0&&ye!==void 0?ye[me]:z[me])}var me=arguments.length-2;if(me===1)ce.children=Se;else if(1<me){ye=Array(me);for(var C=0;C<me;C++)ye[C]=arguments[C+2];ce.children=ye}return{$$typeof:e,type:v.type,key:Re,ref:he,props:ce,_owner:de}},Ue.createContext=function(v){return v={$$typeof:h,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},v.Provider={$$typeof:f,_context:v},v.Consumer=v},Ue.createElement=Z,Ue.createFactory=function(v){var z=Z.bind(null,v);return z.type=v,z},Ue.createRef=function(){return{current:null}},Ue.forwardRef=function(v){return{$$typeof:y,render:v}},Ue.isValidElement=Te,Ue.lazy=function(v){return{$$typeof:T,_payload:{_status:-1,_result:v},_init:Fe}},Ue.memo=function(v,z){return{$$typeof:O,type:v,compare:z===void 0?null:z}},Ue.startTransition=function(v){var z=A.transition;A.transition={};try{v()}finally{A.transition=z}},Ue.unstable_act=M,Ue.useCallback=function(v,z){return _e.current.useCallback(v,z)},Ue.useContext=function(v){return _e.current.useContext(v)},Ue.useDebugValue=function(){},Ue.useDeferredValue=function(v){return _e.current.useDeferredValue(v)},Ue.useEffect=function(v,z){return _e.current.useEffect(v,z)},Ue.useId=function(){return _e.current.useId()},Ue.useImperativeHandle=function(v,z,Se){return _e.current.useImperativeHandle(v,z,Se)},Ue.useInsertionEffect=function(v,z){return _e.current.useInsertionEffect(v,z)},Ue.useLayoutEffect=function(v,z){return _e.current.useLayoutEffect(v,z)},Ue.useMemo=function(v,z){return _e.current.useMemo(v,z)},Ue.useReducer=function(v,z,Se){return _e.current.useReducer(v,z,Se)},Ue.useRef=function(v){return _e.current.useRef(v)},Ue.useState=function(v){return _e.current.useState(v)},Ue.useSyncExternalStore=function(v,z,Se){return _e.current.useSyncExternalStore(v,z,Se)},Ue.useTransition=function(){return _e.current.useTransition()},Ue.version="18.3.1",Ue}var _f;function qu(){return _f||(_f=1,eu.exports=p0()),eu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ef;function f0(){if(Ef)return xi;Ef=1;var e=qu(),r=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function h(y,b,O){var T,B={},U=null,ne=null;O!==void 0&&(U=""+O),b.key!==void 0&&(U=""+b.key),b.ref!==void 0&&(ne=b.ref);for(T in b)l.call(b,T)&&!f.hasOwnProperty(T)&&(B[T]=b[T]);if(y&&y.defaultProps)for(T in b=y.defaultProps,b)B[T]===void 0&&(B[T]=b[T]);return{$$typeof:r,type:y,key:U,ref:ne,props:B,_owner:d.current}}return xi.Fragment=i,xi.jsx=h,xi.jsxs=h,xi}var Cf;function h0(){return Cf||(Cf=1,Zc.exports=f0()),Zc.exports}var s=h0(),j=qu();const Qt=d0(j);var Fa={},tu={exports:{}},Nn={},nu={exports:{}},ru={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $f;function m0(){return $f||($f=1,(function(e){function r(A,D){var M=A.length;A.push(D);e:for(;0<M;){var v=M-1>>>1,z=A[v];if(0<d(z,D))A[v]=D,A[M]=z,M=v;else break e}}function i(A){return A.length===0?null:A[0]}function l(A){if(A.length===0)return null;var D=A[0],M=A.pop();if(M!==D){A[0]=M;e:for(var v=0,z=A.length,Se=z>>>1;v<Se;){var ce=2*(v+1)-1,Re=A[ce],he=ce+1,de=A[he];if(0>d(Re,M))he<z&&0>d(de,Re)?(A[v]=de,A[he]=M,v=he):(A[v]=Re,A[ce]=M,v=ce);else if(he<z&&0>d(de,M))A[v]=de,A[he]=M,v=he;else break e}}return D}function d(A,D){var M=A.sortIndex-D.sortIndex;return M!==0?M:A.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;e.unstable_now=function(){return f.now()}}else{var h=Date,y=h.now();e.unstable_now=function(){return h.now()-y}}var b=[],O=[],T=1,B=null,U=3,ne=!1,re=!1,oe=!1,L=typeof setTimeout=="function"?setTimeout:null,V=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(A){for(var D=i(O);D!==null;){if(D.callback===null)l(O);else if(D.startTime<=A)l(O),D.sortIndex=D.expirationTime,r(b,D);else break;D=i(O)}}function le(A){if(oe=!1,I(A),!re)if(i(b)!==null)re=!0,Fe(Y);else{var D=i(O);D!==null&&_e(le,D.startTime-A)}}function Y(A,D){re=!1,oe&&(oe=!1,V(Z),Z=-1),ne=!0;var M=U;try{for(I(D),B=i(b);B!==null&&(!(B.expirationTime>D)||A&&!Ce());){var v=B.callback;if(typeof v=="function"){B.callback=null,U=B.priorityLevel;var z=v(B.expirationTime<=D);D=e.unstable_now(),typeof z=="function"?B.callback=z:B===i(b)&&l(b),I(D)}else l(b);B=i(b)}if(B!==null)var Se=!0;else{var ce=i(O);ce!==null&&_e(le,ce.startTime-D),Se=!1}return Se}finally{B=null,U=M,ne=!1}}var X=!1,ee=null,Z=-1,m=5,Te=-1;function Ce(){return!(e.unstable_now()-Te<m)}function be(){if(ee!==null){var A=e.unstable_now();Te=A;var D=!0;try{D=ee(!0,A)}finally{D?G():(X=!1,ee=null)}}else X=!1}var G;if(typeof _=="function")G=function(){_(be)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,Ae=se.port2;se.port1.onmessage=be,G=function(){Ae.postMessage(null)}}else G=function(){L(be,0)};function Fe(A){ee=A,X||(X=!0,G())}function _e(A,D){Z=L(function(){A(e.unstable_now())},D)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_continueExecution=function(){re||ne||(re=!0,Fe(Y))},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):m=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return U},e.unstable_getFirstCallbackNode=function(){return i(b)},e.unstable_next=function(A){switch(U){case 1:case 2:case 3:var D=3;break;default:D=U}var M=U;U=D;try{return A()}finally{U=M}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(A,D){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var M=U;U=A;try{return D()}finally{U=M}},e.unstable_scheduleCallback=function(A,D,M){var v=e.unstable_now();switch(typeof M=="object"&&M!==null?(M=M.delay,M=typeof M=="number"&&0<M?v+M:v):M=v,A){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=M+z,A={id:T++,callback:D,priorityLevel:A,startTime:M,expirationTime:z,sortIndex:-1},M>v?(A.sortIndex=M,r(O,A),i(b)===null&&A===i(O)&&(oe?(V(Z),Z=-1):oe=!0,_e(le,M-v))):(A.sortIndex=z,r(b,A),re||ne||(re=!0,Fe(Y))),A},e.unstable_shouldYield=Ce,e.unstable_wrapCallback=function(A){var D=U;return function(){var M=U;U=D;try{return A.apply(this,arguments)}finally{U=M}}}})(ru)),ru}var If;function g0(){return If||(If=1,nu.exports=m0()),nu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rf;function x0(){if(Rf)return Nn;Rf=1;var e=qu(),r=g0();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function f(t,n){h(t,n),h(t+"Capture",n)}function h(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var y=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),b=Object.prototype.hasOwnProperty,O=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,T={},B={};function U(t){return b.call(B,t)?!0:b.call(T,t)?!1:O.test(t)?B[t]=!0:(T[t]=!0,!1)}function ne(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function re(t,n,o,a){if(n===null||typeof n>"u"||ne(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function oe(t,n,o,a,c,u,p){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=p}var L={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){L[t]=new oe(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];L[n]=new oe(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){L[t]=new oe(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){L[t]=new oe(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){L[t]=new oe(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){L[t]=new oe(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){L[t]=new oe(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){L[t]=new oe(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){L[t]=new oe(t,5,!1,t.toLowerCase(),null,!1,!1)});var V=/[\-:]([a-z])/g;function _(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(V,_);L[n]=new oe(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(V,_);L[n]=new oe(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(V,_);L[n]=new oe(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){L[t]=new oe(t,1,!1,t.toLowerCase(),null,!1,!1)}),L.xlinkHref=new oe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){L[t]=new oe(t,1,!1,t.toLowerCase(),null,!0,!0)});function I(t,n,o,a){var c=L.hasOwnProperty(n)?L[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(re(n,o,c,a)&&(o=null),a||c===null?U(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var le=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Y=Symbol.for("react.element"),X=Symbol.for("react.portal"),ee=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),Te=Symbol.for("react.provider"),Ce=Symbol.for("react.context"),be=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),Ae=Symbol.for("react.memo"),Fe=Symbol.for("react.lazy"),_e=Symbol.for("react.offscreen"),A=Symbol.iterator;function D(t){return t===null||typeof t!="object"?null:(t=A&&t[A]||t["@@iterator"],typeof t=="function"?t:null)}var M=Object.assign,v;function z(t){if(v===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);v=n&&n[1]||""}return`
`+v+t}var Se=!1;function ce(t,n){if(!t||Se)return"";Se=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(P){var a=P}Reflect.construct(t,[],n)}else{try{n.call()}catch(P){a=P}t.call(n.prototype)}else{try{throw Error()}catch(P){a=P}t()}}catch(P){if(P&&a&&typeof P.stack=="string"){for(var c=P.stack.split(`
`),u=a.stack.split(`
`),p=c.length-1,g=u.length-1;1<=p&&0<=g&&c[p]!==u[g];)g--;for(;1<=p&&0<=g;p--,g--)if(c[p]!==u[g]){if(p!==1||g!==1)do if(p--,g--,0>g||c[p]!==u[g]){var w=`
`+c[p].replace(" at new "," at ");return t.displayName&&w.includes("<anonymous>")&&(w=w.replace("<anonymous>",t.displayName)),w}while(1<=p&&0<=g);break}}}finally{Se=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?z(t):""}function Re(t){switch(t.tag){case 5:return z(t.type);case 16:return z("Lazy");case 13:return z("Suspense");case 19:return z("SuspenseList");case 0:case 2:case 15:return t=ce(t.type,!1),t;case 11:return t=ce(t.type.render,!1),t;case 1:return t=ce(t.type,!0),t;default:return""}}function he(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ee:return"Fragment";case X:return"Portal";case m:return"Profiler";case Z:return"StrictMode";case G:return"Suspense";case se:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ce:return(t.displayName||"Context")+".Consumer";case Te:return(t._context.displayName||"Context")+".Provider";case be:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ae:return n=t.displayName||null,n!==null?n:he(t.type)||"Memo";case Fe:n=t._payload,t=t._init;try{return he(t(n))}catch{}}return null}function de(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return he(n);case 8:return n===Z?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ye(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function me(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function C(t){var n=me(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,u=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(p){a=""+p,u.call(this,p)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function We(t){t._valueTracker||(t._valueTracker=C(t))}function Ye(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=me(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function nt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function vt(t,n){var o=n.checked;return M({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function mt(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=ye(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Ze(t,n){n=n.checked,n!=null&&I(t,"checked",n,!1)}function Xn(t,n){Ze(t,n);var o=ye(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?Xt(t,n.type,o):n.hasOwnProperty("defaultValue")&&Xt(t,n.type,ye(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function rt(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function Xt(t,n,o){(n!=="number"||nt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var zt=Array.isArray;function Lt(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+ye(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function gt(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return M({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function gn(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(zt(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:ye(o)}}function un(t,n){var o=ye(n.value),a=ye(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function pr(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function Ve(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function It(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?Ve(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ot,St=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(Ot=Ot||document.createElement("div"),Ot.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Ot.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function jt(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var kt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Jn=["Webkit","ms","Moz","O"];Object.keys(kt).forEach(function(t){Jn.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),kt[n]=kt[t]})});function Pn(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||kt.hasOwnProperty(t)&&kt[t]?(""+n).trim():n+"px"}function fr(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=Pn(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var _n=M({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function En(t,n){if(n){if(_n[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function st(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hr=null;function Mn(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var q=null,Xe=null,Nt=null;function ft(t){if(t=ni(t)){if(typeof q!="function")throw Error(i(280));var n=t.stateNode;n&&(n=ea(n),q(t.stateNode,t.type,n))}}function mr(t){Xe?Nt?Nt.push(t):Nt=[t]:Xe=t}function te(){if(Xe){var t=Xe,n=Nt;if(Nt=Xe=null,ft(t),n)for(t=0;t<n.length;t++)ft(n[t])}}function ws(t,n){return t(n)}function gr(){}var Ss=!1;function xn(t,n,o){if(Ss)return t(n,o);Ss=!0;try{return ws(t,n,o)}finally{Ss=!1,(Xe!==null||Nt!==null)&&(gr(),te())}}function Rt(t,n){var o=t.stateNode;if(o===null)return null;var a=ea(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var Cn=!1;if(y)try{var yn={};Object.defineProperty(yn,"passive",{get:function(){Cn=!0}}),window.addEventListener("test",yn,yn),window.removeEventListener("test",yn,yn)}catch{Cn=!1}function xr(t,n,o,a,c,u,p,g,w){var P=Array.prototype.slice.call(arguments,3);try{n.apply(o,P)}catch(Q){this.onError(Q)}}var _t=!1,zn=null,Zn=!1,dn=null,js={onError:function(t){_t=!0,zn=t}};function ks(t,n,o,a,c,u,p,g,w){_t=!1,zn=null,xr.apply(js,arguments)}function Ho(t,n,o,a,c,u,p,g,w){if(ks.apply(this,arguments),_t){if(_t){var P=zn;_t=!1,zn=null}else throw Error(i(198));Zn||(Zn=!0,dn=P)}}function nn(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function Zs(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function er(t){if(nn(t)!==t)throw Error(i(188))}function yr(t){var n=t.alternate;if(!n){if(n=nn(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===o)return er(c),t;if(u===a)return er(c),n;u=u.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=u;else{for(var p=!1,g=c.child;g;){if(g===o){p=!0,o=c,a=u;break}if(g===a){p=!0,a=c,o=u;break}g=g.sibling}if(!p){for(g=u.child;g;){if(g===o){p=!0,o=u,a=c;break}if(g===a){p=!0,a=u,o=c;break}g=g.sibling}if(!p)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function br(t){return t=yr(t),t!==null?qr(t):null}function qr(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=qr(t);if(n!==null)return n;t=t.sibling}return null}var eo=r.unstable_scheduleCallback,$r=r.unstable_cancelCallback,Ln=r.unstable_shouldYield,Uo=r.unstable_requestPaint,ot=r.unstable_now,et=r.unstable_getCurrentPriorityLevel,At=r.unstable_ImmediatePriority,Ns=r.unstable_UserBlockingPriority,$e=r.unstable_NormalPriority,On=r.unstable_LowPriority,Ir=r.unstable_IdlePriority,Fn=null,Ft=null;function Dn(t){if(Ft&&typeof Ft.onCommitFiberRoot=="function")try{Ft.onCommitFiberRoot(Fn,t,void 0,(t.current.flags&128)===128)}catch{}}var Jt=Math.clz32?Math.clz32:E,_s=Math.log,vr=Math.LN2;function E(t){return t>>>=0,t===0?32:31-(_s(t)/vr|0)|0}var H=64,fe=4194304;function Ee(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function He(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,p=o&268435455;if(p!==0){var g=p&~c;g!==0?a=Ee(g):(u&=p,u!==0&&(a=Ee(u)))}else p=o&~c,p!==0?a=Ee(p):u!==0&&(a=Ee(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-Jt(n),c=1<<o,a|=t[o],n&=~c;return a}function Zt(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rn(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var p=31-Jt(u),g=1<<p,w=c[p];w===-1?((g&o)===0||(g&a)!==0)&&(c[p]=Zt(g,n)):w<=n&&(t.expiredLanes|=g),u&=~g}}function Ut(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function at(){var t=H;return H<<=1,(H&4194240)===0&&(H=64),t}function Ge(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function Et(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-Jt(n),t[n]=o}function Wt(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-Jt(o),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~u}}function lt(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-Jt(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var De=0;function Es(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Cs,Yr,$s,ct,Ct,Kr=!1,Rr=[],bn=null,Bn=null,$n=null,Qr=new Map,Xr=new Map,wr=[],Hi="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ui(t,n){switch(t){case"focusin":case"focusout":bn=null;break;case"dragenter":case"dragleave":Bn=null;break;case"mouseover":case"mouseout":$n=null;break;case"pointerover":case"pointerout":Qr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xr.delete(n.pointerId)}}function Is(t,n,o,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=ni(n),n!==null&&Yr(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function El(t,n,o,a,c){switch(n){case"focusin":return bn=Is(bn,t,n,o,a,c),!0;case"dragenter":return Bn=Is(Bn,t,n,o,a,c),!0;case"mouseover":return $n=Is($n,t,n,o,a,c),!0;case"pointerover":var u=c.pointerId;return Qr.set(u,Is(Qr.get(u)||null,t,n,o,a,c)),!0;case"gotpointercapture":return u=c.pointerId,Xr.set(u,Is(Xr.get(u)||null,t,n,o,a,c)),!0}return!1}function Wi(t){var n=Ts(t.target);if(n!==null){var o=nn(n);if(o!==null){if(n=o.tag,n===13){if(n=Zs(o),n!==null){t.blockedOn=n,Ct(t.priority,function(){$s(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Rs(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=ve(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);hr=a,o.target.dispatchEvent(a),hr=null}else return n=ni(o),n!==null&&Yr(n),t.blockedOn=o,!1;n.shift()}return!0}function Wo(t,n,o){Rs(t)&&o.delete(n)}function Vi(){Kr=!1,bn!==null&&Rs(bn)&&(bn=null),Bn!==null&&Rs(Bn)&&(Bn=null),$n!==null&&Rs($n)&&($n=null),Qr.forEach(Wo),Xr.forEach(Wo)}function Jr(t,n){t.blockedOn===n&&(t.blockedOn=null,Kr||(Kr=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Vi)))}function Zr(t){function n(c){return Jr(c,t)}if(0<Rr.length){Jr(Rr[0],t);for(var o=1;o<Rr.length;o++){var a=Rr[o];a.blockedOn===t&&(a.blockedOn=null)}}for(bn!==null&&Jr(bn,t),Bn!==null&&Jr(Bn,t),$n!==null&&Jr($n,t),Qr.forEach(n),Xr.forEach(n),o=0;o<wr.length;o++)a=wr[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<wr.length&&(o=wr[0],o.blockedOn===null);)Wi(o),o.blockedOn===null&&wr.shift()}var Ar=le.ReactCurrentBatchConfig,x=!0;function W(t,n,o,a){var c=De,u=Ar.transition;Ar.transition=null;try{De=1,F(t,n,o,a)}finally{De=c,Ar.transition=u}}function S(t,n,o,a){var c=De,u=Ar.transition;Ar.transition=null;try{De=4,F(t,n,o,a)}finally{De=c,Ar.transition=u}}function F(t,n,o,a){if(x){var c=ve(t,n,o,a);if(c===null)Ul(t,n,a,ae,o),Ui(t,a);else if(El(c,t,n,o,a))a.stopPropagation();else if(Ui(t,a),n&4&&-1<Hi.indexOf(t)){for(;c!==null;){var u=ni(c);if(u!==null&&Cs(u),u=ve(t,n,o,a),u===null&&Ul(t,n,a,ae,o),u===c)break;c=u}c!==null&&a.stopPropagation()}else Ul(t,n,a,null,o)}}var ae=null;function ve(t,n,o,a){if(ae=null,t=Mn(a),t=Ts(t),t!==null)if(n=nn(t),n===null)t=null;else if(o=n.tag,o===13){if(t=Zs(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return ae=t,null}function ze(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(et()){case At:return 1;case Ns:return 4;case $e:case On:return 16;case Ir:return 536870912;default:return 16}default:return 16}}var Vt=null,tt=null,sn=null;function As(){if(sn)return sn;var t,n=tt,o=n.length,a,c="value"in Vt?Vt.value:Vt.textContent,u=c.length;for(t=0;t<o&&n[t]===c[t];t++);var p=o-t;for(a=1;a<=p&&n[o-a]===c[u-a];a++);return sn=c.slice(t,1<a?1-a:void 0)}function Tr(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Sr(){return!0}function tr(){return!1}function Gt(t){function n(o,a,c,u,p){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=p,this.currentTarget=null;for(var g in t)t.hasOwnProperty(g)&&(o=t[g],this[g]=o?o(u):u[g]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Sr:tr,this.isPropagationStopped=tr,this}return M(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Sr)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Sr)},persist:function(){},isPersistent:Sr}),n}var to={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cl=Gt(to),Vo=M({},to,{view:0,detail:0}),Om=Gt(Vo),$l,Il,Go,Gi=M({},Vo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Al,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Go&&(Go&&t.type==="mousemove"?($l=t.screenX-Go.screenX,Il=t.screenY-Go.screenY):Il=$l=0,Go=t),$l)},movementY:function(t){return"movementY"in t?t.movementY:Il}}),fd=Gt(Gi),Fm=M({},Gi,{dataTransfer:0}),Dm=Gt(Fm),Bm=M({},Vo,{relatedTarget:0}),Rl=Gt(Bm),Hm=M({},to,{animationName:0,elapsedTime:0,pseudoElement:0}),Um=Gt(Hm),Wm=M({},to,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Vm=Gt(Wm),Gm=M({},to,{data:0}),hd=Gt(Gm),qm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ym={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Km={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qm(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Km[t])?!!n[t]:!1}function Al(){return Qm}var Xm=M({},Vo,{key:function(t){if(t.key){var n=qm[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Tr(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ym[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Al,charCode:function(t){return t.type==="keypress"?Tr(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Tr(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Jm=Gt(Xm),Zm=M({},Gi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),md=Gt(Zm),eg=M({},Vo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Al}),tg=Gt(eg),ng=M({},to,{propertyName:0,elapsedTime:0,pseudoElement:0}),rg=Gt(ng),sg=M({},Gi,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),og=Gt(sg),ig=[9,13,27,32],Tl=y&&"CompositionEvent"in window,qo=null;y&&"documentMode"in document&&(qo=document.documentMode);var ag=y&&"TextEvent"in window&&!qo,gd=y&&(!Tl||qo&&8<qo&&11>=qo),xd=" ",yd=!1;function bd(t,n){switch(t){case"keyup":return ig.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function vd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var no=!1;function lg(t,n){switch(t){case"compositionend":return vd(n);case"keypress":return n.which!==32?null:(yd=!0,xd);case"textInput":return t=n.data,t===xd&&yd?null:t;default:return null}}function cg(t,n){if(no)return t==="compositionend"||!Tl&&bd(t,n)?(t=As(),sn=tt=Vt=null,no=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return gd&&n.locale!=="ko"?null:n.data;default:return null}}var ug={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!ug[t.type]:n==="textarea"}function Sd(t,n,o,a){mr(a),n=Xi(n,"onChange"),0<n.length&&(o=new Cl("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var Yo=null,Ko=null;function dg(t){Dd(t,0)}function qi(t){var n=ao(t);if(Ye(n))return t}function pg(t,n){if(t==="change")return n}var jd=!1;if(y){var Pl;if(y){var Ml="oninput"in document;if(!Ml){var kd=document.createElement("div");kd.setAttribute("oninput","return;"),Ml=typeof kd.oninput=="function"}Pl=Ml}else Pl=!1;jd=Pl&&(!document.documentMode||9<document.documentMode)}function Nd(){Yo&&(Yo.detachEvent("onpropertychange",_d),Ko=Yo=null)}function _d(t){if(t.propertyName==="value"&&qi(Ko)){var n=[];Sd(n,Ko,t,Mn(t)),xn(dg,n)}}function fg(t,n,o){t==="focusin"?(Nd(),Yo=n,Ko=o,Yo.attachEvent("onpropertychange",_d)):t==="focusout"&&Nd()}function hg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return qi(Ko)}function mg(t,n){if(t==="click")return qi(n)}function gg(t,n){if(t==="input"||t==="change")return qi(n)}function xg(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var nr=typeof Object.is=="function"?Object.is:xg;function Qo(t,n){if(nr(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!b.call(n,c)||!nr(t[c],n[c]))return!1}return!0}function Ed(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Cd(t,n){var o=Ed(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Ed(o)}}function $d(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?$d(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Id(){for(var t=window,n=nt();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=nt(t.document)}return n}function zl(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function yg(t){var n=Id(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&$d(o.ownerDocument.documentElement,o)){if(a!==null&&zl(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=Cd(o,u);var p=Cd(o,a);c&&p&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==p.node||t.focusOffset!==p.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(p.node,p.offset)):(n.setEnd(p.node,p.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var bg=y&&"documentMode"in document&&11>=document.documentMode,ro=null,Ll=null,Xo=null,Ol=!1;function Rd(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Ol||ro==null||ro!==nt(a)||(a=ro,"selectionStart"in a&&zl(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Xo&&Qo(Xo,a)||(Xo=a,a=Xi(Ll,"onSelect"),0<a.length&&(n=new Cl("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=ro)))}function Yi(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var so={animationend:Yi("Animation","AnimationEnd"),animationiteration:Yi("Animation","AnimationIteration"),animationstart:Yi("Animation","AnimationStart"),transitionend:Yi("Transition","TransitionEnd")},Fl={},Ad={};y&&(Ad=document.createElement("div").style,"AnimationEvent"in window||(delete so.animationend.animation,delete so.animationiteration.animation,delete so.animationstart.animation),"TransitionEvent"in window||delete so.transitionend.transition);function Ki(t){if(Fl[t])return Fl[t];if(!so[t])return t;var n=so[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in Ad)return Fl[t]=n[o];return t}var Td=Ki("animationend"),Pd=Ki("animationiteration"),Md=Ki("animationstart"),zd=Ki("transitionend"),Ld=new Map,Od="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function es(t,n){Ld.set(t,n),f(n,[t])}for(var Dl=0;Dl<Od.length;Dl++){var Bl=Od[Dl],vg=Bl.toLowerCase(),wg=Bl[0].toUpperCase()+Bl.slice(1);es(vg,"on"+wg)}es(Td,"onAnimationEnd"),es(Pd,"onAnimationIteration"),es(Md,"onAnimationStart"),es("dblclick","onDoubleClick"),es("focusin","onFocus"),es("focusout","onBlur"),es(zd,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Jo));function Fd(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,Ho(a,n,void 0,t),t.currentTarget=null}function Dd(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var p=a.length-1;0<=p;p--){var g=a[p],w=g.instance,P=g.currentTarget;if(g=g.listener,w!==u&&c.isPropagationStopped())break e;Fd(c,g,P),u=w}else for(p=0;p<a.length;p++){if(g=a[p],w=g.instance,P=g.currentTarget,g=g.listener,w!==u&&c.isPropagationStopped())break e;Fd(c,g,P),u=w}}}if(Zn)throw t=dn,Zn=!1,dn=null,t}function ut(t,n){var o=n[Kl];o===void 0&&(o=n[Kl]=new Set);var a=t+"__bubble";o.has(a)||(Bd(n,t,2,!1),o.add(a))}function Hl(t,n,o){var a=0;n&&(a|=4),Bd(o,t,a,n)}var Qi="_reactListening"+Math.random().toString(36).slice(2);function Zo(t){if(!t[Qi]){t[Qi]=!0,l.forEach(function(o){o!=="selectionchange"&&(Sg.has(o)||Hl(o,!1,t),Hl(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Qi]||(n[Qi]=!0,Hl("selectionchange",!1,n))}}function Bd(t,n,o,a){switch(ze(n)){case 1:var c=W;break;case 4:c=S;break;default:c=F}o=c.bind(null,n,o,t),c=void 0,!Cn||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function Ul(t,n,o,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var p=a.tag;if(p===3||p===4){var g=a.stateNode.containerInfo;if(g===c||g.nodeType===8&&g.parentNode===c)break;if(p===4)for(p=a.return;p!==null;){var w=p.tag;if((w===3||w===4)&&(w=p.stateNode.containerInfo,w===c||w.nodeType===8&&w.parentNode===c))return;p=p.return}for(;g!==null;){if(p=Ts(g),p===null)return;if(w=p.tag,w===5||w===6){a=u=p;continue e}g=g.parentNode}}a=a.return}xn(function(){var P=u,Q=Mn(o),J=[];e:{var K=Ld.get(t);if(K!==void 0){var xe=Cl,je=t;switch(t){case"keypress":if(Tr(o)===0)break e;case"keydown":case"keyup":xe=Jm;break;case"focusin":je="focus",xe=Rl;break;case"focusout":je="blur",xe=Rl;break;case"beforeblur":case"afterblur":xe=Rl;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":xe=fd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":xe=Dm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":xe=tg;break;case Td:case Pd:case Md:xe=Um;break;case zd:xe=rg;break;case"scroll":xe=Om;break;case"wheel":xe=og;break;case"copy":case"cut":case"paste":xe=Vm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":xe=md}var ke=(n&4)!==0,$t=!ke&&t==="scroll",$=ke?K!==null?K+"Capture":null:K;ke=[];for(var k=P,R;k!==null;){R=k;var ie=R.stateNode;if(R.tag===5&&ie!==null&&(R=ie,$!==null&&(ie=Rt(k,$),ie!=null&&ke.push(ei(k,ie,R)))),$t)break;k=k.return}0<ke.length&&(K=new xe(K,je,null,o,Q),J.push({event:K,listeners:ke}))}}if((n&7)===0){e:{if(K=t==="mouseover"||t==="pointerover",xe=t==="mouseout"||t==="pointerout",K&&o!==hr&&(je=o.relatedTarget||o.fromElement)&&(Ts(je)||je[Pr]))break e;if((xe||K)&&(K=Q.window===Q?Q:(K=Q.ownerDocument)?K.defaultView||K.parentWindow:window,xe?(je=o.relatedTarget||o.toElement,xe=P,je=je?Ts(je):null,je!==null&&($t=nn(je),je!==$t||je.tag!==5&&je.tag!==6)&&(je=null)):(xe=null,je=P),xe!==je)){if(ke=fd,ie="onMouseLeave",$="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(ke=md,ie="onPointerLeave",$="onPointerEnter",k="pointer"),$t=xe==null?K:ao(xe),R=je==null?K:ao(je),K=new ke(ie,k+"leave",xe,o,Q),K.target=$t,K.relatedTarget=R,ie=null,Ts(Q)===P&&(ke=new ke($,k+"enter",je,o,Q),ke.target=R,ke.relatedTarget=$t,ie=ke),$t=ie,xe&&je)t:{for(ke=xe,$=je,k=0,R=ke;R;R=oo(R))k++;for(R=0,ie=$;ie;ie=oo(ie))R++;for(;0<k-R;)ke=oo(ke),k--;for(;0<R-k;)$=oo($),R--;for(;k--;){if(ke===$||$!==null&&ke===$.alternate)break t;ke=oo(ke),$=oo($)}ke=null}else ke=null;xe!==null&&Hd(J,K,xe,ke,!1),je!==null&&$t!==null&&Hd(J,$t,je,ke,!0)}}e:{if(K=P?ao(P):window,xe=K.nodeName&&K.nodeName.toLowerCase(),xe==="select"||xe==="input"&&K.type==="file")var Ne=pg;else if(wd(K))if(jd)Ne=gg;else{Ne=hg;var Pe=fg}else(xe=K.nodeName)&&xe.toLowerCase()==="input"&&(K.type==="checkbox"||K.type==="radio")&&(Ne=mg);if(Ne&&(Ne=Ne(t,P))){Sd(J,Ne,o,Q);break e}Pe&&Pe(t,K,P),t==="focusout"&&(Pe=K._wrapperState)&&Pe.controlled&&K.type==="number"&&Xt(K,"number",K.value)}switch(Pe=P?ao(P):window,t){case"focusin":(wd(Pe)||Pe.contentEditable==="true")&&(ro=Pe,Ll=P,Xo=null);break;case"focusout":Xo=Ll=ro=null;break;case"mousedown":Ol=!0;break;case"contextmenu":case"mouseup":case"dragend":Ol=!1,Rd(J,o,Q);break;case"selectionchange":if(bg)break;case"keydown":case"keyup":Rd(J,o,Q)}var Me;if(Tl)e:{switch(t){case"compositionstart":var Oe="onCompositionStart";break e;case"compositionend":Oe="onCompositionEnd";break e;case"compositionupdate":Oe="onCompositionUpdate";break e}Oe=void 0}else no?bd(t,o)&&(Oe="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(Oe="onCompositionStart");Oe&&(gd&&o.locale!=="ko"&&(no||Oe!=="onCompositionStart"?Oe==="onCompositionEnd"&&no&&(Me=As()):(Vt=Q,tt="value"in Vt?Vt.value:Vt.textContent,no=!0)),Pe=Xi(P,Oe),0<Pe.length&&(Oe=new hd(Oe,t,null,o,Q),J.push({event:Oe,listeners:Pe}),Me?Oe.data=Me:(Me=vd(o),Me!==null&&(Oe.data=Me)))),(Me=ag?lg(t,o):cg(t,o))&&(P=Xi(P,"onBeforeInput"),0<P.length&&(Q=new hd("onBeforeInput","beforeinput",null,o,Q),J.push({event:Q,listeners:P}),Q.data=Me))}Dd(J,n)})}function ei(t,n,o){return{instance:t,listener:n,currentTarget:o}}function Xi(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=Rt(t,o),u!=null&&a.unshift(ei(t,u,c)),u=Rt(t,n),u!=null&&a.push(ei(t,u,c))),t=t.return}return a}function oo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Hd(t,n,o,a,c){for(var u=n._reactName,p=[];o!==null&&o!==a;){var g=o,w=g.alternate,P=g.stateNode;if(w!==null&&w===a)break;g.tag===5&&P!==null&&(g=P,c?(w=Rt(o,u),w!=null&&p.unshift(ei(o,w,g))):c||(w=Rt(o,u),w!=null&&p.push(ei(o,w,g)))),o=o.return}p.length!==0&&t.push({event:n,listeners:p})}var jg=/\r\n?/g,kg=/\u0000|\uFFFD/g;function Ud(t){return(typeof t=="string"?t:""+t).replace(jg,`
`).replace(kg,"")}function Ji(t,n,o){if(n=Ud(n),Ud(t)!==n&&o)throw Error(i(425))}function Zi(){}var Wl=null,Vl=null;function Gl(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ql=typeof setTimeout=="function"?setTimeout:void 0,Ng=typeof clearTimeout=="function"?clearTimeout:void 0,Wd=typeof Promise=="function"?Promise:void 0,_g=typeof queueMicrotask=="function"?queueMicrotask:typeof Wd<"u"?function(t){return Wd.resolve(null).then(t).catch(Eg)}:ql;function Eg(t){setTimeout(function(){throw t})}function Yl(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),Zr(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);Zr(n)}function ts(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function Vd(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var io=Math.random().toString(36).slice(2),jr="__reactFiber$"+io,ti="__reactProps$"+io,Pr="__reactContainer$"+io,Kl="__reactEvents$"+io,Cg="__reactListeners$"+io,$g="__reactHandles$"+io;function Ts(t){var n=t[jr];if(n)return n;for(var o=t.parentNode;o;){if(n=o[Pr]||o[jr]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=Vd(t);t!==null;){if(o=t[jr])return o;t=Vd(t)}return n}t=o,o=t.parentNode}return null}function ni(t){return t=t[jr]||t[Pr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ao(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function ea(t){return t[ti]||null}var Ql=[],lo=-1;function ns(t){return{current:t}}function dt(t){0>lo||(t.current=Ql[lo],Ql[lo]=null,lo--)}function it(t,n){lo++,Ql[lo]=t.current,t.current=n}var rs={},on=ns(rs),vn=ns(!1),Ps=rs;function co(t,n){var o=t.type.contextTypes;if(!o)return rs;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in o)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function wn(t){return t=t.childContextTypes,t!=null}function ta(){dt(vn),dt(on)}function Gd(t,n,o){if(on.current!==rs)throw Error(i(168));it(on,n),it(vn,o)}function qd(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,de(t)||"Unknown",c));return M({},o,a)}function na(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||rs,Ps=on.current,it(on,t),it(vn,vn.current),!0}function Yd(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=qd(t,n,Ps),a.__reactInternalMemoizedMergedChildContext=t,dt(vn),dt(on),it(on,t)):dt(vn),it(vn,o)}var Mr=null,ra=!1,Xl=!1;function Kd(t){Mr===null?Mr=[t]:Mr.push(t)}function Ig(t){ra=!0,Kd(t)}function ss(){if(!Xl&&Mr!==null){Xl=!0;var t=0,n=De;try{var o=Mr;for(De=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}Mr=null,ra=!1}catch(c){throw Mr!==null&&(Mr=Mr.slice(t+1)),eo(At,ss),c}finally{De=n,Xl=!1}}return null}var uo=[],po=0,sa=null,oa=0,Hn=[],Un=0,Ms=null,zr=1,Lr="";function zs(t,n){uo[po++]=oa,uo[po++]=sa,sa=t,oa=n}function Qd(t,n,o){Hn[Un++]=zr,Hn[Un++]=Lr,Hn[Un++]=Ms,Ms=t;var a=zr;t=Lr;var c=32-Jt(a)-1;a&=~(1<<c),o+=1;var u=32-Jt(n)+c;if(30<u){var p=c-c%5;u=(a&(1<<p)-1).toString(32),a>>=p,c-=p,zr=1<<32-Jt(n)+c|o<<c|a,Lr=u+t}else zr=1<<u|o<<c|a,Lr=t}function Jl(t){t.return!==null&&(zs(t,1),Qd(t,1,0))}function Zl(t){for(;t===sa;)sa=uo[--po],uo[po]=null,oa=uo[--po],uo[po]=null;for(;t===Ms;)Ms=Hn[--Un],Hn[Un]=null,Lr=Hn[--Un],Hn[Un]=null,zr=Hn[--Un],Hn[Un]=null}var In=null,Rn=null,ht=!1,rr=null;function Xd(t,n){var o=qn(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function Jd(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,In=t,Rn=ts(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,In=t,Rn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=Ms!==null?{id:zr,overflow:Lr}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=qn(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,In=t,Rn=null,!0):!1;default:return!1}}function ec(t){return(t.mode&1)!==0&&(t.flags&128)===0}function tc(t){if(ht){var n=Rn;if(n){var o=n;if(!Jd(t,n)){if(ec(t))throw Error(i(418));n=ts(o.nextSibling);var a=In;n&&Jd(t,n)?Xd(a,o):(t.flags=t.flags&-4097|2,ht=!1,In=t)}}else{if(ec(t))throw Error(i(418));t.flags=t.flags&-4097|2,ht=!1,In=t}}}function Zd(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;In=t}function ia(t){if(t!==In)return!1;if(!ht)return Zd(t),ht=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!Gl(t.type,t.memoizedProps)),n&&(n=Rn)){if(ec(t))throw ep(),Error(i(418));for(;n;)Xd(t,n),n=ts(n.nextSibling)}if(Zd(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){Rn=ts(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}Rn=null}}else Rn=In?ts(t.stateNode.nextSibling):null;return!0}function ep(){for(var t=Rn;t;)t=ts(t.nextSibling)}function fo(){Rn=In=null,ht=!1}function nc(t){rr===null?rr=[t]:rr.push(t)}var Rg=le.ReactCurrentBatchConfig;function ri(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(p){var g=c.refs;p===null?delete g[u]:g[u]=p},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function aa(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function tp(t){var n=t._init;return n(t._payload)}function np(t){function n($,k){if(t){var R=$.deletions;R===null?($.deletions=[k],$.flags|=16):R.push(k)}}function o($,k){if(!t)return null;for(;k!==null;)n($,k),k=k.sibling;return null}function a($,k){for($=new Map;k!==null;)k.key!==null?$.set(k.key,k):$.set(k.index,k),k=k.sibling;return $}function c($,k){return $=ps($,k),$.index=0,$.sibling=null,$}function u($,k,R){return $.index=R,t?(R=$.alternate,R!==null?(R=R.index,R<k?($.flags|=2,k):R):($.flags|=2,k)):($.flags|=1048576,k)}function p($){return t&&$.alternate===null&&($.flags|=2),$}function g($,k,R,ie){return k===null||k.tag!==6?(k=qc(R,$.mode,ie),k.return=$,k):(k=c(k,R),k.return=$,k)}function w($,k,R,ie){var Ne=R.type;return Ne===ee?Q($,k,R.props.children,ie,R.key):k!==null&&(k.elementType===Ne||typeof Ne=="object"&&Ne!==null&&Ne.$$typeof===Fe&&tp(Ne)===k.type)?(ie=c(k,R.props),ie.ref=ri($,k,R),ie.return=$,ie):(ie=Ra(R.type,R.key,R.props,null,$.mode,ie),ie.ref=ri($,k,R),ie.return=$,ie)}function P($,k,R,ie){return k===null||k.tag!==4||k.stateNode.containerInfo!==R.containerInfo||k.stateNode.implementation!==R.implementation?(k=Yc(R,$.mode,ie),k.return=$,k):(k=c(k,R.children||[]),k.return=$,k)}function Q($,k,R,ie,Ne){return k===null||k.tag!==7?(k=Ws(R,$.mode,ie,Ne),k.return=$,k):(k=c(k,R),k.return=$,k)}function J($,k,R){if(typeof k=="string"&&k!==""||typeof k=="number")return k=qc(""+k,$.mode,R),k.return=$,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case Y:return R=Ra(k.type,k.key,k.props,null,$.mode,R),R.ref=ri($,null,k),R.return=$,R;case X:return k=Yc(k,$.mode,R),k.return=$,k;case Fe:var ie=k._init;return J($,ie(k._payload),R)}if(zt(k)||D(k))return k=Ws(k,$.mode,R,null),k.return=$,k;aa($,k)}return null}function K($,k,R,ie){var Ne=k!==null?k.key:null;if(typeof R=="string"&&R!==""||typeof R=="number")return Ne!==null?null:g($,k,""+R,ie);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case Y:return R.key===Ne?w($,k,R,ie):null;case X:return R.key===Ne?P($,k,R,ie):null;case Fe:return Ne=R._init,K($,k,Ne(R._payload),ie)}if(zt(R)||D(R))return Ne!==null?null:Q($,k,R,ie,null);aa($,R)}return null}function xe($,k,R,ie,Ne){if(typeof ie=="string"&&ie!==""||typeof ie=="number")return $=$.get(R)||null,g(k,$,""+ie,Ne);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case Y:return $=$.get(ie.key===null?R:ie.key)||null,w(k,$,ie,Ne);case X:return $=$.get(ie.key===null?R:ie.key)||null,P(k,$,ie,Ne);case Fe:var Pe=ie._init;return xe($,k,R,Pe(ie._payload),Ne)}if(zt(ie)||D(ie))return $=$.get(R)||null,Q(k,$,ie,Ne,null);aa(k,ie)}return null}function je($,k,R,ie){for(var Ne=null,Pe=null,Me=k,Oe=k=0,Kt=null;Me!==null&&Oe<R.length;Oe++){Me.index>Oe?(Kt=Me,Me=null):Kt=Me.sibling;var Qe=K($,Me,R[Oe],ie);if(Qe===null){Me===null&&(Me=Kt);break}t&&Me&&Qe.alternate===null&&n($,Me),k=u(Qe,k,Oe),Pe===null?Ne=Qe:Pe.sibling=Qe,Pe=Qe,Me=Kt}if(Oe===R.length)return o($,Me),ht&&zs($,Oe),Ne;if(Me===null){for(;Oe<R.length;Oe++)Me=J($,R[Oe],ie),Me!==null&&(k=u(Me,k,Oe),Pe===null?Ne=Me:Pe.sibling=Me,Pe=Me);return ht&&zs($,Oe),Ne}for(Me=a($,Me);Oe<R.length;Oe++)Kt=xe(Me,$,Oe,R[Oe],ie),Kt!==null&&(t&&Kt.alternate!==null&&Me.delete(Kt.key===null?Oe:Kt.key),k=u(Kt,k,Oe),Pe===null?Ne=Kt:Pe.sibling=Kt,Pe=Kt);return t&&Me.forEach(function(fs){return n($,fs)}),ht&&zs($,Oe),Ne}function ke($,k,R,ie){var Ne=D(R);if(typeof Ne!="function")throw Error(i(150));if(R=Ne.call(R),R==null)throw Error(i(151));for(var Pe=Ne=null,Me=k,Oe=k=0,Kt=null,Qe=R.next();Me!==null&&!Qe.done;Oe++,Qe=R.next()){Me.index>Oe?(Kt=Me,Me=null):Kt=Me.sibling;var fs=K($,Me,Qe.value,ie);if(fs===null){Me===null&&(Me=Kt);break}t&&Me&&fs.alternate===null&&n($,Me),k=u(fs,k,Oe),Pe===null?Ne=fs:Pe.sibling=fs,Pe=fs,Me=Kt}if(Qe.done)return o($,Me),ht&&zs($,Oe),Ne;if(Me===null){for(;!Qe.done;Oe++,Qe=R.next())Qe=J($,Qe.value,ie),Qe!==null&&(k=u(Qe,k,Oe),Pe===null?Ne=Qe:Pe.sibling=Qe,Pe=Qe);return ht&&zs($,Oe),Ne}for(Me=a($,Me);!Qe.done;Oe++,Qe=R.next())Qe=xe(Me,$,Oe,Qe.value,ie),Qe!==null&&(t&&Qe.alternate!==null&&Me.delete(Qe.key===null?Oe:Qe.key),k=u(Qe,k,Oe),Pe===null?Ne=Qe:Pe.sibling=Qe,Pe=Qe);return t&&Me.forEach(function(u0){return n($,u0)}),ht&&zs($,Oe),Ne}function $t($,k,R,ie){if(typeof R=="object"&&R!==null&&R.type===ee&&R.key===null&&(R=R.props.children),typeof R=="object"&&R!==null){switch(R.$$typeof){case Y:e:{for(var Ne=R.key,Pe=k;Pe!==null;){if(Pe.key===Ne){if(Ne=R.type,Ne===ee){if(Pe.tag===7){o($,Pe.sibling),k=c(Pe,R.props.children),k.return=$,$=k;break e}}else if(Pe.elementType===Ne||typeof Ne=="object"&&Ne!==null&&Ne.$$typeof===Fe&&tp(Ne)===Pe.type){o($,Pe.sibling),k=c(Pe,R.props),k.ref=ri($,Pe,R),k.return=$,$=k;break e}o($,Pe);break}else n($,Pe);Pe=Pe.sibling}R.type===ee?(k=Ws(R.props.children,$.mode,ie,R.key),k.return=$,$=k):(ie=Ra(R.type,R.key,R.props,null,$.mode,ie),ie.ref=ri($,k,R),ie.return=$,$=ie)}return p($);case X:e:{for(Pe=R.key;k!==null;){if(k.key===Pe)if(k.tag===4&&k.stateNode.containerInfo===R.containerInfo&&k.stateNode.implementation===R.implementation){o($,k.sibling),k=c(k,R.children||[]),k.return=$,$=k;break e}else{o($,k);break}else n($,k);k=k.sibling}k=Yc(R,$.mode,ie),k.return=$,$=k}return p($);case Fe:return Pe=R._init,$t($,k,Pe(R._payload),ie)}if(zt(R))return je($,k,R,ie);if(D(R))return ke($,k,R,ie);aa($,R)}return typeof R=="string"&&R!==""||typeof R=="number"?(R=""+R,k!==null&&k.tag===6?(o($,k.sibling),k=c(k,R),k.return=$,$=k):(o($,k),k=qc(R,$.mode,ie),k.return=$,$=k),p($)):o($,k)}return $t}var ho=np(!0),rp=np(!1),la=ns(null),ca=null,mo=null,rc=null;function sc(){rc=mo=ca=null}function oc(t){var n=la.current;dt(la),t._currentValue=n}function ic(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function go(t,n){ca=t,rc=mo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(Sn=!0),t.firstContext=null)}function Wn(t){var n=t._currentValue;if(rc!==t)if(t={context:t,memoizedValue:n,next:null},mo===null){if(ca===null)throw Error(i(308));mo=t,ca.dependencies={lanes:0,firstContext:t}}else mo=mo.next=t;return n}var Ls=null;function ac(t){Ls===null?Ls=[t]:Ls.push(t)}function sp(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,ac(n)):(o.next=c.next,c.next=o),n.interleaved=o,Or(t,a)}function Or(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var os=!1;function lc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function op(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Fr(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function is(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(Ke&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,Or(t,o)}return c=a.interleaved,c===null?(n.next=n,ac(a)):(n.next=c.next,c.next=n),a.interleaved=n,Or(t,o)}function ua(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,lt(t,o)}}function ip(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,u=null;if(o=o.firstBaseUpdate,o!==null){do{var p={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};u===null?c=u=p:u=u.next=p,o=o.next}while(o!==null);u===null?c=u=n:u=u.next=n}else c=u=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function da(t,n,o,a){var c=t.updateQueue;os=!1;var u=c.firstBaseUpdate,p=c.lastBaseUpdate,g=c.shared.pending;if(g!==null){c.shared.pending=null;var w=g,P=w.next;w.next=null,p===null?u=P:p.next=P,p=w;var Q=t.alternate;Q!==null&&(Q=Q.updateQueue,g=Q.lastBaseUpdate,g!==p&&(g===null?Q.firstBaseUpdate=P:g.next=P,Q.lastBaseUpdate=w))}if(u!==null){var J=c.baseState;p=0,Q=P=w=null,g=u;do{var K=g.lane,xe=g.eventTime;if((a&K)===K){Q!==null&&(Q=Q.next={eventTime:xe,lane:0,tag:g.tag,payload:g.payload,callback:g.callback,next:null});e:{var je=t,ke=g;switch(K=n,xe=o,ke.tag){case 1:if(je=ke.payload,typeof je=="function"){J=je.call(xe,J,K);break e}J=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=ke.payload,K=typeof je=="function"?je.call(xe,J,K):je,K==null)break e;J=M({},J,K);break e;case 2:os=!0}}g.callback!==null&&g.lane!==0&&(t.flags|=64,K=c.effects,K===null?c.effects=[g]:K.push(g))}else xe={eventTime:xe,lane:K,tag:g.tag,payload:g.payload,callback:g.callback,next:null},Q===null?(P=Q=xe,w=J):Q=Q.next=xe,p|=K;if(g=g.next,g===null){if(g=c.shared.pending,g===null)break;K=g,g=K.next,K.next=null,c.lastBaseUpdate=K,c.shared.pending=null}}while(!0);if(Q===null&&(w=J),c.baseState=w,c.firstBaseUpdate=P,c.lastBaseUpdate=Q,n=c.shared.interleaved,n!==null){c=n;do p|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);Ds|=p,t.lanes=p,t.memoizedState=J}}function ap(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var si={},kr=ns(si),oi=ns(si),ii=ns(si);function Os(t){if(t===si)throw Error(i(174));return t}function cc(t,n){switch(it(ii,n),it(oi,t),it(kr,si),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:It(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=It(n,t)}dt(kr),it(kr,n)}function xo(){dt(kr),dt(oi),dt(ii)}function lp(t){Os(ii.current);var n=Os(kr.current),o=It(n,t.type);n!==o&&(it(oi,t),it(kr,o))}function uc(t){oi.current===t&&(dt(kr),dt(oi))}var xt=ns(0);function pa(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var dc=[];function pc(){for(var t=0;t<dc.length;t++)dc[t]._workInProgressVersionPrimary=null;dc.length=0}var fa=le.ReactCurrentDispatcher,fc=le.ReactCurrentBatchConfig,Fs=0,yt=null,Dt=null,qt=null,ha=!1,ai=!1,li=0,Ag=0;function an(){throw Error(i(321))}function hc(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!nr(t[o],n[o]))return!1;return!0}function mc(t,n,o,a,c,u){if(Fs=u,yt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,fa.current=t===null||t.memoizedState===null?zg:Lg,t=o(a,c),ai){u=0;do{if(ai=!1,li=0,25<=u)throw Error(i(301));u+=1,qt=Dt=null,n.updateQueue=null,fa.current=Og,t=o(a,c)}while(ai)}if(fa.current=xa,n=Dt!==null&&Dt.next!==null,Fs=0,qt=Dt=yt=null,ha=!1,n)throw Error(i(300));return t}function gc(){var t=li!==0;return li=0,t}function Nr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qt===null?yt.memoizedState=qt=t:qt=qt.next=t,qt}function Vn(){if(Dt===null){var t=yt.alternate;t=t!==null?t.memoizedState:null}else t=Dt.next;var n=qt===null?yt.memoizedState:qt.next;if(n!==null)qt=n,Dt=t;else{if(t===null)throw Error(i(310));Dt=t,t={memoizedState:Dt.memoizedState,baseState:Dt.baseState,baseQueue:Dt.baseQueue,queue:Dt.queue,next:null},qt===null?yt.memoizedState=qt=t:qt=qt.next=t}return qt}function ci(t,n){return typeof n=="function"?n(t):n}function xc(t){var n=Vn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=Dt,c=a.baseQueue,u=o.pending;if(u!==null){if(c!==null){var p=c.next;c.next=u.next,u.next=p}a.baseQueue=c=u,o.pending=null}if(c!==null){u=c.next,a=a.baseState;var g=p=null,w=null,P=u;do{var Q=P.lane;if((Fs&Q)===Q)w!==null&&(w=w.next={lane:0,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null}),a=P.hasEagerState?P.eagerState:t(a,P.action);else{var J={lane:Q,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null};w===null?(g=w=J,p=a):w=w.next=J,yt.lanes|=Q,Ds|=Q}P=P.next}while(P!==null&&P!==u);w===null?p=a:w.next=g,nr(a,n.memoizedState)||(Sn=!0),n.memoizedState=a,n.baseState=p,n.baseQueue=w,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do u=c.lane,yt.lanes|=u,Ds|=u,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function yc(t){var n=Vn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,u=n.memoizedState;if(c!==null){o.pending=null;var p=c=c.next;do u=t(u,p.action),p=p.next;while(p!==c);nr(u,n.memoizedState)||(Sn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),o.lastRenderedState=u}return[u,a]}function cp(){}function up(t,n){var o=yt,a=Vn(),c=n(),u=!nr(a.memoizedState,c);if(u&&(a.memoizedState=c,Sn=!0),a=a.queue,bc(fp.bind(null,o,a,t),[t]),a.getSnapshot!==n||u||qt!==null&&qt.memoizedState.tag&1){if(o.flags|=2048,ui(9,pp.bind(null,o,a,c,n),void 0,null),Yt===null)throw Error(i(349));(Fs&30)!==0||dp(o,n,c)}return c}function dp(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=yt.updateQueue,n===null?(n={lastEffect:null,stores:null},yt.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function pp(t,n,o,a){n.value=o,n.getSnapshot=a,hp(n)&&mp(t)}function fp(t,n,o){return o(function(){hp(n)&&mp(t)})}function hp(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!nr(t,o)}catch{return!0}}function mp(t){var n=Or(t,1);n!==null&&ar(n,t,1,-1)}function gp(t){var n=Nr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ci,lastRenderedState:t},n.queue=t,t=t.dispatch=Mg.bind(null,yt,t),[n.memoizedState,t]}function ui(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=yt.updateQueue,n===null?(n={lastEffect:null,stores:null},yt.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function xp(){return Vn().memoizedState}function ma(t,n,o,a){var c=Nr();yt.flags|=t,c.memoizedState=ui(1|n,o,void 0,a===void 0?null:a)}function ga(t,n,o,a){var c=Vn();a=a===void 0?null:a;var u=void 0;if(Dt!==null){var p=Dt.memoizedState;if(u=p.destroy,a!==null&&hc(a,p.deps)){c.memoizedState=ui(n,o,u,a);return}}yt.flags|=t,c.memoizedState=ui(1|n,o,u,a)}function yp(t,n){return ma(8390656,8,t,n)}function bc(t,n){return ga(2048,8,t,n)}function bp(t,n){return ga(4,2,t,n)}function vp(t,n){return ga(4,4,t,n)}function wp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Sp(t,n,o){return o=o!=null?o.concat([t]):null,ga(4,4,wp.bind(null,n,t),o)}function vc(){}function jp(t,n){var o=Vn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&hc(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function kp(t,n){var o=Vn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&hc(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function Np(t,n,o){return(Fs&21)===0?(t.baseState&&(t.baseState=!1,Sn=!0),t.memoizedState=o):(nr(o,n)||(o=at(),yt.lanes|=o,Ds|=o,t.baseState=!0),n)}function Tg(t,n){var o=De;De=o!==0&&4>o?o:4,t(!0);var a=fc.transition;fc.transition={};try{t(!1),n()}finally{De=o,fc.transition=a}}function _p(){return Vn().memoizedState}function Pg(t,n,o){var a=us(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},Ep(t))Cp(n,o);else if(o=sp(t,n,o,a),o!==null){var c=fn();ar(o,t,a,c),$p(o,n,a)}}function Mg(t,n,o){var a=us(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(Ep(t))Cp(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var p=n.lastRenderedState,g=u(p,o);if(c.hasEagerState=!0,c.eagerState=g,nr(g,p)){var w=n.interleaved;w===null?(c.next=c,ac(n)):(c.next=w.next,w.next=c),n.interleaved=c;return}}catch{}finally{}o=sp(t,n,c,a),o!==null&&(c=fn(),ar(o,t,a,c),$p(o,n,a))}}function Ep(t){var n=t.alternate;return t===yt||n!==null&&n===yt}function Cp(t,n){ai=ha=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function $p(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,lt(t,o)}}var xa={readContext:Wn,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useInsertionEffect:an,useLayoutEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useMutableSource:an,useSyncExternalStore:an,useId:an,unstable_isNewReconciler:!1},zg={readContext:Wn,useCallback:function(t,n){return Nr().memoizedState=[t,n===void 0?null:n],t},useContext:Wn,useEffect:yp,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,ma(4194308,4,wp.bind(null,n,t),o)},useLayoutEffect:function(t,n){return ma(4194308,4,t,n)},useInsertionEffect:function(t,n){return ma(4,2,t,n)},useMemo:function(t,n){var o=Nr();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=Nr();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=Pg.bind(null,yt,t),[a.memoizedState,t]},useRef:function(t){var n=Nr();return t={current:t},n.memoizedState=t},useState:gp,useDebugValue:vc,useDeferredValue:function(t){return Nr().memoizedState=t},useTransition:function(){var t=gp(!1),n=t[0];return t=Tg.bind(null,t[1]),Nr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=yt,c=Nr();if(ht){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),Yt===null)throw Error(i(349));(Fs&30)!==0||dp(a,n,o)}c.memoizedState=o;var u={value:o,getSnapshot:n};return c.queue=u,yp(fp.bind(null,a,u,t),[t]),a.flags|=2048,ui(9,pp.bind(null,a,u,o,n),void 0,null),o},useId:function(){var t=Nr(),n=Yt.identifierPrefix;if(ht){var o=Lr,a=zr;o=(a&~(1<<32-Jt(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=li++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=Ag++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},Lg={readContext:Wn,useCallback:jp,useContext:Wn,useEffect:bc,useImperativeHandle:Sp,useInsertionEffect:bp,useLayoutEffect:vp,useMemo:kp,useReducer:xc,useRef:xp,useState:function(){return xc(ci)},useDebugValue:vc,useDeferredValue:function(t){var n=Vn();return Np(n,Dt.memoizedState,t)},useTransition:function(){var t=xc(ci)[0],n=Vn().memoizedState;return[t,n]},useMutableSource:cp,useSyncExternalStore:up,useId:_p,unstable_isNewReconciler:!1},Og={readContext:Wn,useCallback:jp,useContext:Wn,useEffect:bc,useImperativeHandle:Sp,useInsertionEffect:bp,useLayoutEffect:vp,useMemo:kp,useReducer:yc,useRef:xp,useState:function(){return yc(ci)},useDebugValue:vc,useDeferredValue:function(t){var n=Vn();return Dt===null?n.memoizedState=t:Np(n,Dt.memoizedState,t)},useTransition:function(){var t=yc(ci)[0],n=Vn().memoizedState;return[t,n]},useMutableSource:cp,useSyncExternalStore:up,useId:_p,unstable_isNewReconciler:!1};function sr(t,n){if(t&&t.defaultProps){n=M({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function wc(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:M({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var ya={isMounted:function(t){return(t=t._reactInternals)?nn(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=fn(),c=us(t),u=Fr(a,c);u.payload=n,o!=null&&(u.callback=o),n=is(t,u,c),n!==null&&(ar(n,t,c,a),ua(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=fn(),c=us(t),u=Fr(a,c);u.tag=1,u.payload=n,o!=null&&(u.callback=o),n=is(t,u,c),n!==null&&(ar(n,t,c,a),ua(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=fn(),a=us(t),c=Fr(o,a);c.tag=2,n!=null&&(c.callback=n),n=is(t,c,a),n!==null&&(ar(n,t,a,o),ua(n,t,a))}};function Ip(t,n,o,a,c,u,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,p):n.prototype&&n.prototype.isPureReactComponent?!Qo(o,a)||!Qo(c,u):!0}function Rp(t,n,o){var a=!1,c=rs,u=n.contextType;return typeof u=="object"&&u!==null?u=Wn(u):(c=wn(n)?Ps:on.current,a=n.contextTypes,u=(a=a!=null)?co(t,c):rs),n=new n(o,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=ya,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function Ap(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&ya.enqueueReplaceState(n,n.state,null)}function Sc(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},lc(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Wn(u):(u=wn(n)?Ps:on.current,c.context=co(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(wc(t,n,u,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&ya.enqueueReplaceState(c,c.state,null),da(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function yo(t,n){try{var o="",a=n;do o+=Re(a),a=a.return;while(a);var c=o}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function jc(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function kc(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var Fg=typeof WeakMap=="function"?WeakMap:Map;function Tp(t,n,o){o=Fr(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){Na||(Na=!0,Fc=a),kc(t,n)},o}function Pp(t,n,o){o=Fr(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){kc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(o.callback=function(){kc(t,n),typeof a!="function"&&(ls===null?ls=new Set([this]):ls.add(this));var p=n.stack;this.componentDidCatch(n.value,{componentStack:p!==null?p:""})}),o}function Mp(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new Fg;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=Zg.bind(null,t,n,o),n.then(t,t))}function zp(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function Lp(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=Fr(-1,1),n.tag=2,is(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var Dg=le.ReactCurrentOwner,Sn=!1;function pn(t,n,o,a){n.child=t===null?rp(n,null,o,a):ho(n,t.child,o,a)}function Op(t,n,o,a,c){o=o.render;var u=n.ref;return go(n,c),a=mc(t,n,o,a,u,c),o=gc(),t!==null&&!Sn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Dr(t,n,c)):(ht&&o&&Jl(n),n.flags|=1,pn(t,n,a,c),n.child)}function Fp(t,n,o,a,c){if(t===null){var u=o.type;return typeof u=="function"&&!Gc(u)&&u.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=u,Dp(t,n,u,a,c)):(t=Ra(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var p=u.memoizedProps;if(o=o.compare,o=o!==null?o:Qo,o(p,a)&&t.ref===n.ref)return Dr(t,n,c)}return n.flags|=1,t=ps(u,a),t.ref=n.ref,t.return=n,n.child=t}function Dp(t,n,o,a,c){if(t!==null){var u=t.memoizedProps;if(Qo(u,a)&&t.ref===n.ref)if(Sn=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Sn=!0);else return n.lanes=t.lanes,Dr(t,n,c)}return Nc(t,n,o,a,c)}function Bp(t,n,o){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},it(vo,An),An|=o;else{if((o&1073741824)===0)return t=u!==null?u.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,it(vo,An),An|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:o,it(vo,An),An|=a}else u!==null?(a=u.baseLanes|o,n.memoizedState=null):a=o,it(vo,An),An|=a;return pn(t,n,c,o),n.child}function Hp(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function Nc(t,n,o,a,c){var u=wn(o)?Ps:on.current;return u=co(n,u),go(n,c),o=mc(t,n,o,a,u,c),a=gc(),t!==null&&!Sn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Dr(t,n,c)):(ht&&a&&Jl(n),n.flags|=1,pn(t,n,o,c),n.child)}function Up(t,n,o,a,c){if(wn(o)){var u=!0;na(n)}else u=!1;if(go(n,c),n.stateNode===null)va(t,n),Rp(n,o,a),Sc(n,o,a,c),a=!0;else if(t===null){var p=n.stateNode,g=n.memoizedProps;p.props=g;var w=p.context,P=o.contextType;typeof P=="object"&&P!==null?P=Wn(P):(P=wn(o)?Ps:on.current,P=co(n,P));var Q=o.getDerivedStateFromProps,J=typeof Q=="function"||typeof p.getSnapshotBeforeUpdate=="function";J||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(g!==a||w!==P)&&Ap(n,p,a,P),os=!1;var K=n.memoizedState;p.state=K,da(n,a,p,c),w=n.memoizedState,g!==a||K!==w||vn.current||os?(typeof Q=="function"&&(wc(n,o,Q,a),w=n.memoizedState),(g=os||Ip(n,o,g,a,K,w,P))?(J||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(n.flags|=4194308)):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=w),p.props=a,p.state=w,p.context=P,a=g):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{p=n.stateNode,op(t,n),g=n.memoizedProps,P=n.type===n.elementType?g:sr(n.type,g),p.props=P,J=n.pendingProps,K=p.context,w=o.contextType,typeof w=="object"&&w!==null?w=Wn(w):(w=wn(o)?Ps:on.current,w=co(n,w));var xe=o.getDerivedStateFromProps;(Q=typeof xe=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(g!==J||K!==w)&&Ap(n,p,a,w),os=!1,K=n.memoizedState,p.state=K,da(n,a,p,c);var je=n.memoizedState;g!==J||K!==je||vn.current||os?(typeof xe=="function"&&(wc(n,o,xe,a),je=n.memoizedState),(P=os||Ip(n,o,P,a,K,je,w)||!1)?(Q||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(a,je,w),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(a,je,w)),typeof p.componentDidUpdate=="function"&&(n.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof p.componentDidUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=je),p.props=a,p.state=je,p.context=w,a=P):(typeof p.componentDidUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),a=!1)}return _c(t,n,o,a,u,c)}function _c(t,n,o,a,c,u){Hp(t,n);var p=(n.flags&128)!==0;if(!a&&!p)return c&&Yd(n,o,!1),Dr(t,n,u);a=n.stateNode,Dg.current=n;var g=p&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&p?(n.child=ho(n,t.child,null,u),n.child=ho(n,null,g,u)):pn(t,n,g,u),n.memoizedState=a.state,c&&Yd(n,o,!0),n.child}function Wp(t){var n=t.stateNode;n.pendingContext?Gd(t,n.pendingContext,n.pendingContext!==n.context):n.context&&Gd(t,n.context,!1),cc(t,n.containerInfo)}function Vp(t,n,o,a,c){return fo(),nc(c),n.flags|=256,pn(t,n,o,a),n.child}var Ec={dehydrated:null,treeContext:null,retryLane:0};function Cc(t){return{baseLanes:t,cachePool:null,transitions:null}}function Gp(t,n,o){var a=n.pendingProps,c=xt.current,u=!1,p=(n.flags&128)!==0,g;if((g=p)||(g=t!==null&&t.memoizedState===null?!1:(c&2)!==0),g?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),it(xt,c&1),t===null)return tc(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(p=a.children,t=a.fallback,u?(a=n.mode,u=n.child,p={mode:"hidden",children:p},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=p):u=Aa(p,a,0,null),t=Ws(t,a,o,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=Cc(o),n.memoizedState=Ec,t):$c(n,p));if(c=t.memoizedState,c!==null&&(g=c.dehydrated,g!==null))return Bg(t,n,p,a,g,c,o);if(u){u=a.fallback,p=n.mode,c=t.child,g=c.sibling;var w={mode:"hidden",children:a.children};return(p&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=w,n.deletions=null):(a=ps(c,w),a.subtreeFlags=c.subtreeFlags&14680064),g!==null?u=ps(g,u):(u=Ws(u,p,o,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,p=t.child.memoizedState,p=p===null?Cc(o):{baseLanes:p.baseLanes|o,cachePool:null,transitions:p.transitions},u.memoizedState=p,u.childLanes=t.childLanes&~o,n.memoizedState=Ec,a}return u=t.child,t=u.sibling,a=ps(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function $c(t,n){return n=Aa({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function ba(t,n,o,a){return a!==null&&nc(a),ho(n,t.child,null,o),t=$c(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Bg(t,n,o,a,c,u,p){if(o)return n.flags&256?(n.flags&=-257,a=jc(Error(i(422))),ba(t,n,p,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=Aa({mode:"visible",children:a.children},c,0,null),u=Ws(u,c,p,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&ho(n,t.child,null,p),n.child.memoizedState=Cc(p),n.memoizedState=Ec,u);if((n.mode&1)===0)return ba(t,n,p,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var g=a.dgst;return a=g,u=Error(i(419)),a=jc(u,a,void 0),ba(t,n,p,a)}if(g=(p&t.childLanes)!==0,Sn||g){if(a=Yt,a!==null){switch(p&-p){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|p))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,Or(t,c),ar(a,t,c,-1))}return Vc(),a=jc(Error(i(421))),ba(t,n,p,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=e0.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Rn=ts(c.nextSibling),In=n,ht=!0,rr=null,t!==null&&(Hn[Un++]=zr,Hn[Un++]=Lr,Hn[Un++]=Ms,zr=t.id,Lr=t.overflow,Ms=n),n=$c(n,a.children),n.flags|=4096,n)}function qp(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),ic(t.return,n,o)}function Ic(t,n,o,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=o,u.tailMode=c)}function Yp(t,n,o){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(pn(t,n,a.children,o),a=xt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&qp(t,o,n);else if(t.tag===19)qp(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(it(xt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&pa(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),Ic(n,!1,c,o,u);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&pa(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}Ic(n,!0,o,null,u);break;case"together":Ic(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function va(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function Dr(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),Ds|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=ps(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=ps(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function Hg(t,n,o){switch(n.tag){case 3:Wp(n),fo();break;case 5:lp(n);break;case 1:wn(n.type)&&na(n);break;case 4:cc(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;it(la,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(it(xt,xt.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?Gp(t,n,o):(it(xt,xt.current&1),t=Dr(t,n,o),t!==null?t.sibling:null);it(xt,xt.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return Yp(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),it(xt,xt.current),a)break;return null;case 22:case 23:return n.lanes=0,Bp(t,n,o)}return Dr(t,n,o)}var Kp,Rc,Qp,Xp;Kp=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Rc=function(){},Qp=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,Os(kr.current);var u=null;switch(o){case"input":c=vt(t,c),a=vt(t,a),u=[];break;case"select":c=M({},c,{value:void 0}),a=M({},a,{value:void 0}),u=[];break;case"textarea":c=gt(t,c),a=gt(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=Zi)}En(o,a);var p;o=null;for(P in c)if(!a.hasOwnProperty(P)&&c.hasOwnProperty(P)&&c[P]!=null)if(P==="style"){var g=c[P];for(p in g)g.hasOwnProperty(p)&&(o||(o={}),o[p]="")}else P!=="dangerouslySetInnerHTML"&&P!=="children"&&P!=="suppressContentEditableWarning"&&P!=="suppressHydrationWarning"&&P!=="autoFocus"&&(d.hasOwnProperty(P)?u||(u=[]):(u=u||[]).push(P,null));for(P in a){var w=a[P];if(g=c!=null?c[P]:void 0,a.hasOwnProperty(P)&&w!==g&&(w!=null||g!=null))if(P==="style")if(g){for(p in g)!g.hasOwnProperty(p)||w&&w.hasOwnProperty(p)||(o||(o={}),o[p]="");for(p in w)w.hasOwnProperty(p)&&g[p]!==w[p]&&(o||(o={}),o[p]=w[p])}else o||(u||(u=[]),u.push(P,o)),o=w;else P==="dangerouslySetInnerHTML"?(w=w?w.__html:void 0,g=g?g.__html:void 0,w!=null&&g!==w&&(u=u||[]).push(P,w)):P==="children"?typeof w!="string"&&typeof w!="number"||(u=u||[]).push(P,""+w):P!=="suppressContentEditableWarning"&&P!=="suppressHydrationWarning"&&(d.hasOwnProperty(P)?(w!=null&&P==="onScroll"&&ut("scroll",t),u||g===w||(u=[])):(u=u||[]).push(P,w))}o&&(u=u||[]).push("style",o);var P=u;(n.updateQueue=P)&&(n.flags|=4)}},Xp=function(t,n,o,a){o!==a&&(n.flags|=4)};function di(t,n){if(!ht)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function ln(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function Ug(t,n,o){var a=n.pendingProps;switch(Zl(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(n),null;case 1:return wn(n.type)&&ta(),ln(n),null;case 3:return a=n.stateNode,xo(),dt(vn),dt(on),pc(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ia(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,rr!==null&&(Hc(rr),rr=null))),Rc(t,n),ln(n),null;case 5:uc(n);var c=Os(ii.current);if(o=n.type,t!==null&&n.stateNode!=null)Qp(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return ln(n),null}if(t=Os(kr.current),ia(n)){a=n.stateNode,o=n.type;var u=n.memoizedProps;switch(a[jr]=n,a[ti]=u,t=(n.mode&1)!==0,o){case"dialog":ut("cancel",a),ut("close",a);break;case"iframe":case"object":case"embed":ut("load",a);break;case"video":case"audio":for(c=0;c<Jo.length;c++)ut(Jo[c],a);break;case"source":ut("error",a);break;case"img":case"image":case"link":ut("error",a),ut("load",a);break;case"details":ut("toggle",a);break;case"input":mt(a,u),ut("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},ut("invalid",a);break;case"textarea":gn(a,u),ut("invalid",a)}En(o,u),c=null;for(var p in u)if(u.hasOwnProperty(p)){var g=u[p];p==="children"?typeof g=="string"?a.textContent!==g&&(u.suppressHydrationWarning!==!0&&Ji(a.textContent,g,t),c=["children",g]):typeof g=="number"&&a.textContent!==""+g&&(u.suppressHydrationWarning!==!0&&Ji(a.textContent,g,t),c=["children",""+g]):d.hasOwnProperty(p)&&g!=null&&p==="onScroll"&&ut("scroll",a)}switch(o){case"input":We(a),rt(a,u,!0);break;case"textarea":We(a),pr(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=Zi)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{p=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Ve(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=p.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=p.createElement(o,{is:a.is}):(t=p.createElement(o),o==="select"&&(p=t,a.multiple?p.multiple=!0:a.size&&(p.size=a.size))):t=p.createElementNS(t,o),t[jr]=n,t[ti]=a,Kp(t,n,!1,!1),n.stateNode=t;e:{switch(p=st(o,a),o){case"dialog":ut("cancel",t),ut("close",t),c=a;break;case"iframe":case"object":case"embed":ut("load",t),c=a;break;case"video":case"audio":for(c=0;c<Jo.length;c++)ut(Jo[c],t);c=a;break;case"source":ut("error",t),c=a;break;case"img":case"image":case"link":ut("error",t),ut("load",t),c=a;break;case"details":ut("toggle",t),c=a;break;case"input":mt(t,a),c=vt(t,a),ut("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=M({},a,{value:void 0}),ut("invalid",t);break;case"textarea":gn(t,a),c=gt(t,a),ut("invalid",t);break;default:c=a}En(o,c),g=c;for(u in g)if(g.hasOwnProperty(u)){var w=g[u];u==="style"?fr(t,w):u==="dangerouslySetInnerHTML"?(w=w?w.__html:void 0,w!=null&&St(t,w)):u==="children"?typeof w=="string"?(o!=="textarea"||w!=="")&&jt(t,w):typeof w=="number"&&jt(t,""+w):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?w!=null&&u==="onScroll"&&ut("scroll",t):w!=null&&I(t,u,w,p))}switch(o){case"input":We(t),rt(t,a,!1);break;case"textarea":We(t),pr(t);break;case"option":a.value!=null&&t.setAttribute("value",""+ye(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?Lt(t,!!a.multiple,u,!1):a.defaultValue!=null&&Lt(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=Zi)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return ln(n),null;case 6:if(t&&n.stateNode!=null)Xp(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=Os(ii.current),Os(kr.current),ia(n)){if(a=n.stateNode,o=n.memoizedProps,a[jr]=n,(u=a.nodeValue!==o)&&(t=In,t!==null))switch(t.tag){case 3:Ji(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ji(a.nodeValue,o,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[jr]=n,n.stateNode=a}return ln(n),null;case 13:if(dt(xt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ht&&Rn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)ep(),fo(),n.flags|=98560,u=!1;else if(u=ia(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[jr]=n}else fo(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ln(n),u=!1}else rr!==null&&(Hc(rr),rr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(xt.current&1)!==0?Bt===0&&(Bt=3):Vc())),n.updateQueue!==null&&(n.flags|=4),ln(n),null);case 4:return xo(),Rc(t,n),t===null&&Zo(n.stateNode.containerInfo),ln(n),null;case 10:return oc(n.type._context),ln(n),null;case 17:return wn(n.type)&&ta(),ln(n),null;case 19:if(dt(xt),u=n.memoizedState,u===null)return ln(n),null;if(a=(n.flags&128)!==0,p=u.rendering,p===null)if(a)di(u,!1);else{if(Bt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(p=pa(t),p!==null){for(n.flags|=128,di(u,!1),a=p.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)u=o,t=a,u.flags&=14680066,p=u.alternate,p===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=p.childLanes,u.lanes=p.lanes,u.child=p.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=p.memoizedProps,u.memoizedState=p.memoizedState,u.updateQueue=p.updateQueue,u.type=p.type,t=p.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return it(xt,xt.current&1|2),n.child}t=t.sibling}u.tail!==null&&ot()>wo&&(n.flags|=128,a=!0,di(u,!1),n.lanes=4194304)}else{if(!a)if(t=pa(p),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),di(u,!0),u.tail===null&&u.tailMode==="hidden"&&!p.alternate&&!ht)return ln(n),null}else 2*ot()-u.renderingStartTime>wo&&o!==1073741824&&(n.flags|=128,a=!0,di(u,!1),n.lanes=4194304);u.isBackwards?(p.sibling=n.child,n.child=p):(o=u.last,o!==null?o.sibling=p:n.child=p,u.last=p)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=ot(),n.sibling=null,o=xt.current,it(xt,a?o&1|2:o&1),n):(ln(n),null);case 22:case 23:return Wc(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(An&1073741824)!==0&&(ln(n),n.subtreeFlags&6&&(n.flags|=8192)):ln(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function Wg(t,n){switch(Zl(n),n.tag){case 1:return wn(n.type)&&ta(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return xo(),dt(vn),dt(on),pc(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return uc(n),null;case 13:if(dt(xt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));fo()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return dt(xt),null;case 4:return xo(),null;case 10:return oc(n.type._context),null;case 22:case 23:return Wc(),null;case 24:return null;default:return null}}var wa=!1,cn=!1,Vg=typeof WeakSet=="function"?WeakSet:Set,we=null;function bo(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){wt(t,n,a)}else o.current=null}function Ac(t,n,o){try{o()}catch(a){wt(t,n,a)}}var Jp=!1;function Gg(t,n){if(Wl=x,t=Id(),zl(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{o.nodeType,u.nodeType}catch{o=null;break e}var p=0,g=-1,w=-1,P=0,Q=0,J=t,K=null;t:for(;;){for(var xe;J!==o||c!==0&&J.nodeType!==3||(g=p+c),J!==u||a!==0&&J.nodeType!==3||(w=p+a),J.nodeType===3&&(p+=J.nodeValue.length),(xe=J.firstChild)!==null;)K=J,J=xe;for(;;){if(J===t)break t;if(K===o&&++P===c&&(g=p),K===u&&++Q===a&&(w=p),(xe=J.nextSibling)!==null)break;J=K,K=J.parentNode}J=xe}o=g===-1||w===-1?null:{start:g,end:w}}else o=null}o=o||{start:0,end:0}}else o=null;for(Vl={focusedElem:t,selectionRange:o},x=!1,we=n;we!==null;)if(n=we,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,we=t;else for(;we!==null;){n=we;try{var je=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var ke=je.memoizedProps,$t=je.memoizedState,$=n.stateNode,k=$.getSnapshotBeforeUpdate(n.elementType===n.type?ke:sr(n.type,ke),$t);$.__reactInternalSnapshotBeforeUpdate=k}break;case 3:var R=n.stateNode.containerInfo;R.nodeType===1?R.textContent="":R.nodeType===9&&R.documentElement&&R.removeChild(R.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(ie){wt(n,n.return,ie)}if(t=n.sibling,t!==null){t.return=n.return,we=t;break}we=n.return}return je=Jp,Jp=!1,je}function pi(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&Ac(n,o,u)}c=c.next}while(c!==a)}}function Sa(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function Tc(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function Zp(t){var n=t.alternate;n!==null&&(t.alternate=null,Zp(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[jr],delete n[ti],delete n[Kl],delete n[Cg],delete n[$g])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ef(t){return t.tag===5||t.tag===3||t.tag===4}function tf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ef(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Pc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=Zi));else if(a!==4&&(t=t.child,t!==null))for(Pc(t,n,o),t=t.sibling;t!==null;)Pc(t,n,o),t=t.sibling}function Mc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Mc(t,n,o),t=t.sibling;t!==null;)Mc(t,n,o),t=t.sibling}var en=null,or=!1;function as(t,n,o){for(o=o.child;o!==null;)nf(t,n,o),o=o.sibling}function nf(t,n,o){if(Ft&&typeof Ft.onCommitFiberUnmount=="function")try{Ft.onCommitFiberUnmount(Fn,o)}catch{}switch(o.tag){case 5:cn||bo(o,n);case 6:var a=en,c=or;en=null,as(t,n,o),en=a,or=c,en!==null&&(or?(t=en,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):en.removeChild(o.stateNode));break;case 18:en!==null&&(or?(t=en,o=o.stateNode,t.nodeType===8?Yl(t.parentNode,o):t.nodeType===1&&Yl(t,o),Zr(t)):Yl(en,o.stateNode));break;case 4:a=en,c=or,en=o.stateNode.containerInfo,or=!0,as(t,n,o),en=a,or=c;break;case 0:case 11:case 14:case 15:if(!cn&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,p=u.destroy;u=u.tag,p!==void 0&&((u&2)!==0||(u&4)!==0)&&Ac(o,n,p),c=c.next}while(c!==a)}as(t,n,o);break;case 1:if(!cn&&(bo(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(g){wt(o,n,g)}as(t,n,o);break;case 21:as(t,n,o);break;case 22:o.mode&1?(cn=(a=cn)||o.memoizedState!==null,as(t,n,o),cn=a):as(t,n,o);break;default:as(t,n,o)}}function rf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new Vg),n.forEach(function(a){var c=t0.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function ir(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var u=t,p=n,g=p;e:for(;g!==null;){switch(g.tag){case 5:en=g.stateNode,or=!1;break e;case 3:en=g.stateNode.containerInfo,or=!0;break e;case 4:en=g.stateNode.containerInfo,or=!0;break e}g=g.return}if(en===null)throw Error(i(160));nf(u,p,c),en=null,or=!1;var w=c.alternate;w!==null&&(w.return=null),c.return=null}catch(P){wt(c,n,P)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)sf(n,t),n=n.sibling}function sf(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ir(n,t),_r(t),a&4){try{pi(3,t,t.return),Sa(3,t)}catch(ke){wt(t,t.return,ke)}try{pi(5,t,t.return)}catch(ke){wt(t,t.return,ke)}}break;case 1:ir(n,t),_r(t),a&512&&o!==null&&bo(o,o.return);break;case 5:if(ir(n,t),_r(t),a&512&&o!==null&&bo(o,o.return),t.flags&32){var c=t.stateNode;try{jt(c,"")}catch(ke){wt(t,t.return,ke)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,p=o!==null?o.memoizedProps:u,g=t.type,w=t.updateQueue;if(t.updateQueue=null,w!==null)try{g==="input"&&u.type==="radio"&&u.name!=null&&Ze(c,u),st(g,p);var P=st(g,u);for(p=0;p<w.length;p+=2){var Q=w[p],J=w[p+1];Q==="style"?fr(c,J):Q==="dangerouslySetInnerHTML"?St(c,J):Q==="children"?jt(c,J):I(c,Q,J,P)}switch(g){case"input":Xn(c,u);break;case"textarea":un(c,u);break;case"select":var K=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var xe=u.value;xe!=null?Lt(c,!!u.multiple,xe,!1):K!==!!u.multiple&&(u.defaultValue!=null?Lt(c,!!u.multiple,u.defaultValue,!0):Lt(c,!!u.multiple,u.multiple?[]:"",!1))}c[ti]=u}catch(ke){wt(t,t.return,ke)}}break;case 6:if(ir(n,t),_r(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(ke){wt(t,t.return,ke)}}break;case 3:if(ir(n,t),_r(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{Zr(n.containerInfo)}catch(ke){wt(t,t.return,ke)}break;case 4:ir(n,t),_r(t);break;case 13:ir(n,t),_r(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(Oc=ot())),a&4&&rf(t);break;case 22:if(Q=o!==null&&o.memoizedState!==null,t.mode&1?(cn=(P=cn)||Q,ir(n,t),cn=P):ir(n,t),_r(t),a&8192){if(P=t.memoizedState!==null,(t.stateNode.isHidden=P)&&!Q&&(t.mode&1)!==0)for(we=t,Q=t.child;Q!==null;){for(J=we=Q;we!==null;){switch(K=we,xe=K.child,K.tag){case 0:case 11:case 14:case 15:pi(4,K,K.return);break;case 1:bo(K,K.return);var je=K.stateNode;if(typeof je.componentWillUnmount=="function"){a=K,o=K.return;try{n=a,je.props=n.memoizedProps,je.state=n.memoizedState,je.componentWillUnmount()}catch(ke){wt(a,o,ke)}}break;case 5:bo(K,K.return);break;case 22:if(K.memoizedState!==null){lf(J);continue}}xe!==null?(xe.return=K,we=xe):lf(J)}Q=Q.sibling}e:for(Q=null,J=t;;){if(J.tag===5){if(Q===null){Q=J;try{c=J.stateNode,P?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(g=J.stateNode,w=J.memoizedProps.style,p=w!=null&&w.hasOwnProperty("display")?w.display:null,g.style.display=Pn("display",p))}catch(ke){wt(t,t.return,ke)}}}else if(J.tag===6){if(Q===null)try{J.stateNode.nodeValue=P?"":J.memoizedProps}catch(ke){wt(t,t.return,ke)}}else if((J.tag!==22&&J.tag!==23||J.memoizedState===null||J===t)&&J.child!==null){J.child.return=J,J=J.child;continue}if(J===t)break e;for(;J.sibling===null;){if(J.return===null||J.return===t)break e;Q===J&&(Q=null),J=J.return}Q===J&&(Q=null),J.sibling.return=J.return,J=J.sibling}}break;case 19:ir(n,t),_r(t),a&4&&rf(t);break;case 21:break;default:ir(n,t),_r(t)}}function _r(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(ef(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(jt(c,""),a.flags&=-33);var u=tf(t);Mc(t,u,c);break;case 3:case 4:var p=a.stateNode.containerInfo,g=tf(t);Pc(t,g,p);break;default:throw Error(i(161))}}catch(w){wt(t,t.return,w)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function qg(t,n,o){we=t,of(t)}function of(t,n,o){for(var a=(t.mode&1)!==0;we!==null;){var c=we,u=c.child;if(c.tag===22&&a){var p=c.memoizedState!==null||wa;if(!p){var g=c.alternate,w=g!==null&&g.memoizedState!==null||cn;g=wa;var P=cn;if(wa=p,(cn=w)&&!P)for(we=c;we!==null;)p=we,w=p.child,p.tag===22&&p.memoizedState!==null?cf(c):w!==null?(w.return=p,we=w):cf(c);for(;u!==null;)we=u,of(u),u=u.sibling;we=c,wa=g,cn=P}af(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,we=u):af(t)}}function af(t){for(;we!==null;){var n=we;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:cn||Sa(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!cn)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:sr(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&ap(n,u,a);break;case 3:var p=n.updateQueue;if(p!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}ap(n,p,o)}break;case 5:var g=n.stateNode;if(o===null&&n.flags&4){o=g;var w=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":w.autoFocus&&o.focus();break;case"img":w.src&&(o.src=w.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var P=n.alternate;if(P!==null){var Q=P.memoizedState;if(Q!==null){var J=Q.dehydrated;J!==null&&Zr(J)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}cn||n.flags&512&&Tc(n)}catch(K){wt(n,n.return,K)}}if(n===t){we=null;break}if(o=n.sibling,o!==null){o.return=n.return,we=o;break}we=n.return}}function lf(t){for(;we!==null;){var n=we;if(n===t){we=null;break}var o=n.sibling;if(o!==null){o.return=n.return,we=o;break}we=n.return}}function cf(t){for(;we!==null;){var n=we;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{Sa(4,n)}catch(w){wt(n,o,w)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(w){wt(n,c,w)}}var u=n.return;try{Tc(n)}catch(w){wt(n,u,w)}break;case 5:var p=n.return;try{Tc(n)}catch(w){wt(n,p,w)}}}catch(w){wt(n,n.return,w)}if(n===t){we=null;break}var g=n.sibling;if(g!==null){g.return=n.return,we=g;break}we=n.return}}var Yg=Math.ceil,ja=le.ReactCurrentDispatcher,zc=le.ReactCurrentOwner,Gn=le.ReactCurrentBatchConfig,Ke=0,Yt=null,Tt=null,tn=0,An=0,vo=ns(0),Bt=0,fi=null,Ds=0,ka=0,Lc=0,hi=null,jn=null,Oc=0,wo=1/0,Br=null,Na=!1,Fc=null,ls=null,_a=!1,cs=null,Ea=0,mi=0,Dc=null,Ca=-1,$a=0;function fn(){return(Ke&6)!==0?ot():Ca!==-1?Ca:Ca=ot()}function us(t){return(t.mode&1)===0?1:(Ke&2)!==0&&tn!==0?tn&-tn:Rg.transition!==null?($a===0&&($a=at()),$a):(t=De,t!==0||(t=window.event,t=t===void 0?16:ze(t.type)),t)}function ar(t,n,o,a){if(50<mi)throw mi=0,Dc=null,Error(i(185));Et(t,o,a),((Ke&2)===0||t!==Yt)&&(t===Yt&&((Ke&2)===0&&(ka|=o),Bt===4&&ds(t,tn)),kn(t,a),o===1&&Ke===0&&(n.mode&1)===0&&(wo=ot()+500,ra&&ss()))}function kn(t,n){var o=t.callbackNode;rn(t,n);var a=He(t,t===Yt?tn:0);if(a===0)o!==null&&$r(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&$r(o),n===1)t.tag===0?Ig(df.bind(null,t)):Kd(df.bind(null,t)),_g(function(){(Ke&6)===0&&ss()}),o=null;else{switch(Es(a)){case 1:o=At;break;case 4:o=Ns;break;case 16:o=$e;break;case 536870912:o=Ir;break;default:o=$e}o=bf(o,uf.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function uf(t,n){if(Ca=-1,$a=0,(Ke&6)!==0)throw Error(i(327));var o=t.callbackNode;if(So()&&t.callbackNode!==o)return null;var a=He(t,t===Yt?tn:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=Ia(t,a);else{n=a;var c=Ke;Ke|=2;var u=ff();(Yt!==t||tn!==n)&&(Br=null,wo=ot()+500,Hs(t,n));do try{Xg();break}catch(g){pf(t,g)}while(!0);sc(),ja.current=u,Ke=c,Tt!==null?n=0:(Yt=null,tn=0,n=Bt)}if(n!==0){if(n===2&&(c=Ut(t),c!==0&&(a=c,n=Bc(t,c))),n===1)throw o=fi,Hs(t,0),ds(t,a),kn(t,ot()),o;if(n===6)ds(t,a);else{if(c=t.current.alternate,(a&30)===0&&!Kg(c)&&(n=Ia(t,a),n===2&&(u=Ut(t),u!==0&&(a=u,n=Bc(t,u))),n===1))throw o=fi,Hs(t,0),ds(t,a),kn(t,ot()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:Us(t,jn,Br);break;case 3:if(ds(t,a),(a&130023424)===a&&(n=Oc+500-ot(),10<n)){if(He(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){fn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=ql(Us.bind(null,t,jn,Br),n);break}Us(t,jn,Br);break;case 4:if(ds(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var p=31-Jt(a);u=1<<p,p=n[p],p>c&&(c=p),a&=~u}if(a=c,a=ot()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*Yg(a/1960))-a,10<a){t.timeoutHandle=ql(Us.bind(null,t,jn,Br),a);break}Us(t,jn,Br);break;case 5:Us(t,jn,Br);break;default:throw Error(i(329))}}}return kn(t,ot()),t.callbackNode===o?uf.bind(null,t):null}function Bc(t,n){var o=hi;return t.current.memoizedState.isDehydrated&&(Hs(t,n).flags|=256),t=Ia(t,n),t!==2&&(n=jn,jn=o,n!==null&&Hc(n)),t}function Hc(t){jn===null?jn=t:jn.push.apply(jn,t)}function Kg(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],u=c.getSnapshot;c=c.value;try{if(!nr(u(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ds(t,n){for(n&=~Lc,n&=~ka,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-Jt(n),a=1<<o;t[o]=-1,n&=~a}}function df(t){if((Ke&6)!==0)throw Error(i(327));So();var n=He(t,0);if((n&1)===0)return kn(t,ot()),null;var o=Ia(t,n);if(t.tag!==0&&o===2){var a=Ut(t);a!==0&&(n=a,o=Bc(t,a))}if(o===1)throw o=fi,Hs(t,0),ds(t,n),kn(t,ot()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,Us(t,jn,Br),kn(t,ot()),null}function Uc(t,n){var o=Ke;Ke|=1;try{return t(n)}finally{Ke=o,Ke===0&&(wo=ot()+500,ra&&ss())}}function Bs(t){cs!==null&&cs.tag===0&&(Ke&6)===0&&So();var n=Ke;Ke|=1;var o=Gn.transition,a=De;try{if(Gn.transition=null,De=1,t)return t()}finally{De=a,Gn.transition=o,Ke=n,(Ke&6)===0&&ss()}}function Wc(){An=vo.current,dt(vo)}function Hs(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Ng(o)),Tt!==null)for(o=Tt.return;o!==null;){var a=o;switch(Zl(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&ta();break;case 3:xo(),dt(vn),dt(on),pc();break;case 5:uc(a);break;case 4:xo();break;case 13:dt(xt);break;case 19:dt(xt);break;case 10:oc(a.type._context);break;case 22:case 23:Wc()}o=o.return}if(Yt=t,Tt=t=ps(t.current,null),tn=An=n,Bt=0,fi=null,Lc=ka=Ds=0,jn=hi=null,Ls!==null){for(n=0;n<Ls.length;n++)if(o=Ls[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,u=o.pending;if(u!==null){var p=u.next;u.next=c,a.next=p}o.pending=a}Ls=null}return t}function pf(t,n){do{var o=Tt;try{if(sc(),fa.current=xa,ha){for(var a=yt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}ha=!1}if(Fs=0,qt=Dt=yt=null,ai=!1,li=0,zc.current=null,o===null||o.return===null){Bt=1,fi=n,Tt=null;break}e:{var u=t,p=o.return,g=o,w=n;if(n=tn,g.flags|=32768,w!==null&&typeof w=="object"&&typeof w.then=="function"){var P=w,Q=g,J=Q.tag;if((Q.mode&1)===0&&(J===0||J===11||J===15)){var K=Q.alternate;K?(Q.updateQueue=K.updateQueue,Q.memoizedState=K.memoizedState,Q.lanes=K.lanes):(Q.updateQueue=null,Q.memoizedState=null)}var xe=zp(p);if(xe!==null){xe.flags&=-257,Lp(xe,p,g,u,n),xe.mode&1&&Mp(u,P,n),n=xe,w=P;var je=n.updateQueue;if(je===null){var ke=new Set;ke.add(w),n.updateQueue=ke}else je.add(w);break e}else{if((n&1)===0){Mp(u,P,n),Vc();break e}w=Error(i(426))}}else if(ht&&g.mode&1){var $t=zp(p);if($t!==null){($t.flags&65536)===0&&($t.flags|=256),Lp($t,p,g,u,n),nc(yo(w,g));break e}}u=w=yo(w,g),Bt!==4&&(Bt=2),hi===null?hi=[u]:hi.push(u),u=p;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var $=Tp(u,w,n);ip(u,$);break e;case 1:g=w;var k=u.type,R=u.stateNode;if((u.flags&128)===0&&(typeof k.getDerivedStateFromError=="function"||R!==null&&typeof R.componentDidCatch=="function"&&(ls===null||!ls.has(R)))){u.flags|=65536,n&=-n,u.lanes|=n;var ie=Pp(u,g,n);ip(u,ie);break e}}u=u.return}while(u!==null)}mf(o)}catch(Ne){n=Ne,Tt===o&&o!==null&&(Tt=o=o.return);continue}break}while(!0)}function ff(){var t=ja.current;return ja.current=xa,t===null?xa:t}function Vc(){(Bt===0||Bt===3||Bt===2)&&(Bt=4),Yt===null||(Ds&268435455)===0&&(ka&268435455)===0||ds(Yt,tn)}function Ia(t,n){var o=Ke;Ke|=2;var a=ff();(Yt!==t||tn!==n)&&(Br=null,Hs(t,n));do try{Qg();break}catch(c){pf(t,c)}while(!0);if(sc(),Ke=o,ja.current=a,Tt!==null)throw Error(i(261));return Yt=null,tn=0,Bt}function Qg(){for(;Tt!==null;)hf(Tt)}function Xg(){for(;Tt!==null&&!Ln();)hf(Tt)}function hf(t){var n=yf(t.alternate,t,An);t.memoizedProps=t.pendingProps,n===null?mf(t):Tt=n,zc.current=null}function mf(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=Ug(o,n,An),o!==null){Tt=o;return}}else{if(o=Wg(o,n),o!==null){o.flags&=32767,Tt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Bt=6,Tt=null;return}}if(n=n.sibling,n!==null){Tt=n;return}Tt=n=t}while(n!==null);Bt===0&&(Bt=5)}function Us(t,n,o){var a=De,c=Gn.transition;try{Gn.transition=null,De=1,Jg(t,n,o,a)}finally{Gn.transition=c,De=a}return null}function Jg(t,n,o,a){do So();while(cs!==null);if((Ke&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=o.lanes|o.childLanes;if(Wt(t,u),t===Yt&&(Tt=Yt=null,tn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||_a||(_a=!0,bf($e,function(){return So(),null})),u=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||u){u=Gn.transition,Gn.transition=null;var p=De;De=1;var g=Ke;Ke|=4,zc.current=null,Gg(t,o),sf(o,t),yg(Vl),x=!!Wl,Vl=Wl=null,t.current=o,qg(o),Uo(),Ke=g,De=p,Gn.transition=u}else t.current=o;if(_a&&(_a=!1,cs=t,Ea=c),u=t.pendingLanes,u===0&&(ls=null),Dn(o.stateNode),kn(t,ot()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(Na)throw Na=!1,t=Fc,Fc=null,t;return(Ea&1)!==0&&t.tag!==0&&So(),u=t.pendingLanes,(u&1)!==0?t===Dc?mi++:(mi=0,Dc=t):mi=0,ss(),null}function So(){if(cs!==null){var t=Es(Ea),n=Gn.transition,o=De;try{if(Gn.transition=null,De=16>t?16:t,cs===null)var a=!1;else{if(t=cs,cs=null,Ea=0,(Ke&6)!==0)throw Error(i(331));var c=Ke;for(Ke|=4,we=t.current;we!==null;){var u=we,p=u.child;if((we.flags&16)!==0){var g=u.deletions;if(g!==null){for(var w=0;w<g.length;w++){var P=g[w];for(we=P;we!==null;){var Q=we;switch(Q.tag){case 0:case 11:case 15:pi(8,Q,u)}var J=Q.child;if(J!==null)J.return=Q,we=J;else for(;we!==null;){Q=we;var K=Q.sibling,xe=Q.return;if(Zp(Q),Q===P){we=null;break}if(K!==null){K.return=xe,we=K;break}we=xe}}}var je=u.alternate;if(je!==null){var ke=je.child;if(ke!==null){je.child=null;do{var $t=ke.sibling;ke.sibling=null,ke=$t}while(ke!==null)}}we=u}}if((u.subtreeFlags&2064)!==0&&p!==null)p.return=u,we=p;else e:for(;we!==null;){if(u=we,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:pi(9,u,u.return)}var $=u.sibling;if($!==null){$.return=u.return,we=$;break e}we=u.return}}var k=t.current;for(we=k;we!==null;){p=we;var R=p.child;if((p.subtreeFlags&2064)!==0&&R!==null)R.return=p,we=R;else e:for(p=k;we!==null;){if(g=we,(g.flags&2048)!==0)try{switch(g.tag){case 0:case 11:case 15:Sa(9,g)}}catch(Ne){wt(g,g.return,Ne)}if(g===p){we=null;break e}var ie=g.sibling;if(ie!==null){ie.return=g.return,we=ie;break e}we=g.return}}if(Ke=c,ss(),Ft&&typeof Ft.onPostCommitFiberRoot=="function")try{Ft.onPostCommitFiberRoot(Fn,t)}catch{}a=!0}return a}finally{De=o,Gn.transition=n}}return!1}function gf(t,n,o){n=yo(o,n),n=Tp(t,n,1),t=is(t,n,1),n=fn(),t!==null&&(Et(t,1,n),kn(t,n))}function wt(t,n,o){if(t.tag===3)gf(t,t,o);else for(;n!==null;){if(n.tag===3){gf(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ls===null||!ls.has(a))){t=yo(o,t),t=Pp(n,t,1),n=is(n,t,1),t=fn(),n!==null&&(Et(n,1,t),kn(n,t));break}}n=n.return}}function Zg(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=fn(),t.pingedLanes|=t.suspendedLanes&o,Yt===t&&(tn&o)===o&&(Bt===4||Bt===3&&(tn&130023424)===tn&&500>ot()-Oc?Hs(t,0):Lc|=o),kn(t,n)}function xf(t,n){n===0&&((t.mode&1)===0?n=1:(n=fe,fe<<=1,(fe&130023424)===0&&(fe=4194304)));var o=fn();t=Or(t,n),t!==null&&(Et(t,n,o),kn(t,o))}function e0(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),xf(t,o)}function t0(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),xf(t,o)}var yf;yf=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||vn.current)Sn=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return Sn=!1,Hg(t,n,o);Sn=(t.flags&131072)!==0}else Sn=!1,ht&&(n.flags&1048576)!==0&&Qd(n,oa,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;va(t,n),t=n.pendingProps;var c=co(n,on.current);go(n,o),c=mc(null,n,a,t,c,o);var u=gc();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,wn(a)?(u=!0,na(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,lc(n),c.updater=ya,n.stateNode=c,c._reactInternals=n,Sc(n,a,t,o),n=_c(null,n,a,!0,u,o)):(n.tag=0,ht&&u&&Jl(n),pn(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(va(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=r0(a),t=sr(a,t),c){case 0:n=Nc(null,n,a,t,o);break e;case 1:n=Up(null,n,a,t,o);break e;case 11:n=Op(null,n,a,t,o);break e;case 14:n=Fp(null,n,a,sr(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:sr(a,c),Nc(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:sr(a,c),Up(t,n,a,c,o);case 3:e:{if(Wp(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,op(t,n),da(n,a,null,o);var p=n.memoizedState;if(a=p.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:p.cache,pendingSuspenseBoundaries:p.pendingSuspenseBoundaries,transitions:p.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=yo(Error(i(423)),n),n=Vp(t,n,a,o,c);break e}else if(a!==c){c=yo(Error(i(424)),n),n=Vp(t,n,a,o,c);break e}else for(Rn=ts(n.stateNode.containerInfo.firstChild),In=n,ht=!0,rr=null,o=rp(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(fo(),a===c){n=Dr(t,n,o);break e}pn(t,n,a,o)}n=n.child}return n;case 5:return lp(n),t===null&&tc(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,p=c.children,Gl(a,c)?p=null:u!==null&&Gl(a,u)&&(n.flags|=32),Hp(t,n),pn(t,n,p,o),n.child;case 6:return t===null&&tc(n),null;case 13:return Gp(t,n,o);case 4:return cc(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=ho(n,null,a,o):pn(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:sr(a,c),Op(t,n,a,c,o);case 7:return pn(t,n,n.pendingProps,o),n.child;case 8:return pn(t,n,n.pendingProps.children,o),n.child;case 12:return pn(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,p=c.value,it(la,a._currentValue),a._currentValue=p,u!==null)if(nr(u.value,p)){if(u.children===c.children&&!vn.current){n=Dr(t,n,o);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var g=u.dependencies;if(g!==null){p=u.child;for(var w=g.firstContext;w!==null;){if(w.context===a){if(u.tag===1){w=Fr(-1,o&-o),w.tag=2;var P=u.updateQueue;if(P!==null){P=P.shared;var Q=P.pending;Q===null?w.next=w:(w.next=Q.next,Q.next=w),P.pending=w}}u.lanes|=o,w=u.alternate,w!==null&&(w.lanes|=o),ic(u.return,o,n),g.lanes|=o;break}w=w.next}}else if(u.tag===10)p=u.type===n.type?null:u.child;else if(u.tag===18){if(p=u.return,p===null)throw Error(i(341));p.lanes|=o,g=p.alternate,g!==null&&(g.lanes|=o),ic(p,o,n),p=u.sibling}else p=u.child;if(p!==null)p.return=u;else for(p=u;p!==null;){if(p===n){p=null;break}if(u=p.sibling,u!==null){u.return=p.return,p=u;break}p=p.return}u=p}pn(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,go(n,o),c=Wn(c),a=a(c),n.flags|=1,pn(t,n,a,o),n.child;case 14:return a=n.type,c=sr(a,n.pendingProps),c=sr(a.type,c),Fp(t,n,a,c,o);case 15:return Dp(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:sr(a,c),va(t,n),n.tag=1,wn(a)?(t=!0,na(n)):t=!1,go(n,o),Rp(n,a,c),Sc(n,a,c,o),_c(null,n,a,!0,t,o);case 19:return Yp(t,n,o);case 22:return Bp(t,n,o)}throw Error(i(156,n.tag))};function bf(t,n){return eo(t,n)}function n0(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,n,o,a){return new n0(t,n,o,a)}function Gc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function r0(t){if(typeof t=="function")return Gc(t)?1:0;if(t!=null){if(t=t.$$typeof,t===be)return 11;if(t===Ae)return 14}return 2}function ps(t,n){var o=t.alternate;return o===null?(o=qn(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function Ra(t,n,o,a,c,u){var p=2;if(a=t,typeof t=="function")Gc(t)&&(p=1);else if(typeof t=="string")p=5;else e:switch(t){case ee:return Ws(o.children,c,u,n);case Z:p=8,c|=8;break;case m:return t=qn(12,o,n,c|2),t.elementType=m,t.lanes=u,t;case G:return t=qn(13,o,n,c),t.elementType=G,t.lanes=u,t;case se:return t=qn(19,o,n,c),t.elementType=se,t.lanes=u,t;case _e:return Aa(o,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Te:p=10;break e;case Ce:p=9;break e;case be:p=11;break e;case Ae:p=14;break e;case Fe:p=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=qn(p,o,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function Ws(t,n,o,a){return t=qn(7,t,a,n),t.lanes=o,t}function Aa(t,n,o,a){return t=qn(22,t,a,n),t.elementType=_e,t.lanes=o,t.stateNode={isHidden:!1},t}function qc(t,n,o){return t=qn(6,t,null,n),t.lanes=o,t}function Yc(t,n,o){return n=qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function s0(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ge(0),this.expirationTimes=Ge(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ge(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function Kc(t,n,o,a,c,u,p,g,w){return t=new s0(t,n,o,g,w),n===1?(n=1,u===!0&&(n|=8)):n=0,u=qn(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},lc(u),t}function o0(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:X,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function vf(t){if(!t)return rs;t=t._reactInternals;e:{if(nn(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(wn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(wn(o))return qd(t,o,n)}return n}function wf(t,n,o,a,c,u,p,g,w){return t=Kc(o,a,!0,t,c,u,p,g,w),t.context=vf(null),o=t.current,a=fn(),c=us(o),u=Fr(a,c),u.callback=n??null,is(o,u,c),t.current.lanes=c,Et(t,c,a),kn(t,a),t}function Ta(t,n,o,a){var c=n.current,u=fn(),p=us(c);return o=vf(o),n.context===null?n.context=o:n.pendingContext=o,n=Fr(u,p),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=is(c,n,p),t!==null&&(ar(t,c,p,u),ua(t,c,p)),p}function Pa(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Sf(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function Qc(t,n){Sf(t,n),(t=t.alternate)&&Sf(t,n)}function i0(){return null}var jf=typeof reportError=="function"?reportError:function(t){console.error(t)};function Xc(t){this._internalRoot=t}Ma.prototype.render=Xc.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));Ta(t,n,null,null)},Ma.prototype.unmount=Xc.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Bs(function(){Ta(null,t,null,null)}),n[Pr]=null}};function Ma(t){this._internalRoot=t}Ma.prototype.unstable_scheduleHydration=function(t){if(t){var n=ct();t={blockedOn:null,target:t,priority:n};for(var o=0;o<wr.length&&n!==0&&n<wr[o].priority;o++);wr.splice(o,0,t),o===0&&Wi(t)}};function Jc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function za(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function kf(){}function a0(t,n,o,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var P=Pa(p);u.call(P)}}var p=wf(n,a,t,0,null,!1,!1,"",kf);return t._reactRootContainer=p,t[Pr]=p.current,Zo(t.nodeType===8?t.parentNode:t),Bs(),p}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var g=a;a=function(){var P=Pa(w);g.call(P)}}var w=Kc(t,0,!1,null,null,!1,!1,"",kf);return t._reactRootContainer=w,t[Pr]=w.current,Zo(t.nodeType===8?t.parentNode:t),Bs(function(){Ta(n,w,o,a)}),w}function La(t,n,o,a,c){var u=o._reactRootContainer;if(u){var p=u;if(typeof c=="function"){var g=c;c=function(){var w=Pa(p);g.call(w)}}Ta(n,p,t,c)}else p=a0(o,n,t,c,a);return Pa(p)}Cs=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=Ee(n.pendingLanes);o!==0&&(lt(n,o|1),kn(n,ot()),(Ke&6)===0&&(wo=ot()+500,ss()))}break;case 13:Bs(function(){var a=Or(t,1);if(a!==null){var c=fn();ar(a,t,1,c)}}),Qc(t,1)}},Yr=function(t){if(t.tag===13){var n=Or(t,134217728);if(n!==null){var o=fn();ar(n,t,134217728,o)}Qc(t,134217728)}},$s=function(t){if(t.tag===13){var n=us(t),o=Or(t,n);if(o!==null){var a=fn();ar(o,t,n,a)}Qc(t,n)}},ct=function(){return De},Ct=function(t,n){var o=De;try{return De=t,n()}finally{De=o}},q=function(t,n,o){switch(n){case"input":if(Xn(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=ea(a);if(!c)throw Error(i(90));Ye(a),Xn(a,c)}}}break;case"textarea":un(t,o);break;case"select":n=o.value,n!=null&&Lt(t,!!o.multiple,n,!1)}},ws=Uc,gr=Bs;var l0={usingClientEntryPoint:!1,Events:[ni,ao,ea,mr,te,Uc]},gi={findFiberByHostInstance:Ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},c0={bundleType:gi.bundleType,version:gi.version,rendererPackageName:gi.rendererPackageName,rendererConfig:gi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:le.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=br(t),t===null?null:t.stateNode},findFiberByHostInstance:gi.findFiberByHostInstance||i0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Oa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Oa.isDisabled&&Oa.supportsFiber)try{Fn=Oa.inject(c0),Ft=Oa}catch{}}return Nn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=l0,Nn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Jc(n))throw Error(i(200));return o0(t,n,null,o)},Nn.createRoot=function(t,n){if(!Jc(t))throw Error(i(299));var o=!1,a="",c=jf;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=Kc(t,1,!1,null,null,o,!1,a,c),t[Pr]=n.current,Zo(t.nodeType===8?t.parentNode:t),new Xc(n)},Nn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=br(n),t=t===null?null:t.stateNode,t},Nn.flushSync=function(t){return Bs(t)},Nn.hydrate=function(t,n,o){if(!za(n))throw Error(i(200));return La(null,t,n,!0,o)},Nn.hydrateRoot=function(t,n,o){if(!Jc(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,u="",p=jf;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(u=o.identifierPrefix),o.onRecoverableError!==void 0&&(p=o.onRecoverableError)),n=wf(n,null,t,1,o??null,c,!1,u,p),t[Pr]=n.current,Zo(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new Ma(n)},Nn.render=function(t,n,o){if(!za(n))throw Error(i(200));return La(null,t,n,!1,o)},Nn.unmountComponentAtNode=function(t){if(!za(t))throw Error(i(40));return t._reactRootContainer?(Bs(function(){La(null,null,t,!1,function(){t._reactRootContainer=null,t[Pr]=null})}),!0):!1},Nn.unstable_batchedUpdates=Uc,Nn.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!za(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return La(t,n,o,!1,a)},Nn.version="18.3.1-next-f1338f8080-20240426",Nn}var Af;function y0(){if(Af)return tu.exports;Af=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(r){console.error(r)}}return e(),tu.exports=x0(),tu.exports}var Tf;function b0(){if(Tf)return Fa;Tf=1;var e=y0();return Fa.createRoot=e.createRoot,Fa.hydrateRoot=e.hydrateRoot,Fa}var v0=b0();const w0="modulepreload",S0=function(e){return"/"+e},Pf={},Js=function(r,i,l){let d=Promise.resolve();if(i&&i.length>0){let h=function(O){return Promise.all(O.map(T=>Promise.resolve(T).then(B=>({status:"fulfilled",value:B}),B=>({status:"rejected",reason:B}))))};document.getElementsByTagName("link");const y=document.querySelector("meta[property=csp-nonce]"),b=(y==null?void 0:y.nonce)||(y==null?void 0:y.getAttribute("nonce"));d=h(i.map(O=>{if(O=S0(O),O in Pf)return;Pf[O]=!0;const T=O.endsWith(".css"),B=T?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${O}"]${B}`))return;const U=document.createElement("link");if(U.rel=T?"stylesheet":w0,T||(U.as="script"),U.crossOrigin="",U.href=O,b&&U.setAttribute("nonce",b),document.head.appendChild(U),T)return new Promise((ne,re)=>{U.addEventListener("load",ne),U.addEventListener("error",()=>re(new Error(`Unable to preload CSS for ${O}`)))})}))}function f(h){const y=new Event("vite:preloadError",{cancelable:!0});if(y.payload=h,window.dispatchEvent(y),!y.defaultPrevented)throw h}return d.then(h=>{for(const y of h||[])y.status==="rejected"&&f(y.reason);return r().catch(f)})};var pt="-ms-",Mi="-moz-",Je="-webkit-",zh="comm",bl="rule",Yu="decl",j0="@import",k0="@namespace",Lh="@keyframes",N0="@layer",Oh=Math.abs,Ku=String.fromCharCode,$u=Object.assign;function _0(e,r){return Ht(e,0)^45?(((r<<2^Ht(e,0))<<2^Ht(e,1))<<2^Ht(e,2))<<2^Ht(e,3):0}function Fh(e){return e.trim()}function Vr(e,r){return(e=r.exec(e))?e[0]:e}function Be(e,r,i){return e.replace(r,i)}function Ja(e,r,i){return e.indexOf(r,i)}function Ht(e,r){return e.charCodeAt(r)|0}function Qs(e,r,i){return e.slice(r,i)}function lr(e){return e.length}function Dh(e){return e.length}function Ci(e,r){return r.push(e),e}function E0(e,r){return e.map(r).join("")}function Mf(e,r){return e.filter(function(i){return!Vr(i,r)})}var vl=1,zo=1,Bh=0,Qn=0,Pt=0,Fo="";function wl(e,r,i,l,d,f,h,y){return{value:e,root:r,parent:i,type:l,props:d,children:f,line:vl,column:zo,length:h,return:"",siblings:y}}function ms(e,r){return $u(wl("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},r)}function jo(e){for(;e.root;)e=ms(e.root,{children:[e]});Ci(e,e.siblings)}function C0(){return Pt}function $0(){return Pt=Qn>0?Ht(Fo,--Qn):0,zo--,Pt===10&&(zo=1,vl--),Pt}function dr(){return Pt=Qn<Bh?Ht(Fo,Qn++):0,zo++,Pt===10&&(zo=1,vl++),Pt}function xs(){return Ht(Fo,Qn)}function Za(){return Qn}function Sl(e,r){return Qs(Fo,e,r)}function Li(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function I0(e){return vl=zo=1,Bh=lr(Fo=e),Qn=0,[]}function R0(e){return Fo="",e}function su(e){return Fh(Sl(Qn-1,Iu(e===91?e+2:e===40?e+1:e)))}function A0(e){for(;(Pt=xs())&&Pt<33;)dr();return Li(e)>2||Li(Pt)>3?"":" "}function T0(e,r){for(;--r&&dr()&&!(Pt<48||Pt>102||Pt>57&&Pt<65||Pt>70&&Pt<97););return Sl(e,Za()+(r<6&&xs()==32&&dr()==32))}function Iu(e){for(;dr();)switch(Pt){case e:return Qn;case 34:case 39:e!==34&&e!==39&&Iu(Pt);break;case 40:e===41&&Iu(e);break;case 92:dr();break}return Qn}function P0(e,r){for(;dr()&&e+Pt!==57;)if(e+Pt===84&&xs()===47)break;return"/*"+Sl(r,Qn-1)+"*"+Ku(e===47?e:dr())}function M0(e){for(;!Li(xs());)dr();return Sl(e,Qn)}function z0(e){return R0(el("",null,null,null,[""],e=I0(e),0,[0],e))}function el(e,r,i,l,d,f,h,y,b){for(var O=0,T=0,B=h,U=0,ne=0,re=0,oe=1,L=1,V=1,_=0,I="",le=d,Y=f,X=l,ee=I;L;)switch(re=_,_=dr()){case 40:if(re!=108&&Ht(ee,B-1)==58){Ja(ee+=Be(su(_),"&","&\f"),"&\f",Oh(O?y[O-1]:0))!=-1&&(V=-1);break}case 34:case 39:case 91:ee+=su(_);break;case 9:case 10:case 13:case 32:ee+=A0(re);break;case 92:ee+=T0(Za()-1,7);continue;case 47:switch(xs()){case 42:case 47:Ci(L0(P0(dr(),Za()),r,i,b),b),(Li(re||1)==5||Li(xs()||1)==5)&&lr(ee)&&Qs(ee,-1,void 0)!==" "&&(ee+=" ");break;default:ee+="/"}break;case 123*oe:y[O++]=lr(ee)*V;case 125*oe:case 59:case 0:switch(_){case 0:case 125:L=0;case 59+T:V==-1&&(ee=Be(ee,/\f/g,"")),ne>0&&(lr(ee)-B||oe===0&&re===47)&&Ci(ne>32?Lf(ee+";",l,i,B-1,b):Lf(Be(ee," ","")+";",l,i,B-2,b),b);break;case 59:ee+=";";default:if(Ci(X=zf(ee,r,i,O,T,d,y,I,le=[],Y=[],B,f),f),_===123)if(T===0)el(ee,r,X,X,le,f,B,y,Y);else{switch(U){case 99:if(Ht(ee,3)===110)break;case 108:if(Ht(ee,2)===97)break;default:T=0;case 100:case 109:case 115:}T?el(e,X,X,l&&Ci(zf(e,X,X,0,0,d,y,I,d,le=[],B,Y),Y),d,Y,B,y,l?le:Y):el(ee,X,X,X,[""],Y,0,y,Y)}}O=T=ne=0,oe=V=1,I=ee="",B=h;break;case 58:B=1+lr(ee),ne=re;default:if(oe<1){if(_==123)--oe;else if(_==125&&oe++==0&&$0()==125)continue}switch(ee+=Ku(_),_*oe){case 38:V=T>0?1:(ee+="\f",-1);break;case 44:y[O++]=(lr(ee)-1)*V,V=1;break;case 64:xs()===45&&(ee+=su(dr())),U=xs(),T=B=lr(I=ee+=M0(Za())),_++;break;case 45:re===45&&lr(ee)==2&&(oe=0)}}return f}function zf(e,r,i,l,d,f,h,y,b,O,T,B){for(var U=d-1,ne=d===0?f:[""],re=Dh(ne),oe=0,L=0,V=0;oe<l;++oe)for(var _=0,I=Qs(e,U+1,U=Oh(L=h[oe])),le=e;_<re;++_)(le=Fh(L>0?ne[_]+" "+I:Be(I,/&\f/g,ne[_])))&&(b[V++]=le);return wl(e,r,i,d===0?bl:y,b,O,T,B)}function L0(e,r,i,l){return wl(e,r,i,zh,Ku(C0()),Qs(e,2,-2),0,l)}function Lf(e,r,i,l,d){return wl(e,r,i,Yu,Qs(e,0,l),Qs(e,l+1,-1),l,d)}function Hh(e,r,i){switch(_0(e,r)){case 5103:return Je+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Je+e+e;case 4855:return Je+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return Mi+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Je+e+Mi+e+pt+e+e;case 5936:switch(Ht(e,r+11)){case 114:return Je+e+pt+Be(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Je+e+pt+Be(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Je+e+pt+Be(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return Je+e+pt+e+e;case 6165:return Je+e+pt+"flex-"+e+e;case 5187:return Je+e+Be(e,/(\w+).+(:[^]+)/,Je+"box-$1$2"+pt+"flex-$1$2")+e;case 5443:return Je+e+pt+"flex-item-"+Be(e,/flex-|-self/g,"")+(Vr(e,/flex-|baseline/)?"":pt+"grid-row-"+Be(e,/flex-|-self/g,""))+e;case 4675:return Je+e+pt+"flex-line-pack"+Be(e,/align-content|flex-|-self/g,"")+e;case 5548:return Je+e+pt+Be(e,"shrink","negative")+e;case 5292:return Je+e+pt+Be(e,"basis","preferred-size")+e;case 6060:return Je+"box-"+Be(e,"-grow","")+Je+e+pt+Be(e,"grow","positive")+e;case 4554:return Je+Be(e,/([^-])(transform)/g,"$1"+Je+"$2")+e;case 6187:return Be(Be(Be(e,/(zoom-|grab)/,Je+"$1"),/(image-set)/,Je+"$1"),e,"")+e;case 5495:case 3959:return Be(e,/(image-set\([^]*)/,Je+"$1$`$1");case 4968:return Be(Be(e,/(.+:)(flex-)?(.*)/,Je+"box-pack:$3"+pt+"flex-pack:$3"),/space-between/,"justify")+Je+e+e;case 4200:if(!Vr(e,/flex-|baseline/))return pt+"grid-column-align"+Qs(e,r)+e;break;case 2592:case 3360:return pt+Be(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return r=d,Vr(l.props,/grid-\w+-end/)})?~Ja(e+(i=i[r].value),"span",0)?e:pt+Be(e,"-start","")+e+pt+"grid-row-span:"+(~Ja(i,"span",0)?Vr(i,/\d+/):+Vr(i,/\d+/)-+Vr(e,/\d+/))+";":pt+Be(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return Vr(l.props,/grid-\w+-start/)})?e:pt+Be(Be(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Be(e,/(.+)-inline(.+)/,Je+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(lr(e)-1-r>6)switch(Ht(e,r+1)){case 109:if(Ht(e,r+4)!==45)break;case 102:return Be(e,/(.+:)(.+)-([^]+)/,"$1"+Je+"$2-$3$1"+Mi+(Ht(e,r+3)==108?"$3":"$2-$3"))+e;case 115:return~Ja(e,"stretch",0)?Hh(Be(e,"stretch","fill-available"),r,i)+e:e}break;case 5152:case 5920:return Be(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,f,h,y,b,O){return pt+d+":"+f+O+(h?pt+d+"-span:"+(y?b:+b-+f)+O:"")+e});case 4949:if(Ht(e,r+6)===121)return Be(e,":",":"+Je)+e;break;case 6444:switch(Ht(e,Ht(e,14)===45?18:11)){case 120:return Be(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Je+(Ht(e,14)===45?"inline-":"")+"box$3$1"+Je+"$2$3$1"+pt+"$2box$3")+e;case 100:return Be(e,":",":"+pt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Be(e,"scroll-","scroll-snap-")+e}return e}function fl(e,r){for(var i="",l=0;l<e.length;l++)i+=r(e[l],l,e,r)||"";return i}function O0(e,r,i,l){switch(e.type){case N0:if(e.children.length)break;case j0:case k0:case Yu:return e.return=e.return||e.value;case zh:return"";case Lh:return e.return=e.value+"{"+fl(e.children,l)+"}";case bl:if(!lr(e.value=e.props.join(",")))return""}return lr(i=fl(e.children,l))?e.return=e.value+"{"+i+"}":""}function F0(e){var r=Dh(e);return function(i,l,d,f){for(var h="",y=0;y<r;y++)h+=e[y](i,l,d,f)||"";return h}}function D0(e){return function(r){r.root||(r=r.return)&&e(r)}}function B0(e,r,i,l){if(e.length>-1&&!e.return)switch(e.type){case Yu:e.return=Hh(e.value,e.length,i);return;case Lh:return fl([ms(e,{value:Be(e.value,"@","@"+Je)})],l);case bl:if(e.length)return E0(i=e.props,function(d){switch(Vr(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":jo(ms(e,{props:[Be(d,/:(read-\w+)/,":"+Mi+"$1")]})),jo(ms(e,{props:[d]})),$u(e,{props:Mf(i,l)});break;case"::placeholder":jo(ms(e,{props:[Be(d,/:(plac\w+)/,":"+Je+"input-$1")]})),jo(ms(e,{props:[Be(d,/:(plac\w+)/,":"+Mi+"$1")]})),jo(ms(e,{props:[Be(d,/:(plac\w+)/,pt+"input-$1")]})),jo(ms(e,{props:[d]})),$u(e,{props:Mf(i,l)});break}return""})}}var Po={};function Gr(e,...r){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${r.length>0?` Args: ${r.join(", ")}`:""}`)}var ou,iu;const Lo=typeof process<"u"&&Po!==void 0&&(Po.REACT_APP_SC_ATTR||Po.SC_ATTR)||"data-styled",Uh="active",Wh="data-styled-version",jl="6.6.0",Qu=`/*!sc*/
`,zi=typeof window<"u"&&typeof document<"u";if(!Qt.createContext)throw Gr(19);function Of(e){if(typeof process<"u"&&Po!==void 0){const r=Po[e];if(r!==void 0&&r!=="")return r!=="false"}}const H0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(iu=(ou=Of("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&ou!==void 0?ou:Of("SC_DISABLE_SPEEDY"))!==null&&iu!==void 0?iu:typeof process<"u"&&Po!==void 0&&!1),Vh="sc-keyframes-",U0={};let tl=new Map,hl=new Map,nl=1;const $i=e=>{if(tl.has(e))return tl.get(e);for(;hl.has(nl);)nl++;const r=nl++;return tl.set(e,r),hl.set(r,e),r},W0=e=>hl.get(e),V0=(e,r)=>{nl=r+1,tl.set(e,r),hl.set(r,e)},Xu=Object.freeze([]),Oo=Object.freeze({});function Gh(e,r,i=Oo){return e.theme!==i.theme&&e.theme||r||i.theme}const G0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,q0=/(^-|-$)/g;function qh(e){return e.replace(G0,"-").replace(q0,"")}const Y0=/(a)(d)/gi,Ff=e=>String.fromCharCode(e+(e>25?39:97));function Ju(e){let r,i="";for(r=Math.abs(e);r>52;r=r/52|0)i=Ff(r%52)+i;return(Ff(r%52)+i).replace(Y0,"$1-$2")}const Ru=5381,Ys=(e,r)=>{let i=r.length;for(;i;)e=33*e^r.charCodeAt(--i);return e},Yh=e=>Ys(Ru,e);function Zu(e){return Ju(Yh(e)>>>0)}function K0(e){return e.displayName||e.name||"Component"}function Au(e){return typeof e=="string"&&!0}function Q0(e){return Au(e)?`styled.${e}`:`Styled(${K0(e)})`}const Kh=Symbol.for("react.memo"),X0=Symbol.for("react.forward_ref"),J0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Z0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Qh={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},ex={[X0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Kh]:Qh};function Df(e){return("type"in(r=e)&&r.type.$$typeof)===Kh?Qh:"$$typeof"in e?ex[e.$$typeof]:J0;var r}const tx=Object.defineProperty,nx=Object.getOwnPropertyNames,rx=Object.getOwnPropertySymbols,sx=Object.getOwnPropertyDescriptor,ox=Object.getPrototypeOf,ix=Object.prototype;function Xh(e,r,i){if(typeof r!="string"){const l=ox(r);l&&l!==ix&&Xh(e,l,i);const d=nx(r).concat(rx(r)),f=Df(e),h=Df(r);for(let y=0;y<d.length;++y){const b=d[y];if(!(b in Z0||i&&i[b]||h&&b in h||f&&b in f)){const O=sx(r,b);try{tx(e,b,O)}catch{}}}}return e}function Do(e){return typeof e=="function"}const ax=Symbol.for("react.forward_ref");function ed(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===ax&&"styledComponentId"in e}function Ii(e,r){return e&&r?e+" "+r:e||r||""}function ml(e,r){return e.join("")}function Oi(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Tu(e,r,i=!1){if(!i&&!Oi(e)&&!Array.isArray(e))return r;if(Array.isArray(r))for(let l=0;l<r.length;l++)e[l]=Tu(e[l],r[l]);else if(Oi(r))for(const l in r)e[l]=Tu(e[l],r[l]);return e}function td(e,r){Object.defineProperty(e,"toString",{value:r})}const lx=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let r=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)r+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)r-=this.groupSizes[i];return this._cGroup=e,this._cIndex=r,r}insertRules(e,r){if(e>=this.groupSizes.length){const d=this.groupSizes,f=d.length;let h=f;for(;e>=h;)if(h<<=1,h<0)throw Gr(16,`${e}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let y=f;y<h;y++)this.groupSizes[y]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,f=r.length;d<f;d++)this.tag.insertRule(i,r[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const r=this.groupSizes[e],i=this.indexOfGroup(e),l=i+r;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);r>0&&this._cGroup>e&&(this._cIndex-=r)}}getGroup(e){let r="";if(e>=this.length||this.groupSizes[e]===0)return r;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let f=l;f<d;f++)r+=this.tag.getRule(f)+Qu;return r}},cx=`style[${Lo}][${Wh}="${jl}"]`,ux=new RegExp(`^${Lo}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Bf=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Pu=e=>{if(!e)return document;if(Bf(e))return e;if("getRootNode"in e){const r=e.getRootNode();if(Bf(r))return r}return document},dx=(e,r,i)=>{const l=i.split(",");let d;for(let f=0,h=l.length;f<h;f++)(d=l[f])&&e.registerName(r,d)},px=(e,r)=>{var i;const l=((i=r.textContent)!==null&&i!==void 0?i:"").split(Qu),d=[];for(let f=0,h=l.length;f<h;f++){const y=l[f].trim();if(!y)continue;const b=y.match(ux);if(b){const O=0|parseInt(b[1],10),T=b[2];O!==0&&(V0(T,O),dx(e,T,b[3]),e.getTag().insertRules(O,d)),d.length=0}else d.push(y)}},au=e=>{const i=Pu(e.options.target).querySelectorAll(cx);for(let l=0,d=i.length;l<d;l++){const f=i[l];f&&f.getAttribute(Lo)!==Uh&&(px(e,f),f.parentNode&&f.parentNode.removeChild(f))}};let yi=!1;function fx(){if(yi!==!1)return yi;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return yi=e.nonce||e.getAttribute("content")||void 0;const r=document.head.querySelector('meta[name="sc-nonce"]');if(r)return yi=r.getAttribute("content")||void 0}return yi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Jh=(e,r)=>{if(typeof document>"u")throw Gr(20);const i=document.head,l=e||i,d=document.createElement("style"),f=(b=>{const O=Array.from(b.querySelectorAll(`style[${Lo}]`));return O[O.length-1]})(l),h=f!==void 0?f.nextSibling:null;d.setAttribute(Lo,Uh),d.setAttribute(Wh,jl);const y=r||fx();return y&&d.setAttribute("nonce",y),l.insertBefore(d,h),d},hx=class{constructor(e,r){this.element=Jh(e,r),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let f=0,h=d.length;f<h;f++){const y=d[f];if(y.ownerNode===i)return y}throw Gr(17)})(this.element),this.length=0}insertRule(e,r){try{return this.sheet.insertRule(r,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const r=this.sheet.cssRules[e];return r&&r.cssText?r.cssText:""}},mx=class{constructor(e,r){this.element=Jh(e,r),this.nodes=this.element.childNodes,this.length=0}insertRule(e,r){if(e<=this.length&&e>=0){const i=document.createTextNode(r);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Hf=zi;const gx={isServer:!zi,useCSSOMInjection:!H0};class Di{static registerId(r){return $i(r)}constructor(r=Oo,i={},l){this.options=Object.assign(Object.assign({},gx),r),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!r.isServer,!this.server&&zi&&Hf&&(Hf=!1,au(this)),td(this,()=>(d=>{const f=d.getTag(),{length:h}=f;let y="";for(let b=0;b<h;b++){const O=W0(b);if(O===void 0)continue;const T=d.names.get(O);if(T===void 0||!T.size)continue;const B=f.getGroup(b);if(B.length===0)continue;const U=Lo+".g"+b+'[id="'+O+'"]';let ne="";for(const re of T)re.length>0&&(ne+=re+",");y+=B+U+'{content:"'+ne+'"}'+Qu}return y})(this))}rehydrate(){!this.server&&zi&&au(this)}reconstructWithOptions(r,i=!0){const l=new Di(Object.assign(Object.assign({},this.options),r),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&zi&&r.target!==this.options.target&&Pu(this.options.target)!==Pu(r.target)&&au(l),l}allocateGSInstance(r){return this.gs[r]=(this.gs[r]||0)+1}getTag(){return this.tag||(this.tag=(r=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new hx(l,d):new mx(l,d))(this.options),new lx(r)));var r}hasNameForId(r,i){var l,d;return(d=(l=this.names.get(r))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(r,i){$i(r),r.startsWith(Vh)&&this.keyframeIds.add(r);const l=this.names.get(r);l?l.add(i):this.names.set(r,new Set([i]))}insertRules(r,i,l){this.registerName(r,i),this.getTag().insertRules($i(r),l)}clearNames(r){this.names.has(r)&&this.names.get(r).clear()}clearRules(r){this.getTag().clearGroup($i(r)),this.clearNames(r)}clearTag(){this.tag=void 0}}const Zh=new WeakSet,xx={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function yx(e,r){return r==null||typeof r=="boolean"||r===""?"":typeof r!="number"||r===0||e in xx||e.startsWith("--")?String(r).trim():r+"px"}const Gs=47;function Uf(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let r="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);r+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return r.startsWith("ms-")?"-"+r:r}const em=Symbol.for("sc-keyframes");function bx(e){return typeof e=="object"&&e!==null&&em in e}function tm(e){return Do(e)&&!(e.prototype&&e.prototype.isReactComponent)}const nm=e=>e==null||e===!1||e==="",vx=Symbol.for("react.client.reference");function Wf(e){return e.$$typeof===vx}function rm(e,r){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!nm(l)&&(Array.isArray(l)&&Zh.has(l)||Do(l)?r.push(Uf(i)+":",l,";"):Oi(l)?(r.push(i+" {"),rm(l,r),r.push("}")):r.push(Uf(i)+": "+yx(i,l)+";"))}}function ys(e,r,i,l,d=[]){if(nm(e))return d;const f=typeof e;if(f==="string")return d.push(e),d;if(f==="function"){if(Wf(e))return d;if(tm(e)&&r){const h=e(r);return ys(h,r,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let h=0;h<e.length;h++)ys(e[h],r,i,l,d);return d}return ed(e)?(d.push(`.${e.styledComponentId}`),d):bx(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):Wf(e)?d:Oi(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(rm(e,d),d):(d.push(e.toString()),d)}const wx=Yh(jl);class Sx{constructor(r,i,l){this.rules=r,this.componentId=i,this.baseHash=Ys(wx,i),this.baseStyle=l,Di.registerId(i)}generateAndInjectStyles(r,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(r,i,l):"";{let f="";for(let h=0;h<this.rules.length;h++){const y=this.rules[h];if(typeof y=="string")f+=y;else if(y)if(tm(y)){const b=y(r);typeof b=="string"?f+=b:b!=null&&b!==!1&&(f+=ml(ys(b,r,i,l)))}else f+=ml(ys(y,r,i,l))}if(f){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+f:f;let y=this.dynamicNameCache.get(h);if(!y){if(y=Ju(Ys(Ys(this.baseHash,l.hash),f)>>>0),this.dynamicNameCache.size>=200){const b=this.dynamicNameCache.keys().next().value;b!==void 0&&this.dynamicNameCache.delete(b)}this.dynamicNameCache.set(h,y)}if(!i.hasNameForId(this.componentId,y)){const b=l(f,"."+y,void 0,this.componentId);i.insertRules(this.componentId,y,b)}d=Ii(d,y)}}return d}}const jx=/&/g;function sm(e,r){let i=0;for(;--r>=0&&e.charCodeAt(r)===92;)i++;return!(1&~i)}function lu(e){const r=e.length;let i="",l=0,d=0,f=0,h=!1,y=!1;for(let b=0;b<r;b++){const O=e.charCodeAt(b);if(f!==0||h||O!==Gs||e.charCodeAt(b+1)!==42)if(h)O===42&&e.charCodeAt(b+1)===Gs&&(h=!1,b++);else if(O!==34&&O!==39||sm(e,b)){if(f===0)if(O===123)d++;else if(O===125){if(d--,d<0){y=!0;let T=b+1;for(;T<r;){const B=e.charCodeAt(T);if(B===59||B===10)break;T++}T<r&&e.charCodeAt(T)===59&&T++,d=0,b=T-1,l=T;continue}d===0&&(i+=e.substring(l,b+1),l=b+1)}else O===59&&d===0&&(i+=e.substring(l,b+1),l=b+1)}else f===0?f=O:f===O&&(f=0);else h=!0,b++}return y||d!==0||f!==0?(l<r&&d===0&&f===0&&(i+=e.substring(l)),i):e}function om(e,r){const i=r+" ",l=","+i;for(let d=0;d<e.length;d++){const f=e[d];if(f.type==="rule"){f.value=(i+f.value).replaceAll(",",l);const h=f.props,y=[];for(let b=0;b<h.length;b++)y[b]=i+h[b];f.props=y}Array.isArray(f.children)&&f.type!=="@keyframes"&&om(f.children,r)}return e}function kx({options:e=Oo,plugins:r=Xu}=Oo){let i,l,d;const f=(U,ne,re)=>re.startsWith(l)&&re.endsWith(l)&&re.replaceAll(l,"").length>0?`.${i}`:U,h=r.slice();h.push(U=>{U.type===bl&&U.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),U.props[0]=U.props[0].replace(jx,l).replace(d,f))}),e.prefix&&h.push(B0),h.push(O0);let y=[];const b=F0(h.concat(D0(U=>y.push(U)))),O=(U,ne="",re="",oe="&")=>{i=oe,l=ne,d=void 0;const L=(function(_){const I=_.indexOf("//")!==-1,le=_.indexOf("}")!==-1;if(!I&&!le)return _;if(!I)return lu(_);const Y=_.length;let X="",ee=0,Z=0,m=0,Te=0,Ce=0,be=!1;for(;Z<Y;){const G=_.charCodeAt(Z);if(G!==34&&G!==39||sm(_,Z))if(m===0)if(G===Gs&&Z+1<Y&&_.charCodeAt(Z+1)===42){for(Z+=2;Z+1<Y&&(_.charCodeAt(Z)!==42||_.charCodeAt(Z+1)!==Gs);)Z++;Z+=2}else if(G!==40)if(G!==41)if(Te>0)Z++;else if(G===42&&Z+1<Y&&_.charCodeAt(Z+1)===Gs)X+=_.substring(ee,Z),Z+=2,ee=Z,be=!0;else if(G===Gs&&Z+1<Y&&_.charCodeAt(Z+1)===Gs){for(X+=_.substring(ee,Z);Z<Y&&_.charCodeAt(Z)!==10;)Z++;ee=Z,be=!0}else G===123?Ce++:G===125&&Ce--,Z++;else Te>0&&Te--,Z++;else Te++,Z++;else Z++;else m===0?m=G:m===G&&(m=0),Z++}return be?(ee<Y&&(X+=_.substring(ee)),Ce===0?X:lu(X)):Ce===0?_:lu(_)})(U);let V=z0(re||ne?re+" "+ne+" { "+L+" }":L);return e.namespace&&(V=om(V,e.namespace)),y=[],fl(V,b),y},T=e;let B=Ru;for(let U=0;U<r.length;U++)r[U].name||Gr(15),B=Ys(B,r[U].name);return T!=null&&T.namespace&&(B=Ys(B,T.namespace)),T!=null&&T.prefix&&(B=Ys(B,"p")),O.hash=B!==Ru?B.toString():"",O}const Nx=new Di,Mu=kx(),im=Qt.createContext({shouldForwardProp:void 0,styleSheet:Nx,stylis:Mu,stylisPlugins:void 0});im.Consumer;function am(){return Qt.useContext(im)}const Fi=Qt.createContext(void 0);Fi.Consumer;function rl(e){const r=Qt.useContext(Fi),i=Qt.useMemo(()=>(function(l,d){if(!l)throw Gr(14);if(Do(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw Gr(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,r),[e.theme,r]);return e.children?Qt.createElement(Fi.Provider,{value:i},e.children):null}const cu={};function _x(e,r){const i=typeof e!="string"?"sc":qh(e);cu[i]=(cu[i]||0)+1;const l=i+"-"+Zu(jl+i+cu[i]);return r?r+"-"+l:l}function Ex(e,r,i){const l=ed(e),d=e,f=!Au(e),{attrs:h=Xu,componentId:y=_x(r.displayName,r.parentComponentId),displayName:b=Q0(e)}=r,O=r.displayName&&r.componentId?qh(r.displayName)+"-"+r.componentId:r.componentId||y,T=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:B}=r;if(l&&d.shouldForwardProp){const oe=d.shouldForwardProp;if(r.shouldForwardProp){const L=r.shouldForwardProp;B=(V,_)=>oe(V,_)&&L(V,_)}else B=oe}const U=new Sx(i,O,l?d.componentStyle:void 0);function ne(oe,L){return(function(V,_,I){const{attrs:le,componentStyle:Y,defaultProps:X,foldedComponentIds:ee,styledComponentId:Z,target:m}=V,Te=Qt.useContext(Fi),Ce=am(),be=V.shouldForwardProp||Ce.shouldForwardProp,G=Gh(_,Te,X)||Oo,[se,Ae]=(function(v,z,Se){const ce=Object.assign(Object.assign({},z),{className:void 0,theme:Se});let Re=null;const he=v.length>1;for(let de=0;de<v.length;de++){const ye=v[de],me=Do(ye)?ye(he?Object.assign({},ce):ce):ye;for(const C in me)C==="className"?ce.className=Ii(ce.className,me[C]):C==="style"?ce.style=Object.assign(Object.assign({},ce.style),me[C]):me[C]===void 0?C in ce&&(ce[C]!==void 0&&(Re||(Re=[])).push(C),ce[C]=void 0):ce[C]=me[C]}return"className"in z&&typeof z.className=="string"&&(ce.className=Ii(ce.className,z.className)),[ce,Re]})(le,_,G),Fe=Y.generateAndInjectStyles(se,Ce.styleSheet,Ce.stylis),_e=se.as||m,A=Au(_e),D=(function(v,z,Se,ce,Re,he){const de={};for(const ye in v)ye[0]==="$"||ye==="as"||ye==="theme"&&v.theme===Se||(ye==="forwardedAs"?v.forwardedAs!==void 0&&(de.as=v.forwardedAs):v[ye]===void 0?ye==="className"||Re||he!==null&&he.indexOf(ye)!==-1||ce&&!ce(ye,z)||(de[ye]=void 0):ce&&!ce(ye,z)||(de[ye]=v[ye]));return de})(se,_e,G,be,A,Ae);let M=Ii(ee,Z);return Fe&&(M+=" "+Fe),se.className&&(M+=" "+se.className),D[A&&_e.includes("-")?"class":"className"]=M,I&&(D.ref=I),j.createElement(_e,D)})(re,oe,L)}ne.displayName=b;let re=Qt.forwardRef(ne);return re.attrs=T,re.componentStyle=U,re.displayName=b,re.shouldForwardProp=B,re.foldedComponentIds=l?Ii(d.foldedComponentIds,d.styledComponentId):"",re.styledComponentId=O,re.target=l?d.target:e,Object.defineProperty(re,"defaultProps",{get(){return this._foldedDefaultProps},set(oe){this._foldedDefaultProps=l?(function(L,...V){for(const _ of V)Tu(L,_,!0);return L})({},d.defaultProps,oe):oe}}),td(re,()=>`.${re.styledComponentId}`),f&&Xh(re,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),re}var Cx=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Vf(e,r){const i=[e[0]];for(let l=0,d=r.length;l<d;l+=1)i.push(r[l],e[l+1]);return i}const Gf=e=>(Zh.add(e),e);function nd(e,...r){if(Do(e)||Oi(e))return Gf(ys(Vf(Xu,[e,...r])));const i=e;return r.length===0&&i.length===1&&typeof i[0]=="string"?ys(i):Gf(ys(Vf(i,r)))}function zu(e,r,i=Oo){if(!r)throw Gr(1,r);const l=(d,...f)=>e(r,i,nd(d,...f));return l.attrs=d=>zu(e,r,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>zu(e,r,Object.assign(Object.assign({},i),d)),l}const lm=e=>zu(Ex,e),N=lm;Cx.forEach(e=>{N[e]=lm(e)});class $x{constructor(r,i){this.instanceRules=new Map,this.rules=r,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const f=l[d];if(Do(f)&&!ed(f))return!1}return!0})(r),Di.registerId(this.componentId)}removeStyles(r,i){this.instanceRules.delete(r),this.rebuildGroup(i)}renderStyles(r,i,l,d){const f=this.componentId;if(this.isStatic){if(l.hasNameForId(f,f+r))this.instanceRules.has(r)||this.computeRules(r,i,l,d);else{const y=this.computeRules(r,i,l,d);l.insertRules(f,y.name,y.rules)}return}const h=this.instanceRules.get(r);if(this.computeRules(r,i,l,d),!l.server&&h){const y=h.rules,b=this.instanceRules.get(r).rules;if(y.length===b.length){let O=!0;for(let T=0;T<y.length;T++)if(y[T]!==b[T]){O=!1;break}if(O)return}}this.rebuildGroup(l)}computeRules(r,i,l,d){const f=ml(ys(this.rules,i,l,d)),h={name:this.componentId+r,rules:d(f,"")};return this.instanceRules.set(r,h),h}rebuildGroup(r){const i=this.componentId;r.clearRules(i);for(const l of this.instanceRules.values())r.insertRules(i,l.name,l.rules)}}function Ix(e,...r){const i=nd(e,...r),l=`sc-global-${Zu(JSON.stringify(i))}`,d=new $x(i,l),f=y=>{const b=am(),O=Qt.useContext(Fi);let T;{const B=Qt.useRef(null);B.current===null&&(B.current=b.styleSheet.allocateGSInstance(l)),T=B.current}b.styleSheet.server&&h(T,y,b.styleSheet,O,b.stylis);{const B=d.isStatic?[T,b.styleSheet,d]:[T,y,b.styleSheet,O,b.stylis,d],U=Qt.useRef(d);Qt.useLayoutEffect(()=>{b.styleSheet.server||(U.current!==d&&(b.styleSheet.clearRules(l),U.current=d),h(T,y,b.styleSheet,O,b.stylis))},B),Qt.useLayoutEffect(()=>()=>{b.styleSheet.server||d.removeStyles(T,b.styleSheet)},[T,b.styleSheet,d])}return b.styleSheet.server&&d.instanceRules.delete(T),null};function h(y,b,O,T,B){if(d.isStatic)d.renderStyles(y,U0,O,B);else{const U=Object.assign(Object.assign({},b),{theme:Gh(b,T,f.defaultProps)});d.renderStyles(y,U,O,B)}}return Qt.memo(f)}var cm;class Rx{constructor(r,i){this[cm]=!0,this.inject=(l,d=Mu)=>{const f=this.getName(d);if(!l.hasNameForId(this.id,f)){const h=d(this.rules,f,"@keyframes");l.insertRules(this.id,f,h)}},this.name=r,this.id=Vh+r,this.rules=i,$i(this.id),td(this,()=>{throw Gr(12,String(this.name))})}getName(r=Mu){return r.hash?this.name+Ju(+r.hash>>>0):this.name}}function Bi(e,...r){const i=ml(nd(e,...r)),l=Zu(i);return new Rx(l,i)}cm=em;const pe={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},Ax={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function rd(e,r="2.3.0"){if(!e||typeof e!="string")return!1;const i=f=>{const h=String(f).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=i(e),d=i(r);if(!l||!d)return!1;for(let f=0;f<3;f+=1){if(l[f]<d[f])return!0;if(l[f]>d[f])return!1}return!1}function ge(e){if(!e||typeof e!="string")return e||"";if(!e.includes("Ã")&&!e.includes("Â"))return e;try{const r=new Uint8Array(e.length);for(let l=0;l<e.length;l++)r[l]=e.charCodeAt(l)&255;const i=new TextDecoder("utf-8",{fatal:!1}).decode(r);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const sl=Ix`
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
`,Cr=Object.create(null);Cr.open="0";Cr.close="1";Cr.ping="2";Cr.pong="3";Cr.message="4";Cr.upgrade="5";Cr.noop="6";const ol=Object.create(null);Object.keys(Cr).forEach(e=>{ol[Cr[e]]=e});const Lu={type:"error",data:"parser error"},um=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",dm=typeof ArrayBuffer=="function",pm=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,sd=({type:e,data:r},i,l)=>um&&r instanceof Blob?i?l(r):qf(r,l):dm&&(r instanceof ArrayBuffer||pm(r))?i?l(r):qf(new Blob([r]),l):l(Cr[e]+(r||"")),qf=(e,r)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];r("b"+(l||""))},i.readAsDataURL(e)};function Yf(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let uu;function Tx(e,r){if(um&&e.data instanceof Blob)return e.data.arrayBuffer().then(Yf).then(r);if(dm&&(e.data instanceof ArrayBuffer||pm(e.data)))return r(Yf(e.data));sd(e,!1,i=>{uu||(uu=new TextEncoder),r(uu.encode(i))})}const Kf="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ri=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<Kf.length;e++)Ri[Kf.charCodeAt(e)]=e;const Px=e=>{let r=e.length*.75,i=e.length,l,d=0,f,h,y,b;e[e.length-1]==="="&&(r--,e[e.length-2]==="="&&r--);const O=new ArrayBuffer(r),T=new Uint8Array(O);for(l=0;l<i;l+=4)f=Ri[e.charCodeAt(l)],h=Ri[e.charCodeAt(l+1)],y=Ri[e.charCodeAt(l+2)],b=Ri[e.charCodeAt(l+3)],T[d++]=f<<2|h>>4,T[d++]=(h&15)<<4|y>>2,T[d++]=(y&3)<<6|b&63;return O},Mx=typeof ArrayBuffer=="function",od=(e,r)=>{if(typeof e!="string")return{type:"message",data:fm(e,r)};const i=e.charAt(0);return i==="b"?{type:"message",data:zx(e.substring(1),r)}:ol[i]?e.length>1?{type:ol[i],data:e.substring(1)}:{type:ol[i]}:Lu},zx=(e,r)=>{if(Mx){const i=Px(e);return fm(i,r)}else return{base64:!0,data:e}},fm=(e,r)=>{switch(r){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},hm="",Lx=(e,r)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((f,h)=>{sd(f,!1,y=>{l[h]=y,++d===i&&r(l.join(hm))})})},Ox=(e,r)=>{const i=e.split(hm),l=[];for(let d=0;d<i.length;d++){const f=od(i[d],r);if(l.push(f),f.type==="error")break}return l};function Fx(){return new TransformStream({transform(e,r){Tx(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const f=new DataView(d.buffer);f.setUint8(0,126),f.setUint16(1,l)}else{d=new Uint8Array(9);const f=new DataView(d.buffer);f.setUint8(0,127),f.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),r.enqueue(d),r.enqueue(i)})}})}let du;function Da(e){return e.reduce((r,i)=>r+i.length,0)}function Ba(e,r){if(e[0].length===r)return e.shift();const i=new Uint8Array(r);let l=0;for(let d=0;d<r;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function Dx(e,r){du||(du=new TextDecoder);const i=[];let l=0,d=-1,f=!1;return new TransformStream({transform(h,y){for(i.push(h);;){if(l===0){if(Da(i)<1)break;const b=Ba(i,1);f=(b[0]&128)===128,d=b[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(Da(i)<2)break;const b=Ba(i,2);d=new DataView(b.buffer,b.byteOffset,b.length).getUint16(0),l=3}else if(l===2){if(Da(i)<8)break;const b=Ba(i,8),O=new DataView(b.buffer,b.byteOffset,b.length),T=O.getUint32(0);if(T>Math.pow(2,21)-1){y.enqueue(Lu);break}d=T*Math.pow(2,32)+O.getUint32(4),l=3}else{if(Da(i)<d)break;const b=Ba(i,d);y.enqueue(od(f?b:du.decode(b),r)),l=0}if(d===0||d>e){y.enqueue(Lu);break}}}})}const mm=4;function Mt(e){if(e)return Bx(e)}function Bx(e){for(var r in Mt.prototype)e[r]=Mt.prototype[r];return e}Mt.prototype.on=Mt.prototype.addEventListener=function(e,r){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(r),this};Mt.prototype.once=function(e,r){function i(){this.off(e,i),r.apply(this,arguments)}return i.fn=r,this.on(e,i),this};Mt.prototype.off=Mt.prototype.removeListener=Mt.prototype.removeAllListeners=Mt.prototype.removeEventListener=function(e,r){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===r||l.fn===r){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Mt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var r=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)r[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,r)}return this};Mt.prototype.emitReserved=Mt.prototype.emit;Mt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Mt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const kl=typeof Promise=="function"&&typeof Promise.resolve=="function"?r=>Promise.resolve().then(r):(r,i)=>i(r,0),Kn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),Hx="arraybuffer";function gm(e,...r){return r.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const Ux=Kn.setTimeout,Wx=Kn.clearTimeout;function Nl(e,r){r.useNativeTimers?(e.setTimeoutFn=Ux.bind(Kn),e.clearTimeoutFn=Wx.bind(Kn)):(e.setTimeoutFn=Kn.setTimeout.bind(Kn),e.clearTimeoutFn=Kn.clearTimeout.bind(Kn))}const Vx=1.33;function Gx(e){return typeof e=="string"?qx(e):Math.ceil((e.byteLength||e.size)*Vx)}function qx(e){let r=0,i=0;for(let l=0,d=e.length;l<d;l++)r=e.charCodeAt(l),r<128?i+=1:r<2048?i+=2:r<55296||r>=57344?i+=3:(l++,i+=4);return i}function xm(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Yx(e){let r="";for(let i in e)e.hasOwnProperty(i)&&(r.length&&(r+="&"),r+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return r}function Kx(e){let r={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let f=i[l].split("=");r[decodeURIComponent(f[0])]=decodeURIComponent(f[1])}return r}class Qx extends Error{constructor(r,i,l){super(r),this.description=i,this.context=l,this.type="TransportError"}}class id extends Mt{constructor(r){super(),this.writable=!1,Nl(this,r),this.opts=r,this.query=r.query,this.socket=r.socket,this.supportsBinary=!r.forceBase64}onError(r,i,l){return super.emitReserved("error",new Qx(r,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(r){this.readyState==="open"&&this.write(r)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(r){const i=od(r,this.socket.binaryType);this.onPacket(i)}onPacket(r){super.emitReserved("packet",r)}onClose(r){this.readyState="closed",super.emitReserved("close",r)}pause(r){}createUri(r,i={}){return r+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const r=this.opts.hostname;return r.indexOf(":")===-1?r:"["+r+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(r){const i=Yx(r);return i.length?"?"+i:""}}class Xx extends id{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(r){this.readyState="pausing";const i=()=>{this.readyState="paused",r()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(r){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};Ox(r,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const r=()=>{this.write([{type:"close"}])};this.readyState==="open"?r():this.once("open",r)}write(r){this.writable=!1,Lx(r,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const r=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=xm()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(r,i)}}let ym=!1;try{ym=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Jx=ym;function Zx(){}class ey extends Xx{constructor(r){if(super(r),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&r.hostname!==location.hostname||l!==r.port}}doWrite(r,i){const l=this.request({method:"POST",data:r});l.on("success",i),l.on("error",(d,f)=>{this.onError("xhr post error",d,f)})}doPoll(){const r=this.request();r.on("data",this.onData.bind(this)),r.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=r}}class Er extends Mt{constructor(r,i,l){super(),this.createRequest=r,Nl(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var r;const i=gm(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(r=this._opts.cookieJar)===null||r===void 0||r.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Er.requestsCount++,Er.requests[this._index]=this)}_onError(r){this.emitReserved("error",r,this._xhr),this._cleanup(!0)}_cleanup(r){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Zx,r)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Er.requests[this._index],this._xhr=null}}_onLoad(){const r=this._xhr.responseText;r!==null&&(this.emitReserved("data",r),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Er.requestsCount=0;Er.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Qf);else if(typeof addEventListener=="function"){const e="onpagehide"in Kn?"pagehide":"unload";addEventListener(e,Qf,!1)}}function Qf(){for(let e in Er.requests)Er.requests.hasOwnProperty(e)&&Er.requests[e].abort()}const ty=(function(){const e=bm({xdomain:!1});return e&&e.responseType!==null})();class ny extends ey{constructor(r){super(r);const i=r&&r.forceBase64;this.supportsBinary=ty&&!i}request(r={}){return Object.assign(r,{xd:this.xd},this.opts),new Er(bm,this.uri(),r)}}function bm(e){const r=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!r||Jx))return new XMLHttpRequest}catch{}if(!r)try{return new Kn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const vm=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class ry extends id{get name(){return"websocket"}doOpen(){const r=this.uri(),i=this.opts.protocols,l=vm?{}:gm(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(r,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=r=>this.onClose({description:"websocket connection closed",context:r}),this.ws.onmessage=r=>this.onData(r.data),this.ws.onerror=r=>this.onError("websocket error",r)}write(r){this.writable=!1;for(let i=0;i<r.length;i++){const l=r[i],d=i===r.length-1;sd(l,this.supportsBinary,f=>{try{this.doWrite(l,f)}catch{}d&&kl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const r=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=xm()),this.supportsBinary||(i.b64=1),this.createUri(r,i)}}const pu=Kn.WebSocket||Kn.MozWebSocket;class sy extends ry{createSocket(r,i,l){return vm?new pu(r,i,l):i?new pu(r,i):new pu(r)}doWrite(r,i){this.ws.send(i)}}class oy extends id{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(r){return this.emitReserved("error",r)}this._transport.closed.then(()=>{this.onClose()}).catch(r=>{this.onError("webtransport error",r)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(r=>{const i=Dx(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=r.readable.pipeThrough(i).getReader(),d=Fx();d.readable.pipeTo(r.writable),this._writer=d.writable.getWriter();const f=()=>{l.read().then(({done:y,value:b})=>{y||(this.onPacket(b),f())}).catch(y=>{})};f();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(r){this.writable=!1;for(let i=0;i<r.length;i++){const l=r[i],d=i===r.length-1;this._writer.write(l).then(()=>{d&&kl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var r;(r=this._transport)===null||r===void 0||r.close()}}const iy={websocket:sy,webtransport:oy,polling:ny},ay=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,ly=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Ou(e){if(e.length>8e3)throw"URI too long";const r=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=ay.exec(e||""),f={},h=14;for(;h--;)f[ly[h]]=d[h]||"";return i!=-1&&l!=-1&&(f.source=r,f.host=f.host.substring(1,f.host.length-1).replace(/;/g,":"),f.authority=f.authority.replace("[","").replace("]","").replace(/;/g,":"),f.ipv6uri=!0),f.pathNames=cy(f,f.path),f.queryKey=uy(f,f.query),f}function cy(e,r){const i=/\/{2,9}/g,l=r.replace(i,"/").split("/");return(r.slice(0,1)=="/"||r.length===0)&&l.splice(0,1),r.slice(-1)=="/"&&l.splice(l.length-1,1),l}function uy(e,r){const i={};return r.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,f){d&&(i[d]=f)}),i}const Fu=typeof addEventListener=="function"&&typeof removeEventListener=="function",il=[];Fu&&addEventListener("offline",()=>{il.forEach(e=>e())},!1);let wm=class Ro extends Mt{constructor(r,i={}){var l,d;if(super(),this.binaryType=Hx,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,r&&typeof r=="object"&&(i=r,r=null),r){const f=Ou(r);i.hostname=f.host,i.secure=f.protocol==="https"||f.protocol==="wss",i.port=f.port,f.query&&(i.query=f.query)}else i.host&&(i.hostname=Ou(i.host).host);if(Nl(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(f=>{const h=f.prototype.name;this.transports.push(h),this._transportsByName[h]=f})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=iy),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Kx(this.opts.query)),Fu&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},il.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(r){const i=Object.assign({},this.opts.query);i.EIO=mm,i.transport=r,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[r]);return new this._transportsByName[r](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const r=this.opts.rememberUpgrade&&Ro.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(r);i.open(),this.setTransport(i)}setTransport(r){this.transport&&this.transport.removeAllListeners(),this.transport=r,r.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(r){let i=this.createTransport(r),l=!1;Ro.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",B=>{if(!l)if(B.type==="pong"&&B.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;Ro.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(T(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const U=new Error("probe error");U.transport=i.name,this.emitReserved("upgradeError",U)}}))};function f(){l||(l=!0,T(),i.close(),i=null)}const h=B=>{const U=new Error("probe error: "+B);U.transport=i.name,f(),this.emitReserved("upgradeError",U)};function y(){h("transport closed")}function b(){h("socket closed")}function O(B){i&&B.name!==i.name&&f()}const T=()=>{i.removeListener("open",d),i.removeListener("error",h),i.removeListener("close",y),this.off("close",b),this.off("upgrading",O)};i.once("open",d),i.once("error",h),i.once("close",y),this.once("close",b),this.once("upgrading",O),this._upgrades.indexOf("webtransport")!==-1&&r!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",Ro.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let r=0;r<this._upgrades.length;r++)this._probe(this._upgrades[r])}_onPacket(r){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",r),this.emitReserved("heartbeat"),r.type){case"open":this.onHandshake(JSON.parse(r.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=r.data,this._onError(i);break;case"message":this.emitReserved("data",r.data),this.emitReserved("message",r.data);break}}onHandshake(r){this.emitReserved("handshake",r),this.id=r.sid,this.transport.query.sid=r.sid,this._upgrades=this._filterUpgrades(r.upgrades),this._pingInterval=r.pingInterval,this._pingTimeout=r.pingTimeout,this._maxPayload=r.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const r=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+r,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},r),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const r=this._getWritablePackets();this.transport.send(r),this._prevBufferLen=r.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=Gx(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const r=Date.now()>this._pingTimeoutTime;return r&&(this._pingTimeoutTime=0,kl(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),r}write(r,i,l){return this._sendPacket("message",r,i,l),this}send(r,i,l){return this._sendPacket("message",r,i,l),this}_sendPacket(r,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const f={type:r,data:i,options:l};this.emitReserved("packetCreate",f),this.writeBuffer.push(f),d&&this.once("flush",d),this.flush()}close(){const r=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),r()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():r()}):this.upgrading?l():r()),this}_onError(r){if(Ro.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",r),this._onClose("transport error",r)}_onClose(r,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Fu&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=il.indexOf(this._offlineEventListener);l!==-1&&il.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",r,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(r){const i=[];for(let l=0;l<r.length;l++)~this.transports.indexOf(r[l])&&i.push(r[l]);return i}};wm.protocol=mm;function dy(e,r="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=Ou(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const f=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+f+":"+l.port+r,l.href=l.protocol+"://"+f+(i&&i.port===l.port?"":":"+l.port),l}const py=typeof ArrayBuffer=="function",fy=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Sm=Object.prototype.toString,hy=typeof Blob=="function"||typeof Blob<"u"&&Sm.call(Blob)==="[object BlobConstructor]",my=typeof File=="function"||typeof File<"u"&&Sm.call(File)==="[object FileConstructor]";function ad(e){return py&&(e instanceof ArrayBuffer||fy(e))||hy&&e instanceof Blob||my&&e instanceof File}function al(e,r){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(al(e[i]))return!0;return!1}if(ad(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return al(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&al(e[i]))return!0;return!1}function gy(e){const r=[],i=e.data,l=e;return l.data=ll(i,r),l.attachments=r.length,{packet:l,buffers:r}}function ll(e,r,i){if(!e)return e;if(ad(e)){const l={_placeholder:!0,num:r.length};return r.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=ll(e[d],r);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return ll(e.toJSON(),r,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=ll(e[d],r));return l}return e}function xy(e,r){return e.data=Du(e.data,r),delete e.attachments,e}function Du(e,r){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<r.length)return r[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=Du(e[i],r);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=Du(e[i],r));return e}const yy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var qe;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(qe||(qe={}));class by{constructor(r){this.replacer=r}encode(r){return(r.type===qe.EVENT||r.type===qe.ACK)&&al(r)?this.encodeAsBinary({type:r.type===qe.EVENT?qe.BINARY_EVENT:qe.BINARY_ACK,nsp:r.nsp,data:r.data,id:r.id}):[this.encodeAsString(r)]}encodeAsString(r){let i=""+r.type;return(r.type===qe.BINARY_EVENT||r.type===qe.BINARY_ACK)&&(i+=r.attachments+"-"),r.nsp&&r.nsp!=="/"&&(i+=r.nsp+","),r.id!=null&&(i+=r.id),r.data!=null&&(i+=JSON.stringify(r.data,this.replacer)),i}encodeAsBinary(r){const i=gy(r),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class ld extends Mt{constructor(r){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof r=="function"?{reviver:r}:r)}add(r){let i;if(typeof r=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(r);const l=i.type===qe.BINARY_EVENT;l||i.type===qe.BINARY_ACK?(i.type=l?qe.EVENT:qe.ACK,this.reconstructor=new vy(i)):super.emitReserved("decoded",i)}else if(ad(r)||r.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(r),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+r)}decodeString(r){let i=0;const l={type:Number(r.charAt(0))};if(qe[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===qe.BINARY_EVENT||l.type===qe.BINARY_ACK){const f=i+1;for(;r.charAt(++i)!=="-"&&i!=r.length;);const h=r.substring(f,i);if(h!=Number(h)||r.charAt(i)!=="-")throw new Error("Illegal attachments");const y=Number(h);if(!wy(y)||y<1)throw new Error("Illegal attachments");if(y>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=y}if(r.charAt(i+1)==="/"){const f=i+1;for(;++i&&!(r.charAt(i)===","||i===r.length););l.nsp=r.substring(f,i)}else l.nsp="/";const d=r.charAt(i+1);if(d!==""&&Number(d)==d){const f=i+1;for(;++i;){const h=r.charAt(i);if(h==null||Number(h)!=h){--i;break}if(i===r.length)break}l.id=Number(r.substring(f,i+1))}if(r.charAt(++i)){const f=this.tryParse(r.substr(i));if(ld.isPayloadValid(l.type,f))l.data=f;else throw new Error("invalid payload")}return l}tryParse(r){try{return JSON.parse(r,this.opts.reviver)}catch{return!1}}static isPayloadValid(r,i){switch(r){case qe.CONNECT:return Xf(i);case qe.DISCONNECT:return i===void 0;case qe.CONNECT_ERROR:return typeof i=="string"||Xf(i);case qe.EVENT:case qe.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&yy.indexOf(i[0])===-1);case qe.ACK:case qe.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class vy{constructor(r){this.packet=r,this.buffers=[],this.reconPack=r}takeBinaryData(r){if(this.buffers.push(r),this.buffers.length===this.reconPack.attachments){const i=xy(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const wy=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function Xf(e){return Object.prototype.toString.call(e)==="[object Object]"}const Sy=Object.freeze(Object.defineProperty({__proto__:null,Decoder:ld,Encoder:by,get PacketType(){return qe}},Symbol.toStringTag,{value:"Module"}));function cr(e,r,i){return e.on(r,i),function(){e.off(r,i)}}const jy=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class jm extends Mt{constructor(r,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=r,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const r=this.io;this.subs=[cr(r,"open",this.onopen.bind(this)),cr(r,"packet",this.onpacket.bind(this)),cr(r,"error",this.onerror.bind(this)),cr(r,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...r){return r.unshift("message"),this.emit.apply(this,r),this}emit(r,...i){var l,d,f;if(jy.hasOwnProperty(r))throw new Error('"'+r.toString()+'" is a reserved event name');if(i.unshift(r),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const h={type:qe.EVENT,data:i};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const T=this.ids++,B=i.pop();this._registerAckCallback(T,B),h.id=T}const y=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,b=this.connected&&!(!((f=this.io.engine)===null||f===void 0)&&f._hasPingExpired());return this.flags.volatile&&!y||(b?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(r,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[r]=i;return}const f=this.io.setTimeoutFn(()=>{delete this.acks[r];for(let y=0;y<this.sendBuffer.length;y++)this.sendBuffer[y].id===r&&this.sendBuffer.splice(y,1);i.call(this,new Error("operation has timed out"))},d),h=(...y)=>{this.io.clearTimeoutFn(f),i.apply(this,y)};h.withError=!0,this.acks[r]=h}emitWithAck(r,...i){return new Promise((l,d)=>{const f=(h,y)=>h?d(h):l(y);f.withError=!0,i.push(f),this.emit(r,...i)})}_addToQueue(r){let i;typeof r[r.length-1]=="function"&&(i=r.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:r,flags:Object.assign({fromQueue:!0},this.flags)};r.push((d,...f)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...f)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(r=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!r||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(r){r.nsp=this.nsp,this.io._packet(r)}onopen(){typeof this.auth=="function"?this.auth(r=>{this._sendConnectPacket(r)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(r){this.packet({type:qe.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},r):r})}onerror(r){this.connected||this.emitReserved("connect_error",r)}onclose(r,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",r,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(r=>{if(!this.sendBuffer.some(l=>String(l.id)===r)){const l=this.acks[r];delete this.acks[r],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(r){if(r.nsp===this.nsp)switch(r.type){case qe.CONNECT:r.data&&r.data.sid?this.onconnect(r.data.sid,r.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case qe.EVENT:case qe.BINARY_EVENT:this.onevent(r);break;case qe.ACK:case qe.BINARY_ACK:this.onack(r);break;case qe.DISCONNECT:this.ondisconnect();break;case qe.CONNECT_ERROR:this.destroy();const l=new Error(r.data.message);l.data=r.data.data,this.emitReserved("connect_error",l);break}}onevent(r){const i=r.data||[];r.id!=null&&i.push(this.ack(r.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(r){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,r)}super.emit.apply(this,r),this._pid&&r.length&&typeof r[r.length-1]=="string"&&(this._lastOffset=r[r.length-1])}ack(r){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:qe.ACK,id:r,data:d}))}}onack(r){const i=this.acks[r.id];typeof i=="function"&&(delete this.acks[r.id],i.withError&&r.data.unshift(null),i.apply(this,r.data))}onconnect(r,i){this.id=r,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(r=>this.emitEvent(r)),this.receiveBuffer=[],this.sendBuffer.forEach(r=>{this.notifyOutgoingListeners(r),this.packet(r)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(r=>r()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:qe.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(r){return this.flags.compress=r,this}get volatile(){return this.flags.volatile=!0,this}timeout(r){return this.flags.timeout=r,this}onAny(r){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(r),this}prependAny(r){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(r),this}offAny(r){if(!this._anyListeners)return this;if(r){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(r===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(r){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(r),this}prependAnyOutgoing(r){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(r),this}offAnyOutgoing(r){if(!this._anyOutgoingListeners)return this;if(r){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(r===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(r){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,r.data)}}}function Bo(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}Bo.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var r=Math.random(),i=Math.floor(r*this.jitter*e);e=(Math.floor(r*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};Bo.prototype.reset=function(){this.attempts=0};Bo.prototype.setMin=function(e){this.ms=e};Bo.prototype.setMax=function(e){this.max=e};Bo.prototype.setJitter=function(e){this.jitter=e};class Bu extends Mt{constructor(r,i){var l;super(),this.nsps={},this.subs=[],r&&typeof r=="object"&&(i=r,r=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,Nl(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new Bo({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=r;const d=i.parser||Sy;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(r){return arguments.length?(this._reconnection=!!r,r||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(r){return r===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=r,this)}reconnectionDelay(r){var i;return r===void 0?this._reconnectionDelay:(this._reconnectionDelay=r,(i=this.backoff)===null||i===void 0||i.setMin(r),this)}randomizationFactor(r){var i;return r===void 0?this._randomizationFactor:(this._randomizationFactor=r,(i=this.backoff)===null||i===void 0||i.setJitter(r),this)}reconnectionDelayMax(r){var i;return r===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=r,(i=this.backoff)===null||i===void 0||i.setMax(r),this)}timeout(r){return arguments.length?(this._timeout=r,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(r){if(~this._readyState.indexOf("open"))return this;this.engine=new wm(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=cr(i,"open",function(){l.onopen(),r&&r()}),f=y=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",y),r?r(y):this.maybeReconnectOnOpen()},h=cr(i,"error",f);if(this._timeout!==!1){const y=this._timeout,b=this.setTimeoutFn(()=>{d(),f(new Error("timeout")),i.close()},y);this.opts.autoUnref&&b.unref(),this.subs.push(()=>{this.clearTimeoutFn(b)})}return this.subs.push(d),this.subs.push(h),this}connect(r){return this.open(r)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const r=this.engine;this.subs.push(cr(r,"ping",this.onping.bind(this)),cr(r,"data",this.ondata.bind(this)),cr(r,"error",this.onerror.bind(this)),cr(r,"close",this.onclose.bind(this)),cr(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(r){try{this.decoder.add(r)}catch(i){this.onclose("parse error",i)}}ondecoded(r){kl(()=>{this.emitReserved("packet",r)},this.setTimeoutFn)}onerror(r){this.emitReserved("error",r)}socket(r,i){let l=this.nsps[r];return l?this._autoConnect&&!l.active&&l.connect():(l=new jm(this,r,i),this.nsps[r]=l),l}_destroy(r){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(r){const i=this.encoder.encode(r);for(let l=0;l<i.length;l++)this.engine.write(i[l],r.options)}cleanup(){this.subs.forEach(r=>r()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(r,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",r,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const r=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{r.skipReconnect||(this.emitReserved("reconnect_attempt",r.backoff.attempts),!r.skipReconnect&&r.open(d=>{d?(r._reconnecting=!1,r.reconnect(),this.emitReserved("reconnect_error",d)):r.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const r=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",r)}}const bi={};function cl(e,r){typeof e=="object"&&(r=e,e=void 0),r=r||{};const i=dy(e,r.path||"/socket.io"),l=i.source,d=i.id,f=i.path,h=bi[d]&&f in bi[d].nsps,y=r.forceNew||r["force new connection"]||r.multiplex===!1||h;let b;return y?b=new Bu(l,r):(bi[d]||(bi[d]=new Bu(l,r)),b=bi[d]),i.query&&!r.query&&(r.query=i.queryKey),b.socket(i.path,r)}Object.assign(cl,{Manager:Bu,Socket:jm,io:cl,connect:cl});const ul="";async function ue(e,{method:r="GET",token:i,body:l,headers:d={}}={}){const f=await fetch(`${ul}${e}`,{method:r,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await f.json().catch(()=>({}));if(!f.ok){const y=new Error(h.error||`Falha na requisição (${f.status})`);throw y.status=f.status,y}return h}const Le={login(e,r){return ue("/api/auth/login",{method:"POST",body:{email:e,password:r}})},getMe(e){return ue("/api/auth/me",{token:e})},logout(e){return e?ue("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:r,newPassword:i}){return ue("/api/auth/change-password",{method:"POST",token:e,body:{current_password:r,new_password:i}})},getUsers(e){return ue("/api/users",{token:e})},createUser(e,{name:r,email:i,password:l,role:d}){return ue("/api/users",{method:"POST",token:e,body:{name:r,email:i,password:l,role:d}})},updateUser(e,r,i){return ue(`/api/users/${r}`,{method:"PUT",token:e,body:i})},deleteUser(e,r){return ue(`/api/users/${r}`,{method:"DELETE",token:e})},getAuditLogs(e){return ue("/api/audit-logs",{token:e})},getInventoryChanges(e,{machineId:r,limit:i=120}={}){const l=new URLSearchParams;r&&l.set("machine_id",r),i&&l.set("limit",i);const d=l.toString();return ue(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},async downloadAgentInstaller(e){const r=await fetch(`${ul}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!r.ok){const f=await r.json().catch(()=>({})),h=new Error(f.error||`Falha ao baixar instalador (${r.status})`);throw h.status=r.status,h}const i=await r.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,r,i=!0,l=""){return ue(`/api/machines/${r}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return ue("/api/units",{token:e})},createUnit(e,r){return ue("/api/units",{method:"POST",token:e,body:r})},updateUnit(e,r,i){return ue(`/api/units/${r}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,r){return ue(`/api/units/${r}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,r,{floorLevel:i=null}={}){return ue(`/api/units/${r}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,r,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ue(`/api/units/${r}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,r,i){return ue(`/api/units/${r}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,r,i){return ue(`/api/sectors/${r}`,{method:"PUT",token:e,body:i})},deleteSector(e,r,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ue(`/api/sectors/${r}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:r,status:i}={}){const l=new URLSearchParams;r&&l.set("unit_id",r),i&&l.set("status",i);const d=l.toString();return ue(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,r){return ue(`/api/machines/${r}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,r){return ue(`/api/machines/${r}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,r){return ue(`/api/machines/${r}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return ue("/api/agent/version")},updateMachineAgent(e,r){return ue(`/api/machines/${r}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return ue("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:r,unitId:i,neighborhood:l,q:d,sort:f,limit:h}={}){const y=new URLSearchParams;r&&r!=="ALL"&&y.set("filter",r),i&&y.set("unit_id",String(i)),l&&y.set("neighborhood",l),d&&y.set("q",d),f&&y.set("sort",f),h&&y.set("limit",String(h));const b=y.toString();return ue(`/api/messages/inbox${b?`?${b}`:""}`,{token:e})},getMachineMessages(e,r){return ue(`/api/machines/${r}/messages`,{token:e})},sendMachineMessage(e,r,i){return ue(`/api/machines/${r}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,r){return ue(`/api/machines/${r}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,r,{unitId:i,sectorId:l}){return ue(`/api/machines/${r}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return ue("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,r,i){const l=new URLSearchParams;r&&l.set("unit_id",r),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return ue(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:r,taskCode:i,parameters:l,reason:d}){return ue("/api/command",{method:"POST",token:e,body:{machine_id:r,task_code:i,parameters:l,reason:d}})},getAlerts(e){return ue("/api/alerts",{token:e})},getPolicyCatalog(e){return ue("/api/policies/catalog",{token:e})},createPolicyCategory(e,r){return ue("/api/policies/categories",{method:"POST",token:e,body:r})},updatePolicyCategory(e,r,i){return ue(`/api/policies/categories/${encodeURIComponent(r)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,r){return ue(`/api/policies/categories/${encodeURIComponent(r)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,r){return ue(`/api/policies/categories/${encodeURIComponent(r)}`,{method:"DELETE",token:e})},getPolicies(e){return ue("/api/policies",{token:e})},createPolicy(e,r){return ue("/api/policies",{method:"POST",token:e,body:r})},updatePolicy(e,r,i){return ue(`/api/policies/${r}`,{method:"PUT",token:e,body:i})},deletePolicy(e,r){return ue(`/api/policies/${r}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,r){return ue(`/api/machines/${r}/effective-policy`,{token:e})},getRemoteConfig(e){return ue("/api/remote/config",{token:e})},updateRemoteConfig(e,r){return ue("/api/remote/config",{method:"PUT",token:e,body:r})},async downloadTechnicianSetupScript(e){const r=await fetch(`${ul}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!r.ok){const h=await r.json().catch(()=>({})),y=new Error(h.error||`Falha ao baixar script (${r.status})`);throw y.status=r.status,y}const i=await r.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),f=document.createElement("a");return f.href=d,f.download="pulso-remote-setup.cmd",document.body.appendChild(f),f.click(),f.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:r,limit:i=40}={}){const l=new URLSearchParams;r&&l.set("machine_id",String(r)),i&&l.set("limit",String(i));const d=l.toString();return ue(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,r){return ue(`/api/machines/${r}/remote-status`,{token:e})},startRemoteSession(e,r,{reason:i=""}={}){return ue(`/api/machines/${r}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,r){return ue(`/api/remote/sessions/${encodeURIComponent(r)}/end`,{method:"POST",token:e})},getNetworkDevices(e,{unitId:r,type:i,status:l,search:d}={}){const f=new URLSearchParams;r&&f.set("unitId",String(r)),i&&i!=="ALL"&&f.set("type",i),l&&l!=="ALL"&&f.set("status",l),d&&f.set("search",d);const h=f.toString()?`?${f.toString()}`:"";return ue(`/api/network/devices${h}`,{token:e})},getNetworkDeviceDetail(e,r,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return ue(`/api/network/devices/${r}${l}`,{token:e})},getNetworkDevicePrintAudit(e,r,i=30){return ue(`/api/network/devices/${r}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,r){return ue("/api/network/devices",{method:"POST",token:e,body:r})},updateNetworkDevice(e,r,i){return ue(`/api/network/devices/${r}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,r){return ue(`/api/network/devices/${r}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,r){return ue(`/api/network/devices/${r}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,r){return ue(`/api/network/units/${r}/probe`,{token:e})},updateUnitProbeSettings(e,r,i){return ue(`/api/network/units/${r}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,r){return ue(`/api/network/units/${r}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,r,i={}){return ue(`/api/network/units/${r}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:r,deviceId:i,status:l,limit:d}={}){const f=new URLSearchParams;r&&f.set("unitId",String(r)),i&&f.set("deviceId",String(i)),l&&f.set("status",l),d&&f.set("limit",String(d));const h=f.toString()?`?${f.toString()}`:"";return ue(`/api/network/alerts${h}`,{token:e})},acknowledgeNetworkAlert(e,r){return ue(`/api/network/alerts/${r}/ack`,{method:"POST",token:e})},getEnergyOverview(e,{days:r=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(r)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),ue(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,r,i=30){return ue(`/api/energy/machines/${r}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return ue("/api/energy/settings",{token:e})},updateEnergySettings(e,r){return ue("/api/energy/settings",{method:"PUT",token:e,body:r})},updateUnitEnergySettings(e,r,i){return ue(`/api/energy/units/${r}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,r,i){return ue(`/api/energy/machines/${r}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,r,i){return ue(`/api/machines/${r}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,r,i){return ue(`/api/energy/network-devices/${r}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:r="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:f=null}={}){const h=new URLSearchParams;return r&&h.set("preset",r),i&&h.set("start_date",i),l&&h.set("end_date",l),d&&d!=="ALL"&&h.set("unit_id",String(d)),f&&f!=="ALL"&&h.set("neighborhood",String(f)),ue(`/api/reports/executive?${h.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:r="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:f=null,sections:h=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const y=new URLSearchParams;r&&y.set("preset",r),i&&y.set("start_date",i),l&&y.set("end_date",l),d&&d!=="ALL"&&y.set("unit_id",String(d)),f&&f!=="ALL"&&y.set("neighborhood",String(f)),Array.isArray(h)&&h.length>0&&y.set("sections",h.join(","));const b=await fetch(`${ul}/api/reports/executive/xlsx?${y.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!b.ok){let ne=`Falha ao gerar planilha Excel (${b.status})`;try{const re=await b.json();re!=null&&re.error&&(ne=re.error)}catch{}throw new Error(ne)}const O=await b.blob(),T=b.headers.get("Content-Disposition")||"",B=/filename="?([^"]+)"?/i.exec(T),U=B?B[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:O,filename:U}},auditExecutiveReportExport(e,r){return ue("/api/reports/executive/audit-export",{method:"POST",token:e,body:r})},getPowerSchedules(e){return ue("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,r){return ue("/api/power/schedules",{method:"POST",token:e,body:r})},updatePowerShutdownSchedule(e,r,i){return ue(`/api/power/schedules/${r}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,r){return ue(`/api/power/schedules/${r}`,{method:"DELETE",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:r,inventory:i,metrics:l}){return ue("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":r},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function ky(e,r={}){const l=cl("/dashboard",{auth:{token:e},reconnection:!0});return r.onMachineUpdated&&l.on("machine:updated",r.onMachineUpdated),r.onMachineDeleted&&l.on("machine:deleted",r.onMachineDeleted),r.onAlertTriggered&&l.on("alert:triggered",r.onAlertTriggered),r.onTaskUpdated&&l.on("task:updated",r.onTaskUpdated),r.onAgentMessage&&l.on("agent:message",r.onAgentMessage),r.onAgentMessagesAck&&l.on("agent:messages_ack",r.onAgentMessagesAck),r.onAgentMessagesDelivered&&l.on("agent:messages_delivered",r.onAgentMessagesDelivered),r.onUnitsUpdated&&l.on("units:updated",r.onUnitsUpdated),r.onAuditCreated&&l.on("audit:created",r.onAuditCreated),r.onPoliciesUpdated&&l.on("policies:updated",r.onPoliciesUpdated),r.onPolicyMachineSynced&&l.on("policy:machine_synced",r.onPolicyMachineSynced),r.onRemoteConfigUpdated&&l.on("remote:config_updated",r.onRemoteConfigUpdated),r.onRemoteSessionUpdated&&l.on("remote:session_updated",r.onRemoteSessionUpdated),r.onRemoteMachineUpdated&&l.on("remote:machine_updated",r.onRemoteMachineUpdated),r.onNetworkDeviceUpdated&&l.on("network:device_updated",r.onNetworkDeviceUpdated),r.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",r.onNetworkDiscoveryCompleted),r.onNetworkAlert&&l.on("network:alert",r.onNetworkAlert),r.onNetworkProbeUpdated&&l.on("network:probe_updated",r.onNetworkProbeUpdated),r.onNetworkPrintUpdated&&l.on("network:print_updated",r.onNetworkPrintUpdated),r.onEnergyUpdated&&l.on("energy:updated",r.onEnergyUpdated),r.onPowerSchedulesUpdated&&l.on("power:schedules_updated",r.onPowerSchedulesUpdated),r.onConnect&&l.on("connect",r.onConnect),r.onDisconnect&&l.on("disconnect",r.onDisconnect),l}function Ie({size:e=15,strokeWidth:r=1.65,children:i,...l}){return s.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Hu({size:e=24}){return s.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[s.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),s.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Jf(e){return s.jsx(Ie,{...e,children:s.jsx("path",{d:"M12 5v14M5 12h14"})})}function Uu(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M12 20h9"}),s.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function gl(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M8 6V4h8v2"}),s.jsx("path",{d:"M19 6l-1 14H6L5 6"}),s.jsx("path",{d:"M10 11v6M14 11v6"})]})}function qs(e){return s.jsx(Ie,{...e,children:s.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function dl(e){return s.jsx(Ie,{...e,children:s.jsx("path",{d:"M6 9l6 6 6-6"})})}function cd(e){return s.jsx(Ie,{...e,children:s.jsx("path",{d:"M15 18l-6-6 6-6"})})}function Wu(e){return s.jsx(Ie,{...e,children:s.jsx("path",{d:"M9 18l6-6-6-6"})})}function Zf(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),s.jsx("path",{d:"M3 3v5h5"})]})}function Ny(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M12 3v12"}),s.jsx("path",{d:"M7 10l5 5 5-5"}),s.jsx("path",{d:"M5 20h14"})]})}function km(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M12 16V7"}),s.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),s.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function _y(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),s.jsx("path",{d:"M16 17l5-5-5-5"}),s.jsx("path",{d:"M21 12H9"})]})}function Nm(e){return s.jsxs(Ie,{...e,children:[s.jsx("circle",{cx:"11",cy:"11",r:"7"}),s.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Ey(e){return s.jsxs(Ie,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"7"}),s.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function bs(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M6 9V3h12v6"}),s.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),s.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function xl(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),s.jsx("path",{d:"M3 3v5h5"}),s.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),s.jsx("path",{d:"M21 21v-5h-5"})]})}function _l(e){return s.jsx(Ie,{...e,children:s.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Cy(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M4 17l6-6-6-6"}),s.jsx("path",{d:"M12 19h8"})]})}function $y(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M22 2L11 13"}),s.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function Xs(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),s.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Iy(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),s.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),s.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function Ry(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),s.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function Ay(e){return s.jsxs(Ie,{...e,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M9 4v16"})]})}function _m(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Em(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),s.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),s.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),s.jsx("path",{d:"M2 2l20 20"})]})}function ud(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),s.jsx("path",{d:"M9 12l2 2 4-4"})]})}function pl(e){return s.jsxs(Ie,{...e,children:[s.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),s.jsx("path",{d:"M8 21h8M12 17v4"})]})}function Ao(e){return s.jsxs(Ie,{...e,children:[s.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),s.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Yn(e){return s.jsx(Ie,{...e,children:s.jsx("path",{d:"M20 6L9 17l-5-5"})})}function yl(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),s.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Ai(e){return s.jsx(Ie,{...e,children:s.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function gs(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M12 2v10"}),s.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function dd(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M22 12H2"}),s.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),s.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),s.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Cm(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),s.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),s.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function Ty(e){return s.jsxs(Ie,{...e,children:[s.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),s.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),s.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function $m(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),s.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function vs(e){return s.jsxs(Ie,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M12 7v5l3 2"})]})}function Py(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),s.jsx("path",{d:"M9 4v14M15 6v14"})]})}function My(e){return s.jsxs(Ie,{...e,children:[s.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),s.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),s.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function zy(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),s.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function Ly(e){return s.jsxs(Ie,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"3"}),s.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Fv(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"9",cy:"7",r:"4"}),s.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),s.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Oy(e){return s.jsxs(Ie,{...e,children:[s.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),s.jsx("path",{d:"M21 2l-9.6 9.6"}),s.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function Fy(e){return s.jsxs(Ie,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Dv(e){return s.jsxs(Ie,{...e,children:[s.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),s.jsx("path",{d:"M9 21v-4h6v4"}),s.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function Dy(e){return s.jsxs(Ie,{...e,children:[s.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),s.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function eh(e){return s.jsx(Ie,{...e,children:s.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function By(e){return s.jsxs(Ie,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Ha(e){return s.jsxs(Ie,{...e,children:[s.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),s.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Bv(e){return s.jsxs(Ie,{...e,children:[s.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),s.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Hv(e){return s.jsx(Ie,{...e,children:s.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Uv(e){return s.jsxs(Ie,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"4"}),s.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function Wv(e){return s.jsx(Ie,{...e,children:s.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function th(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),s.jsx("path",{d:"M2 20h20"}),s.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),s.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Hy(e){return s.jsxs(Ie,{...e,children:[s.jsx("path",{d:"M18 6L7 17l-5-5"}),s.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function Vv(e){return s.jsxs(Ie,{...e,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),s.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Gv(e){return s.jsxs(Ie,{...e,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function qv(e){return s.jsxs(Ie,{...e,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M15 4v16"})]})}const Uy=Bi`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,Wy=N.div`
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
`,Vy=N.section`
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
`,Gy=N.header`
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
`,qy=N.div`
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
`,Yy=N.div`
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
`,Ky=N.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,Qy=N.div`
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
`,Xy=N.svg`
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
    animation: ${Uy} 3.2s linear infinite;
  }
`,Jy=N.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,fu=N.div`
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
`,Zy=N.div`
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
`,e1=N.main`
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
`,t1=N.header`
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
`,n1=N.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,r1=N.div`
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
`,s1=N.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,nh=N.div`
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
`,o1=N.button`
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
`,i1=N.div`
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
`;const a1=N.footer`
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
`;function l1({onAuthenticated:e,sessionNotice:r=""}){const[i,l]=j.useState(""),[d,f]=j.useState(""),[h,y]=j.useState(!1),[b,O]=j.useState(!1),[T,B]=j.useState(""),[U,ne]=j.useState("checking"),re=!1;j.useEffect(()=>{let V=!0;const _=new AbortController;return fetch("/api/health",{signal:_.signal}).then(I=>I.ok?I.json():Promise.reject(new Error("HTTP"))).then(I=>{V&&ne((I==null?void 0:I.status)==="ok"?"ok":"down")}).catch(()=>{V&&ne("down")}),()=>{V=!1,_.abort()}},[]);async function oe(V){V.preventDefault(),B("");const _=i.trim();if(!_||!d){B("Informe seu e-mail e senha para continuar.");return}O(!0);try{await e(_,d)}catch(I){B((I==null?void 0:I.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{O(!1)}}const L=U==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:U==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return s.jsxs(Wy,{children:[s.jsxs(Vy,{"aria-label":"Visão geral do Pulso RMM",children:[s.jsxs(Gy,{children:[s.jsxs("div",{className:"brand-left",children:[s.jsx(Hu,{size:28}),s.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),s.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),s.jsxs(qy,{children:[s.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",s.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),s.jsxs(Yy,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[s.jsxs("div",{className:"topo-head",children:[s.jsx("span",{children:"Arquitetura de comunicação autenticada"}),s.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),s.jsxs(Ky,{children:[s.jsxs(Qy,{children:[s.jsx("span",{className:"hub-icon",children:s.jsx(ud,{size:17})}),s.jsx("div",{className:"hub-title",children:"Central TI"}),s.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),s.jsxs(Xy,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),s.jsxs(Jy,{children:[s.jsxs(fu,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(pl,{size:14})}),s.jsx("span",{children:"Recepção"})]}),s.jsx("span",{className:"ep-tag",children:"REC"})]}),s.jsxs(fu,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(pl,{size:14})}),s.jsx("span",{children:"Consultórios"})]}),s.jsx("span",{className:"ep-tag",children:"CONS"})]}),s.jsxs(fu,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(pl,{size:14})}),s.jsx("span",{children:"Farmácia"})]}),s.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),s.jsxs(Zy,{children:[s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Telemetria contínua"}),s.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Manutenção homologada"}),s.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),s.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),s.jsxs(e1,{"aria-label":"Autenticação do painel Pulso RMM",children:[s.jsxs(t1,{children:[s.jsx(Hu,{size:28}),s.jsxs("div",{children:[s.jsx("div",{className:"m-title",children:"Pulso RMM"}),s.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),s.jsxs(n1,{children:[s.jsxs(r1,{children:[s.jsx("h2",{children:"Entrar no painel"}),s.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(T||r)&&s.jsxs(i1,{role:"alert",children:[s.jsx("span",{className:"err-icon",children:s.jsx(Xs,{size:16})}),s.jsx("span",{children:T||r})]}),s.jsxs(s1,{onSubmit:oe,noValidate:!0,children:[s.jsxs(nh,{children:[s.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),s.jsx("div",{className:"input-box",children:s.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:V=>l(V.target.value),disabled:b,required:!0})})]}),s.jsxs(nh,{$hasToggle:!0,children:[s.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),s.jsxs("div",{className:"input-box",children:[s.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:V=>f(V.target.value),disabled:b,required:!0}),s.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>y(V=>!V),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:b,children:h?s.jsx(Em,{size:17}):s.jsx(_m,{size:17})})]})]}),s.jsx(o1,{type:"submit",disabled:b,children:b?"Validando credenciais...":"Entrar no painel"})]}),re]}),s.jsxs(a1,{children:[s.jsxs("div",{className:"health-row",children:[s.jsx("span",{className:"health-dot",style:{background:L.color}}),s.jsx("span",{children:L.label})]}),s.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const rh=86400,c1=180,u1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],bt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Yv="#2563EB",Ti="#0F766E",Kv="#475569",Im={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},d1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function Rm(e={}){const r=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(r&&r!=="UNKNOWN"&&Im[r])return r;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function sh(e){const r=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):Rm(e);return Im[r]||"Desktop"}function hu(e){const r=Math.max(0,Math.floor(Number(e||0)));if(r<60)return"<1M";const i=Math.floor(r/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function Qv(e,r=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=r)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],f=Math.max(5,r-d.length-1);return`${i.slice(0,f)}…${d}`}return`${i.slice(0,r-1)}…`}function Am(e,r=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,f=Number.isFinite(d),h=l&&f?Math.max(0,Math.floor((r-d)/1e3)):null,y=!!(l&&f&&h>=rh),b=rd(e==null?void 0:e.agent_version,"2.3.0"),O=e==null?void 0:e.idle_seconds,T=!l&&!b&&O!==null&&O!==void 0&&Number.isFinite(Number(O)),B=T?Math.max(0,Math.floor(Number(O))):null,U=!!(T&&B>=c1),ne=!!(T&&B>=rh),re=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),oe=y?"OFFLINE_24H":i,L=bt[oe]||bt.NORMAL;let V="ONLINE",_="ONLINE";if(i==="CRITICAL")V="CRÍTICO",_="CRÍTICO";else if(i==="WARNING")V="ATENÇÃO",_="ATENÇÃO";else if(l)if(f){const le=hu(h);V=`OFFLINE · ${le}`,_=y?`OFF · ${le}`:`OFFLINE · ${le}`}else V="OFFLINE",_="OFFLINE";else U&&(V="ONLINE · OCIOSO",_="OCIOSO");let I=15;return i==="CRITICAL"?I=90:y?I=72:i==="WARNING"?I=58:l?I=34:U&&(I=24),re>0&&(I+=50+Math.min(20,re*4)),{rawHealth:i,visualKey:oe,visual:L,isOnline:!l,isOffline:l,isOffline24h:y,hasValidLastSeen:f,offlineSeconds:h,offlineDurationShort:l&&f?hu(h):null,hasReliableIdle:T,idleSeconds:B,idleDurationShort:T&&B>=60?hu(B):null,isOnlineIdle:U,isIdle24h:ne,pendingMessages:re,statusLabel:V,compactStatusLabel:_,priority:I}}function p1(e,r="ALL",i=Date.now()){if(!r||r==="ALL")return!0;const l=Am(e,i);switch(r){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function f1(e=[],r=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=Am(l,r);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const oh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],h1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:_l},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Cm},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:dd},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:Ty},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:bs},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:$m},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:xl},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:km},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:bs},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:gs}};function vi(e){const r=h1[e==null?void 0:e.code];return r||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:ge((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:ge((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Cy}}const m1=Bi`
  from { opacity: 0; }
  to { opacity: 1; }
`,g1=Bi`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,pd=Bi`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,x1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function ih(e){const r=String(e||"2.3.0").trim(),i=r.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${r}`}function Ua(e,r=80,i=92){return e>=i?pe.colors.status.CRITICAL:e>=r?pe.colors.status.WARNING:pe.colors.textPrimary}function Wa(e,r=80,i=92,l=pe.colors.brandPrimary){return e>=i?pe.colors.status.CRITICAL:e>=r?pe.colors.status.WARNING:l}const ah=N.aside`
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
`,lh=N.header`
  flex-shrink: 0;
  padding: 11px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,y1=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,b1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,ch=N.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,uh=N.span`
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
`,v1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,hs=N.button`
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
`,dh=N.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;
`,ph=N.div`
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
`,w1=N.button`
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
`,S1=N.select`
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
`,j1=N.div`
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
`,k1=N.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,mu=N.button`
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
`,N1=N.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,gu=N.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,_1=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,Va=N.div`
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
`,E1=N.div`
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
`,C1=N.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,Hr=N.div`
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
`,xu=N.button`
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
`,$1=N.div`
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
`,I1=N.button`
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
`,fh=N.div`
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
`,R1=N.div`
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
`,A1=N.div`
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
`,T1=N.div`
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
`,P1=N.div`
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
`,M1=N.div`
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
`,z1=N.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,hh=N.button`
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
`,L1=N.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,O1=N.div`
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
`,F1=N.div`
  display: flex;
  flex-direction: column;
`,D1=N.button`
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
      animation: ${pd} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,B1=N.div`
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
    animation: ${({$pulsing:e})=>e?pd:"none"} 1.2s ease-in-out infinite;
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
`,H1=N.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,U1=N.div`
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
`,W1=N.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,V1=N.div`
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
`,G1=N.form`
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
`,wi=N.div`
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
  animation: ${m1} 160ms ease-out;
`,Si=N.div`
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
  animation: ${g1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ji=N.div`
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
`,ki=N.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:r})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":r.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:r})=>e==="danger"?r.colors.status.CRITICAL:e==="warning"?r.colors.status.WARNING:r.colors.brandPrimary};
`,q1=N.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,yu=N.li`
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
    animation: ${({$state:e})=>e==="active"?pd:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:r})=>e==="error"?r.colors.status.CRITICAL:e==="pending"?r.colors.textMuted:r.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,bu=N.div`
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
`,mh=N.div`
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
`,Y1=N.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,K1=N.div`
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
`,Q1=N.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,X1=N.label`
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
`,ko=N.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:r})=>e==="danger"?r.colors.status.CRITICAL:e==="ok"||e==="brand"?r.colors.brandPrimary:r.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,No=N.div`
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
`,hn=N.button`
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
`;function Ni(e,r=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return r&&d>0?`${l}m ${d}s`:`${l} min`;const f=Math.floor(l/60),h=l%60;if(f<24)return h>0?`${f}h ${h}m`:`${f}h`;const y=Math.floor(f/24),b=f%24;return b>0?`${y}d ${b}h`:`${y} dia(s)`}function J1(e){const r=ge(e||"").trim();if(!r)return{structured:!1,items:[],message:""};const i=r.split("|").map(f=>f.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const f of i){const h=f.indexOf(":");h>0&&h<36&&h<f.length-1?l.push({label:f.slice(0,h).trim(),value:f.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:r}:{structured:!1,items:[],message:r}}function gh(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:pe.colors.status.CRITICAL,bg:pe.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:pe.colors.status.CRITICAL,bg:pe.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:pe.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:pe.colors.status.WARNING,bg:pe.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:pe.colors.status.NORMAL,bg:pe.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function Z1({telemetryHistory:e=[]}){const r=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:f}=j.useMemo(()=>{if(!r)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=e.slice(0,14).reverse(),y=400,b=36,O=(y-6)/Math.max(1,h.length-1),T=L=>h.map((V,_)=>{const I=Math.min(100,Math.max(0,Number(V[L]||0)));return{x:Number((_*O+2).toFixed(1)),y:Number((b-I/100*(b-8)-4).toFixed(1))}}),B=T("cpu_usage_pct"),U=T("ram_usage_pct"),ne=L=>L.map((V,_)=>`${_===0?"M":"L"}${V.x},${V.y}`).join(" "),re=ne(B),oe=`${re} L${B[B.length-1].x},${b} L${B[0].x},${b} Z`;return{cpuPath:re,cpuAreaPath:oe,ramPath:ne(U),lastCpuPt:B[B.length-1]}},[r,e]);return s.jsxs(E1,{children:[s.jsxs("div",{className:"spark-head",children:[s.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),s.jsxs("div",{className:"spark-legend",children:[s.jsxs("span",{children:[s.jsx("i",{style:{background:pe.colors.brandPrimary}})," CPU"]}),s.jsxs("span",{children:[s.jsx("i",{style:{background:pe.colors.status.OFFLINE}})," RAM"]})]})]}),r?s.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),s.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),s.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),s.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),s.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),s.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),s.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),f&&s.jsx("circle",{cx:f.x,cy:f.y,r:"3",fill:"#2D6A4F"})]}):s.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function Ga(e){const r=String(e||"").replace(/\s+/g,"");return r?/^\d{9}$/.test(r)?`${r.slice(0,3)} ${r.slice(3,6)} ${r.slice(6)}`:r:"—"}function eb({token:e=null,diagnostics:r,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:f,requestedTab:h=null,policySyncNonce:y=0,remoteSyncNonce:b=0,energySyncNonce:O=0,onManageMachinePolicies:T=null,onOpenRemoteSettings:B=null,onDispatchTask:U,onLoadPrinters:ne,onRefreshTelemetryNow:re,onUpdateMachineAgent:oe,onSendMessage:L,onUpdateLocation:V,onDeleteMachine:_,onFocusCamera:I}){var Ns,$e,On,Ir,Fn,Ft,Dn,Jt,_s,vr;const[le,Y]=j.useState(null),[X,ee]=j.useState(null),[Z,m]=j.useState(null),[Te,Ce]=j.useState(null),[be,G]=j.useState(!1),[se,Ae]=j.useState({idle:"",active:""}),[Fe,_e]=j.useState(!1),[A,D]=j.useState(!1),[M,v]=j.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[z,Se]=j.useState(!1),[ce,Re]=j.useState(""),[he,de]=j.useState(!1),[ye,me]=j.useState(null),[C,We]=j.useState(null),[Ye,nt]=j.useState(null),[vt,mt]=j.useState("ALL"),[Ze,Xn]=j.useState(!1),[rt,Xt]=j.useState("DIAG"),[zt,Lt]=j.useState(!1),[gt,gn]=j.useState(null),[un,pr]=j.useState(Date.now()),[Ve,It]=j.useState(null),[Ot,St]=j.useState({open:!1,task:null}),[jt,kt]=j.useState(!1),Jn=j.useRef(null),Pn=j.useRef(null),fr=j.useRef(0),_n=j.useRef(0);function En(){_n.current=fr.current,We(null)}j.useEffect(()=>{const E=setInterval(()=>pr(Date.now()),1e3);return()=>clearInterval(E)},[]);const st=((Ns=r==null?void 0:r.machine)==null?void 0:Ns.id)||null;j.useEffect(()=>{if(!e||!st){ee(null);return}let E=!1;return Le.getMachineEffectivePolicy(e,st).then(H=>{E||ee(H||null)}).catch(()=>{E||ee(null)}),()=>{E=!0}},[e,st,y]),j.useEffect(()=>{if(!e||!st){Ce(null),G(!1);return}let E=!1;return Le.getMachineEnergyDetail(e,st,30).then(H=>{var fe,Ee;E||(Ce(H||null),Ae({idle:((fe=H==null?void 0:H.calibration)==null?void 0:fe.custom_idle_watts)!=null?String(H.calibration.custom_idle_watts):"",active:((Ee=H==null?void 0:H.calibration)==null?void 0:Ee.custom_active_watts)!=null?String(H.calibration.custom_active_watts):""}))}).catch(()=>{E||Ce(null)}),()=>{E=!0}},[e,st,O]),j.useEffect(()=>{if(!e||!st){m(null);return}let E=!1;return Le.getMachineRemoteStatus(e,st).then(H=>{E||(m(H||null),H&&!H.active_session&&v(fe=>fe.open&&fe.step==="ACTIVE"&&!fe.busy?(me({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):fe))}).catch(()=>{E||m(null)}),()=>{E=!0}},[e,st,b]),j.useEffect(()=>{v({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[st]);async function hr(){if(!(!e||!st))try{const E=await Le.getMachineRemoteStatus(e,st);m(E||null)}catch{}}async function Mn(E){var H,fe;if(E&&E.preventDefault&&E.preventDefault(),!(!e||!st)){v(Ee=>({...Ee,busy:!0,error:""}));try{const Ee=await Le.startRemoteSession(e,st,{reason:M.reason.trim()});if(v(He=>({...He,open:!0,step:"ACTIVE",busy:!1,error:"",session:Ee.session||null,connection:Ee.connection||null,showPassword:!1,copiedPass:!1})),hr(),(H=Ee==null?void 0:Ee.connection)!=null&&H.launch_uri&&typeof window<"u"&&!((fe=window.navigator)!=null&&fe.webdriver))try{const He=document.createElement("iframe");He.style.display="none",He.src=Ee.connection.launch_uri,document.body.appendChild(He),setTimeout(()=>{try{He.remove()}catch{}},2500)}catch{}}catch(Ee){v(He=>({...He,busy:!1,error:Ee.message}))}}}async function q(E){if(!(!e||!E)){v(H=>({...H,ending:!0,error:""}));try{await Le.endRemoteSession(e,E),m(H=>H&&{...H,active_session:null}),v({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),me({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),hr()}catch(H){v(fe=>({...fe,ending:!1,error:H.message}))}}}j.useEffect(()=>()=>{Pn.current&&clearTimeout(Pn.current)},[]);const Xe=!!(C||Ve!=null&&Ve.open||Ot.open||jt||M.open);j.useEffect(()=>{if(!Xe)return;function E(H){H.key==="Escape"&&(C?En():M.open?v(fe=>({...fe,open:!1})):Ve!=null&&Ve.open?It(null):Ot.open?St({open:!1,task:null}):jt&&kt(!1))}return window.addEventListener("keydown",E),()=>window.removeEventListener("keydown",E)},[Xe,C,Ve==null?void 0:Ve.open,Ot.open,jt]),j.useEffect(()=>{rt==="CHAT"&&Jn.current&&(Jn.current.scrollTop=Jn.current.scrollHeight)},[l.length,rt]);const Nt=(($e=r==null?void 0:r.machine)==null?void 0:$e.id)||null;j.useEffect(()=>{Lt(!1),nt(null)},[Nt]),j.useEffect(()=>{h!=null&&h.tab&&["DIAG","ACTIONS","CHAT"].includes(h.tab)&&(Xt(h.tab),Xn(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const ft=((On=r==null?void 0:r.tasks)==null?void 0:On[0])||null;j.useEffect(()=>{if(!(!ft||!C)&&(C.taskId===ft.task_id||C.taskCode===ft.task_code&&C.status==="RUNNING")&&ft.output_summary){const E={...C,taskId:ft.task_id,status:ft.status||"COMPLETED",summary:ge(ft.output_summary),timestamp:new Date(ft.completed_at||ft.issued_at||Date.now()).toLocaleTimeString("pt-BR")};We(E),nt(E),me({type:"ok",text:`${C.title}: ${ge(ft.output_summary)}`})}},[ft==null?void 0:ft.task_id,ft==null?void 0:ft.status,ft==null?void 0:ft.output_summary]);function mr(E,H){var Ee;const fe=String(H||"").trim();fe&&((Ee=navigator==null?void 0:navigator.clipboard)!=null&&Ee.writeText&&navigator.clipboard.writeText(fe).catch(()=>{}),gn(E),Pn.current&&clearTimeout(Pn.current),Pn.current=setTimeout(()=>gn(null),1800))}const te=(r==null?void 0:r.machine)||null;if(!te)return s.jsx(ah,{$collapsed:Ze,"aria-label":"Painel de diagnóstico da estação",children:s.jsxs(lh,{style:{borderBottom:"none"},children:[s.jsx(ch,{children:"Aguardando agentes"}),s.jsx(dh,{children:"Nenhuma estação selecionada"}),s.jsx(ph,{children:s.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:ws=[],telemetry:gr=[],telemetryHistory:Ss=[]}=r,xn=gr.length>0?gr:Ss,Rt=xn[0]||null,Cn=Number(te.cpu_usage_pct)>0?Number(te.cpu_usage_pct):Number((Rt==null?void 0:Rt.cpu_usage_pct)||0),yn=Number(te.ram_usage_pct)>0?Number(te.ram_usage_pct):Number((Rt==null?void 0:Rt.ram_usage_pct)||0),xr=Number(te.disk_usage_pct)>0?Number(te.disk_usage_pct):Number((Rt==null?void 0:Rt.disk_usage_pct)||0),_t=Number(te.temperature_c)>0?Number(te.temperature_c):Number((Rt==null?void 0:Rt.temperature_c)||0),zn=pe.colors.status[te.health_status]||pe.colors.status.NORMAL,Zn=pe.colors.statusBg[te.health_status]||"rgba(30, 36, 32, 0.06)",dn=Math.max(0,Number(te.idle_seconds||0)),js=te.health_status==="OFFLINE",ks=te.last_seen_at?Math.max(0,Math.floor((un-new Date(te.last_seen_at).getTime())/1e3)):0,Ho=te.last_seen_at?Math.max(0,Math.floor((un-new Date(te.last_seen_at).getTime())/1e3)):0,nn=!js&&dn>0?dn+Math.min(Ho,3):dn,Zs=rd(te.agent_version,"2.3.0"),er=Ni(te.uptime_seconds||0,!1),yr=js?ks>=86400?{badge:"Inativo >24h",alertIcon:!0,color:pe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Ni(ks)}`}:{badge:"Offline",alertIcon:!1,color:pe.colors.status.OFFLINE,bg:pe.colors.bgSurfaceSubtle,headline:`Desligado há ${Ni(ks)}`}:nn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:pe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Ni(nn)}`}:Zs?{badge:ih(te.agent_version||"2.2.0"),alertIcon:!1,color:pe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:nn<180?{badge:`Ligado ${er}`,alertIcon:!1,color:pe.colors.status.NORMAL,bg:pe.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${er}`,alertIcon:!1,color:pe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Ni(nn)}`};async function br(){Se(!0),me(null);try{const E=await re(te.id);me({type:"ok",text:E.message||"Telemetria atualizada em tempo real."})}catch(E){me({type:"err",text:`Falha na coleta: ${E.message}`})}finally{Se(!1)}}async function qr(E){if(E.preventDefault(),!(!ce.trim()||!L)){de(!0);try{await L(te.id,ce.trim()),me({type:"ok",text:`Mensagem enviada para ${te.hostname}.`}),Re("")}catch(H){me({type:"err",text:`Falha ao enviar mensagem: ${H.message}`})}finally{de(!1)}}}async function eo(E){const H=E.target.value;if(!H||!V)return;const[fe,Ee]=H.split(":").map(Number);if(!(!fe||!Ee))try{await V(te.id,{unitId:fe,sectorId:Ee}),Lt(!1),me({type:"ok",text:"Localização da estação atualizada."})}catch(He){me({type:"err",text:`Erro ao mover estação: ${He.message}`})}}async function $r(E){if(E.code==="INSTALL_APPROVED_PRINTER"){Uo(E);return}if(E.code==="REBOOT_WORKSTATION"){St({open:!0,task:E});return}await Ln(E)}async function Ln(E,H={}){var Ut,at;const Ee=vi(E).label||ge(E.title),He=++fr.current,Zt=Ge=>{nt(Ge),_n.current!==He&&We(Ge)};Y(E.code),me({type:"busy",text:`Executando "${Ee}" em ${te.hostname}...`});const rn={taskId:null,taskCode:E.code,title:Ee,status:"RUNNING",summary:`Enviando "${Ee}" para o Agente Windows (${te.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:E,paramsRef:H};We(rn),nt(rn);try{if(E.code==="SYNC_TELEMETRY_NOW"&&re){const lt=await re(te.id),De=`Estação: ${te.hostname} | IPv4: ${te.ip_address} | CPU: ${Cn.toFixed(1)}% | RAM: ${yn.toFixed(1)}% | Disco: ${xr.toFixed(1)}% | Temperatura: ${_t>0?`${_t.toFixed(1)}°C`:"N/D"}`;me({type:"ok",text:lt.message||De}),Zt({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:E.code,title:Ee,status:"COMPLETED",summary:De,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:E,paramsRef:H});return}if(E.code==="UPDATE_AGENT"&&oe){const De=(await oe(te.id)).message||"Atualização OTA silenciosa despachada para o computador.";me({type:"ok",text:`${Ee}: ${De}`}),Zt({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:E.code,title:Ee,status:"COMPLETED",summary:De,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:E,paramsRef:H});return}const Ge=await U({machineId:te.id,taskCode:E.code,parameters:H}),Et=((Ut=Ge==null?void 0:Ge.task)==null?void 0:Ut.status)||"DISPATCHED",Wt=Et==="DISPATCHED"||Et==="PENDING";me({type:Wt?"busy":Et==="FAILED"?"err":"ok",text:Wt?`Ordem enfileirada para ${te.hostname} (aguardando execução real do agente).`:`Retorno de ${te.hostname}: ${ge(((at=Ge==null?void 0:Ge.task)==null?void 0:at.output_summary)||Et)}`}),Ge!=null&&Ge.task&&Zt({taskId:Ge.task.task_id,taskCode:Ge.task.task_code,title:Ee,status:Et,summary:ge(Ge.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ge.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:E,paramsRef:H})}catch(Ge){me({type:"err",text:`Falha: ${Ge.message}`}),Zt({taskId:null,taskCode:E.code,title:Ee,status:"FAILED",summary:`Erro ao despachar comando: ${Ge.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:E,paramsRef:H})}finally{Y(null)}}async function Uo(E){It({open:!0,task:E,loading:!0,printers:[],selectedId:null,error:null});try{const H=ne?await ne(te.unit_id,te.id):[];It(fe=>{var Ee;return fe&&{...fe,loading:!1,printers:H,selectedId:((Ee=H[0])==null?void 0:Ee.id)??null,error:H.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(H){const fe=String((H==null?void 0:H.message)||""),Ee=/Rota n[ãa]o encontrada|404/i.test(fe);It(He=>He&&{...He,loading:!1,error:Ee?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${fe}`})}}async function ot(){if(!Ve)return;const E=Ve.printers.find(fe=>fe.id===Ve.selectedId);if(!E)return;const H=Ve.task;It(null),await Ln(H,{printer_ip:E.ip_address,printer_name:E.name})}async function et(){const E=Ot.task;St({open:!1,task:null}),E&&await Ln(E)}const At=i.length>0&&!!V&&(f==null?void 0:f.role)!=="VIEWER";return s.jsxs(s.Fragment,{children:[s.jsxs(ah,{$collapsed:Ze,"aria-label":"Painel inspetor do computador",children:[s.jsxs(lh,{children:[s.jsxs(y1,{children:[s.jsxs(b1,{children:[s.jsxs(ch,{children:["#",te.id," · ",ih(te.agent_version)]}),s.jsxs(uh,{$color:zn,$bgColor:Zn,children:[s.jsx("span",{className:"dot"}),x1[te.health_status]||te.health_status]})]}),s.jsxs(v1,{children:[s.jsx(hs,{type:"button",onClick:I,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:s.jsx(Ey,{size:15})}),s.jsx(hs,{type:"button",onClick:()=>Xn(E=>!E),title:Ze?"Expandir painel":"Recolher painel","aria-label":Ze?"Expandir painel":"Recolher painel",children:Ze?s.jsx(cd,{size:15}):s.jsx(Wu,{size:15})}),_&&(f==null?void 0:f.role)!=="VIEWER"&&s.jsx(hs,{type:"button",$danger:!0,onClick:()=>kt(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:s.jsx(gl,{size:15})})]})]}),s.jsxs("div",{children:[s.jsx(dh,{children:ge(te.hostname)}),s.jsxs(ph,{children:[s.jsxs("span",{className:"loc-text",title:`${ge(te.unit_name)} · ${ge(te.sector_name)}`,children:[ge(te.unit_name)," · ",ge(te.sector_name)]}),At&&!Ze&&s.jsxs(w1,{type:"button",$open:zt,onClick:()=>Lt(E=>!E),"aria-expanded":zt,title:"Mover estação para outra unidade ou setor",children:[s.jsx(yl,{size:11}),s.jsx("span",{children:zt?"Fechar":"Mover"})]})]})]}),zt&&At&&!Ze&&s.jsx(S1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${te.unit_id}:${te.sector_id}`,onChange:eo,children:i.map(E=>(E.sectors||[]).map(H=>s.jsxs("option",{value:`${E.id}:${H.id}`,children:[ge(E.name)," — ",ge(H.name)]},`${E.id}:${H.id}`)))}),s.jsxs(j1,{$bg:yr.bg,$color:yr.color,children:[s.jsxs("span",{className:"act-left",children:[s.jsx("span",{className:"act-dot"}),s.jsx("span",{className:"act-headline",children:yr.headline})]}),s.jsxs("span",{className:"act-right",children:[yr.alertIcon&&s.jsx(Xs,{size:12}),s.jsx("span",{children:yr.badge})]})]})]}),!Ze&&s.jsxs(k1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[s.jsx(mu,{type:"button",role:"tab","aria-selected":rt==="DIAG",$active:rt==="DIAG",onClick:()=>Xt("DIAG"),children:s.jsx("span",{children:"Visão geral"})}),s.jsxs(mu,{type:"button",role:"tab","aria-selected":rt==="ACTIONS",$active:rt==="ACTIONS",onClick:()=>Xt("ACTIONS"),children:[s.jsx("span",{children:"Ações"}),s.jsx("span",{className:"tab-count",children:d.length})]}),L&&s.jsxs(mu,{type:"button",role:"tab","aria-selected":rt==="CHAT",$active:rt==="CHAT",$highlight:l.length>0,onClick:()=>Xt("CHAT"),children:[s.jsx("span",{children:"Chat"}),s.jsx("span",{className:"tab-count",children:l.length})]})]}),s.jsxs(N1,{ref:rt==="CHAT"?Jn:null,children:[(Ze||rt==="DIAG")&&s.jsxs(s.Fragment,{children:[s.jsxs(_1,{children:[s.jsxs(Va,{$tone:Ua(Cn,80,92),children:[s.jsx("span",{className:"m-lbl",children:"CPU"}),s.jsxs("span",{className:"m-val",children:[Cn.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,Cn)}%`,background:Wa(Cn,80,92)}})})]}),s.jsxs(Va,{$tone:Ua(yn,80,92),children:[s.jsx("span",{className:"m-lbl",children:"RAM"}),s.jsxs("span",{className:"m-val",children:[yn.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,yn)}%`,background:Wa(yn,80,92,pe.colors.brandPrimaryLight)}})})]}),s.jsxs(Va,{$tone:Ua(xr,82,92),children:[s.jsx("span",{className:"m-lbl",children:"Disco"}),s.jsxs("span",{className:"m-val",children:[xr.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,xr)}%`,background:Wa(xr,82,92,pe.colors.status.OFFLINE)}})})]}),s.jsxs(Va,{$tone:_t>0?Ua(_t,75,85):pe.colors.textMuted,children:[s.jsx("span",{className:"m-lbl",children:"Temp."}),s.jsx("span",{className:"m-val",children:_t>0?`${_t.toFixed(0)}°C`:"N/D"}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${_t>0?Math.min(100,_t/95*100):0}%`,background:Wa(_t,75,85,pe.colors.brandPrimaryLight)}})})]})]}),js&&s.jsxs($1,{children:[s.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",te.last_seen_at?new Date(te.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!Ze&&s.jsxs(s.Fragment,{children:[s.jsx(Z1,{telemetryHistory:xn}),s.jsxs(C1,{children:[s.jsxs(Hr,{children:[s.jsx("dt",{children:"Endereço IP"}),s.jsx("dd",{className:"mono",children:s.jsxs(xu,{type:"button",$copied:gt==="ip",onClick:()=>mr("ip",te.ip_address),title:"Copiar endereço IPv4",children:[s.jsx("span",{children:te.ip_address||"0.0.0.0"}),s.jsx("span",{className:"copy-ico",children:gt==="ip"?s.jsx(Yn,{size:13}):s.jsx(Ao,{size:12})})]})})]}),s.jsxs(Hr,{children:[s.jsx("dt",{children:"Endereço MAC"}),s.jsx("dd",{className:"mono",children:te.mac_address?s.jsxs(xu,{type:"button",$copied:gt==="mac",onClick:()=>mr("mac",te.mac_address),title:"Copiar endereço MAC",children:[s.jsx("span",{children:te.mac_address}),s.jsx("span",{className:"copy-ico",children:gt==="mac"?s.jsx(Yn,{size:13}):s.jsx(Ao,{size:12})})]}):s.jsx("span",{style:{color:pe.colors.textMuted},children:"Não informado"})})]}),s.jsxs(Hr,{children:[s.jsx("dt",{children:"Spooler de impressão"}),s.jsxs("dd",{style:{color:te.spooler_running?pe.colors.status.NORMAL:pe.colors.status.CRITICAL},children:[s.jsx(bs,{size:13}),s.jsx("span",{children:te.spooler_running?"Ativo":"Parado"})]})]}),s.jsxs(Hr,{children:[s.jsx("dt",{children:"Equipamento"}),s.jsxs("dd",{children:[ge(te.manufacturer||"N/D")," ",ge(te.model||"")]})]}),s.jsxs(Hr,{children:[s.jsx("dt",{children:"Serial"}),s.jsx("dd",{className:"mono",children:te.serial_number?s.jsxs(xu,{type:"button",$copied:gt==="serial",onClick:()=>mr("serial",te.serial_number),title:`Copiar serial (confiança ${te.identity_confidence||"LOW"})`,children:[s.jsx("span",{children:te.serial_number}),s.jsx("span",{style:{color:pe.colors.textMuted,fontSize:"0.68rem"},children:te.identity_confidence||"LOW"}),s.jsx("span",{className:"copy-ico",children:gt==="serial"?s.jsx(Yn,{size:13}):s.jsx(Ao,{size:12})})]}):s.jsx("span",{style:{color:pe.colors.textMuted},children:"Não informado"})})]}),s.jsxs(Hr,{children:[s.jsx("dt",{children:"Tipo"}),s.jsx("dd",{children:(f==null?void 0:f.role)==="ADMIN_N2"?s.jsx("select",{"data-drawer-chassis-select":"true",disabled:A,value:Rm(te),onChange:async E=>{const H=E.target.value;if(!(!e||!st)){D(!0);try{await Le.updateMachineChassisType(e,st,H),me({type:"ok",text:`Tipo atualizado para ${sh(H)} (mapa 3D e energia sincronizados).`})}catch(fe){me({type:"err",text:fe.message})}finally{D(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${pe.colors.borderStrong}`,background:pe.colors.bgSurface,color:pe.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:d1.map(E=>s.jsx("option",{value:E.value,children:E.label},E.value))}):s.jsx("span",{children:sh(te)})})]}),s.jsxs(Hr,{children:[s.jsx("dt",{children:"Processador"}),s.jsx("dd",{children:ge(te.cpu_model||te.processor||"Não informado")})]}),s.jsxs(Hr,{children:[s.jsx("dt",{children:"Memória e disco"}),s.jsxs("dd",{className:"mono",children:[(Number(te.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",te.disk_total_gb||0," GB ",te.disk_type||"N/D"]})]}),s.jsxs(Hr,{children:[s.jsx("dt",{children:"Sistema"}),s.jsx("dd",{children:ge(te.os_version||"Windows")})]})]}),Te&&(()=>{var Ut,at,Ge,Et;const E=Te.live_estimate||{},H=Te.installed_projection||{},fe=Te.period_summary||{},Ee=Te.hardware_profile||{},He=(f==null?void 0:f.role)==="ADMIN_N2",Zt=Ee.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Ee.power_plan==="POWER_SAVER"?"Economia":Ee.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function rn(Wt=!1){if(!(!e||!st)){_e(!0);try{const lt=await Le.updateMachineEnergyCalibration(e,st,Wt?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:se.idle!==""?Number(se.idle):null,custom_active_watts:se.active!==""?Number(se.active):null});lt!=null&&lt.detail&&Ce(lt.detail),G(!1),me({type:"ok",text:Wt?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(lt){me({type:"err",text:lt.message})}finally{_e(!1)}}}return s.jsxs(fh,{"data-machine-energy-card":"true",style:{marginTop:10},children:[s.jsxs("div",{className:"ps-top",children:[s.jsxs("span",{className:"ps-title",children:[s.jsx(gs,{size:13}),s.jsx("span",{children:"Consumo de energia"})]}),s.jsx("span",{className:"ps-pill",style:{background:E.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:E.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:E.total_watts>0?`${Math.round(E.total_watts)} W agora`:"0 W (offline)"})]}),s.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[s.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[s.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),s.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(fe.cost_brl||0).toFixed(2).replace(".",",")]}),s.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(fe.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),s.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[s.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),s.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(H.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),s.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(H.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),s.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[s.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),s.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:fe.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(fe.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),s.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(fe.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),s.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((Ut=E.breakdown)==null?void 0:Ut.cpu_watts)||0),"W · Plataforma"," ",Math.round((((at=E.breakdown)==null?void 0:at.platform_watts)||0)+(((Ge=E.breakdown)==null?void 0:Ge.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((Et=E.breakdown)==null?void 0:Et.monitors_watts)||0),"W · Plano: ",s.jsx("strong",{children:Zt})]}),Array.isArray(E.warnings)&&E.warnings.length>0&&s.jsx("div",{className:"ps-event",children:E.warnings[0]}),be&&He?s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[s.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[s.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",s.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:se.idle,onChange:Wt=>Ae(lt=>({...lt,idle:Wt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),s.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",s.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:se.active,onChange:Wt=>Ae(lt=>({...lt,active:Wt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),s.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[s.jsx("button",{type:"button",className:"ps-link",disabled:Fe,onClick:()=>rn(!0),children:"Restaurar auto"}),s.jsx("button",{type:"button",className:"ps-link",disabled:Fe,onClick:()=>G(!1),children:"Cancelar"}),s.jsx("button",{type:"button",className:"ps-link",disabled:Fe,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>rn(!1),children:Fe?"Salvando...":"Salvar"})]})]}):s.jsxs("div",{className:"ps-foot",children:[s.jsxs("span",{children:[Te.city_name||"Ipojuca - PE"," · R$ ",Number(Te.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),He&&s.jsx("button",{type:"button",className:"ps-link",onClick:()=>G(!0),children:"Calibrar (W)"})]})]})})()]})]}),!Ze&&rt==="ACTIONS"&&(()=>{var lt,De,Es,Cs,Yr,$s;const E=oh.map(ct=>({...ct,items:d.filter(Ct=>vi(Ct).group===ct.id)})).filter(ct=>ct.items.length>0&&(vt==="ALL"||vt===ct.id)),H=((lt=X==null?void 0:X.sync)==null?void 0:lt.status)||"NONE",fe=H==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:H==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:H==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Ee=((De=X==null?void 0:X.blocked_domains)==null?void 0:De.length)||0,He=((Es=X==null?void 0:X.blocked_apps)==null?void 0:Es.length)||0,Zt=((Cs=X==null?void 0:X.allowed_domains)==null?void 0:Cs.length)||0,rn=(f==null?void 0:f.role)==="ADMIN_N2"&&!!T,Ut=(f==null?void 0:f.role)==="ADMIN_N2"||(f==null?void 0:f.role)==="TECH_N1",at=(Z==null?void 0:Z.active_session)||null,Ge=!!(Z!=null&&Z.can_connect),Et=!!(Z!=null&&Z.config_enabled),Wt=at?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:Et?Z!=null&&Z.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Ge?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return s.jsxs(s.Fragment,{children:[Z&&s.jsxs(R1,{$active:!!at,"data-machine-remote-card":"true",children:[s.jsxs("div",{className:"ra-top",children:[s.jsxs("span",{className:"ra-title",children:[s.jsx(Ha,{size:13}),s.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),s.jsx("span",{className:"ra-pill","data-machine-remote-state":at?"ACTIVE":Et?Ge?"READY":Z.last_error?"ERROR":"PENDING":"DISABLED",style:{background:Wt.bg,color:Wt.color},children:Wt.label})]}),s.jsx("div",{className:"ra-meta",children:Ge?s.jsxs(s.Fragment,{children:[s.jsxs("span",{children:["ID:"," ",s.jsx("span",{className:"ra-id",children:Ga(Z.rustdesk_id)}),Z.rustdesk_version?` · v${Z.rustdesk_version}`:""]}),s.jsx("span",{children:"Cofre AES-256-GCM"})]}):Et?s.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):s.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),Z.last_error&&s.jsx("div",{className:"ra-error",children:ge(Z.last_error)}),at&&s.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",s.jsx("strong",{children:ge(at.user_name||"TI")}),at.reason?` · ${ge(at.reason)}`:""]}),s.jsx("div",{className:"ra-actions",children:Ut?s.jsxs(s.Fragment,{children:[Ge?s.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>v({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[s.jsx(Ha,{size:13}),s.jsx("span",{children:"Acesso Remoto"})]}):B&&s.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:pe.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>B(),children:"Configurar Acesso Remoto"}),at&&s.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:M.ending,onClick:()=>q(at.session_uuid),children:[s.jsx(gs,{size:12}),s.jsx("span",{children:M.ending?"Encerrando...":"Encerrar sessão"})]})]}):s.jsx("span",{style:{fontSize:"0.69rem",color:pe.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),X&&s.jsxs(fh,{"data-machine-policy-card":"true",children:[s.jsxs("div",{className:"ps-top",children:[s.jsxs("span",{className:"ps-title",children:[Ee+He>0?s.jsx(Fy,{size:13}):s.jsx(ud,{size:13}),s.jsx("span",{children:"Bloqueios nesta estação"})]}),s.jsx("span",{className:"ps-pill","data-machine-policy-sync":H,style:{background:fe.bg,color:fe.color},children:fe.label})]}),s.jsx("div",{className:"ps-counts",children:Ee+He>0?s.jsxs(s.Fragment,{children:[s.jsx("strong",{children:Ee})," ",Ee===1?"site bloqueado":"sites bloqueados"," ·"," ",s.jsx("strong",{children:He})," ",He===1?"programa bloqueado":"programas bloqueados",Zt>0?` · ${Zt} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),H==="ERROR"&&((Yr=X.sync)==null?void 0:Yr.last_error)&&s.jsx("div",{className:"ps-error",children:ge(X.sync.last_error)}),(($s=X.sync)==null?void 0:$s.last_blocked_event)&&s.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",ge(X.sync.last_blocked_event)]}),s.jsxs("div",{className:"ps-foot",children:[s.jsx("span",{children:(X.matched_policies||[]).length>0?`Regras: ${X.matched_policies.map(ct=>ge(ct.name)).slice(0,2).join(", ")}${X.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),rn&&s.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>T(te),children:"Gerenciar bloqueios"})]})]}),s.jsxs(M1,{children:[s.jsx("span",{children:"Catálogo homologado"}),s.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),s.jsxs(z1,{role:"group","aria-label":"Filtrar ações por categoria",children:[s.jsxs(hh,{type:"button",$active:vt==="ALL",onClick:()=>mt("ALL"),children:["Todas (",d.length,")"]}),oh.map(ct=>s.jsx(hh,{type:"button",$active:vt===ct.id,onClick:()=>mt(ct.id),children:ct.id==="SYSTEM"?"Sistema":ct.label},ct.id))]}),E.map(ct=>s.jsxs(L1,{children:[s.jsxs(O1,{children:[s.jsx("span",{children:ct.label}),s.jsx("span",{className:"grp-count",children:ct.items.length})]}),s.jsx(F1,{children:ct.items.map(Ct=>{const Kr=Ct.permittedForCurrentUser,Rr=le===Ct.code,bn=vi(Ct),Bn=bn.Icon,$n=Ct.riskLevel==="MEDIUM"||Ct.riskLevel==="HIGH";return s.jsxs(D1,{type:"button",$risk:Ct.riskLevel,disabled:!Kr||Rr,onClick:()=>$r(Ct),title:ge(Ct.description),children:[s.jsx("span",{className:"act-ico",children:s.jsx(Bn,{size:15})}),s.jsxs("span",{className:"act-copy",children:[s.jsx("span",{className:"act-title",children:bn.label}),s.jsx("span",{className:"act-sub",children:bn.subtitle})]}),s.jsx("span",{className:"act-trail",children:Kr?Rr?s.jsxs("span",{className:"act-busy",children:[s.jsx("i",{}),"Enviando"]}):s.jsxs(s.Fragment,{children:[$n&&s.jsx("span",{className:"act-risk-pill",children:Ax[Ct.riskLevel]||Ct.riskLevel}),s.jsx("span",{className:"act-chev",children:s.jsx(Wu,{size:14})})]}):s.jsx("span",{className:"act-locked",children:"Restrito"})})]},Ct.code)})})]},ct.id))]})})(),!Ze&&rt==="CHAT"&&L&&s.jsx(H1,{children:l.length===0?s.jsxs(U1,{children:[s.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(E=>{const H=E.direction==="SERVER_TO_CLIENT",fe=E.created_at?new Date(E.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return s.jsx(W1,{$fromTi:H,children:s.jsxs(V1,{$fromTi:H,children:[s.jsxs("div",{className:"cb-head",children:[s.jsx("span",{className:"cb-sender",children:ge(E.sender)}),fe&&s.jsx("span",{className:"cb-time",children:fe})]}),s.jsx("div",{children:ge(E.message)}),H&&s.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(E.delivered_to_agent)?s.jsxs(s.Fragment,{children:[s.jsx(Hy,{size:11}),s.jsx("span",{children:"Entregue no PC"})]}):s.jsxs(s.Fragment,{children:[s.jsx(vs,{size:10}),s.jsx("span",{children:"Na fila do agente"})]})})]})},E.id)})})]}),!Ze&&rt==="DIAG"&&s.jsx(gu,{children:s.jsxs(I1,{type:"button",onClick:br,disabled:z,children:[s.jsx(xl,{size:14}),s.jsx("span",{children:z?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!Ze&&rt==="ACTIONS"&&(()=>{const E=ws[0]||null,H=Ye||(E?{taskId:E.task_id,taskCode:E.task_code,title:vi({code:E.task_code,title:E.task_code}).label,status:E.status||"COMPLETED",summary:ge(E.output_summary||"Execução registrada no histórico."),timestamp:new Date(E.completed_at||E.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(He=>He.code===E.task_code)||null}:null),fe=H?gh(H.status):null,Ee=H&&(H.status==="RUNNING"||H.status==="DISPATCHED"||H.status==="PENDING");return s.jsx(gu,{children:s.jsxs(B1,{$tone:fe?fe.color:pe.colors.textMuted,$pulsing:!!Ee,children:[s.jsxs("div",{className:"le-left",children:[s.jsx("span",{className:"le-dot"}),s.jsxs("div",{className:"le-text",children:[s.jsx("span",{className:"le-title",children:H?`Última ação: ${H.title}`:"Pronto para executar ações"}),s.jsx("span",{className:"le-meta",children:H?`${fe.label} · ${H.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),H&&s.jsx("button",{type:"button",className:"le-btn",onClick:()=>We(H),children:"Ver retorno"})]})})})(),!Ze&&rt==="CHAT"&&L&&s.jsx(gu,{children:(f==null?void 0:f.role)!=="VIEWER"?s.jsxs(G1,{onSubmit:qr,children:[s.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:ce,onChange:E=>Re(E.target.value)}),s.jsxs("button",{type:"submit",disabled:he||!ce.trim(),children:[s.jsx($y,{size:13}),s.jsx("span",{children:"Enviar"})]})]}):s.jsx("div",{style:{fontSize:"0.74rem",color:pe.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(Ve==null?void 0:Ve.open)&&s.jsx(wi,{onClick:()=>It(null),children:s.jsxs(Si,{onClick:E=>E.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[s.jsxs(ji,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ki,{$tone:"brand",children:s.jsx(bs,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Instalar impressora homologada"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ge(te.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:te.ip_address})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(hs,{type:"button",onClick:()=>It(null),"aria-label":"Fechar",children:s.jsx(qs,{size:15})})})]}),Ve.loading&&s.jsxs(mh,{$tone:"warning",children:[s.jsx("span",{className:"on-ico",children:s.jsx(vs,{size:15})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),s.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),Ve.error&&s.jsx(ko,{$tone:"danger",children:Ve.error}),!Ve.loading&&Ve.printers.length>0&&s.jsx(Q1,{children:Ve.printers.map(E=>{const H=E.id===Ve.selectedId;return s.jsxs(X1,{$selected:H,$source:E.source,children:[s.jsx("input",{type:"radio",name:"approved_printer",checked:H,onChange:()=>It(fe=>fe&&{...fe,selectedId:E.id})}),s.jsxs("span",{className:"pr-left",children:[s.jsx("span",{className:"pr-ico",children:s.jsx(bs,{size:15})}),s.jsxs("span",{className:"pr-info",children:[s.jsxs("span",{className:"pr-name",children:[s.jsx("span",{children:E.name}),s.jsx("span",{className:"pr-tag",children:E.source==="NETWORK"?"Rede":E.source==="INSTALLED"?"Instalada":"Homologada"})]}),s.jsxs("span",{className:"pr-ip",children:[E.ip_address,E.model?` · ${E.model}`:""]})]})]}),s.jsx("span",{className:"pr-check",children:H&&s.jsx(Yn,{size:11,strokeWidth:2.4})})]},E.id)})}),s.jsxs(No,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Risco Alto · Admin N2"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(hn,{type:"button",onClick:()=>It(null),children:"Cancelar"}),s.jsx(hn,{type:"button",$variant:"primary",disabled:!Ve.selectedId,onClick:ot,children:"Instalar impressora"})]})]})]})}),Ot.open&&s.jsx(wi,{onClick:()=>St({open:!1,task:null}),children:s.jsxs(Si,{onClick:E=>E.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[s.jsxs(ji,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ki,{$tone:"danger",children:s.jsx(gs,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Reiniciar estação de trabalho"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação de alto impacto"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Requer confirmação"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(hs,{type:"button",onClick:()=>St({open:!1,task:null}),"aria-label":"Fechar",children:s.jsx(qs,{size:15})})})]}),s.jsxs(bu,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ge(te.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:te.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Aviso na tela"}),s.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),s.jsx(ko,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),s.jsxs(No,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(hn,{type:"button",onClick:()=>St({open:!1,task:null}),children:"Cancelar"}),s.jsxs(hn,{type:"button",$variant:"danger",onClick:et,children:[s.jsx(gs,{size:13}),s.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),C&&(()=>{const H=vi({code:C.taskCode,title:C.title}).Icon,fe=gh(C.status),Ee=J1(C.summary),He=C.status==="RUNNING"||C.status==="DISPATCHED"||C.status==="PENDING",Zt=C.status==="FAILED"||C.status==="EXPIRED",rn=Zt?"error":He?"active":"done",Ut=Zt?"error":He?"pending":"done";return s.jsx(wi,{onClick:En,children:s.jsxs(Si,{onClick:at=>at.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${C.title}`,children:[s.jsxs(ji,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ki,{$tone:fe.tone==="danger"?"danger":fe.tone==="warning"?"warning":"brand",children:s.jsx(H,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:C.title}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ge(te.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:te.ip_address}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:C.timestamp})]})]})]}),s.jsxs("div",{className:"mh-right",children:[s.jsxs(uh,{$color:fe.color,$bgColor:fe.bg,children:[s.jsx("span",{className:"dot"}),fe.label]}),s.jsx(hs,{type:"button",onClick:En,"aria-label":"Fechar",children:s.jsx(qs,{size:15})})]})]}),s.jsxs(q1,{"aria-label":"Etapas da execução remota",children:[s.jsxs(yu,{$state:"done",children:[s.jsx("span",{className:"st-mark",children:s.jsx(Yn,{size:10,strokeWidth:2.5})}),s.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),s.jsxs(yu,{$state:rn,children:[s.jsx("span",{className:"st-mark",children:rn==="done"?s.jsx(Yn,{size:10,strokeWidth:2.5}):rn==="error"?"!":"2"}),s.jsx("span",{className:"st-lbl",children:rn==="active"?"Na fila do agente":"Enviada ao agente"})]}),s.jsxs(yu,{$state:Ut,children:[s.jsx("span",{className:"st-mark",children:Ut==="done"?s.jsx(Yn,{size:10,strokeWidth:2.5}):Ut==="error"?"!":"3"}),s.jsx("span",{className:"st-lbl",children:Ut==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ee.structured?s.jsx(Y1,{children:Ee.items.map((at,Ge)=>s.jsxs(K1,{children:[s.jsx("dt",{children:at.label}),s.jsx("dd",{children:at.value})]},Ge))}):s.jsxs(mh,{$tone:fe.tone==="danger"?"danger":fe.tone==="warning"?"warning":"brand",children:[s.jsx("span",{className:"on-ico",children:Zt?s.jsx(Xs,{size:16}):He?s.jsx(vs,{size:16}):s.jsx(Yn,{size:16})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:fe.lead}),s.jsx("span",{className:"on-msg",children:Ee.message})]})]}),s.jsxs(No,{children:[s.jsx("div",{className:"mf-left",children:s.jsxs(hn,{type:"button",$variant:"ghost",$copied:gt==="report",onClick:()=>mr("report",Ee.message),title:"Copiar saída completa da tarefa",children:[gt==="report"?s.jsx(Yn,{size:13}):s.jsx(Ao,{size:13}),s.jsx("span",{children:gt==="report"?"Copiado":"Copiar resultado"})]})}),s.jsxs("div",{className:"mf-right",children:[C.taskRef&&!He&&s.jsxs(hn,{type:"button",onClick:()=>Ln(C.taskRef,C.paramsRef||{}),children:[s.jsx(xl,{size:13}),s.jsx("span",{children:"Executar novamente"})]}),s.jsx(hn,{type:"button",$variant:"primary",onClick:En,children:"Fechar"})]})]})]})})})(),jt&&s.jsx(wi,{onClick:()=>kt(!1),children:s.jsxs(Si,{onClick:E=>E.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[s.jsxs(ji,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ki,{$tone:"danger",children:s.jsx(gl,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Remover equipamento do painel"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação permanente"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Registrada na auditoria"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(hs,{type:"button",onClick:()=>kt(!1),"aria-label":"Fechar",children:s.jsx(qs,{size:15})})})]}),s.jsxs(bu,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ge(te.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:te.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Setor"}),s.jsx("span",{className:"ts-v",children:ge(te.sector_name||"N/D")})]})]}),s.jsx(ko,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),s.jsxs(No,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(hn,{type:"button",onClick:()=>kt(!1),children:"Cancelar"}),s.jsx(hn,{type:"button",$variant:"danger",onClick:async()=>{kt(!1),_&&await _(te.id)},children:"Confirmar remoção"})]})]})]})}),M.open&&s.jsx(wi,{onClick:()=>!M.busy&&!M.ending&&v(E=>({...E,open:!1})),children:s.jsxs(Si,{onClick:E=>E.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[s.jsxs(ji,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(ki,{$tone:"brand",children:s.jsx(Ha,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:M.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:ge(te.hostname)}),s.jsx("span",{children:"·"}),s.jsxs("span",{className:"m-mono",children:["ID ",Ga(((Ir=M.connection)==null?void 0:Ir.rustdesk_id)||(Z==null?void 0:Z.rustdesk_id))]})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(hs,{type:"button",onClick:()=>v(E=>({...E,open:!1})),"aria-label":"Fechar",children:s.jsx(qs,{size:15})})})]}),M.error&&s.jsx(ko,{$tone:"danger",children:M.error}),M.step==="CONFIRM"?s.jsxs("form",{onSubmit:Mn,style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsxs(bu,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:ge(te.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"RustDesk ID"}),s.jsx("span",{className:"ts-v",children:Ga(Z==null?void 0:Z.rustdesk_id)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Servidor"}),s.jsx("span",{className:"ts-v",children:(Z==null?void 0:Z.server_host)||"Self-Hosted"})]})]}),s.jsxs(A1,{children:[s.jsx("label",{htmlFor:"remote-session-reason",children:"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),s.jsx("input",{id:"remote-session-reason",type:"text",maxLength:255,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:M.reason,onChange:E=>v(H=>({...H,reason:E.target.value}))})]}),s.jsx(ko,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),s.jsxs(No,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(hn,{type:"button",disabled:M.busy,onClick:()=>v(E=>({...E,open:!1})),children:"Cancelar"}),s.jsx(hn,{type:"submit",$variant:"primary",disabled:M.busy,"data-remote-confirm-connect":"true",children:M.busy?"Abrindo sessão...":"Conectar agora"})]})]})]}):s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsx(ko,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),s.jsxs(P1,{children:[s.jsxs("a",{className:"ra-launch-primary",href:((Fn=M.connection)==null?void 0:Fn.launch_uri)||"#","data-remote-launch-uri":((Ft=M.connection)==null?void 0:Ft.launch_uri)||"",children:[s.jsx(Ha,{size:14}),s.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),s.jsx("a",{className:"ra-launch-secondary",href:((Dn=M.connection)==null?void 0:Dn.fallback_uri)||"#",children:s.jsx("span",{children:"Abrir rustdesk://"})})]}),s.jsxs(T1,{children:[s.jsxs("div",{className:"rc-row",children:[s.jsxs("div",{children:[s.jsx("div",{className:"rc-k",children:"ID da estação"}),s.jsx("div",{className:"rc-v",children:Ga((Jt=M.connection)==null?void 0:Jt.rustdesk_id)})]}),s.jsxs("div",{children:[s.jsx("div",{className:"rc-k",children:"Servidor institucional"}),s.jsx("div",{className:"rc-v",children:((_s=M.connection)==null?void 0:_s.server_host)||"—"})]})]}),s.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[s.jsxs("div",{children:[s.jsxs("div",{className:"rc-k",children:[s.jsx(Oy,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),s.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:M.showPassword?((vr=M.connection)==null?void 0:vr.session_password)||"—":"••••••••••••••••••••"})]}),s.jsxs("div",{className:"rc-btns",children:[s.jsxs(hn,{type:"button",onClick:()=>v(E=>({...E,showPassword:!E.showPassword})),children:[M.showPassword?s.jsx(Em,{size:13}):s.jsx(_m,{size:13}),s.jsx("span",{children:M.showPassword?"Ocultar":"Mostrar"})]}),s.jsxs(hn,{type:"button",$copied:M.copiedPass,onClick:()=>{var E,H;(E=M.connection)!=null&&E.session_password&&((H=navigator.clipboard)==null||H.writeText(M.connection.session_password).catch(()=>{}),v(fe=>({...fe,copiedPass:!0})),setTimeout(()=>v(fe=>({...fe,copiedPass:!1})),1800))},children:[M.copiedPass?s.jsx(Yn,{size:13}):s.jsx(Ao,{size:13}),s.jsx("span",{children:M.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),s.jsxs(No,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(hn,{type:"button",disabled:M.ending,onClick:()=>v(E=>({...E,open:!1})),children:"Manter aberta"}),s.jsxs(hn,{type:"button",$variant:"danger",disabled:M.ending,"data-remote-end-session":"true",onClick:()=>{var E;return q((E=M.session)==null?void 0:E.session_uuid)},children:[s.jsx(gs,{size:13}),s.jsx("span",{children:M.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const xh={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},yh={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},bh={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function tb(e,r=15){switch(e){case"PRINTER":return s.jsx(bs,{size:r});case"SWITCH":return s.jsx(dd,{size:r});case"ROUTER":case"ACCESS_POINT":return s.jsx(Cm,{size:r});case"UPS":return s.jsx(gs,{size:r});default:return s.jsx(_l,{size:r})}}function nb(e){if(e==null||Number.isNaN(Number(e)))return"—";const r=Math.max(0,Math.floor(Number(e))),i=Math.floor(r/86400),l=Math.floor(r%86400/3600),d=Math.floor(r%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const rb=N.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,sb=N.aside`
  width: min(470px, 96vw);
  height: 100vh;
  background: ${({theme:e})=>e.colors.bgSurface};
  border-left: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  box-shadow: -8px 0 28px rgba(15, 23, 42, 0.14);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: ${({theme:e})=>e.colors.textPrimary};
`,ob=N.div`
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
`,ib=N.button`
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
`,ab=N.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,vh=N.span`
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
`,lb=N.button`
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
`,cb=N.div`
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
`,Ur=N.section`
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
`,wh=N.div`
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
`,ub=N.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,db=N.div`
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
`,pb=N.div`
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
`,fb=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Wr=N.button`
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
`,qa=N.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,hb=N.div`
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
`,Sh=N.div`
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
`,mb=N.div`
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
`,gb=N.div`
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
`,xb=N.table`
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
`,yb=N.div`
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
`;function bb({token:e,deviceId:r,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:f,onDeletedDevice:h,onUpdatedDevice:y,onOpenUnitInMap:b,onOpenProbeMachine:O}){var ce,Re,he,de,ye,me;const[T,B]=j.useState(null),[U,ne]=j.useState(30),[re,oe]=j.useState(!0),[L,V]=j.useState(!1),[_,I]=j.useState(!1),[le,Y]=j.useState(null),X=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ee=(i==null?void 0:i.role)==="ADMIN_N2",Z=j.useCallback(async()=>{if(!(!e||!r))try{const C=await Le.getNetworkDeviceDetail(e,r,U);B(C)}catch(C){Y({tone:"danger",text:C.message||"Falha ao carregar ativo de rede."})}finally{oe(!1)}},[e,r,U]);if(j.useEffect(()=>{oe(!0),Y(null),Z()},[Z,l]),!r)return null;const m=(T==null?void 0:T.device)||null,Te=(T==null?void 0:T.snapshots)||[],Ce=(T==null?void 0:T.alerts)||[],be=(T==null?void 0:T.unit_probe)||null,G=(T==null?void 0:T.print_audit)||null,se=(m==null?void 0:m.metrics)||{},Ae=xh[m==null?void 0:m.device_type]||xh.OTHER,Fe=m!=null&&m.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:yh[m==null?void 0:m.health_status]||yh.UNKNOWN,_e=()=>{var We;const C=(m==null?void 0:m.ip_address)||(m==null?void 0:m.hostname);C&&((We=navigator.clipboard)==null||We.writeText(C).catch(()=>{}),I(!0),setTimeout(()=>I(!1),1800))},A=async()=>{var C;if(!(!m||L)){V(!0),Y(null);try{const We=await Le.probeNetworkDeviceNow(e,m.id);Y({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((C=We.probe_machine)==null?void 0:C.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(We){Y({tone:"danger",text:We.message})}finally{V(!1)}}},D=async()=>{if(!(!m||L)){V(!0),Y(null);try{const C=!m.maintenance_mode,We=await Le.updateNetworkDevice(e,m.id,{maintenance_mode:C});Y({tone:"ok",text:C?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),y==null||y(We.device),await Z()}catch(C){Y({tone:"danger",text:C.message})}finally{V(!1)}}},M=async C=>{try{await Le.acknowledgeNetworkAlert(e,C),await Z()}catch(We){Y({tone:"danger",text:We.message})}},v=async(C,We)=>{if(!(!X||L||!C)){V(!0),Y(null);try{await Le.dispatchAuthorizedTask(e,{machineId:C,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(m==null?void 0:m.name)||(m==null?void 0:m.ip_address)})`}),Y({tone:"ok",text:`Reinício do Spooler enviado para ${We||"a estação"}. A fila deve normalizar em instantes.`})}catch(Ye){Y({tone:"danger",text:Ye.message||"Falha ao reiniciar spooler."})}finally{V(!1)}}},z=async()=>{if(!(!m||!ee||L)&&window.confirm(`Remover "${m.name}" (${m.ip_address||m.hostname||"sem IP"}) do monitoramento?`)){V(!0);try{await Le.deleteNetworkDevice(e,m.id),h==null||h(m.id),d==null||d()}catch(C){Y({tone:"danger",text:C.message}),V(!1)}}},Se=Math.max(20,...Te.map(C=>C.latency_ms!==null&&C.latency_ms!==void 0?Number(C.latency_ms):0));return s.jsx(rb,{onClick:d,"data-network-drawer":"true",children:s.jsxs(sb,{onClick:C=>C.stopPropagation(),children:[s.jsxs(ob,{children:[s.jsxs("div",{className:"title-wrap",children:[s.jsxs("span",{className:"eyebrow",children:[tb(m==null?void 0:m.device_type,13),Ae.label,m!=null&&m.unit_name?` · ${m.unit_name}`:""]}),s.jsx("h2",{children:(m==null?void 0:m.name)||(re?"Carregando ativo...":"Ativo de Rede")}),m&&s.jsxs("div",{className:"sub-meta",children:[s.jsxs(vh,{$bg:Fe.bg,$fg:Fe.fg,$dot:Fe.dot,children:[s.jsx("span",{className:"dot"}),Fe.label]}),s.jsxs(lb,{type:"button",onClick:_e,title:m.ip_address?"Copiar endereço IP":"Copiar hostname",children:[m.ip_address||m.hostname||"Aguardando DHCP",_?s.jsx(Yn,{size:12}):s.jsx(Ao,{size:12})]}),m.hostname&&m.ip_address&&s.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:m.hostname}),m.sector_name&&s.jsx("span",{children:m.sector_name})]})]}),s.jsx(ib,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:s.jsx(qs,{size:16})})]}),s.jsxs(ab,{children:[re&&!m&&s.jsx(qa,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),le&&s.jsx(qa,{$tone:le.tone,children:le.text}),m&&s.jsxs(s.Fragment,{children:[m.status_reason&&m.health_status!=="ONLINE"&&s.jsxs(qa,{$tone:m.health_status==="OFFLINE"||m.health_status==="CRITICAL"?"danger":"warn",children:[s.jsx("strong",{children:"Diagnóstico:"})," ",m.status_reason]}),s.jsxs(cb,{children:[s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"Latência"}),s.jsx("span",{className:"val",children:m.latency_ms!==null&&m.latency_ms!==void 0?`${m.latency_ms} ms`:"—"})]}),s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"Perda"}),s.jsx("span",{className:"val",children:m.packet_loss_pct!==null&&m.packet_loss_pct!==void 0?`${m.packet_loss_pct}%`:"—"})]}),s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"Uptime"}),s.jsx("span",{className:"val",children:nb(m.uptime_seconds)})]}),s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"SNMP"}),s.jsx("span",{className:"val",children:se.snmp_ok?"Ativo":se.ipp_ok?"IPP":"ICMP/TCP"})]})]}),s.jsxs(Ur,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(ud,{size:14})," Ações operacionais"]}),(be==null?void 0:be.elected_machine)&&s.jsxs("span",{className:"sec-sub",children:["Sonda: ",s.jsx("strong",{children:be.elected_machine.hostname}),be.failover_active?" (failover)":""]})]}),s.jsxs(fb,{children:[X&&s.jsxs(Wr,{type:"button",$variant:"primary",onClick:A,disabled:L,children:[s.jsx(xl,{size:14})," Testar agora"]}),(be==null?void 0:be.elected_machine)&&O&&s.jsxs(Wr,{type:"button",onClick:()=>O(be.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[s.jsx(pl,{size:14}),be.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),m.management_url&&s.jsx(Wr,{type:"button",onClick:()=>window.open(m.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),m.sector_id&&b&&s.jsxs(Wr,{type:"button",onClick:()=>{b(m.unit_id,m.id),d==null||d()},children:[s.jsx(yl,{size:14})," Ver no Mapa 3D"]}),X&&s.jsx(Wr,{type:"button",onClick:D,disabled:L,children:m.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),X&&f&&s.jsxs(Wr,{type:"button",onClick:()=>f(m),children:[s.jsx(Uu,{size:14})," Editar"]}),ee&&s.jsxs(Wr,{type:"button",$variant:"danger",onClick:z,disabled:L,children:[s.jsx(gl,{size:14})," Excluir"]})]})]}),m.device_type==="PRINTER"&&s.jsxs(s.Fragment,{children:[s.jsxs(Ur,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(bs,{size:14})," Tinta / Toner & Status de Hardware"]}),s.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[se.printer_status&&s.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:se.printer_status}),se.page_count!==null&&se.page_count!==void 0&&s.jsxs("span",{className:"sec-sub",children:[s.jsx("strong",{children:Number(se.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(se.printer_errors)&&se.printer_errors.length>0&&s.jsxs(qa,{$tone:"danger",children:[s.jsx(Xs,{size:13,style:{verticalAlign:"middle",marginRight:5}}),s.jsx("strong",{children:"Erros detectados:"})," ",se.printer_errors.join(" · ")]}),Array.isArray(se.toners)&&se.toners.length>0?se.toners.map((C,We)=>{const Ye=C.level_pct,nt=Ye!==null&&Ye<=Number(m.toner_crit_pct??5),vt=Ye!==null&&!nt&&Ye<=Number(m.toner_warn_pct??15),mt=C.color&&C.color.startsWith("#")?C.color:bh[C.color]||bh.black;return s.jsxs(wh,{$color:mt,$warn:vt,$crit:nt,children:[s.jsxs("div",{className:"t-top",children:[s.jsx("span",{className:"t-name",children:C.name}),s.jsx("span",{className:"t-pct",children:Ye!==null?`${Ye}%`:C.supply_status||"OK"})]}),s.jsx("div",{className:"t-bar",children:s.jsx("div",{className:"t-fill",style:{width:`${Ye!==null?Ye:100}%`}})})]},`${C.name}-${We}`)}):s.jsx("span",{className:"sec-sub",children:se.snmp_ok||se.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),s.jsxs(Ur,{"data-printer-queue":"true",children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(vs,{size:14})," Fila de impressão ao vivo"]}),s.jsxs("span",{className:"sec-sub",children:[((ce=G==null?void 0:G.live_queue)==null?void 0:ce.length)||0," na fila das estações",(G==null?void 0:G.ipp_queued_count)!==null&&(G==null?void 0:G.ipp_queued_count)!==void 0?` · ${G.ipp_queued_count} na impressora (IPP)`:""]})]}),G!=null&&G.live_queue&&G.live_queue.length>0?G.live_queue.map(C=>s.jsxs(yb,{$err:!!C.is_error,children:[s.jsxs("div",{className:"q-main",children:[s.jsxs("span",{className:"q-title",children:[C.user_name," · ",C.machine_hostname]}),s.jsxs("span",{className:"q-sub",children:[C.job_status,C.pages_total>0?` · ${C.pages_printed}/${C.pages_total} pág(s)`:""]})]}),X&&C.machine_id&&s.jsx(Wr,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:L,onClick:()=>v(C.machine_id,C.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${C.machine_id}-${C.spooler_job_id}-${C.id}`)):s.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),s.jsxs(Ur,{"data-printer-audit":"true",children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(_l,{size:14})," Impressões auditadas (por quem)"]}),s.jsx(mb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(C=>s.jsx("button",{type:"button",className:U===C.d?"active":"",onClick:()=>ne(C.d),children:C.label},C.d))})]}),s.jsxs(gb,{children:[s.jsxs("div",{className:"mk",children:[s.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),s.jsx("span",{className:"mk-val",children:((Re=G==null?void 0:G.totals)==null?void 0:Re.pages_today)??0})]}),s.jsxs("div",{className:"mk",children:[s.jsxs("span",{className:"mk-lbl",children:["Págs (",U,"d)"]}),s.jsx("span",{className:"mk-val",children:((he=G==null?void 0:G.totals)==null?void 0:he.pages_period)??0})]}),s.jsxs("div",{className:"mk",children:[s.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),s.jsx("span",{className:"mk-val",children:((de=G==null?void 0:G.totals)==null?void 0:de.jobs_period)??0})]}),s.jsxs("div",{className:"mk",children:[s.jsx("span",{className:"mk-lbl",children:"Erros"}),s.jsx("span",{className:"mk-val",style:{color:(((ye=G==null?void 0:G.totals)==null?void 0:ye.errors_period)||0)>0?"#C81E1E":void 0},children:((me=G==null?void 0:G.totals)==null?void 0:me.errors_period)??0})]})]}),G!=null&&G.by_user&&G.by_user.length>0?s.jsxs(s.Fragment,{children:[s.jsxs(xb,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Usuário"}),s.jsx("th",{children:"Estação"}),s.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),s.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),s.jsx("tbody",{children:G.by_user.slice(0,8).map(C=>s.jsxs("tr",{children:[s.jsx("td",{style:{fontWeight:600},children:C.user_name}),s.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(C.machines||[]).join(", ")||"—"}),s.jsx("td",{className:"num",children:C.jobs_count}),s.jsx("td",{className:"num",children:C.pages_total})]},C.user_name))})]}),G.recent_jobs&&G.recent_jobs.length>0&&s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[s.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),G.recent_jobs.slice(0,6).map(C=>s.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[s.jsxs("span",{children:[s.jsx("strong",{children:C.user_name})," · ",C.machine_hostname]}),s.jsxs("span",{style:{fontFamily:"monospace",color:C.status==="ERROR"?"#C81E1E":"#334155"},children:[C.status==="ERROR"?"Erro":`${C.pages} pág`," ·"," ",new Date(C.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},C.id))]})]}):s.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(m.device_type==="SWITCH"||m.device_type==="ROUTER"||m.device_type==="ACCESS_POINT")&&s.jsxs(Ur,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(dd,{size:14})," Interfaces & Portas"]}),se.ports_total?s.jsxs("span",{className:"sec-sub",children:[s.jsx("strong",{children:se.ports_up??0})," / ",se.ports_total," UP"]}):null]}),Array.isArray(se.ports)&&se.ports.length>0?s.jsx(ub,{children:se.ports.map(C=>s.jsxs(db,{$up:C.status==="UP",title:`${C.name} — ${C.status}${C.speed_mbps?` (${C.speed_mbps} Mbps)`:""}`,children:[s.jsxs("div",{className:"p-top",children:[s.jsxs("span",{children:["#",C.index]}),s.jsx("span",{className:"p-dot"})]}),s.jsx("span",{className:"p-name",children:C.name}),s.jsx("span",{className:"p-spd",children:C.status==="UP"?C.speed_mbps>=1e3?`${(C.speed_mbps/1e3).toFixed(0)} Gbps`:C.speed_mbps?`${C.speed_mbps} Mbps`:"UP":"DOWN"})]},`${C.index}-${C.name}`))}):s.jsx("span",{className:"sec-sub",children:se.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),m.device_type==="UPS"&&s.jsxs(Ur,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(gs,{size:14})," Energia & Bateria (UPS-MIB)"]}),s.jsxs(vh,{$bg:se.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:se.on_battery?"#991B1B":"#166534",$dot:se.on_battery?"#C81E1E":"#1F7A54",children:[s.jsx("span",{className:"dot"}),se.on_battery?"Em bateria":"Rede elétrica"]})]}),s.jsxs(wh,{$color:se.battery_pct!==null&&se.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:se.battery_pct!==null&&se.battery_pct<=25,children:[s.jsxs("div",{className:"t-top",children:[s.jsx("span",{className:"t-name",children:"Carga da bateria"}),s.jsx("span",{className:"t-pct",children:se.battery_pct!==null&&se.battery_pct!==void 0?`${se.battery_pct}%`:"—"})]}),s.jsx("div",{className:"t-bar",children:s.jsx("div",{className:"t-fill",style:{width:`${se.battery_pct??0}%`}})})]}),s.jsxs(Sh,{children:[s.jsx("span",{className:"k",children:"Tensão entrada"}),s.jsx("span",{className:"v mono",children:se.input_voltage!==null&&se.input_voltage!==void 0?`${se.input_voltage} V`:"—"}),s.jsx("span",{className:"k",children:"Carga saída"}),s.jsx("span",{className:"v mono",children:se.output_load_pct!==null&&se.output_load_pct!==void 0?`${se.output_load_pct}%`:"—"})]})]}),Te.length>0&&s.jsxs(Ur,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(vs,{size:14})," Últimas ",Te.length," sondagens"]}),s.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),s.jsx(pb,{children:Te.map((C,We)=>{const Ye=C.health_status==="OFFLINE"||C.health_status==="CRITICAL",nt=C.health_status==="WARNING",vt=Ye?100:Math.max(18,Math.min(100,Math.round((C.latency_ms||3)/Se*100))),mt=Ye?"#C81E1E":nt?"#D97706":"#1F7A54";return s.jsx("div",{className:"bar",style:{height:`${vt}%`,background:mt},title:`${C.health_status} · ${C.latency_ms!==null?`${C.latency_ms}ms`:"sem resposta"}`},C.id||We)})})]}),Ce.length>0&&s.jsxs(Ur,{children:[s.jsx("div",{className:"sec-head",children:s.jsxs("span",{className:"sec-title",children:[s.jsx(Xs,{size:14})," Histórico de alertas (",Ce.length,")"]})}),Ce.slice(0,6).map(C=>s.jsxs(hb,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"a-msg",children:C.message}),s.jsxs("div",{className:"a-meta",children:[C.status," · ",C.alert_type,C.acknowledged_by?` · Reconhecido por ${C.acknowledged_by}`:""]})]}),C.status==="OPEN"&&X&&s.jsxs(Wr,{type:"button",onClick:()=>M(C.id),children:[s.jsx(By,{size:13})," Reconhecer"]})]},C.id))]}),s.jsxs(Ur,{children:[s.jsx("div",{className:"sec-head",children:s.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),s.jsxs(Sh,{children:[s.jsx("span",{className:"k",children:"Fabricante"}),s.jsx("span",{className:"v",children:m.vendor||"—"}),s.jsx("span",{className:"k",children:"Modelo"}),s.jsx("span",{className:"v",children:m.model||"—"}),s.jsx("span",{className:"k",children:"Hostname (DHCP)"}),s.jsx("span",{className:"v mono",children:m.hostname||m.sys_name||"—"}),s.jsx("span",{className:"k",children:"MAC Address"}),s.jsx("span",{className:"v mono",children:m.mac_address||"—"}),s.jsx("span",{className:"k",children:"Rastreio DHCP"}),s.jsx("span",{className:"v",children:m.hostname&&m.mac_address?"Automático (Hostname/DNS + MAC)":m.hostname?"Automático (Hostname/DNS)":m.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),s.jsx("span",{className:"k",children:"Portas abertas"}),s.jsx("span",{className:"v mono",children:Array.isArray(se.open_ports)&&se.open_ports.length>0?se.open_ports.join(", "):"—"}),s.jsx("span",{className:"k",children:"sysDescr"}),s.jsx("span",{className:"v",children:m.sys_descr||"—"}),s.jsx("span",{className:"k",children:"Intervalo"}),s.jsxs("span",{className:"v mono",children:[m.poll_interval_sec,"s"]}),s.jsx("span",{className:"k",children:"Última sonda"}),s.jsx("span",{className:"v",children:m.last_checked_at?`${new Date(m.last_checked_at).toLocaleString("pt-BR")} (${m.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const To="__NO_NEIGHBORHOOD__",vb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],jh={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Ks(e){return ge(String((e==null?void 0:e.neighborhood)||"").trim())}function Mo(e){return Ks(e)||To}function Ya(e){return e===To?"Sem bairro":e}function kh(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const wb=Bi`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Sb=N.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1;
`,jb=N.button`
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
`,kb=N.div`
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
`,Nh=N.button`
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
`,Nb=N.div`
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
  animation: ${wb} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,_b=N.div`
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
`,Eb=N.button`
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
`,Cb=N.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,_h=N.button`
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
    background: ${bt.CRITICAL.accent};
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
`,$b=N.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,Ib=N.div`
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
`,Rb=N.button`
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
    color: ${bt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${bt.OFFLINE_24H.text};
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
`,Ab=N.div`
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
`,Tb=N.div`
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
`;function Pb({units:e=[],selectedUnitId:r=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Ae,Fe,_e;const[f,h]=j.useState(!1),[y,b]=j.useState(""),[O,T]=j.useState(0),B=j.useRef(null),U=j.useRef(null),ne=j.useMemo(()=>e.find(A=>Number(A.id)===Number(r))||e[0]||null,[e,r]),re=j.useMemo(()=>{var D,M;const A=new Map;for(const v of e){const z=Mo(v),Se=A.get(z)||{key:z,label:Ya(z),count:0,criticalCount:0,totalMachines:0};Se.count+=1,Se.criticalCount+=Number(((D=v.summary)==null?void 0:D.CRITICAL)||0),Se.totalMachines+=Number(((M=v.summary)==null?void 0:M.total)||0),A.set(z,Se)}return[...A.values()].sort((v,z)=>v.key===To?1:z.key===To?-1:v.label.localeCompare(z.label,"pt-BR"))},[e]),oe=j.useMemo(()=>i==="ALL"?"ALL":re.some(A=>A.key===i)?i:"ALL",[i,re]),L=j.useMemo(()=>oe==="ALL"?e:e.filter(A=>Mo(A)===oe),[e,oe]),V=j.useMemo(()=>{const A=kh(y.trim());return A?L.filter(D=>kh(`${ge(D.name)} ${D.code||""} ${Ks(D)} ${jh[D.unit_type]||D.unit_type||""}`).includes(A)):L},[L,y]),_=j.useMemo(()=>{if(!(oe==="ALL"&&!y.trim()&&re.length>1))return[{key:"FLAT",label:null,items:V}];const D=new Map;for(const M of V){const v=Mo(M);D.has(v)||D.set(v,{key:v,label:Ya(v),items:[]}),D.get(v).items.push(M)}return[...D.values()].sort((M,v)=>M.key===To?1:v.key===To?-1:M.label.localeCompare(v.label,"pt-BR"))},[V,oe,y,re.length]),I=j.useMemo(()=>_.flatMap(A=>A.items),[_]);j.useEffect(()=>{if(!f)return;const A=D=>{B.current&&!B.current.contains(D.target)&&h(!1)};return document.addEventListener("mousedown",A),()=>document.removeEventListener("mousedown",A)},[f]),j.useEffect(()=>{const A=D=>{var M,v;if((D.ctrlKey||D.metaKey)&&D.key.toLowerCase()==="k"){const z=String(((M=document.activeElement)==null?void 0:M.tagName)||"").toLowerCase();if(!!((v=document.activeElement)!=null&&v.closest('[role="dialog"]'))&&(z==="input"||z==="textarea"||z==="select"))return;D.preventDefault(),h(ce=>!ce)}else D.key==="Escape"&&f&&h(!1)};return window.addEventListener("keydown",A),()=>window.removeEventListener("keydown",A)},[f]),j.useEffect(()=>{if(f){const A=I.findIndex(D=>Number(D.id)===Number(r));T(A>=0?A:0),setTimeout(()=>{var D;return(D=U.current)==null?void 0:D.focus()},20)}else b("")},[f]),j.useEffect(()=>{T(0)},[oe,y]);const le=A=>{A&&(d&&d(A.id),h(!1))},Y=A=>{if(L.length<=1)return;const D=L.findIndex(v=>Number(v.id)===Number(r)),M=D<0?0:(D+A+L.length)%L.length;d&&d(L[M].id)},X=A=>{if(A.key==="ArrowDown")A.preventDefault(),I.length>0&&T(D=>(D+1)%I.length);else if(A.key==="ArrowUp")A.preventDefault(),I.length>0&&T(D=>(D-1+I.length)%I.length);else if(A.key==="Enter"){A.preventDefault();const D=I[O];D&&le(D)}else A.key==="Escape"&&(A.preventDefault(),h(!1))},ee=oe!=="ALL"?Ya(oe):Ks(ne)||"Todas",Z=ge((ne==null?void 0:ne.name)||"Selecionar unidade"),m=Number(((Ae=ne==null?void 0:ne.summary)==null?void 0:Ae.total)||0),Te=Number(((Fe=ne==null?void 0:ne.summary)==null?void 0:Fe.CRITICAL)||0)>0,Ce=Number(((_e=ne==null?void 0:ne.summary)==null?void 0:_e.OFFLINE_24H)||0)>0,be=Te?bt.CRITICAL.accent:Ce?bt.OFFLINE_24H.accent:null,G=L.findIndex(A=>Number(A.id)===Number(r)),se=oe==="ALL"?"todas as unidades":`bairro ${Ya(oe)}`;return s.jsxs(Sb,{ref:B,"data-unit-picker":"root",children:[s.jsxs(jb,{type:"button","data-unit-picker":"trigger",$open:f,$hasFilter:oe!=="ALL",$dotColor:be,"aria-haspopup":"listbox","aria-expanded":f,title:`Unidade ativa: ${Z} · ${ee} (${m} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h(A=>!A),children:[s.jsxs("span",{className:"p-bairro",children:[s.jsx(yl,{size:12}),s.jsx("span",{children:ee})]}),s.jsx("span",{className:"p-sep","aria-hidden":"true"}),s.jsx("span",{className:"p-unit",children:Z}),s.jsx("span",{className:"p-cnt",children:m}),be&&s.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),s.jsx("span",{className:"p-chev","aria-hidden":"true",children:s.jsx(dl,{size:13})})]}),L.length>1&&s.jsxs(kb,{"aria-label":"Alternar rapidamente entre unidades",children:[s.jsx(Nh,{type:"button","data-unit-picker":"prev",onClick:()=>Y(-1),title:`Unidade anterior em ${se} (${G>=0?`${G+1}/${L.length}`:L.length})`,"aria-label":`Unidade anterior em ${se}`,children:s.jsx(cd,{size:13})}),s.jsx(Nh,{type:"button","data-unit-picker":"next",onClick:()=>Y(1),title:`Próxima unidade em ${se} (${G>=0?`${G+1}/${L.length}`:L.length})`,"aria-label":`Próxima unidade em ${se}`,children:s.jsx(Wu,{size:13})})]}),f&&s.jsxs(Nb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[s.jsxs(_b,{children:[s.jsx("span",{className:"s-ico","aria-hidden":"true",children:s.jsx(Nm,{size:14})}),s.jsx("input",{ref:U,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:y,onChange:A=>b(A.target.value),onKeyDown:X}),y&&s.jsx(Eb,{type:"button",onClick:()=>b(""),title:"Limpar busca","aria-label":"Limpar busca",children:s.jsx(qs,{size:13})})]}),s.jsxs(Cb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[s.jsxs(_h,{type:"button",role:"tab","aria-selected":oe==="ALL","data-neighborhood-chip":"ALL",$active:oe==="ALL",onClick:()=>l&&l("ALL"),children:[s.jsx("span",{children:"Todos"}),s.jsx("span",{className:"n-cnt",children:e.length})]}),re.map(A=>{const D=oe===A.key;return s.jsxs(_h,{type:"button",role:"tab","aria-selected":D,"data-neighborhood-chip":A.key,$active:D,onClick:()=>l&&l(D?"ALL":A.key),title:`${A.label}: ${A.count} ${A.count===1?"unidade":"unidades"} (${A.totalMachines} PCs)`,children:[A.criticalCount>0&&s.jsx("span",{className:"n-dot","aria-hidden":"true"}),s.jsx("span",{children:A.label}),s.jsx("span",{className:"n-cnt",children:A.count})]},A.key)})]}),s.jsx($b,{role:"listbox","aria-label":"Lista de unidades de saúde",children:I.length===0?s.jsxs(Ab,{children:[s.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),s.jsx("button",{type:"button",onClick:()=>{b(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):_.map(A=>s.jsxs(Qt.Fragment,{children:[A.label&&s.jsxs(Ib,{children:[s.jsxs("span",{className:"g-left",children:[s.jsx(yl,{size:11}),s.jsx("span",{children:A.label})]}),s.jsxs("span",{className:"g-cnt",children:[A.items.length," ",A.items.length===1?"unidade":"unidades"]})]}),A.items.map(D=>{var C,We,Ye,nt;const M=I.findIndex(vt=>Number(vt.id)===Number(D.id)),v=Number(D.id)===Number(r),z=M===O,Se=ge(D.name),ce=Ks(D),Re=jh[D.unit_type]||D.unit_type||"USF",he=Number(((C=D.summary)==null?void 0:C.total)||0),de=Number(((We=D.summary)==null?void 0:We.CRITICAL)||0),ye=Number(((Ye=D.summary)==null?void 0:Ye.OFFLINE_24H)||0),me=Number(((nt=D.summary)==null?void 0:nt.pending_messages)||0);return s.jsxs(Rb,{type:"button",role:"option","aria-selected":v,"data-unit-option":D.id,$selected:v,$highlighted:z,onMouseEnter:()=>T(M),onClick:()=>le(D),children:[s.jsxs("div",{className:"u-main",children:[s.jsx("div",{className:"u-title",children:s.jsx("span",{className:"u-name-txt",children:Se})}),s.jsxs("div",{className:"u-sub",children:[s.jsx("span",{children:Re}),D.code&&s.jsxs("span",{children:["· ",D.code]}),!A.label&&ce&&s.jsxs("span",{children:["· ",ce]})]})]}),s.jsxs("div",{className:"u-right",children:[de>0&&s.jsxs("span",{className:"u-stat u-stat-crit",title:`${de} em estado crítico`,children:["● ",de]}),ye>0&&s.jsxs("span",{className:"u-stat u-stat-off24",title:`${ye} offline há mais de 24h`,children:[s.jsx(vs,{size:10}),ye]}),me>0&&s.jsxs("span",{className:"u-stat u-stat-msg",title:`${me} mensagem(ns) pendente(s)`,children:[s.jsx(Ai,{size:10}),me]}),s.jsxs("span",{className:"u-pcs",children:[he," ",he===1?"PC":"PCs"]}),s.jsx("span",{className:"u-check","aria-hidden":"true",children:v&&s.jsx(Yn,{size:13,strokeWidth:2.4})})]})]},D.id)})]},A.key))}),s.jsxs(Tb,{children:[s.jsxs("span",{children:[I.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",re.length," ",re.length===1?"bairro":"bairros"]}),s.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Mb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],vu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],zb=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function Eh(e,r="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||r}function Ch(e,r=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(r||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const Lb=N.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,Ob=N.div`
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
`,Fb=N.div`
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
`,Db=N.button`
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
`,$h=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,_o=N.button`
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
`,Bb=N.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,Eo=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,mn=N.div`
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
`,Hb=N.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,Ub=N.button`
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
`,wu=N.label`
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
`,Wb=N.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Vb=N.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,_i=N.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,Gb=N.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,Ih=N.button`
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
`;function qb({isOpen:e,initialMode:r="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:f=[],onClose:h,onCreateUnit:y,onUpdateUnit:b,onDeleteUnit:O,onCreateSector:T,onUpdateSector:B,onDeleteSector:U,onApplyCorporateTemplate:ne=null,onReorganizeUnitLayout:re=null,defaultFloorLevel:oe=1}){var Mn;const[L,V]=j.useState(r),[_,I]=j.useState(!1),[le,Y]=j.useState(""),[X,ee]=j.useState(""),[Z,m]=j.useState(""),[Te,Ce]=j.useState(!1),[be,G]=j.useState("USF"),[se,Ae]=j.useState(""),[Fe,_e]=j.useState(""),[A,D]=j.useState(!0),[M,v]=j.useState(""),z=j.useMemo(()=>{const q=new Set(vb);for(const Xe of i){const Nt=Ks(Xe);Nt&&q.add(Nt)}return[...q].sort((Xe,Nt)=>Xe.localeCompare(Nt,"pt-BR"))},[i]),[Se,ce]=j.useState(""),[Re,he]=j.useState(""),[de,ye]=j.useState(!1),[me,C]=j.useState("CONS"),[We,Ye]=j.useState(1),[nt,vt]=j.useState(!0),[mt,Ze]=j.useState(!0),[Xn,rt]=j.useState(!1),[Xt,zt]=j.useState(""),[Lt,gt]=j.useState(""),[gn,un]=j.useState("9"),[pr,Ve]=j.useState("5"),[It,Ot]=j.useState(""),St=j.useMemo(()=>i.filter(q=>Number(q.id)!==Number(l==null?void 0:l.id)),[i,l]),jt=j.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(q=>Number(q.id)!==Number(d==null?void 0:d.id)),[l,d]),kt=j.useMemo(()=>d?f.filter(q=>Number(q.sector_id)===Number(d.id)).length:0,[f,d]),Jn=Number(((Mn=l==null?void 0:l.summary)==null?void 0:Mn.total)??f.length??0),Pn=l==null?void 0:l.id,fr=d==null?void 0:d.id;if(j.useEffect(()=>{var q,Xe;e&&(V(r),Y(""),I(!1),r==="CREATE_UNIT"?(ee(""),m(""),Ce(!1),G("USF"),Ae(""),_e(""),D(!0)):r==="EDIT_UNIT"&&l?(ee(ge(l.name||"")),m(l.code||""),Ce(!0),G(l.unit_type||"USF"),Ae(Ks(l)),_e(ge(l.address||""))):r==="DELETE_UNIT"?v((q=St[0])!=null&&q.id?String(St[0].id):""):r==="CREATE_SECTOR"?(ce(""),he(""),ye(!1),C((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ye(Math.max(1,Number(oe||1))),vt(!0),Ze(!0),rt(!1),zt(""),gt(""),un((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Ve((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):r==="EDIT_SECTOR"&&d?(ce(ge(d.name||"")),he(d.code||""),ye(!0),C(Ch(d,l==null?void 0:l.unit_type)),Ye(Math.max(1,Number(d.floor_level||1))),vt(!1),rt(!1),zt(String(d.bounds_x??0)),gt(String(d.bounds_z??0)),un(String(d.width_3d??9)),Ve(String(d.depth_3d??5))):r==="DELETE_SECTOR"&&Ot((Xe=jt[0])!=null&&Xe.id?String(jt[0].id):""))},[e,r,Pn,fr]),!e)return null;const _n=q=>{var Xe,Nt;Y(""),V(q),q==="CREATE_UNIT"?(ee(""),m(""),Ce(!1),G("USF"),Ae(""),_e(""),D(!0)):q==="EDIT_UNIT"&&l?(ee(ge(l.name||"")),m(l.code||""),Ce(!0),G(l.unit_type||"USF"),Ae(Ks(l)),_e(ge(l.address||""))):q==="DELETE_UNIT"?v((Xe=St[0])!=null&&Xe.id?String(St[0].id):""):q==="CREATE_SECTOR"?(ce(""),he(""),ye(!1),C((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ye(Math.max(1,Number(oe||1))),vt(!0),Ze(!0),rt(!1),zt(""),gt(""),un((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Ve((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):q==="EDIT_SECTOR"&&d?(ce(ge(d.name||"")),he(d.code||""),ye(!0),C(Ch(d,l==null?void 0:l.unit_type)),Ye(Math.max(1,Number(d.floor_level||1))),vt(!1),rt(!1),zt(String(d.bounds_x??0)),gt(String(d.bounds_z??0)),un(String(d.width_3d??9)),Ve(String(d.depth_3d??5))):q==="DELETE_SECTOR"&&Ot((Nt=jt[0])!=null&&Nt.id?String(jt[0].id):"")},En=async q=>{q.preventDefault(),Y(""),I(!0);try{L==="CREATE_UNIT"?await y({name:X,code:Z,unit_type:be,neighborhood:se,address:Fe,create_default_sectors:A,corporate_template:be==="SEDE"?A:!1}):L==="EDIT_UNIT"&&l?await b(l.id,{name:X,code:Z,unit_type:be,neighborhood:se,address:Fe}):L==="DELETE_UNIT"&&l?await O(l.id,{target_unit_id:M?Number(M):void 0}):L==="CREATE_SECTOR"&&l?await T(l.id,{name:Se,code:Re,room_theme:me,floor_level:Number(We||1),auto_size:mt,...mt?{}:{width_3d:Number(gn||9),depth_3d:Number(pr||5)},...nt?{}:{bounds_x:Xt===""?void 0:Number(Xt),bounds_z:Lt===""?void 0:Number(Lt)}}):L==="EDIT_SECTOR"&&d?await B(d.id,{name:Se,code:Re,room_theme:me,floor_level:Number(We||1),width_3d:Number(gn||9),depth_3d:Number(pr||5),bounds_x:Xt===""?void 0:Number(Xt),bounds_z:Lt===""?void 0:Number(Lt)}):L==="DELETE_SECTOR"&&d&&await U(d.id,{target_sector_id:It?Number(It):void 0}),h()}catch(Xe){Y((Xe==null?void 0:Xe.message)||"Não foi possível concluir a operação.")}finally{I(!1)}},st=L==="EDIT_SECTOR"||L==="DELETE_SECTOR",hr={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${ge((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${ge((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${ge((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${ge((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${ge((d==null?void 0:d.name)||"")}`}[L];return s.jsx(Lb,{onClick:()=>!_&&h(),children:s.jsxs(Ob,{onClick:q=>q.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsxs(Fb,{children:[s.jsxs("div",{children:[s.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?ge(l.code):"RMM"]}),s.jsx("div",{className:"m-title",children:hr})]}),s.jsx(Db,{type:"button",onClick:()=>!_&&h(),title:"Fechar",children:"✕"})]}),st?s.jsxs($h,{children:[s.jsx(_o,{type:"button",$active:L==="EDIT_SECTOR",onClick:()=>_n("EDIT_SECTOR"),children:"Editar Setor"}),s.jsx(_o,{type:"button",$danger:!0,$active:L==="DELETE_SECTOR",onClick:()=>_n("DELETE_SECTOR"),children:"Excluir Setor"})]}):s.jsxs($h,{children:[s.jsx(_o,{type:"button",$active:L==="CREATE_UNIT",onClick:()=>_n("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&s.jsxs(s.Fragment,{children:[s.jsx(_o,{type:"button",$active:L==="CREATE_SECTOR",onClick:()=>_n("CREATE_SECTOR"),children:"+ Novo Setor"}),s.jsx(_o,{type:"button",$active:L==="EDIT_UNIT",onClick:()=>_n("EDIT_UNIT"),children:"Editar Unidade"}),s.jsx(_o,{type:"button",$danger:!0,$active:L==="DELETE_UNIT",onClick:()=>_n("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),s.jsxs(Bb,{onSubmit:En,children:[le&&s.jsx(_i,{$tone:"danger",children:le}),(L==="CREATE_UNIT"||L==="EDIT_UNIT")&&s.jsxs(s.Fragment,{children:[s.jsxs(Eo,{$cols:"2fr 1fr",children:[s.jsxs(mn,{children:[s.jsx("label",{children:"Nome da Unidade de Saúde *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:X,onChange:q=>{const Xe=q.target.value;ee(Xe),!Te&&L==="CREATE_UNIT"&&m(Eh(Xe,"UNI"))}})]}),s.jsxs(mn,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única"})]}),s.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:Z,onChange:q=>{Ce(!0),m(q.target.value.toUpperCase())}})]})]}),s.jsxs(Eo,{$cols:"1fr 1fr",children:[s.jsxs(mn,{children:[s.jsx("label",{children:"Tipo de Estabelecimento"}),s.jsx("select",{value:be,onChange:q=>G(q.target.value),children:Mb.map(q=>s.jsx("option",{value:q.value,children:q.label},q.value))})]}),s.jsxs(mn,{children:[s.jsxs("label",{children:["Bairro / Distrito",s.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),s.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:se,onChange:q=>Ae(q.target.value)}),s.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:z.map(q=>s.jsx("option",{value:q},q))})]})]}),s.jsxs(mn,{children:[s.jsx("label",{children:"Endereço / Referência"}),s.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Fe,onChange:q=>_e(q.target.value)})]}),L==="CREATE_UNIT"&&s.jsxs(wu,{children:[s.jsx("input",{type:"checkbox",checked:A,onChange:q=>D(q.target.checked)}),s.jsx("span",{children:be==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),L==="EDIT_UNIT"&&l&&ne&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",s.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),s.jsx("button",{type:"button",disabled:_,onClick:async()=>{I(!0),Y("");try{await ne(l.id),h()}catch(q){Y((q==null?void 0:q.message)||"Falha ao aplicar planta empresarial.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),L==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&re&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),s.jsx("button",{type:"button",disabled:_,"data-modal-reorganize":"true",onClick:async()=>{I(!0),Y("");try{await re(l.id),h()}catch(q){Y((q==null?void 0:q.message)||"Falha ao reorganizar corredores da planta.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),L==="DELETE_UNIT"&&l&&s.jsxs(s.Fragment,{children:[St.length===0?s.jsxs(_i,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",s.jsx("strong",{children:ge(l.name)}),"."]}):s.jsxs(_i,{$tone:"warning",children:["A unidade ",s.jsx("strong",{children:ge(l.name)})," possui"," ",s.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",s.jsxs("strong",{children:[Jn," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),St.length>0&&Jn>0&&s.jsxs(mn,{children:[s.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),s.jsx("select",{value:M,onChange:q=>v(q.target.value),required:!0,children:St.map(q=>s.jsxs("option",{value:q.id,children:["[",q.code,"] ",ge(q.name)]},q.id))})]})]}),(L==="CREATE_SECTOR"||L==="EDIT_SECTOR")&&s.jsxs(s.Fragment,{children:[s.jsxs(Eo,{$cols:"2fr 1fr",children:[s.jsxs(mn,{children:[s.jsx("label",{children:"Nome do Setor *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:Se,onChange:q=>{const Xe=q.target.value;ce(Xe),!de&&L==="CREATE_SECTOR"&&he(Eh(Xe,"SETOR"))}})]}),s.jsxs(mn,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única na unidade"})]}),s.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Re,onChange:q=>{ye(!0),he(q.target.value.toUpperCase())}})]})]}),s.jsx(Eo,{$cols:"1fr",children:s.jsxs(mn,{children:[s.jsxs("label",{children:["Pavimento (Andar)",s.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),s.jsx("select",{value:We,onChange:q=>Ye(Number(q.target.value)),children:zb.map(q=>s.jsx("option",{value:q.value,children:q.label},q.value))})]})}),s.jsxs(mn,{children:[s.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",s.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),s.jsx(Hb,{children:((l==null?void 0:l.unit_type)==="SEDE"?vu:[...vu.filter(q=>q.group==="CLINIC"),...vu.filter(q=>q.group==="CORP")]).map(q=>s.jsxs(Ub,{type:"button",$selected:me===q.value,onClick:()=>C(q.value),children:[s.jsx("div",{className:"t-code",children:q.value}),s.jsx("div",{className:"t-name",children:q.label}),s.jsx("div",{className:"t-desc",children:q.desc})]},q.value))})]}),s.jsx(Vb,{type:"button",onClick:()=>rt(q=>!q),children:Xn?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),Xn&&s.jsxs(Wb,{children:[L==="CREATE_SECTOR"&&s.jsxs(wu,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:nt,onChange:q=>vt(q.target.checked)}),s.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),L==="CREATE_SECTOR"&&s.jsxs(wu,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:mt,onChange:q=>Ze(q.target.checked)}),s.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),s.jsxs(Eo,{$cols:"repeat(2, 1fr)",children:[s.jsxs(mn,{children:[s.jsx("label",{children:"Largura da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:gn,disabled:L==="CREATE_SECTOR"&&mt,onChange:q=>un(q.target.value)})]}),s.jsxs(mn,{children:[s.jsx("label",{children:"Profundidade da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:pr,disabled:L==="CREATE_SECTOR"&&mt,onChange:q=>Ve(q.target.value)})]})]}),(!nt||L==="EDIT_SECTOR")&&s.jsxs(Eo,{$cols:"repeat(2, 1fr)",children:[s.jsxs(mn,{children:[s.jsx("label",{children:"Posição X Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:Xt,placeholder:"-4.5, 4.5, 13.5...",onChange:q=>zt(q.target.value)})]}),s.jsxs(mn,{children:[s.jsx("label",{children:"Posição Z Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:Lt,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:q=>gt(q.target.value)})]})]})]})]}),L==="DELETE_SECTOR"&&d&&s.jsxs(s.Fragment,{children:[jt.length===0&&kt>0?s.jsxs(_i,{$tone:"danger",children:["O setor ",s.jsx("strong",{children:ge(d.name)})," é o único setor desta unidade e contém ",s.jsxs("strong",{children:[kt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):s.jsxs(_i,{$tone:"warning",children:["Confirma a exclusão do setor"," ",s.jsx("strong",{children:ge(d.name)})," (",d.code,") da unidade ",s.jsx("strong",{children:ge((l==null?void 0:l.name)||"")}),"?",kt>0?` Os ${kt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),jt.length>0&&kt>0&&s.jsxs(mn,{children:[s.jsx("label",{children:"Transferir computadores deste setor para:"}),s.jsx("select",{value:It,onChange:q=>Ot(q.target.value),required:!0,children:jt.map(q=>s.jsxs("option",{value:q.id,children:["[",q.code,"] ",ge(q.name)]},q.id))})]})]}),s.jsxs(Gb,{children:[s.jsx(Ih,{type:"button",onClick:()=>!_&&h(),disabled:_,children:"Cancelar"}),s.jsx(Ih,{type:"submit",$variant:L==="DELETE_UNIT"||L==="DELETE_SECTOR"?"danger":"primary",disabled:_||L==="DELETE_UNIT"&&St.length===0||L==="DELETE_SECTOR"&&jt.length===0&&kt>0,children:_?"Processando...":L==="CREATE_UNIT"?"Criar Unidade":L==="EDIT_UNIT"?"Salvar Unidade":L==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":L==="CREATE_SECTOR"?"Criar Setor 3D":L==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Ka=.38,Rh=.35,Tm=1.24,Yb=.18,Kb=3.25;function ur(e){const r=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(r)||r<1?1:Math.min(5,r)}function Pm(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*Kb}function Co(e=[]){const r=new Set;for(const i of e)r.add(ur(i));return r.size===0?[1]:Array.from(r).sort((i,l)=>i-l)}function Mm(e){const r=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),f=l/2,h=d/2,y=ur(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:y,floorY:Pm(y),bx:r,bz:i,w:l,d,hw:f,hd:h,x0:r-f,x1:r+f,z0:i-h,z1:i+h}}function Pi(e,r,i,l){return Math.min(r,l)-Math.max(e,i)}function Su(e,r,i=[]){const l=i.map(([h,y])=>[Math.max(e,h),Math.min(r,y)]).filter(([h,y])=>y-h>.04).sort((h,y)=>h[0]-y[0]),d=[];let f=e;for(const[h,y]of l)h-f>.04&&d.push([f,h]),f=Math.max(f,y);return r-f>.04&&d.push([f,r]),d}function zm(e=[],r=1){var V;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(Mm),l=((V=i[0])==null?void 0:V.floorLevel)||Number(r||1),d=new Map;for(const _ of i){let I=!1,le=!1,Y=!1,X=!1;for(const ee of i)ee.id!==_.id&&(Pi(_.x0,_.x1,ee.x0,ee.x1)>Rh&&(Math.abs(ee.z1-_.z0)<Ka&&(I=!0),Math.abs(ee.z0-_.z1)<Ka&&(le=!0)),Pi(_.z0,_.z1,ee.z0,ee.z1)>Rh&&(Math.abs(ee.x1-_.x0)<Ka&&(Y=!0),Math.abs(ee.x0-_.x1)<Ka&&(X=!0)));d.set(_.id,{north:I,south:le,west:Y,east:X})}const f=[...i].sort((_,I)=>_.bz-I.bz||_.bx-I.bx),h=[];for(const _ of f){let I=h.find(le=>Math.abs(le.bz-_.bz)<.45);I||(I={bz:_.bz,z0:_.z0,z1:_.z1,x0:_.x0,x1:_.x1,boxes:[]},h.push(I)),I.boxes.push(_),I.z0=Math.min(I.z0,_.z0),I.z1=Math.max(I.z1,_.z1),I.x0=Math.min(I.x0,_.x0),I.x1=Math.max(I.x1,_.x1)}h.sort((_,I)=>_.z0-I.z0);const y=i.reduce((_,I)=>Math.min(_,I.x0),1/0),b=[];for(let _=0;_<h.length-1;_+=1){const I=h[_],le=h[_+1],Y=le.z0-I.z1;Y>=.8&&b.push({kind:"horizontal",x0:Math.min(I.x0,le.x0),x1:Math.max(I.x1,le.x1),z0:I.z1,z1:le.z0,width:Y,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const O=b.length>0?Math.min(2.8,Math.max(1.8,b[0].width)):i.some(_=>_.w>=10)?2.2:2;if(h.length>=2)for(let _=0;_<h.length;_+=1){const I=h[_];if(b.some(ee=>Math.abs(I.z0-ee.z1)<.55||Math.abs(I.z1-ee.z0)<.55))continue;const Y=_>0&&Math.abs(I.z0-h[_-1].z1)<.55,X=_<h.length-1&&Math.abs(h[_+1].z0-I.z1)<.55;Y&&!X?b.push({kind:"horizontal",x0:Math.min(y,I.x0),x1:I.x1,z0:I.z1,z1:I.z1+O,width:O,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):X&&!Y&&b.push({kind:"horizontal",x0:Math.min(y,I.x0),x1:I.x1,z0:I.z0-O,z1:I.z0,width:O,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}b.sort((_,I)=>_.z0-I.z0),b.forEach((_,I)=>{_.index=I,b.length===1?_.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":_.label=l>1?`Corredor ${I+1} (${l}º Andar)`:`Corredor ${I+1}`});const T=i.some(_=>{const I=d.get(_.id);return(I==null?void 0:I.north)&&(I==null?void 0:I.south)}),B=[];if(b.length>=2||b.length>=1&&T){const _=Math.min(2.5,Math.max(2,O));for(const Y of b)Y.x0=Math.min(Y.x0,y);let I=Math.min(...b.map(Y=>Y.z0)),le=Math.max(...b.map(Y=>Y.z1));if(T)for(const Y of i){const X=d.get(Y.id);X!=null&&X.north&&(X!=null&&X.south)&&(I=Math.min(I,Y.z0),le=Math.max(le,Y.z1))}B.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:y-_,x1:y,z0:I,z1:le,width:_})}const U=[...b,...B],ne=[],re=new Map;for(const _ of i){const I=d.get(_.id)||{north:!1,south:!1,west:!1};let le=null;for(const Y of b)if(!(Pi(_.x0,_.x1,Y.x0,Y.x1)<.5)){if(!I.south){const X=Math.abs(_.z1-Y.z0);X<.6&&(!le||X<le.distance)&&(le={distance:X,side:"north",wallSide:"south",x:(_.x0+_.x1)/2,z:_.z1,corridorIndex:Y.index})}if(!I.north){const X=Math.abs(_.z0-Y.z1);X<.6&&(!le||X<le.distance)&&(le={distance:X,side:"south",wallSide:"north",x:(_.x0+_.x1)/2,z:_.z0,corridorIndex:Y.index})}}if(!le&&!I.west&&B.length>0){const Y=B[0];Math.abs(_.x0-Y.x1)<.6&&Pi(_.z0,_.z1,Y.z0,Y.z1)>Tm&&(le={distance:Math.abs(_.x0-Y.x1),side:"east",wallSide:"west",x:_.x0,z:(_.z0+_.z1)/2,corridorIndex:-1})}if(le){const Y={id:_.id,x:le.x,z:le.z,side:le.side,wallSide:le.wallSide,corridorIndex:le.corridorIndex};ne.push(Y),re.set(_.id,Y)}}let oe=!1,L="";if(T)oe=!0,L="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&ne.length<i.length)oe=!0,L="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const _ of b){const I=ne.filter(Y=>Y.corridorIndex===_.index&&Y.wallSide==="south").length,le=ne.filter(Y=>Y.corridorIndex===_.index&&Y.wallSide==="north").length;if(Math.abs(I-le)>=2){oe=!0,L="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:b,transversalBands:B,corridorBands:U,doors:ne,doorBySector:re,hasLayoutWarning:oe,layoutWarningReason:L}}function Xv(e=[],r=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),f=e.filter(m=>ur(m)===d),h=f.length>0?f:e,y=Pm(d),b=zm(h,d),{boxes:O,horizontalBands:T,transversalBands:B,corridorBands:U,doors:ne,doorBySector:re}=b,oe=[],L=new Map,V=Yb/2,_=Tm/2,I=(m,Te,Ce,be)=>{Te-m>.04&&be-Ce>.04&&oe.push({minX:m,maxX:Te,minZ:Ce,maxZ:be})};for(const m of O){const Te=re.get(m.id)||null,Ce=(Te==null?void 0:Te.wallSide)||null,be=Ce==="south",G=Ce==="north",se=Ce==="west";if(G){const M=Te.x;I(m.x0,M-_,m.z0-V,m.z0+V),I(M+_,m.x1,m.z0-V,m.z0+V)}else I(m.x0,m.x1,m.z0-V,m.z0+V);if(be){const M=Te.x;I(m.x0,M-_,m.z1-V,m.z1+V),I(M+_,m.x1,m.z1-V,m.z1+V)}else I(m.x0,m.x1,m.z1-V,m.z1+V);if(se){const M=Te.z;I(m.x0-V,m.x0+V,m.z0,M-_),I(m.x0-V,m.x0+V,M+_,m.z1)}else I(m.x0-V,m.x0+V,m.z0,m.z1);I(m.x1-V,m.x1+V,m.z0,m.z1);const Ae=m.roomTheme==="MEET";let Fe=m.bx,_e=m.bz,A=m.bx,D=m.bz;se?(Fe=m.x0+Math.min(1.02,m.w*.2),_e=m.bz,A=m.bx+m.w*.25,D=m.bz):G?(Fe=Te?Te.x:m.bx,_e=m.z0+Math.min(1.02,m.d*.22),A=Ae?m.bx:Fe,D=m.bz+m.d*.28):(Fe=Te?Te.x:m.bx,_e=m.z1-Math.min(1.02,m.d*.22),A=Ae?m.bx:Fe,D=m.bz-m.d*.28),L.set(m.id,{sectorId:m.id,name:m.name,floorLevel:m.floorLevel,floorY:m.floorY,doorWallSide:Ce,entry:[Fe,m.floorY+1.62,_e],lookAt:[A,m.floorY+1.32,D],box:m})}const le=B[0]||null;for(const m of T){!!le&&Math.abs(m.x0-le.x1)<.45&&Pi(m.z0,m.z1,le.z0,le.z1)>.6||I(m.x0-V,m.x0+V,m.z0,m.z1),I(m.x1-V,m.x1+V,m.z0,m.z1);const Ce=O.filter(G=>Math.abs(G.z1-m.z0)<.45).map(G=>[G.x0,G.x1]);for(const[G,se]of Su(m.x0,m.x1,Ce))I(G,se,m.z0-V,m.z0+V);const be=O.filter(G=>Math.abs(G.z0-m.z1)<.45).map(G=>[G.x0,G.x1]);for(const[G,se]of Su(m.x0,m.x1,be))I(G,se,m.z1-V,m.z1+V)}for(const m of B){I(m.x0-V,m.x0+V,m.z0,m.z1),I(m.x0,m.x1,m.z0-V,m.z0+V),I(m.x0,m.x1,m.z1-V,m.z1+V);const Te=[...T.filter(Ce=>Math.abs(Ce.x0-m.x1)<.45).map(Ce=>[Ce.z0,Ce.z1]),...O.filter(Ce=>Math.abs(Ce.x0-m.x1)<.45).map(Ce=>[Ce.z0,Ce.z1])];for(const[Ce,be]of Su(m.z0,m.z1,Te))I(m.x1-V,m.x1+V,Ce,be)}let Y=1/0,X=-1/0,ee=1/0,Z=-1/0;for(const m of O)Y=Math.min(Y,m.x0),X=Math.max(X,m.x1),ee=Math.min(ee,m.z0),Z=Math.max(Z,m.z1);for(const m of U)Y=Math.min(Y,m.x0),X=Math.max(X,m.x1),ee=Math.min(ee,m.z0),Z=Math.max(Z,m.z1);return Number.isFinite(Y)||(Y=-9,X=9,ee=-6,Z=6),{floorLevel:d,baseY:y,topology:b,horizontalBands:T,transversalBands:B,corridorBands:U,doors:ne,wallColliders:oe,roomEntries:L,roomBoxes:O,walkBounds:{minX:Y+.32,maxX:X-.32,minZ:ee+.32,maxZ:Z-.32}}}function Jv(e,r,i=[],l=[],d=null){const f=d!=null?i.filter(h=>ur(h)===Number(d)):i;for(const h of f){const y=Mm(h);if(e>=y.x0&&e<=y.x1&&r>=y.z0&&r<=y.z1)return{type:"SECTOR",sectorId:y.id,name:y.name,floorLevel:y.floorLevel}}for(const h of l)if(e>=h.x0&&e<=h.x1&&r>=h.z0&&r<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const Qb=j.lazy(()=>Js(()=>import("./DigitalTwin3D-D3Q4MvIr.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),Xb=j.lazy(()=>Js(()=>import("./ModelShowcase-CWcKSJtM.js"),__vite__mapDeps([2,1]))),Jb=j.lazy(()=>Js(()=>import("./InventoryView-Cgc42Aiu.js"),[]).then(e=>({default:e.InventoryView}))),Zb=j.lazy(()=>Js(()=>import("./MonitoringAuditView-DOgZIJhA.js"),[]).then(e=>({default:e.MonitoringAuditView}))),ev=j.lazy(()=>Js(()=>import("./SettingsView-B6unGKsA.js"),[]).then(e=>({default:e.SettingsView}))),tv=j.lazy(()=>Js(()=>import("./NetworkOverviewView-BwJpdJ8O.js"),[]).then(e=>({default:e.NetworkOverviewView}))),nv=j.lazy(()=>Js(()=>import("./MessagesInboxView-mV3YPF3x.js"),[])),rv={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function Lm(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function sv(e){const r=Lm(e).split(/\s+/).filter(Boolean);return r.length===0?"TI":r.length===1?r[0].slice(0,2).toUpperCase():`${r[0][0]}${r[r.length-1][0]}`.toUpperCase()}const ov=N.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,iv=N.header`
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
`,av=N.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  flex-shrink: 0;
`,$o=N.button`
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
`,lv=N.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  background: ${({theme:e})=>e.colors.bgCanvas};
`,cv=N.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,uv=N.div`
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
`,Ah=N.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,dv=N.nav`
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
`;const pv=N.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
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
`;const Qa=N.button`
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
`,fv=N.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }
`,Vs=N.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;
`,hv=N.div`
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
`,mv=N.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 16px 14px;
  gap: 8px;
  pointer-events: none;
`,gv=N.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,xv=N.div`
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
`,yv=N.button`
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
`,bv=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,ju=N.button`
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
`,vv=N.div`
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
`,Tn=N.button`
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
`,wv=N.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,Sv=N.button`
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
`,jv=N.aside`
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
`,ku=N.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Nu=N.div`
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
`,kv=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,Xa=N.div`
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
`,_u=N.button`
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
`,Ei=N.button`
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
`,Nv=N.div`
  display: flex;
  flex-direction: column;
`,_v=N.div`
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
`,Ev=N.button`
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
`,Th=N.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,Cv=N.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,$v=N.button`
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
`,Iv=N.footer`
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
`,Rv=N.div`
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
`,Av=N.button`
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
`,Tv=N.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Pv=N.div`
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
`,Mv=N.button`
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
`,zv=N.button`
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
`,Vu=N.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Ph=86400;function Eu(e,r){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((r-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=Ph?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=Ph?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function Io(e){const r=Math.max(0,Math.floor(Number(e||0)));if(r<60)return`${r}s`;const i=Math.floor(r/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const Gu="rmm.authToken";function Mh(){try{return window.sessionStorage.getItem(Gu)||null}catch{return null}}function Cu(e){try{e?window.sessionStorage.setItem(Gu,e):window.sessionStorage.removeItem(Gu)}catch{}}function Lv(){const e=j.useMemo(()=>{const r=new URLSearchParams(window.location.search);return r.get("showcase")!=="1"?null:{angle:r.get("angle")||"iso"}},[]);return e?s.jsxs(rl,{theme:pe,children:[s.jsx(sl,{}),s.jsx(j.Suspense,{fallback:s.jsx(Vu,{children:"Carregando cena de homologação 3D..."}),children:s.jsx(Xb,{angle:e.angle})})]}):s.jsx(Ov,{})}function Ov(){var Rs,Wo,Vi,Jr,Zr,Ar;const[e,r]=j.useState({token:null,user:null,checking:!0}),[i,l]=j.useState(""),[d,f]=j.useState({open:!1,busy:!1,resultMsg:""}),[h,y]=j.useState([]),[b,O]=j.useState(1),[T,B]=j.useState([]),[U,ne]=j.useState("MAP"),[re,oe]=j.useState(null),[L,V]=j.useState(null),[_,I]=j.useState(null),[le,Y]=j.useState(null),[X,ee]=j.useState(null),[Z,m]=j.useState(null),[Te,Ce]=j.useState(null),[be,G]=j.useState(null),[se,Ae]=j.useState(null),[Fe,_e]=j.useState(null),[A,D]=j.useState([]),[M,v]=j.useState([]),[z,Se]=j.useState([]),[ce,Re]=j.useState(!1),[he,de]=j.useState("ISO"),[ye,me]=j.useState("ALL"),[C,We]=j.useState(0),Ye=j.useRef(he);Ye.current=he;const[nt,vt]=j.useState(()=>{var x;try{const W=window.localStorage.getItem("rmm.twinQuality");if(W==="FAST"||W==="BALANCED"||W==="HIGH")return W;const S=Number(((x=window.navigator)==null?void 0:x.hardwareConcurrency)||8);return S<=2?"FAST":S<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[mt,Ze]=j.useState("ALL"),[Xn,rt]=j.useState(null),[Xt,zt]=j.useState(0),[Lt,gt]=j.useState(0),[gn,un]=j.useState([]),[pr,Ve]=j.useState([]),[It,Ot]=j.useState(0),[St,jt]=j.useState(0),[kt,Jn]=j.useState(0),[Pn,fr]=j.useState("TARIFF"),[_n,En]=j.useState({}),[st,hr]=j.useState(null),[Mn,q]=j.useState(null),[Xe,Nt]=j.useState(null),[ft,mr]=j.useState(null),[te,ws]=j.useState(()=>{try{return window.localStorage.getItem("rmm.topControlsCollapsed")==="1"}catch{return!1}}),[gr,Ss]=j.useState(""),[xn,Rt]=j.useState(()=>{try{return window.localStorage.getItem("rmm.dockCollapsed")==="1"}catch{return!1}}),[Cn,yn]=j.useState(()=>{try{return window.localStorage.getItem("rmm.leftRailCollapsed")==="1"}catch{return!1}}),xr=j.useRef(b),_t=j.useRef(be);j.useEffect(()=>{xr.current=b},[b]),j.useEffect(()=>{_t.current=be},[be]);const[zn,Zn]=j.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});j.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",zn||"ALL")}catch{}},[zn]),j.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",xn?"1":"0")}catch{}},[xn]),j.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",te?"1":"0")}catch{}},[te]),j.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Cn?"1":"0")}catch{}},[Cn]);const[dn,js]=j.useState(Date.now()),[ks,Ho]=j.useState(()=>Date.now()),[nn,Zs]=j.useState({furniture:!0,labels:!0}),[er,yr]=j.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),br=j.useCallback((x="")=>{const W=Mh();W&&Le.logout(W),Cu(null),r({token:null,user:null,checking:!1}),Re(!1),y([]),B([]),ne("MAP"),_e(null),D([]),Se([]),l(x)},[]),qr=j.useCallback(async()=>{if(e.token)try{await Le.downloadAgentInstaller(e.token)}catch(x){(x==null?void 0:x.status)===401&&br("Sua sessão expirou. Faça login novamente.")}},[e.token,br]),eo=j.useCallback(async(x,W)=>{const S=await Le.login(x,W);return Cu(S.token),l(""),r({token:S.token,user:S.user,checking:!1}),S},[]);j.useEffect(()=>{const x=Mh();if(!x){r({token:null,user:null,checking:!1});return}Le.getMe(x).then(W=>{r({token:x,user:W.user,checking:!1})}).catch(()=>{Cu(null),r({token:null,user:null,checking:!1})})},[]);const $r=((Rs=e.user)==null?void 0:Rs.role)==="ADMIN_N2"||((Wo=e.user)==null?void 0:Wo.role)==="TECH_N1",Ln=(x,W=null)=>{yr({isOpen:!0,mode:x,targetSector:W})},Uo=()=>{yr(x=>({...x,isOpen:!1}))};j.useEffect(()=>{const x=setInterval(()=>js(Date.now()),1e3),W=setInterval(()=>Ho(Date.now()),3e4);return()=>{clearInterval(x),clearInterval(W)}},[]);const ot=x=>{Zs(W=>({...W,[x]:!W[x]}))},et=j.useCallback(async(x,W,S)=>{var F;try{const[ae,ve,ze,Vt,tt,sn]=await Promise.all([Le.getUnits(x),Le.getMachines(x),Le.getTaskCatalog(x),Le.getAlerts(x),Le.getNetworkDevices(x).catch(()=>({devices:[],open_alerts:[]})),Le.getEnergyOverview(x,{days:30}).catch(()=>null)]),As=ve.machines||[],Tr=As.filter(tr=>Number(tr.unit_id)===Number(W));if(y(ae.units||[]),B(As),v(ze.tasks||[]),Se(Vt.alerts||[]),un(tt.devices||[]),Ve(tt.open_alerts||[]),sn!=null&&sn.by_unit){const tr={};for(const Gt of sn.by_unit)tr[Number(Gt.unit_id)]=Gt;En(tr)}const Sr=S&&Tr.some(tr=>tr.id===Number(S))?S:((F=Tr[0])==null?void 0:F.id)||null;if(Sr){const[tr,Gt]=await Promise.all([Le.getMachineDiagnostics(x,Sr),Le.getMachineMessages(x,Sr).catch(()=>({messages:[]}))]);_e(tr),D(Gt.messages||[])}else _e(null),D([])}catch(ae){if((ae==null?void 0:ae.status)===401){br("Sua sessão expirou. Faça login novamente.");return}throw ae}},[br]);j.useEffect(()=>{e.token&&Le.getAgentVersionInfo().then(x=>oe(x)).catch(()=>{})},[e.token]),j.useEffect(()=>{if(!e.token)return;const x=e.token,W=ky(x,{onConnect:()=>Re(!0),onDisconnect:()=>Re(!1),onMachineUpdated:S=>{const F=Number(xr.current),ae=Number(S.unit_id),ve=F>0&&ae===F;B(ze=>ze.some(tt=>tt.id===S.id)?ze.map(tt=>tt.id===S.id?S:tt):[...ze,S]),_e(ze=>!ze||!ze.machine?ze:ze.machine.id===S.id?ve?{...ze,machine:S}:null:ze),Le.getUnits(x).then(ze=>y(ze.units||[])).catch(()=>{})},onMachineDeleted:({id:S})=>{B(F=>F.filter(ae=>ae.id!==Number(S))),_e(F=>{var ae;return((ae=F==null?void 0:F.machine)==null?void 0:ae.id)===Number(S)?null:F}),Le.getUnits(x).then(F=>y(F.units||[])).catch(()=>{})},onAlertTriggered:S=>{Se(F=>[S,...F.filter(ae=>ae.id!==S.id).slice(0,99)])},onTaskUpdated:S=>{S&&Ce({event:S,nonce:Date.now()});const F=_t.current;S&&S.machine_id&&_e(ae=>{var tt;if(!ae||Number((tt=ae.machine)==null?void 0:tt.id)!==Number(S.machine_id))return ae;const ve=ae.tasks||[],Vt=ve.some(sn=>sn.task_id===S.task_id)?ve.map(sn=>sn.task_id===S.task_id?S:sn):[S,...ve];return{...ae,tasks:Vt}}),S!=null&&S.machine_id&&Number(S.machine_id)===Number(F)&&Le.getMachineDiagnostics(x,S.machine_id).then(ae=>{Number(_t.current)===Number(S.machine_id)&&_e(ae)}).catch(()=>{})},onAgentMessage:S=>{if(!S||!S.machine_id)return;const F=Number(S.machine_id);Y({event:S,nonce:Date.now()}),B(ve=>ve.map(ze=>Number(ze.id)!==F?ze:S.direction==="CLIENT_TO_SERVER"?{...ze,pending_messages_count:Math.max(0,Number(ze.pending_messages_count||0))+1,last_client_message_at:S.created_at||new Date().toISOString(),last_client_message_id:S.id||ze.last_client_message_id||null}:S.direction==="SERVER_TO_CLIENT"?{...ze,pending_messages_count:0}:ze)),Le.getUnits(x).then(ve=>y(ve.units||[])).catch(()=>{});const ae=Number(_t.current);!ae||F!==ae||D(ve=>S.id!==void 0&&ve.some(ze=>ze.id===S.id)?ve:[...ve,S])},onAgentMessagesAck:S=>{if(!S||!S.machine_id)return;const F=Number(S.machine_id);ee({event:S,nonce:Date.now()}),B(ae=>ae.map(ve=>Number(ve.id)===F?{...ve,pending_messages_count:0}:ve)),Le.getUnits(x).then(ae=>y(ae.units||[])).catch(()=>{})},onAgentMessagesDelivered:S=>{if(!S||!S.machine_id)return;const F=Number(S.machine_id);if(m({event:S,nonce:Date.now()}),Number(_t.current)===F&&Array.isArray(S.message_ids)){const ae=new Set(S.message_ids.map(ve=>Number(ve)));D(ve=>ve.map(ze=>ae.has(Number(ze.id))?{...ze,delivered_to_agent:1}:ze))}},onUnitsUpdated:S=>{Array.isArray(S==null?void 0:S.units)&&y(S.units)},onAuditCreated:S=>{S&&S.id&&V(S)},onPoliciesUpdated:()=>{zt(S=>S+1)},onPolicyMachineSynced:()=>{zt(S=>S+1)},onRemoteConfigUpdated:()=>{gt(S=>S+1)},onRemoteSessionUpdated:()=>{gt(S=>S+1)},onRemoteMachineUpdated:()=>{gt(S=>S+1)},onNetworkDeviceUpdated:S=>{if(Ot(F=>F+1),(S==null?void 0:S.action)==="deleted"&&S.device_id){un(F=>F.filter(ae=>Number(ae.id)!==Number(S.device_id)));return}S!=null&&S.device&&un(F=>F.some(ve=>Number(ve.id)===Number(S.device.id))?F.map(ve=>Number(ve.id)===Number(S.device.id)?S.device:ve):[S.device,...F])},onNetworkDiscoveryCompleted:S=>{hr({...S,nonce:Date.now()})},onNetworkAlert:S=>{Ot(F=>F+1),S!=null&&S.alert&&Ve(F=>{const ae=Number(S.alert.id);return S.action==="resolved"?F.filter(ze=>Number(ze.id)!==ae):F.some(ze=>Number(ze.id)===ae)?F.map(ze=>Number(ze.id)===ae?S.alert:ze):[S.alert,...F]})},onNetworkProbeUpdated:()=>{Ot(S=>S+1)},onNetworkPrintUpdated:()=>{Ot(S=>S+1)},onEnergyUpdated:()=>{jt(S=>S+1),Le.getEnergyOverview(x,{days:30}).then(S=>{if(S!=null&&S.by_unit){const F={};for(const ae of S.by_unit)F[Number(ae.unit_id)]=ae;En(F)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{Jn(S=>S+1)}});return()=>{W.close()}},[e.token]),j.useEffect(()=>{if(!e.token)return;et(e.token,b,be).catch(()=>{});const x=setInterval(()=>{et(e.token,b,be).catch(()=>{})},12e3);return()=>clearInterval(x)},[e.token,b,be,et]),j.useEffect(()=>{h.length>0&&!h.some(x=>x.id===Number(b))&&(O(h[0].id),Ae(null),G(null),_e(null))},[h,b]);const At=j.useMemo(()=>T.filter(x=>Number(x.unit_id)===Number(b)),[T,b]),Ns=j.useMemo(()=>gn.filter(x=>Number(x.unit_id)===Number(b)),[gn,b]),$e=h.find(x=>x.id===Number(b))||h[0],On=j.useMemo(()=>Co(($e==null?void 0:$e.sectors)||[]),[$e==null?void 0:$e.sectors]),Ir=On.length>1,Fn=j.useRef($e);Fn.current=$e,j.useEffect(()=>{me(On.length>1?"ALL":On[0]||1)},[$e==null?void 0:$e.id,On.length]);const Ft=j.useCallback(x=>{var F;if(!(x!=null&&x.sector_id))return;const W=((F=Fn.current)==null?void 0:F.sectors)||[];if(Co(W).length<=1)return;const S=W.find(ae=>Number(ae.id)===Number(x.sector_id));S&&me(ur(S))},[]),Dn=At.find(x=>x.id===Number(be))||At[0]||null,Jt=j.useMemo(()=>(($e==null?void 0:$e.sectors)||[]).find(x=>x.id===Number(se))||null,[$e,se]),_s=j.useMemo(()=>{const x=z.filter(S=>S.status!=="RESOLVED").length,W=T.filter(S=>Eu(S,dn).isInactive24h?!z.some(ae=>Number(ae.machine_id)===Number(S.id)&&ae.metric_name==="INACTIVITY_24H"&&ae.status!=="RESOLVED"):!1).length;return x+W},[z,T,dn]),vr=j.useMemo(()=>T.reduce((x,W)=>x+Math.max(0,Number(W.pending_messages_count||0)),0),[T]);j.useEffect(()=>{document.title=vr>0?`(${vr}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[vr]);const E=ks,H=j.useMemo(()=>f1(At,E),[At,E]),fe=j.useMemo(()=>{let x=At;if(mt!=="ALL"&&(x=x.filter(S=>p1(S,mt,E))),!gr.trim())return x;const W=gr.toLowerCase();return x.filter(S=>String(S.hostname||"").toLowerCase().includes(W)||String(S.ip_address||"").toLowerCase().includes(W)||String(S.sector_name||"").toLowerCase().includes(W))},[At,mt,E,gr]),Ee=h.reduce((x,W)=>{var S,F,ae,ve,ze;return{total:x.total+(((S=W.summary)==null?void 0:S.total)||0),NORMAL:x.NORMAL+(((F=W.summary)==null?void 0:F.NORMAL)||0),WARNING:x.WARNING+(((ae=W.summary)==null?void 0:ae.WARNING)||0),CRITICAL:x.CRITICAL+(((ve=W.summary)==null?void 0:ve.CRITICAL)||0),OFFLINE:x.OFFLINE+(((ze=W.summary)==null?void 0:ze.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function He(x){const W=await Le.dispatchAuthorizedTask(e.token,x);return await et(e.token,b,x.machineId),W}async function Zt(x,W){return(await Le.getApprovedPrinters(e.token,x,W)).printers||[]}async function rn(x){const W=await Le.refreshMachineTelemetryNow(e.token,x);return await et(e.token,b,x),W}async function Ut(x){const W=await Le.updateMachineAgent(e.token,x);return await et(e.token,b,x),W}async function at(){f(x=>({...x,busy:!0,resultMsg:""}));try{const x=await Le.updateAllAgents(e.token);await et(e.token,b,be),f({open:!0,busy:!1,resultMsg:x.message||"Ordem de atualização enviada para todas as máquinas."})}catch(x){f({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${x.message}`})}}async function Ge(x,W){const S=await Le.sendMachineMessage(e.token,x,W);return await et(e.token,b,x),S}async function Et(x,{unitId:W,sectorId:S}){const F=await Le.updateMachineLocation(e.token,x,{unitId:W,sectorId:S}),ae=U==="MAP"?Number(W):b;return U==="MAP"&&O(Number(W)),await et(e.token,ae,x),F}async function Wt(x,W){const S=await Le.revokeMachine(e.token,x,W,W?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await et(e.token,b,be),S}function lt(x){if(!x)return;const W=h.find(S=>Number(S.id)===Number(x.unit_id));if(x.unit_id&&O(Number(x.unit_id)),W&&Co(W.sectors||[]).length>1){const S=(W.sectors||[]).find(F=>Number(F.id)===Number(x.sector_id));S&&setTimeout(()=>me(ur(S)),0)}G(Number(x.id)),Ae(null),de("FOCUS"),ne("MAP")}function De(x){x&&(O(Number(x.id)),Zn(Mo(x)),G(null),Ae(null),Ze("ALL"),_e(null),de("ISO"),ne("MAP"))}function Es(x,W){!x||!W||(O(Number(x.id)),Zn(Mo(x)),G(Number(W.id)),I({machineId:Number(W.id),nonce:Date.now()}),ne("MESSAGES"))}const Cs=j.useCallback(x=>{x&&(G(x.id),Ft(x),Ye.current!=="FIRST_PERSON"&&(Ae(null),de("FOCUS")))},[Ft]),Yr=j.useCallback(x=>{x&&(G(x.id),Ft(x),Ye.current!=="FIRST_PERSON"&&(Ae(null),de("FOCUS")),rt({tab:"CHAT",nonce:Date.now()}))},[Ft]),$s=j.useCallback(x=>{var W;x&&(Co(((W=Fn.current)==null?void 0:W.sectors)||[]).length>1&&me(ur(x)),Ae(Number(x.id)),de("SECTOR"))},[]),ct=j.useCallback(x=>{var W;x!=null&&x.id&&(Ae(Number(x.id)),Co(((W=Fn.current)==null?void 0:W.sectors)||[]).length>1&&me(ur(x))),We(S=>S+1),de("FIRST_PERSON")},[]),Ct=j.useCallback(()=>{Ae(null),de("ISO")},[]),Kr=j.useCallback(()=>{Ye.current!=="FREE"&&Ye.current!=="FIRST_PERSON"&&de("FREE")},[]);j.useEffect(()=>{if(U!=="MAP"||he!=="FIRST_PERSON")return;const x=W=>{var F;if(W.key!=="Escape")return;const S=(((F=document.activeElement)==null?void 0:F.tagName)||"").toUpperCase();S==="INPUT"||S==="TEXTAREA"||S==="SELECT"||er.open||d.open||(W.preventDefault(),Ct())};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[U,he,er.open,d.open,Ct]);async function Rr(x){await Le.deleteMachine(e.token,x),G(null),await et(e.token,b,null)}async function bn(x){var F;const W=await Le.createUnit(e.token,x);Array.isArray(W.units)&&y(W.units);const S=((F=W.unit)==null?void 0:F.id)||b;if(W.unit&&zn!=="ALL"){const ae=Mo(W.unit);ae!==zn&&Zn(ae)}return O(S),G(null),Ae(null),_e(null),de("ISO"),await et(e.token,S,null),W}async function Bn(x,W){const S=await Le.updateUnit(e.token,x,W);return Array.isArray(S.units)&&y(S.units),await et(e.token,b,be),S}const[$n,Qr]=j.useState(!1),Xr=j.useMemo(()=>{const x=($e==null?void 0:$e.sectors)||[];if(x.length<2)return{hasWarning:!1,reason:""};const W=Co(x);for(const S of W){const F=x.filter(ve=>ur(ve)===S),ae=zm(F,S);if(ae.hasLayoutWarning)return{hasWarning:!0,reason:ae.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[$e]);async function wr(x){const W=await Le.applyCorporateTemplate(e.token,x);return Array.isArray(W.units)&&y(W.units),me("ALL"),Ae(null),de("ISO"),await et(e.token,Number(x),null),W}async function Hi(x,W=null){Qr(!0);try{const S=await Le.reorganizeUnitLayout(e.token,x,{floorLevel:W});return Array.isArray(S.units)&&y(S.units),Ae(null),he==="FIRST_PERSON"&&de("ISO"),await et(e.token,Number(x),be),S}finally{Qr(!1)}}async function Ui(x,W){var ve;const S=await Le.deleteUnit(e.token,x,W),F=Array.isArray(S.units)?S.units:[];y(F);const ae=S.target_unit_id||((ve=F[0])==null?void 0:ve.id)||1;return O(ae),G(null),Ae(null),_e(null),de("ISO"),await et(e.token,ae,null),S}async function Is(x,W){var F;const S=await Le.createSector(e.token,x,W);return Array.isArray(S.units)&&y(S.units),(F=S.sector)!=null&&F.id&&(Ae(S.sector.id),de("SECTOR")),await et(e.token,b,be),S}async function El(x,W){const S=await Le.updateSector(e.token,x,W);return Array.isArray(S.units)&&y(S.units),await et(e.token,b,be),S}async function Wi(x,W){const S=await Le.deleteSector(e.token,x,W);return Array.isArray(S.units)&&y(S.units),Number(se)===Number(x)&&(Ae(null),de("ISO")),await et(e.token,b,be),S}return e.checking?s.jsxs(rl,{theme:pe,children:[s.jsx(sl,{}),s.jsx(Vu,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?s.jsxs(rl,{theme:pe,children:[s.jsx(sl,{}),s.jsx(l1,{onAuthenticated:eo,sessionNotice:i})]}):s.jsxs(rl,{theme:pe,children:[s.jsx(sl,{}),U==="MAP"&&s.jsx(j.Suspense,{fallback:s.jsx(Vu,{children:"Carregando Gêmeo Digital 3D..."}),children:s.jsx(Qb,{activeUnit:$e,machines:At,networkDevices:Ns,selectedMachine:Dn,selectedNetworkDeviceId:Mn,selectedSector:Jt,activeFloor:ye,activeFilter:mt,nowTimestamp:E,cameraMode:he,fpEntryNonce:C,qualityMode:nt,sceneLayers:nn,onUserOrbit:Kr,onSelectMachine:Cs,onSelectNetworkDevice:x=>q((x==null?void 0:x.id)||null),onOpenMachineChat:Yr,onSelectSector:$s,onEnterSector:ct,onExitToOverview:Ct})}),s.jsxs(ov,{children:[s.jsxs(iv,{children:[s.jsxs(uv,{children:[s.jsx(Hu,{size:26}),s.jsxs("div",{className:"brand-copy",children:[s.jsx("span",{className:"brand-title",children:"Pulso RMM"}),s.jsxs("span",{className:"brand-status",children:[s.jsx(Ah,{$color:ce?pe.colors.status.NORMAL:pe.colors.status.WARNING}),s.jsx("span",{children:ce?"Tempo real ativo":"Reconectando"})]})]})]}),s.jsx(Vs,{"aria-hidden":"true"}),s.jsxs(av,{"aria-label":"Módulos do Pulso RMM",children:[s.jsxs($o,{type:"button",$active:U==="NETWORK","aria-current":U==="NETWORK"?"page":void 0,onClick:()=>ne("NETWORK"),children:[s.jsx(_l,{size:13}),s.jsx("span",{children:"Rede"})]}),s.jsxs($o,{type:"button",$active:U==="MAP","aria-current":U==="MAP"?"page":void 0,onClick:()=>ne("MAP"),children:[s.jsx(Py,{size:13}),s.jsx("span",{children:"Mapa"})]}),s.jsxs($o,{type:"button",$active:U==="MESSAGES","aria-current":U==="MESSAGES"?"page":void 0,onClick:()=>ne("MESSAGES"),"data-testid":"nav-messages-tab",children:[s.jsx(Ai,{size:13}),s.jsx("span",{children:"Mensagens"}),vr>0&&s.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:vr})]}),s.jsxs($o,{type:"button",$active:U==="INVENTORY","aria-current":U==="INVENTORY"?"page":void 0,onClick:()=>ne("INVENTORY"),children:[s.jsx(My,{size:13}),s.jsx("span",{children:"Inventário"})]}),s.jsxs($o,{type:"button",$active:U==="MONITORING","aria-current":U==="MONITORING"?"page":void 0,onClick:()=>ne("MONITORING"),children:[s.jsx(zy,{size:13}),s.jsx("span",{children:"Monitoramento"}),_s>0&&s.jsx("span",{className:"m-badge",children:_s})]}),s.jsxs($o,{type:"button",$active:U==="SETTINGS","aria-current":U==="SETTINGS"?"page":void 0,onClick:()=>ne("SETTINGS"),children:[s.jsx(Ly,{size:13}),s.jsx("span",{children:"Configurações"})]})]}),U==="MAP"?s.jsxs(s.Fragment,{children:[s.jsx(Vs,{"aria-hidden":"true"}),s.jsxs(dv,{"aria-label":"Unidades de Saúde",children:[s.jsx(Pb,{units:h,selectedUnitId:b,neighborhoodFilter:zn,onNeighborhoodFilterChange:Zn,onSelectUnit:x=>{O(x),G(null),Ae(null),Ze("ALL"),_e(null),de("ISO")}}),$r&&s.jsxs(pv,{children:[s.jsx(Qa,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>Ln("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:s.jsx(Jf,{size:14})}),$e&&s.jsx(Qa,{type:"button",$iconOnly:!0,onClick:()=>Ln("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:s.jsx(Uu,{size:14})})]})]})]}):s.jsx("div",{style:{flex:1}}),s.jsxs(fv,{children:[s.jsxs(Qa,{type:"button",onClick:qr,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[s.jsx(Ny,{size:14}),s.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Vi=e.user)==null?void 0:Vi.role)==="ADMIN_N2"&&s.jsxs(Qa,{type:"button",$accent:!0,onClick:()=>f({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[s.jsx(km,{size:14}),s.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),s.jsx(Vs,{"aria-hidden":"true"}),s.jsxs(hv,{title:e.user.email,children:[s.jsx("span",{className:"u-avatar",children:sv(e.user.name)}),s.jsxs("div",{className:"u-meta",children:[s.jsx("span",{className:"u-name",children:Lm(e.user.name)}),s.jsx("span",{className:"u-role",children:rv[e.user.role]||e.user.role})]}),s.jsx(Ei,{type:"button",$danger:!0,onClick:()=>br(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:s.jsx(_y,{size:14})})]})]})]}),U==="MAP"?s.jsxs(mv,{children:[s.jsxs(gv,{children:[s.jsx(vv,{children:te?s.jsxs(s.Fragment,{children:[s.jsx("span",{style:{fontFamily:pe.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:pe.colors.textSecondary,padding:"0 8px"},children:`3D · ${he}`}),s.jsxs(Tn,{type:"button",onClick:()=>ws(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[s.jsx(dl,{size:14}),s.jsx("span",{children:"Visualização"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(Tn,{type:"button",$active:he==="ISO",onClick:()=>{Ae(null),de("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),s.jsx(Tn,{type:"button",$active:he==="TOP",onClick:()=>de("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),s.jsxs(Tn,{type:"button",$active:he==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(he==="FIRST_PERSON")Ct();else{const x=Jt||(($e==null?void 0:$e.sectors)||[]).find(W=>Number(W.id)===Number(Dn==null?void 0:Dn.sector_id))||(($e==null?void 0:$e.sectors)||[])[0]||null;ct(x)}},title:he==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[s.jsx(th,{size:13}),s.jsx("span",{children:he==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),s.jsx(Tn,{type:"button",$active:he==="FOCUS",onClick:()=>de("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),s.jsx(Tn,{type:"button",$active:he==="ORBIT",onClick:()=>de(x=>x==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),Ir&&s.jsxs(s.Fragment,{children:[s.jsx(Vs,{"aria-hidden":"true"}),s.jsxs(Tn,{type:"button","data-floor-btn":"ALL",$active:ye==="ALL",onClick:()=>{me("ALL"),Ae(null),(he==="FIRST_PERSON"||he==="SECTOR")&&de("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",On.length,")"]}),On.map(x=>s.jsxs(Tn,{type:"button","data-floor-btn":String(x),$active:Number(ye)===x,onClick:()=>{me(x),Ae(null),(he==="FIRST_PERSON"||he==="SECTOR")&&de("ISO")},title:`Exibir ${x}º andar em corte aberto`,children:[x,"º Andar"]},`fl-btn-${x}`))]}),s.jsx(Vs,{"aria-hidden":"true"}),s.jsxs(Tn,{type:"button",$active:nn.furniture,onClick:()=>ot("furniture"),title:"Alternar mobiliário 3D",children:[s.jsx(Iy,{size:13}),s.jsx("span",{children:"Mobiliário"})]}),s.jsxs(Tn,{type:"button",$active:nn.labels,onClick:()=>ot("labels"),title:"Alternar rótulos das estações",children:[s.jsx(Ry,{size:13}),s.jsx("span",{children:"Rótulos"})]}),s.jsxs(Tn,{type:"button","data-quality-toggle":"true",$active:nt==="HIGH",onClick:()=>{vt(x=>{const W=x==="HIGH"?"BALANCED":x==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",W)}catch{}return W})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[s.jsx($m,{size:13}),s.jsx("span",{children:nt==="HIGH"?"Realista":nt==="BALANCED"?"Equilibrado":"Fluido"})]}),((Jr=e.user)==null?void 0:Jr.role)==="ADMIN_N2"&&$e&&Xr.hasWarning&&s.jsxs(s.Fragment,{children:[s.jsx(Vs,{"aria-hidden":"true"}),s.jsxs(Tn,{type:"button","data-reorganize-layout":"true",disabled:$n,onClick:()=>Hi($e.id),title:`${Xr.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[s.jsx(Xs,{size:13}),s.jsx("span",{children:$n?"Organizando...":"Organizar corredores"})]})]}),s.jsx(Vs,{"aria-hidden":"true"}),s.jsx(Tn,{type:"button",onClick:()=>ws(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:s.jsx(dl,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!te||mt!=="ALL")&&s.jsxs(xv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[u1.filter(x=>x.id!=="IDLE"||H.supportsIdleCount>0||H.idle>0).map(x=>{const W={ALL:H.total,ONLINE:H.online,WARNING:H.warning,CRITICAL:H.critical,OFFLINE:H.offline,OFFLINE_24H:H.offline24h,IDLE:H.idle,MESSAGES:H.withMessages},S={ALL:{dot:pe.colors.textSecondary,tone:pe.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:bt.NORMAL.accent,tone:bt.NORMAL.text,bg:bt.NORMAL.pillBg},WARNING:{dot:bt.WARNING.accent,tone:bt.WARNING.text,bg:bt.WARNING.pillBg},CRITICAL:{dot:bt.CRITICAL.accent,tone:bt.CRITICAL.text,bg:bt.CRITICAL.pillBg},OFFLINE:{dot:bt.OFFLINE.accent,tone:bt.OFFLINE.text,bg:bt.OFFLINE.pillBg},OFFLINE_24H:{dot:bt.OFFLINE_24H.accent,tone:bt.OFFLINE_24H.text,bg:bt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Ti,tone:Ti,bg:"rgba(15, 118, 110, 0.12)"}},F=S[x.id]||S.ALL,ae=W[x.id]??0,ve=mt===x.id;return s.jsxs(yv,{type:"button","data-map-filter":x.id,$active:ve,$zero:ae===0&&x.id!=="ALL",$dot:F.dot,$tone:F.tone,$activeBg:F.bg,"aria-pressed":ve,onClick:()=>Ze(ze=>ze===x.id&&x.id!=="ALL"?"ALL":x.id),children:[x.id==="MESSAGES"?s.jsx(Ai,{size:11}):x.id==="OFFLINE_24H"?s.jsx(vs,{size:11}):x.id==="IDLE"?s.jsx(eh,{size:11}):x.id==="CRITICAL"?s.jsx(Dy,{size:11}):s.jsx("span",{className:"f-dot"}),s.jsx("span",{children:x.label}),s.jsx("span",{className:"f-cnt",children:ae})]},x.id)}),mt!=="ALL"&&s.jsxs(_u,{type:"button",onClick:()=>Ze("ALL"),title:"Limpar filtro e voltar à visão geral",children:[s.jsx(Zf,{size:11}),s.jsx("span",{children:"Limpar"})]})]})]}),s.jsxs(wv,{children:[(()=>{const W=[...At.map(F=>({machine:F,info:Eu(F,dn)})).filter(({info:F})=>F.isInactive24h).filter(({machine:F})=>!z.some(ae=>Number(ae.machine_id)===Number(F.id)&&ae.metric_name==="INACTIVITY_24H"&&ae.status!=="RESOLVED")).map(({machine:F,info:ae})=>({id:`live-inact-${F.id}`,machine_id:F.id,hostname:F.hostname,unit_name:F.unit_name||($e==null?void 0:$e.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:ae.mode==="OFFLINE"?`Sem comunicação há ${Io(ae.seconds)} (>24h).`:`Ligado sem interação há ${Io(ae.seconds)} (>24h).`})),...z],S=W.filter(F=>F.status!=="RESOLVED").length;return Cn?s.jsxs(Sv,{type:"button",onClick:()=>yn(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[s.jsx(Ay,{size:15}),s.jsx("span",{children:"Painel"}),S>0&&s.jsx("span",{className:"alert-pill",children:S})]}):s.jsxs(jv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[s.jsxs(ku,{children:[s.jsxs(Nu,{children:[s.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),s.jsxs("div",{className:"sec-actions",children:[s.jsxs("span",{className:"sec-meta",title:`Total global: ${Ee.total} PCs`,children:[H.total," PCs"]}),s.jsx(Ei,{type:"button",onClick:()=>yn(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:s.jsx(cd,{size:14})})]})]}),s.jsxs(kv,{children:[s.jsxs(Xa,{$color:pe.colors.status.NORMAL,children:[s.jsx("span",{className:"num",children:H.online}),s.jsx("span",{className:"lbl",children:"Online"})]}),s.jsxs(Xa,{$color:pe.colors.status.WARNING,children:[s.jsx("span",{className:"num",children:H.warning}),s.jsx("span",{className:"lbl",children:"Atenção"})]}),s.jsxs(Xa,{$color:pe.colors.status.CRITICAL,children:[s.jsx("span",{className:"num",children:H.critical}),s.jsx("span",{className:"lbl",children:"Crítico"})]}),s.jsxs(Xa,{$color:pe.colors.status.OFFLINE,children:[s.jsx("span",{className:"num",children:H.offline}),s.jsx("span",{className:"lbl",children:"Offline"})]})]}),(H.offline24h>0||H.totalPendingMessages>0||H.idle>0)&&s.jsxs(bv,{children:[H.offline24h>0&&s.jsxs(ju,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>Ze(F=>F==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[s.jsx(vs,{size:11}),s.jsxs("span",{children:["Offline >24h: ",s.jsx("strong",{children:H.offline24h})]})]}),H.totalPendingMessages>0&&s.jsxs(ju,{type:"button",$color:Ti,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>Ze(F=>F==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[s.jsx(Ai,{size:11}),s.jsxs("span",{children:["Mensagens: ",s.jsx("strong",{children:H.totalPendingMessages})]})]}),H.idle>0&&s.jsxs(ju,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>Ze(F=>F==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[s.jsx(eh,{size:11}),s.jsxs("span",{children:["Ociosos: ",s.jsx("strong",{children:H.idle})]})]})]})]}),s.jsxs(ku,{children:[s.jsxs(Nu,{children:[s.jsxs("span",{className:"sec-title",children:["Setores",s.jsxs("span",{className:"sec-meta",children:["(",(($e==null?void 0:$e.sectors)||[]).length,")"]})]}),s.jsxs("div",{className:"sec-actions",children:[se&&s.jsxs(_u,{type:"button",onClick:()=>{Ae(null),de("ISO")},title:"Voltar para a visão geral da maquete",children:[s.jsx(Zf,{size:12}),s.jsx("span",{children:"Geral"})]}),$r&&$e&&s.jsxs(_u,{type:"button",onClick:()=>Ln("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[s.jsx(Jf,{size:12}),s.jsx("span",{children:"Setor"})]})]})]}),(($e==null?void 0:$e.sectors)||[]).length===0?s.jsxs(Th,{children:["Nenhum setor cadastrado."," ",$r&&'Use "+ Setor" para adicionar uma sala.']}):s.jsx(Nv,{children:(Ir?On:[null]).map(F=>{const ae=F===null?($e==null?void 0:$e.sectors)||[]:(($e==null?void 0:$e.sectors)||[]).filter(ve=>ur(ve)===F);return s.jsxs(Qt.Fragment,{children:[F!==null&&s.jsxs("button",{type:"button",onClick:()=>{me(F),Ae(null),de("ISO")},style:{border:"none",background:Number(ye)===F?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(ye)===F?pe.colors.brandPrimary:pe.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:F>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[s.jsx("span",{children:F===1?"1º Andar (Térreo)":`${F}º Andar`}),s.jsxs("span",{children:[ae.length," salas"]})]}),ae.map(ve=>{const ze=At.filter(tt=>Number(tt.sector_id)===Number(ve.id)),Vt=se===ve.id;return s.jsxs(_v,{$selected:Vt,onClick:()=>{Vt?(Ae(null),de("ISO")):(Ir&&me(ur(ve)),Ae(ve.id),de("SECTOR"))},title:`Filtrar e aproximar no setor ${ge(ve.name)}`,children:[s.jsxs("div",{className:"s-info",children:[s.jsx("div",{className:"s-name",children:ge(ve.name)}),s.jsx("div",{className:"s-code",children:ve.code})]}),s.jsxs("div",{className:"s-right",children:[s.jsx("span",{className:"s-count",children:ze.length}),s.jsxs("div",{className:"s-controls",children:[s.jsx(Ei,{type:"button",title:`Entrar em ${ge(ve.name)} (1ª pessoa)`,"aria-label":`Entrar em ${ge(ve.name)} em primeira pessoa`,onClick:tt=>{tt.stopPropagation(),ct(ve)},children:s.jsx(th,{size:13})}),$r&&s.jsxs(s.Fragment,{children:[s.jsx(Ei,{type:"button",title:`Editar setor ${ge(ve.name)}`,"aria-label":`Editar setor ${ge(ve.name)}`,onClick:tt=>{tt.stopPropagation(),Ln("EDIT_SECTOR",ve)},children:s.jsx(Uu,{size:13})}),s.jsx(Ei,{type:"button",$danger:!0,title:`Excluir setor ${ge(ve.name)}`,"aria-label":`Excluir setor ${ge(ve.name)}`,onClick:tt=>{tt.stopPropagation(),Ln("DELETE_SECTOR",ve)},children:s.jsx(gl,{size:13})})]})]})]})]},ve.id)})]},`rail-fl-${F??"all"}`)})})]}),s.jsxs(ku,{children:[s.jsxs(Nu,{children:[s.jsx("span",{className:"sec-title",children:"Alertas recentes"}),s.jsxs("span",{className:"sec-meta",children:[S," ",S===1?"ativo":"ativos"]})]}),W.length===0?s.jsx(Th,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):W.slice(0,5).map(F=>s.jsxs(Ev,{type:"button",$severity:F.severity,$clickable:!!F.machine_id,onClick:()=>{F.machine_id&&(G(Number(F.machine_id)),de("FOCUS"))},title:F.machine_id?"Clique para focar esta estação":void 0,children:[s.jsxs("div",{className:"a-top",children:[s.jsx("span",{children:ge(F.hostname||`PC #${F.machine_id}`)}),s.jsx("span",{className:"a-tag",children:F.metric_name==="INACTIVITY_24H"&&F.status!=="RESOLVED"?"Inativo >24h":F.status||F.severity})]}),s.jsx("div",{className:"a-msg",children:ge(F.message)}),s.jsxs("div",{className:"a-meta",children:[ge(F.unit_name||""),F.external_ticket_id?` · #${F.external_ticket_id}`:""]})]},F.id||F.incident_key))]})]})})(),s.jsx(eb,{token:e.token,diagnostics:Fe,units:h,chatMessages:A,taskCatalog:M,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:Xn,policySyncNonce:Xt,remoteSyncNonce:Lt,energySyncNonce:St,onManageMachinePolicies:x=>{Nt("POLICIES"),mr(x||null),ne("SETTINGS")},onOpenRemoteSettings:()=>{Nt("REMOTE"),ne("SETTINGS")},onDispatchTask:He,onLoadPrinters:Zt,onRefreshTelemetryNow:rn,onUpdateMachineAgent:Ut,onSendMessage:Ge,onUpdateLocation:Et,onDeleteMachine:Rr,onFocusCamera:()=>de("FOCUS")})]}),s.jsxs(Cv,{children:[s.jsxs($v,{type:"button",$collapsed:xn,onClick:()=>Rt(x=>!x),"aria-expanded":!xn,"aria-controls":"rmm-bottom-dock","aria-label":xn?"Expandir lista de computadores":"Recolher lista de computadores",children:[s.jsx("span",{className:"arrow","aria-hidden":"true",children:s.jsx(dl,{size:13})}),s.jsx("span",{children:xn?`${At.length} ${At.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),s.jsxs(Iv,{id:"rmm-bottom-dock",$collapsed:xn,"aria-hidden":xn,children:[s.jsxs(Rv,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"dock-title",children:ge(($e==null?void 0:$e.name)||"Unidade")}),s.jsxs("div",{className:"dock-sub",children:[fe.length," de ",At.length," estações"]})]}),s.jsxs("div",{className:"search-wrap",children:[s.jsx("span",{className:"search-icon",children:s.jsx(Nm,{size:13})}),s.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:gr,onChange:x=>Ss(x.target.value)})]})]}),fe.length===0&&s.jsxs("div",{style:{fontSize:"0.78rem",color:pe.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[s.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),s.jsx("button",{type:"button",onClick:qr,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:pe.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),fe.map(x=>{const W=pe.colors.status[x.health_status]||pe.colors.status.NORMAL,S=(Dn==null?void 0:Dn.id)===x.id,F=Math.min(100,Math.max(0,Number(x.cpu_usage_pct||0))),ae=Math.min(100,Math.max(0,Number(x.ram_usage_pct||0))),ve=Math.min(100,Math.max(0,Number(x.disk_usage_pct||0))),ze=Math.max(0,Math.floor(Number(x.idle_seconds||0))),Vt=rd(x.agent_version,"2.3.0"),tt=Eu(x,dn),sn=x.last_seen_at?Math.max(0,Math.floor((dn-new Date(x.last_seen_at).getTime())/1e3)):0,As=tt.isInactive24h?`Inativo >24h (${Io(tt.seconds)})`:x.health_status==="OFFLINE"?`Desligado há ${Io(sn)}`:Vt?`Ativo (${x.agent_version||"2.2.0"})`:ze<180?`Em uso (${Io(ze)})`:`Ocioso há ${Io(ze)}`,Tr=tt.isInactive24h?pe.colors.status.CRITICAL:x.health_status==="OFFLINE"?pe.colors.status.OFFLINE:ze<180?pe.colors.status.NORMAL:pe.colors.status.WARNING,Sr=x.health_status==="NORMAL"?"Online":x.health_status==="WARNING"?"Atenção":x.health_status==="CRITICAL"?"Crítico":"Offline";return s.jsxs(Av,{type:"button",$selected:S,$inact:tt.isInactive24h,$prnOk:!!x.spooler_running,onClick:()=>{G(x.id),Ft(x),de("FOCUS")},children:[s.jsxs("div",{className:"n-top",children:[s.jsxs("span",{className:"n-sector",children:[s.jsx(Ah,{$color:W}),x.sector_code]}),s.jsx("span",{children:Sr})]}),s.jsxs("div",{className:"n-host",children:[s.jsx("span",{children:x.hostname}),s.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(x.pending_messages_count||0)>0&&s.jsxs("span",{title:`${x.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Ti,fontSize:"0.64rem",fontWeight:700},children:[s.jsx(Ai,{size:10}),x.pending_messages_count]}),s.jsx("span",{className:"n-prn",title:x.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:s.jsx(bs,{size:13})})]})]}),s.jsxs("div",{className:"n-metrics",children:["CPU ",F.toFixed(0),"% · RAM ",ae.toFixed(0),"% · ",x.ip_address]}),s.jsxs("div",{className:"n-activity",style:{color:Tr},children:[tt.isInactive24h&&s.jsx(Xs,{size:12}),s.jsx("span",{children:As})]}),s.jsxs("div",{className:"n-bars",children:[s.jsx("div",{className:"bar-track",title:`CPU: ${F.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${F}%`,background:pe.colors.status.NORMAL}})}),s.jsx("div",{className:"bar-track",title:`RAM: ${ae.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${ae}%`,background:pe.colors.brandPrimaryLight}})}),s.jsx("div",{className:"bar-track",title:`Disco: ${ve.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${ve}%`,background:pe.colors.status.OFFLINE}})})]})]},x.id)})]})]})]}):s.jsx(lv,{$lockScroll:U==="MESSAGES",children:s.jsxs(j.Suspense,{fallback:s.jsx(cv,{children:"Carregando módulo..."}),children:[U==="NETWORK"&&s.jsx(tv,{units:h,allMachines:T,networkDevices:gn,energyByUnit:_n,nowTimestamp:dn,socketConnected:ce,onOpenUnitInMap:De,onOpenMachineChatInMap:Es,onRefreshFleet:()=>et(e.token,b,be)}),U==="MESSAGES"&&s.jsx(nv,{token:e.token,currentUser:e.user,units:h,allMachines:T,alerts:z,nowTimestamp:dn,targetMachineRequest:_,latestMessageEvent:le,latestAckEvent:X,latestDeliveredEvent:Z,latestTaskEvent:Te,onOpenMachineInMap:lt,onRefreshUnits:()=>Le.getUnits(e.token).then(x=>y(x.units||[])).catch(()=>{})}),U==="INVENTORY"&&s.jsx(Jb,{token:e.token,units:h,allMachines:T,networkDevices:gn,networkSyncNonce:It,latestDiscoveryEvent:st,currentUser:e.user,latestAgentVersion:(re==null?void 0:re.latest_version)||"2.10.0-native-exe",onOpenMachineInMap:lt,onOpenUnitInMap:(x,W)=>{const S=h.find(F=>Number(F.id)===Number(x));S&&De(S),W&&q(W)},onUpdateLocation:Et,onRevokeMachine:Wt,onRefreshFleet:()=>et(e.token,b,be)}),U==="MONITORING"&&s.jsx(Zb,{token:e.token,units:h,allMachines:T,alerts:z,networkAlerts:pr,currentUser:e.user,latestAuditEvent:L,energySyncNonce:St,onOpenMachineInMap:lt,onOpenEnergySettings:()=>{fr("TARIFF"),Nt("ENERGY"),ne("SETTINGS")},onOpenPowerSchedules:()=>{fr("SHUTDOWN"),Nt("ENERGY"),ne("SETTINGS")},onRefreshFleet:()=>et(e.token,b,be)}),U==="SETTINGS"&&s.jsx(ev,{token:e.token,currentUser:e.user,units:h,allMachines:T,agentInfo:re,onDownloadAgent:qr,onRevokeMachine:Wt,initialSection:Xe,energyInitialSubTab:Pn,policySyncNonce:Xt,remoteSyncNonce:Lt,powerSyncNonce:kt,policyTargetMachine:ft,onClearPolicyTarget:()=>mr(null)})]})})]}),s.jsx(qb,{isOpen:er.isOpen,initialMode:er.mode,units:h,activeUnit:$e,targetSector:er.targetSector,machines:At,onClose:Uo,onCreateUnit:bn,onUpdateUnit:Bn,onDeleteUnit:Ui,onCreateSector:Is,onUpdateSector:El,onDeleteSector:Wi,onApplyCorporateTemplate:((Zr=e.user)==null?void 0:Zr.role)==="ADMIN_N2"?wr:null,onReorganizeUnitLayout:((Ar=e.user)==null?void 0:Ar.role)==="ADMIN_N2"?Hi:null,defaultFloorLevel:ye!=="ALL"?Number(ye):1}),Mn&&U==="MAP"&&s.jsx(bb,{token:e.token,deviceId:Mn,currentUser:e.user,syncNonce:It,onClose:()=>q(null),onDeletedDevice:()=>{q(null),et(e.token,b,be)},onUpdatedDevice:()=>et(e.token,b,be),onOpenProbeMachine:x=>{q(null);const W=T.find(S=>Number(S.id)===Number(x));W&&lt(W)}}),d.open&&s.jsx(Tv,{onClick:()=>!d.busy&&f({open:!1,busy:!1,resultMsg:""}),children:s.jsxs(Pv,{onClick:x=>x.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsx("h3",{children:"Confirmar atualização global de agentes"}),s.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",s.jsxs("strong",{children:[Ee.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&s.jsx("div",{className:"modal-result",children:d.resultMsg}),s.jsxs("div",{className:"modal-actions",children:[s.jsx(zv,{type:"button",disabled:d.busy,onClick:()=>f({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&s.jsx(Mv,{type:"button",disabled:d.busy,onClick:at,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}v0.createRoot(document.getElementById("root")).render(s.jsx(Qt.StrictMode,{children:s.jsx(Lv,{})}));export{Iy as $,Le as A,Nm as B,xh as C,Tm as D,xl as E,Kb as F,Cm as G,Ly as H,eh as I,Jf as J,yh as K,tb as L,Ti as M,yl as N,bb as O,qs as P,Yn as Q,Qt as R,Yv as S,Mo as T,To as U,Ks as V,Yb as W,rd as X,sh as Y,Ny as Z,Dv as _,Rm as a,Ao as a0,Uu as a1,ud as a2,Fy as a3,Ya as a4,_l as a5,pl as a6,bs as a7,dd as a8,My as a9,gl as aa,_m as ab,Ha as ac,Cy as ad,Bv as ae,Hv as af,Oy as ag,Fv as ah,Em as ai,f1 as aj,Hu as ak,bt as al,Uv as am,cd as an,Wu as ao,Wv as ap,Vv as aq,Gv as ar,pe as as,Py as at,qv as au,Hy as av,$y as aw,hu as ax,$m as ay,ur as b,Qv as c,Am as d,Ai as e,ge as f,Pm as g,N as h,Kv as i,s as j,Dy as k,Xs as l,vs as m,gs as n,By as o,Co as p,zm as q,j as r,Jv as s,th as t,Zf as u,Xv as v,p1 as w,v0 as x,qu as y,d0 as z};
