const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-DpIewSjg.js","assets/assetLoader-Clx6nPTG.js","assets/ModelShowcase-jcLDtyzc.js"])))=>i.map(i=>d[i]);
(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))c(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const g of p.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&c(g)}).observe(document,{childList:!0,subtree:!0});function a(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function c(d){if(d.ep)return;d.ep=!0;const p=a(d);fetch(d.href,p)}})();function Lg(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var hc={exports:{}},ys={},mc={exports:{}},Re={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jf;function Pg(){if(Jf)return Re;Jf=1;var t=Symbol.for("react.element"),o=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),g=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),R=Symbol.for("react.memo"),I=Symbol.for("react.lazy"),A=Symbol.iterator;function L(m){return m===null||typeof m!="object"?null:(m=A&&m[A]||m["@@iterator"],typeof m=="function"?m:null)}var O={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Z=Object.assign,Y={};function J(m,_,ne){this.props=m,this.context=_,this.refs=Y,this.updater=ne||O}J.prototype.isReactComponent={},J.prototype.setState=function(m,_){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,_,"setState")},J.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function re(){}re.prototype=J.prototype;function B(m,_,ne){this.props=m,this.context=_,this.refs=Y,this.updater=ne||O}var X=B.prototype=new re;X.constructor=B,Z(X,J.prototype),X.isPureReactComponent=!0;var je=Array.isArray,pe=Object.prototype.hasOwnProperty,Ne={current:null},K={key:!0,ref:!0,__self:!0,__source:!0};function Q(m,_,ne){var V,he={},ve=null,xe=null;if(_!=null)for(V in _.ref!==void 0&&(xe=_.ref),_.key!==void 0&&(ve=""+_.key),_)pe.call(_,V)&&!K.hasOwnProperty(V)&&(he[V]=_[V]);var ce=arguments.length-2;if(ce===1)he.children=ne;else if(1<ce){for(var we=Array(ce),$e=0;$e<ce;$e++)we[$e]=arguments[$e+2];he.children=we}if(m&&m.defaultProps)for(V in ce=m.defaultProps,ce)he[V]===void 0&&(he[V]=ce[V]);return{$$typeof:t,type:m,key:ve,ref:xe,props:he,_owner:Ne.current}}function Oe(m,_){return{$$typeof:t,type:m.type,key:_,ref:m.ref,props:m.props,_owner:m._owner}}function qe(m){return typeof m=="object"&&m!==null&&m.$$typeof===t}function Ve(m){var _={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(ne){return _[ne]})}var Ae=/\/+/g;function Ie(m,_){return typeof m=="object"&&m!==null&&m.key!=null?Ve(""+m.key):_.toString(36)}function Ce(m,_,ne,V,he){var ve=typeof m;(ve==="undefined"||ve==="boolean")&&(m=null);var xe=!1;if(m===null)xe=!0;else switch(ve){case"string":case"number":xe=!0;break;case"object":switch(m.$$typeof){case t:case o:xe=!0}}if(xe)return xe=m,he=he(xe),m=V===""?"."+Ie(xe,0):V,je(he)?(ne="",m!=null&&(ne=m.replace(Ae,"$&/")+"/"),Ce(he,_,ne,"",function($e){return $e})):he!=null&&(qe(he)&&(he=Oe(he,ne+(!he.key||xe&&xe.key===he.key?"":(""+he.key).replace(Ae,"$&/")+"/")+m)),_.push(he)),1;if(xe=0,V=V===""?".":V+":",je(m))for(var ce=0;ce<m.length;ce++){ve=m[ce];var we=V+Ie(ve,ce);xe+=Ce(ve,_,ne,we,he)}else if(we=L(m),typeof we=="function")for(m=we.call(m),ce=0;!(ve=m.next()).done;)ve=ve.value,we=V+Ie(ve,ce++),xe+=Ce(ve,_,ne,we,he);else if(ve==="object")throw _=String(m),Error("Objects are not valid as a React child (found: "+(_==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":_)+"). If you meant to render a collection of children, use an array instead.");return xe}function Ze(m,_,ne){if(m==null)return m;var V=[],he=0;return Ce(m,V,"","",function(ve){return _.call(ne,ve,he++)}),V}function ge(m){if(m._status===-1){var _=m._result;_=_(),_.then(function(ne){(m._status===0||m._status===-1)&&(m._status=1,m._result=ne)},function(ne){(m._status===0||m._status===-1)&&(m._status=2,m._result=ne)}),m._status===-1&&(m._status=0,m._result=_)}if(m._status===1)return m._result.default;throw m._result}var ie={current:null},C={transition:null},T={ReactCurrentDispatcher:ie,ReactCurrentBatchConfig:C,ReactCurrentOwner:Ne};function F(){throw Error("act(...) is not supported in production builds of React.")}return Re.Children={map:Ze,forEach:function(m,_,ne){Ze(m,function(){_.apply(this,arguments)},ne)},count:function(m){var _=0;return Ze(m,function(){_++}),_},toArray:function(m){return Ze(m,function(_){return _})||[]},only:function(m){if(!qe(m))throw Error("React.Children.only expected to receive a single React element child.");return m}},Re.Component=J,Re.Fragment=a,Re.Profiler=d,Re.PureComponent=B,Re.StrictMode=c,Re.Suspense=y,Re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=T,Re.act=F,Re.cloneElement=function(m,_,ne){if(m==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+m+".");var V=Z({},m.props),he=m.key,ve=m.ref,xe=m._owner;if(_!=null){if(_.ref!==void 0&&(ve=_.ref,xe=Ne.current),_.key!==void 0&&(he=""+_.key),m.type&&m.type.defaultProps)var ce=m.type.defaultProps;for(we in _)pe.call(_,we)&&!K.hasOwnProperty(we)&&(V[we]=_[we]===void 0&&ce!==void 0?ce[we]:_[we])}var we=arguments.length-2;if(we===1)V.children=ne;else if(1<we){ce=Array(we);for(var $e=0;$e<we;$e++)ce[$e]=arguments[$e+2];V.children=ce}return{$$typeof:t,type:m.type,key:he,ref:ve,props:V,_owner:xe}},Re.createContext=function(m){return m={$$typeof:g,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},m.Provider={$$typeof:p,_context:m},m.Consumer=m},Re.createElement=Q,Re.createFactory=function(m){var _=Q.bind(null,m);return _.type=m,_},Re.createRef=function(){return{current:null}},Re.forwardRef=function(m){return{$$typeof:w,render:m}},Re.isValidElement=qe,Re.lazy=function(m){return{$$typeof:I,_payload:{_status:-1,_result:m},_init:ge}},Re.memo=function(m,_){return{$$typeof:R,type:m,compare:_===void 0?null:_}},Re.startTransition=function(m){var _=C.transition;C.transition={};try{m()}finally{C.transition=_}},Re.unstable_act=F,Re.useCallback=function(m,_){return ie.current.useCallback(m,_)},Re.useContext=function(m){return ie.current.useContext(m)},Re.useDebugValue=function(){},Re.useDeferredValue=function(m){return ie.current.useDeferredValue(m)},Re.useEffect=function(m,_){return ie.current.useEffect(m,_)},Re.useId=function(){return ie.current.useId()},Re.useImperativeHandle=function(m,_,ne){return ie.current.useImperativeHandle(m,_,ne)},Re.useInsertionEffect=function(m,_){return ie.current.useInsertionEffect(m,_)},Re.useLayoutEffect=function(m,_){return ie.current.useLayoutEffect(m,_)},Re.useMemo=function(m,_){return ie.current.useMemo(m,_)},Re.useReducer=function(m,_,ne){return ie.current.useReducer(m,_,ne)},Re.useRef=function(m){return ie.current.useRef(m)},Re.useState=function(m){return ie.current.useState(m)},Re.useSyncExternalStore=function(m,_,ne){return ie.current.useSyncExternalStore(m,_,ne)},Re.useTransition=function(){return ie.current.useTransition()},Re.version="18.3.1",Re}var Zf;function uu(){return Zf||(Zf=1,mc.exports=Pg()),mc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ep;function Og(){if(ep)return ys;ep=1;var t=uu(),o=Symbol.for("react.element"),a=Symbol.for("react.fragment"),c=Object.prototype.hasOwnProperty,d=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function g(w,y,R){var I,A={},L=null,O=null;R!==void 0&&(L=""+R),y.key!==void 0&&(L=""+y.key),y.ref!==void 0&&(O=y.ref);for(I in y)c.call(y,I)&&!p.hasOwnProperty(I)&&(A[I]=y[I]);if(w&&w.defaultProps)for(I in y=w.defaultProps,y)A[I]===void 0&&(A[I]=y[I]);return{$$typeof:o,type:w,key:L,ref:O,props:A,_owner:d.current}}return ys.Fragment=a,ys.jsx=g,ys.jsxs=g,ys}var tp;function Mg(){return tp||(tp=1,hc.exports=Og()),hc.exports}var s=Mg(),E=uu();const Pt=Lg(E);var Ki={},gc={exports:{}},Jt={},xc={exports:{}},yc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var np;function zg(){return np||(np=1,(function(t){function o(C,T){var F=C.length;C.push(T);e:for(;0<F;){var m=F-1>>>1,_=C[m];if(0<d(_,T))C[m]=T,C[F]=_,F=m;else break e}}function a(C){return C.length===0?null:C[0]}function c(C){if(C.length===0)return null;var T=C[0],F=C.pop();if(F!==T){C[0]=F;e:for(var m=0,_=C.length,ne=_>>>1;m<ne;){var V=2*(m+1)-1,he=C[V],ve=V+1,xe=C[ve];if(0>d(he,F))ve<_&&0>d(xe,he)?(C[m]=xe,C[ve]=F,m=ve):(C[m]=he,C[V]=F,m=V);else if(ve<_&&0>d(xe,F))C[m]=xe,C[ve]=F,m=ve;else break e}}return T}function d(C,T){var F=C.sortIndex-T.sortIndex;return F!==0?F:C.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;t.unstable_now=function(){return p.now()}}else{var g=Date,w=g.now();t.unstable_now=function(){return g.now()-w}}var y=[],R=[],I=1,A=null,L=3,O=!1,Z=!1,Y=!1,J=typeof setTimeout=="function"?setTimeout:null,re=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function X(C){for(var T=a(R);T!==null;){if(T.callback===null)c(R);else if(T.startTime<=C)c(R),T.sortIndex=T.expirationTime,o(y,T);else break;T=a(R)}}function je(C){if(Y=!1,X(C),!Z)if(a(y)!==null)Z=!0,ge(pe);else{var T=a(R);T!==null&&ie(je,T.startTime-C)}}function pe(C,T){Z=!1,Y&&(Y=!1,re(Q),Q=-1),O=!0;var F=L;try{for(X(T),A=a(y);A!==null&&(!(A.expirationTime>T)||C&&!Ve());){var m=A.callback;if(typeof m=="function"){A.callback=null,L=A.priorityLevel;var _=m(A.expirationTime<=T);T=t.unstable_now(),typeof _=="function"?A.callback=_:A===a(y)&&c(y),X(T)}else c(y);A=a(y)}if(A!==null)var ne=!0;else{var V=a(R);V!==null&&ie(je,V.startTime-T),ne=!1}return ne}finally{A=null,L=F,O=!1}}var Ne=!1,K=null,Q=-1,Oe=5,qe=-1;function Ve(){return!(t.unstable_now()-qe<Oe)}function Ae(){if(K!==null){var C=t.unstable_now();qe=C;var T=!0;try{T=K(!0,C)}finally{T?Ie():(Ne=!1,K=null)}}else Ne=!1}var Ie;if(typeof B=="function")Ie=function(){B(Ae)};else if(typeof MessageChannel<"u"){var Ce=new MessageChannel,Ze=Ce.port2;Ce.port1.onmessage=Ae,Ie=function(){Ze.postMessage(null)}}else Ie=function(){J(Ae,0)};function ge(C){K=C,Ne||(Ne=!0,Ie())}function ie(C,T){Q=J(function(){C(t.unstable_now())},T)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(C){C.callback=null},t.unstable_continueExecution=function(){Z||O||(Z=!0,ge(pe))},t.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Oe=0<C?Math.floor(1e3/C):5},t.unstable_getCurrentPriorityLevel=function(){return L},t.unstable_getFirstCallbackNode=function(){return a(y)},t.unstable_next=function(C){switch(L){case 1:case 2:case 3:var T=3;break;default:T=L}var F=L;L=T;try{return C()}finally{L=F}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(C,T){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var F=L;L=C;try{return T()}finally{L=F}},t.unstable_scheduleCallback=function(C,T,F){var m=t.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?m+F:m):F=m,C){case 1:var _=-1;break;case 2:_=250;break;case 5:_=1073741823;break;case 4:_=1e4;break;default:_=5e3}return _=F+_,C={id:I++,callback:T,priorityLevel:C,startTime:F,expirationTime:_,sortIndex:-1},F>m?(C.sortIndex=F,o(R,C),a(y)===null&&C===a(R)&&(Y?(re(Q),Q=-1):Y=!0,ie(je,F-m))):(C.sortIndex=_,o(y,C),Z||O||(Z=!0,ge(pe))),C},t.unstable_shouldYield=Ve,t.unstable_wrapCallback=function(C){var T=L;return function(){var F=L;L=T;try{return C.apply(this,arguments)}finally{L=F}}}})(yc)),yc}var rp;function Fg(){return rp||(rp=1,xc.exports=zg()),xc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var op;function Dg(){if(op)return Jt;op=1;var t=uu(),o=Fg();function a(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var c=new Set,d={};function p(e,n){g(e,n),g(e+"Capture",n)}function g(e,n){for(d[e]=n,e=0;e<n.length;e++)c.add(n[e])}var w=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),y=Object.prototype.hasOwnProperty,R=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,I={},A={};function L(e){return y.call(A,e)?!0:y.call(I,e)?!1:R.test(e)?A[e]=!0:(I[e]=!0,!1)}function O(e,n,r,i){if(r!==null&&r.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return i?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Z(e,n,r,i){if(n===null||typeof n>"u"||O(e,n,r,i))return!0;if(i)return!1;if(r!==null)switch(r.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Y(e,n,r,i,l,u,f){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=i,this.attributeNamespace=l,this.mustUseProperty=r,this.propertyName=e,this.type=n,this.sanitizeURL=u,this.removeEmptyString=f}var J={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){J[e]=new Y(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];J[n]=new Y(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){J[e]=new Y(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){J[e]=new Y(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){J[e]=new Y(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){J[e]=new Y(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){J[e]=new Y(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){J[e]=new Y(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){J[e]=new Y(e,5,!1,e.toLowerCase(),null,!1,!1)});var re=/[\-:]([a-z])/g;function B(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(re,B);J[n]=new Y(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(re,B);J[n]=new Y(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(re,B);J[n]=new Y(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){J[e]=new Y(e,1,!1,e.toLowerCase(),null,!1,!1)}),J.xlinkHref=new Y("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){J[e]=new Y(e,1,!1,e.toLowerCase(),null,!0,!0)});function X(e,n,r,i){var l=J.hasOwnProperty(n)?J[n]:null;(l!==null?l.type!==0:i||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Z(n,r,l,i)&&(r=null),i||l===null?L(n)&&(r===null?e.removeAttribute(n):e.setAttribute(n,""+r)):l.mustUseProperty?e[l.propertyName]=r===null?l.type===3?!1:"":r:(n=l.attributeName,i=l.attributeNamespace,r===null?e.removeAttribute(n):(l=l.type,r=l===3||l===4&&r===!0?"":""+r,i?e.setAttributeNS(i,n,r):e.setAttribute(n,r))))}var je=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,pe=Symbol.for("react.element"),Ne=Symbol.for("react.portal"),K=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),Oe=Symbol.for("react.profiler"),qe=Symbol.for("react.provider"),Ve=Symbol.for("react.context"),Ae=Symbol.for("react.forward_ref"),Ie=Symbol.for("react.suspense"),Ce=Symbol.for("react.suspense_list"),Ze=Symbol.for("react.memo"),ge=Symbol.for("react.lazy"),ie=Symbol.for("react.offscreen"),C=Symbol.iterator;function T(e){return e===null||typeof e!="object"?null:(e=C&&e[C]||e["@@iterator"],typeof e=="function"?e:null)}var F=Object.assign,m;function _(e){if(m===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);m=n&&n[1]||""}return`
`+m+e}var ne=!1;function V(e,n){if(!e||ne)return"";ne=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(N){var i=N}Reflect.construct(e,[],n)}else{try{n.call()}catch(N){i=N}e.call(n.prototype)}else{try{throw Error()}catch(N){i=N}e()}}catch(N){if(N&&i&&typeof N.stack=="string"){for(var l=N.stack.split(`
`),u=i.stack.split(`
`),f=l.length-1,h=u.length-1;1<=f&&0<=h&&l[f]!==u[h];)h--;for(;1<=f&&0<=h;f--,h--)if(l[f]!==u[h]){if(f!==1||h!==1)do if(f--,h--,0>h||l[f]!==u[h]){var x=`
`+l[f].replace(" at new "," at ");return e.displayName&&x.includes("<anonymous>")&&(x=x.replace("<anonymous>",e.displayName)),x}while(1<=f&&0<=h);break}}}finally{ne=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?_(e):""}function he(e){switch(e.tag){case 5:return _(e.type);case 16:return _("Lazy");case 13:return _("Suspense");case 19:return _("SuspenseList");case 0:case 2:case 15:return e=V(e.type,!1),e;case 11:return e=V(e.type.render,!1),e;case 1:return e=V(e.type,!0),e;default:return""}}function ve(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case K:return"Fragment";case Ne:return"Portal";case Oe:return"Profiler";case Q:return"StrictMode";case Ie:return"Suspense";case Ce:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Ve:return(e.displayName||"Context")+".Consumer";case qe:return(e._context.displayName||"Context")+".Provider";case Ae:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ze:return n=e.displayName||null,n!==null?n:ve(e.type)||"Memo";case ge:n=e._payload,e=e._init;try{return ve(e(n))}catch{}}return null}function xe(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ve(n);case 8:return n===Q?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ce(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function we(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $e(e){var n=we(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),i=""+e[n];if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,u=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(f){i=""+f,u.call(this,f)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(f){i=""+f},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Qe(e){e._valueTracker||(e._valueTracker=$e(e))}function en(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),i="";return e&&(i=we(e)?e.checked?"true":"false":e.value),e=i,e!==r?(n.setValue(e),!0):!1}function pt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function vt(e,n){var r=n.checked;return F({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function Gt(e,n){var r=n.defaultValue==null?"":n.defaultValue,i=n.checked!=null?n.checked:n.defaultChecked;r=ce(n.value!=null?n.value:r),e._wrapperState={initialChecked:i,initialValue:r,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Ut(e,n){n=n.checked,n!=null&&X(e,"checked",n,!1)}function Le(e,n){Ut(e,n);var r=ce(n.value),i=n.type;if(r!=null)i==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(i==="submit"||i==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?G(e,n.type,r):n.hasOwnProperty("defaultValue")&&G(e,n.type,ce(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Ot(e,n,r){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var i=n.type;if(!(i!=="submit"&&i!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,r||n===e.value||(e.value=n),e.defaultValue=n}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function G(e,n,r){(n!=="number"||pt(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var tn=Array.isArray;function Tt(e,n,r,i){if(e=e.options,n){n={};for(var l=0;l<r.length;l++)n["$"+r[l]]=!0;for(r=0;r<e.length;r++)l=n.hasOwnProperty("$"+e[r].value),e[r].selected!==l&&(e[r].selected=l),l&&i&&(e[r].defaultSelected=!0)}else{for(r=""+ce(r),n=null,l=0;l<e.length;l++){if(e[l].value===r){e[l].selected=!0,i&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function bn(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(a(91));return F({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function nn(e,n){var r=n.value;if(r==null){if(r=n.children,n=n.defaultValue,r!=null){if(n!=null)throw Error(a(92));if(tn(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}n==null&&(n=""),r=n}e._wrapperState={initialValue:ce(r)}}function Xe(e,n){var r=ce(n.value),i=ce(n.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),n.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),i!=null&&(e.defaultValue=""+i)}function st(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Et(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Nt(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Et(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ht,nr=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,r,i,l){MSApp.execUnsafeLocalFunction(function(){return e(n,r,i,l)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(ht=ht||document.createElement("div"),ht.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=ht.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function bt(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var Rt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Un=["Webkit","ms","Moz","O"];Object.keys(Rt).forEach(function(e){Un.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Rt[n]=Rt[e]})});function wn(e,n,r){return n==null||typeof n=="boolean"||n===""?"":r||typeof n!="number"||n===0||Rt.hasOwnProperty(e)&&Rt[e]?(""+n).trim():n+"px"}function Ke(e,n){e=e.style;for(var r in n)if(n.hasOwnProperty(r)){var i=r.indexOf("--")===0,l=wn(r,n[r],i);r==="float"&&(r="cssFloat"),i?e.setProperty(r,l):e[r]=l}}var U=F({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ye(e,n){if(n){if(U[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(a(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(a(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(a(61))}if(n.style!=null&&typeof n.style!="object")throw Error(a(62))}}function ct(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cn=null;function rr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sn=null,Me=null,un=null;function Rn(e){if(e=rs(e)){if(typeof Sn!="function")throw Error(a(280));var n=e.stateNode;n&&(n=ci(n),Sn(e.stateNode,e.type,n))}}function Yr(e){Me?un?un.push(e):un=[e]:Me=e}function Qr(){if(Me){var e=Me,n=un;if(un=Me=null,Rn(e),n)for(e=0;e<n.length;e++)Rn(n[e])}}function Xr(e,n){return e(n)}function _r(){}var or=!1;function Ir(e,n,r){if(or)return e(n,r);or=!0;try{return Xr(e,n,r)}finally{or=!1,(Me!==null||un!==null)&&(_r(),Qr())}}function M(e,n){var r=e.stateNode;if(r===null)return null;var i=ci(r);if(i===null)return null;r=i[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,n,typeof r));return r}var ee=!1;if(w)try{var me={};Object.defineProperty(me,"passive",{get:function(){ee=!0}}),window.addEventListener("test",me,me),window.removeEventListener("test",me,me)}catch{ee=!1}function ze(e,n,r,i,l,u,f,h,x){var N=Array.prototype.slice.call(arguments,3);try{n.apply(r,N)}catch(H){this.onError(H)}}var et=!1,wt=null,Mt=!1,Ht=null,rn={onError:function(e){et=!0,wt=e}};function Ye(e,n,r,i,l,u,f,h,x){et=!1,wt=null,ze.apply(rn,arguments)}function Hn(e,n,r,i,l,u,f,h,x){if(Ye.apply(this,arguments),et){if(et){var N=wt;et=!1,wt=null}else throw Error(a(198));Mt||(Mt=!0,Ht=N)}}function dn(e){var n=e,r=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(r=n.return),e=n.return;while(e)}return n.tag===3?r:null}function $r(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function An(e){if(dn(e)!==e)throw Error(a(188))}function La(e){var n=e.alternate;if(!n){if(n=dn(e),n===null)throw Error(a(188));return n!==e?null:e}for(var r=e,i=n;;){var l=r.return;if(l===null)break;var u=l.alternate;if(u===null){if(i=l.return,i!==null){r=i;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===r)return An(l),e;if(u===i)return An(l),n;u=u.sibling}throw Error(a(188))}if(r.return!==i.return)r=l,i=u;else{for(var f=!1,h=l.child;h;){if(h===r){f=!0,r=l,i=u;break}if(h===i){f=!0,i=l,r=u;break}h=h.sibling}if(!f){for(h=u.child;h;){if(h===r){f=!0,r=u,i=l;break}if(h===i){f=!0,i=u,r=l;break}h=h.sibling}if(!f)throw Error(a(189))}}if(r.alternate!==i)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:n}function Us(e){return e=La(e),e!==null?Hs(e):null}function Hs(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Hs(e);if(n!==null)return n;e=e.sibling}return null}var Oo=o.unstable_scheduleCallback,Mo=o.unstable_cancelCallback,Vs=o.unstable_shouldYield,v=o.unstable_requestPaint,P=o.unstable_now,$=o.unstable_getCurrentPriorityLevel,z=o.unstable_ImmediatePriority,de=o.unstable_UserBlockingPriority,Fe=o.unstable_NormalPriority,_e=o.unstable_LowPriority,Vn=o.unstable_IdlePriority,dt=null,mt=null;function Tr(e){if(mt&&typeof mt.onCommitFiberRoot=="function")try{mt.onCommitFiberRoot(dt,e,void 0,(e.current.flags&128)===128)}catch{}}var St=Math.clz32?Math.clz32:Jh,zo=Math.log,Xh=Math.LN2;function Jh(e){return e>>>=0,e===0?32:31-(zo(e)/Xh|0)|0}var Ws=64,Gs=4194304;function Fo(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function qs(e,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,l=e.suspendedLanes,u=e.pingedLanes,f=r&268435455;if(f!==0){var h=f&~l;h!==0?i=Fo(h):(u&=f,u!==0&&(i=Fo(u)))}else f=r&~l,f!==0?i=Fo(f):u!==0&&(i=Fo(u));if(i===0)return 0;if(n!==0&&n!==i&&(n&l)===0&&(l=i&-i,u=n&-n,l>=u||l===16&&(u&4194240)!==0))return n;if((i&4)!==0&&(i|=r&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=i;0<n;)r=31-St(n),l=1<<r,i|=e[r],n&=~l;return i}function Zh(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function em(e,n){for(var r=e.suspendedLanes,i=e.pingedLanes,l=e.expirationTimes,u=e.pendingLanes;0<u;){var f=31-St(u),h=1<<f,x=l[f];x===-1?((h&r)===0||(h&i)!==0)&&(l[f]=Zh(h,n)):x<=n&&(e.expiredLanes|=h),u&=~h}}function Pa(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function _u(){var e=Ws;return Ws<<=1,(Ws&4194240)===0&&(Ws=64),e}function Oa(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function Do(e,n,r){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-St(n),e[n]=r}function tm(e,n){var r=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var i=e.eventTimes;for(e=e.expirationTimes;0<r;){var l=31-St(r),u=1<<l;n[l]=0,i[l]=-1,e[l]=-1,r&=~u}}function Ma(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var i=31-St(r),l=1<<i;l&n|e[i]&n&&(e[i]|=n),r&=~l}}var We=0;function Iu(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var $u,za,Tu,Ru,Au,Fa=!1,Ks=[],sr=null,ir=null,ar=null,Bo=new Map,Uo=new Map,lr=[],nm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Lu(e,n){switch(e){case"focusin":case"focusout":sr=null;break;case"dragenter":case"dragleave":ir=null;break;case"mouseover":case"mouseout":ar=null;break;case"pointerover":case"pointerout":Bo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Uo.delete(n.pointerId)}}function Ho(e,n,r,i,l,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:r,eventSystemFlags:i,nativeEvent:u,targetContainers:[l]},n!==null&&(n=rs(n),n!==null&&za(n)),e):(e.eventSystemFlags|=i,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function rm(e,n,r,i,l){switch(n){case"focusin":return sr=Ho(sr,e,n,r,i,l),!0;case"dragenter":return ir=Ho(ir,e,n,r,i,l),!0;case"mouseover":return ar=Ho(ar,e,n,r,i,l),!0;case"pointerover":var u=l.pointerId;return Bo.set(u,Ho(Bo.get(u)||null,e,n,r,i,l)),!0;case"gotpointercapture":return u=l.pointerId,Uo.set(u,Ho(Uo.get(u)||null,e,n,r,i,l)),!0}return!1}function Pu(e){var n=Rr(e.target);if(n!==null){var r=dn(n);if(r!==null){if(n=r.tag,n===13){if(n=$r(r),n!==null){e.blockedOn=n,Au(e.priority,function(){Tu(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ys(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=Ba(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var i=new r.constructor(r.type,r);cn=i,r.target.dispatchEvent(i),cn=null}else return n=rs(r),n!==null&&za(n),e.blockedOn=r,!1;n.shift()}return!0}function Ou(e,n,r){Ys(e)&&r.delete(n)}function om(){Fa=!1,sr!==null&&Ys(sr)&&(sr=null),ir!==null&&Ys(ir)&&(ir=null),ar!==null&&Ys(ar)&&(ar=null),Bo.forEach(Ou),Uo.forEach(Ou)}function Vo(e,n){e.blockedOn===n&&(e.blockedOn=null,Fa||(Fa=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,om)))}function Wo(e){function n(l){return Vo(l,e)}if(0<Ks.length){Vo(Ks[0],e);for(var r=1;r<Ks.length;r++){var i=Ks[r];i.blockedOn===e&&(i.blockedOn=null)}}for(sr!==null&&Vo(sr,e),ir!==null&&Vo(ir,e),ar!==null&&Vo(ar,e),Bo.forEach(n),Uo.forEach(n),r=0;r<lr.length;r++)i=lr[r],i.blockedOn===e&&(i.blockedOn=null);for(;0<lr.length&&(r=lr[0],r.blockedOn===null);)Pu(r),r.blockedOn===null&&lr.shift()}var Jr=je.ReactCurrentBatchConfig,Qs=!0;function sm(e,n,r,i){var l=We,u=Jr.transition;Jr.transition=null;try{We=1,Da(e,n,r,i)}finally{We=l,Jr.transition=u}}function im(e,n,r,i){var l=We,u=Jr.transition;Jr.transition=null;try{We=4,Da(e,n,r,i)}finally{We=l,Jr.transition=u}}function Da(e,n,r,i){if(Qs){var l=Ba(e,n,r,i);if(l===null)ol(e,n,i,Xs,r),Lu(e,i);else if(rm(l,e,n,r,i))i.stopPropagation();else if(Lu(e,i),n&4&&-1<nm.indexOf(e)){for(;l!==null;){var u=rs(l);if(u!==null&&$u(u),u=Ba(e,n,r,i),u===null&&ol(e,n,i,Xs,r),u===l)break;l=u}l!==null&&i.stopPropagation()}else ol(e,n,i,null,r)}}var Xs=null;function Ba(e,n,r,i){if(Xs=null,e=rr(i),e=Rr(e),e!==null)if(n=dn(e),n===null)e=null;else if(r=n.tag,r===13){if(e=$r(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Xs=e,null}function Mu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($()){case z:return 1;case de:return 4;case Fe:case _e:return 16;case Vn:return 536870912;default:return 16}default:return 16}}var cr=null,Ua=null,Js=null;function zu(){if(Js)return Js;var e,n=Ua,r=n.length,i,l="value"in cr?cr.value:cr.textContent,u=l.length;for(e=0;e<r&&n[e]===l[e];e++);var f=r-e;for(i=1;i<=f&&n[r-i]===l[u-i];i++);return Js=l.slice(e,1<i?1-i:void 0)}function Zs(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ei(){return!0}function Fu(){return!1}function on(e){function n(r,i,l,u,f){this._reactName=r,this._targetInst=l,this.type=i,this.nativeEvent=u,this.target=f,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(r=e[h],this[h]=r?r(u):u[h]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?ei:Fu,this.isPropagationStopped=Fu,this}return F(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=ei)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=ei)},persist:function(){},isPersistent:ei}),n}var Zr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ha=on(Zr),Go=F({},Zr,{view:0,detail:0}),am=on(Go),Va,Wa,qo,ti=F({},Go,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==qo&&(qo&&e.type==="mousemove"?(Va=e.screenX-qo.screenX,Wa=e.screenY-qo.screenY):Wa=Va=0,qo=e),Va)},movementY:function(e){return"movementY"in e?e.movementY:Wa}}),Du=on(ti),lm=F({},ti,{dataTransfer:0}),cm=on(lm),um=F({},Go,{relatedTarget:0}),Ga=on(um),dm=F({},Zr,{animationName:0,elapsedTime:0,pseudoElement:0}),fm=on(dm),pm=F({},Zr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),hm=on(pm),mm=F({},Zr,{data:0}),Bu=on(mm),gm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ym={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vm(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=ym[e])?!!n[e]:!1}function qa(){return vm}var bm=F({},Go,{key:function(e){if(e.key){var n=gm[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Zs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?xm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qa,charCode:function(e){return e.type==="keypress"?Zs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Zs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),wm=on(bm),Sm=F({},ti,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Uu=on(Sm),km=F({},Go,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qa}),jm=on(km),Cm=F({},Zr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Em=on(Cm),Nm=F({},ti,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_m=on(Nm),Im=[9,13,27,32],Ka=w&&"CompositionEvent"in window,Ko=null;w&&"documentMode"in document&&(Ko=document.documentMode);var $m=w&&"TextEvent"in window&&!Ko,Hu=w&&(!Ka||Ko&&8<Ko&&11>=Ko),Vu=" ",Wu=!1;function Gu(e,n){switch(e){case"keyup":return Im.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var eo=!1;function Tm(e,n){switch(e){case"compositionend":return qu(n);case"keypress":return n.which!==32?null:(Wu=!0,Vu);case"textInput":return e=n.data,e===Vu&&Wu?null:e;default:return null}}function Rm(e,n){if(eo)return e==="compositionend"||!Ka&&Gu(e,n)?(e=zu(),Js=Ua=cr=null,eo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Hu&&n.locale!=="ko"?null:n.data;default:return null}}var Am={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ku(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Am[e.type]:n==="textarea"}function Yu(e,n,r,i){Yr(i),n=ii(n,"onChange"),0<n.length&&(r=new Ha("onChange","change",null,r,i),e.push({event:r,listeners:n}))}var Yo=null,Qo=null;function Lm(e){pd(e,0)}function ni(e){var n=so(e);if(en(n))return e}function Pm(e,n){if(e==="change")return n}var Qu=!1;if(w){var Ya;if(w){var Qa="oninput"in document;if(!Qa){var Xu=document.createElement("div");Xu.setAttribute("oninput","return;"),Qa=typeof Xu.oninput=="function"}Ya=Qa}else Ya=!1;Qu=Ya&&(!document.documentMode||9<document.documentMode)}function Ju(){Yo&&(Yo.detachEvent("onpropertychange",Zu),Qo=Yo=null)}function Zu(e){if(e.propertyName==="value"&&ni(Qo)){var n=[];Yu(n,Qo,e,rr(e)),Ir(Lm,n)}}function Om(e,n,r){e==="focusin"?(Ju(),Yo=n,Qo=r,Yo.attachEvent("onpropertychange",Zu)):e==="focusout"&&Ju()}function Mm(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ni(Qo)}function zm(e,n){if(e==="click")return ni(n)}function Fm(e,n){if(e==="input"||e==="change")return ni(n)}function Dm(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var kn=typeof Object.is=="function"?Object.is:Dm;function Xo(e,n){if(kn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var r=Object.keys(e),i=Object.keys(n);if(r.length!==i.length)return!1;for(i=0;i<r.length;i++){var l=r[i];if(!y.call(n,l)||!kn(e[l],n[l]))return!1}return!0}function ed(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function td(e,n){var r=ed(e);e=0;for(var i;r;){if(r.nodeType===3){if(i=e+r.textContent.length,e<=n&&i>=n)return{node:r,offset:n-e};e=i}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=ed(r)}}function nd(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?nd(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function rd(){for(var e=window,n=pt();n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)e=n.contentWindow;else break;n=pt(e.document)}return n}function Xa(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Bm(e){var n=rd(),r=e.focusedElem,i=e.selectionRange;if(n!==r&&r&&r.ownerDocument&&nd(r.ownerDocument.documentElement,r)){if(i!==null&&Xa(r)){if(n=i.start,e=i.end,e===void 0&&(e=n),"selectionStart"in r)r.selectionStart=n,r.selectionEnd=Math.min(e,r.value.length);else if(e=(n=r.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=r.textContent.length,u=Math.min(i.start,l);i=i.end===void 0?u:Math.min(i.end,l),!e.extend&&u>i&&(l=i,i=u,u=l),l=td(r,u);var f=td(r,i);l&&f&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==f.node||e.focusOffset!==f.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),u>i?(e.addRange(n),e.extend(f.node,f.offset)):(n.setEnd(f.node,f.offset),e.addRange(n)))}}for(n=[],e=r;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<n.length;r++)e=n[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Um=w&&"documentMode"in document&&11>=document.documentMode,to=null,Ja=null,Jo=null,Za=!1;function od(e,n,r){var i=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Za||to==null||to!==pt(i)||(i=to,"selectionStart"in i&&Xa(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Jo&&Xo(Jo,i)||(Jo=i,i=ii(Ja,"onSelect"),0<i.length&&(n=new Ha("onSelect","select",null,n,r),e.push({event:n,listeners:i}),n.target=to)))}function ri(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r["Webkit"+e]="webkit"+n,r["Moz"+e]="moz"+n,r}var no={animationend:ri("Animation","AnimationEnd"),animationiteration:ri("Animation","AnimationIteration"),animationstart:ri("Animation","AnimationStart"),transitionend:ri("Transition","TransitionEnd")},el={},sd={};w&&(sd=document.createElement("div").style,"AnimationEvent"in window||(delete no.animationend.animation,delete no.animationiteration.animation,delete no.animationstart.animation),"TransitionEvent"in window||delete no.transitionend.transition);function oi(e){if(el[e])return el[e];if(!no[e])return e;var n=no[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in sd)return el[e]=n[r];return e}var id=oi("animationend"),ad=oi("animationiteration"),ld=oi("animationstart"),cd=oi("transitionend"),ud=new Map,dd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ur(e,n){ud.set(e,n),p(n,[e])}for(var tl=0;tl<dd.length;tl++){var nl=dd[tl],Hm=nl.toLowerCase(),Vm=nl[0].toUpperCase()+nl.slice(1);ur(Hm,"on"+Vm)}ur(id,"onAnimationEnd"),ur(ad,"onAnimationIteration"),ur(ld,"onAnimationStart"),ur("dblclick","onDoubleClick"),ur("focusin","onFocus"),ur("focusout","onBlur"),ur(cd,"onTransitionEnd"),g("onMouseEnter",["mouseout","mouseover"]),g("onMouseLeave",["mouseout","mouseover"]),g("onPointerEnter",["pointerout","pointerover"]),g("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wm=new Set("cancel close invalid load scroll toggle".split(" ").concat(Zo));function fd(e,n,r){var i=e.type||"unknown-event";e.currentTarget=r,Hn(i,n,void 0,e),e.currentTarget=null}function pd(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var i=e[r],l=i.event;i=i.listeners;e:{var u=void 0;if(n)for(var f=i.length-1;0<=f;f--){var h=i[f],x=h.instance,N=h.currentTarget;if(h=h.listener,x!==u&&l.isPropagationStopped())break e;fd(l,h,N),u=x}else for(f=0;f<i.length;f++){if(h=i[f],x=h.instance,N=h.currentTarget,h=h.listener,x!==u&&l.isPropagationStopped())break e;fd(l,h,N),u=x}}}if(Mt)throw e=Ht,Mt=!1,Ht=null,e}function tt(e,n){var r=n[ul];r===void 0&&(r=n[ul]=new Set);var i=e+"__bubble";r.has(i)||(hd(n,e,2,!1),r.add(i))}function rl(e,n,r){var i=0;n&&(i|=4),hd(r,e,i,n)}var si="_reactListening"+Math.random().toString(36).slice(2);function es(e){if(!e[si]){e[si]=!0,c.forEach(function(r){r!=="selectionchange"&&(Wm.has(r)||rl(r,!1,e),rl(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[si]||(n[si]=!0,rl("selectionchange",!1,n))}}function hd(e,n,r,i){switch(Mu(n)){case 1:var l=sm;break;case 4:l=im;break;default:l=Da}r=l.bind(null,n,r,e),l=void 0,!ee||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),i?l!==void 0?e.addEventListener(n,r,{capture:!0,passive:l}):e.addEventListener(n,r,!0):l!==void 0?e.addEventListener(n,r,{passive:l}):e.addEventListener(n,r,!1)}function ol(e,n,r,i,l){var u=i;if((n&1)===0&&(n&2)===0&&i!==null)e:for(;;){if(i===null)return;var f=i.tag;if(f===3||f===4){var h=i.stateNode.containerInfo;if(h===l||h.nodeType===8&&h.parentNode===l)break;if(f===4)for(f=i.return;f!==null;){var x=f.tag;if((x===3||x===4)&&(x=f.stateNode.containerInfo,x===l||x.nodeType===8&&x.parentNode===l))return;f=f.return}for(;h!==null;){if(f=Rr(h),f===null)return;if(x=f.tag,x===5||x===6){i=u=f;continue e}h=h.parentNode}}i=i.return}Ir(function(){var N=u,H=rr(r),W=[];e:{var D=ud.get(e);if(D!==void 0){var te=Ha,ae=e;switch(e){case"keypress":if(Zs(r)===0)break e;case"keydown":case"keyup":te=wm;break;case"focusin":ae="focus",te=Ga;break;case"focusout":ae="blur",te=Ga;break;case"beforeblur":case"afterblur":te=Ga;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":te=Du;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":te=cm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":te=jm;break;case id:case ad:case ld:te=fm;break;case cd:te=Em;break;case"scroll":te=am;break;case"wheel":te=_m;break;case"copy":case"cut":case"paste":te=hm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":te=Uu}var ue=(n&4)!==0,ft=!ue&&e==="scroll",S=ue?D!==null?D+"Capture":null:D;ue=[];for(var b=N,k;b!==null;){k=b;var q=k.stateNode;if(k.tag===5&&q!==null&&(k=q,S!==null&&(q=M(b,S),q!=null&&ue.push(ts(b,q,k)))),ft)break;b=b.return}0<ue.length&&(D=new te(D,ae,null,r,H),W.push({event:D,listeners:ue}))}}if((n&7)===0){e:{if(D=e==="mouseover"||e==="pointerover",te=e==="mouseout"||e==="pointerout",D&&r!==cn&&(ae=r.relatedTarget||r.fromElement)&&(Rr(ae)||ae[Wn]))break e;if((te||D)&&(D=H.window===H?H:(D=H.ownerDocument)?D.defaultView||D.parentWindow:window,te?(ae=r.relatedTarget||r.toElement,te=N,ae=ae?Rr(ae):null,ae!==null&&(ft=dn(ae),ae!==ft||ae.tag!==5&&ae.tag!==6)&&(ae=null)):(te=null,ae=N),te!==ae)){if(ue=Du,q="onMouseLeave",S="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(ue=Uu,q="onPointerLeave",S="onPointerEnter",b="pointer"),ft=te==null?D:so(te),k=ae==null?D:so(ae),D=new ue(q,b+"leave",te,r,H),D.target=ft,D.relatedTarget=k,q=null,Rr(H)===N&&(ue=new ue(S,b+"enter",ae,r,H),ue.target=k,ue.relatedTarget=ft,q=ue),ft=q,te&&ae)t:{for(ue=te,S=ae,b=0,k=ue;k;k=ro(k))b++;for(k=0,q=S;q;q=ro(q))k++;for(;0<b-k;)ue=ro(ue),b--;for(;0<k-b;)S=ro(S),k--;for(;b--;){if(ue===S||S!==null&&ue===S.alternate)break t;ue=ro(ue),S=ro(S)}ue=null}else ue=null;te!==null&&md(W,D,te,ue,!1),ae!==null&&ft!==null&&md(W,ft,ae,ue,!0)}}e:{if(D=N?so(N):window,te=D.nodeName&&D.nodeName.toLowerCase(),te==="select"||te==="input"&&D.type==="file")var fe=Pm;else if(Ku(D))if(Qu)fe=Fm;else{fe=Mm;var Se=Om}else(te=D.nodeName)&&te.toLowerCase()==="input"&&(D.type==="checkbox"||D.type==="radio")&&(fe=zm);if(fe&&(fe=fe(e,N))){Yu(W,fe,r,H);break e}Se&&Se(e,D,N),e==="focusout"&&(Se=D._wrapperState)&&Se.controlled&&D.type==="number"&&G(D,"number",D.value)}switch(Se=N?so(N):window,e){case"focusin":(Ku(Se)||Se.contentEditable==="true")&&(to=Se,Ja=N,Jo=null);break;case"focusout":Jo=Ja=to=null;break;case"mousedown":Za=!0;break;case"contextmenu":case"mouseup":case"dragend":Za=!1,od(W,r,H);break;case"selectionchange":if(Um)break;case"keydown":case"keyup":od(W,r,H)}var ke;if(Ka)e:{switch(e){case"compositionstart":var Ee="onCompositionStart";break e;case"compositionend":Ee="onCompositionEnd";break e;case"compositionupdate":Ee="onCompositionUpdate";break e}Ee=void 0}else eo?Gu(e,r)&&(Ee="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(Ee="onCompositionStart");Ee&&(Hu&&r.locale!=="ko"&&(eo||Ee!=="onCompositionStart"?Ee==="onCompositionEnd"&&eo&&(ke=zu()):(cr=H,Ua="value"in cr?cr.value:cr.textContent,eo=!0)),Se=ii(N,Ee),0<Se.length&&(Ee=new Bu(Ee,e,null,r,H),W.push({event:Ee,listeners:Se}),ke?Ee.data=ke:(ke=qu(r),ke!==null&&(Ee.data=ke)))),(ke=$m?Tm(e,r):Rm(e,r))&&(N=ii(N,"onBeforeInput"),0<N.length&&(H=new Bu("onBeforeInput","beforeinput",null,r,H),W.push({event:H,listeners:N}),H.data=ke))}pd(W,n)})}function ts(e,n,r){return{instance:e,listener:n,currentTarget:r}}function ii(e,n){for(var r=n+"Capture",i=[];e!==null;){var l=e,u=l.stateNode;l.tag===5&&u!==null&&(l=u,u=M(e,r),u!=null&&i.unshift(ts(e,u,l)),u=M(e,n),u!=null&&i.push(ts(e,u,l))),e=e.return}return i}function ro(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function md(e,n,r,i,l){for(var u=n._reactName,f=[];r!==null&&r!==i;){var h=r,x=h.alternate,N=h.stateNode;if(x!==null&&x===i)break;h.tag===5&&N!==null&&(h=N,l?(x=M(r,u),x!=null&&f.unshift(ts(r,x,h))):l||(x=M(r,u),x!=null&&f.push(ts(r,x,h)))),r=r.return}f.length!==0&&e.push({event:n,listeners:f})}var Gm=/\r\n?/g,qm=/\u0000|\uFFFD/g;function gd(e){return(typeof e=="string"?e:""+e).replace(Gm,`
`).replace(qm,"")}function ai(e,n,r){if(n=gd(n),gd(e)!==n&&r)throw Error(a(425))}function li(){}var sl=null,il=null;function al(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ll=typeof setTimeout=="function"?setTimeout:void 0,Km=typeof clearTimeout=="function"?clearTimeout:void 0,xd=typeof Promise=="function"?Promise:void 0,Ym=typeof queueMicrotask=="function"?queueMicrotask:typeof xd<"u"?function(e){return xd.resolve(null).then(e).catch(Qm)}:ll;function Qm(e){setTimeout(function(){throw e})}function cl(e,n){var r=n,i=0;do{var l=r.nextSibling;if(e.removeChild(r),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(i===0){e.removeChild(l),Wo(n);return}i--}else r!=="$"&&r!=="$?"&&r!=="$!"||i++;r=l}while(r);Wo(n)}function dr(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function yd(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(n===0)return e;n--}else r==="/$"&&n++}e=e.previousSibling}return null}var oo=Math.random().toString(36).slice(2),Ln="__reactFiber$"+oo,ns="__reactProps$"+oo,Wn="__reactContainer$"+oo,ul="__reactEvents$"+oo,Xm="__reactListeners$"+oo,Jm="__reactHandles$"+oo;function Rr(e){var n=e[Ln];if(n)return n;for(var r=e.parentNode;r;){if(n=r[Wn]||r[Ln]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=yd(e);e!==null;){if(r=e[Ln])return r;e=yd(e)}return n}e=r,r=e.parentNode}return null}function rs(e){return e=e[Ln]||e[Wn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function so(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(a(33))}function ci(e){return e[ns]||null}var dl=[],io=-1;function fr(e){return{current:e}}function nt(e){0>io||(e.current=dl[io],dl[io]=null,io--)}function Je(e,n){io++,dl[io]=e.current,e.current=n}var pr={},zt=fr(pr),qt=fr(!1),Ar=pr;function ao(e,n){var r=e.type.contextTypes;if(!r)return pr;var i=e.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===n)return i.__reactInternalMemoizedMaskedChildContext;var l={},u;for(u in r)l[u]=n[u];return i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=l),l}function Kt(e){return e=e.childContextTypes,e!=null}function ui(){nt(qt),nt(zt)}function vd(e,n,r){if(zt.current!==pr)throw Error(a(168));Je(zt,n),Je(qt,r)}function bd(e,n,r){var i=e.stateNode;if(n=n.childContextTypes,typeof i.getChildContext!="function")return r;i=i.getChildContext();for(var l in i)if(!(l in n))throw Error(a(108,xe(e)||"Unknown",l));return F({},r,i)}function di(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||pr,Ar=zt.current,Je(zt,e),Je(qt,qt.current),!0}function wd(e,n,r){var i=e.stateNode;if(!i)throw Error(a(169));r?(e=bd(e,n,Ar),i.__reactInternalMemoizedMergedChildContext=e,nt(qt),nt(zt),Je(zt,e)):nt(qt),Je(qt,r)}var Gn=null,fi=!1,fl=!1;function Sd(e){Gn===null?Gn=[e]:Gn.push(e)}function Zm(e){fi=!0,Sd(e)}function hr(){if(!fl&&Gn!==null){fl=!0;var e=0,n=We;try{var r=Gn;for(We=1;e<r.length;e++){var i=r[e];do i=i(!0);while(i!==null)}Gn=null,fi=!1}catch(l){throw Gn!==null&&(Gn=Gn.slice(e+1)),Oo(z,hr),l}finally{We=n,fl=!1}}return null}var lo=[],co=0,pi=null,hi=0,fn=[],pn=0,Lr=null,qn=1,Kn="";function Pr(e,n){lo[co++]=hi,lo[co++]=pi,pi=e,hi=n}function kd(e,n,r){fn[pn++]=qn,fn[pn++]=Kn,fn[pn++]=Lr,Lr=e;var i=qn;e=Kn;var l=32-St(i)-1;i&=~(1<<l),r+=1;var u=32-St(n)+l;if(30<u){var f=l-l%5;u=(i&(1<<f)-1).toString(32),i>>=f,l-=f,qn=1<<32-St(n)+l|r<<l|i,Kn=u+e}else qn=1<<u|r<<l|i,Kn=e}function pl(e){e.return!==null&&(Pr(e,1),kd(e,1,0))}function hl(e){for(;e===pi;)pi=lo[--co],lo[co]=null,hi=lo[--co],lo[co]=null;for(;e===Lr;)Lr=fn[--pn],fn[pn]=null,Kn=fn[--pn],fn[pn]=null,qn=fn[--pn],fn[pn]=null}var sn=null,an=null,ot=!1,jn=null;function jd(e,n){var r=xn(5,null,null,0);r.elementType="DELETED",r.stateNode=n,r.return=e,n=e.deletions,n===null?(e.deletions=[r],e.flags|=16):n.push(r)}function Cd(e,n){switch(e.tag){case 5:var r=e.type;return n=n.nodeType!==1||r.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,sn=e,an=dr(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,sn=e,an=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(r=Lr!==null?{id:qn,overflow:Kn}:null,e.memoizedState={dehydrated:n,treeContext:r,retryLane:1073741824},r=xn(18,null,null,0),r.stateNode=n,r.return=e,e.child=r,sn=e,an=null,!0):!1;default:return!1}}function ml(e){return(e.mode&1)!==0&&(e.flags&128)===0}function gl(e){if(ot){var n=an;if(n){var r=n;if(!Cd(e,n)){if(ml(e))throw Error(a(418));n=dr(r.nextSibling);var i=sn;n&&Cd(e,n)?jd(i,r):(e.flags=e.flags&-4097|2,ot=!1,sn=e)}}else{if(ml(e))throw Error(a(418));e.flags=e.flags&-4097|2,ot=!1,sn=e}}}function Ed(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;sn=e}function mi(e){if(e!==sn)return!1;if(!ot)return Ed(e),ot=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!al(e.type,e.memoizedProps)),n&&(n=an)){if(ml(e))throw Nd(),Error(a(418));for(;n;)jd(e,n),n=dr(n.nextSibling)}if(Ed(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(n===0){an=dr(e.nextSibling);break e}n--}else r!=="$"&&r!=="$!"&&r!=="$?"||n++}e=e.nextSibling}an=null}}else an=sn?dr(e.stateNode.nextSibling):null;return!0}function Nd(){for(var e=an;e;)e=dr(e.nextSibling)}function uo(){an=sn=null,ot=!1}function xl(e){jn===null?jn=[e]:jn.push(e)}var eg=je.ReactCurrentBatchConfig;function os(e,n,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(a(309));var i=r.stateNode}if(!i)throw Error(a(147,e));var l=i,u=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(f){var h=l.refs;f===null?delete h[u]:h[u]=f},n._stringRef=u,n)}if(typeof e!="string")throw Error(a(284));if(!r._owner)throw Error(a(290,e))}return e}function gi(e,n){throw e=Object.prototype.toString.call(n),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function _d(e){var n=e._init;return n(e._payload)}function Id(e){function n(S,b){if(e){var k=S.deletions;k===null?(S.deletions=[b],S.flags|=16):k.push(b)}}function r(S,b){if(!e)return null;for(;b!==null;)n(S,b),b=b.sibling;return null}function i(S,b){for(S=new Map;b!==null;)b.key!==null?S.set(b.key,b):S.set(b.index,b),b=b.sibling;return S}function l(S,b){return S=Sr(S,b),S.index=0,S.sibling=null,S}function u(S,b,k){return S.index=k,e?(k=S.alternate,k!==null?(k=k.index,k<b?(S.flags|=2,b):k):(S.flags|=2,b)):(S.flags|=1048576,b)}function f(S){return e&&S.alternate===null&&(S.flags|=2),S}function h(S,b,k,q){return b===null||b.tag!==6?(b=lc(k,S.mode,q),b.return=S,b):(b=l(b,k),b.return=S,b)}function x(S,b,k,q){var fe=k.type;return fe===K?H(S,b,k.props.children,q,k.key):b!==null&&(b.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===ge&&_d(fe)===b.type)?(q=l(b,k.props),q.ref=os(S,b,k),q.return=S,q):(q=Di(k.type,k.key,k.props,null,S.mode,q),q.ref=os(S,b,k),q.return=S,q)}function N(S,b,k,q){return b===null||b.tag!==4||b.stateNode.containerInfo!==k.containerInfo||b.stateNode.implementation!==k.implementation?(b=cc(k,S.mode,q),b.return=S,b):(b=l(b,k.children||[]),b.return=S,b)}function H(S,b,k,q,fe){return b===null||b.tag!==7?(b=Hr(k,S.mode,q,fe),b.return=S,b):(b=l(b,k),b.return=S,b)}function W(S,b,k){if(typeof b=="string"&&b!==""||typeof b=="number")return b=lc(""+b,S.mode,k),b.return=S,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case pe:return k=Di(b.type,b.key,b.props,null,S.mode,k),k.ref=os(S,null,b),k.return=S,k;case Ne:return b=cc(b,S.mode,k),b.return=S,b;case ge:var q=b._init;return W(S,q(b._payload),k)}if(tn(b)||T(b))return b=Hr(b,S.mode,k,null),b.return=S,b;gi(S,b)}return null}function D(S,b,k,q){var fe=b!==null?b.key:null;if(typeof k=="string"&&k!==""||typeof k=="number")return fe!==null?null:h(S,b,""+k,q);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case pe:return k.key===fe?x(S,b,k,q):null;case Ne:return k.key===fe?N(S,b,k,q):null;case ge:return fe=k._init,D(S,b,fe(k._payload),q)}if(tn(k)||T(k))return fe!==null?null:H(S,b,k,q,null);gi(S,k)}return null}function te(S,b,k,q,fe){if(typeof q=="string"&&q!==""||typeof q=="number")return S=S.get(k)||null,h(b,S,""+q,fe);if(typeof q=="object"&&q!==null){switch(q.$$typeof){case pe:return S=S.get(q.key===null?k:q.key)||null,x(b,S,q,fe);case Ne:return S=S.get(q.key===null?k:q.key)||null,N(b,S,q,fe);case ge:var Se=q._init;return te(S,b,k,Se(q._payload),fe)}if(tn(q)||T(q))return S=S.get(k)||null,H(b,S,q,fe,null);gi(b,q)}return null}function ae(S,b,k,q){for(var fe=null,Se=null,ke=b,Ee=b=0,$t=null;ke!==null&&Ee<k.length;Ee++){ke.index>Ee?($t=ke,ke=null):$t=ke.sibling;var Ue=D(S,ke,k[Ee],q);if(Ue===null){ke===null&&(ke=$t);break}e&&ke&&Ue.alternate===null&&n(S,ke),b=u(Ue,b,Ee),Se===null?fe=Ue:Se.sibling=Ue,Se=Ue,ke=$t}if(Ee===k.length)return r(S,ke),ot&&Pr(S,Ee),fe;if(ke===null){for(;Ee<k.length;Ee++)ke=W(S,k[Ee],q),ke!==null&&(b=u(ke,b,Ee),Se===null?fe=ke:Se.sibling=ke,Se=ke);return ot&&Pr(S,Ee),fe}for(ke=i(S,ke);Ee<k.length;Ee++)$t=te(ke,S,Ee,k[Ee],q),$t!==null&&(e&&$t.alternate!==null&&ke.delete($t.key===null?Ee:$t.key),b=u($t,b,Ee),Se===null?fe=$t:Se.sibling=$t,Se=$t);return e&&ke.forEach(function(kr){return n(S,kr)}),ot&&Pr(S,Ee),fe}function ue(S,b,k,q){var fe=T(k);if(typeof fe!="function")throw Error(a(150));if(k=fe.call(k),k==null)throw Error(a(151));for(var Se=fe=null,ke=b,Ee=b=0,$t=null,Ue=k.next();ke!==null&&!Ue.done;Ee++,Ue=k.next()){ke.index>Ee?($t=ke,ke=null):$t=ke.sibling;var kr=D(S,ke,Ue.value,q);if(kr===null){ke===null&&(ke=$t);break}e&&ke&&kr.alternate===null&&n(S,ke),b=u(kr,b,Ee),Se===null?fe=kr:Se.sibling=kr,Se=kr,ke=$t}if(Ue.done)return r(S,ke),ot&&Pr(S,Ee),fe;if(ke===null){for(;!Ue.done;Ee++,Ue=k.next())Ue=W(S,Ue.value,q),Ue!==null&&(b=u(Ue,b,Ee),Se===null?fe=Ue:Se.sibling=Ue,Se=Ue);return ot&&Pr(S,Ee),fe}for(ke=i(S,ke);!Ue.done;Ee++,Ue=k.next())Ue=te(ke,S,Ee,Ue.value,q),Ue!==null&&(e&&Ue.alternate!==null&&ke.delete(Ue.key===null?Ee:Ue.key),b=u(Ue,b,Ee),Se===null?fe=Ue:Se.sibling=Ue,Se=Ue);return e&&ke.forEach(function(Ag){return n(S,Ag)}),ot&&Pr(S,Ee),fe}function ft(S,b,k,q){if(typeof k=="object"&&k!==null&&k.type===K&&k.key===null&&(k=k.props.children),typeof k=="object"&&k!==null){switch(k.$$typeof){case pe:e:{for(var fe=k.key,Se=b;Se!==null;){if(Se.key===fe){if(fe=k.type,fe===K){if(Se.tag===7){r(S,Se.sibling),b=l(Se,k.props.children),b.return=S,S=b;break e}}else if(Se.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===ge&&_d(fe)===Se.type){r(S,Se.sibling),b=l(Se,k.props),b.ref=os(S,Se,k),b.return=S,S=b;break e}r(S,Se);break}else n(S,Se);Se=Se.sibling}k.type===K?(b=Hr(k.props.children,S.mode,q,k.key),b.return=S,S=b):(q=Di(k.type,k.key,k.props,null,S.mode,q),q.ref=os(S,b,k),q.return=S,S=q)}return f(S);case Ne:e:{for(Se=k.key;b!==null;){if(b.key===Se)if(b.tag===4&&b.stateNode.containerInfo===k.containerInfo&&b.stateNode.implementation===k.implementation){r(S,b.sibling),b=l(b,k.children||[]),b.return=S,S=b;break e}else{r(S,b);break}else n(S,b);b=b.sibling}b=cc(k,S.mode,q),b.return=S,S=b}return f(S);case ge:return Se=k._init,ft(S,b,Se(k._payload),q)}if(tn(k))return ae(S,b,k,q);if(T(k))return ue(S,b,k,q);gi(S,k)}return typeof k=="string"&&k!==""||typeof k=="number"?(k=""+k,b!==null&&b.tag===6?(r(S,b.sibling),b=l(b,k),b.return=S,S=b):(r(S,b),b=lc(k,S.mode,q),b.return=S,S=b),f(S)):r(S,b)}return ft}var fo=Id(!0),$d=Id(!1),xi=fr(null),yi=null,po=null,yl=null;function vl(){yl=po=yi=null}function bl(e){var n=xi.current;nt(xi),e._currentValue=n}function wl(e,n,r){for(;e!==null;){var i=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,i!==null&&(i.childLanes|=n)):i!==null&&(i.childLanes&n)!==n&&(i.childLanes|=n),e===r)break;e=e.return}}function ho(e,n){yi=e,yl=po=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(Yt=!0),e.firstContext=null)}function hn(e){var n=e._currentValue;if(yl!==e)if(e={context:e,memoizedValue:n,next:null},po===null){if(yi===null)throw Error(a(308));po=e,yi.dependencies={lanes:0,firstContext:e}}else po=po.next=e;return n}var Or=null;function Sl(e){Or===null?Or=[e]:Or.push(e)}function Td(e,n,r,i){var l=n.interleaved;return l===null?(r.next=r,Sl(n)):(r.next=l.next,l.next=r),n.interleaved=r,Yn(e,i)}function Yn(e,n){e.lanes|=n;var r=e.alternate;for(r!==null&&(r.lanes|=n),r=e,e=e.return;e!==null;)e.childLanes|=n,r=e.alternate,r!==null&&(r.childLanes|=n),r=e,e=e.return;return r.tag===3?r.stateNode:null}var mr=!1;function kl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Rd(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Qn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function gr(e,n,r){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(De&2)!==0){var l=i.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),i.pending=n,Yn(e,r)}return l=i.interleaved,l===null?(n.next=n,Sl(i)):(n.next=l.next,l.next=n),i.interleaved=n,Yn(e,r)}function vi(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194240)!==0)){var i=n.lanes;i&=e.pendingLanes,r|=i,n.lanes=r,Ma(e,r)}}function Ad(e,n){var r=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,r===i)){var l=null,u=null;if(r=r.firstBaseUpdate,r!==null){do{var f={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};u===null?l=u=f:u=u.next=f,r=r.next}while(r!==null);u===null?l=u=n:u=u.next=n}else l=u=n;r={baseState:i.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:i.shared,effects:i.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}function bi(e,n,r,i){var l=e.updateQueue;mr=!1;var u=l.firstBaseUpdate,f=l.lastBaseUpdate,h=l.shared.pending;if(h!==null){l.shared.pending=null;var x=h,N=x.next;x.next=null,f===null?u=N:f.next=N,f=x;var H=e.alternate;H!==null&&(H=H.updateQueue,h=H.lastBaseUpdate,h!==f&&(h===null?H.firstBaseUpdate=N:h.next=N,H.lastBaseUpdate=x))}if(u!==null){var W=l.baseState;f=0,H=N=x=null,h=u;do{var D=h.lane,te=h.eventTime;if((i&D)===D){H!==null&&(H=H.next={eventTime:te,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,next:null});e:{var ae=e,ue=h;switch(D=n,te=r,ue.tag){case 1:if(ae=ue.payload,typeof ae=="function"){W=ae.call(te,W,D);break e}W=ae;break e;case 3:ae.flags=ae.flags&-65537|128;case 0:if(ae=ue.payload,D=typeof ae=="function"?ae.call(te,W,D):ae,D==null)break e;W=F({},W,D);break e;case 2:mr=!0}}h.callback!==null&&h.lane!==0&&(e.flags|=64,D=l.effects,D===null?l.effects=[h]:D.push(h))}else te={eventTime:te,lane:D,tag:h.tag,payload:h.payload,callback:h.callback,next:null},H===null?(N=H=te,x=W):H=H.next=te,f|=D;if(h=h.next,h===null){if(h=l.shared.pending,h===null)break;D=h,h=D.next,D.next=null,l.lastBaseUpdate=D,l.shared.pending=null}}while(!0);if(H===null&&(x=W),l.baseState=x,l.firstBaseUpdate=N,l.lastBaseUpdate=H,n=l.shared.interleaved,n!==null){l=n;do f|=l.lane,l=l.next;while(l!==n)}else u===null&&(l.shared.lanes=0);Fr|=f,e.lanes=f,e.memoizedState=W}}function Ld(e,n,r){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var i=e[n],l=i.callback;if(l!==null){if(i.callback=null,i=r,typeof l!="function")throw Error(a(191,l));l.call(i)}}}var ss={},Pn=fr(ss),is=fr(ss),as=fr(ss);function Mr(e){if(e===ss)throw Error(a(174));return e}function jl(e,n){switch(Je(as,n),Je(is,e),Je(Pn,ss),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Nt(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Nt(n,e)}nt(Pn),Je(Pn,n)}function mo(){nt(Pn),nt(is),nt(as)}function Pd(e){Mr(as.current);var n=Mr(Pn.current),r=Nt(n,e.type);n!==r&&(Je(is,e),Je(Pn,r))}function Cl(e){is.current===e&&(nt(Pn),nt(is))}var it=fr(0);function wi(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var El=[];function Nl(){for(var e=0;e<El.length;e++)El[e]._workInProgressVersionPrimary=null;El.length=0}var Si=je.ReactCurrentDispatcher,_l=je.ReactCurrentBatchConfig,zr=0,at=null,kt=null,_t=null,ki=!1,ls=!1,cs=0,tg=0;function Ft(){throw Error(a(321))}function Il(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!kn(e[r],n[r]))return!1;return!0}function $l(e,n,r,i,l,u){if(zr=u,at=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Si.current=e===null||e.memoizedState===null?sg:ig,e=r(i,l),ls){u=0;do{if(ls=!1,cs=0,25<=u)throw Error(a(301));u+=1,_t=kt=null,n.updateQueue=null,Si.current=ag,e=r(i,l)}while(ls)}if(Si.current=Ei,n=kt!==null&&kt.next!==null,zr=0,_t=kt=at=null,ki=!1,n)throw Error(a(300));return e}function Tl(){var e=cs!==0;return cs=0,e}function On(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _t===null?at.memoizedState=_t=e:_t=_t.next=e,_t}function mn(){if(kt===null){var e=at.alternate;e=e!==null?e.memoizedState:null}else e=kt.next;var n=_t===null?at.memoizedState:_t.next;if(n!==null)_t=n,kt=e;else{if(e===null)throw Error(a(310));kt=e,e={memoizedState:kt.memoizedState,baseState:kt.baseState,baseQueue:kt.baseQueue,queue:kt.queue,next:null},_t===null?at.memoizedState=_t=e:_t=_t.next=e}return _t}function us(e,n){return typeof n=="function"?n(e):n}function Rl(e){var n=mn(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var i=kt,l=i.baseQueue,u=r.pending;if(u!==null){if(l!==null){var f=l.next;l.next=u.next,u.next=f}i.baseQueue=l=u,r.pending=null}if(l!==null){u=l.next,i=i.baseState;var h=f=null,x=null,N=u;do{var H=N.lane;if((zr&H)===H)x!==null&&(x=x.next={lane:0,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null}),i=N.hasEagerState?N.eagerState:e(i,N.action);else{var W={lane:H,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null};x===null?(h=x=W,f=i):x=x.next=W,at.lanes|=H,Fr|=H}N=N.next}while(N!==null&&N!==u);x===null?f=i:x.next=h,kn(i,n.memoizedState)||(Yt=!0),n.memoizedState=i,n.baseState=f,n.baseQueue=x,r.lastRenderedState=i}if(e=r.interleaved,e!==null){l=e;do u=l.lane,at.lanes|=u,Fr|=u,l=l.next;while(l!==e)}else l===null&&(r.lanes=0);return[n.memoizedState,r.dispatch]}function Al(e){var n=mn(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var i=r.dispatch,l=r.pending,u=n.memoizedState;if(l!==null){r.pending=null;var f=l=l.next;do u=e(u,f.action),f=f.next;while(f!==l);kn(u,n.memoizedState)||(Yt=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),r.lastRenderedState=u}return[u,i]}function Od(){}function Md(e,n){var r=at,i=mn(),l=n(),u=!kn(i.memoizedState,l);if(u&&(i.memoizedState=l,Yt=!0),i=i.queue,Ll(Dd.bind(null,r,i,e),[e]),i.getSnapshot!==n||u||_t!==null&&_t.memoizedState.tag&1){if(r.flags|=2048,ds(9,Fd.bind(null,r,i,l,n),void 0,null),It===null)throw Error(a(349));(zr&30)!==0||zd(r,n,l)}return l}function zd(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=at.updateQueue,n===null?(n={lastEffect:null,stores:null},at.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function Fd(e,n,r,i){n.value=r,n.getSnapshot=i,Bd(n)&&Ud(e)}function Dd(e,n,r){return r(function(){Bd(n)&&Ud(e)})}function Bd(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!kn(e,r)}catch{return!0}}function Ud(e){var n=Yn(e,1);n!==null&&_n(n,e,1,-1)}function Hd(e){var n=On();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:e},n.queue=e,e=e.dispatch=og.bind(null,at,e),[n.memoizedState,e]}function ds(e,n,r,i){return e={tag:e,create:n,destroy:r,deps:i,next:null},n=at.updateQueue,n===null?(n={lastEffect:null,stores:null},at.updateQueue=n,n.lastEffect=e.next=e):(r=n.lastEffect,r===null?n.lastEffect=e.next=e:(i=r.next,r.next=e,e.next=i,n.lastEffect=e)),e}function Vd(){return mn().memoizedState}function ji(e,n,r,i){var l=On();at.flags|=e,l.memoizedState=ds(1|n,r,void 0,i===void 0?null:i)}function Ci(e,n,r,i){var l=mn();i=i===void 0?null:i;var u=void 0;if(kt!==null){var f=kt.memoizedState;if(u=f.destroy,i!==null&&Il(i,f.deps)){l.memoizedState=ds(n,r,u,i);return}}at.flags|=e,l.memoizedState=ds(1|n,r,u,i)}function Wd(e,n){return ji(8390656,8,e,n)}function Ll(e,n){return Ci(2048,8,e,n)}function Gd(e,n){return Ci(4,2,e,n)}function qd(e,n){return Ci(4,4,e,n)}function Kd(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Yd(e,n,r){return r=r!=null?r.concat([e]):null,Ci(4,4,Kd.bind(null,n,e),r)}function Pl(){}function Qd(e,n){var r=mn();n=n===void 0?null:n;var i=r.memoizedState;return i!==null&&n!==null&&Il(n,i[1])?i[0]:(r.memoizedState=[e,n],e)}function Xd(e,n){var r=mn();n=n===void 0?null:n;var i=r.memoizedState;return i!==null&&n!==null&&Il(n,i[1])?i[0]:(e=e(),r.memoizedState=[e,n],e)}function Jd(e,n,r){return(zr&21)===0?(e.baseState&&(e.baseState=!1,Yt=!0),e.memoizedState=r):(kn(r,n)||(r=_u(),at.lanes|=r,Fr|=r,e.baseState=!0),n)}function ng(e,n){var r=We;We=r!==0&&4>r?r:4,e(!0);var i=_l.transition;_l.transition={};try{e(!1),n()}finally{We=r,_l.transition=i}}function Zd(){return mn().memoizedState}function rg(e,n,r){var i=br(e);if(r={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null},ef(e))tf(n,r);else if(r=Td(e,n,r,i),r!==null){var l=Wt();_n(r,e,i,l),nf(r,n,i)}}function og(e,n,r){var i=br(e),l={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null};if(ef(e))tf(n,l);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var f=n.lastRenderedState,h=u(f,r);if(l.hasEagerState=!0,l.eagerState=h,kn(h,f)){var x=n.interleaved;x===null?(l.next=l,Sl(n)):(l.next=x.next,x.next=l),n.interleaved=l;return}}catch{}finally{}r=Td(e,n,l,i),r!==null&&(l=Wt(),_n(r,e,i,l),nf(r,n,i))}}function ef(e){var n=e.alternate;return e===at||n!==null&&n===at}function tf(e,n){ls=ki=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function nf(e,n,r){if((r&4194240)!==0){var i=n.lanes;i&=e.pendingLanes,r|=i,n.lanes=r,Ma(e,r)}}var Ei={readContext:hn,useCallback:Ft,useContext:Ft,useEffect:Ft,useImperativeHandle:Ft,useInsertionEffect:Ft,useLayoutEffect:Ft,useMemo:Ft,useReducer:Ft,useRef:Ft,useState:Ft,useDebugValue:Ft,useDeferredValue:Ft,useTransition:Ft,useMutableSource:Ft,useSyncExternalStore:Ft,useId:Ft,unstable_isNewReconciler:!1},sg={readContext:hn,useCallback:function(e,n){return On().memoizedState=[e,n===void 0?null:n],e},useContext:hn,useEffect:Wd,useImperativeHandle:function(e,n,r){return r=r!=null?r.concat([e]):null,ji(4194308,4,Kd.bind(null,n,e),r)},useLayoutEffect:function(e,n){return ji(4194308,4,e,n)},useInsertionEffect:function(e,n){return ji(4,2,e,n)},useMemo:function(e,n){var r=On();return n=n===void 0?null:n,e=e(),r.memoizedState=[e,n],e},useReducer:function(e,n,r){var i=On();return n=r!==void 0?r(n):n,i.memoizedState=i.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},i.queue=e,e=e.dispatch=rg.bind(null,at,e),[i.memoizedState,e]},useRef:function(e){var n=On();return e={current:e},n.memoizedState=e},useState:Hd,useDebugValue:Pl,useDeferredValue:function(e){return On().memoizedState=e},useTransition:function(){var e=Hd(!1),n=e[0];return e=ng.bind(null,e[1]),On().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,r){var i=at,l=On();if(ot){if(r===void 0)throw Error(a(407));r=r()}else{if(r=n(),It===null)throw Error(a(349));(zr&30)!==0||zd(i,n,r)}l.memoizedState=r;var u={value:r,getSnapshot:n};return l.queue=u,Wd(Dd.bind(null,i,u,e),[e]),i.flags|=2048,ds(9,Fd.bind(null,i,u,r,n),void 0,null),r},useId:function(){var e=On(),n=It.identifierPrefix;if(ot){var r=Kn,i=qn;r=(i&~(1<<32-St(i)-1)).toString(32)+r,n=":"+n+"R"+r,r=cs++,0<r&&(n+="H"+r.toString(32)),n+=":"}else r=tg++,n=":"+n+"r"+r.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},ig={readContext:hn,useCallback:Qd,useContext:hn,useEffect:Ll,useImperativeHandle:Yd,useInsertionEffect:Gd,useLayoutEffect:qd,useMemo:Xd,useReducer:Rl,useRef:Vd,useState:function(){return Rl(us)},useDebugValue:Pl,useDeferredValue:function(e){var n=mn();return Jd(n,kt.memoizedState,e)},useTransition:function(){var e=Rl(us)[0],n=mn().memoizedState;return[e,n]},useMutableSource:Od,useSyncExternalStore:Md,useId:Zd,unstable_isNewReconciler:!1},ag={readContext:hn,useCallback:Qd,useContext:hn,useEffect:Ll,useImperativeHandle:Yd,useInsertionEffect:Gd,useLayoutEffect:qd,useMemo:Xd,useReducer:Al,useRef:Vd,useState:function(){return Al(us)},useDebugValue:Pl,useDeferredValue:function(e){var n=mn();return kt===null?n.memoizedState=e:Jd(n,kt.memoizedState,e)},useTransition:function(){var e=Al(us)[0],n=mn().memoizedState;return[e,n]},useMutableSource:Od,useSyncExternalStore:Md,useId:Zd,unstable_isNewReconciler:!1};function Cn(e,n){if(e&&e.defaultProps){n=F({},n),e=e.defaultProps;for(var r in e)n[r]===void 0&&(n[r]=e[r]);return n}return n}function Ol(e,n,r,i){n=e.memoizedState,r=r(i,n),r=r==null?n:F({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Ni={isMounted:function(e){return(e=e._reactInternals)?dn(e)===e:!1},enqueueSetState:function(e,n,r){e=e._reactInternals;var i=Wt(),l=br(e),u=Qn(i,l);u.payload=n,r!=null&&(u.callback=r),n=gr(e,u,l),n!==null&&(_n(n,e,l,i),vi(n,e,l))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var i=Wt(),l=br(e),u=Qn(i,l);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=gr(e,u,l),n!==null&&(_n(n,e,l,i),vi(n,e,l))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=Wt(),i=br(e),l=Qn(r,i);l.tag=2,n!=null&&(l.callback=n),n=gr(e,l,i),n!==null&&(_n(n,e,i,r),vi(n,e,i))}};function rf(e,n,r,i,l,u,f){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,u,f):n.prototype&&n.prototype.isPureReactComponent?!Xo(r,i)||!Xo(l,u):!0}function of(e,n,r){var i=!1,l=pr,u=n.contextType;return typeof u=="object"&&u!==null?u=hn(u):(l=Kt(n)?Ar:zt.current,i=n.contextTypes,u=(i=i!=null)?ao(e,l):pr),n=new n(r,u),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ni,e.stateNode=n,n._reactInternals=e,i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=u),n}function sf(e,n,r,i){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,i),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,i),n.state!==e&&Ni.enqueueReplaceState(n,n.state,null)}function Ml(e,n,r,i){var l=e.stateNode;l.props=r,l.state=e.memoizedState,l.refs={},kl(e);var u=n.contextType;typeof u=="object"&&u!==null?l.context=hn(u):(u=Kt(n)?Ar:zt.current,l.context=ao(e,u)),l.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Ol(e,n,u,r),l.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(n=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),n!==l.state&&Ni.enqueueReplaceState(l,l.state,null),bi(e,r,l,i),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function go(e,n){try{var r="",i=n;do r+=he(i),i=i.return;while(i);var l=r}catch(u){l=`
Error generating stack: `+u.message+`
`+u.stack}return{value:e,source:n,stack:l,digest:null}}function zl(e,n,r){return{value:e,source:null,stack:r??null,digest:n??null}}function Fl(e,n){try{console.error(n.value)}catch(r){setTimeout(function(){throw r})}}var lg=typeof WeakMap=="function"?WeakMap:Map;function af(e,n,r){r=Qn(-1,r),r.tag=3,r.payload={element:null};var i=n.value;return r.callback=function(){Li||(Li=!0,ec=i),Fl(e,n)},r}function lf(e,n,r){r=Qn(-1,r),r.tag=3;var i=e.type.getDerivedStateFromError;if(typeof i=="function"){var l=n.value;r.payload=function(){return i(l)},r.callback=function(){Fl(e,n)}}var u=e.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(r.callback=function(){Fl(e,n),typeof i!="function"&&(yr===null?yr=new Set([this]):yr.add(this));var f=n.stack;this.componentDidCatch(n.value,{componentStack:f!==null?f:""})}),r}function cf(e,n,r){var i=e.pingCache;if(i===null){i=e.pingCache=new lg;var l=new Set;i.set(n,l)}else l=i.get(n),l===void 0&&(l=new Set,i.set(n,l));l.has(r)||(l.add(r),e=Sg.bind(null,e,n,r),n.then(e,e))}function uf(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function df(e,n,r,i,l){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(n=Qn(-1,1),n.tag=2,gr(r,n,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var cg=je.ReactCurrentOwner,Yt=!1;function Vt(e,n,r,i){n.child=e===null?$d(n,null,r,i):fo(n,e.child,r,i)}function ff(e,n,r,i,l){r=r.render;var u=n.ref;return ho(n,l),i=$l(e,n,r,i,u,l),r=Tl(),e!==null&&!Yt?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,Xn(e,n,l)):(ot&&r&&pl(n),n.flags|=1,Vt(e,n,i,l),n.child)}function pf(e,n,r,i,l){if(e===null){var u=r.type;return typeof u=="function"&&!ac(u)&&u.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(n.tag=15,n.type=u,hf(e,n,u,i,l)):(e=Di(r.type,null,i,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,(e.lanes&l)===0){var f=u.memoizedProps;if(r=r.compare,r=r!==null?r:Xo,r(f,i)&&e.ref===n.ref)return Xn(e,n,l)}return n.flags|=1,e=Sr(u,i),e.ref=n.ref,e.return=n,n.child=e}function hf(e,n,r,i,l){if(e!==null){var u=e.memoizedProps;if(Xo(u,i)&&e.ref===n.ref)if(Yt=!1,n.pendingProps=i=u,(e.lanes&l)!==0)(e.flags&131072)!==0&&(Yt=!0);else return n.lanes=e.lanes,Xn(e,n,l)}return Dl(e,n,r,i,l)}function mf(e,n,r){var i=n.pendingProps,l=i.children,u=e!==null?e.memoizedState:null;if(i.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},Je(yo,ln),ln|=r;else{if((r&1073741824)===0)return e=u!==null?u.baseLanes|r:r,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,Je(yo,ln),ln|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=u!==null?u.baseLanes:r,Je(yo,ln),ln|=i}else u!==null?(i=u.baseLanes|r,n.memoizedState=null):i=r,Je(yo,ln),ln|=i;return Vt(e,n,l,r),n.child}function gf(e,n){var r=n.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(n.flags|=512,n.flags|=2097152)}function Dl(e,n,r,i,l){var u=Kt(r)?Ar:zt.current;return u=ao(n,u),ho(n,l),r=$l(e,n,r,i,u,l),i=Tl(),e!==null&&!Yt?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,Xn(e,n,l)):(ot&&i&&pl(n),n.flags|=1,Vt(e,n,r,l),n.child)}function xf(e,n,r,i,l){if(Kt(r)){var u=!0;di(n)}else u=!1;if(ho(n,l),n.stateNode===null)Ii(e,n),of(n,r,i),Ml(n,r,i,l),i=!0;else if(e===null){var f=n.stateNode,h=n.memoizedProps;f.props=h;var x=f.context,N=r.contextType;typeof N=="object"&&N!==null?N=hn(N):(N=Kt(r)?Ar:zt.current,N=ao(n,N));var H=r.getDerivedStateFromProps,W=typeof H=="function"||typeof f.getSnapshotBeforeUpdate=="function";W||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(h!==i||x!==N)&&sf(n,f,i,N),mr=!1;var D=n.memoizedState;f.state=D,bi(n,i,f,l),x=n.memoizedState,h!==i||D!==x||qt.current||mr?(typeof H=="function"&&(Ol(n,r,H,i),x=n.memoizedState),(h=mr||rf(n,r,h,i,D,x,N))?(W||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=i,n.memoizedState=x),f.props=i,f.state=x,f.context=N,i=h):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),i=!1)}else{f=n.stateNode,Rd(e,n),h=n.memoizedProps,N=n.type===n.elementType?h:Cn(n.type,h),f.props=N,W=n.pendingProps,D=f.context,x=r.contextType,typeof x=="object"&&x!==null?x=hn(x):(x=Kt(r)?Ar:zt.current,x=ao(n,x));var te=r.getDerivedStateFromProps;(H=typeof te=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(h!==W||D!==x)&&sf(n,f,i,x),mr=!1,D=n.memoizedState,f.state=D,bi(n,i,f,l);var ae=n.memoizedState;h!==W||D!==ae||qt.current||mr?(typeof te=="function"&&(Ol(n,r,te,i),ae=n.memoizedState),(N=mr||rf(n,r,N,i,D,ae,x)||!1)?(H||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(i,ae,x),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(i,ae,x)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||h===e.memoizedProps&&D===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&D===e.memoizedState||(n.flags|=1024),n.memoizedProps=i,n.memoizedState=ae),f.props=i,f.state=ae,f.context=x,i=N):(typeof f.componentDidUpdate!="function"||h===e.memoizedProps&&D===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||h===e.memoizedProps&&D===e.memoizedState||(n.flags|=1024),i=!1)}return Bl(e,n,r,i,u,l)}function Bl(e,n,r,i,l,u){gf(e,n);var f=(n.flags&128)!==0;if(!i&&!f)return l&&wd(n,r,!1),Xn(e,n,u);i=n.stateNode,cg.current=n;var h=f&&typeof r.getDerivedStateFromError!="function"?null:i.render();return n.flags|=1,e!==null&&f?(n.child=fo(n,e.child,null,u),n.child=fo(n,null,h,u)):Vt(e,n,h,u),n.memoizedState=i.state,l&&wd(n,r,!0),n.child}function yf(e){var n=e.stateNode;n.pendingContext?vd(e,n.pendingContext,n.pendingContext!==n.context):n.context&&vd(e,n.context,!1),jl(e,n.containerInfo)}function vf(e,n,r,i,l){return uo(),xl(l),n.flags|=256,Vt(e,n,r,i),n.child}var Ul={dehydrated:null,treeContext:null,retryLane:0};function Hl(e){return{baseLanes:e,cachePool:null,transitions:null}}function bf(e,n,r){var i=n.pendingProps,l=it.current,u=!1,f=(n.flags&128)!==0,h;if((h=f)||(h=e!==null&&e.memoizedState===null?!1:(l&2)!==0),h?(u=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),Je(it,l&1),e===null)return gl(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(f=i.children,e=i.fallback,u?(i=n.mode,u=n.child,f={mode:"hidden",children:f},(i&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=f):u=Bi(f,i,0,null),e=Hr(e,i,r,null),u.return=n,e.return=n,u.sibling=e,n.child=u,n.child.memoizedState=Hl(r),n.memoizedState=Ul,e):Vl(n,f));if(l=e.memoizedState,l!==null&&(h=l.dehydrated,h!==null))return ug(e,n,f,i,h,l,r);if(u){u=i.fallback,f=n.mode,l=e.child,h=l.sibling;var x={mode:"hidden",children:i.children};return(f&1)===0&&n.child!==l?(i=n.child,i.childLanes=0,i.pendingProps=x,n.deletions=null):(i=Sr(l,x),i.subtreeFlags=l.subtreeFlags&14680064),h!==null?u=Sr(h,u):(u=Hr(u,f,r,null),u.flags|=2),u.return=n,i.return=n,i.sibling=u,n.child=i,i=u,u=n.child,f=e.child.memoizedState,f=f===null?Hl(r):{baseLanes:f.baseLanes|r,cachePool:null,transitions:f.transitions},u.memoizedState=f,u.childLanes=e.childLanes&~r,n.memoizedState=Ul,i}return u=e.child,e=u.sibling,i=Sr(u,{mode:"visible",children:i.children}),(n.mode&1)===0&&(i.lanes=r),i.return=n,i.sibling=null,e!==null&&(r=n.deletions,r===null?(n.deletions=[e],n.flags|=16):r.push(e)),n.child=i,n.memoizedState=null,i}function Vl(e,n){return n=Bi({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function _i(e,n,r,i){return i!==null&&xl(i),fo(n,e.child,null,r),e=Vl(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function ug(e,n,r,i,l,u,f){if(r)return n.flags&256?(n.flags&=-257,i=zl(Error(a(422))),_i(e,n,f,i)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(u=i.fallback,l=n.mode,i=Bi({mode:"visible",children:i.children},l,0,null),u=Hr(u,l,f,null),u.flags|=2,i.return=n,u.return=n,i.sibling=u,n.child=i,(n.mode&1)!==0&&fo(n,e.child,null,f),n.child.memoizedState=Hl(f),n.memoizedState=Ul,u);if((n.mode&1)===0)return _i(e,n,f,null);if(l.data==="$!"){if(i=l.nextSibling&&l.nextSibling.dataset,i)var h=i.dgst;return i=h,u=Error(a(419)),i=zl(u,i,void 0),_i(e,n,f,i)}if(h=(f&e.childLanes)!==0,Yt||h){if(i=It,i!==null){switch(f&-f){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(i.suspendedLanes|f))!==0?0:l,l!==0&&l!==u.retryLane&&(u.retryLane=l,Yn(e,l),_n(i,e,l,-1))}return ic(),i=zl(Error(a(421))),_i(e,n,f,i)}return l.data==="$?"?(n.flags|=128,n.child=e.child,n=kg.bind(null,e),l._reactRetry=n,null):(e=u.treeContext,an=dr(l.nextSibling),sn=n,ot=!0,jn=null,e!==null&&(fn[pn++]=qn,fn[pn++]=Kn,fn[pn++]=Lr,qn=e.id,Kn=e.overflow,Lr=n),n=Vl(n,i.children),n.flags|=4096,n)}function wf(e,n,r){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n),wl(e.return,n,r)}function Wl(e,n,r,i,l){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:i,tail:r,tailMode:l}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=i,u.tail=r,u.tailMode=l)}function Sf(e,n,r){var i=n.pendingProps,l=i.revealOrder,u=i.tail;if(Vt(e,n,i.children,r),i=it.current,(i&2)!==0)i=i&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&wf(e,r,n);else if(e.tag===19)wf(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}if(Je(it,i),(n.mode&1)===0)n.memoizedState=null;else switch(l){case"forwards":for(r=n.child,l=null;r!==null;)e=r.alternate,e!==null&&wi(e)===null&&(l=r),r=r.sibling;r=l,r===null?(l=n.child,n.child=null):(l=r.sibling,r.sibling=null),Wl(n,!1,l,r,u);break;case"backwards":for(r=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&wi(e)===null){n.child=l;break}e=l.sibling,l.sibling=r,r=l,l=e}Wl(n,!0,r,null,u);break;case"together":Wl(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Ii(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Xn(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),Fr|=n.lanes,(r&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(a(153));if(n.child!==null){for(e=n.child,r=Sr(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=Sr(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function dg(e,n,r){switch(n.tag){case 3:yf(n),uo();break;case 5:Pd(n);break;case 1:Kt(n.type)&&di(n);break;case 4:jl(n,n.stateNode.containerInfo);break;case 10:var i=n.type._context,l=n.memoizedProps.value;Je(xi,i._currentValue),i._currentValue=l;break;case 13:if(i=n.memoizedState,i!==null)return i.dehydrated!==null?(Je(it,it.current&1),n.flags|=128,null):(r&n.child.childLanes)!==0?bf(e,n,r):(Je(it,it.current&1),e=Xn(e,n,r),e!==null?e.sibling:null);Je(it,it.current&1);break;case 19:if(i=(r&n.childLanes)!==0,(e.flags&128)!==0){if(i)return Sf(e,n,r);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Je(it,it.current),i)break;return null;case 22:case 23:return n.lanes=0,mf(e,n,r)}return Xn(e,n,r)}var kf,Gl,jf,Cf;kf=function(e,n){for(var r=n.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},Gl=function(){},jf=function(e,n,r,i){var l=e.memoizedProps;if(l!==i){e=n.stateNode,Mr(Pn.current);var u=null;switch(r){case"input":l=vt(e,l),i=vt(e,i),u=[];break;case"select":l=F({},l,{value:void 0}),i=F({},i,{value:void 0}),u=[];break;case"textarea":l=bn(e,l),i=bn(e,i),u=[];break;default:typeof l.onClick!="function"&&typeof i.onClick=="function"&&(e.onclick=li)}ye(r,i);var f;r=null;for(N in l)if(!i.hasOwnProperty(N)&&l.hasOwnProperty(N)&&l[N]!=null)if(N==="style"){var h=l[N];for(f in h)h.hasOwnProperty(f)&&(r||(r={}),r[f]="")}else N!=="dangerouslySetInnerHTML"&&N!=="children"&&N!=="suppressContentEditableWarning"&&N!=="suppressHydrationWarning"&&N!=="autoFocus"&&(d.hasOwnProperty(N)?u||(u=[]):(u=u||[]).push(N,null));for(N in i){var x=i[N];if(h=l!=null?l[N]:void 0,i.hasOwnProperty(N)&&x!==h&&(x!=null||h!=null))if(N==="style")if(h){for(f in h)!h.hasOwnProperty(f)||x&&x.hasOwnProperty(f)||(r||(r={}),r[f]="");for(f in x)x.hasOwnProperty(f)&&h[f]!==x[f]&&(r||(r={}),r[f]=x[f])}else r||(u||(u=[]),u.push(N,r)),r=x;else N==="dangerouslySetInnerHTML"?(x=x?x.__html:void 0,h=h?h.__html:void 0,x!=null&&h!==x&&(u=u||[]).push(N,x)):N==="children"?typeof x!="string"&&typeof x!="number"||(u=u||[]).push(N,""+x):N!=="suppressContentEditableWarning"&&N!=="suppressHydrationWarning"&&(d.hasOwnProperty(N)?(x!=null&&N==="onScroll"&&tt("scroll",e),u||h===x||(u=[])):(u=u||[]).push(N,x))}r&&(u=u||[]).push("style",r);var N=u;(n.updateQueue=N)&&(n.flags|=4)}},Cf=function(e,n,r,i){r!==i&&(n.flags|=4)};function fs(e,n){if(!ot)switch(e.tailMode){case"hidden":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var i=null;r!==null;)r.alternate!==null&&(i=r),r=r.sibling;i===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Dt(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,i=0;if(n)for(var l=e.child;l!==null;)r|=l.lanes|l.childLanes,i|=l.subtreeFlags&14680064,i|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)r|=l.lanes|l.childLanes,i|=l.subtreeFlags,i|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=i,e.childLanes=r,n}function fg(e,n,r){var i=n.pendingProps;switch(hl(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Dt(n),null;case 1:return Kt(n.type)&&ui(),Dt(n),null;case 3:return i=n.stateNode,mo(),nt(qt),nt(zt),Nl(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(mi(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,jn!==null&&(rc(jn),jn=null))),Gl(e,n),Dt(n),null;case 5:Cl(n);var l=Mr(as.current);if(r=n.type,e!==null&&n.stateNode!=null)jf(e,n,r,i,l),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!i){if(n.stateNode===null)throw Error(a(166));return Dt(n),null}if(e=Mr(Pn.current),mi(n)){i=n.stateNode,r=n.type;var u=n.memoizedProps;switch(i[Ln]=n,i[ns]=u,e=(n.mode&1)!==0,r){case"dialog":tt("cancel",i),tt("close",i);break;case"iframe":case"object":case"embed":tt("load",i);break;case"video":case"audio":for(l=0;l<Zo.length;l++)tt(Zo[l],i);break;case"source":tt("error",i);break;case"img":case"image":case"link":tt("error",i),tt("load",i);break;case"details":tt("toggle",i);break;case"input":Gt(i,u),tt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!u.multiple},tt("invalid",i);break;case"textarea":nn(i,u),tt("invalid",i)}ye(r,u),l=null;for(var f in u)if(u.hasOwnProperty(f)){var h=u[f];f==="children"?typeof h=="string"?i.textContent!==h&&(u.suppressHydrationWarning!==!0&&ai(i.textContent,h,e),l=["children",h]):typeof h=="number"&&i.textContent!==""+h&&(u.suppressHydrationWarning!==!0&&ai(i.textContent,h,e),l=["children",""+h]):d.hasOwnProperty(f)&&h!=null&&f==="onScroll"&&tt("scroll",i)}switch(r){case"input":Qe(i),Ot(i,u,!0);break;case"textarea":Qe(i),st(i);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(i.onclick=li)}i=l,n.updateQueue=i,i!==null&&(n.flags|=4)}else{f=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Et(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof i.is=="string"?e=f.createElement(r,{is:i.is}):(e=f.createElement(r),r==="select"&&(f=e,i.multiple?f.multiple=!0:i.size&&(f.size=i.size))):e=f.createElementNS(e,r),e[Ln]=n,e[ns]=i,kf(e,n,!1,!1),n.stateNode=e;e:{switch(f=ct(r,i),r){case"dialog":tt("cancel",e),tt("close",e),l=i;break;case"iframe":case"object":case"embed":tt("load",e),l=i;break;case"video":case"audio":for(l=0;l<Zo.length;l++)tt(Zo[l],e);l=i;break;case"source":tt("error",e),l=i;break;case"img":case"image":case"link":tt("error",e),tt("load",e),l=i;break;case"details":tt("toggle",e),l=i;break;case"input":Gt(e,i),l=vt(e,i),tt("invalid",e);break;case"option":l=i;break;case"select":e._wrapperState={wasMultiple:!!i.multiple},l=F({},i,{value:void 0}),tt("invalid",e);break;case"textarea":nn(e,i),l=bn(e,i),tt("invalid",e);break;default:l=i}ye(r,l),h=l;for(u in h)if(h.hasOwnProperty(u)){var x=h[u];u==="style"?Ke(e,x):u==="dangerouslySetInnerHTML"?(x=x?x.__html:void 0,x!=null&&nr(e,x)):u==="children"?typeof x=="string"?(r!=="textarea"||x!=="")&&bt(e,x):typeof x=="number"&&bt(e,""+x):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?x!=null&&u==="onScroll"&&tt("scroll",e):x!=null&&X(e,u,x,f))}switch(r){case"input":Qe(e),Ot(e,i,!1);break;case"textarea":Qe(e),st(e);break;case"option":i.value!=null&&e.setAttribute("value",""+ce(i.value));break;case"select":e.multiple=!!i.multiple,u=i.value,u!=null?Tt(e,!!i.multiple,u,!1):i.defaultValue!=null&&Tt(e,!!i.multiple,i.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=li)}switch(r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Dt(n),null;case 6:if(e&&n.stateNode!=null)Cf(e,n,e.memoizedProps,i);else{if(typeof i!="string"&&n.stateNode===null)throw Error(a(166));if(r=Mr(as.current),Mr(Pn.current),mi(n)){if(i=n.stateNode,r=n.memoizedProps,i[Ln]=n,(u=i.nodeValue!==r)&&(e=sn,e!==null))switch(e.tag){case 3:ai(i.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ai(i.nodeValue,r,(e.mode&1)!==0)}u&&(n.flags|=4)}else i=(r.nodeType===9?r:r.ownerDocument).createTextNode(i),i[Ln]=n,n.stateNode=i}return Dt(n),null;case 13:if(nt(it),i=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ot&&an!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Nd(),uo(),n.flags|=98560,u=!1;else if(u=mi(n),i!==null&&i.dehydrated!==null){if(e===null){if(!u)throw Error(a(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[Ln]=n}else uo(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Dt(n),u=!1}else jn!==null&&(rc(jn),jn=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=r,n):(i=i!==null,i!==(e!==null&&e.memoizedState!==null)&&i&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(it.current&1)!==0?jt===0&&(jt=3):ic())),n.updateQueue!==null&&(n.flags|=4),Dt(n),null);case 4:return mo(),Gl(e,n),e===null&&es(n.stateNode.containerInfo),Dt(n),null;case 10:return bl(n.type._context),Dt(n),null;case 17:return Kt(n.type)&&ui(),Dt(n),null;case 19:if(nt(it),u=n.memoizedState,u===null)return Dt(n),null;if(i=(n.flags&128)!==0,f=u.rendering,f===null)if(i)fs(u,!1);else{if(jt!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=wi(e),f!==null){for(n.flags|=128,fs(u,!1),i=f.updateQueue,i!==null&&(n.updateQueue=i,n.flags|=4),n.subtreeFlags=0,i=r,r=n.child;r!==null;)u=r,e=i,u.flags&=14680066,f=u.alternate,f===null?(u.childLanes=0,u.lanes=e,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=f.childLanes,u.lanes=f.lanes,u.child=f.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=f.memoizedProps,u.memoizedState=f.memoizedState,u.updateQueue=f.updateQueue,u.type=f.type,e=f.dependencies,u.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return Je(it,it.current&1|2),n.child}e=e.sibling}u.tail!==null&&P()>vo&&(n.flags|=128,i=!0,fs(u,!1),n.lanes=4194304)}else{if(!i)if(e=wi(f),e!==null){if(n.flags|=128,i=!0,r=e.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),fs(u,!0),u.tail===null&&u.tailMode==="hidden"&&!f.alternate&&!ot)return Dt(n),null}else 2*P()-u.renderingStartTime>vo&&r!==1073741824&&(n.flags|=128,i=!0,fs(u,!1),n.lanes=4194304);u.isBackwards?(f.sibling=n.child,n.child=f):(r=u.last,r!==null?r.sibling=f:n.child=f,u.last=f)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=P(),n.sibling=null,r=it.current,Je(it,i?r&1|2:r&1),n):(Dt(n),null);case 22:case 23:return sc(),i=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(n.flags|=8192),i&&(n.mode&1)!==0?(ln&1073741824)!==0&&(Dt(n),n.subtreeFlags&6&&(n.flags|=8192)):Dt(n),null;case 24:return null;case 25:return null}throw Error(a(156,n.tag))}function pg(e,n){switch(hl(n),n.tag){case 1:return Kt(n.type)&&ui(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return mo(),nt(qt),nt(zt),Nl(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return Cl(n),null;case 13:if(nt(it),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(a(340));uo()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return nt(it),null;case 4:return mo(),null;case 10:return bl(n.type._context),null;case 22:case 23:return sc(),null;case 24:return null;default:return null}}var $i=!1,Bt=!1,hg=typeof WeakSet=="function"?WeakSet:Set,se=null;function xo(e,n){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(i){ut(e,n,i)}else r.current=null}function ql(e,n,r){try{r()}catch(i){ut(e,n,i)}}var Ef=!1;function mg(e,n){if(sl=Qs,e=rd(),Xa(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var l=i.anchorOffset,u=i.focusNode;i=i.focusOffset;try{r.nodeType,u.nodeType}catch{r=null;break e}var f=0,h=-1,x=-1,N=0,H=0,W=e,D=null;t:for(;;){for(var te;W!==r||l!==0&&W.nodeType!==3||(h=f+l),W!==u||i!==0&&W.nodeType!==3||(x=f+i),W.nodeType===3&&(f+=W.nodeValue.length),(te=W.firstChild)!==null;)D=W,W=te;for(;;){if(W===e)break t;if(D===r&&++N===l&&(h=f),D===u&&++H===i&&(x=f),(te=W.nextSibling)!==null)break;W=D,D=W.parentNode}W=te}r=h===-1||x===-1?null:{start:h,end:x}}else r=null}r=r||{start:0,end:0}}else r=null;for(il={focusedElem:e,selectionRange:r},Qs=!1,se=n;se!==null;)if(n=se,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,se=e;else for(;se!==null;){n=se;try{var ae=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(ae!==null){var ue=ae.memoizedProps,ft=ae.memoizedState,S=n.stateNode,b=S.getSnapshotBeforeUpdate(n.elementType===n.type?ue:Cn(n.type,ue),ft);S.__reactInternalSnapshotBeforeUpdate=b}break;case 3:var k=n.stateNode.containerInfo;k.nodeType===1?k.textContent="":k.nodeType===9&&k.documentElement&&k.removeChild(k.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(a(163))}}catch(q){ut(n,n.return,q)}if(e=n.sibling,e!==null){e.return=n.return,se=e;break}se=n.return}return ae=Ef,Ef=!1,ae}function ps(e,n,r){var i=n.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var l=i=i.next;do{if((l.tag&e)===e){var u=l.destroy;l.destroy=void 0,u!==void 0&&ql(n,r,u)}l=l.next}while(l!==i)}}function Ti(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var i=r.create;r.destroy=i()}r=r.next}while(r!==n)}}function Kl(e){var n=e.ref;if(n!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof n=="function"?n(e):n.current=e}}function Nf(e){var n=e.alternate;n!==null&&(e.alternate=null,Nf(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Ln],delete n[ns],delete n[ul],delete n[Xm],delete n[Jm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function _f(e){return e.tag===5||e.tag===3||e.tag===4}function If(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||_f(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Yl(e,n,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,n?r.nodeType===8?r.parentNode.insertBefore(e,n):r.insertBefore(e,n):(r.nodeType===8?(n=r.parentNode,n.insertBefore(e,r)):(n=r,n.appendChild(e)),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=li));else if(i!==4&&(e=e.child,e!==null))for(Yl(e,n,r),e=e.sibling;e!==null;)Yl(e,n,r),e=e.sibling}function Ql(e,n,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,n?r.insertBefore(e,n):r.appendChild(e);else if(i!==4&&(e=e.child,e!==null))for(Ql(e,n,r),e=e.sibling;e!==null;)Ql(e,n,r),e=e.sibling}var At=null,En=!1;function xr(e,n,r){for(r=r.child;r!==null;)$f(e,n,r),r=r.sibling}function $f(e,n,r){if(mt&&typeof mt.onCommitFiberUnmount=="function")try{mt.onCommitFiberUnmount(dt,r)}catch{}switch(r.tag){case 5:Bt||xo(r,n);case 6:var i=At,l=En;At=null,xr(e,n,r),At=i,En=l,At!==null&&(En?(e=At,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):At.removeChild(r.stateNode));break;case 18:At!==null&&(En?(e=At,r=r.stateNode,e.nodeType===8?cl(e.parentNode,r):e.nodeType===1&&cl(e,r),Wo(e)):cl(At,r.stateNode));break;case 4:i=At,l=En,At=r.stateNode.containerInfo,En=!0,xr(e,n,r),At=i,En=l;break;case 0:case 11:case 14:case 15:if(!Bt&&(i=r.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){l=i=i.next;do{var u=l,f=u.destroy;u=u.tag,f!==void 0&&((u&2)!==0||(u&4)!==0)&&ql(r,n,f),l=l.next}while(l!==i)}xr(e,n,r);break;case 1:if(!Bt&&(xo(r,n),i=r.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=r.memoizedProps,i.state=r.memoizedState,i.componentWillUnmount()}catch(h){ut(r,n,h)}xr(e,n,r);break;case 21:xr(e,n,r);break;case 22:r.mode&1?(Bt=(i=Bt)||r.memoizedState!==null,xr(e,n,r),Bt=i):xr(e,n,r);break;default:xr(e,n,r)}}function Tf(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new hg),n.forEach(function(i){var l=jg.bind(null,e,i);r.has(i)||(r.add(i),i.then(l,l))})}}function Nn(e,n){var r=n.deletions;if(r!==null)for(var i=0;i<r.length;i++){var l=r[i];try{var u=e,f=n,h=f;e:for(;h!==null;){switch(h.tag){case 5:At=h.stateNode,En=!1;break e;case 3:At=h.stateNode.containerInfo,En=!0;break e;case 4:At=h.stateNode.containerInfo,En=!0;break e}h=h.return}if(At===null)throw Error(a(160));$f(u,f,l),At=null,En=!1;var x=l.alternate;x!==null&&(x.return=null),l.return=null}catch(N){ut(l,n,N)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Rf(n,e),n=n.sibling}function Rf(e,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Nn(n,e),Mn(e),i&4){try{ps(3,e,e.return),Ti(3,e)}catch(ue){ut(e,e.return,ue)}try{ps(5,e,e.return)}catch(ue){ut(e,e.return,ue)}}break;case 1:Nn(n,e),Mn(e),i&512&&r!==null&&xo(r,r.return);break;case 5:if(Nn(n,e),Mn(e),i&512&&r!==null&&xo(r,r.return),e.flags&32){var l=e.stateNode;try{bt(l,"")}catch(ue){ut(e,e.return,ue)}}if(i&4&&(l=e.stateNode,l!=null)){var u=e.memoizedProps,f=r!==null?r.memoizedProps:u,h=e.type,x=e.updateQueue;if(e.updateQueue=null,x!==null)try{h==="input"&&u.type==="radio"&&u.name!=null&&Ut(l,u),ct(h,f);var N=ct(h,u);for(f=0;f<x.length;f+=2){var H=x[f],W=x[f+1];H==="style"?Ke(l,W):H==="dangerouslySetInnerHTML"?nr(l,W):H==="children"?bt(l,W):X(l,H,W,N)}switch(h){case"input":Le(l,u);break;case"textarea":Xe(l,u);break;case"select":var D=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!u.multiple;var te=u.value;te!=null?Tt(l,!!u.multiple,te,!1):D!==!!u.multiple&&(u.defaultValue!=null?Tt(l,!!u.multiple,u.defaultValue,!0):Tt(l,!!u.multiple,u.multiple?[]:"",!1))}l[ns]=u}catch(ue){ut(e,e.return,ue)}}break;case 6:if(Nn(n,e),Mn(e),i&4){if(e.stateNode===null)throw Error(a(162));l=e.stateNode,u=e.memoizedProps;try{l.nodeValue=u}catch(ue){ut(e,e.return,ue)}}break;case 3:if(Nn(n,e),Mn(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Wo(n.containerInfo)}catch(ue){ut(e,e.return,ue)}break;case 4:Nn(n,e),Mn(e);break;case 13:Nn(n,e),Mn(e),l=e.child,l.flags&8192&&(u=l.memoizedState!==null,l.stateNode.isHidden=u,!u||l.alternate!==null&&l.alternate.memoizedState!==null||(Zl=P())),i&4&&Tf(e);break;case 22:if(H=r!==null&&r.memoizedState!==null,e.mode&1?(Bt=(N=Bt)||H,Nn(n,e),Bt=N):Nn(n,e),Mn(e),i&8192){if(N=e.memoizedState!==null,(e.stateNode.isHidden=N)&&!H&&(e.mode&1)!==0)for(se=e,H=e.child;H!==null;){for(W=se=H;se!==null;){switch(D=se,te=D.child,D.tag){case 0:case 11:case 14:case 15:ps(4,D,D.return);break;case 1:xo(D,D.return);var ae=D.stateNode;if(typeof ae.componentWillUnmount=="function"){i=D,r=D.return;try{n=i,ae.props=n.memoizedProps,ae.state=n.memoizedState,ae.componentWillUnmount()}catch(ue){ut(i,r,ue)}}break;case 5:xo(D,D.return);break;case 22:if(D.memoizedState!==null){Pf(W);continue}}te!==null?(te.return=D,se=te):Pf(W)}H=H.sibling}e:for(H=null,W=e;;){if(W.tag===5){if(H===null){H=W;try{l=W.stateNode,N?(u=l.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(h=W.stateNode,x=W.memoizedProps.style,f=x!=null&&x.hasOwnProperty("display")?x.display:null,h.style.display=wn("display",f))}catch(ue){ut(e,e.return,ue)}}}else if(W.tag===6){if(H===null)try{W.stateNode.nodeValue=N?"":W.memoizedProps}catch(ue){ut(e,e.return,ue)}}else if((W.tag!==22&&W.tag!==23||W.memoizedState===null||W===e)&&W.child!==null){W.child.return=W,W=W.child;continue}if(W===e)break e;for(;W.sibling===null;){if(W.return===null||W.return===e)break e;H===W&&(H=null),W=W.return}H===W&&(H=null),W.sibling.return=W.return,W=W.sibling}}break;case 19:Nn(n,e),Mn(e),i&4&&Tf(e);break;case 21:break;default:Nn(n,e),Mn(e)}}function Mn(e){var n=e.flags;if(n&2){try{e:{for(var r=e.return;r!==null;){if(_f(r)){var i=r;break e}r=r.return}throw Error(a(160))}switch(i.tag){case 5:var l=i.stateNode;i.flags&32&&(bt(l,""),i.flags&=-33);var u=If(e);Ql(e,u,l);break;case 3:case 4:var f=i.stateNode.containerInfo,h=If(e);Yl(e,h,f);break;default:throw Error(a(161))}}catch(x){ut(e,e.return,x)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function gg(e,n,r){se=e,Af(e)}function Af(e,n,r){for(var i=(e.mode&1)!==0;se!==null;){var l=se,u=l.child;if(l.tag===22&&i){var f=l.memoizedState!==null||$i;if(!f){var h=l.alternate,x=h!==null&&h.memoizedState!==null||Bt;h=$i;var N=Bt;if($i=f,(Bt=x)&&!N)for(se=l;se!==null;)f=se,x=f.child,f.tag===22&&f.memoizedState!==null?Of(l):x!==null?(x.return=f,se=x):Of(l);for(;u!==null;)se=u,Af(u),u=u.sibling;se=l,$i=h,Bt=N}Lf(e)}else(l.subtreeFlags&8772)!==0&&u!==null?(u.return=l,se=u):Lf(e)}}function Lf(e){for(;se!==null;){var n=se;if((n.flags&8772)!==0){var r=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Bt||Ti(5,n);break;case 1:var i=n.stateNode;if(n.flags&4&&!Bt)if(r===null)i.componentDidMount();else{var l=n.elementType===n.type?r.memoizedProps:Cn(n.type,r.memoizedProps);i.componentDidUpdate(l,r.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&Ld(n,u,i);break;case 3:var f=n.updateQueue;if(f!==null){if(r=null,n.child!==null)switch(n.child.tag){case 5:r=n.child.stateNode;break;case 1:r=n.child.stateNode}Ld(n,f,r)}break;case 5:var h=n.stateNode;if(r===null&&n.flags&4){r=h;var x=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":x.autoFocus&&r.focus();break;case"img":x.src&&(r.src=x.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var N=n.alternate;if(N!==null){var H=N.memoizedState;if(H!==null){var W=H.dehydrated;W!==null&&Wo(W)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(a(163))}Bt||n.flags&512&&Kl(n)}catch(D){ut(n,n.return,D)}}if(n===e){se=null;break}if(r=n.sibling,r!==null){r.return=n.return,se=r;break}se=n.return}}function Pf(e){for(;se!==null;){var n=se;if(n===e){se=null;break}var r=n.sibling;if(r!==null){r.return=n.return,se=r;break}se=n.return}}function Of(e){for(;se!==null;){var n=se;try{switch(n.tag){case 0:case 11:case 15:var r=n.return;try{Ti(4,n)}catch(x){ut(n,r,x)}break;case 1:var i=n.stateNode;if(typeof i.componentDidMount=="function"){var l=n.return;try{i.componentDidMount()}catch(x){ut(n,l,x)}}var u=n.return;try{Kl(n)}catch(x){ut(n,u,x)}break;case 5:var f=n.return;try{Kl(n)}catch(x){ut(n,f,x)}}}catch(x){ut(n,n.return,x)}if(n===e){se=null;break}var h=n.sibling;if(h!==null){h.return=n.return,se=h;break}se=n.return}}var xg=Math.ceil,Ri=je.ReactCurrentDispatcher,Xl=je.ReactCurrentOwner,gn=je.ReactCurrentBatchConfig,De=0,It=null,gt=null,Lt=0,ln=0,yo=fr(0),jt=0,hs=null,Fr=0,Ai=0,Jl=0,ms=null,Qt=null,Zl=0,vo=1/0,Jn=null,Li=!1,ec=null,yr=null,Pi=!1,vr=null,Oi=0,gs=0,tc=null,Mi=-1,zi=0;function Wt(){return(De&6)!==0?P():Mi!==-1?Mi:Mi=P()}function br(e){return(e.mode&1)===0?1:(De&2)!==0&&Lt!==0?Lt&-Lt:eg.transition!==null?(zi===0&&(zi=_u()),zi):(e=We,e!==0||(e=window.event,e=e===void 0?16:Mu(e.type)),e)}function _n(e,n,r,i){if(50<gs)throw gs=0,tc=null,Error(a(185));Do(e,r,i),((De&2)===0||e!==It)&&(e===It&&((De&2)===0&&(Ai|=r),jt===4&&wr(e,Lt)),Xt(e,i),r===1&&De===0&&(n.mode&1)===0&&(vo=P()+500,fi&&hr()))}function Xt(e,n){var r=e.callbackNode;em(e,n);var i=qs(e,e===It?Lt:0);if(i===0)r!==null&&Mo(r),e.callbackNode=null,e.callbackPriority=0;else if(n=i&-i,e.callbackPriority!==n){if(r!=null&&Mo(r),n===1)e.tag===0?Zm(zf.bind(null,e)):Sd(zf.bind(null,e)),Ym(function(){(De&6)===0&&hr()}),r=null;else{switch(Iu(i)){case 1:r=z;break;case 4:r=de;break;case 16:r=Fe;break;case 536870912:r=Vn;break;default:r=Fe}r=Gf(r,Mf.bind(null,e))}e.callbackPriority=n,e.callbackNode=r}}function Mf(e,n){if(Mi=-1,zi=0,(De&6)!==0)throw Error(a(327));var r=e.callbackNode;if(bo()&&e.callbackNode!==r)return null;var i=qs(e,e===It?Lt:0);if(i===0)return null;if((i&30)!==0||(i&e.expiredLanes)!==0||n)n=Fi(e,i);else{n=i;var l=De;De|=2;var u=Df();(It!==e||Lt!==n)&&(Jn=null,vo=P()+500,Br(e,n));do try{bg();break}catch(h){Ff(e,h)}while(!0);vl(),Ri.current=u,De=l,gt!==null?n=0:(It=null,Lt=0,n=jt)}if(n!==0){if(n===2&&(l=Pa(e),l!==0&&(i=l,n=nc(e,l))),n===1)throw r=hs,Br(e,0),wr(e,i),Xt(e,P()),r;if(n===6)wr(e,i);else{if(l=e.current.alternate,(i&30)===0&&!yg(l)&&(n=Fi(e,i),n===2&&(u=Pa(e),u!==0&&(i=u,n=nc(e,u))),n===1))throw r=hs,Br(e,0),wr(e,i),Xt(e,P()),r;switch(e.finishedWork=l,e.finishedLanes=i,n){case 0:case 1:throw Error(a(345));case 2:Ur(e,Qt,Jn);break;case 3:if(wr(e,i),(i&130023424)===i&&(n=Zl+500-P(),10<n)){if(qs(e,0)!==0)break;if(l=e.suspendedLanes,(l&i)!==i){Wt(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=ll(Ur.bind(null,e,Qt,Jn),n);break}Ur(e,Qt,Jn);break;case 4:if(wr(e,i),(i&4194240)===i)break;for(n=e.eventTimes,l=-1;0<i;){var f=31-St(i);u=1<<f,f=n[f],f>l&&(l=f),i&=~u}if(i=l,i=P()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*xg(i/1960))-i,10<i){e.timeoutHandle=ll(Ur.bind(null,e,Qt,Jn),i);break}Ur(e,Qt,Jn);break;case 5:Ur(e,Qt,Jn);break;default:throw Error(a(329))}}}return Xt(e,P()),e.callbackNode===r?Mf.bind(null,e):null}function nc(e,n){var r=ms;return e.current.memoizedState.isDehydrated&&(Br(e,n).flags|=256),e=Fi(e,n),e!==2&&(n=Qt,Qt=r,n!==null&&rc(n)),e}function rc(e){Qt===null?Qt=e:Qt.push.apply(Qt,e)}function yg(e){for(var n=e;;){if(n.flags&16384){var r=n.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var i=0;i<r.length;i++){var l=r[i],u=l.getSnapshot;l=l.value;try{if(!kn(u(),l))return!1}catch{return!1}}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function wr(e,n){for(n&=~Jl,n&=~Ai,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var r=31-St(n),i=1<<r;e[r]=-1,n&=~i}}function zf(e){if((De&6)!==0)throw Error(a(327));bo();var n=qs(e,0);if((n&1)===0)return Xt(e,P()),null;var r=Fi(e,n);if(e.tag!==0&&r===2){var i=Pa(e);i!==0&&(n=i,r=nc(e,i))}if(r===1)throw r=hs,Br(e,0),wr(e,n),Xt(e,P()),r;if(r===6)throw Error(a(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Ur(e,Qt,Jn),Xt(e,P()),null}function oc(e,n){var r=De;De|=1;try{return e(n)}finally{De=r,De===0&&(vo=P()+500,fi&&hr())}}function Dr(e){vr!==null&&vr.tag===0&&(De&6)===0&&bo();var n=De;De|=1;var r=gn.transition,i=We;try{if(gn.transition=null,We=1,e)return e()}finally{We=i,gn.transition=r,De=n,(De&6)===0&&hr()}}function sc(){ln=yo.current,nt(yo)}function Br(e,n){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,Km(r)),gt!==null)for(r=gt.return;r!==null;){var i=r;switch(hl(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ui();break;case 3:mo(),nt(qt),nt(zt),Nl();break;case 5:Cl(i);break;case 4:mo();break;case 13:nt(it);break;case 19:nt(it);break;case 10:bl(i.type._context);break;case 22:case 23:sc()}r=r.return}if(It=e,gt=e=Sr(e.current,null),Lt=ln=n,jt=0,hs=null,Jl=Ai=Fr=0,Qt=ms=null,Or!==null){for(n=0;n<Or.length;n++)if(r=Or[n],i=r.interleaved,i!==null){r.interleaved=null;var l=i.next,u=r.pending;if(u!==null){var f=u.next;u.next=l,i.next=f}r.pending=i}Or=null}return e}function Ff(e,n){do{var r=gt;try{if(vl(),Si.current=Ei,ki){for(var i=at.memoizedState;i!==null;){var l=i.queue;l!==null&&(l.pending=null),i=i.next}ki=!1}if(zr=0,_t=kt=at=null,ls=!1,cs=0,Xl.current=null,r===null||r.return===null){jt=1,hs=n,gt=null;break}e:{var u=e,f=r.return,h=r,x=n;if(n=Lt,h.flags|=32768,x!==null&&typeof x=="object"&&typeof x.then=="function"){var N=x,H=h,W=H.tag;if((H.mode&1)===0&&(W===0||W===11||W===15)){var D=H.alternate;D?(H.updateQueue=D.updateQueue,H.memoizedState=D.memoizedState,H.lanes=D.lanes):(H.updateQueue=null,H.memoizedState=null)}var te=uf(f);if(te!==null){te.flags&=-257,df(te,f,h,u,n),te.mode&1&&cf(u,N,n),n=te,x=N;var ae=n.updateQueue;if(ae===null){var ue=new Set;ue.add(x),n.updateQueue=ue}else ae.add(x);break e}else{if((n&1)===0){cf(u,N,n),ic();break e}x=Error(a(426))}}else if(ot&&h.mode&1){var ft=uf(f);if(ft!==null){(ft.flags&65536)===0&&(ft.flags|=256),df(ft,f,h,u,n),xl(go(x,h));break e}}u=x=go(x,h),jt!==4&&(jt=2),ms===null?ms=[u]:ms.push(u),u=f;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var S=af(u,x,n);Ad(u,S);break e;case 1:h=x;var b=u.type,k=u.stateNode;if((u.flags&128)===0&&(typeof b.getDerivedStateFromError=="function"||k!==null&&typeof k.componentDidCatch=="function"&&(yr===null||!yr.has(k)))){u.flags|=65536,n&=-n,u.lanes|=n;var q=lf(u,h,n);Ad(u,q);break e}}u=u.return}while(u!==null)}Uf(r)}catch(fe){n=fe,gt===r&&r!==null&&(gt=r=r.return);continue}break}while(!0)}function Df(){var e=Ri.current;return Ri.current=Ei,e===null?Ei:e}function ic(){(jt===0||jt===3||jt===2)&&(jt=4),It===null||(Fr&268435455)===0&&(Ai&268435455)===0||wr(It,Lt)}function Fi(e,n){var r=De;De|=2;var i=Df();(It!==e||Lt!==n)&&(Jn=null,Br(e,n));do try{vg();break}catch(l){Ff(e,l)}while(!0);if(vl(),De=r,Ri.current=i,gt!==null)throw Error(a(261));return It=null,Lt=0,jt}function vg(){for(;gt!==null;)Bf(gt)}function bg(){for(;gt!==null&&!Vs();)Bf(gt)}function Bf(e){var n=Wf(e.alternate,e,ln);e.memoizedProps=e.pendingProps,n===null?Uf(e):gt=n,Xl.current=null}function Uf(e){var n=e;do{var r=n.alternate;if(e=n.return,(n.flags&32768)===0){if(r=fg(r,n,ln),r!==null){gt=r;return}}else{if(r=pg(r,n),r!==null){r.flags&=32767,gt=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{jt=6,gt=null;return}}if(n=n.sibling,n!==null){gt=n;return}gt=n=e}while(n!==null);jt===0&&(jt=5)}function Ur(e,n,r){var i=We,l=gn.transition;try{gn.transition=null,We=1,wg(e,n,r,i)}finally{gn.transition=l,We=i}return null}function wg(e,n,r,i){do bo();while(vr!==null);if((De&6)!==0)throw Error(a(327));r=e.finishedWork;var l=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(a(177));e.callbackNode=null,e.callbackPriority=0;var u=r.lanes|r.childLanes;if(tm(e,u),e===It&&(gt=It=null,Lt=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||Pi||(Pi=!0,Gf(Fe,function(){return bo(),null})),u=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||u){u=gn.transition,gn.transition=null;var f=We;We=1;var h=De;De|=4,Xl.current=null,mg(e,r),Rf(r,e),Bm(il),Qs=!!sl,il=sl=null,e.current=r,gg(r),v(),De=h,We=f,gn.transition=u}else e.current=r;if(Pi&&(Pi=!1,vr=e,Oi=l),u=e.pendingLanes,u===0&&(yr=null),Tr(r.stateNode),Xt(e,P()),n!==null)for(i=e.onRecoverableError,r=0;r<n.length;r++)l=n[r],i(l.value,{componentStack:l.stack,digest:l.digest});if(Li)throw Li=!1,e=ec,ec=null,e;return(Oi&1)!==0&&e.tag!==0&&bo(),u=e.pendingLanes,(u&1)!==0?e===tc?gs++:(gs=0,tc=e):gs=0,hr(),null}function bo(){if(vr!==null){var e=Iu(Oi),n=gn.transition,r=We;try{if(gn.transition=null,We=16>e?16:e,vr===null)var i=!1;else{if(e=vr,vr=null,Oi=0,(De&6)!==0)throw Error(a(331));var l=De;for(De|=4,se=e.current;se!==null;){var u=se,f=u.child;if((se.flags&16)!==0){var h=u.deletions;if(h!==null){for(var x=0;x<h.length;x++){var N=h[x];for(se=N;se!==null;){var H=se;switch(H.tag){case 0:case 11:case 15:ps(8,H,u)}var W=H.child;if(W!==null)W.return=H,se=W;else for(;se!==null;){H=se;var D=H.sibling,te=H.return;if(Nf(H),H===N){se=null;break}if(D!==null){D.return=te,se=D;break}se=te}}}var ae=u.alternate;if(ae!==null){var ue=ae.child;if(ue!==null){ae.child=null;do{var ft=ue.sibling;ue.sibling=null,ue=ft}while(ue!==null)}}se=u}}if((u.subtreeFlags&2064)!==0&&f!==null)f.return=u,se=f;else e:for(;se!==null;){if(u=se,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:ps(9,u,u.return)}var S=u.sibling;if(S!==null){S.return=u.return,se=S;break e}se=u.return}}var b=e.current;for(se=b;se!==null;){f=se;var k=f.child;if((f.subtreeFlags&2064)!==0&&k!==null)k.return=f,se=k;else e:for(f=b;se!==null;){if(h=se,(h.flags&2048)!==0)try{switch(h.tag){case 0:case 11:case 15:Ti(9,h)}}catch(fe){ut(h,h.return,fe)}if(h===f){se=null;break e}var q=h.sibling;if(q!==null){q.return=h.return,se=q;break e}se=h.return}}if(De=l,hr(),mt&&typeof mt.onPostCommitFiberRoot=="function")try{mt.onPostCommitFiberRoot(dt,e)}catch{}i=!0}return i}finally{We=r,gn.transition=n}}return!1}function Hf(e,n,r){n=go(r,n),n=af(e,n,1),e=gr(e,n,1),n=Wt(),e!==null&&(Do(e,1,n),Xt(e,n))}function ut(e,n,r){if(e.tag===3)Hf(e,e,r);else for(;n!==null;){if(n.tag===3){Hf(n,e,r);break}else if(n.tag===1){var i=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(yr===null||!yr.has(i))){e=go(r,e),e=lf(n,e,1),n=gr(n,e,1),e=Wt(),n!==null&&(Do(n,1,e),Xt(n,e));break}}n=n.return}}function Sg(e,n,r){var i=e.pingCache;i!==null&&i.delete(n),n=Wt(),e.pingedLanes|=e.suspendedLanes&r,It===e&&(Lt&r)===r&&(jt===4||jt===3&&(Lt&130023424)===Lt&&500>P()-Zl?Br(e,0):Jl|=r),Xt(e,n)}function Vf(e,n){n===0&&((e.mode&1)===0?n=1:(n=Gs,Gs<<=1,(Gs&130023424)===0&&(Gs=4194304)));var r=Wt();e=Yn(e,n),e!==null&&(Do(e,n,r),Xt(e,r))}function kg(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),Vf(e,r)}function jg(e,n){var r=0;switch(e.tag){case 13:var i=e.stateNode,l=e.memoizedState;l!==null&&(r=l.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(a(314))}i!==null&&i.delete(n),Vf(e,r)}var Wf;Wf=function(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps||qt.current)Yt=!0;else{if((e.lanes&r)===0&&(n.flags&128)===0)return Yt=!1,dg(e,n,r);Yt=(e.flags&131072)!==0}else Yt=!1,ot&&(n.flags&1048576)!==0&&kd(n,hi,n.index);switch(n.lanes=0,n.tag){case 2:var i=n.type;Ii(e,n),e=n.pendingProps;var l=ao(n,zt.current);ho(n,r),l=$l(null,n,i,e,l,r);var u=Tl();return n.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Kt(i)?(u=!0,di(n)):u=!1,n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,kl(n),l.updater=Ni,n.stateNode=l,l._reactInternals=n,Ml(n,i,e,r),n=Bl(null,n,i,!0,u,r)):(n.tag=0,ot&&u&&pl(n),Vt(null,n,l,r),n=n.child),n;case 16:i=n.elementType;e:{switch(Ii(e,n),e=n.pendingProps,l=i._init,i=l(i._payload),n.type=i,l=n.tag=Eg(i),e=Cn(i,e),l){case 0:n=Dl(null,n,i,e,r);break e;case 1:n=xf(null,n,i,e,r);break e;case 11:n=ff(null,n,i,e,r);break e;case 14:n=pf(null,n,i,Cn(i.type,e),r);break e}throw Error(a(306,i,""))}return n;case 0:return i=n.type,l=n.pendingProps,l=n.elementType===i?l:Cn(i,l),Dl(e,n,i,l,r);case 1:return i=n.type,l=n.pendingProps,l=n.elementType===i?l:Cn(i,l),xf(e,n,i,l,r);case 3:e:{if(yf(n),e===null)throw Error(a(387));i=n.pendingProps,u=n.memoizedState,l=u.element,Rd(e,n),bi(n,i,null,r);var f=n.memoizedState;if(i=f.element,u.isDehydrated)if(u={element:i,isDehydrated:!1,cache:f.cache,pendingSuspenseBoundaries:f.pendingSuspenseBoundaries,transitions:f.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){l=go(Error(a(423)),n),n=vf(e,n,i,r,l);break e}else if(i!==l){l=go(Error(a(424)),n),n=vf(e,n,i,r,l);break e}else for(an=dr(n.stateNode.containerInfo.firstChild),sn=n,ot=!0,jn=null,r=$d(n,null,i,r),n.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(uo(),i===l){n=Xn(e,n,r);break e}Vt(e,n,i,r)}n=n.child}return n;case 5:return Pd(n),e===null&&gl(n),i=n.type,l=n.pendingProps,u=e!==null?e.memoizedProps:null,f=l.children,al(i,l)?f=null:u!==null&&al(i,u)&&(n.flags|=32),gf(e,n),Vt(e,n,f,r),n.child;case 6:return e===null&&gl(n),null;case 13:return bf(e,n,r);case 4:return jl(n,n.stateNode.containerInfo),i=n.pendingProps,e===null?n.child=fo(n,null,i,r):Vt(e,n,i,r),n.child;case 11:return i=n.type,l=n.pendingProps,l=n.elementType===i?l:Cn(i,l),ff(e,n,i,l,r);case 7:return Vt(e,n,n.pendingProps,r),n.child;case 8:return Vt(e,n,n.pendingProps.children,r),n.child;case 12:return Vt(e,n,n.pendingProps.children,r),n.child;case 10:e:{if(i=n.type._context,l=n.pendingProps,u=n.memoizedProps,f=l.value,Je(xi,i._currentValue),i._currentValue=f,u!==null)if(kn(u.value,f)){if(u.children===l.children&&!qt.current){n=Xn(e,n,r);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var h=u.dependencies;if(h!==null){f=u.child;for(var x=h.firstContext;x!==null;){if(x.context===i){if(u.tag===1){x=Qn(-1,r&-r),x.tag=2;var N=u.updateQueue;if(N!==null){N=N.shared;var H=N.pending;H===null?x.next=x:(x.next=H.next,H.next=x),N.pending=x}}u.lanes|=r,x=u.alternate,x!==null&&(x.lanes|=r),wl(u.return,r,n),h.lanes|=r;break}x=x.next}}else if(u.tag===10)f=u.type===n.type?null:u.child;else if(u.tag===18){if(f=u.return,f===null)throw Error(a(341));f.lanes|=r,h=f.alternate,h!==null&&(h.lanes|=r),wl(f,r,n),f=u.sibling}else f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===n){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}Vt(e,n,l.children,r),n=n.child}return n;case 9:return l=n.type,i=n.pendingProps.children,ho(n,r),l=hn(l),i=i(l),n.flags|=1,Vt(e,n,i,r),n.child;case 14:return i=n.type,l=Cn(i,n.pendingProps),l=Cn(i.type,l),pf(e,n,i,l,r);case 15:return hf(e,n,n.type,n.pendingProps,r);case 17:return i=n.type,l=n.pendingProps,l=n.elementType===i?l:Cn(i,l),Ii(e,n),n.tag=1,Kt(i)?(e=!0,di(n)):e=!1,ho(n,r),of(n,i,l),Ml(n,i,l,r),Bl(null,n,i,!0,e,r);case 19:return Sf(e,n,r);case 22:return mf(e,n,r)}throw Error(a(156,n.tag))};function Gf(e,n){return Oo(e,n)}function Cg(e,n,r,i){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xn(e,n,r,i){return new Cg(e,n,r,i)}function ac(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Eg(e){if(typeof e=="function")return ac(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ae)return 11;if(e===Ze)return 14}return 2}function Sr(e,n){var r=e.alternate;return r===null?(r=xn(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Di(e,n,r,i,l,u){var f=2;if(i=e,typeof e=="function")ac(e)&&(f=1);else if(typeof e=="string")f=5;else e:switch(e){case K:return Hr(r.children,l,u,n);case Q:f=8,l|=8;break;case Oe:return e=xn(12,r,n,l|2),e.elementType=Oe,e.lanes=u,e;case Ie:return e=xn(13,r,n,l),e.elementType=Ie,e.lanes=u,e;case Ce:return e=xn(19,r,n,l),e.elementType=Ce,e.lanes=u,e;case ie:return Bi(r,l,u,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case qe:f=10;break e;case Ve:f=9;break e;case Ae:f=11;break e;case Ze:f=14;break e;case ge:f=16,i=null;break e}throw Error(a(130,e==null?e:typeof e,""))}return n=xn(f,r,n,l),n.elementType=e,n.type=i,n.lanes=u,n}function Hr(e,n,r,i){return e=xn(7,e,i,n),e.lanes=r,e}function Bi(e,n,r,i){return e=xn(22,e,i,n),e.elementType=ie,e.lanes=r,e.stateNode={isHidden:!1},e}function lc(e,n,r){return e=xn(6,e,null,n),e.lanes=r,e}function cc(e,n,r){return n=xn(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Ng(e,n,r,i,l){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Oa(0),this.expirationTimes=Oa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Oa(0),this.identifierPrefix=i,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function uc(e,n,r,i,l,u,f,h,x){return e=new Ng(e,n,r,h,x),n===1?(n=1,u===!0&&(n|=8)):n=0,u=xn(3,null,null,n),e.current=u,u.stateNode=e,u.memoizedState={element:i,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},kl(u),e}function _g(e,n,r){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ne,key:i==null?null:""+i,children:e,containerInfo:n,implementation:r}}function qf(e){if(!e)return pr;e=e._reactInternals;e:{if(dn(e)!==e||e.tag!==1)throw Error(a(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Kt(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(a(171))}if(e.tag===1){var r=e.type;if(Kt(r))return bd(e,r,n)}return n}function Kf(e,n,r,i,l,u,f,h,x){return e=uc(r,i,!0,e,l,u,f,h,x),e.context=qf(null),r=e.current,i=Wt(),l=br(r),u=Qn(i,l),u.callback=n??null,gr(r,u,l),e.current.lanes=l,Do(e,l,i),Xt(e,i),e}function Ui(e,n,r,i){var l=n.current,u=Wt(),f=br(l);return r=qf(r),n.context===null?n.context=r:n.pendingContext=r,n=Qn(u,f),n.payload={element:e},i=i===void 0?null:i,i!==null&&(n.callback=i),e=gr(l,n,f),e!==null&&(_n(e,l,f,u),vi(e,l,f)),f}function Hi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Yf(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function dc(e,n){Yf(e,n),(e=e.alternate)&&Yf(e,n)}function Ig(){return null}var Qf=typeof reportError=="function"?reportError:function(e){console.error(e)};function fc(e){this._internalRoot=e}Vi.prototype.render=fc.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(a(409));Ui(e,n,null,null)},Vi.prototype.unmount=fc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Dr(function(){Ui(null,e,null,null)}),n[Wn]=null}};function Vi(e){this._internalRoot=e}Vi.prototype.unstable_scheduleHydration=function(e){if(e){var n=Ru();e={blockedOn:null,target:e,priority:n};for(var r=0;r<lr.length&&n!==0&&n<lr[r].priority;r++);lr.splice(r,0,e),r===0&&Pu(e)}};function pc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Wi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Xf(){}function $g(e,n,r,i,l){if(l){if(typeof i=="function"){var u=i;i=function(){var N=Hi(f);u.call(N)}}var f=Kf(n,i,e,0,null,!1,!1,"",Xf);return e._reactRootContainer=f,e[Wn]=f.current,es(e.nodeType===8?e.parentNode:e),Dr(),f}for(;l=e.lastChild;)e.removeChild(l);if(typeof i=="function"){var h=i;i=function(){var N=Hi(x);h.call(N)}}var x=uc(e,0,!1,null,null,!1,!1,"",Xf);return e._reactRootContainer=x,e[Wn]=x.current,es(e.nodeType===8?e.parentNode:e),Dr(function(){Ui(n,x,r,i)}),x}function Gi(e,n,r,i,l){var u=r._reactRootContainer;if(u){var f=u;if(typeof l=="function"){var h=l;l=function(){var x=Hi(f);h.call(x)}}Ui(n,f,e,l)}else f=$g(r,n,e,l,i);return Hi(f)}$u=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var r=Fo(n.pendingLanes);r!==0&&(Ma(n,r|1),Xt(n,P()),(De&6)===0&&(vo=P()+500,hr()))}break;case 13:Dr(function(){var i=Yn(e,1);if(i!==null){var l=Wt();_n(i,e,1,l)}}),dc(e,1)}},za=function(e){if(e.tag===13){var n=Yn(e,134217728);if(n!==null){var r=Wt();_n(n,e,134217728,r)}dc(e,134217728)}},Tu=function(e){if(e.tag===13){var n=br(e),r=Yn(e,n);if(r!==null){var i=Wt();_n(r,e,n,i)}dc(e,n)}},Ru=function(){return We},Au=function(e,n){var r=We;try{return We=e,n()}finally{We=r}},Sn=function(e,n,r){switch(n){case"input":if(Le(e,r),n=r.name,r.type==="radio"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<r.length;n++){var i=r[n];if(i!==e&&i.form===e.form){var l=ci(i);if(!l)throw Error(a(90));en(i),Le(i,l)}}}break;case"textarea":Xe(e,r);break;case"select":n=r.value,n!=null&&Tt(e,!!r.multiple,n,!1)}},Xr=oc,_r=Dr;var Tg={usingClientEntryPoint:!1,Events:[rs,so,ci,Yr,Qr,oc]},xs={findFiberByHostInstance:Rr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Rg={bundleType:xs.bundleType,version:xs.version,rendererPackageName:xs.rendererPackageName,rendererConfig:xs.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:je.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Us(e),e===null?null:e.stateNode},findFiberByHostInstance:xs.findFiberByHostInstance||Ig,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qi.isDisabled&&qi.supportsFiber)try{dt=qi.inject(Rg),mt=qi}catch{}}return Jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Tg,Jt.createPortal=function(e,n){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!pc(n))throw Error(a(200));return _g(e,n,null,r)},Jt.createRoot=function(e,n){if(!pc(e))throw Error(a(299));var r=!1,i="",l=Qf;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),n=uc(e,1,!1,null,null,r,!1,i,l),e[Wn]=n.current,es(e.nodeType===8?e.parentNode:e),new fc(n)},Jt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=Us(n),e=e===null?null:e.stateNode,e},Jt.flushSync=function(e){return Dr(e)},Jt.hydrate=function(e,n,r){if(!Wi(n))throw Error(a(200));return Gi(null,e,n,!0,r)},Jt.hydrateRoot=function(e,n,r){if(!pc(e))throw Error(a(405));var i=r!=null&&r.hydratedSources||null,l=!1,u="",f=Qf;if(r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(f=r.onRecoverableError)),n=Kf(n,null,e,1,r??null,l,!1,u,f),e[Wn]=n.current,es(e),i)for(e=0;e<i.length;e++)r=i[e],l=r._getVersion,l=l(r._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[r,l]:n.mutableSourceEagerHydrationData.push(r,l);return new Vi(n)},Jt.render=function(e,n,r){if(!Wi(n))throw Error(a(200));return Gi(null,e,n,!1,r)},Jt.unmountComponentAtNode=function(e){if(!Wi(e))throw Error(a(40));return e._reactRootContainer?(Dr(function(){Gi(null,null,e,!1,function(){e._reactRootContainer=null,e[Wn]=null})}),!0):!1},Jt.unstable_batchedUpdates=oc,Jt.unstable_renderSubtreeIntoContainer=function(e,n,r,i){if(!Wi(r))throw Error(a(200));if(e==null||e._reactInternals===void 0)throw Error(a(38));return Gi(e,n,r,!1,i)},Jt.version="18.3.1-next-f1338f8080-20240426",Jt}var sp;function Bg(){if(sp)return gc.exports;sp=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(o){console.error(o)}}return t(),gc.exports=Dg(),gc.exports}var ip;function Ug(){if(ip)return Ki;ip=1;var t=Bg();return Ki.createRoot=t.createRoot,Ki.hydrateRoot=t.hydrateRoot,Ki}var Hg=Ug();const Vg="modulepreload",Wg=function(t){return"/"+t},ap={},Ro=function(o,a,c){let d=Promise.resolve();if(a&&a.length>0){let g=function(R){return Promise.all(R.map(I=>Promise.resolve(I).then(A=>({status:"fulfilled",value:A}),A=>({status:"rejected",reason:A}))))};document.getElementsByTagName("link");const w=document.querySelector("meta[property=csp-nonce]"),y=(w==null?void 0:w.nonce)||(w==null?void 0:w.getAttribute("nonce"));d=g(a.map(R=>{if(R=Wg(R),R in ap)return;ap[R]=!0;const I=R.endsWith(".css"),A=I?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${R}"]${A}`))return;const L=document.createElement("link");if(L.rel=I?"stylesheet":Vg,I||(L.as="script"),L.crossOrigin="",L.href=R,y&&L.setAttribute("nonce",y),document.head.appendChild(L),I)return new Promise((O,Z)=>{L.addEventListener("load",O),L.addEventListener("error",()=>Z(new Error(`Unable to preload CSS for ${R}`)))})}))}function p(g){const w=new Event("vite:preloadError",{cancelable:!0});if(w.payload=g,window.dispatchEvent(w),!w.defaultPrevented)throw g}return d.then(g=>{for(const w of g||[])w.status==="rejected"&&p(w.reason);return o().catch(p)})};var rt="-ms-",Ls="-moz-",He="-webkit-",nh="comm",Na="rule",du="decl",Gg="@import",qg="@namespace",rh="@keyframes",Kg="@layer",oh=Math.abs,fu=String.fromCharCode,Hc=Object.assign;function Yg(t,o){return Ct(t,0)^45?(((o<<2^Ct(t,0))<<2^Ct(t,1))<<2^Ct(t,2))<<2^Ct(t,3):0}function sh(t){return t.trim()}function er(t,o){return(t=o.exec(t))?t[0]:t}function Te(t,o,a){return t.replace(o,a)}function ca(t,o,a){return t.indexOf(o,a)}function Ct(t,o){return t.charCodeAt(o)|0}function Kr(t,o,a){return t.slice(o,a)}function In(t){return t.length}function ih(t){return t.length}function _s(t,o){return o.push(t),t}function Qg(t,o){return t.map(o).join("")}function lp(t,o){return t.filter(function(a){return!er(a,o)})}var _a=1,Io=1,ah=0,vn=0,xt=0,Ao="";function Ia(t,o,a,c,d,p,g,w){return{value:t,root:o,parent:a,type:c,props:d,children:p,line:_a,column:Io,length:g,return:"",siblings:w}}function Cr(t,o){return Hc(Ia("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},o)}function wo(t){for(;t.root;)t=Cr(t.root,{children:[t]});_s(t,t.siblings)}function Xg(){return xt}function Jg(){return xt=vn>0?Ct(Ao,--vn):0,Io--,xt===10&&(Io=1,_a--),xt}function Tn(){return xt=vn<ah?Ct(Ao,vn++):0,Io++,xt===10&&(Io=1,_a++),xt}function Er(){return Ct(Ao,vn)}function ua(){return vn}function $a(t,o){return Kr(Ao,t,o)}function Os(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Zg(t){return _a=Io=1,ah=In(Ao=t),vn=0,[]}function e0(t){return Ao="",t}function vc(t){return sh($a(vn-1,Vc(t===91?t+2:t===40?t+1:t)))}function t0(t){for(;(xt=Er())&&xt<33;)Tn();return Os(t)>2||Os(xt)>3?"":" "}function n0(t,o){for(;--o&&Tn()&&!(xt<48||xt>102||xt>57&&xt<65||xt>70&&xt<97););return $a(t,ua()+(o<6&&Er()==32&&Tn()==32))}function Vc(t){for(;Tn();)switch(xt){case t:return vn;case 34:case 39:t!==34&&t!==39&&Vc(xt);break;case 40:t===41&&Vc(t);break;case 92:Tn();break}return vn}function r0(t,o){for(;Tn()&&t+xt!==57;)if(t+xt===84&&Er()===47)break;return"/*"+$a(o,vn-1)+"*"+fu(t===47?t:Tn())}function o0(t){for(;!Os(Er());)Tn();return $a(t,vn)}function s0(t){return e0(da("",null,null,null,[""],t=Zg(t),0,[0],t))}function da(t,o,a,c,d,p,g,w,y){for(var R=0,I=0,A=g,L=0,O=0,Z=0,Y=1,J=1,re=1,B=0,X="",je=d,pe=p,Ne=c,K=X;J;)switch(Z=B,B=Tn()){case 40:if(Z!=108&&Ct(K,A-1)==58){ca(K+=Te(vc(B),"&","&\f"),"&\f",oh(R?w[R-1]:0))!=-1&&(re=-1);break}case 34:case 39:case 91:K+=vc(B);break;case 9:case 10:case 13:case 32:K+=t0(Z);break;case 92:K+=n0(ua()-1,7);continue;case 47:switch(Er()){case 42:case 47:_s(i0(r0(Tn(),ua()),o,a,y),y),(Os(Z||1)==5||Os(Er()||1)==5)&&In(K)&&Kr(K,-1,void 0)!==" "&&(K+=" ");break;default:K+="/"}break;case 123*Y:w[R++]=In(K)*re;case 125*Y:case 59:case 0:switch(B){case 0:case 125:J=0;case 59+I:re==-1&&(K=Te(K,/\f/g,"")),O>0&&(In(K)-A||Y===0&&Z===47)&&_s(O>32?up(K+";",c,a,A-1,y):up(Te(K," ","")+";",c,a,A-2,y),y);break;case 59:K+=";";default:if(_s(Ne=cp(K,o,a,R,I,d,w,X,je=[],pe=[],A,p),p),B===123)if(I===0)da(K,o,Ne,Ne,je,p,A,w,pe);else{switch(L){case 99:if(Ct(K,3)===110)break;case 108:if(Ct(K,2)===97)break;default:I=0;case 100:case 109:case 115:}I?da(t,Ne,Ne,c&&_s(cp(t,Ne,Ne,0,0,d,w,X,d,je=[],A,pe),pe),d,pe,A,w,c?je:pe):da(K,Ne,Ne,Ne,[""],pe,0,w,pe)}}R=I=O=0,Y=re=1,X=K="",A=g;break;case 58:A=1+In(K),O=Z;default:if(Y<1){if(B==123)--Y;else if(B==125&&Y++==0&&Jg()==125)continue}switch(K+=fu(B),B*Y){case 38:re=I>0?1:(K+="\f",-1);break;case 44:w[R++]=(In(K)-1)*re,re=1;break;case 64:Er()===45&&(K+=vc(Tn())),L=Er(),I=A=In(X=K+=o0(ua())),B++;break;case 45:Z===45&&In(K)==2&&(Y=0)}}return p}function cp(t,o,a,c,d,p,g,w,y,R,I,A){for(var L=d-1,O=d===0?p:[""],Z=ih(O),Y=0,J=0,re=0;Y<c;++Y)for(var B=0,X=Kr(t,L+1,L=oh(J=g[Y])),je=t;B<Z;++B)(je=sh(J>0?O[B]+" "+X:Te(X,/&\f/g,O[B])))&&(y[re++]=je);return Ia(t,o,a,d===0?Na:w,y,R,I,A)}function i0(t,o,a,c){return Ia(t,o,a,nh,fu(Xg()),Kr(t,2,-2),0,c)}function up(t,o,a,c,d){return Ia(t,o,a,du,Kr(t,0,c),Kr(t,c+1,-1),c,d)}function lh(t,o,a){switch(Yg(t,o)){case 5103:return He+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return He+t+t;case 4855:return He+t.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+t;case 4789:return Ls+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return He+t+Ls+t+rt+t+t;case 5936:switch(Ct(t,o+11)){case 114:return He+t+rt+Te(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return He+t+rt+Te(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return He+t+rt+Te(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return He+t+rt+t+t;case 6165:return He+t+rt+"flex-"+t+t;case 5187:return He+t+Te(t,/(\w+).+(:[^]+)/,He+"box-$1$2"+rt+"flex-$1$2")+t;case 5443:return He+t+rt+"flex-item-"+Te(t,/flex-|-self/g,"")+(er(t,/flex-|baseline/)?"":rt+"grid-row-"+Te(t,/flex-|-self/g,""))+t;case 4675:return He+t+rt+"flex-line-pack"+Te(t,/align-content|flex-|-self/g,"")+t;case 5548:return He+t+rt+Te(t,"shrink","negative")+t;case 5292:return He+t+rt+Te(t,"basis","preferred-size")+t;case 6060:return He+"box-"+Te(t,"-grow","")+He+t+rt+Te(t,"grow","positive")+t;case 4554:return He+Te(t,/([^-])(transform)/g,"$1"+He+"$2")+t;case 6187:return Te(Te(Te(t,/(zoom-|grab)/,He+"$1"),/(image-set)/,He+"$1"),t,"")+t;case 5495:case 3959:return Te(t,/(image-set\([^]*)/,He+"$1$`$1");case 4968:return Te(Te(t,/(.+:)(flex-)?(.*)/,He+"box-pack:$3"+rt+"flex-pack:$3"),/space-between/,"justify")+He+t+t;case 4200:if(!er(t,/flex-|baseline/))return rt+"grid-column-align"+Kr(t,o)+t;break;case 2592:case 3360:return rt+Te(t,"template-","")+t;case 4384:case 3616:return a&&a.some(function(c,d){return o=d,er(c.props,/grid-\w+-end/)})?~ca(t+(a=a[o].value),"span",0)?t:rt+Te(t,"-start","")+t+rt+"grid-row-span:"+(~ca(a,"span",0)?er(a,/\d+/):+er(a,/\d+/)-+er(t,/\d+/))+";":rt+Te(t,"-start","")+t;case 4896:case 4128:return a&&a.some(function(c){return er(c.props,/grid-\w+-start/)})?t:rt+Te(Te(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Te(t,/(.+)-inline(.+)/,He+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(In(t)-1-o>6)switch(Ct(t,o+1)){case 109:if(Ct(t,o+4)!==45)break;case 102:return Te(t,/(.+:)(.+)-([^]+)/,"$1"+He+"$2-$3$1"+Ls+(Ct(t,o+3)==108?"$3":"$2-$3"))+t;case 115:return~ca(t,"stretch",0)?lh(Te(t,"stretch","fill-available"),o,a)+t:t}break;case 5152:case 5920:return Te(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(c,d,p,g,w,y,R){return rt+d+":"+p+R+(g?rt+d+"-span:"+(w?y:+y-+p)+R:"")+t});case 4949:if(Ct(t,o+6)===121)return Te(t,":",":"+He)+t;break;case 6444:switch(Ct(t,Ct(t,14)===45?18:11)){case 120:return Te(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+He+(Ct(t,14)===45?"inline-":"")+"box$3$1"+He+"$2$3$1"+rt+"$2box$3")+t;case 100:return Te(t,":",":"+rt)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Te(t,"scroll-","scroll-snap-")+t}return t}function ka(t,o){for(var a="",c=0;c<t.length;c++)a+=o(t[c],c,t,o)||"";return a}function a0(t,o,a,c){switch(t.type){case Kg:if(t.children.length)break;case Gg:case qg:case du:return t.return=t.return||t.value;case nh:return"";case rh:return t.return=t.value+"{"+ka(t.children,c)+"}";case Na:if(!In(t.value=t.props.join(",")))return""}return In(a=ka(t.children,c))?t.return=t.value+"{"+a+"}":""}function l0(t){var o=ih(t);return function(a,c,d,p){for(var g="",w=0;w<o;w++)g+=t[w](a,c,d,p)||"";return g}}function c0(t){return function(o){o.root||(o=o.return)&&t(o)}}function u0(t,o,a,c){if(t.length>-1&&!t.return)switch(t.type){case du:t.return=lh(t.value,t.length,a);return;case rh:return ka([Cr(t,{value:Te(t.value,"@","@"+He)})],c);case Na:if(t.length)return Qg(a=t.props,function(d){switch(er(d,c=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":wo(Cr(t,{props:[Te(d,/:(read-\w+)/,":"+Ls+"$1")]})),wo(Cr(t,{props:[d]})),Hc(t,{props:lp(a,c)});break;case"::placeholder":wo(Cr(t,{props:[Te(d,/:(plac\w+)/,":"+He+"input-$1")]})),wo(Cr(t,{props:[Te(d,/:(plac\w+)/,":"+Ls+"$1")]})),wo(Cr(t,{props:[Te(d,/:(plac\w+)/,rt+"input-$1")]})),wo(Cr(t,{props:[d]})),Hc(t,{props:lp(a,c)});break}return""})}}var Eo={};function tr(t,...o){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${t} for more information.${o.length>0?` Args: ${o.join(", ")}`:""}`)}var bc,wc;const $o=typeof process<"u"&&Eo!==void 0&&(Eo.REACT_APP_SC_ATTR||Eo.SC_ATTR)||"data-styled",ch="active",uh="data-styled-version",Ta="6.6.0",pu=`/*!sc*/
`,Ps=typeof window<"u"&&typeof document<"u";if(!Pt.createContext)throw tr(19);function dp(t){if(typeof process<"u"&&Eo!==void 0){const o=Eo[t];if(o!==void 0&&o!=="")return o!=="false"}}const d0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(wc=(bc=dp("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&bc!==void 0?bc:dp("SC_DISABLE_SPEEDY"))!==null&&wc!==void 0?wc:typeof process<"u"&&Eo!==void 0&&!1),dh="sc-keyframes-",f0={};let fa=new Map,ja=new Map,pa=1;const Is=t=>{if(fa.has(t))return fa.get(t);for(;ja.has(pa);)pa++;const o=pa++;return fa.set(t,o),ja.set(o,t),o},p0=t=>ja.get(t),h0=(t,o)=>{pa=o+1,fa.set(t,o),ja.set(o,t)},hu=Object.freeze([]),To=Object.freeze({});function fh(t,o,a=To){return t.theme!==a.theme&&t.theme||o||a.theme}const m0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,g0=/(^-|-$)/g;function ph(t){return t.replace(m0,"-").replace(g0,"")}const x0=/(a)(d)/gi,fp=t=>String.fromCharCode(t+(t>25?39:97));function mu(t){let o,a="";for(o=Math.abs(t);o>52;o=o/52|0)a=fp(o%52)+a;return(fp(o%52)+a).replace(x0,"$1-$2")}const Wc=5381,Gr=(t,o)=>{let a=o.length;for(;a;)t=33*t^o.charCodeAt(--a);return t},hh=t=>Gr(Wc,t);function gu(t){return mu(hh(t)>>>0)}function y0(t){return t.displayName||t.name||"Component"}function Gc(t){return typeof t=="string"&&!0}function v0(t){return Gc(t)?`styled.${t}`:`Styled(${y0(t)})`}const mh=Symbol.for("react.memo"),b0=Symbol.for("react.forward_ref"),w0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},S0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},gh={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},k0={[b0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[mh]:gh};function pp(t){return("type"in(o=t)&&o.type.$$typeof)===mh?gh:"$$typeof"in t?k0[t.$$typeof]:w0;var o}const j0=Object.defineProperty,C0=Object.getOwnPropertyNames,E0=Object.getOwnPropertySymbols,N0=Object.getOwnPropertyDescriptor,_0=Object.getPrototypeOf,I0=Object.prototype;function xh(t,o,a){if(typeof o!="string"){const c=_0(o);c&&c!==I0&&xh(t,c,a);const d=C0(o).concat(E0(o)),p=pp(t),g=pp(o);for(let w=0;w<d.length;++w){const y=d[w];if(!(y in S0||a&&a[y]||g&&y in g||p&&y in p)){const R=N0(o,y);try{j0(t,y,R)}catch{}}}}return t}function Lo(t){return typeof t=="function"}const $0=Symbol.for("react.forward_ref");function xu(t){return t!=null&&(typeof t=="object"||typeof t=="function")&&t.$$typeof===$0&&"styledComponentId"in t}function $s(t,o){return t&&o?t+" "+o:t||o||""}function Ca(t,o){return t.join("")}function Ms(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function qc(t,o,a=!1){if(!a&&!Ms(t)&&!Array.isArray(t))return o;if(Array.isArray(o))for(let c=0;c<o.length;c++)t[c]=qc(t[c],o[c]);else if(Ms(o))for(const c in o)t[c]=qc(t[c],o[c]);return t}function yu(t,o){Object.defineProperty(t,"toString",{value:o})}const T0=class{constructor(t){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=t,this._cGroup=0,this._cIndex=0}indexOfGroup(t){if(t===this._cGroup)return this._cIndex;let o=this._cIndex;if(t>this._cGroup)for(let a=this._cGroup;a<t;a++)o+=this.groupSizes[a];else for(let a=this._cGroup-1;a>=t;a--)o-=this.groupSizes[a];return this._cGroup=t,this._cIndex=o,o}insertRules(t,o){if(t>=this.groupSizes.length){const d=this.groupSizes,p=d.length;let g=p;for(;t>=g;)if(g<<=1,g<0)throw tr(16,`${t}`);this.groupSizes=new Uint32Array(g),this.groupSizes.set(d),this.length=g;for(let w=p;w<g;w++)this.groupSizes[w]=0}let a=this.indexOfGroup(t+1),c=0;for(let d=0,p=o.length;d<p;d++)this.tag.insertRule(a,o[d])&&(this.groupSizes[t]++,a++,c++);c>0&&this._cGroup>t&&(this._cIndex+=c)}clearGroup(t){if(t<this.length){const o=this.groupSizes[t],a=this.indexOfGroup(t),c=a+o;this.groupSizes[t]=0;for(let d=a;d<c;d++)this.tag.deleteRule(a);o>0&&this._cGroup>t&&(this._cIndex-=o)}}getGroup(t){let o="";if(t>=this.length||this.groupSizes[t]===0)return o;const a=this.groupSizes[t],c=this.indexOfGroup(t),d=c+a;for(let p=c;p<d;p++)o+=this.tag.getRule(p)+pu;return o}},R0=`style[${$o}][${uh}="${Ta}"]`,A0=new RegExp(`^${$o}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),hp=t=>typeof ShadowRoot<"u"&&t instanceof ShadowRoot||"host"in t&&t.nodeType===11,Kc=t=>{if(!t)return document;if(hp(t))return t;if("getRootNode"in t){const o=t.getRootNode();if(hp(o))return o}return document},L0=(t,o,a)=>{const c=a.split(",");let d;for(let p=0,g=c.length;p<g;p++)(d=c[p])&&t.registerName(o,d)},P0=(t,o)=>{var a;const c=((a=o.textContent)!==null&&a!==void 0?a:"").split(pu),d=[];for(let p=0,g=c.length;p<g;p++){const w=c[p].trim();if(!w)continue;const y=w.match(A0);if(y){const R=0|parseInt(y[1],10),I=y[2];R!==0&&(h0(I,R),L0(t,I,y[3]),t.getTag().insertRules(R,d)),d.length=0}else d.push(w)}},Sc=t=>{const a=Kc(t.options.target).querySelectorAll(R0);for(let c=0,d=a.length;c<d;c++){const p=a[c];p&&p.getAttribute($o)!==ch&&(P0(t,p),p.parentNode&&p.parentNode.removeChild(p))}};let vs=!1;function O0(){if(vs!==!1)return vs;if(typeof document<"u"){const t=document.head.querySelector('meta[property="csp-nonce"]');if(t)return vs=t.nonce||t.getAttribute("content")||void 0;const o=document.head.querySelector('meta[name="sc-nonce"]');if(o)return vs=o.getAttribute("content")||void 0}return vs=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const yh=(t,o)=>{if(typeof document>"u")throw tr(20);const a=document.head,c=t||a,d=document.createElement("style"),p=(y=>{const R=Array.from(y.querySelectorAll(`style[${$o}]`));return R[R.length-1]})(c),g=p!==void 0?p.nextSibling:null;d.setAttribute($o,ch),d.setAttribute(uh,Ta);const w=o||O0();return w&&d.setAttribute("nonce",w),c.insertBefore(d,g),d},M0=class{constructor(t,o){this.element=yh(t,o),this.element.appendChild(document.createTextNode("")),this.sheet=(a=>{var c;if(a.sheet)return a.sheet;const d=(c=a.getRootNode().styleSheets)!==null&&c!==void 0?c:document.styleSheets;for(let p=0,g=d.length;p<g;p++){const w=d[p];if(w.ownerNode===a)return w}throw tr(17)})(this.element),this.length=0}insertRule(t,o){try{return this.sheet.insertRule(o,t),this.length++,!0}catch{return!1}}deleteRule(t){this.sheet.deleteRule(t),this.length--}getRule(t){const o=this.sheet.cssRules[t];return o&&o.cssText?o.cssText:""}},z0=class{constructor(t,o){this.element=yh(t,o),this.nodes=this.element.childNodes,this.length=0}insertRule(t,o){if(t<=this.length&&t>=0){const a=document.createTextNode(o);return this.element.insertBefore(a,this.nodes[t]||null),this.length++,!0}return!1}deleteRule(t){this.element.removeChild(this.nodes[t]),this.length--}getRule(t){return t<this.length?this.nodes[t].textContent:""}};let mp=Ps;const F0={isServer:!Ps,useCSSOMInjection:!d0};class Ds{static registerId(o){return Is(o)}constructor(o=To,a={},c){this.options=Object.assign(Object.assign({},F0),o),this.gs=a,this.keyframeIds=new Set,this.names=new Map(c),this.server=!!o.isServer,!this.server&&Ps&&mp&&(mp=!1,Sc(this)),yu(this,()=>(d=>{const p=d.getTag(),{length:g}=p;let w="";for(let y=0;y<g;y++){const R=p0(y);if(R===void 0)continue;const I=d.names.get(R);if(I===void 0||!I.size)continue;const A=p.getGroup(y);if(A.length===0)continue;const L=$o+".g"+y+'[id="'+R+'"]';let O="";for(const Z of I)Z.length>0&&(O+=Z+",");w+=A+L+'{content:"'+O+'"}'+pu}return w})(this))}rehydrate(){!this.server&&Ps&&Sc(this)}reconstructWithOptions(o,a=!0){const c=new Ds(Object.assign(Object.assign({},this.options),o),this.gs,a&&this.names||void 0);return c.keyframeIds=new Set(this.keyframeIds),!this.server&&Ps&&o.target!==this.options.target&&Kc(this.options.target)!==Kc(o.target)&&Sc(c),c}allocateGSInstance(o){return this.gs[o]=(this.gs[o]||0)+1}getTag(){return this.tag||(this.tag=(o=(({useCSSOMInjection:a,target:c,nonce:d})=>a?new M0(c,d):new z0(c,d))(this.options),new T0(o)));var o}hasNameForId(o,a){var c,d;return(d=(c=this.names.get(o))===null||c===void 0?void 0:c.has(a))!==null&&d!==void 0&&d}registerName(o,a){Is(o),o.startsWith(dh)&&this.keyframeIds.add(o);const c=this.names.get(o);c?c.add(a):this.names.set(o,new Set([a]))}insertRules(o,a,c){this.registerName(o,a),this.getTag().insertRules(Is(o),c)}clearNames(o){this.names.has(o)&&this.names.get(o).clear()}clearRules(o){this.getTag().clearGroup(Is(o)),this.clearNames(o)}clearTag(){this.tag=void 0}}const vh=new WeakSet,D0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function B0(t,o){return o==null||typeof o=="boolean"||o===""?"":typeof o!="number"||o===0||t in D0||t.startsWith("--")?String(o).trim():o+"px"}const Wr=47;function gp(t){if(t.charCodeAt(0)===45&&t.charCodeAt(1)===45)return t;let o="";for(let a=0;a<t.length;a++){const c=t.charCodeAt(a);o+=c>=65&&c<=90?"-"+String.fromCharCode(c+32):t[a]}return o.startsWith("ms-")?"-"+o:o}const bh=Symbol.for("sc-keyframes");function U0(t){return typeof t=="object"&&t!==null&&bh in t}function wh(t){return Lo(t)&&!(t.prototype&&t.prototype.isReactComponent)}const Sh=t=>t==null||t===!1||t==="",H0=Symbol.for("react.client.reference");function xp(t){return t.$$typeof===H0}function kh(t,o){for(const a in t){const c=t[a];t.hasOwnProperty(a)&&!Sh(c)&&(Array.isArray(c)&&vh.has(c)||Lo(c)?o.push(gp(a)+":",c,";"):Ms(c)?(o.push(a+" {"),kh(c,o),o.push("}")):o.push(gp(a)+": "+B0(a,c)+";"))}}function Nr(t,o,a,c,d=[]){if(Sh(t))return d;const p=typeof t;if(p==="string")return d.push(t),d;if(p==="function"){if(xp(t))return d;if(wh(t)&&o){const g=t(o);return Nr(g,o,a,c,d)}return d.push(t),d}if(Array.isArray(t)){for(let g=0;g<t.length;g++)Nr(t[g],o,a,c,d);return d}return xu(t)?(d.push(`.${t.styledComponentId}`),d):U0(t)?(a?(t.inject(a,c),d.push(t.getName(c))):d.push(t),d):xp(t)?d:Ms(t)?t.toString!==Object.prototype.toString?(d.push(t.toString()),d):(kh(t,d),d):(d.push(t.toString()),d)}const V0=hh(Ta);class W0{constructor(o,a,c){this.rules=o,this.componentId=a,this.baseHash=Gr(V0,a),this.baseStyle=c,Ds.registerId(a)}generateAndInjectStyles(o,a,c){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(o,a,c):"";{let p="";for(let g=0;g<this.rules.length;g++){const w=this.rules[g];if(typeof w=="string")p+=w;else if(w)if(wh(w)){const y=w(o);typeof y=="string"?p+=y:y!=null&&y!==!1&&(p+=Ca(Nr(y,o,a,c)))}else p+=Ca(Nr(w,o,a,c))}if(p){this.dynamicNameCache||(this.dynamicNameCache=new Map);const g=c.hash?c.hash+p:p;let w=this.dynamicNameCache.get(g);if(!w){if(w=mu(Gr(Gr(this.baseHash,c.hash),p)>>>0),this.dynamicNameCache.size>=200){const y=this.dynamicNameCache.keys().next().value;y!==void 0&&this.dynamicNameCache.delete(y)}this.dynamicNameCache.set(g,w)}if(!a.hasNameForId(this.componentId,w)){const y=c(p,"."+w,void 0,this.componentId);a.insertRules(this.componentId,w,y)}d=$s(d,w)}}return d}}const G0=/&/g;function jh(t,o){let a=0;for(;--o>=0&&t.charCodeAt(o)===92;)a++;return!(1&~a)}function kc(t){const o=t.length;let a="",c=0,d=0,p=0,g=!1,w=!1;for(let y=0;y<o;y++){const R=t.charCodeAt(y);if(p!==0||g||R!==Wr||t.charCodeAt(y+1)!==42)if(g)R===42&&t.charCodeAt(y+1)===Wr&&(g=!1,y++);else if(R!==34&&R!==39||jh(t,y)){if(p===0)if(R===123)d++;else if(R===125){if(d--,d<0){w=!0;let I=y+1;for(;I<o;){const A=t.charCodeAt(I);if(A===59||A===10)break;I++}I<o&&t.charCodeAt(I)===59&&I++,d=0,y=I-1,c=I;continue}d===0&&(a+=t.substring(c,y+1),c=y+1)}else R===59&&d===0&&(a+=t.substring(c,y+1),c=y+1)}else p===0?p=R:p===R&&(p=0);else g=!0,y++}return w||d!==0||p!==0?(c<o&&d===0&&p===0&&(a+=t.substring(c)),a):t}function Ch(t,o){const a=o+" ",c=","+a;for(let d=0;d<t.length;d++){const p=t[d];if(p.type==="rule"){p.value=(a+p.value).replaceAll(",",c);const g=p.props,w=[];for(let y=0;y<g.length;y++)w[y]=a+g[y];p.props=w}Array.isArray(p.children)&&p.type!=="@keyframes"&&Ch(p.children,o)}return t}function q0({options:t=To,plugins:o=hu}=To){let a,c,d;const p=(L,O,Z)=>Z.startsWith(c)&&Z.endsWith(c)&&Z.replaceAll(c,"").length>0?`.${a}`:L,g=o.slice();g.push(L=>{L.type===Na&&L.value.includes("&")&&(d||(d=new RegExp(`\\${c}\\b`,"g")),L.props[0]=L.props[0].replace(G0,c).replace(d,p))}),t.prefix&&g.push(u0),g.push(a0);let w=[];const y=l0(g.concat(c0(L=>w.push(L)))),R=(L,O="",Z="",Y="&")=>{a=Y,c=O,d=void 0;const J=(function(B){const X=B.indexOf("//")!==-1,je=B.indexOf("}")!==-1;if(!X&&!je)return B;if(!X)return kc(B);const pe=B.length;let Ne="",K=0,Q=0,Oe=0,qe=0,Ve=0,Ae=!1;for(;Q<pe;){const Ie=B.charCodeAt(Q);if(Ie!==34&&Ie!==39||jh(B,Q))if(Oe===0)if(Ie===Wr&&Q+1<pe&&B.charCodeAt(Q+1)===42){for(Q+=2;Q+1<pe&&(B.charCodeAt(Q)!==42||B.charCodeAt(Q+1)!==Wr);)Q++;Q+=2}else if(Ie!==40)if(Ie!==41)if(qe>0)Q++;else if(Ie===42&&Q+1<pe&&B.charCodeAt(Q+1)===Wr)Ne+=B.substring(K,Q),Q+=2,K=Q,Ae=!0;else if(Ie===Wr&&Q+1<pe&&B.charCodeAt(Q+1)===Wr){for(Ne+=B.substring(K,Q);Q<pe&&B.charCodeAt(Q)!==10;)Q++;K=Q,Ae=!0}else Ie===123?Ve++:Ie===125&&Ve--,Q++;else qe>0&&qe--,Q++;else qe++,Q++;else Q++;else Oe===0?Oe=Ie:Oe===Ie&&(Oe=0),Q++}return Ae?(K<pe&&(Ne+=B.substring(K)),Ve===0?Ne:kc(Ne)):Ve===0?B:kc(B)})(L);let re=s0(Z||O?Z+" "+O+" { "+J+" }":J);return t.namespace&&(re=Ch(re,t.namespace)),w=[],ka(re,y),w},I=t;let A=Wc;for(let L=0;L<o.length;L++)o[L].name||tr(15),A=Gr(A,o[L].name);return I!=null&&I.namespace&&(A=Gr(A,I.namespace)),I!=null&&I.prefix&&(A=Gr(A,"p")),R.hash=A!==Wc?A.toString():"",R}const K0=new Ds,Yc=q0(),Eh=Pt.createContext({shouldForwardProp:void 0,styleSheet:K0,stylis:Yc,stylisPlugins:void 0});Eh.Consumer;function Nh(){return Pt.useContext(Eh)}const zs=Pt.createContext(void 0);zs.Consumer;function ha(t){const o=Pt.useContext(zs),a=Pt.useMemo(()=>(function(c,d){if(!c)throw tr(14);if(Lo(c))return c(d);if(Array.isArray(c)||typeof c!="object")throw tr(8);return d?Object.assign(Object.assign({},d),c):c})(t.theme,o),[t.theme,o]);return t.children?Pt.createElement(zs.Provider,{value:a},t.children):null}const jc={};function Y0(t,o){const a=typeof t!="string"?"sc":ph(t);jc[a]=(jc[a]||0)+1;const c=a+"-"+gu(Ta+a+jc[a]);return o?o+"-"+c:c}function Q0(t,o,a){const c=xu(t),d=t,p=!Gc(t),{attrs:g=hu,componentId:w=Y0(o.displayName,o.parentComponentId),displayName:y=v0(t)}=o,R=o.displayName&&o.componentId?ph(o.displayName)+"-"+o.componentId:o.componentId||w,I=c&&d.attrs?d.attrs.concat(g).filter(Boolean):g;let{shouldForwardProp:A}=o;if(c&&d.shouldForwardProp){const Y=d.shouldForwardProp;if(o.shouldForwardProp){const J=o.shouldForwardProp;A=(re,B)=>Y(re,B)&&J(re,B)}else A=Y}const L=new W0(a,R,c?d.componentStyle:void 0);function O(Y,J){return(function(re,B,X){const{attrs:je,componentStyle:pe,defaultProps:Ne,foldedComponentIds:K,styledComponentId:Q,target:Oe}=re,qe=Pt.useContext(zs),Ve=Nh(),Ae=re.shouldForwardProp||Ve.shouldForwardProp,Ie=fh(B,qe,Ne)||To,[Ce,Ze]=(function(m,_,ne){const V=Object.assign(Object.assign({},_),{className:void 0,theme:ne});let he=null;const ve=m.length>1;for(let xe=0;xe<m.length;xe++){const ce=m[xe],we=Lo(ce)?ce(ve?Object.assign({},V):V):ce;for(const $e in we)$e==="className"?V.className=$s(V.className,we[$e]):$e==="style"?V.style=Object.assign(Object.assign({},V.style),we[$e]):we[$e]===void 0?$e in V&&(V[$e]!==void 0&&(he||(he=[])).push($e),V[$e]=void 0):V[$e]=we[$e]}return"className"in _&&typeof _.className=="string"&&(V.className=$s(V.className,_.className)),[V,he]})(je,B,Ie),ge=pe.generateAndInjectStyles(Ce,Ve.styleSheet,Ve.stylis),ie=Ce.as||Oe,C=Gc(ie),T=(function(m,_,ne,V,he,ve){const xe={};for(const ce in m)ce[0]==="$"||ce==="as"||ce==="theme"&&m.theme===ne||(ce==="forwardedAs"?m.forwardedAs!==void 0&&(xe.as=m.forwardedAs):m[ce]===void 0?ce==="className"||he||ve!==null&&ve.indexOf(ce)!==-1||V&&!V(ce,_)||(xe[ce]=void 0):V&&!V(ce,_)||(xe[ce]=m[ce]));return xe})(Ce,ie,Ie,Ae,C,Ze);let F=$s(K,Q);return ge&&(F+=" "+ge),Ce.className&&(F+=" "+Ce.className),T[C&&ie.includes("-")?"class":"className"]=F,X&&(T.ref=X),E.createElement(ie,T)})(Z,Y,J)}O.displayName=y;let Z=Pt.forwardRef(O);return Z.attrs=I,Z.componentStyle=L,Z.displayName=y,Z.shouldForwardProp=A,Z.foldedComponentIds=c?$s(d.foldedComponentIds,d.styledComponentId):"",Z.styledComponentId=R,Z.target=c?d.target:t,Object.defineProperty(Z,"defaultProps",{get(){return this._foldedDefaultProps},set(Y){this._foldedDefaultProps=c?(function(J,...re){for(const B of re)qc(J,B,!0);return J})({},d.defaultProps,Y):Y}}),yu(Z,()=>`.${Z.styledComponentId}`),p&&xh(Z,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),Z}var X0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function yp(t,o){const a=[t[0]];for(let c=0,d=o.length;c<d;c+=1)a.push(o[c],t[c+1]);return a}const vp=t=>(vh.add(t),t);function vu(t,...o){if(Lo(t)||Ms(t))return vp(Nr(yp(hu,[t,...o])));const a=t;return o.length===0&&a.length===1&&typeof a[0]=="string"?Nr(a):vp(Nr(yp(a,o)))}function Qc(t,o,a=To){if(!o)throw tr(1,o);const c=(d,...p)=>t(o,a,vu(d,...p));return c.attrs=d=>Qc(t,o,Object.assign(Object.assign({},a),{attrs:Array.prototype.concat(a.attrs,d).filter(Boolean)})),c.withConfig=d=>Qc(t,o,Object.assign(Object.assign({},a),d)),c}const _h=t=>Qc(Q0,t),j=_h;X0.forEach(t=>{j[t]=_h(t)});class J0{constructor(o,a){this.instanceRules=new Map,this.rules=o,this.componentId=a,this.isStatic=(function(c){for(let d=0;d<c.length;d+=1){const p=c[d];if(Lo(p)&&!xu(p))return!1}return!0})(o),Ds.registerId(this.componentId)}removeStyles(o,a){this.instanceRules.delete(o),this.rebuildGroup(a)}renderStyles(o,a,c,d){const p=this.componentId;if(this.isStatic){if(c.hasNameForId(p,p+o))this.instanceRules.has(o)||this.computeRules(o,a,c,d);else{const w=this.computeRules(o,a,c,d);c.insertRules(p,w.name,w.rules)}return}const g=this.instanceRules.get(o);if(this.computeRules(o,a,c,d),!c.server&&g){const w=g.rules,y=this.instanceRules.get(o).rules;if(w.length===y.length){let R=!0;for(let I=0;I<w.length;I++)if(w[I]!==y[I]){R=!1;break}if(R)return}}this.rebuildGroup(c)}computeRules(o,a,c,d){const p=Ca(Nr(this.rules,a,c,d)),g={name:this.componentId+o,rules:d(p,"")};return this.instanceRules.set(o,g),g}rebuildGroup(o){const a=this.componentId;o.clearRules(a);for(const c of this.instanceRules.values())o.insertRules(a,c.name,c.rules)}}function Z0(t,...o){const a=vu(t,...o),c=`sc-global-${gu(JSON.stringify(a))}`,d=new J0(a,c),p=w=>{const y=Nh(),R=Pt.useContext(zs);let I;{const A=Pt.useRef(null);A.current===null&&(A.current=y.styleSheet.allocateGSInstance(c)),I=A.current}y.styleSheet.server&&g(I,w,y.styleSheet,R,y.stylis);{const A=d.isStatic?[I,y.styleSheet,d]:[I,w,y.styleSheet,R,y.stylis,d],L=Pt.useRef(d);Pt.useLayoutEffect(()=>{y.styleSheet.server||(L.current!==d&&(y.styleSheet.clearRules(c),L.current=d),g(I,w,y.styleSheet,R,y.stylis))},A),Pt.useLayoutEffect(()=>()=>{y.styleSheet.server||d.removeStyles(I,y.styleSheet)},[I,y.styleSheet,d])}return y.styleSheet.server&&d.instanceRules.delete(I),null};function g(w,y,R,I,A){if(d.isStatic)d.renderStyles(w,f0,R,A);else{const L=Object.assign(Object.assign({},y),{theme:fh(y,I,p.defaultProps)});d.renderStyles(w,L,R,A)}}return Pt.memo(p)}var Ih;class ex{constructor(o,a){this[Ih]=!0,this.inject=(c,d=Yc)=>{const p=this.getName(d);if(!c.hasNameForId(this.id,p)){const g=d(this.rules,p,"@keyframes");c.insertRules(this.id,p,g)}},this.name=o,this.id=dh+o,this.rules=a,Is(this.id),yu(this,()=>{throw tr(12,String(this.name))})}getName(o=Yc){return o.hash?this.name+mu(+o.hash>>>0):this.name}}function Bs(t,...o){const a=Ca(vu(t,...o)),c=gu(a);return new ex(c,a)}Ih=bh;const oe={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},tx={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function bu(t,o="2.3.0"){if(!t||typeof t!="string")return!1;const a=p=>{const g=String(p).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return g?[Number(g[1]),Number(g[2]),Number(g[3]||0)]:null},c=a(t),d=a(o);if(!c||!d)return!1;for(let p=0;p<3;p+=1){if(c[p]<d[p])return!0;if(c[p]>d[p])return!1}return!1}function le(t){if(!t||typeof t!="string")return t||"";if(!t.includes("Ã")&&!t.includes("Â"))return t;try{const o=new Uint8Array(t.length);for(let c=0;c<t.length;c++)o[c]=t.charCodeAt(c)&255;const a=new TextDecoder("utf-8",{fatal:!1}).decode(o);if(!a.includes("�"))return a}catch{}return t.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const ma=Z0`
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
`,Bn=Object.create(null);Bn.open="0";Bn.close="1";Bn.ping="2";Bn.pong="3";Bn.message="4";Bn.upgrade="5";Bn.noop="6";const ga=Object.create(null);Object.keys(Bn).forEach(t=>{ga[Bn[t]]=t});const Xc={type:"error",data:"parser error"},$h=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Th=typeof ArrayBuffer=="function",Rh=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t&&t.buffer instanceof ArrayBuffer,wu=({type:t,data:o},a,c)=>$h&&o instanceof Blob?a?c(o):bp(o,c):Th&&(o instanceof ArrayBuffer||Rh(o))?a?c(o):bp(new Blob([o]),c):c(Bn[t]+(o||"")),bp=(t,o)=>{const a=new FileReader;return a.onload=function(){const c=a.result.split(",")[1];o("b"+(c||""))},a.readAsDataURL(t)};function wp(t){return t instanceof Uint8Array?t:t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}let Cc;function nx(t,o){if($h&&t.data instanceof Blob)return t.data.arrayBuffer().then(wp).then(o);if(Th&&(t.data instanceof ArrayBuffer||Rh(t.data)))return o(wp(t.data));wu(t,!1,a=>{Cc||(Cc=new TextEncoder),o(Cc.encode(a))})}const Sp="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ts=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let t=0;t<Sp.length;t++)Ts[Sp.charCodeAt(t)]=t;const rx=t=>{let o=t.length*.75,a=t.length,c,d=0,p,g,w,y;t[t.length-1]==="="&&(o--,t[t.length-2]==="="&&o--);const R=new ArrayBuffer(o),I=new Uint8Array(R);for(c=0;c<a;c+=4)p=Ts[t.charCodeAt(c)],g=Ts[t.charCodeAt(c+1)],w=Ts[t.charCodeAt(c+2)],y=Ts[t.charCodeAt(c+3)],I[d++]=p<<2|g>>4,I[d++]=(g&15)<<4|w>>2,I[d++]=(w&3)<<6|y&63;return R},ox=typeof ArrayBuffer=="function",Su=(t,o)=>{if(typeof t!="string")return{type:"message",data:Ah(t,o)};const a=t.charAt(0);return a==="b"?{type:"message",data:sx(t.substring(1),o)}:ga[a]?t.length>1?{type:ga[a],data:t.substring(1)}:{type:ga[a]}:Xc},sx=(t,o)=>{if(ox){const a=rx(t);return Ah(a,o)}else return{base64:!0,data:t}},Ah=(t,o)=>{switch(o){case"blob":return t instanceof Blob?t:new Blob([t]);case"arraybuffer":default:return t instanceof ArrayBuffer?t:t.buffer}},Lh="",ix=(t,o)=>{const a=t.length,c=new Array(a);let d=0;t.forEach((p,g)=>{wu(p,!1,w=>{c[g]=w,++d===a&&o(c.join(Lh))})})},ax=(t,o)=>{const a=t.split(Lh),c=[];for(let d=0;d<a.length;d++){const p=Su(a[d],o);if(c.push(p),p.type==="error")break}return c};function lx(){return new TransformStream({transform(t,o){nx(t,a=>{const c=a.length;let d;if(c<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,c);else if(c<65536){d=new Uint8Array(3);const p=new DataView(d.buffer);p.setUint8(0,126),p.setUint16(1,c)}else{d=new Uint8Array(9);const p=new DataView(d.buffer);p.setUint8(0,127),p.setBigUint64(1,BigInt(c))}t.data&&typeof t.data!="string"&&(d[0]|=128),o.enqueue(d),o.enqueue(a)})}})}let Ec;function Yi(t){return t.reduce((o,a)=>o+a.length,0)}function Qi(t,o){if(t[0].length===o)return t.shift();const a=new Uint8Array(o);let c=0;for(let d=0;d<o;d++)a[d]=t[0][c++],c===t[0].length&&(t.shift(),c=0);return t.length&&c<t[0].length&&(t[0]=t[0].slice(c)),a}function cx(t,o){Ec||(Ec=new TextDecoder);const a=[];let c=0,d=-1,p=!1;return new TransformStream({transform(g,w){for(a.push(g);;){if(c===0){if(Yi(a)<1)break;const y=Qi(a,1);p=(y[0]&128)===128,d=y[0]&127,d<126?c=3:d===126?c=1:c=2}else if(c===1){if(Yi(a)<2)break;const y=Qi(a,2);d=new DataView(y.buffer,y.byteOffset,y.length).getUint16(0),c=3}else if(c===2){if(Yi(a)<8)break;const y=Qi(a,8),R=new DataView(y.buffer,y.byteOffset,y.length),I=R.getUint32(0);if(I>Math.pow(2,21)-1){w.enqueue(Xc);break}d=I*Math.pow(2,32)+R.getUint32(4),c=3}else{if(Yi(a)<d)break;const y=Qi(a,d);w.enqueue(Su(p?y:Ec.decode(y),o)),c=0}if(d===0||d>t){w.enqueue(Xc);break}}}})}const Ph=4;function yt(t){if(t)return ux(t)}function ux(t){for(var o in yt.prototype)t[o]=yt.prototype[o];return t}yt.prototype.on=yt.prototype.addEventListener=function(t,o){return this._callbacks=this._callbacks||{},(this._callbacks["$"+t]=this._callbacks["$"+t]||[]).push(o),this};yt.prototype.once=function(t,o){function a(){this.off(t,a),o.apply(this,arguments)}return a.fn=o,this.on(t,a),this};yt.prototype.off=yt.prototype.removeListener=yt.prototype.removeAllListeners=yt.prototype.removeEventListener=function(t,o){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var a=this._callbacks["$"+t];if(!a)return this;if(arguments.length==1)return delete this._callbacks["$"+t],this;for(var c,d=0;d<a.length;d++)if(c=a[d],c===o||c.fn===o){a.splice(d,1);break}return a.length===0&&delete this._callbacks["$"+t],this};yt.prototype.emit=function(t){this._callbacks=this._callbacks||{};for(var o=new Array(arguments.length-1),a=this._callbacks["$"+t],c=1;c<arguments.length;c++)o[c-1]=arguments[c];if(a){a=a.slice(0);for(var c=0,d=a.length;c<d;++c)a[c].apply(this,o)}return this};yt.prototype.emitReserved=yt.prototype.emit;yt.prototype.listeners=function(t){return this._callbacks=this._callbacks||{},this._callbacks["$"+t]||[]};yt.prototype.hasListeners=function(t){return!!this.listeners(t).length};const Ra=typeof Promise=="function"&&typeof Promise.resolve=="function"?o=>Promise.resolve().then(o):(o,a)=>a(o,0),yn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),dx="arraybuffer";function Oh(t,...o){return o.reduce((a,c)=>(t.hasOwnProperty(c)&&(a[c]=t[c]),a),{})}const fx=yn.setTimeout,px=yn.clearTimeout;function Aa(t,o){o.useNativeTimers?(t.setTimeoutFn=fx.bind(yn),t.clearTimeoutFn=px.bind(yn)):(t.setTimeoutFn=yn.setTimeout.bind(yn),t.clearTimeoutFn=yn.clearTimeout.bind(yn))}const hx=1.33;function mx(t){return typeof t=="string"?gx(t):Math.ceil((t.byteLength||t.size)*hx)}function gx(t){let o=0,a=0;for(let c=0,d=t.length;c<d;c++)o=t.charCodeAt(c),o<128?a+=1:o<2048?a+=2:o<55296||o>=57344?a+=3:(c++,a+=4);return a}function Mh(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function xx(t){let o="";for(let a in t)t.hasOwnProperty(a)&&(o.length&&(o+="&"),o+=encodeURIComponent(a)+"="+encodeURIComponent(t[a]));return o}function yx(t){let o={},a=t.split("&");for(let c=0,d=a.length;c<d;c++){let p=a[c].split("=");o[decodeURIComponent(p[0])]=decodeURIComponent(p[1])}return o}class vx extends Error{constructor(o,a,c){super(o),this.description=a,this.context=c,this.type="TransportError"}}class ku extends yt{constructor(o){super(),this.writable=!1,Aa(this,o),this.opts=o,this.query=o.query,this.socket=o.socket,this.supportsBinary=!o.forceBase64}onError(o,a,c){return super.emitReserved("error",new vx(o,a,c)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(o){this.readyState==="open"&&this.write(o)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(o){const a=Su(o,this.socket.binaryType);this.onPacket(a)}onPacket(o){super.emitReserved("packet",o)}onClose(o){this.readyState="closed",super.emitReserved("close",o)}pause(o){}createUri(o,a={}){return o+"://"+this._hostname()+this._port()+this.opts.path+this._query(a)}_hostname(){const o=this.opts.hostname;return o.indexOf(":")===-1?o:"["+o+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(o){const a=xx(o);return a.length?"?"+a:""}}class bx extends ku{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(o){this.readyState="pausing";const a=()=>{this.readyState="paused",o()};if(this._polling||!this.writable){let c=0;this._polling&&(c++,this.once("pollComplete",function(){--c||a()})),this.writable||(c++,this.once("drain",function(){--c||a()}))}else a()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(o){const a=c=>{if(this.readyState==="opening"&&c.type==="open"&&this.onOpen(),c.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(c)};ax(o,this.socket.binaryType).forEach(a),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const o=()=>{this.write([{type:"close"}])};this.readyState==="open"?o():this.once("open",o)}write(o){this.writable=!1,ix(o,a=>{this.doWrite(a,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const o=this.opts.secure?"https":"http",a=this.query||{};return this.opts.timestampRequests!==!1&&(a[this.opts.timestampParam]=Mh()),!this.supportsBinary&&!a.sid&&(a.b64=1),this.createUri(o,a)}}let zh=!1;try{zh=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const wx=zh;function Sx(){}class kx extends bx{constructor(o){if(super(o),typeof location<"u"){const a=location.protocol==="https:";let c=location.port;c||(c=a?"443":"80"),this.xd=typeof location<"u"&&o.hostname!==location.hostname||c!==o.port}}doWrite(o,a){const c=this.request({method:"POST",data:o});c.on("success",a),c.on("error",(d,p)=>{this.onError("xhr post error",d,p)})}doPoll(){const o=this.request();o.on("data",this.onData.bind(this)),o.on("error",(a,c)=>{this.onError("xhr poll error",a,c)}),this.pollXhr=o}}class Dn extends yt{constructor(o,a,c){super(),this.createRequest=o,Aa(this,c),this._opts=c,this._method=c.method||"GET",this._uri=a,this._data=c.data!==void 0?c.data:null,this._create()}_create(){var o;const a=Oh(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");a.xdomain=!!this._opts.xd;const c=this._xhr=this.createRequest(a);try{c.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){c.setDisableHeaderCheck&&c.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&c.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{c.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{c.setRequestHeader("Accept","*/*")}catch{}(o=this._opts.cookieJar)===null||o===void 0||o.addCookies(c),"withCredentials"in c&&(c.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(c.timeout=this._opts.requestTimeout),c.onreadystatechange=()=>{var d;c.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(c.getResponseHeader("set-cookie"))),c.readyState===4&&(c.status===200||c.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof c.status=="number"?c.status:0)},0))},c.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Dn.requestsCount++,Dn.requests[this._index]=this)}_onError(o){this.emitReserved("error",o,this._xhr),this._cleanup(!0)}_cleanup(o){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Sx,o)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Dn.requests[this._index],this._xhr=null}}_onLoad(){const o=this._xhr.responseText;o!==null&&(this.emitReserved("data",o),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Dn.requestsCount=0;Dn.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",kp);else if(typeof addEventListener=="function"){const t="onpagehide"in yn?"pagehide":"unload";addEventListener(t,kp,!1)}}function kp(){for(let t in Dn.requests)Dn.requests.hasOwnProperty(t)&&Dn.requests[t].abort()}const jx=(function(){const t=Fh({xdomain:!1});return t&&t.responseType!==null})();class Cx extends kx{constructor(o){super(o);const a=o&&o.forceBase64;this.supportsBinary=jx&&!a}request(o={}){return Object.assign(o,{xd:this.xd},this.opts),new Dn(Fh,this.uri(),o)}}function Fh(t){const o=t.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!o||wx))return new XMLHttpRequest}catch{}if(!o)try{return new yn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Dh=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Ex extends ku{get name(){return"websocket"}doOpen(){const o=this.uri(),a=this.opts.protocols,c=Dh?{}:Oh(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(c.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(o,a,c)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=o=>this.onClose({description:"websocket connection closed",context:o}),this.ws.onmessage=o=>this.onData(o.data),this.ws.onerror=o=>this.onError("websocket error",o)}write(o){this.writable=!1;for(let a=0;a<o.length;a++){const c=o[a],d=a===o.length-1;wu(c,this.supportsBinary,p=>{try{this.doWrite(c,p)}catch{}d&&Ra(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const o=this.opts.secure?"wss":"ws",a=this.query||{};return this.opts.timestampRequests&&(a[this.opts.timestampParam]=Mh()),this.supportsBinary||(a.b64=1),this.createUri(o,a)}}const Nc=yn.WebSocket||yn.MozWebSocket;class Nx extends Ex{createSocket(o,a,c){return Dh?new Nc(o,a,c):a?new Nc(o,a):new Nc(o)}doWrite(o,a){this.ws.send(a)}}class _x extends ku{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(o){return this.emitReserved("error",o)}this._transport.closed.then(()=>{this.onClose()}).catch(o=>{this.onError("webtransport error",o)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(o=>{const a=cx(Number.MAX_SAFE_INTEGER,this.socket.binaryType),c=o.readable.pipeThrough(a).getReader(),d=lx();d.readable.pipeTo(o.writable),this._writer=d.writable.getWriter();const p=()=>{c.read().then(({done:w,value:y})=>{w||(this.onPacket(y),p())}).catch(w=>{})};p();const g={type:"open"};this.query.sid&&(g.data=`{"sid":"${this.query.sid}"}`),this._writer.write(g).then(()=>this.onOpen())})})}write(o){this.writable=!1;for(let a=0;a<o.length;a++){const c=o[a],d=a===o.length-1;this._writer.write(c).then(()=>{d&&Ra(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var o;(o=this._transport)===null||o===void 0||o.close()}}const Ix={websocket:Nx,webtransport:_x,polling:Cx},$x=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Tx=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Jc(t){if(t.length>8e3)throw"URI too long";const o=t,a=t.indexOf("["),c=t.indexOf("]");a!=-1&&c!=-1&&(t=t.substring(0,a)+t.substring(a,c).replace(/:/g,";")+t.substring(c,t.length));let d=$x.exec(t||""),p={},g=14;for(;g--;)p[Tx[g]]=d[g]||"";return a!=-1&&c!=-1&&(p.source=o,p.host=p.host.substring(1,p.host.length-1).replace(/;/g,":"),p.authority=p.authority.replace("[","").replace("]","").replace(/;/g,":"),p.ipv6uri=!0),p.pathNames=Rx(p,p.path),p.queryKey=Ax(p,p.query),p}function Rx(t,o){const a=/\/{2,9}/g,c=o.replace(a,"/").split("/");return(o.slice(0,1)=="/"||o.length===0)&&c.splice(0,1),o.slice(-1)=="/"&&c.splice(c.length-1,1),c}function Ax(t,o){const a={};return o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(c,d,p){d&&(a[d]=p)}),a}const Zc=typeof addEventListener=="function"&&typeof removeEventListener=="function",xa=[];Zc&&addEventListener("offline",()=>{xa.forEach(t=>t())},!1);let Bh=class jo extends yt{constructor(o,a={}){var c,d;if(super(),this.binaryType=dx,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,o&&typeof o=="object"&&(a=o,o=null),o){const p=Jc(o);a.hostname=p.host,a.secure=p.protocol==="https"||p.protocol==="wss",a.port=p.port,p.query&&(a.query=p.query)}else a.host&&(a.hostname=Jc(a.host).host);if(Aa(this,a),this.secure=a.secure!=null?a.secure:typeof location<"u"&&location.protocol==="https:",a.hostname&&!a.port&&(a.port=this.secure?"443":"80"),this.hostname=a.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=a.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),a.transportImplementations&&a.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");a.transportImplementations||!((c=a.transports)===null||c===void 0)&&c.length&&typeof a.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=a.transportImplementations)!==null&&d!==void 0?d:a.transports).forEach(p=>{const g=p.prototype.name;this.transports.push(g),this._transportsByName[g]=p})):(this.transports=a.transports?[...a.transports]:["polling","websocket","webtransport"],this._transportsByName=Ix),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},a),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=yx(this.opts.query)),Zc&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},xa.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(o){const a=Object.assign({},this.opts.query);a.EIO=Ph,a.transport=o,this.id&&(a.sid=this.id);const c=Object.assign({},this.opts,{query:a,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[o]);return new this._transportsByName[o](c)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const o=this.opts.rememberUpgrade&&jo.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const a=this.createTransport(o);a.open(),this.setTransport(a)}setTransport(o){this.transport&&this.transport.removeAllListeners(),this.transport=o,o.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",a=>this._onClose("transport close",a))}_probe(o){let a=this.createTransport(o),c=!1;jo.priorWebsocketSuccess=!1;const d=()=>{c||(a.send([{type:"ping",data:"probe"}]),a.once("packet",A=>{if(!c)if(A.type==="pong"&&A.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",a),!a)return;jo.priorWebsocketSuccess=a.name==="websocket",this.transport.pause(()=>{c||this.readyState!=="closed"&&(I(),this.setTransport(a),a.send([{type:"upgrade"}]),this.emitReserved("upgrade",a),a=null,this.upgrading=!1,this.flush())})}else{const L=new Error("probe error");L.transport=a.name,this.emitReserved("upgradeError",L)}}))};function p(){c||(c=!0,I(),a.close(),a=null)}const g=A=>{const L=new Error("probe error: "+A);L.transport=a.name,p(),this.emitReserved("upgradeError",L)};function w(){g("transport closed")}function y(){g("socket closed")}function R(A){a&&A.name!==a.name&&p()}const I=()=>{a.removeListener("open",d),a.removeListener("error",g),a.removeListener("close",w),this.off("close",y),this.off("upgrading",R)};a.once("open",d),a.once("error",g),a.once("close",w),this.once("close",y),this.once("upgrading",R),this._upgrades.indexOf("webtransport")!==-1&&o!=="webtransport"?this.setTimeoutFn(()=>{c||a.open()},200):a.open()}onOpen(){if(this.readyState="open",jo.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let o=0;o<this._upgrades.length;o++)this._probe(this._upgrades[o])}_onPacket(o){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",o),this.emitReserved("heartbeat"),o.type){case"open":this.onHandshake(JSON.parse(o.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const a=new Error("server error");a.code=o.data,this._onError(a);break;case"message":this.emitReserved("data",o.data),this.emitReserved("message",o.data);break}}onHandshake(o){this.emitReserved("handshake",o),this.id=o.sid,this.transport.query.sid=o.sid,this._upgrades=this._filterUpgrades(o.upgrades),this._pingInterval=o.pingInterval,this._pingTimeout=o.pingTimeout,this._maxPayload=o.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const o=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+o,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},o),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const o=this._getWritablePackets();this.transport.send(o),this._prevBufferLen=o.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let a=1;for(let c=0;c<this.writeBuffer.length;c++){const d=this.writeBuffer[c].data;if(d&&(a+=mx(d)),c>0&&a>this._maxPayload)return this.writeBuffer.slice(0,c);a+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const o=Date.now()>this._pingTimeoutTime;return o&&(this._pingTimeoutTime=0,Ra(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),o}write(o,a,c){return this._sendPacket("message",o,a,c),this}send(o,a,c){return this._sendPacket("message",o,a,c),this}_sendPacket(o,a,c,d){if(typeof a=="function"&&(d=a,a=void 0),typeof c=="function"&&(d=c,c=null),this.readyState==="closing"||this.readyState==="closed")return;c=c||{},c.compress=c.compress!==!1;const p={type:o,data:a,options:c};this.emitReserved("packetCreate",p),this.writeBuffer.push(p),d&&this.once("flush",d),this.flush()}close(){const o=()=>{this._onClose("forced close"),this.transport.close()},a=()=>{this.off("upgrade",a),this.off("upgradeError",a),o()},c=()=>{this.once("upgrade",a),this.once("upgradeError",a)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?c():o()}):this.upgrading?c():o()),this}_onError(o){if(jo.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",o),this._onClose("transport error",o)}_onClose(o,a){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Zc&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const c=xa.indexOf(this._offlineEventListener);c!==-1&&xa.splice(c,1)}this.readyState="closed",this.id=null,this.emitReserved("close",o,a),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(o){const a=[];for(let c=0;c<o.length;c++)~this.transports.indexOf(o[c])&&a.push(o[c]);return a}};Bh.protocol=Ph;function Lx(t,o="",a){let c=t;a=a||typeof location<"u"&&location,t==null&&(t=a.protocol+"//"+a.host),typeof t=="string"&&(t.charAt(0)==="/"&&(t.charAt(1)==="/"?t=a.protocol+t:t=a.host+t),/^(https?|wss?):\/\//.test(t)||(typeof a<"u"?t=a.protocol+"//"+t:t="https://"+t),c=Jc(t)),c.port||(/^(http|ws)$/.test(c.protocol)?c.port="80":/^(http|ws)s$/.test(c.protocol)&&(c.port="443")),c.path=c.path||"/";const p=c.host.indexOf(":")!==-1?"["+c.host+"]":c.host;return c.id=c.protocol+"://"+p+":"+c.port+o,c.href=c.protocol+"://"+p+(a&&a.port===c.port?"":":"+c.port),c}const Px=typeof ArrayBuffer=="function",Ox=t=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(t):t.buffer instanceof ArrayBuffer,Uh=Object.prototype.toString,Mx=typeof Blob=="function"||typeof Blob<"u"&&Uh.call(Blob)==="[object BlobConstructor]",zx=typeof File=="function"||typeof File<"u"&&Uh.call(File)==="[object FileConstructor]";function ju(t){return Px&&(t instanceof ArrayBuffer||Ox(t))||Mx&&t instanceof Blob||zx&&t instanceof File}function ya(t,o){if(!t||typeof t!="object")return!1;if(Array.isArray(t)){for(let a=0,c=t.length;a<c;a++)if(ya(t[a]))return!0;return!1}if(ju(t))return!0;if(t.toJSON&&typeof t.toJSON=="function"&&arguments.length===1)return ya(t.toJSON(),!0);for(const a in t)if(Object.prototype.hasOwnProperty.call(t,a)&&ya(t[a]))return!0;return!1}function Fx(t){const o=[],a=t.data,c=t;return c.data=va(a,o),c.attachments=o.length,{packet:c,buffers:o}}function va(t,o,a){if(!t)return t;if(ju(t)){const c={_placeholder:!0,num:o.length};return o.push(t),c}else if(Array.isArray(t)){const c=new Array(t.length);for(let d=0;d<t.length;d++)c[d]=va(t[d],o);return c}else if(typeof t=="object"&&!(t instanceof Date)){if(t.toJSON&&typeof t.toJSON=="function"&&!a)return va(t.toJSON(),o,!0);const c={};for(const d in t)Object.prototype.hasOwnProperty.call(t,d)&&(c[d]=va(t[d],o));return c}return t}function Dx(t,o){return t.data=eu(t.data,o),delete t.attachments,t}function eu(t,o){if(!t)return t;if(t&&t._placeholder===!0){if(typeof t.num=="number"&&t.num>=0&&t.num<o.length)return o[t.num];throw new Error("illegal attachments")}else if(Array.isArray(t))for(let a=0;a<t.length;a++)t[a]=eu(t[a],o);else if(typeof t=="object")for(const a in t)Object.prototype.hasOwnProperty.call(t,a)&&(t[a]=eu(t[a],o));return t}const Bx=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Pe;(function(t){t[t.CONNECT=0]="CONNECT",t[t.DISCONNECT=1]="DISCONNECT",t[t.EVENT=2]="EVENT",t[t.ACK=3]="ACK",t[t.CONNECT_ERROR=4]="CONNECT_ERROR",t[t.BINARY_EVENT=5]="BINARY_EVENT",t[t.BINARY_ACK=6]="BINARY_ACK"})(Pe||(Pe={}));class Ux{constructor(o){this.replacer=o}encode(o){return(o.type===Pe.EVENT||o.type===Pe.ACK)&&ya(o)?this.encodeAsBinary({type:o.type===Pe.EVENT?Pe.BINARY_EVENT:Pe.BINARY_ACK,nsp:o.nsp,data:o.data,id:o.id}):[this.encodeAsString(o)]}encodeAsString(o){let a=""+o.type;return(o.type===Pe.BINARY_EVENT||o.type===Pe.BINARY_ACK)&&(a+=o.attachments+"-"),o.nsp&&o.nsp!=="/"&&(a+=o.nsp+","),o.id!=null&&(a+=o.id),o.data!=null&&(a+=JSON.stringify(o.data,this.replacer)),a}encodeAsBinary(o){const a=Fx(o),c=this.encodeAsString(a.packet),d=a.buffers;return d.unshift(c),d}}class Cu extends yt{constructor(o){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof o=="function"?{reviver:o}:o)}add(o){let a;if(typeof o=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");a=this.decodeString(o);const c=a.type===Pe.BINARY_EVENT;c||a.type===Pe.BINARY_ACK?(a.type=c?Pe.EVENT:Pe.ACK,this.reconstructor=new Hx(a)):super.emitReserved("decoded",a)}else if(ju(o)||o.base64)if(this.reconstructor)a=this.reconstructor.takeBinaryData(o),a&&(this.reconstructor=null,super.emitReserved("decoded",a));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+o)}decodeString(o){let a=0;const c={type:Number(o.charAt(0))};if(Pe[c.type]===void 0)throw new Error("unknown packet type "+c.type);if(c.type===Pe.BINARY_EVENT||c.type===Pe.BINARY_ACK){const p=a+1;for(;o.charAt(++a)!=="-"&&a!=o.length;);const g=o.substring(p,a);if(g!=Number(g)||o.charAt(a)!=="-")throw new Error("Illegal attachments");const w=Number(g);if(!Vx(w)||w<1)throw new Error("Illegal attachments");if(w>this.opts.maxAttachments)throw new Error("too many attachments");c.attachments=w}if(o.charAt(a+1)==="/"){const p=a+1;for(;++a&&!(o.charAt(a)===","||a===o.length););c.nsp=o.substring(p,a)}else c.nsp="/";const d=o.charAt(a+1);if(d!==""&&Number(d)==d){const p=a+1;for(;++a;){const g=o.charAt(a);if(g==null||Number(g)!=g){--a;break}if(a===o.length)break}c.id=Number(o.substring(p,a+1))}if(o.charAt(++a)){const p=this.tryParse(o.substr(a));if(Cu.isPayloadValid(c.type,p))c.data=p;else throw new Error("invalid payload")}return c}tryParse(o){try{return JSON.parse(o,this.opts.reviver)}catch{return!1}}static isPayloadValid(o,a){switch(o){case Pe.CONNECT:return jp(a);case Pe.DISCONNECT:return a===void 0;case Pe.CONNECT_ERROR:return typeof a=="string"||jp(a);case Pe.EVENT:case Pe.BINARY_EVENT:return Array.isArray(a)&&(typeof a[0]=="number"||typeof a[0]=="string"&&Bx.indexOf(a[0])===-1);case Pe.ACK:case Pe.BINARY_ACK:return Array.isArray(a)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Hx{constructor(o){this.packet=o,this.buffers=[],this.reconPack=o}takeBinaryData(o){if(this.buffers.push(o),this.buffers.length===this.reconPack.attachments){const a=Dx(this.reconPack,this.buffers);return this.finishedReconstruction(),a}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Vx=Number.isInteger||function(t){return typeof t=="number"&&isFinite(t)&&Math.floor(t)===t};function jp(t){return Object.prototype.toString.call(t)==="[object Object]"}const Wx=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Cu,Encoder:Ux,get PacketType(){return Pe}},Symbol.toStringTag,{value:"Module"}));function $n(t,o,a){return t.on(o,a),function(){t.off(o,a)}}const Gx=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Hh extends yt{constructor(o,a,c){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=o,this.nsp=a,c&&c.auth&&(this.auth=c.auth),this._opts=Object.assign({},c),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const o=this.io;this.subs=[$n(o,"open",this.onopen.bind(this)),$n(o,"packet",this.onpacket.bind(this)),$n(o,"error",this.onerror.bind(this)),$n(o,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...o){return o.unshift("message"),this.emit.apply(this,o),this}emit(o,...a){var c,d,p;if(Gx.hasOwnProperty(o))throw new Error('"'+o.toString()+'" is a reserved event name');if(a.unshift(o),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(a),this;const g={type:Pe.EVENT,data:a};if(g.options={},g.options.compress=this.flags.compress!==!1,typeof a[a.length-1]=="function"){const I=this.ids++,A=a.pop();this._registerAckCallback(I,A),g.id=I}const w=(d=(c=this.io.engine)===null||c===void 0?void 0:c.transport)===null||d===void 0?void 0:d.writable,y=this.connected&&!(!((p=this.io.engine)===null||p===void 0)&&p._hasPingExpired());return this.flags.volatile&&!w||(y?(this.notifyOutgoingListeners(g),this.packet(g)):this.sendBuffer.push(g)),this.flags={},this}_registerAckCallback(o,a){var c;const d=(c=this.flags.timeout)!==null&&c!==void 0?c:this._opts.ackTimeout;if(d===void 0){this.acks[o]=a;return}const p=this.io.setTimeoutFn(()=>{delete this.acks[o];for(let w=0;w<this.sendBuffer.length;w++)this.sendBuffer[w].id===o&&this.sendBuffer.splice(w,1);a.call(this,new Error("operation has timed out"))},d),g=(...w)=>{this.io.clearTimeoutFn(p),a.apply(this,w)};g.withError=!0,this.acks[o]=g}emitWithAck(o,...a){return new Promise((c,d)=>{const p=(g,w)=>g?d(g):c(w);p.withError=!0,a.push(p),this.emit(o,...a)})}_addToQueue(o){let a;typeof o[o.length-1]=="function"&&(a=o.pop());const c={id:this._queueSeq++,tryCount:0,pending:!1,args:o,flags:Object.assign({fromQueue:!0},this.flags)};o.push((d,...p)=>(this._queue[0],d!==null?c.tryCount>this._opts.retries&&(this._queue.shift(),a&&a(d)):(this._queue.shift(),a&&a(null,...p)),c.pending=!1,this._drainQueue())),this._queue.push(c),this._drainQueue()}_drainQueue(o=!1){if(!this.connected||this._queue.length===0)return;const a=this._queue[0];a.pending&&!o||(a.pending=!0,a.tryCount++,this.flags=a.flags,this.emit.apply(this,a.args))}packet(o){o.nsp=this.nsp,this.io._packet(o)}onopen(){typeof this.auth=="function"?this.auth(o=>{this._sendConnectPacket(o)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(o){this.packet({type:Pe.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},o):o})}onerror(o){this.connected||this.emitReserved("connect_error",o)}onclose(o,a){this.connected=!1,delete this.id,this.emitReserved("disconnect",o,a),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(o=>{if(!this.sendBuffer.some(c=>String(c.id)===o)){const c=this.acks[o];delete this.acks[o],c.withError&&c.call(this,new Error("socket has been disconnected"))}})}onpacket(o){if(o.nsp===this.nsp)switch(o.type){case Pe.CONNECT:o.data&&o.data.sid?this.onconnect(o.data.sid,o.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Pe.EVENT:case Pe.BINARY_EVENT:this.onevent(o);break;case Pe.ACK:case Pe.BINARY_ACK:this.onack(o);break;case Pe.DISCONNECT:this.ondisconnect();break;case Pe.CONNECT_ERROR:this.destroy();const c=new Error(o.data.message);c.data=o.data.data,this.emitReserved("connect_error",c);break}}onevent(o){const a=o.data||[];o.id!=null&&a.push(this.ack(o.id)),this.connected?this.emitEvent(a):this.receiveBuffer.push(Object.freeze(a))}emitEvent(o){if(this._anyListeners&&this._anyListeners.length){const a=this._anyListeners.slice();for(const c of a)c.apply(this,o)}super.emit.apply(this,o),this._pid&&o.length&&typeof o[o.length-1]=="string"&&(this._lastOffset=o[o.length-1])}ack(o){const a=this;let c=!1;return function(...d){c||(c=!0,a.packet({type:Pe.ACK,id:o,data:d}))}}onack(o){const a=this.acks[o.id];typeof a=="function"&&(delete this.acks[o.id],a.withError&&o.data.unshift(null),a.apply(this,o.data))}onconnect(o,a){this.id=o,this.recovered=a&&this._pid===a,this._pid=a,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(o=>this.emitEvent(o)),this.receiveBuffer=[],this.sendBuffer.forEach(o=>{this.notifyOutgoingListeners(o),this.packet(o)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(o=>o()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Pe.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(o){return this.flags.compress=o,this}get volatile(){return this.flags.volatile=!0,this}timeout(o){return this.flags.timeout=o,this}onAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(o),this}prependAny(o){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(o),this}offAny(o){if(!this._anyListeners)return this;if(o){const a=this._anyListeners;for(let c=0;c<a.length;c++)if(o===a[c])return a.splice(c,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(o),this}prependAnyOutgoing(o){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(o),this}offAnyOutgoing(o){if(!this._anyOutgoingListeners)return this;if(o){const a=this._anyOutgoingListeners;for(let c=0;c<a.length;c++)if(o===a[c])return a.splice(c,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(o){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const a=this._anyOutgoingListeners.slice();for(const c of a)c.apply(this,o.data)}}}function Po(t){t=t||{},this.ms=t.min||100,this.max=t.max||1e4,this.factor=t.factor||2,this.jitter=t.jitter>0&&t.jitter<=1?t.jitter:0,this.attempts=0}Po.prototype.duration=function(){var t=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var o=Math.random(),a=Math.floor(o*this.jitter*t);t=(Math.floor(o*10)&1)==0?t-a:t+a}return Math.min(t,this.max)|0};Po.prototype.reset=function(){this.attempts=0};Po.prototype.setMin=function(t){this.ms=t};Po.prototype.setMax=function(t){this.max=t};Po.prototype.setJitter=function(t){this.jitter=t};class tu extends yt{constructor(o,a){var c;super(),this.nsps={},this.subs=[],o&&typeof o=="object"&&(a=o,o=void 0),a=a||{},a.path=a.path||"/socket.io",this.opts=a,Aa(this,a),this.reconnection(a.reconnection!==!1),this.reconnectionAttempts(a.reconnectionAttempts||1/0),this.reconnectionDelay(a.reconnectionDelay||1e3),this.reconnectionDelayMax(a.reconnectionDelayMax||5e3),this.randomizationFactor((c=a.randomizationFactor)!==null&&c!==void 0?c:.5),this.backoff=new Po({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(a.timeout==null?2e4:a.timeout),this._readyState="closed",this.uri=o;const d=a.parser||Wx;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=a.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(o){return arguments.length?(this._reconnection=!!o,o||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(o){return o===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=o,this)}reconnectionDelay(o){var a;return o===void 0?this._reconnectionDelay:(this._reconnectionDelay=o,(a=this.backoff)===null||a===void 0||a.setMin(o),this)}randomizationFactor(o){var a;return o===void 0?this._randomizationFactor:(this._randomizationFactor=o,(a=this.backoff)===null||a===void 0||a.setJitter(o),this)}reconnectionDelayMax(o){var a;return o===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=o,(a=this.backoff)===null||a===void 0||a.setMax(o),this)}timeout(o){return arguments.length?(this._timeout=o,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(o){if(~this._readyState.indexOf("open"))return this;this.engine=new Bh(this.uri,this.opts);const a=this.engine,c=this;this._readyState="opening",this.skipReconnect=!1;const d=$n(a,"open",function(){c.onopen(),o&&o()}),p=w=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",w),o?o(w):this.maybeReconnectOnOpen()},g=$n(a,"error",p);if(this._timeout!==!1){const w=this._timeout,y=this.setTimeoutFn(()=>{d(),p(new Error("timeout")),a.close()},w);this.opts.autoUnref&&y.unref(),this.subs.push(()=>{this.clearTimeoutFn(y)})}return this.subs.push(d),this.subs.push(g),this}connect(o){return this.open(o)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const o=this.engine;this.subs.push($n(o,"ping",this.onping.bind(this)),$n(o,"data",this.ondata.bind(this)),$n(o,"error",this.onerror.bind(this)),$n(o,"close",this.onclose.bind(this)),$n(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(o){try{this.decoder.add(o)}catch(a){this.onclose("parse error",a)}}ondecoded(o){Ra(()=>{this.emitReserved("packet",o)},this.setTimeoutFn)}onerror(o){this.emitReserved("error",o)}socket(o,a){let c=this.nsps[o];return c?this._autoConnect&&!c.active&&c.connect():(c=new Hh(this,o,a),this.nsps[o]=c),c}_destroy(o){const a=Object.keys(this.nsps);for(const c of a)if(this.nsps[c].active)return;this._close()}_packet(o){const a=this.encoder.encode(o);for(let c=0;c<a.length;c++)this.engine.write(a[c],o.options)}cleanup(){this.subs.forEach(o=>o()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(o,a){var c;this.cleanup(),(c=this.engine)===null||c===void 0||c.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",o,a),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const o=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const a=this.backoff.duration();this._reconnecting=!0;const c=this.setTimeoutFn(()=>{o.skipReconnect||(this.emitReserved("reconnect_attempt",o.backoff.attempts),!o.skipReconnect&&o.open(d=>{d?(o._reconnecting=!1,o.reconnect(),this.emitReserved("reconnect_error",d)):o.onreconnect()}))},a);this.opts.autoUnref&&c.unref(),this.subs.push(()=>{this.clearTimeoutFn(c)})}}onreconnect(){const o=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",o)}}const bs={};function ba(t,o){typeof t=="object"&&(o=t,t=void 0),o=o||{};const a=Lx(t,o.path||"/socket.io"),c=a.source,d=a.id,p=a.path,g=bs[d]&&p in bs[d].nsps,w=o.forceNew||o["force new connection"]||o.multiplex===!1||g;let y;return w?y=new tu(c,o):(bs[d]||(bs[d]=new tu(c,o)),y=bs[d]),a.query&&!o.query&&(o.query=a.queryKey),y.socket(a.path,o)}Object.assign(ba,{Manager:tu,Socket:Hh,io:ba,connect:ba});const Vh="";async function Be(t,{method:o="GET",token:a,body:c,headers:d={}}={}){const p=await fetch(`${Vh}${t}`,{method:o,cache:"no-store",headers:{"Content-Type":"application/json",...a?{Authorization:`Bearer ${a}`}:{},...d},body:c?JSON.stringify(c):void 0}),g=await p.json().catch(()=>({}));if(!p.ok){const w=new Error(g.error||`Falha na requisição (${p.status})`);throw w.status=p.status,w}return g}const Ge={login(t,o){return Be("/api/auth/login",{method:"POST",body:{email:t,password:o}})},getMe(t){return Be("/api/auth/me",{token:t})},logout(t){return t?Be("/api/auth/logout",{method:"POST",token:t}).catch(()=>{}):Promise.resolve()},changePassword(t,{currentPassword:o,newPassword:a}){return Be("/api/auth/change-password",{method:"POST",token:t,body:{current_password:o,new_password:a}})},getUsers(t){return Be("/api/users",{token:t})},createUser(t,{name:o,email:a,password:c,role:d}){return Be("/api/users",{method:"POST",token:t,body:{name:o,email:a,password:c,role:d}})},updateUser(t,o,a){return Be(`/api/users/${o}`,{method:"PUT",token:t,body:a})},deleteUser(t,o){return Be(`/api/users/${o}`,{method:"DELETE",token:t})},getAuditLogs(t){return Be("/api/audit-logs",{token:t})},getInventoryChanges(t,{machineId:o,limit:a=120}={}){const c=new URLSearchParams;o&&c.set("machine_id",o),a&&c.set("limit",a);const d=c.toString();return Be(`/api/inventory/changes${d?`?${d}`:""}`,{token:t})},async downloadAgentInstaller(t){const o=await fetch(`${Vh}/api/agent/download`,{method:"GET",headers:t?{Authorization:`Bearer ${t}`}:{}});if(!o.ok){const p=await o.json().catch(()=>({})),g=new Error(p.error||`Falha ao baixar instalador (${o.status})`);throw g.status=o.status,g}const a=await o.blob(),c=window.URL.createObjectURL(a),d=document.createElement("a");d.href=c,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(c),4e3)},revokeMachine(t,o,a=!0,c=""){return Be(`/api/machines/${o}/revoke`,{method:"POST",token:t,body:{revoked:a,reason:c}})},getUnits(t){return Be("/api/units",{token:t})},createUnit(t,o){return Be("/api/units",{method:"POST",token:t,body:o})},updateUnit(t,o,a){return Be(`/api/units/${o}`,{method:"PUT",token:t,body:a})},deleteUnit(t,o,a={}){const c=new URLSearchParams;a.target_unit_id&&c.set("target_unit_id",a.target_unit_id),a.target_sector_id&&c.set("target_sector_id",a.target_sector_id);const d=c.toString();return Be(`/api/units/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:a})},createSector(t,o,a){return Be(`/api/units/${o}/sectors`,{method:"POST",token:t,body:a})},updateSector(t,o,a){return Be(`/api/sectors/${o}`,{method:"PUT",token:t,body:a})},deleteSector(t,o,a={}){const c=new URLSearchParams;a.target_sector_id&&c.set("target_sector_id",a.target_sector_id);const d=c.toString();return Be(`/api/sectors/${o}${d?`?${d}`:""}`,{method:"DELETE",token:t,body:a})},getMachines(t,{unitId:o,status:a}={}){const c=new URLSearchParams;o&&c.set("unit_id",o),a&&c.set("status",a);const d=c.toString();return Be(`/api/machines${d?`?${d}`:""}`,{token:t})},getMachineDiagnostics(t,o){return Be(`/api/machines/${o}/diagnostics`,{token:t})},refreshMachineTelemetryNow(t,o){return Be(`/api/machines/${o}/refresh-telemetry`,{method:"POST",token:t})},deleteMachine(t,o){return Be(`/api/machines/${o}`,{method:"DELETE",token:t})},getAgentVersionInfo(){return Be("/api/agent/version")},updateMachineAgent(t,o){return Be(`/api/machines/${o}/update-agent`,{method:"POST",token:t})},updateAllAgents(t){return Be("/api/agent/update-all",{method:"POST",token:t})},getMachineMessages(t,o){return Be(`/api/machines/${o}/messages`,{token:t})},sendMachineMessage(t,o,a){return Be(`/api/machines/${o}/messages`,{method:"POST",token:t,body:{message:a}})},updateMachineLocation(t,o,{unitId:a,sectorId:c}){return Be(`/api/machines/${o}/location`,{method:"POST",token:t,body:{unit_id:a,sector_id:c}})},getTaskCatalog(t){return Be("/api/catalog/tasks",{token:t})},getApprovedPrinters(t,o,a){const c=new URLSearchParams;o&&c.set("unit_id",o),a&&c.set("machine_id",a);const d=c.toString()?`?${c.toString()}`:"";return Be(`/api/printers${d}`,{token:t})},dispatchAuthorizedTask(t,{machineId:o,taskCode:a,parameters:c,reason:d}){return Be("/api/command",{method:"POST",token:t,body:{machine_id:o,task_code:a,parameters:c,reason:d}})},getAlerts(t){return Be("/api/alerts",{token:t})},simulateAgentHeartbeat({agentUuid:t,agentToken:o,inventory:a,metrics:c}){return Be("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":t,"X-Agent-Token":o},body:{agent_version:"1.0.0",inventory:a,metrics:c}})}};function qx(t,o={}){const c=ba("/dashboard",{auth:{token:t},reconnection:!0});return o.onMachineUpdated&&c.on("machine:updated",o.onMachineUpdated),o.onMachineDeleted&&c.on("machine:deleted",o.onMachineDeleted),o.onAlertTriggered&&c.on("alert:triggered",o.onAlertTriggered),o.onTaskUpdated&&c.on("task:updated",o.onTaskUpdated),o.onAgentMessage&&c.on("agent:message",o.onAgentMessage),o.onUnitsUpdated&&c.on("units:updated",o.onUnitsUpdated),o.onAuditCreated&&c.on("audit:created",o.onAuditCreated),o.onConnect&&c.on("connect",o.onConnect),o.onDisconnect&&c.on("disconnect",o.onDisconnect),c}function be({size:t=15,strokeWidth:o=1.65,children:a,...c}){return s.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...c,children:a})}function nu({size:t=24}){return s.jsxs("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[s.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),s.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Cp(t){return s.jsx(be,{...t,children:s.jsx("path",{d:"M12 5v14M5 12h14"})})}function Ep(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M12 20h9"}),s.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function ru(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M8 6V4h8v2"}),s.jsx("path",{d:"M19 6l-1 14H6L5 6"}),s.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Rs(t){return s.jsx(be,{...t,children:s.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function wa(t){return s.jsx(be,{...t,children:s.jsx("path",{d:"M6 9l6 6 6-6"})})}function Eu(t){return s.jsx(be,{...t,children:s.jsx("path",{d:"M15 18l-6-6 6-6"})})}function ou(t){return s.jsx(be,{...t,children:s.jsx("path",{d:"M9 18l6-6-6-6"})})}function Np(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),s.jsx("path",{d:"M3 3v5h5"})]})}function Kx(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M12 3v12"}),s.jsx("path",{d:"M7 10l5 5 5-5"}),s.jsx("path",{d:"M5 20h14"})]})}function Wh(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M12 16V7"}),s.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),s.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function Yx(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),s.jsx("path",{d:"M16 17l5-5-5-5"}),s.jsx("path",{d:"M21 12H9"})]})}function Gh(t){return s.jsxs(be,{...t,children:[s.jsx("circle",{cx:"11",cy:"11",r:"7"}),s.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Qx(t){return s.jsxs(be,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"7"}),s.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function No(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M6 9V3h12v6"}),s.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),s.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function su(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),s.jsx("path",{d:"M3 3v5h5"}),s.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),s.jsx("path",{d:"M21 21v-5h-5"})]})}function qh(t){return s.jsx(be,{...t,children:s.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Xx(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M4 17l6-6-6-6"}),s.jsx("path",{d:"M12 19h8"})]})}function Jx(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M22 2L11 13"}),s.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function Ea(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),s.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Zx(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),s.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),s.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function ey(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),s.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function ty(t){return s.jsxs(be,{...t,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M9 4v16"})]})}function ny(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function ry(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),s.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),s.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),s.jsx("path",{d:"M2 2l20 20"})]})}function oy(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),s.jsx("path",{d:"M9 12l2 2 4-4"})]})}function _c(t){return s.jsxs(be,{...t,children:[s.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),s.jsx("path",{d:"M8 21h8M12 17v4"})]})}function Xi(t){return s.jsxs(be,{...t,children:[s.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),s.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Fn(t){return s.jsx(be,{...t,children:s.jsx("path",{d:"M20 6L9 17l-5-5"})})}function iu(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),s.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Sa(t){return s.jsx(be,{...t,children:s.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function au(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M12 2v10"}),s.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function sy(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M22 12H2"}),s.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),s.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),s.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function iy(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),s.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),s.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function ay(t){return s.jsxs(be,{...t,children:[s.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),s.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),s.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Kh(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),s.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function Fs(t){return s.jsxs(be,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M12 7v5l3 2"})]})}function ly(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),s.jsx("path",{d:"M9 4v14M15 6v14"})]})}function cy(t){return s.jsxs(be,{...t,children:[s.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),s.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),s.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function uy(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),s.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function dy(t){return s.jsxs(be,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"3"}),s.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Ov(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"9",cy:"7",r:"4"}),s.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),s.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Mv(t){return s.jsxs(be,{...t,children:[s.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),s.jsx("path",{d:"M21 2l-9.6 9.6"}),s.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function zv(t){return s.jsxs(be,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Fv(t){return s.jsxs(be,{...t,children:[s.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),s.jsx("path",{d:"M9 21v-4h6v4"}),s.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function fy(t){return s.jsxs(be,{...t,children:[s.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),s.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function _p(t){return s.jsx(be,{...t,children:s.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function Dv(t){return s.jsxs(be,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Bv(t){return s.jsxs(be,{...t,children:[s.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),s.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Uv(t){return s.jsxs(be,{...t,children:[s.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),s.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Hv(t){return s.jsx(be,{...t,children:s.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Vv(t){return s.jsxs(be,{...t,children:[s.jsx("circle",{cx:"12",cy:"12",r:"4"}),s.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function Wv(t){return s.jsx(be,{...t,children:s.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function Ip(t){return s.jsxs(be,{...t,children:[s.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),s.jsx("path",{d:"M2 20h20"}),s.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),s.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}const py=Bs`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,hy=j.div`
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
`,my=j.section`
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
`,gy=j.header`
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
`,xy=j.div`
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
`,yy=j.div`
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
`,vy=j.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,by=j.div`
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
`,wy=j.svg`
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
    animation: ${py} 3.2s linear infinite;
  }
`,Sy=j.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Ic=j.div`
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
`,ky=j.div`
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
`,jy=j.main`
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
`,Cy=j.header`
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
`,Ey=j.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,Ny=j.div`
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
`,_y=j.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,$p=j.div`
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
`,Iy=j.button`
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
`,$y=j.div`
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
`;j.div`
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
`;const Ty=j.footer`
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
`;function Ry({onAuthenticated:t,sessionNotice:o=""}){const[a,c]=E.useState(""),[d,p]=E.useState(""),[g,w]=E.useState(!1),[y,R]=E.useState(!1),[I,A]=E.useState(""),[L,O]=E.useState("checking"),Z=!1;E.useEffect(()=>{let re=!0;const B=new AbortController;return fetch("/api/health",{signal:B.signal}).then(X=>X.ok?X.json():Promise.reject(new Error("HTTP"))).then(X=>{re&&O((X==null?void 0:X.status)==="ok"?"ok":"down")}).catch(()=>{re&&O("down")}),()=>{re=!1,B.abort()}},[]);async function Y(re){re.preventDefault(),A("");const B=a.trim();if(!B||!d){A("Informe seu e-mail e senha para continuar.");return}R(!0);try{await t(B,d)}catch(X){A((X==null?void 0:X.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{R(!1)}}const J=L==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:L==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return s.jsxs(hy,{children:[s.jsxs(my,{"aria-label":"Visão geral do Pulso RMM",children:[s.jsxs(gy,{children:[s.jsxs("div",{className:"brand-left",children:[s.jsx(nu,{size:28}),s.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),s.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),s.jsxs(xy,{children:[s.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",s.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),s.jsxs(yy,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[s.jsxs("div",{className:"topo-head",children:[s.jsx("span",{children:"Arquitetura de comunicação autenticada"}),s.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),s.jsxs(vy,{children:[s.jsxs(by,{children:[s.jsx("span",{className:"hub-icon",children:s.jsx(oy,{size:17})}),s.jsx("div",{className:"hub-title",children:"Central TI"}),s.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),s.jsxs(wy,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),s.jsxs(Sy,{children:[s.jsxs(Ic,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(_c,{size:14})}),s.jsx("span",{children:"Recepção"})]}),s.jsx("span",{className:"ep-tag",children:"REC"})]}),s.jsxs(Ic,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(_c,{size:14})}),s.jsx("span",{children:"Consultórios"})]}),s.jsx("span",{className:"ep-tag",children:"CONS"})]}),s.jsxs(Ic,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(_c,{size:14})}),s.jsx("span",{children:"Farmácia"})]}),s.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),s.jsxs(ky,{children:[s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Telemetria contínua"}),s.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Manutenção homologada"}),s.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),s.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),s.jsxs(jy,{"aria-label":"Autenticação do painel Pulso RMM",children:[s.jsxs(Cy,{children:[s.jsx(nu,{size:28}),s.jsxs("div",{children:[s.jsx("div",{className:"m-title",children:"Pulso RMM"}),s.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),s.jsxs(Ey,{children:[s.jsxs(Ny,{children:[s.jsx("h2",{children:"Entrar no painel"}),s.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(I||o)&&s.jsxs($y,{role:"alert",children:[s.jsx("span",{className:"err-icon",children:s.jsx(Ea,{size:16})}),s.jsx("span",{children:I||o})]}),s.jsxs(_y,{onSubmit:Y,noValidate:!0,children:[s.jsxs($p,{children:[s.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),s.jsx("div",{className:"input-box",children:s.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:a,onChange:re=>c(re.target.value),disabled:y,required:!0})})]}),s.jsxs($p,{$hasToggle:!0,children:[s.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),s.jsxs("div",{className:"input-box",children:[s.jsx("input",{id:"rmm-login-password",type:g?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:re=>p(re.target.value),disabled:y,required:!0}),s.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>w(re=>!re),"aria-label":g?"Ocultar senha":"Exibir senha","aria-pressed":g,disabled:y,children:g?s.jsx(ry,{size:17}):s.jsx(ny,{size:17})})]})]}),s.jsx(Iy,{type:"submit",disabled:y,children:y?"Validando credenciais...":"Entrar no painel"})]}),Z]}),s.jsxs(Ty,{children:[s.jsxs("div",{className:"health-row",children:[s.jsx("span",{className:"health-dot",style:{background:J.color}}),s.jsx("span",{children:J.label})]}),s.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const Tp=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],Ay={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:qh},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:iy},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:sy},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:ay},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:No},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Kh},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:su},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:Wh},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:No},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:au}};function ws(t){const o=Ay[t==null?void 0:t.code];return o||{group:(t==null?void 0:t.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:le((t==null?void 0:t.title)||(t==null?void 0:t.code)||"Tarefa remota"),subtitle:le((t==null?void 0:t.description)||"Comando remoto homologado"),Icon:Xx}}const Ly=Bs`
  from { opacity: 0; }
  to { opacity: 1; }
`,Py=Bs`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Nu=Bs`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,Oy={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Rp(t){const o=String(t||"2.3.0").trim(),a=o.match(/(\d+\.\d+(?:\.\d+)?)/);return a?`v${a[1]}`:`v${o}`}function Ji(t,o=80,a=92){return t>=a?oe.colors.status.CRITICAL:t>=o?oe.colors.status.WARNING:oe.colors.textPrimary}function Zi(t,o=80,a=92,c=oe.colors.brandPrimary){return t>=a?oe.colors.status.CRITICAL:t>=o?oe.colors.status.WARNING:c}const Ap=j.aside`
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
`,Lp=j.header`
  flex-shrink: 0;
  padding: 11px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,My=j.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,zy=j.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,Pp=j.span`
  font-family: ${({theme:t})=>t.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.textSecondary};
  white-space: nowrap;
`,Op=j.span`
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
`,Fy=j.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,Vr=j.button`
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
`,Mp=j.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:t})=>t.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;
`,zp=j.div`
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
`,Dy=j.button`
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
`,By=j.select`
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
`,Uy=j.div`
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
`,Hy=j.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,$c=j.button`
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
`,Vy=j.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Tc=j.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurface};
`,Wy=j.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
`,ea=j.div`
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
`,Gy=j.div`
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
`,qy=j.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,jr=j.div`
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
`,Rc=j.button`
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
`,Ky=j.div`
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
`,Yy=j.button`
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
`,Qy=j.div`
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
`,Xy=j.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,Fp=j.button`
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
`,Jy=j.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,Zy=j.div`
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
`,e1=j.div`
  display: flex;
  flex-direction: column;
`,t1=j.button`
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
      animation: ${Nu} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:t})=>t.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,n1=j.div`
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
    animation: ${({$pulsing:t})=>t?Nu:"none"} 1.2s ease-in-out infinite;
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
`,r1=j.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,o1=j.div`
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
`,s1=j.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:t})=>t?"flex-end":"flex-start"};
`,i1=j.div`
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
`,a1=j.form`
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
`,ta=j.div`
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
  animation: ${Ly} 160ms ease-out;
`,na=j.div`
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
  animation: ${Py} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ra=j.div`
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
`,oa=j.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:t,theme:o})=>t==="danger"?"rgba(200, 30, 30, 0.09)":t==="warning"?"rgba(180, 83, 9, 0.1)":o.colors.brandPrimarySubtle};
  color: ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:t==="warning"?o.colors.status.WARNING:o.colors.brandPrimary};
`,l1=j.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,Ac=j.li`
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
    animation: ${({$state:t})=>t==="active"?Nu:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:t})=>t==="pending"?500:600};
    color: ${({$state:t,theme:o})=>t==="error"?o.colors.status.CRITICAL:t==="pending"?o.colors.textMuted:o.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Dp=j.div`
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
`,Bp=j.div`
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
`,c1=j.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,u1=j.div`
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
`,d1=j.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,f1=j.label`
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
`,Lc=j.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:t,theme:o})=>t==="danger"?o.colors.status.CRITICAL:o.colors.status.WARNING};
  background: ${({$tone:t})=>t==="danger"?"rgba(200, 30, 30, 0.06)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,sa=j.div`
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
`,Zn=j.button`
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
`;function Ss(t,o=!0){const a=Math.max(0,Math.floor(Number(t||0)));if(a<60)return`${a}s`;const c=Math.floor(a/60),d=a%60;if(c<60)return o&&d>0?`${c}m ${d}s`:`${c} min`;const p=Math.floor(c/60),g=c%60;if(p<24)return g>0?`${p}h ${g}m`:`${p}h`;const w=Math.floor(p/24),y=p%24;return y>0?`${w}d ${y}h`:`${w} dia(s)`}function p1(t){const o=le(t||"").trim();if(!o)return{structured:!1,items:[],message:""};const a=o.split("|").map(p=>p.trim()).filter(Boolean),c=[];let d=a.length>=2;for(const p of a){const g=p.indexOf(":");g>0&&g<36&&g<p.length-1?c.push({label:p.slice(0,g).trim(),value:p.slice(g+1).trim()}):d=!1}return d&&c.length>=2?{structured:!0,items:c,message:o}:{structured:!1,items:[],message:o}}function Up(t){return t==="FAILED"?{label:"Falha",tone:"danger",color:oe.colors.status.CRITICAL,bg:oe.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:t==="EXPIRED"?{label:"Expirado",tone:"danger",color:oe.colors.status.CRITICAL,bg:oe.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:t==="RUNNING"?{label:"Executando",tone:"brand",color:oe.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:t==="DISPATCHED"||t==="PENDING"?{label:"Na fila do agente",tone:"warning",color:oe.colors.status.WARNING,bg:oe.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:oe.colors.status.NORMAL,bg:oe.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function h1({telemetryHistory:t=[]}){const o=Array.isArray(t)&&t.length>=2,{cpuPath:a,cpuAreaPath:c,ramPath:d,lastCpuPt:p}=E.useMemo(()=>{if(!o)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const g=t.slice(0,14).reverse(),w=400,y=36,R=(w-6)/Math.max(1,g.length-1),I=J=>g.map((re,B)=>{const X=Math.min(100,Math.max(0,Number(re[J]||0)));return{x:Number((B*R+2).toFixed(1)),y:Number((y-X/100*(y-8)-4).toFixed(1))}}),A=I("cpu_usage_pct"),L=I("ram_usage_pct"),O=J=>J.map((re,B)=>`${B===0?"M":"L"}${re.x},${re.y}`).join(" "),Z=O(A),Y=`${Z} L${A[A.length-1].x},${y} L${A[0].x},${y} Z`;return{cpuPath:Z,cpuAreaPath:Y,ramPath:O(L),lastCpuPt:A[A.length-1]}},[o,t]);return s.jsxs(Gy,{children:[s.jsxs("div",{className:"spark-head",children:[s.jsxs("span",{children:["Histórico de uso (",t.length,")"]}),s.jsxs("div",{className:"spark-legend",children:[s.jsxs("span",{children:[s.jsx("i",{style:{background:oe.colors.brandPrimary}})," CPU"]}),s.jsxs("span",{children:[s.jsx("i",{style:{background:oe.colors.status.OFFLINE}})," RAM"]})]})]}),o?s.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),s.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),s.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),s.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),s.jsx("path",{d:c,fill:"url(#pulsoCpuGrad)"}),s.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),s.jsx("path",{d:a,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),p&&s.jsx("circle",{cx:p.x,cy:p.y,r:"3",fill:"#2D6A4F"})]}):s.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function m1({diagnostics:t,units:o=[],chatMessages:a=[],taskCatalog:c=[],currentUser:d,requestedTab:p=null,onDispatchTask:g,onLoadPrinters:w,onRefreshTelemetryNow:y,onUpdateMachineAgent:R,onSendMessage:I,onUpdateLocation:A,onDeleteMachine:L,onFocusCamera:O}){var or,Ir;const[Z,Y]=E.useState(null),[J,re]=E.useState(!1),[B,X]=E.useState(""),[je,pe]=E.useState(!1),[Ne,K]=E.useState(null),[Q,Oe]=E.useState(null),[qe,Ve]=E.useState(null),[Ae,Ie]=E.useState("ALL"),[Ce,Ze]=E.useState(!1),[ge,ie]=E.useState("DIAG"),[C,T]=E.useState(!1),[F,m]=E.useState(null),[_,ne]=E.useState(Date.now()),[V,he]=E.useState(null),[ve,xe]=E.useState({open:!1,task:null}),[ce,we]=E.useState(!1),$e=E.useRef(null),Qe=E.useRef(null),en=E.useRef(0),pt=E.useRef(0);function vt(){pt.current=en.current,Oe(null)}E.useEffect(()=>{const M=setInterval(()=>ne(Date.now()),1e3);return()=>clearInterval(M)},[]),E.useEffect(()=>()=>{Qe.current&&clearTimeout(Qe.current)},[]);const Gt=!!(Q||V!=null&&V.open||ve.open||ce);E.useEffect(()=>{if(!Gt)return;function M(ee){ee.key==="Escape"&&(Q?vt():V!=null&&V.open?he(null):ve.open?xe({open:!1,task:null}):ce&&we(!1))}return window.addEventListener("keydown",M),()=>window.removeEventListener("keydown",M)},[Gt,Q,V==null?void 0:V.open,ve.open,ce]),E.useEffect(()=>{ge==="CHAT"&&$e.current&&($e.current.scrollTop=$e.current.scrollHeight)},[a.length,ge]);const Ut=((or=t==null?void 0:t.machine)==null?void 0:or.id)||null;E.useEffect(()=>{T(!1),Ve(null)},[Ut]),E.useEffect(()=>{p!=null&&p.tab&&["DIAG","ACTIONS","CHAT"].includes(p.tab)&&(ie(p.tab),Ze(!1))},[p==null?void 0:p.nonce,p==null?void 0:p.tab]);const Le=((Ir=t==null?void 0:t.tasks)==null?void 0:Ir[0])||null;E.useEffect(()=>{if(!(!Le||!Q)&&(Q.taskId===Le.task_id||Q.taskCode===Le.task_code&&Q.status==="RUNNING")&&Le.output_summary){const M={...Q,taskId:Le.task_id,status:Le.status||"COMPLETED",summary:le(Le.output_summary),timestamp:new Date(Le.completed_at||Le.issued_at||Date.now()).toLocaleTimeString("pt-BR")};Oe(M),Ve(M),K({type:"ok",text:`${Q.title}: ${le(Le.output_summary)}`})}},[Le==null?void 0:Le.task_id,Le==null?void 0:Le.status,Le==null?void 0:Le.output_summary]);function Ot(M,ee){var ze;const me=String(ee||"").trim();me&&((ze=navigator==null?void 0:navigator.clipboard)!=null&&ze.writeText&&navigator.clipboard.writeText(me).catch(()=>{}),m(M),Qe.current&&clearTimeout(Qe.current),Qe.current=setTimeout(()=>m(null),1800))}const G=(t==null?void 0:t.machine)||null;if(!G)return s.jsx(Ap,{$collapsed:Ce,"aria-label":"Painel de diagnóstico da estação",children:s.jsxs(Lp,{style:{borderBottom:"none"},children:[s.jsx(Pp,{children:"Aguardando agentes"}),s.jsx(Mp,{children:"Nenhuma estação selecionada"}),s.jsx(zp,{children:s.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:tn=[],telemetry:Tt=[],telemetryHistory:bn=[]}=t,nn=Tt.length>0?Tt:bn,Xe=nn[0]||null,st=Number(G.cpu_usage_pct)>0?Number(G.cpu_usage_pct):Number((Xe==null?void 0:Xe.cpu_usage_pct)||0),Et=Number(G.ram_usage_pct)>0?Number(G.ram_usage_pct):Number((Xe==null?void 0:Xe.ram_usage_pct)||0),Nt=Number(G.disk_usage_pct)>0?Number(G.disk_usage_pct):Number((Xe==null?void 0:Xe.disk_usage_pct)||0),ht=Number(G.temperature_c)>0?Number(G.temperature_c):Number((Xe==null?void 0:Xe.temperature_c)||0),nr=oe.colors.status[G.health_status]||oe.colors.status.NORMAL,bt=oe.colors.statusBg[G.health_status]||"rgba(30, 36, 32, 0.06)",Rt=Math.max(0,Number(G.idle_seconds||0)),Un=G.health_status==="OFFLINE",wn=G.last_seen_at?Math.max(0,Math.floor((_-new Date(G.last_seen_at).getTime())/1e3)):0,Ke=G.last_seen_at?Math.max(0,Math.floor((_-new Date(G.last_seen_at).getTime())/1e3)):0,U=!Un&&Rt>0?Rt+Math.min(Ke,3):Rt,ye=bu(G.agent_version,"2.3.0"),ct=Ss(G.uptime_seconds||0,!1),cn=Un?wn>=86400?{badge:"Inativo >24h",alertIcon:!0,color:oe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Ss(wn)}`}:{badge:"Offline",alertIcon:!1,color:oe.colors.status.OFFLINE,bg:oe.colors.bgSurfaceSubtle,headline:`Desligado há ${Ss(wn)}`}:U>=86400?{badge:"Inativo >24h",alertIcon:!0,color:oe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Ss(U)}`}:ye?{badge:Rp(G.agent_version||"2.2.0"),alertIcon:!1,color:oe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:U<180?{badge:`Ligado ${ct}`,alertIcon:!1,color:oe.colors.status.NORMAL,bg:oe.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${ct}`,alertIcon:!1,color:oe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Ss(U)}`};async function rr(){re(!0),K(null);try{const M=await y(G.id);K({type:"ok",text:M.message||"Telemetria atualizada em tempo real."})}catch(M){K({type:"err",text:`Falha na coleta: ${M.message}`})}finally{re(!1)}}async function Sn(M){if(M.preventDefault(),!(!B.trim()||!I)){pe(!0);try{await I(G.id,B.trim()),K({type:"ok",text:`Mensagem enviada para ${G.hostname}.`}),X("")}catch(ee){K({type:"err",text:`Falha ao enviar mensagem: ${ee.message}`})}finally{pe(!1)}}}async function Me(M){const ee=M.target.value;if(!ee||!A)return;const[me,ze]=ee.split(":").map(Number);if(!(!me||!ze))try{await A(G.id,{unitId:me,sectorId:ze}),T(!1),K({type:"ok",text:"Localização da estação atualizada."})}catch(et){K({type:"err",text:`Erro ao mover estação: ${et.message}`})}}async function un(M){if(M.code==="INSTALL_APPROVED_PRINTER"){Yr(M);return}if(M.code==="REBOOT_WORKSTATION"){xe({open:!0,task:M});return}await Rn(M)}async function Rn(M,ee={}){var Ht,rn;const ze=ws(M).label||le(M.title),et=++en.current,wt=Ye=>{Ve(Ye),pt.current!==et&&Oe(Ye)};Y(M.code),K({type:"busy",text:`Executando "${ze}" em ${G.hostname}...`});const Mt={taskId:null,taskCode:M.code,title:ze,status:"RUNNING",summary:`Enviando "${ze}" para o Agente Windows (${G.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:ee};Oe(Mt),Ve(Mt);try{if(M.code==="SYNC_TELEMETRY_NOW"&&y){const $r=await y(G.id),An=`Estação: ${G.hostname} | IPv4: ${G.ip_address} | CPU: ${st.toFixed(1)}% | RAM: ${Et.toFixed(1)}% | Disco: ${Nt.toFixed(1)}% | Temperatura: ${ht>0?`${ht.toFixed(1)}°C`:"N/D"}`;K({type:"ok",text:$r.message||An}),wt({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:M.code,title:ze,status:"COMPLETED",summary:An,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:ee});return}if(M.code==="UPDATE_AGENT"&&R){const An=(await R(G.id)).message||"Atualização OTA silenciosa despachada para o computador.";K({type:"ok",text:`${ze}: ${An}`}),wt({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:M.code,title:ze,status:"COMPLETED",summary:An,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:ee});return}const Ye=await g({machineId:G.id,taskCode:M.code,parameters:ee}),Hn=((Ht=Ye==null?void 0:Ye.task)==null?void 0:Ht.status)||"DISPATCHED",dn=Hn==="DISPATCHED"||Hn==="PENDING";K({type:dn?"busy":Hn==="FAILED"?"err":"ok",text:dn?`Ordem enfileirada para ${G.hostname} (aguardando execução real do agente).`:`Retorno de ${G.hostname}: ${le(((rn=Ye==null?void 0:Ye.task)==null?void 0:rn.output_summary)||Hn)}`}),Ye!=null&&Ye.task&&wt({taskId:Ye.task.task_id,taskCode:Ye.task.task_code,title:ze,status:Hn,summary:le(Ye.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ye.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:ee})}catch(Ye){K({type:"err",text:`Falha: ${Ye.message}`}),wt({taskId:null,taskCode:M.code,title:ze,status:"FAILED",summary:`Erro ao despachar comando: ${Ye.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:M,paramsRef:ee})}finally{Y(null)}}async function Yr(M){he({open:!0,task:M,loading:!0,printers:[],selectedId:null,error:null});try{const ee=w?await w(G.unit_id,G.id):[];he(me=>{var ze;return me&&{...me,loading:!1,printers:ee,selectedId:((ze=ee[0])==null?void 0:ze.id)??null,error:ee.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(ee){const me=String((ee==null?void 0:ee.message)||""),ze=/Rota n[ãa]o encontrada|404/i.test(me);he(et=>et&&{...et,loading:!1,error:ze?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${me}`})}}async function Qr(){if(!V)return;const M=V.printers.find(me=>me.id===V.selectedId);if(!M)return;const ee=V.task;he(null),await Rn(ee,{printer_ip:M.ip_address,printer_name:M.name})}async function Xr(){const M=ve.task;xe({open:!1,task:null}),M&&await Rn(M)}const _r=o.length>0&&!!A&&(d==null?void 0:d.role)!=="VIEWER";return s.jsxs(s.Fragment,{children:[s.jsxs(Ap,{$collapsed:Ce,"aria-label":"Painel inspetor do computador",children:[s.jsxs(Lp,{children:[s.jsxs(My,{children:[s.jsxs(zy,{children:[s.jsxs(Pp,{children:["#",G.id," · ",Rp(G.agent_version)]}),s.jsxs(Op,{$color:nr,$bgColor:bt,children:[s.jsx("span",{className:"dot"}),Oy[G.health_status]||G.health_status]})]}),s.jsxs(Fy,{children:[s.jsx(Vr,{type:"button",onClick:O,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:s.jsx(Qx,{size:15})}),s.jsx(Vr,{type:"button",onClick:()=>Ze(M=>!M),title:Ce?"Expandir painel":"Recolher painel","aria-label":Ce?"Expandir painel":"Recolher painel",children:Ce?s.jsx(Eu,{size:15}):s.jsx(ou,{size:15})}),L&&(d==null?void 0:d.role)!=="VIEWER"&&s.jsx(Vr,{type:"button",$danger:!0,onClick:()=>we(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:s.jsx(ru,{size:15})})]})]}),s.jsxs("div",{children:[s.jsx(Mp,{children:le(G.hostname)}),s.jsxs(zp,{children:[s.jsxs("span",{className:"loc-text",title:`${le(G.unit_name)} · ${le(G.sector_name)}`,children:[le(G.unit_name)," · ",le(G.sector_name)]}),_r&&!Ce&&s.jsxs(Dy,{type:"button",$open:C,onClick:()=>T(M=>!M),"aria-expanded":C,title:"Mover estação para outra unidade ou setor",children:[s.jsx(iu,{size:11}),s.jsx("span",{children:C?"Fechar":"Mover"})]})]})]}),C&&_r&&!Ce&&s.jsx(By,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${G.unit_id}:${G.sector_id}`,onChange:Me,children:o.map(M=>(M.sectors||[]).map(ee=>s.jsxs("option",{value:`${M.id}:${ee.id}`,children:[le(M.name)," — ",le(ee.name)]},`${M.id}:${ee.id}`)))}),s.jsxs(Uy,{$bg:cn.bg,$color:cn.color,children:[s.jsxs("span",{className:"act-left",children:[s.jsx("span",{className:"act-dot"}),s.jsx("span",{className:"act-headline",children:cn.headline})]}),s.jsxs("span",{className:"act-right",children:[cn.alertIcon&&s.jsx(Ea,{size:12}),s.jsx("span",{children:cn.badge})]})]})]}),!Ce&&s.jsxs(Hy,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[s.jsx($c,{type:"button",role:"tab","aria-selected":ge==="DIAG",$active:ge==="DIAG",onClick:()=>ie("DIAG"),children:s.jsx("span",{children:"Visão geral"})}),s.jsxs($c,{type:"button",role:"tab","aria-selected":ge==="ACTIONS",$active:ge==="ACTIONS",onClick:()=>ie("ACTIONS"),children:[s.jsx("span",{children:"Ações"}),s.jsx("span",{className:"tab-count",children:c.length})]}),I&&s.jsxs($c,{type:"button",role:"tab","aria-selected":ge==="CHAT",$active:ge==="CHAT",$highlight:a.length>0,onClick:()=>ie("CHAT"),children:[s.jsx("span",{children:"Chat"}),s.jsx("span",{className:"tab-count",children:a.length})]})]}),s.jsxs(Vy,{ref:ge==="CHAT"?$e:null,children:[(Ce||ge==="DIAG")&&s.jsxs(s.Fragment,{children:[s.jsxs(Wy,{children:[s.jsxs(ea,{$tone:Ji(st,80,92),children:[s.jsx("span",{className:"m-lbl",children:"CPU"}),s.jsxs("span",{className:"m-val",children:[st.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,st)}%`,background:Zi(st,80,92)}})})]}),s.jsxs(ea,{$tone:Ji(Et,80,92),children:[s.jsx("span",{className:"m-lbl",children:"RAM"}),s.jsxs("span",{className:"m-val",children:[Et.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,Et)}%`,background:Zi(Et,80,92,oe.colors.brandPrimaryLight)}})})]}),s.jsxs(ea,{$tone:Ji(Nt,82,92),children:[s.jsx("span",{className:"m-lbl",children:"Disco"}),s.jsxs("span",{className:"m-val",children:[Nt.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,Nt)}%`,background:Zi(Nt,82,92,oe.colors.status.OFFLINE)}})})]}),s.jsxs(ea,{$tone:ht>0?Ji(ht,75,85):oe.colors.textMuted,children:[s.jsx("span",{className:"m-lbl",children:"Temp."}),s.jsx("span",{className:"m-val",children:ht>0?`${ht.toFixed(0)}°C`:"N/D"}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${ht>0?Math.min(100,ht/95*100):0}%`,background:Zi(ht,75,85,oe.colors.brandPrimaryLight)}})})]})]}),Un&&s.jsxs(Ky,{children:[s.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",G.last_seen_at?new Date(G.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!Ce&&s.jsxs(s.Fragment,{children:[s.jsx(h1,{telemetryHistory:nn}),s.jsxs(qy,{children:[s.jsxs(jr,{children:[s.jsx("dt",{children:"Endereço IP"}),s.jsx("dd",{className:"mono",children:s.jsxs(Rc,{type:"button",$copied:F==="ip",onClick:()=>Ot("ip",G.ip_address),title:"Copiar endereço IPv4",children:[s.jsx("span",{children:G.ip_address||"0.0.0.0"}),s.jsx("span",{className:"copy-ico",children:F==="ip"?s.jsx(Fn,{size:13}):s.jsx(Xi,{size:12})})]})})]}),s.jsxs(jr,{children:[s.jsx("dt",{children:"Endereço MAC"}),s.jsx("dd",{className:"mono",children:G.mac_address?s.jsxs(Rc,{type:"button",$copied:F==="mac",onClick:()=>Ot("mac",G.mac_address),title:"Copiar endereço MAC",children:[s.jsx("span",{children:G.mac_address}),s.jsx("span",{className:"copy-ico",children:F==="mac"?s.jsx(Fn,{size:13}):s.jsx(Xi,{size:12})})]}):s.jsx("span",{style:{color:oe.colors.textMuted},children:"Não informado"})})]}),s.jsxs(jr,{children:[s.jsx("dt",{children:"Spooler de impressão"}),s.jsxs("dd",{style:{color:G.spooler_running?oe.colors.status.NORMAL:oe.colors.status.CRITICAL},children:[s.jsx(No,{size:13}),s.jsx("span",{children:G.spooler_running?"Ativo":"Parado"})]})]}),s.jsxs(jr,{children:[s.jsx("dt",{children:"Equipamento"}),s.jsxs("dd",{children:[le(G.manufacturer||"N/D")," ",le(G.model||"")]})]}),s.jsxs(jr,{children:[s.jsx("dt",{children:"Serial"}),s.jsx("dd",{className:"mono",children:G.serial_number?s.jsxs(Rc,{type:"button",$copied:F==="serial",onClick:()=>Ot("serial",G.serial_number),title:`Copiar serial (confiança ${G.identity_confidence||"LOW"})`,children:[s.jsx("span",{children:G.serial_number}),s.jsx("span",{style:{color:oe.colors.textMuted,fontSize:"0.68rem"},children:G.identity_confidence||"LOW"}),s.jsx("span",{className:"copy-ico",children:F==="serial"?s.jsx(Fn,{size:13}):s.jsx(Xi,{size:12})})]}):s.jsx("span",{style:{color:oe.colors.textMuted},children:"Não informado"})})]}),s.jsxs(jr,{children:[s.jsx("dt",{children:"Processador"}),s.jsx("dd",{children:le(G.cpu_model||G.processor||"Não informado")})]}),s.jsxs(jr,{children:[s.jsx("dt",{children:"Memória e disco"}),s.jsxs("dd",{className:"mono",children:[(Number(G.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",G.disk_total_gb||0," GB ",G.disk_type||"N/D"]})]}),s.jsxs(jr,{children:[s.jsx("dt",{children:"Sistema"}),s.jsx("dd",{children:le(G.os_version||"Windows")})]})]})]})]}),!Ce&&ge==="ACTIONS"&&(()=>{const M=Tp.map(ee=>({...ee,items:c.filter(me=>ws(me).group===ee.id)})).filter(ee=>ee.items.length>0&&(Ae==="ALL"||Ae===ee.id));return s.jsxs(s.Fragment,{children:[s.jsxs(Qy,{children:[s.jsx("span",{children:"Catálogo homologado"}),s.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),s.jsxs(Xy,{role:"group","aria-label":"Filtrar ações por categoria",children:[s.jsxs(Fp,{type:"button",$active:Ae==="ALL",onClick:()=>Ie("ALL"),children:["Todas (",c.length,")"]}),Tp.map(ee=>s.jsx(Fp,{type:"button",$active:Ae===ee.id,onClick:()=>Ie(ee.id),children:ee.id==="SYSTEM"?"Sistema":ee.label},ee.id))]}),M.map(ee=>s.jsxs(Jy,{children:[s.jsxs(Zy,{children:[s.jsx("span",{children:ee.label}),s.jsx("span",{className:"grp-count",children:ee.items.length})]}),s.jsx(e1,{children:ee.items.map(me=>{const ze=me.permittedForCurrentUser,et=Z===me.code,wt=ws(me),Mt=wt.Icon,Ht=me.riskLevel==="MEDIUM"||me.riskLevel==="HIGH";return s.jsxs(t1,{type:"button",$risk:me.riskLevel,disabled:!ze||et,onClick:()=>un(me),title:le(me.description),children:[s.jsx("span",{className:"act-ico",children:s.jsx(Mt,{size:15})}),s.jsxs("span",{className:"act-copy",children:[s.jsx("span",{className:"act-title",children:wt.label}),s.jsx("span",{className:"act-sub",children:wt.subtitle})]}),s.jsx("span",{className:"act-trail",children:ze?et?s.jsxs("span",{className:"act-busy",children:[s.jsx("i",{}),"Enviando"]}):s.jsxs(s.Fragment,{children:[Ht&&s.jsx("span",{className:"act-risk-pill",children:tx[me.riskLevel]||me.riskLevel}),s.jsx("span",{className:"act-chev",children:s.jsx(ou,{size:14})})]}):s.jsx("span",{className:"act-locked",children:"Restrito"})})]},me.code)})})]},ee.id))]})})(),!Ce&&ge==="CHAT"&&I&&s.jsx(r1,{children:a.length===0?s.jsxs(o1,{children:[s.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):a.slice(-40).map(M=>{const ee=M.direction==="SERVER_TO_CLIENT",me=M.created_at?new Date(M.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return s.jsx(s1,{$fromTi:ee,children:s.jsxs(i1,{$fromTi:ee,children:[s.jsxs("div",{className:"cb-head",children:[s.jsx("span",{className:"cb-sender",children:le(M.sender)}),me&&s.jsx("span",{className:"cb-time",children:me})]}),s.jsx("div",{children:le(M.message)})]})},M.id)})})]}),!Ce&&ge==="DIAG"&&s.jsx(Tc,{children:s.jsxs(Yy,{type:"button",onClick:rr,disabled:J,children:[s.jsx(su,{size:14}),s.jsx("span",{children:J?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!Ce&&ge==="ACTIONS"&&(()=>{const M=tn[0]||null,ee=qe||(M?{taskId:M.task_id,taskCode:M.task_code,title:ws({code:M.task_code,title:M.task_code}).label,status:M.status||"COMPLETED",summary:le(M.output_summary||"Execução registrada no histórico."),timestamp:new Date(M.completed_at||M.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:c.find(et=>et.code===M.task_code)||null}:null),me=ee?Up(ee.status):null,ze=ee&&(ee.status==="RUNNING"||ee.status==="DISPATCHED"||ee.status==="PENDING");return s.jsx(Tc,{children:s.jsxs(n1,{$tone:me?me.color:oe.colors.textMuted,$pulsing:!!ze,children:[s.jsxs("div",{className:"le-left",children:[s.jsx("span",{className:"le-dot"}),s.jsxs("div",{className:"le-text",children:[s.jsx("span",{className:"le-title",children:ee?`Última ação: ${ee.title}`:"Pronto para executar ações"}),s.jsx("span",{className:"le-meta",children:ee?`${me.label} · ${ee.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),ee&&s.jsx("button",{type:"button",className:"le-btn",onClick:()=>Oe(ee),children:"Ver retorno"})]})})})(),!Ce&&ge==="CHAT"&&I&&s.jsx(Tc,{children:(d==null?void 0:d.role)!=="VIEWER"?s.jsxs(a1,{onSubmit:Sn,children:[s.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:B,onChange:M=>X(M.target.value)}),s.jsxs("button",{type:"submit",disabled:je||!B.trim(),children:[s.jsx(Jx,{size:13}),s.jsx("span",{children:"Enviar"})]})]}):s.jsx("div",{style:{fontSize:"0.74rem",color:oe.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(V==null?void 0:V.open)&&s.jsx(ta,{onClick:()=>he(null),children:s.jsxs(na,{onClick:M=>M.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[s.jsxs(ra,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(oa,{$tone:"brand",children:s.jsx(No,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Instalar impressora homologada"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:le(G.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:G.ip_address})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Vr,{type:"button",onClick:()=>he(null),"aria-label":"Fechar",children:s.jsx(Rs,{size:15})})})]}),V.loading&&s.jsxs(Bp,{$tone:"warning",children:[s.jsx("span",{className:"on-ico",children:s.jsx(Fs,{size:15})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),s.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),V.error&&s.jsx(Lc,{$tone:"danger",children:V.error}),!V.loading&&V.printers.length>0&&s.jsx(d1,{children:V.printers.map(M=>{const ee=M.id===V.selectedId;return s.jsxs(f1,{$selected:ee,$source:M.source,children:[s.jsx("input",{type:"radio",name:"approved_printer",checked:ee,onChange:()=>he(me=>me&&{...me,selectedId:M.id})}),s.jsxs("span",{className:"pr-left",children:[s.jsx("span",{className:"pr-ico",children:s.jsx(No,{size:15})}),s.jsxs("span",{className:"pr-info",children:[s.jsxs("span",{className:"pr-name",children:[s.jsx("span",{children:M.name}),s.jsx("span",{className:"pr-tag",children:M.source==="NETWORK"?"Rede":M.source==="INSTALLED"?"Instalada":"Homologada"})]}),s.jsxs("span",{className:"pr-ip",children:[M.ip_address,M.model?` · ${M.model}`:""]})]})]}),s.jsx("span",{className:"pr-check",children:ee&&s.jsx(Fn,{size:11,strokeWidth:2.4})})]},M.id)})}),s.jsxs(sa,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:oe.colors.textMuted},children:"Risco Alto · Admin N2"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(Zn,{type:"button",onClick:()=>he(null),children:"Cancelar"}),s.jsx(Zn,{type:"button",$variant:"primary",disabled:!V.selectedId,onClick:Qr,children:"Instalar impressora"})]})]})]})}),ve.open&&s.jsx(ta,{onClick:()=>xe({open:!1,task:null}),children:s.jsxs(na,{onClick:M=>M.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[s.jsxs(ra,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(oa,{$tone:"danger",children:s.jsx(au,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Reiniciar estação de trabalho"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação de alto impacto"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Requer confirmação"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Vr,{type:"button",onClick:()=>xe({open:!1,task:null}),"aria-label":"Fechar",children:s.jsx(Rs,{size:15})})})]}),s.jsxs(Dp,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:le(G.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:G.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Aviso na tela"}),s.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),s.jsx(Lc,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),s.jsxs(sa,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:oe.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(Zn,{type:"button",onClick:()=>xe({open:!1,task:null}),children:"Cancelar"}),s.jsxs(Zn,{type:"button",$variant:"danger",onClick:Xr,children:[s.jsx(au,{size:13}),s.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),Q&&(()=>{const ee=ws({code:Q.taskCode,title:Q.title}).Icon,me=Up(Q.status),ze=p1(Q.summary),et=Q.status==="RUNNING"||Q.status==="DISPATCHED"||Q.status==="PENDING",wt=Q.status==="FAILED"||Q.status==="EXPIRED",Mt=wt?"error":et?"active":"done",Ht=wt?"error":et?"pending":"done";return s.jsx(ta,{onClick:vt,children:s.jsxs(na,{onClick:rn=>rn.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Q.title}`,children:[s.jsxs(ra,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(oa,{$tone:me.tone==="danger"?"danger":me.tone==="warning"?"warning":"brand",children:s.jsx(ee,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:Q.title}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:le(G.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:G.ip_address}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:Q.timestamp})]})]})]}),s.jsxs("div",{className:"mh-right",children:[s.jsxs(Op,{$color:me.color,$bgColor:me.bg,children:[s.jsx("span",{className:"dot"}),me.label]}),s.jsx(Vr,{type:"button",onClick:vt,"aria-label":"Fechar",children:s.jsx(Rs,{size:15})})]})]}),s.jsxs(l1,{"aria-label":"Etapas da execução remota",children:[s.jsxs(Ac,{$state:"done",children:[s.jsx("span",{className:"st-mark",children:s.jsx(Fn,{size:10,strokeWidth:2.5})}),s.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),s.jsxs(Ac,{$state:Mt,children:[s.jsx("span",{className:"st-mark",children:Mt==="done"?s.jsx(Fn,{size:10,strokeWidth:2.5}):Mt==="error"?"!":"2"}),s.jsx("span",{className:"st-lbl",children:Mt==="active"?"Na fila do agente":"Enviada ao agente"})]}),s.jsxs(Ac,{$state:Ht,children:[s.jsx("span",{className:"st-mark",children:Ht==="done"?s.jsx(Fn,{size:10,strokeWidth:2.5}):Ht==="error"?"!":"3"}),s.jsx("span",{className:"st-lbl",children:Ht==="error"?"Falha / TTL":"Retorno recebido"})]})]}),ze.structured?s.jsx(c1,{children:ze.items.map((rn,Ye)=>s.jsxs(u1,{children:[s.jsx("dt",{children:rn.label}),s.jsx("dd",{children:rn.value})]},Ye))}):s.jsxs(Bp,{$tone:me.tone==="danger"?"danger":me.tone==="warning"?"warning":"brand",children:[s.jsx("span",{className:"on-ico",children:wt?s.jsx(Ea,{size:16}):et?s.jsx(Fs,{size:16}):s.jsx(Fn,{size:16})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:me.lead}),s.jsx("span",{className:"on-msg",children:ze.message})]})]}),s.jsxs(sa,{children:[s.jsx("div",{className:"mf-left",children:s.jsxs(Zn,{type:"button",$variant:"ghost",$copied:F==="report",onClick:()=>Ot("report",ze.message),title:"Copiar saída completa da tarefa",children:[F==="report"?s.jsx(Fn,{size:13}):s.jsx(Xi,{size:13}),s.jsx("span",{children:F==="report"?"Copiado":"Copiar resultado"})]})}),s.jsxs("div",{className:"mf-right",children:[Q.taskRef&&!et&&s.jsxs(Zn,{type:"button",onClick:()=>Rn(Q.taskRef,Q.paramsRef||{}),children:[s.jsx(su,{size:13}),s.jsx("span",{children:"Executar novamente"})]}),s.jsx(Zn,{type:"button",$variant:"primary",onClick:vt,children:"Fechar"})]})]})]})})})(),ce&&s.jsx(ta,{onClick:()=>we(!1),children:s.jsxs(na,{onClick:M=>M.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[s.jsxs(ra,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(oa,{$tone:"danger",children:s.jsx(ru,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Remover equipamento do painel"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação permanente"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Registrada na auditoria"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(Vr,{type:"button",onClick:()=>we(!1),"aria-label":"Fechar",children:s.jsx(Rs,{size:15})})})]}),s.jsxs(Dp,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:le(G.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:G.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Setor"}),s.jsx("span",{className:"ts-v",children:le(G.sector_name||"N/D")})]})]}),s.jsx(Lc,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),s.jsxs(sa,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:oe.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(Zn,{type:"button",onClick:()=>we(!1),children:"Cancelar"}),s.jsx(Zn,{type:"button",$variant:"danger",onClick:async()=>{we(!1),L&&await L(G.id)},children:"Confirmar remoção"})]})]})]})})]})}const Hp=86400,g1=180,x1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],lt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Gv="#2563EB",As="#0F766E",qv="#475569";function Pc(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return"<1M";const a=Math.floor(o/60);if(a<60)return`${a}M`;const c=Math.floor(a/60);return c<48?`${c}H`:`${Math.floor(c/24)}D`}function Kv(t,o=14){const a=String(t||"ESTAÇÃO").trim();if(a.length<=o)return a;const c=a.match(/([-_]?\d{1,3})$/);if(c&&c[1].length<=4){const d=c[1],p=Math.max(5,o-d.length-1);return`${a.slice(0,p)}…${d}`}return`${a.slice(0,o-1)}…`}function Yh(t,o=Date.now()){const a=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(t==null?void 0:t.health_status)?t.health_status:"NORMAL",c=a==="OFFLINE",d=t!=null&&t.last_seen_at?Date.parse(t.last_seen_at):NaN,p=Number.isFinite(d),g=c&&p?Math.max(0,Math.floor((o-d)/1e3)):null,w=!!(c&&p&&g>=Hp),y=bu(t==null?void 0:t.agent_version,"2.3.0"),R=t==null?void 0:t.idle_seconds,I=!c&&!y&&R!==null&&R!==void 0&&Number.isFinite(Number(R)),A=I?Math.max(0,Math.floor(Number(R))):null,L=!!(I&&A>=g1),O=!!(I&&A>=Hp),Z=Math.max(0,Math.floor(Number((t==null?void 0:t.pending_messages_count)||0))),Y=w?"OFFLINE_24H":a,J=lt[Y]||lt.NORMAL;let re="ONLINE",B="ONLINE";if(a==="CRITICAL")re="CRÍTICO",B="CRÍTICO";else if(a==="WARNING")re="ATENÇÃO",B="ATENÇÃO";else if(c)if(p){const je=Pc(g);re=`OFFLINE · ${je}`,B=w?`OFF · ${je}`:`OFFLINE · ${je}`}else re="OFFLINE",B="OFFLINE";else L&&(re="ONLINE · OCIOSO",B="OCIOSO");let X=15;return a==="CRITICAL"?X=90:w?X=72:a==="WARNING"?X=58:c?X=34:L&&(X=24),Z>0&&(X+=50+Math.min(20,Z*4)),{rawHealth:a,visualKey:Y,visual:J,isOnline:!c,isOffline:c,isOffline24h:w,hasValidLastSeen:p,offlineSeconds:g,offlineDurationShort:c&&p?Pc(g):null,hasReliableIdle:I,idleSeconds:A,idleDurationShort:I&&A>=60?Pc(A):null,isOnlineIdle:L,isIdle24h:O,pendingMessages:Z,statusLabel:re,compactStatusLabel:B,priority:X}}function y1(t,o="ALL",a=Date.now()){if(!o||o==="ALL")return!0;const c=Yh(t,a);switch(o){case"ONLINE":return c.isOnline;case"WARNING":return c.rawHealth==="WARNING";case"CRITICAL":return c.rawHealth==="CRITICAL";case"OFFLINE":return c.isOffline;case"OFFLINE_24H":return c.isOffline24h;case"IDLE":return c.isOnlineIdle;case"MESSAGES":return c.pendingMessages>0;default:return!0}}function v1(t=[],o=Date.now()){const a={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const c of t){const d=Yh(c,o);a.total+=1,d.isOnline&&(a.online+=1),d.rawHealth==="NORMAL"?a.normal+=1:d.rawHealth==="WARNING"?a.warning+=1:d.rawHealth==="CRITICAL"?a.critical+=1:d.rawHealth==="OFFLINE"&&(a.offline+=1),d.isOffline24h&&(a.offline24h+=1),d.hasReliableIdle&&(a.supportsIdleCount+=1),d.isOnlineIdle&&(a.idle+=1),d.pendingMessages>0&&(a.withMessages+=1,a.totalPendingMessages+=d.pendingMessages)}return a}const Co="__NO_NEIGHBORHOOD__",b1=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Vp={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function qr(t){return le(String((t==null?void 0:t.neighborhood)||"").trim())}function _o(t){return qr(t)||Co}function ia(t){return t===Co?"Sem bairro":t}function Wp(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const w1=Bs`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,S1=j.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1;
`,k1=j.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 9px;
  max-width: min(410px, 100%);
  min-width: 0;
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
    background: ${({$dotColor:t})=>t||lt.CRITICAL.accent};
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

  @media (max-width: 1340px) {
    .p-bairro {
      max-width: 108px;
    }
    .p-unit {
      max-width: 148px;
    }
  }
`,j1=j.div`
  display: inline-flex;
  align-items: center;
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  border-radius: ${({theme:t})=>t.radius.sm};
  background: ${({theme:t})=>t.colors.bgSurface};
  flex-shrink: 0;
`,Gp=j.button`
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
`,C1=j.div`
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
  animation: ${w1} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,E1=j.div`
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
`,N1=j.button`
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
`,_1=j.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
`,qp=j.button`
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
    background: ${lt.CRITICAL.accent};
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
`,I1=j.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,$1=j.div`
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
`,T1=j.button`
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
    color: ${lt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${lt.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${As};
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
`,R1=j.div`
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
`,A1=j.div`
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
`;function L1({units:t=[],selectedUnitId:o=null,neighborhoodFilter:a="ALL",onNeighborhoodFilterChange:c,onSelectUnit:d}){var Ze,ge,ie;const[p,g]=E.useState(!1),[w,y]=E.useState(""),[R,I]=E.useState(0),A=E.useRef(null),L=E.useRef(null),O=E.useMemo(()=>t.find(C=>Number(C.id)===Number(o))||t[0]||null,[t,o]),Z=E.useMemo(()=>{var T,F;const C=new Map;for(const m of t){const _=_o(m),ne=C.get(_)||{key:_,label:ia(_),count:0,criticalCount:0,totalMachines:0};ne.count+=1,ne.criticalCount+=Number(((T=m.summary)==null?void 0:T.CRITICAL)||0),ne.totalMachines+=Number(((F=m.summary)==null?void 0:F.total)||0),C.set(_,ne)}return[...C.values()].sort((m,_)=>m.key===Co?1:_.key===Co?-1:m.label.localeCompare(_.label,"pt-BR"))},[t]),Y=E.useMemo(()=>a==="ALL"?"ALL":Z.some(C=>C.key===a)?a:"ALL",[a,Z]),J=E.useMemo(()=>Y==="ALL"?t:t.filter(C=>_o(C)===Y),[t,Y]),re=E.useMemo(()=>{const C=Wp(w.trim());return C?J.filter(T=>Wp(`${le(T.name)} ${T.code||""} ${qr(T)} ${Vp[T.unit_type]||T.unit_type||""}`).includes(C)):J},[J,w]),B=E.useMemo(()=>{if(!(Y==="ALL"&&!w.trim()&&Z.length>1))return[{key:"FLAT",label:null,items:re}];const T=new Map;for(const F of re){const m=_o(F);T.has(m)||T.set(m,{key:m,label:ia(m),items:[]}),T.get(m).items.push(F)}return[...T.values()].sort((F,m)=>F.key===Co?1:m.key===Co?-1:F.label.localeCompare(m.label,"pt-BR"))},[re,Y,w,Z.length]),X=E.useMemo(()=>B.flatMap(C=>C.items),[B]);E.useEffect(()=>{if(!p)return;const C=T=>{A.current&&!A.current.contains(T.target)&&g(!1)};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[p]),E.useEffect(()=>{const C=T=>{var F,m;if((T.ctrlKey||T.metaKey)&&T.key.toLowerCase()==="k"){const _=String(((F=document.activeElement)==null?void 0:F.tagName)||"").toLowerCase();if(!!((m=document.activeElement)!=null&&m.closest('[role="dialog"]'))&&(_==="input"||_==="textarea"||_==="select"))return;T.preventDefault(),g(V=>!V)}else T.key==="Escape"&&p&&g(!1)};return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[p]),E.useEffect(()=>{if(p){const C=X.findIndex(T=>Number(T.id)===Number(o));I(C>=0?C:0),setTimeout(()=>{var T;return(T=L.current)==null?void 0:T.focus()},20)}else y("")},[p]),E.useEffect(()=>{I(0)},[Y,w]);const je=C=>{C&&(d&&d(C.id),g(!1))},pe=C=>{if(J.length<=1)return;const T=J.findIndex(m=>Number(m.id)===Number(o)),F=T<0?0:(T+C+J.length)%J.length;d&&d(J[F].id)},Ne=C=>{if(C.key==="ArrowDown")C.preventDefault(),X.length>0&&I(T=>(T+1)%X.length);else if(C.key==="ArrowUp")C.preventDefault(),X.length>0&&I(T=>(T-1+X.length)%X.length);else if(C.key==="Enter"){C.preventDefault();const T=X[R];T&&je(T)}else C.key==="Escape"&&(C.preventDefault(),g(!1))},K=Y!=="ALL"?ia(Y):qr(O)||"Todas",Q=le((O==null?void 0:O.name)||"Selecionar unidade"),Oe=Number(((Ze=O==null?void 0:O.summary)==null?void 0:Ze.total)||0),qe=Number(((ge=O==null?void 0:O.summary)==null?void 0:ge.CRITICAL)||0)>0,Ve=Number(((ie=O==null?void 0:O.summary)==null?void 0:ie.OFFLINE_24H)||0)>0,Ae=qe?lt.CRITICAL.accent:Ve?lt.OFFLINE_24H.accent:null,Ie=J.findIndex(C=>Number(C.id)===Number(o)),Ce=Y==="ALL"?"todas as unidades":`bairro ${ia(Y)}`;return s.jsxs(S1,{ref:A,"data-unit-picker":"root",children:[s.jsxs(k1,{type:"button","data-unit-picker":"trigger",$open:p,$hasFilter:Y!=="ALL",$dotColor:Ae,"aria-haspopup":"listbox","aria-expanded":p,title:`Unidade ativa: ${Q} · ${K} (${Oe} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>g(C=>!C),children:[s.jsxs("span",{className:"p-bairro",children:[s.jsx(iu,{size:12}),s.jsx("span",{children:K})]}),s.jsx("span",{className:"p-sep","aria-hidden":"true"}),s.jsx("span",{className:"p-unit",children:Q}),s.jsx("span",{className:"p-cnt",children:Oe}),Ae&&s.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),s.jsx("span",{className:"p-chev","aria-hidden":"true",children:s.jsx(wa,{size:13})})]}),J.length>1&&s.jsxs(j1,{"aria-label":"Alternar rapidamente entre unidades",children:[s.jsx(Gp,{type:"button","data-unit-picker":"prev",onClick:()=>pe(-1),title:`Unidade anterior em ${Ce} (${Ie>=0?`${Ie+1}/${J.length}`:J.length})`,"aria-label":`Unidade anterior em ${Ce}`,children:s.jsx(Eu,{size:13})}),s.jsx(Gp,{type:"button","data-unit-picker":"next",onClick:()=>pe(1),title:`Próxima unidade em ${Ce} (${Ie>=0?`${Ie+1}/${J.length}`:J.length})`,"aria-label":`Próxima unidade em ${Ce}`,children:s.jsx(ou,{size:13})})]}),p&&s.jsxs(C1,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[s.jsxs(E1,{children:[s.jsx("span",{className:"s-ico","aria-hidden":"true",children:s.jsx(Gh,{size:14})}),s.jsx("input",{ref:L,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:w,onChange:C=>y(C.target.value),onKeyDown:Ne}),w&&s.jsx(N1,{type:"button",onClick:()=>y(""),title:"Limpar busca","aria-label":"Limpar busca",children:s.jsx(Rs,{size:13})})]}),s.jsxs(_1,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[s.jsxs(qp,{type:"button",role:"tab","aria-selected":Y==="ALL","data-neighborhood-chip":"ALL",$active:Y==="ALL",onClick:()=>c&&c("ALL"),children:[s.jsx("span",{children:"Todos"}),s.jsx("span",{className:"n-cnt",children:t.length})]}),Z.map(C=>{const T=Y===C.key;return s.jsxs(qp,{type:"button",role:"tab","aria-selected":T,"data-neighborhood-chip":C.key,$active:T,onClick:()=>c&&c(T?"ALL":C.key),title:`${C.label}: ${C.count} ${C.count===1?"unidade":"unidades"} (${C.totalMachines} PCs)`,children:[C.criticalCount>0&&s.jsx("span",{className:"n-dot","aria-hidden":"true"}),s.jsx("span",{children:C.label}),s.jsx("span",{className:"n-cnt",children:C.count})]},C.key)})]}),s.jsx(I1,{role:"listbox","aria-label":"Lista de unidades de saúde",children:X.length===0?s.jsxs(R1,{children:[s.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),s.jsx("button",{type:"button",onClick:()=>{y(""),c&&c("ALL")},children:"Mostrar todas as unidades"})]}):B.map(C=>s.jsxs(Pt.Fragment,{children:[C.label&&s.jsxs($1,{children:[s.jsxs("span",{className:"g-left",children:[s.jsx(iu,{size:11}),s.jsx("span",{children:C.label})]}),s.jsxs("span",{className:"g-cnt",children:[C.items.length," ",C.items.length===1?"unidade":"unidades"]})]}),C.items.map(T=>{var $e,Qe,en,pt;const F=X.findIndex(vt=>Number(vt.id)===Number(T.id)),m=Number(T.id)===Number(o),_=F===R,ne=le(T.name),V=qr(T),he=Vp[T.unit_type]||T.unit_type||"USF",ve=Number((($e=T.summary)==null?void 0:$e.total)||0),xe=Number(((Qe=T.summary)==null?void 0:Qe.CRITICAL)||0),ce=Number(((en=T.summary)==null?void 0:en.OFFLINE_24H)||0),we=Number(((pt=T.summary)==null?void 0:pt.pending_messages)||0);return s.jsxs(T1,{type:"button",role:"option","aria-selected":m,"data-unit-option":T.id,$selected:m,$highlighted:_,onMouseEnter:()=>I(F),onClick:()=>je(T),children:[s.jsxs("div",{className:"u-main",children:[s.jsx("div",{className:"u-title",children:s.jsx("span",{className:"u-name-txt",children:ne})}),s.jsxs("div",{className:"u-sub",children:[s.jsx("span",{children:he}),T.code&&s.jsxs("span",{children:["· ",T.code]}),!C.label&&V&&s.jsxs("span",{children:["· ",V]})]})]}),s.jsxs("div",{className:"u-right",children:[xe>0&&s.jsxs("span",{className:"u-stat u-stat-crit",title:`${xe} em estado crítico`,children:["● ",xe]}),ce>0&&s.jsxs("span",{className:"u-stat u-stat-off24",title:`${ce} offline há mais de 24h`,children:[s.jsx(Fs,{size:10}),ce]}),we>0&&s.jsxs("span",{className:"u-stat u-stat-msg",title:`${we} mensagem(ns) pendente(s)`,children:[s.jsx(Sa,{size:10}),we]}),s.jsxs("span",{className:"u-pcs",children:[ve," ",ve===1?"PC":"PCs"]}),s.jsx("span",{className:"u-check","aria-hidden":"true",children:m&&s.jsx(Fn,{size:13,strokeWidth:2.4})})]})]},T.id)})]},C.key))}),s.jsxs(A1,{children:[s.jsxs("span",{children:[X.length," de ",t.length," ",t.length===1?"unidade":"unidades"," · ",Z.length," ",Z.length===1?"bairro":"bairros"]}),s.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const P1=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],O1=[{value:"REC",label:"Recepção",desc:"Balcão em L, longarina e madeira"},{value:"CONS",label:"Consultório",desc:"Maca clínica, soro e biombo"},{value:"FARM",label:"Farmácia / Vacina",desc:"Estantes médicas e piso xadrez"},{value:"ADM",label:"Admin / Enfermagem",desc:"Mural de avisos e área clínica"},{value:"TI",label:"Sala Técnica / TI",desc:"Rack de servidor e infraestrutura"}];function Kp(t,o="SETOR"){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||o}function Yp(t){const o=String((t==null?void 0:t.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI"].includes(o))return o;const a=`${(t==null?void 0:t.code)||""} ${(t==null?void 0:t.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return a.includes("REC")||a.includes("ACOLH")||(t==null?void 0:t.id)===1?"REC":a.includes("CONS")||a.includes("MED")||a.includes("PSI")||(t==null?void 0:t.id)===2?"CONS":a.includes("FAR")||a.includes("VAC")||a.includes("LAB")||(t==null?void 0:t.id)===3?"FARM":a.includes("TI")||a.includes("CPD")||(t==null?void 0:t.id)===8?"TI":"ADM"}const M1=j.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,z1=j.div`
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
`,F1=j.div`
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
`,D1=j.button`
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
`,Qp=j.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,So=j.button`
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
`,B1=j.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,ks=j.div`
  display: grid;
  grid-template-columns: ${({$cols:t})=>t||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,Zt=j.div`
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
`,U1=j.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,H1=j.button`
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
`,Oc=j.label`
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
`,V1=j.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,W1=j.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,js=j.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:t})=>t==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:t})=>t==="danger"?"#991B1B":"#92400E"};
`,G1=j.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,Xp=j.button`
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
`;function q1({isOpen:t,initialMode:o="CREATE_UNIT",units:a=[],activeUnit:c=null,targetSector:d=null,machines:p=[],onClose:g,onCreateUnit:w,onUpdateUnit:y,onDeleteUnit:R,onCreateSector:I,onUpdateSector:A,onDeleteSector:L}){var Ke;const[O,Z]=E.useState(o),[Y,J]=E.useState(!1),[re,B]=E.useState(""),[X,je]=E.useState(""),[pe,Ne]=E.useState(""),[K,Q]=E.useState(!1),[Oe,qe]=E.useState("USF"),[Ve,Ae]=E.useState(""),[Ie,Ce]=E.useState(""),[Ze,ge]=E.useState(!0),[ie,C]=E.useState(""),T=E.useMemo(()=>{const U=new Set(b1);for(const ye of a){const ct=qr(ye);ct&&U.add(ct)}return[...U].sort((ye,ct)=>ye.localeCompare(ct,"pt-BR"))},[a]),[F,m]=E.useState(""),[_,ne]=E.useState(""),[V,he]=E.useState(!1),[ve,xe]=E.useState("CONS"),[ce,we]=E.useState(!0),[$e,Qe]=E.useState(!0),[en,pt]=E.useState(!1),[vt,Gt]=E.useState(""),[Ut,Le]=E.useState(""),[Ot,G]=E.useState("9"),[tn,Tt]=E.useState("5"),[bn,nn]=E.useState(""),Xe=E.useMemo(()=>a.filter(U=>Number(U.id)!==Number(c==null?void 0:c.id)),[a,c]),st=E.useMemo(()=>((c==null?void 0:c.sectors)||[]).filter(U=>Number(U.id)!==Number(d==null?void 0:d.id)),[c,d]),Et=E.useMemo(()=>d?p.filter(U=>Number(U.sector_id)===Number(d.id)).length:0,[p,d]),Nt=Number(((Ke=c==null?void 0:c.summary)==null?void 0:Ke.total)??p.length??0),ht=c==null?void 0:c.id,nr=d==null?void 0:d.id;if(E.useEffect(()=>{var U,ye;t&&(Z(o),B(""),J(!1),o==="CREATE_UNIT"?(je(""),Ne(""),Q(!1),qe("USF"),Ae(""),Ce(""),ge(!0)):o==="EDIT_UNIT"&&c?(je(le(c.name||"")),Ne(c.code||""),Q(!0),qe(c.unit_type||"USF"),Ae(qr(c)),Ce(le(c.address||""))):o==="DELETE_UNIT"?C((U=Xe[0])!=null&&U.id?String(Xe[0].id):""):o==="CREATE_SECTOR"?(m(""),ne(""),he(!1),xe("CONS"),we(!0),Qe(!0),pt(!1),Gt(""),Le(""),G("9"),Tt("5")):o==="EDIT_SECTOR"&&d?(m(le(d.name||"")),ne(d.code||""),he(!0),xe(Yp(d)),we(!1),pt(!1),Gt(String(d.bounds_x??0)),Le(String(d.bounds_z??0)),G(String(d.width_3d??9)),Tt(String(d.depth_3d??5))):o==="DELETE_SECTOR"&&nn((ye=st[0])!=null&&ye.id?String(st[0].id):""))},[t,o,ht,nr]),!t)return null;const bt=U=>{var ye,ct;B(""),Z(U),U==="CREATE_UNIT"?(je(""),Ne(""),Q(!1),qe("USF"),Ae(""),Ce(""),ge(!0)):U==="EDIT_UNIT"&&c?(je(le(c.name||"")),Ne(c.code||""),Q(!0),qe(c.unit_type||"USF"),Ae(qr(c)),Ce(le(c.address||""))):U==="DELETE_UNIT"?C((ye=Xe[0])!=null&&ye.id?String(Xe[0].id):""):U==="CREATE_SECTOR"?(m(""),ne(""),he(!1),xe("CONS"),we(!0),Qe(!0),pt(!1),Gt(""),Le(""),G("9"),Tt("5")):U==="EDIT_SECTOR"&&d?(m(le(d.name||"")),ne(d.code||""),he(!0),xe(Yp(d)),we(!1),pt(!1),Gt(String(d.bounds_x??0)),Le(String(d.bounds_z??0)),G(String(d.width_3d??9)),Tt(String(d.depth_3d??5))):U==="DELETE_SECTOR"&&nn((ct=st[0])!=null&&ct.id?String(st[0].id):"")},Rt=async U=>{U.preventDefault(),B(""),J(!0);try{O==="CREATE_UNIT"?await w({name:X,code:pe,unit_type:Oe,neighborhood:Ve,address:Ie,create_default_sectors:Ze}):O==="EDIT_UNIT"&&c?await y(c.id,{name:X,code:pe,unit_type:Oe,neighborhood:Ve,address:Ie}):O==="DELETE_UNIT"&&c?await R(c.id,{target_unit_id:ie?Number(ie):void 0}):O==="CREATE_SECTOR"&&c?await I(c.id,{name:F,code:_,room_theme:ve,auto_size:$e,...$e?{}:{width_3d:Number(Ot||9),depth_3d:Number(tn||5)},...ce?{}:{bounds_x:vt===""?void 0:Number(vt),bounds_z:Ut===""?void 0:Number(Ut)}}):O==="EDIT_SECTOR"&&d?await A(d.id,{name:F,code:_,room_theme:ve,width_3d:Number(Ot||9),depth_3d:Number(tn||5),bounds_x:vt===""?void 0:Number(vt),bounds_z:Ut===""?void 0:Number(Ut)}):O==="DELETE_SECTOR"&&d&&await L(d.id,{target_sector_id:bn?Number(bn):void 0}),g()}catch(ye){B((ye==null?void 0:ye.message)||"Não foi possível concluir a operação.")}finally{J(!1)}},Un=O==="EDIT_SECTOR"||O==="DELETE_SECTOR",wn={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${le((c==null?void 0:c.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${le((c==null?void 0:c.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${le((c==null?void 0:c.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${le((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${le((d==null?void 0:d.name)||"")}`}[O];return s.jsx(M1,{onClick:()=>!Y&&g(),children:s.jsxs(z1,{onClick:U=>U.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsxs(F1,{children:[s.jsxs("div",{children:[s.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",c?le(c.code):"RMM"]}),s.jsx("div",{className:"m-title",children:wn})]}),s.jsx(D1,{type:"button",onClick:()=>!Y&&g(),title:"Fechar",children:"✕"})]}),Un?s.jsxs(Qp,{children:[s.jsx(So,{type:"button",$active:O==="EDIT_SECTOR",onClick:()=>bt("EDIT_SECTOR"),children:"Editar Setor"}),s.jsx(So,{type:"button",$danger:!0,$active:O==="DELETE_SECTOR",onClick:()=>bt("DELETE_SECTOR"),children:"Excluir Setor"})]}):s.jsxs(Qp,{children:[s.jsx(So,{type:"button",$active:O==="CREATE_UNIT",onClick:()=>bt("CREATE_UNIT"),children:"+ Nova Unidade"}),c&&s.jsxs(s.Fragment,{children:[s.jsx(So,{type:"button",$active:O==="CREATE_SECTOR",onClick:()=>bt("CREATE_SECTOR"),children:"+ Novo Setor"}),s.jsx(So,{type:"button",$active:O==="EDIT_UNIT",onClick:()=>bt("EDIT_UNIT"),children:"Editar Unidade"}),s.jsx(So,{type:"button",$danger:!0,$active:O==="DELETE_UNIT",onClick:()=>bt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),s.jsxs(B1,{onSubmit:Rt,children:[re&&s.jsx(js,{$tone:"danger",children:re}),(O==="CREATE_UNIT"||O==="EDIT_UNIT")&&s.jsxs(s.Fragment,{children:[s.jsxs(ks,{$cols:"2fr 1fr",children:[s.jsxs(Zt,{children:[s.jsx("label",{children:"Nome da Unidade de Saúde *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:X,onChange:U=>{const ye=U.target.value;je(ye),!K&&O==="CREATE_UNIT"&&Ne(Kp(ye,"UNI"))}})]}),s.jsxs(Zt,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única"})]}),s.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:pe,onChange:U=>{Q(!0),Ne(U.target.value.toUpperCase())}})]})]}),s.jsxs(ks,{$cols:"1fr 1fr",children:[s.jsxs(Zt,{children:[s.jsx("label",{children:"Tipo de Estabelecimento"}),s.jsx("select",{value:Oe,onChange:U=>qe(U.target.value),children:P1.map(U=>s.jsx("option",{value:U.value,children:U.label},U.value))})]}),s.jsxs(Zt,{children:[s.jsxs("label",{children:["Bairro / Distrito",s.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),s.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:Ve,onChange:U=>Ae(U.target.value)}),s.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:T.map(U=>s.jsx("option",{value:U},U))})]})]}),s.jsxs(Zt,{children:[s.jsx("label",{children:"Endereço / Referência"}),s.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Ie,onChange:U=>Ce(U.target.value)})]}),O==="CREATE_UNIT"&&s.jsxs(Oc,{children:[s.jsx("input",{type:"checkbox",checked:Ze,onChange:U=>ge(U.target.checked)}),s.jsx("span",{children:"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]})]}),O==="DELETE_UNIT"&&c&&s.jsxs(s.Fragment,{children:[Xe.length===0?s.jsxs(js,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",s.jsx("strong",{children:le(c.name)}),"."]}):s.jsxs(js,{$tone:"warning",children:["A unidade ",s.jsx("strong",{children:le(c.name)})," possui"," ",s.jsxs("strong",{children:[(c.sectors||[]).length," setor(es)"]})," e"," ",s.jsxs("strong",{children:[Nt," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Xe.length>0&&Nt>0&&s.jsxs(Zt,{children:[s.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),s.jsx("select",{value:ie,onChange:U=>C(U.target.value),required:!0,children:Xe.map(U=>s.jsxs("option",{value:U.id,children:["[",U.code,"] ",le(U.name)]},U.id))})]})]}),(O==="CREATE_SECTOR"||O==="EDIT_SECTOR")&&s.jsxs(s.Fragment,{children:[s.jsxs(ks,{$cols:"2fr 1fr",children:[s.jsxs(Zt,{children:[s.jsx("label",{children:"Nome do Setor *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:F,onChange:U=>{const ye=U.target.value;m(ye),!V&&O==="CREATE_SECTOR"&&ne(Kp(ye,"SETOR"))}})]}),s.jsxs(Zt,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única na unidade"})]}),s.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:_,onChange:U=>{he(!0),ne(U.target.value.toUpperCase())}})]})]}),s.jsxs(Zt,{children:[s.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",s.jsx("span",{className:"hint",children:"Define móveis e piso na maquete"})]}),s.jsx(U1,{children:O1.map(U=>s.jsxs(H1,{type:"button",$selected:ve===U.value,onClick:()=>xe(U.value),children:[s.jsx("div",{className:"t-code",children:U.value}),s.jsx("div",{className:"t-name",children:U.label}),s.jsx("div",{className:"t-desc",children:U.desc})]},U.value))})]}),s.jsx(W1,{type:"button",onClick:()=>pt(U=>!U),children:en?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),en&&s.jsxs(V1,{children:[O==="CREATE_SECTOR"&&s.jsxs(Oc,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:ce,onChange:U=>we(U.target.checked)}),s.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),O==="CREATE_SECTOR"&&s.jsxs(Oc,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:$e,onChange:U=>Qe(U.target.checked)}),s.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),s.jsxs(ks,{$cols:"repeat(2, 1fr)",children:[s.jsxs(Zt,{children:[s.jsx("label",{children:"Largura da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:Ot,disabled:O==="CREATE_SECTOR"&&$e,onChange:U=>G(U.target.value)})]}),s.jsxs(Zt,{children:[s.jsx("label",{children:"Profundidade da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:tn,disabled:O==="CREATE_SECTOR"&&$e,onChange:U=>Tt(U.target.value)})]})]}),(!ce||O==="EDIT_SECTOR")&&s.jsxs(ks,{$cols:"repeat(2, 1fr)",children:[s.jsxs(Zt,{children:[s.jsx("label",{children:"Posição X Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:vt,placeholder:"-4.5, 4.5, 13.5...",onChange:U=>Gt(U.target.value)})]}),s.jsxs(Zt,{children:[s.jsx("label",{children:"Posição Z Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:Ut,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:U=>Le(U.target.value)})]})]})]})]}),O==="DELETE_SECTOR"&&d&&s.jsxs(s.Fragment,{children:[st.length===0&&Et>0?s.jsxs(js,{$tone:"danger",children:["O setor ",s.jsx("strong",{children:le(d.name)})," é o único setor desta unidade e contém ",s.jsxs("strong",{children:[Et," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):s.jsxs(js,{$tone:"warning",children:["Confirma a exclusão do setor"," ",s.jsx("strong",{children:le(d.name)})," (",d.code,") da unidade ",s.jsx("strong",{children:le((c==null?void 0:c.name)||"")}),"?",Et>0?` Os ${Et} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),st.length>0&&Et>0&&s.jsxs(Zt,{children:[s.jsx("label",{children:"Transferir computadores deste setor para:"}),s.jsx("select",{value:bn,onChange:U=>nn(U.target.value),required:!0,children:st.map(U=>s.jsxs("option",{value:U.id,children:["[",U.code,"] ",le(U.name)]},U.id))})]})]}),s.jsxs(G1,{children:[s.jsx(Xp,{type:"button",onClick:()=>!Y&&g(),disabled:Y,children:"Cancelar"}),s.jsx(Xp,{type:"submit",$variant:O==="DELETE_UNIT"||O==="DELETE_SECTOR"?"danger":"primary",disabled:Y||O==="DELETE_UNIT"&&Xe.length===0||O==="DELETE_SECTOR"&&st.length===0&&Et>0,children:Y?"Processando...":O==="CREATE_UNIT"?"Criar Unidade":O==="EDIT_UNIT"?"Salvar Unidade":O==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":O==="CREATE_SECTOR"?"Criar Setor 3D":O==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const K1=E.lazy(()=>Ro(()=>import("./DigitalTwin3D-DpIewSjg.js"),__vite__mapDeps([0,1])).then(t=>({default:t.DigitalTwin3D}))),Y1=E.lazy(()=>Ro(()=>import("./ModelShowcase-jcLDtyzc.js"),__vite__mapDeps([2,1]))),Q1=E.lazy(()=>Ro(()=>import("./InventoryView-CVcnuaGG.js"),[]).then(t=>({default:t.InventoryView}))),X1=E.lazy(()=>Ro(()=>import("./MonitoringAuditView-Djb6dCRG.js"),[]).then(t=>({default:t.MonitoringAuditView}))),J1=E.lazy(()=>Ro(()=>import("./SettingsView-Dxtxxkxf.js"),[]).then(t=>({default:t.SettingsView}))),Z1=E.lazy(()=>Ro(()=>import("./NetworkOverviewView-DNo1OThc.js"),[]).then(t=>({default:t.NetworkOverviewView}))),ev={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function Qh(t){return String(t||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function tv(t){const o=Qh(t).split(/\s+/).filter(Boolean);return o.length===0?"TI":o.length===1?o[0].slice(0,2).toUpperCase():`${o[0][0]}${o[o.length-1][0]}`.toUpperCase()}const nv=j.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,rv=j.header`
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
`,ov=j.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({theme:t})=>t.radius.sm};
  border: 1px solid ${({theme:t})=>t.colors.borderSubtle};
  background: ${({theme:t})=>t.colors.bgSurfaceSubtle};
  flex-shrink: 0;
`,Cs=j.button`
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

  @media (max-width: 1360px) {
    padding: 0 8px;
    font-size: 0.73rem;
  }
`,sv=j.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.bgCanvas};
`,iv=j.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,av=j.div`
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
`,Jp=j.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:t})=>t||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,lv=j.nav`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`;j.div`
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
`;const cv=j.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
`;j.button`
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
`;const aa=j.button`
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
`,uv=j.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }
`,Es=j.span`
  width: 1px;
  height: 20px;
  background: ${({theme:t})=>t.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;
`,dv=j.div`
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
`,fv=j.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 16px 14px;
  gap: 8px;
  pointer-events: none;
`,pv=j.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,hv=j.div`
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
`,mv=j.button`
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
`,gv=j.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,Mc=j.button`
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
`,xv=j.div`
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
`,zn=j.button`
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
`,yv=j.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,vv=j.button`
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
`,bv=j.aside`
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
`,zc=j.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Fc=j.div`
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
`,wv=j.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,la=j.div`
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
`,Dc=j.button`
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
`,Ns=j.button`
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
`,Sv=j.div`
  display: flex;
  flex-direction: column;
`,kv=j.div`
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
`,jv=j.button`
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
`,Zp=j.p`
  font-size: 0.76rem;
  color: ${({theme:t})=>t.colors.textSecondary};
  line-height: 1.45;
`,Cv=j.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,Ev=j.button`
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
`,Nv=j.footer`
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
`,_v=j.div`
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
`,Iv=j.button`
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
`,$v=j.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Tv=j.div`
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
`,Rv=j.button`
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
`,Av=j.button`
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
`,lu=j.div`
  position: fixed;
  inset: 0;
  background: ${({theme:t})=>t.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:t})=>t.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:t})=>t.colors.textSecondary};
`,eh=86400;function Bc(t,o){if(!t)return{isInactive24h:!1,mode:null,seconds:0};const a=t.health_status==="OFFLINE",c=t.last_seen_at?Math.max(0,Math.floor((o-new Date(t.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(t.idle_seconds||0)));return a&&c>=eh?{isInactive24h:!0,mode:"OFFLINE",seconds:c}:!a&&d>=eh?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:a?c:d}}function ko(t){const o=Math.max(0,Math.floor(Number(t||0)));if(o<60)return`${o}s`;const a=Math.floor(o/60);if(a<60)return`${a}m`;const c=Math.floor(a/60);return c<24?`${c}h ${a%60}m`:`${Math.floor(c/24)}d ${c%24}h`}const cu="rmm.authToken";function th(){try{return window.sessionStorage.getItem(cu)||null}catch{return null}}function Uc(t){try{t?window.sessionStorage.setItem(cu,t):window.sessionStorage.removeItem(cu)}catch{}}function Lv(){const t=E.useMemo(()=>{const o=new URLSearchParams(window.location.search);return o.get("showcase")!=="1"?null:{angle:o.get("angle")||"iso"}},[]);return t?s.jsxs(ha,{theme:oe,children:[s.jsx(ma,{}),s.jsx(E.Suspense,{fallback:s.jsx(lu,{children:"Carregando cena de homologação 3D..."}),children:s.jsx(Y1,{angle:t.angle})})]}):s.jsx(Pv,{})}function Pv(){var Oo,Mo,Vs;const[t,o]=E.useState({token:null,user:null,checking:!0}),[a,c]=E.useState(""),[d,p]=E.useState({open:!1,busy:!1,resultMsg:""}),[g,w]=E.useState([]),[y,R]=E.useState(1),[I,A]=E.useState([]),[L,O]=E.useState("MAP"),[Z,Y]=E.useState(null),[J,re]=E.useState(null),[B,X]=E.useState(null),[je,pe]=E.useState(null),[Ne,K]=E.useState(null),[Q,Oe]=E.useState([]),[qe,Ve]=E.useState([]),[Ae,Ie]=E.useState([]),[Ce,Ze]=E.useState(!1),[ge,ie]=E.useState("ISO"),[C,T]=E.useState(0),F=E.useRef(ge);F.current=ge;const[m,_]=E.useState(()=>{var v;try{const P=window.localStorage.getItem("rmm.twinQuality");return P==="BALANCED"||P==="HIGH"?P:Number(((v=window.navigator)==null?void 0:v.hardwareConcurrency)||8)<=4?"BALANCED":"HIGH"}catch{return"HIGH"}}),[ne,V]=E.useState("ALL"),[he,ve]=E.useState(null),[xe,ce]=E.useState(()=>{try{return window.localStorage.getItem("rmm.topControlsCollapsed")==="1"}catch{return!1}}),[we,$e]=E.useState(""),[Qe,en]=E.useState(()=>{try{return window.localStorage.getItem("rmm.dockCollapsed")==="1"}catch{return!1}}),[pt,vt]=E.useState(()=>{try{return window.localStorage.getItem("rmm.leftRailCollapsed")==="1"}catch{return!1}}),Gt=E.useRef(y),Ut=E.useRef(B);E.useEffect(()=>{Gt.current=y},[y]),E.useEffect(()=>{Ut.current=B},[B]);const[Le,Ot]=E.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});E.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Le||"ALL")}catch{}},[Le]),E.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",Qe?"1":"0")}catch{}},[Qe]),E.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",xe?"1":"0")}catch{}},[xe]),E.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",pt?"1":"0")}catch{}},[pt]);const[G,tn]=E.useState(Date.now()),[Tt,bn]=E.useState(()=>Date.now()),[nn,Xe]=E.useState({furniture:!0,labels:!0}),[st,Et]=E.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Nt=E.useCallback((v="")=>{const P=th();P&&Ge.logout(P),Uc(null),o({token:null,user:null,checking:!1}),Ze(!1),w([]),A([]),O("MAP"),K(null),Oe([]),Ie([]),c(v)},[]),ht=E.useCallback(async()=>{if(t.token)try{await Ge.downloadAgentInstaller(t.token)}catch(v){(v==null?void 0:v.status)===401&&Nt("Sua sessão expirou. Faça login novamente.")}},[t.token,Nt]),nr=E.useCallback(async(v,P)=>{const $=await Ge.login(v,P);return Uc($.token),c(""),o({token:$.token,user:$.user,checking:!1}),$},[]);E.useEffect(()=>{const v=th();if(!v){o({token:null,user:null,checking:!1});return}Ge.getMe(v).then(P=>{o({token:v,user:P.user,checking:!1})}).catch(()=>{Uc(null),o({token:null,user:null,checking:!1})})},[]);const bt=((Oo=t.user)==null?void 0:Oo.role)==="ADMIN_N2"||((Mo=t.user)==null?void 0:Mo.role)==="TECH_N1",Rt=(v,P=null)=>{Et({isOpen:!0,mode:v,targetSector:P})},Un=()=>{Et(v=>({...v,isOpen:!1}))};E.useEffect(()=>{const v=setInterval(()=>tn(Date.now()),1e3),P=setInterval(()=>bn(Date.now()),3e4);return()=>{clearInterval(v),clearInterval(P)}},[]);const wn=v=>{Xe(P=>({...P,[v]:!P[v]}))},Ke=E.useCallback(async(v,P,$)=>{var z;try{const[de,Fe,_e,Vn]=await Promise.all([Ge.getUnits(v),Ge.getMachines(v),Ge.getTaskCatalog(v),Ge.getAlerts(v)]),dt=Fe.machines||[],mt=dt.filter(St=>Number(St.unit_id)===Number(P));w(de.units||[]),A(dt),Ve(_e.tasks||[]),Ie(Vn.alerts||[]);const Tr=$&&mt.some(St=>St.id===Number($))?$:((z=mt[0])==null?void 0:z.id)||null;if(Tr){const[St,zo]=await Promise.all([Ge.getMachineDiagnostics(v,Tr),Ge.getMachineMessages(v,Tr).catch(()=>({messages:[]}))]);K(St),Oe(zo.messages||[])}else K(null),Oe([])}catch(de){if((de==null?void 0:de.status)===401){Nt("Sua sessão expirou. Faça login novamente.");return}throw de}},[Nt]);E.useEffect(()=>{t.token&&Ge.getAgentVersionInfo().then(v=>Y(v)).catch(()=>{})},[t.token]),E.useEffect(()=>{if(!t.token)return;const v=t.token,P=qx(v,{onConnect:()=>Ze(!0),onDisconnect:()=>Ze(!1),onMachineUpdated:$=>{const z=Number(Gt.current),de=Number($.unit_id),Fe=z>0&&de===z;A(_e=>_e.some(dt=>dt.id===$.id)?_e.map(dt=>dt.id===$.id?$:dt):[..._e,$]),K(_e=>!_e||!_e.machine?_e:_e.machine.id===$.id?Fe?{..._e,machine:$}:null:_e),Ge.getUnits(v).then(_e=>w(_e.units||[])).catch(()=>{})},onMachineDeleted:({id:$})=>{A(z=>z.filter(de=>de.id!==Number($))),K(z=>{var de;return((de=z==null?void 0:z.machine)==null?void 0:de.id)===Number($)?null:z}),Ge.getUnits(v).then(z=>w(z.units||[])).catch(()=>{})},onAlertTriggered:$=>{Ie(z=>[$,...z.filter(de=>de.id!==$.id).slice(0,99)])},onTaskUpdated:$=>{const z=Ut.current;$&&$.machine_id&&K(de=>{var dt;if(!de||Number((dt=de.machine)==null?void 0:dt.id)!==Number($.machine_id))return de;const Fe=de.tasks||[],Vn=Fe.some(mt=>mt.task_id===$.task_id)?Fe.map(mt=>mt.task_id===$.task_id?$:mt):[$,...Fe];return{...de,tasks:Vn}}),$!=null&&$.machine_id&&Number($.machine_id)===Number(z)&&Ge.getMachineDiagnostics(v,$.machine_id).then(de=>{Number(Ut.current)===Number($.machine_id)&&K(de)}).catch(()=>{})},onAgentMessage:$=>{if(!$||!$.machine_id)return;const z=Number($.machine_id);A(Fe=>Fe.map(_e=>Number(_e.id)!==z?_e:$.direction==="CLIENT_TO_SERVER"?{..._e,pending_messages_count:Math.max(0,Number(_e.pending_messages_count||0))+1,last_client_message_at:$.created_at||new Date().toISOString(),last_client_message_id:$.id||_e.last_client_message_id||null}:$.direction==="SERVER_TO_CLIENT"?{..._e,pending_messages_count:0}:_e));const de=Number(Ut.current);!de||z!==de||Oe(Fe=>$.id!==void 0&&Fe.some(_e=>_e.id===$.id)?Fe:[...Fe,$])},onUnitsUpdated:$=>{Array.isArray($==null?void 0:$.units)&&w($.units)},onAuditCreated:$=>{$&&$.id&&re($)}});return()=>{P.close()}},[t.token]),E.useEffect(()=>{if(!t.token)return;Ke(t.token,y,B).catch(()=>{});const v=setInterval(()=>{Ke(t.token,y,B).catch(()=>{})},12e3);return()=>clearInterval(v)},[t.token,y,B,Ke]),E.useEffect(()=>{g.length>0&&!g.some(v=>v.id===Number(y))&&(R(g[0].id),pe(null),X(null),K(null))},[g,y]);const U=E.useMemo(()=>I.filter(v=>Number(v.unit_id)===Number(y)),[I,y]),ye=g.find(v=>v.id===Number(y))||g[0],ct=U.find(v=>v.id===Number(B))||U[0]||null,cn=E.useMemo(()=>((ye==null?void 0:ye.sectors)||[]).find(v=>v.id===Number(je))||null,[ye,je]),rr=E.useMemo(()=>{const v=Ae.filter($=>$.status!=="RESOLVED").length,P=I.filter($=>Bc($,G).isInactive24h?!Ae.some(de=>Number(de.machine_id)===Number($.id)&&de.metric_name==="INACTIVITY_24H"&&de.status!=="RESOLVED"):!1).length;return v+P},[Ae,I,G]),Sn=Tt,Me=E.useMemo(()=>v1(U,Sn),[U,Sn]),un=E.useMemo(()=>{let v=U;if(ne!=="ALL"&&(v=v.filter($=>y1($,ne,Sn))),!we.trim())return v;const P=we.toLowerCase();return v.filter($=>String($.hostname||"").toLowerCase().includes(P)||String($.ip_address||"").toLowerCase().includes(P)||String($.sector_name||"").toLowerCase().includes(P))},[U,ne,Sn,we]),Rn=g.reduce((v,P)=>{var $,z,de,Fe,_e;return{total:v.total+((($=P.summary)==null?void 0:$.total)||0),NORMAL:v.NORMAL+(((z=P.summary)==null?void 0:z.NORMAL)||0),WARNING:v.WARNING+(((de=P.summary)==null?void 0:de.WARNING)||0),CRITICAL:v.CRITICAL+(((Fe=P.summary)==null?void 0:Fe.CRITICAL)||0),OFFLINE:v.OFFLINE+(((_e=P.summary)==null?void 0:_e.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function Yr(v){const P=await Ge.dispatchAuthorizedTask(t.token,v);return await Ke(t.token,y,v.machineId),P}async function Qr(v,P){return(await Ge.getApprovedPrinters(t.token,v,P)).printers||[]}async function Xr(v){const P=await Ge.refreshMachineTelemetryNow(t.token,v);return await Ke(t.token,y,v),P}async function _r(v){const P=await Ge.updateMachineAgent(t.token,v);return await Ke(t.token,y,v),P}async function or(){p(v=>({...v,busy:!0,resultMsg:""}));try{const v=await Ge.updateAllAgents(t.token);await Ke(t.token,y,B),p({open:!0,busy:!1,resultMsg:v.message||"Ordem de atualização enviada para todas as máquinas."})}catch(v){p({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${v.message}`})}}async function Ir(v,P){const $=await Ge.sendMachineMessage(t.token,v,P);return await Ke(t.token,y,v),$}async function M(v,{unitId:P,sectorId:$}){const z=await Ge.updateMachineLocation(t.token,v,{unitId:P,sectorId:$}),de=L==="MAP"?Number(P):y;return L==="MAP"&&R(Number(P)),await Ke(t.token,de,v),z}async function ee(v,P){const $=await Ge.revokeMachine(t.token,v,P,P?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await Ke(t.token,y,B),$}function me(v){v&&(v.unit_id&&R(Number(v.unit_id)),X(Number(v.id)),pe(null),ie("FOCUS"),O("MAP"))}function ze(v){v&&(R(Number(v.id)),Ot(_o(v)),X(null),pe(null),V("ALL"),K(null),ie("ISO"),O("MAP"))}function et(v,P){!v||!P||(R(Number(v.id)),Ot(_o(v)),X(Number(P.id)),pe(null),V("ALL"),ie("FOCUS"),ve({tab:"CHAT",nonce:Date.now()}),O("MAP"))}const wt=E.useCallback(v=>{v&&(X(v.id),F.current!=="FIRST_PERSON"&&(pe(null),ie("FOCUS")))},[]),Mt=E.useCallback(v=>{v&&(X(v.id),F.current!=="FIRST_PERSON"&&(pe(null),ie("FOCUS")),ve({tab:"CHAT",nonce:Date.now()}))},[]),Ht=E.useCallback(v=>{v&&(pe(Number(v.id)),ie("SECTOR"))},[]),rn=E.useCallback(v=>{v!=null&&v.id&&pe(Number(v.id)),T(P=>P+1),ie("FIRST_PERSON")},[]),Ye=E.useCallback(()=>{pe(null),ie("ISO")},[]);E.useEffect(()=>{if(L!=="MAP"||ge!=="FIRST_PERSON")return;const v=P=>{var z;if(P.key!=="Escape")return;const $=(((z=document.activeElement)==null?void 0:z.tagName)||"").toUpperCase();$==="INPUT"||$==="TEXTAREA"||$==="SELECT"||st.open||d.open||(P.preventDefault(),Ye())};return window.addEventListener("keydown",v),()=>window.removeEventListener("keydown",v)},[L,ge,st.open,d.open,Ye]);async function Hn(v){await Ge.deleteMachine(t.token,v),X(null),await Ke(t.token,y,null)}async function dn(v){var z;const P=await Ge.createUnit(t.token,v);Array.isArray(P.units)&&w(P.units);const $=((z=P.unit)==null?void 0:z.id)||y;if(P.unit&&Le!=="ALL"){const de=_o(P.unit);de!==Le&&Ot(de)}return R($),X(null),pe(null),K(null),ie("ISO"),await Ke(t.token,$,null),P}async function $r(v,P){const $=await Ge.updateUnit(t.token,v,P);return Array.isArray($.units)&&w($.units),await Ke(t.token,y,B),$}async function An(v,P){var Fe;const $=await Ge.deleteUnit(t.token,v,P),z=Array.isArray($.units)?$.units:[];w(z);const de=$.target_unit_id||((Fe=z[0])==null?void 0:Fe.id)||1;return R(de),X(null),pe(null),K(null),ie("ISO"),await Ke(t.token,de,null),$}async function La(v,P){var z;const $=await Ge.createSector(t.token,v,P);return Array.isArray($.units)&&w($.units),(z=$.sector)!=null&&z.id&&(pe($.sector.id),ie("SECTOR")),await Ke(t.token,y,B),$}async function Us(v,P){const $=await Ge.updateSector(t.token,v,P);return Array.isArray($.units)&&w($.units),await Ke(t.token,y,B),$}async function Hs(v,P){const $=await Ge.deleteSector(t.token,v,P);return Array.isArray($.units)&&w($.units),Number(je)===Number(v)&&(pe(null),ie("ISO")),await Ke(t.token,y,B),$}return t.checking?s.jsxs(ha,{theme:oe,children:[s.jsx(ma,{}),s.jsx(lu,{children:"Validando sessão Pulso RMM..."})]}):!t.token||!t.user?s.jsxs(ha,{theme:oe,children:[s.jsx(ma,{}),s.jsx(Ry,{onAuthenticated:nr,sessionNotice:a})]}):s.jsxs(ha,{theme:oe,children:[s.jsx(ma,{}),L==="MAP"&&s.jsx(E.Suspense,{fallback:s.jsx(lu,{children:"Carregando Gêmeo Digital 3D..."}),children:s.jsx(K1,{activeUnit:ye,machines:U,selectedMachine:ct,selectedSector:cn,activeFilter:ne,nowTimestamp:Sn,cameraMode:ge,fpEntryNonce:C,qualityMode:m,sceneLayers:nn,onUserOrbit:()=>{ge!=="FREE"&&ge!=="FIRST_PERSON"&&ie("FREE")},onSelectMachine:wt,onOpenMachineChat:Mt,onSelectSector:Ht,onEnterSector:rn,onExitToOverview:Ye})}),s.jsxs(nv,{children:[s.jsxs(rv,{children:[s.jsxs(av,{children:[s.jsx(nu,{size:26}),s.jsxs("div",{className:"brand-copy",children:[s.jsx("span",{className:"brand-title",children:"Pulso RMM"}),s.jsxs("span",{className:"brand-status",children:[s.jsx(Jp,{$color:Ce?oe.colors.status.NORMAL:oe.colors.status.WARNING}),s.jsx("span",{children:Ce?"Tempo real ativo":"Reconectando"})]})]})]}),s.jsx(Es,{"aria-hidden":"true"}),s.jsxs(ov,{"aria-label":"Módulos do Pulso RMM",children:[s.jsxs(Cs,{type:"button",$active:L==="NETWORK","aria-current":L==="NETWORK"?"page":void 0,onClick:()=>O("NETWORK"),children:[s.jsx(qh,{size:13}),s.jsx("span",{children:"Rede"})]}),s.jsxs(Cs,{type:"button",$active:L==="MAP","aria-current":L==="MAP"?"page":void 0,onClick:()=>O("MAP"),children:[s.jsx(ly,{size:13}),s.jsx("span",{children:"Mapa"})]}),s.jsxs(Cs,{type:"button",$active:L==="INVENTORY","aria-current":L==="INVENTORY"?"page":void 0,onClick:()=>O("INVENTORY"),children:[s.jsx(cy,{size:13}),s.jsx("span",{children:"Inventário"})]}),s.jsxs(Cs,{type:"button",$active:L==="MONITORING","aria-current":L==="MONITORING"?"page":void 0,onClick:()=>O("MONITORING"),children:[s.jsx(uy,{size:13}),s.jsx("span",{children:"Monitoramento"}),rr>0&&s.jsx("span",{className:"m-badge",children:rr})]}),s.jsxs(Cs,{type:"button",$active:L==="SETTINGS","aria-current":L==="SETTINGS"?"page":void 0,onClick:()=>O("SETTINGS"),children:[s.jsx(dy,{size:13}),s.jsx("span",{children:"Configurações"})]})]}),L==="MAP"?s.jsxs(s.Fragment,{children:[s.jsx(Es,{"aria-hidden":"true"}),s.jsxs(lv,{"aria-label":"Unidades de Saúde",children:[s.jsx(L1,{units:g,selectedUnitId:y,neighborhoodFilter:Le,onNeighborhoodFilterChange:Ot,onSelectUnit:v=>{R(v),X(null),pe(null),V("ALL"),K(null),ie("ISO")}}),bt&&s.jsxs(cv,{children:[s.jsx(aa,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>Rt("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:s.jsx(Cp,{size:14})}),ye&&s.jsx(aa,{type:"button",$iconOnly:!0,onClick:()=>Rt("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:s.jsx(Ep,{size:14})})]})]})]}):s.jsx("div",{style:{flex:1}}),s.jsxs(uv,{children:[s.jsxs(aa,{type:"button",onClick:ht,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[s.jsx(Kx,{size:14}),s.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Vs=t.user)==null?void 0:Vs.role)==="ADMIN_N2"&&s.jsxs(aa,{type:"button",$accent:!0,onClick:()=>p({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[s.jsx(Wh,{size:14}),s.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),s.jsx(Es,{"aria-hidden":"true"}),s.jsxs(dv,{title:t.user.email,children:[s.jsx("span",{className:"u-avatar",children:tv(t.user.name)}),s.jsxs("div",{className:"u-meta",children:[s.jsx("span",{className:"u-name",children:Qh(t.user.name)}),s.jsx("span",{className:"u-role",children:ev[t.user.role]||t.user.role})]}),s.jsx(Ns,{type:"button",$danger:!0,onClick:()=>Nt(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:s.jsx(Yx,{size:14})})]})]})]}),L==="MAP"?s.jsxs(fv,{children:[s.jsxs(pv,{children:[s.jsx(xv,{children:xe?s.jsxs(s.Fragment,{children:[s.jsx("span",{style:{fontFamily:oe.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:oe.colors.textSecondary,padding:"0 8px"},children:`3D · ${ge}`}),s.jsxs(zn,{type:"button",onClick:()=>ce(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[s.jsx(wa,{size:14}),s.jsx("span",{children:"Visualização"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(zn,{type:"button",$active:ge==="ISO",onClick:()=>{pe(null),ie("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),s.jsx(zn,{type:"button",$active:ge==="TOP",onClick:()=>ie("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),s.jsxs(zn,{type:"button",$active:ge==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(ge==="FIRST_PERSON")Ye();else{const v=cn||((ye==null?void 0:ye.sectors)||[]).find(P=>Number(P.id)===Number(ct==null?void 0:ct.sector_id))||((ye==null?void 0:ye.sectors)||[])[0]||null;rn(v)}},title:ge==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[s.jsx(Ip,{size:13}),s.jsx("span",{children:ge==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),s.jsx(zn,{type:"button",$active:ge==="FOCUS",onClick:()=>ie("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),s.jsx(zn,{type:"button",$active:ge==="ORBIT",onClick:()=>ie(v=>v==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),s.jsx(Es,{"aria-hidden":"true"}),s.jsxs(zn,{type:"button",$active:nn.furniture,onClick:()=>wn("furniture"),title:"Alternar mobiliário 3D",children:[s.jsx(Zx,{size:13}),s.jsx("span",{children:"Mobiliário"})]}),s.jsxs(zn,{type:"button",$active:nn.labels,onClick:()=>wn("labels"),title:"Alternar rótulos das estações",children:[s.jsx(ey,{size:13}),s.jsx("span",{children:"Rótulos"})]}),s.jsxs(zn,{type:"button",$active:m==="HIGH",onClick:()=>{_(v=>{const P=v==="HIGH"?"BALANCED":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",P)}catch{}return P})},title:"Alternar qualidade gráfica entre Realista (sombras 2K) e Equilibrado (GPUs integradas)",children:[s.jsx(Kh,{size:13}),s.jsx("span",{children:m==="HIGH"?"Realista":"Equilibrado"})]}),s.jsx(Es,{"aria-hidden":"true"}),s.jsx(zn,{type:"button",onClick:()=>ce(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:s.jsx(wa,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!xe||ne!=="ALL")&&s.jsxs(hv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[x1.filter(v=>v.id!=="IDLE"||Me.supportsIdleCount>0||Me.idle>0).map(v=>{const P={ALL:Me.total,ONLINE:Me.online,WARNING:Me.warning,CRITICAL:Me.critical,OFFLINE:Me.offline,OFFLINE_24H:Me.offline24h,IDLE:Me.idle,MESSAGES:Me.withMessages},$={ALL:{dot:oe.colors.textSecondary,tone:oe.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:lt.NORMAL.accent,tone:lt.NORMAL.text,bg:lt.NORMAL.pillBg},WARNING:{dot:lt.WARNING.accent,tone:lt.WARNING.text,bg:lt.WARNING.pillBg},CRITICAL:{dot:lt.CRITICAL.accent,tone:lt.CRITICAL.text,bg:lt.CRITICAL.pillBg},OFFLINE:{dot:lt.OFFLINE.accent,tone:lt.OFFLINE.text,bg:lt.OFFLINE.pillBg},OFFLINE_24H:{dot:lt.OFFLINE_24H.accent,tone:lt.OFFLINE_24H.text,bg:lt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:As,tone:As,bg:"rgba(15, 118, 110, 0.12)"}},z=$[v.id]||$.ALL,de=P[v.id]??0,Fe=ne===v.id;return s.jsxs(mv,{type:"button","data-map-filter":v.id,$active:Fe,$zero:de===0&&v.id!=="ALL",$dot:z.dot,$tone:z.tone,$activeBg:z.bg,"aria-pressed":Fe,onClick:()=>V(_e=>_e===v.id&&v.id!=="ALL"?"ALL":v.id),children:[v.id==="MESSAGES"?s.jsx(Sa,{size:11}):v.id==="OFFLINE_24H"?s.jsx(Fs,{size:11}):v.id==="IDLE"?s.jsx(_p,{size:11}):v.id==="CRITICAL"?s.jsx(fy,{size:11}):s.jsx("span",{className:"f-dot"}),s.jsx("span",{children:v.label}),s.jsx("span",{className:"f-cnt",children:de})]},v.id)}),ne!=="ALL"&&s.jsxs(Dc,{type:"button",onClick:()=>V("ALL"),title:"Limpar filtro e voltar à visão geral",children:[s.jsx(Np,{size:11}),s.jsx("span",{children:"Limpar"})]})]})]}),s.jsxs(yv,{children:[(()=>{const P=[...U.map(z=>({machine:z,info:Bc(z,G)})).filter(({info:z})=>z.isInactive24h).filter(({machine:z})=>!Ae.some(de=>Number(de.machine_id)===Number(z.id)&&de.metric_name==="INACTIVITY_24H"&&de.status!=="RESOLVED")).map(({machine:z,info:de})=>({id:`live-inact-${z.id}`,machine_id:z.id,hostname:z.hostname,unit_name:z.unit_name||(ye==null?void 0:ye.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:de.mode==="OFFLINE"?`Sem comunicação há ${ko(de.seconds)} (>24h).`:`Ligado sem interação há ${ko(de.seconds)} (>24h).`})),...Ae],$=P.filter(z=>z.status!=="RESOLVED").length;return pt?s.jsxs(vv,{type:"button",onClick:()=>vt(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[s.jsx(ty,{size:15}),s.jsx("span",{children:"Painel"}),$>0&&s.jsx("span",{className:"alert-pill",children:$})]}):s.jsxs(bv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[s.jsxs(zc,{children:[s.jsxs(Fc,{children:[s.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),s.jsxs("div",{className:"sec-actions",children:[s.jsxs("span",{className:"sec-meta",title:`Total global: ${Rn.total} PCs`,children:[Me.total," PCs"]}),s.jsx(Ns,{type:"button",onClick:()=>vt(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:s.jsx(Eu,{size:14})})]})]}),s.jsxs(wv,{children:[s.jsxs(la,{$color:oe.colors.status.NORMAL,children:[s.jsx("span",{className:"num",children:Me.online}),s.jsx("span",{className:"lbl",children:"Online"})]}),s.jsxs(la,{$color:oe.colors.status.WARNING,children:[s.jsx("span",{className:"num",children:Me.warning}),s.jsx("span",{className:"lbl",children:"Atenção"})]}),s.jsxs(la,{$color:oe.colors.status.CRITICAL,children:[s.jsx("span",{className:"num",children:Me.critical}),s.jsx("span",{className:"lbl",children:"Crítico"})]}),s.jsxs(la,{$color:oe.colors.status.OFFLINE,children:[s.jsx("span",{className:"num",children:Me.offline}),s.jsx("span",{className:"lbl",children:"Offline"})]})]}),(Me.offline24h>0||Me.totalPendingMessages>0||Me.idle>0)&&s.jsxs(gv,{children:[Me.offline24h>0&&s.jsxs(Mc,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>V(z=>z==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[s.jsx(Fs,{size:11}),s.jsxs("span",{children:["Offline >24h: ",s.jsx("strong",{children:Me.offline24h})]})]}),Me.totalPendingMessages>0&&s.jsxs(Mc,{type:"button",$color:As,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>V(z=>z==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[s.jsx(Sa,{size:11}),s.jsxs("span",{children:["Mensagens: ",s.jsx("strong",{children:Me.totalPendingMessages})]})]}),Me.idle>0&&s.jsxs(Mc,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>V(z=>z==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[s.jsx(_p,{size:11}),s.jsxs("span",{children:["Ociosos: ",s.jsx("strong",{children:Me.idle})]})]})]})]}),s.jsxs(zc,{children:[s.jsxs(Fc,{children:[s.jsxs("span",{className:"sec-title",children:["Setores",s.jsxs("span",{className:"sec-meta",children:["(",((ye==null?void 0:ye.sectors)||[]).length,")"]})]}),s.jsxs("div",{className:"sec-actions",children:[je&&s.jsxs(Dc,{type:"button",onClick:()=>{pe(null),ie("ISO")},title:"Voltar para a visão geral da maquete",children:[s.jsx(Np,{size:12}),s.jsx("span",{children:"Geral"})]}),bt&&ye&&s.jsxs(Dc,{type:"button",onClick:()=>Rt("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[s.jsx(Cp,{size:12}),s.jsx("span",{children:"Setor"})]})]})]}),((ye==null?void 0:ye.sectors)||[]).length===0?s.jsxs(Zp,{children:["Nenhum setor cadastrado."," ",bt&&'Use "+ Setor" para adicionar uma sala.']}):s.jsx(Sv,{children:((ye==null?void 0:ye.sectors)||[]).map(z=>{const de=U.filter(_e=>Number(_e.sector_id)===Number(z.id)),Fe=je===z.id;return s.jsxs(kv,{$selected:Fe,onClick:()=>{Fe?(pe(null),ie("ISO")):(pe(z.id),ie("SECTOR"))},title:`Filtrar e aproximar no setor ${le(z.name)}`,children:[s.jsxs("div",{className:"s-info",children:[s.jsx("div",{className:"s-name",children:le(z.name)}),s.jsx("div",{className:"s-code",children:z.code})]}),s.jsxs("div",{className:"s-right",children:[s.jsx("span",{className:"s-count",children:de.length}),s.jsxs("div",{className:"s-controls",children:[s.jsx(Ns,{type:"button",title:`Entrar em ${le(z.name)} (1ª pessoa)`,"aria-label":`Entrar em ${le(z.name)} em primeira pessoa`,onClick:_e=>{_e.stopPropagation(),rn(z)},children:s.jsx(Ip,{size:13})}),bt&&s.jsxs(s.Fragment,{children:[s.jsx(Ns,{type:"button",title:`Editar setor ${le(z.name)}`,"aria-label":`Editar setor ${le(z.name)}`,onClick:_e=>{_e.stopPropagation(),Rt("EDIT_SECTOR",z)},children:s.jsx(Ep,{size:13})}),s.jsx(Ns,{type:"button",$danger:!0,title:`Excluir setor ${le(z.name)}`,"aria-label":`Excluir setor ${le(z.name)}`,onClick:_e=>{_e.stopPropagation(),Rt("DELETE_SECTOR",z)},children:s.jsx(ru,{size:13})})]})]})]})]},z.id)})})]}),s.jsxs(zc,{children:[s.jsxs(Fc,{children:[s.jsx("span",{className:"sec-title",children:"Alertas recentes"}),s.jsxs("span",{className:"sec-meta",children:[$," ",$===1?"ativo":"ativos"]})]}),P.length===0?s.jsx(Zp,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):P.slice(0,5).map(z=>s.jsxs(jv,{type:"button",$severity:z.severity,$clickable:!!z.machine_id,onClick:()=>{z.machine_id&&(X(Number(z.machine_id)),ie("FOCUS"))},title:z.machine_id?"Clique para focar esta estação":void 0,children:[s.jsxs("div",{className:"a-top",children:[s.jsx("span",{children:le(z.hostname||`PC #${z.machine_id}`)}),s.jsx("span",{className:"a-tag",children:z.metric_name==="INACTIVITY_24H"&&z.status!=="RESOLVED"?"Inativo >24h":z.status||z.severity})]}),s.jsx("div",{className:"a-msg",children:le(z.message)}),s.jsxs("div",{className:"a-meta",children:[le(z.unit_name||""),z.external_ticket_id?` · #${z.external_ticket_id}`:""]})]},z.id||z.incident_key))]})]})})(),s.jsx(m1,{diagnostics:Ne,units:g,chatMessages:Q,taskCatalog:qe,currentUser:t.user||{name:"Operador",role:"VIEWER"},requestedTab:he,onDispatchTask:Yr,onLoadPrinters:Qr,onRefreshTelemetryNow:Xr,onUpdateMachineAgent:_r,onSendMessage:Ir,onUpdateLocation:M,onDeleteMachine:Hn,onFocusCamera:()=>ie("FOCUS")})]}),s.jsxs(Cv,{children:[s.jsxs(Ev,{type:"button",$collapsed:Qe,onClick:()=>en(v=>!v),"aria-expanded":!Qe,"aria-controls":"rmm-bottom-dock","aria-label":Qe?"Expandir lista de computadores":"Recolher lista de computadores",children:[s.jsx("span",{className:"arrow","aria-hidden":"true",children:s.jsx(wa,{size:13})}),s.jsx("span",{children:Qe?`${U.length} ${U.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),s.jsxs(Nv,{id:"rmm-bottom-dock",$collapsed:Qe,"aria-hidden":Qe,children:[s.jsxs(_v,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"dock-title",children:le((ye==null?void 0:ye.name)||"Unidade")}),s.jsxs("div",{className:"dock-sub",children:[un.length," de ",U.length," estações"]})]}),s.jsxs("div",{className:"search-wrap",children:[s.jsx("span",{className:"search-icon",children:s.jsx(Gh,{size:13})}),s.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:we,onChange:v=>$e(v.target.value)})]})]}),un.length===0&&s.jsxs("div",{style:{fontSize:"0.78rem",color:oe.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[s.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),s.jsx("button",{type:"button",onClick:ht,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:oe.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),un.map(v=>{const P=oe.colors.status[v.health_status]||oe.colors.status.NORMAL,$=(ct==null?void 0:ct.id)===v.id,z=Math.min(100,Math.max(0,Number(v.cpu_usage_pct||0))),de=Math.min(100,Math.max(0,Number(v.ram_usage_pct||0))),Fe=Math.min(100,Math.max(0,Number(v.disk_usage_pct||0))),_e=Math.max(0,Math.floor(Number(v.idle_seconds||0))),Vn=bu(v.agent_version,"2.3.0"),dt=Bc(v,G),mt=v.last_seen_at?Math.max(0,Math.floor((G-new Date(v.last_seen_at).getTime())/1e3)):0,Tr=dt.isInactive24h?`Inativo >24h (${ko(dt.seconds)})`:v.health_status==="OFFLINE"?`Desligado há ${ko(mt)}`:Vn?`Ativo (${v.agent_version||"2.2.0"})`:_e<180?`Em uso (${ko(_e)})`:`Ocioso há ${ko(_e)}`,St=dt.isInactive24h?oe.colors.status.CRITICAL:v.health_status==="OFFLINE"?oe.colors.status.OFFLINE:_e<180?oe.colors.status.NORMAL:oe.colors.status.WARNING,zo=v.health_status==="NORMAL"?"Online":v.health_status==="WARNING"?"Atenção":v.health_status==="CRITICAL"?"Crítico":"Offline";return s.jsxs(Iv,{type:"button",$selected:$,$inact:dt.isInactive24h,$prnOk:!!v.spooler_running,onClick:()=>{X(v.id),ie("FOCUS")},children:[s.jsxs("div",{className:"n-top",children:[s.jsxs("span",{className:"n-sector",children:[s.jsx(Jp,{$color:P}),v.sector_code]}),s.jsx("span",{children:zo})]}),s.jsxs("div",{className:"n-host",children:[s.jsx("span",{children:v.hostname}),s.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(v.pending_messages_count||0)>0&&s.jsxs("span",{title:`${v.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:As,fontSize:"0.64rem",fontWeight:700},children:[s.jsx(Sa,{size:10}),v.pending_messages_count]}),s.jsx("span",{className:"n-prn",title:v.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:s.jsx(No,{size:13})})]})]}),s.jsxs("div",{className:"n-metrics",children:["CPU ",z.toFixed(0),"% · RAM ",de.toFixed(0),"% · ",v.ip_address]}),s.jsxs("div",{className:"n-activity",style:{color:St},children:[dt.isInactive24h&&s.jsx(Ea,{size:12}),s.jsx("span",{children:Tr})]}),s.jsxs("div",{className:"n-bars",children:[s.jsx("div",{className:"bar-track",title:`CPU: ${z.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${z}%`,background:oe.colors.status.NORMAL}})}),s.jsx("div",{className:"bar-track",title:`RAM: ${de.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${de}%`,background:oe.colors.brandPrimaryLight}})}),s.jsx("div",{className:"bar-track",title:`Disco: ${Fe.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${Fe}%`,background:oe.colors.status.OFFLINE}})})]})]},v.id)})]})]})]}):s.jsx(sv,{children:s.jsxs(E.Suspense,{fallback:s.jsx(iv,{children:"Carregando módulo..."}),children:[L==="NETWORK"&&s.jsx(Z1,{units:g,allMachines:I,nowTimestamp:G,socketConnected:Ce,onOpenUnitInMap:ze,onOpenMachineChatInMap:et,onRefreshFleet:()=>Ke(t.token,y,B)}),L==="INVENTORY"&&s.jsx(Q1,{token:t.token,units:g,allMachines:I,currentUser:t.user,latestAgentVersion:(Z==null?void 0:Z.latest_version)||"2.7.0-native-exe",onOpenMachineInMap:me,onUpdateLocation:M,onRevokeMachine:ee,onRefreshFleet:()=>Ke(t.token,y,B)}),L==="MONITORING"&&s.jsx(X1,{token:t.token,units:g,allMachines:I,alerts:Ae,currentUser:t.user,latestAuditEvent:J,onOpenMachineInMap:me,onRefreshFleet:()=>Ke(t.token,y,B)}),L==="SETTINGS"&&s.jsx(J1,{token:t.token,currentUser:t.user,allMachines:I,agentInfo:Z,onDownloadAgent:ht,onRevokeMachine:ee})]})})]}),s.jsx(q1,{isOpen:st.isOpen,initialMode:st.mode,units:g,activeUnit:ye,targetSector:st.targetSector,machines:U,onClose:Un,onCreateUnit:dn,onUpdateUnit:$r,onDeleteUnit:An,onCreateSector:La,onUpdateSector:Us,onDeleteSector:Hs}),d.open&&s.jsx($v,{onClick:()=>!d.busy&&p({open:!1,busy:!1,resultMsg:""}),children:s.jsxs(Tv,{onClick:v=>v.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsx("h3",{children:"Confirmar atualização global de agentes"}),s.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",s.jsxs("strong",{children:[Rn.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&s.jsx("div",{className:"modal-result",children:d.resultMsg}),s.jsxs("div",{className:"modal-actions",children:[s.jsx(Av,{type:"button",disabled:d.busy,onClick:()=>p({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&s.jsx(Rv,{type:"button",disabled:d.busy,onClick:or,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}Hg.createRoot(document.getElementById("root")).render(s.jsx(Pt.StrictMode,{children:s.jsx(Lv,{})}));export{Uv as $,Gh as A,Fn as B,Xi as C,iu as D,Ep as E,oy as F,zv as G,Rs as H,_p as I,Ge as J,ia as K,Mv as L,As as M,Co as N,Ov as O,ry as P,ny as Q,Pt as R,Gv as S,Cp as T,ru as U,v1 as V,nu as W,lt as X,Vv as Y,Eu as Z,Hv as _,Kv as a,ou as a0,Bv as a1,Wv as a2,Sa as b,qv as c,Yh as d,fy as e,le as f,j as g,Ea as h,Fs as i,s as j,au as k,Dv as l,Ip as m,Np as n,y1 as o,Hg as p,uu as q,E as r,Lg as s,_o as t,qr as u,bu as v,su as w,Kx as x,Fv as y,Zx as z};
