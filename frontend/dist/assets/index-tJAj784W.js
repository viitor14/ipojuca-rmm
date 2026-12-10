const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-BY1Ekb_H.js","assets/assetLoader-BaZ1JotO.js","assets/ModelShowcase-DGmk0ydC.js"])))=>i.map(i=>d[i]);
(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const f of d)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function i(d){const f={};return d.integrity&&(f.integrity=d.integrity),d.referrerPolicy&&(f.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?f.credentials="include":d.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function l(d){if(d.ep)return;d.ep=!0;const f=i(d);fetch(d.href,f)}})();function jx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var iu={exports:{}},_i={},au={exports:{}},Ve={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mf;function kx(){if(Mf)return Ve;Mf=1;var e=Symbol.for("react.element"),s=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),h=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),b=Symbol.for("react.suspense"),F=Symbol.for("react.memo"),A=Symbol.for("react.lazy"),B=Symbol.iterator;function z(v){return v===null||typeof v!="object"?null:(v=B&&v[B]||v["@@iterator"],typeof v=="function"?v:null)}var J={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},te=Object.assign,re={};function O(v,_,ue){this.props=v,this.context=_,this.refs=re,this.updater=ue||J}O.prototype.isReactComponent={},O.prototype.setState=function(v,_){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,_,"setState")},O.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function W(){}W.prototype=O.prototype;function E(v,_,ue){this.props=v,this.context=_,this.refs=re,this.updater=ue||J}var I=E.prototype=new W;I.constructor=E,te(I,O.prototype),I.isPureReactComponent=!0;var le=Array.isArray,Y=Object.prototype.hasOwnProperty,pe={current:null},ne={key:!0,ref:!0,__self:!0,__source:!0};function ie(v,_,ue){var ce,Me={},me=null,he=null;if(_!=null)for(ce in _.ref!==void 0&&(he=_.ref),_.key!==void 0&&(me=""+_.key),_)Y.call(_,ce)&&!ne.hasOwnProperty(ce)&&(Me[ce]=_[ce]);var we=arguments.length-2;if(we===1)Me.children=ue;else if(1<we){for(var Re=Array(we),M=0;M<we;M++)Re[M]=arguments[M+2];Me.children=Re}if(v&&v.defaultProps)for(ce in we=v.defaultProps,we)Me[ce]===void 0&&(Me[ce]=we[ce]);return{$$typeof:e,type:v,key:me,ref:he,props:Me,_owner:pe.current}}function g(v,_){return{$$typeof:e,type:v.type,key:_,ref:v.ref,props:v.props,_owner:v._owner}}function xe(v){return typeof v=="object"&&v!==null&&v.$$typeof===e}function Ce(v){var _={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(ue){return _[ue]})}var ye=/\/+/g;function G(v,_){return typeof v=="object"&&v!==null&&v.key!=null?Ce(""+v.key):_.toString(36)}function ae(v,_,ue,ce,Me){var me=typeof v;(me==="undefined"||me==="boolean")&&(v=null);var he=!1;if(v===null)he=!0;else switch(me){case"string":case"number":he=!0;break;case"object":switch(v.$$typeof){case e:case s:he=!0}}if(he)return he=v,Me=Me(he),v=ce===""?"."+G(he,0):ce,le(Me)?(ue="",v!=null&&(ue=v.replace(ye,"$&/")+"/"),ae(Me,_,ue,"",function(M){return M})):Me!=null&&(xe(Me)&&(Me=g(Me,ue+(!Me.key||he&&he.key===Me.key?"":(""+Me.key).replace(ye,"$&/")+"/")+v)),_.push(Me)),1;if(he=0,ce=ce===""?".":ce+":",le(v))for(var we=0;we<v.length;we++){me=v[we];var Re=ce+G(me,we);he+=ae(me,_,ue,Re,Me)}else if(Re=z(v),typeof Re=="function")for(v=Re.call(v),we=0;!(me=v.next()).done;)me=me.value,Re=ce+G(me,we++),he+=ae(me,_,ue,Re,Me);else if(me==="object")throw _=String(v),Error("Objects are not valid as a React child (found: "+(_==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":_)+"). If you meant to render a collection of children, use an array instead.");return he}function Pe(v,_,ue){if(v==null)return v;var ce=[],Me=0;return ae(v,ce,"","",function(me){return _.call(ue,me,Me++)}),ce}function _e(v){if(v._status===-1){var _=v._result;_=_(),_.then(function(ue){(v._status===0||v._status===-1)&&(v._status=1,v._result=ue)},function(ue){(v._status===0||v._status===-1)&&(v._status=2,v._result=ue)}),v._status===-1&&(v._status=0,v._result=_)}if(v._status===1)return v._result.default;throw v._result}var ke={current:null},R={transition:null},D={ReactCurrentDispatcher:ke,ReactCurrentBatchConfig:R,ReactCurrentOwner:pe};function K(){throw Error("act(...) is not supported in production builds of React.")}return Ve.Children={map:Pe,forEach:function(v,_,ue){Pe(v,function(){_.apply(this,arguments)},ue)},count:function(v){var _=0;return Pe(v,function(){_++}),_},toArray:function(v){return Pe(v,function(_){return _})||[]},only:function(v){if(!xe(v))throw Error("React.Children.only expected to receive a single React element child.");return v}},Ve.Component=O,Ve.Fragment=i,Ve.Profiler=d,Ve.PureComponent=E,Ve.StrictMode=l,Ve.Suspense=b,Ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=D,Ve.act=K,Ve.cloneElement=function(v,_,ue){if(v==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+v+".");var ce=te({},v.props),Me=v.key,me=v.ref,he=v._owner;if(_!=null){if(_.ref!==void 0&&(me=_.ref,he=pe.current),_.key!==void 0&&(Me=""+_.key),v.type&&v.type.defaultProps)var we=v.type.defaultProps;for(Re in _)Y.call(_,Re)&&!ne.hasOwnProperty(Re)&&(ce[Re]=_[Re]===void 0&&we!==void 0?we[Re]:_[Re])}var Re=arguments.length-2;if(Re===1)ce.children=ue;else if(1<Re){we=Array(Re);for(var M=0;M<Re;M++)we[M]=arguments[M+2];ce.children=we}return{$$typeof:e,type:v.type,key:Me,ref:me,props:ce,_owner:he}},Ve.createContext=function(v){return v={$$typeof:h,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},v.Provider={$$typeof:f,_context:v},v.Consumer=v},Ve.createElement=ie,Ve.createFactory=function(v){var _=ie.bind(null,v);return _.type=v,_},Ve.createRef=function(){return{current:null}},Ve.forwardRef=function(v){return{$$typeof:y,render:v}},Ve.isValidElement=xe,Ve.lazy=function(v){return{$$typeof:A,_payload:{_status:-1,_result:v},_init:_e}},Ve.memo=function(v,_){return{$$typeof:F,type:v,compare:_===void 0?null:_}},Ve.startTransition=function(v){var _=R.transition;R.transition={};try{v()}finally{R.transition=_}},Ve.unstable_act=K,Ve.useCallback=function(v,_){return ke.current.useCallback(v,_)},Ve.useContext=function(v){return ke.current.useContext(v)},Ve.useDebugValue=function(){},Ve.useDeferredValue=function(v){return ke.current.useDeferredValue(v)},Ve.useEffect=function(v,_){return ke.current.useEffect(v,_)},Ve.useId=function(){return ke.current.useId()},Ve.useImperativeHandle=function(v,_,ue){return ke.current.useImperativeHandle(v,_,ue)},Ve.useInsertionEffect=function(v,_){return ke.current.useInsertionEffect(v,_)},Ve.useLayoutEffect=function(v,_){return ke.current.useLayoutEffect(v,_)},Ve.useMemo=function(v,_){return ke.current.useMemo(v,_)},Ve.useReducer=function(v,_,ue){return ke.current.useReducer(v,_,ue)},Ve.useRef=function(v){return ke.current.useRef(v)},Ve.useState=function(v){return ke.current.useState(v)},Ve.useSyncExternalStore=function(v,_,ue){return ke.current.useSyncExternalStore(v,_,ue)},Ve.useTransition=function(){return ke.current.useTransition()},Ve.version="18.3.1",Ve}var zf;function sd(){return zf||(zf=1,au.exports=kx()),au.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lf;function Nx(){if(Lf)return _i;Lf=1;var e=sd(),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function h(y,b,F){var A,B={},z=null,J=null;F!==void 0&&(z=""+F),b.key!==void 0&&(z=""+b.key),b.ref!==void 0&&(J=b.ref);for(A in b)l.call(b,A)&&!f.hasOwnProperty(A)&&(B[A]=b[A]);if(y&&y.defaultProps)for(A in b=y.defaultProps,b)B[A]===void 0&&(B[A]=b[A]);return{$$typeof:s,type:y,key:z,ref:J,props:B,_owner:d.current}}return _i.Fragment=i,_i.jsx=h,_i.jsxs=h,_i}var Of;function Ex(){return Of||(Of=1,iu.exports=Nx()),iu.exports}var r=Ex(),S=sd();const Kt=jx(S);var Xa={},lu={exports:{}},Rn={},cu={exports:{}},uu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ff;function _x(){return Ff||(Ff=1,(function(e){function s(R,D){var K=R.length;R.push(D);e:for(;0<K;){var v=K-1>>>1,_=R[v];if(0<d(_,D))R[v]=D,R[K]=_,K=v;else break e}}function i(R){return R.length===0?null:R[0]}function l(R){if(R.length===0)return null;var D=R[0],K=R.pop();if(K!==D){R[0]=K;e:for(var v=0,_=R.length,ue=_>>>1;v<ue;){var ce=2*(v+1)-1,Me=R[ce],me=ce+1,he=R[me];if(0>d(Me,K))me<_&&0>d(he,Me)?(R[v]=he,R[me]=K,v=me):(R[v]=Me,R[ce]=K,v=ce);else if(me<_&&0>d(he,K))R[v]=he,R[me]=K,v=me;else break e}}return D}function d(R,D){var K=R.sortIndex-D.sortIndex;return K!==0?K:R.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;e.unstable_now=function(){return f.now()}}else{var h=Date,y=h.now();e.unstable_now=function(){return h.now()-y}}var b=[],F=[],A=1,B=null,z=3,J=!1,te=!1,re=!1,O=typeof setTimeout=="function"?setTimeout:null,W=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(R){for(var D=i(F);D!==null;){if(D.callback===null)l(F);else if(D.startTime<=R)l(F),D.sortIndex=D.expirationTime,s(b,D);else break;D=i(F)}}function le(R){if(re=!1,I(R),!te)if(i(b)!==null)te=!0,_e(Y);else{var D=i(F);D!==null&&ke(le,D.startTime-R)}}function Y(R,D){te=!1,re&&(re=!1,W(ie),ie=-1),J=!0;var K=z;try{for(I(D),B=i(b);B!==null&&(!(B.expirationTime>D)||R&&!Ce());){var v=B.callback;if(typeof v=="function"){B.callback=null,z=B.priorityLevel;var _=v(B.expirationTime<=D);D=e.unstable_now(),typeof _=="function"?B.callback=_:B===i(b)&&l(b),I(D)}else l(b);B=i(b)}if(B!==null)var ue=!0;else{var ce=i(F);ce!==null&&ke(le,ce.startTime-D),ue=!1}return ue}finally{B=null,z=K,J=!1}}var pe=!1,ne=null,ie=-1,g=5,xe=-1;function Ce(){return!(e.unstable_now()-xe<g)}function ye(){if(ne!==null){var R=e.unstable_now();xe=R;var D=!0;try{D=ne(!0,R)}finally{D?G():(pe=!1,ne=null)}}else pe=!1}var G;if(typeof E=="function")G=function(){E(ye)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,Pe=ae.port2;ae.port1.onmessage=ye,G=function(){Pe.postMessage(null)}}else G=function(){O(ye,0)};function _e(R){ne=R,pe||(pe=!0,G())}function ke(R,D){ie=O(function(){R(e.unstable_now())},D)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(R){R.callback=null},e.unstable_continueExecution=function(){te||J||(te=!0,_e(Y))},e.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):g=0<R?Math.floor(1e3/R):5},e.unstable_getCurrentPriorityLevel=function(){return z},e.unstable_getFirstCallbackNode=function(){return i(b)},e.unstable_next=function(R){switch(z){case 1:case 2:case 3:var D=3;break;default:D=z}var K=z;z=D;try{return R()}finally{z=K}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(R,D){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var K=z;z=R;try{return D()}finally{z=K}},e.unstable_scheduleCallback=function(R,D,K){var v=e.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?v+K:v):K=v,R){case 1:var _=-1;break;case 2:_=250;break;case 5:_=1073741823;break;case 4:_=1e4;break;default:_=5e3}return _=K+_,R={id:A++,callback:D,priorityLevel:R,startTime:K,expirationTime:_,sortIndex:-1},K>v?(R.sortIndex=K,s(F,R),i(b)===null&&R===i(F)&&(re?(W(ie),ie=-1):re=!0,ke(le,K-v))):(R.sortIndex=_,s(b,R),te||J||(te=!0,_e(Y))),R},e.unstable_shouldYield=Ce,e.unstable_wrapCallback=function(R){var D=z;return function(){var K=z;z=D;try{return R.apply(this,arguments)}finally{z=K}}}})(uu)),uu}var Df;function Cx(){return Df||(Df=1,cu.exports=_x()),cu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bf;function $x(){if(Bf)return Rn;Bf=1;var e=sd(),s=Cx();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function f(t,n){h(t,n),h(t+"Capture",n)}function h(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var y=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),b=Object.prototype.hasOwnProperty,F=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,A={},B={};function z(t){return b.call(B,t)?!0:b.call(A,t)?!1:F.test(t)?B[t]=!0:(A[t]=!0,!1)}function J(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function te(t,n,o,a){if(n===null||typeof n>"u"||J(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function re(t,n,o,a,c,u,p){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=p}var O={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){O[t]=new re(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];O[n]=new re(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){O[t]=new re(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){O[t]=new re(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){O[t]=new re(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){O[t]=new re(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){O[t]=new re(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){O[t]=new re(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){O[t]=new re(t,5,!1,t.toLowerCase(),null,!1,!1)});var W=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(W,E);O[n]=new re(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(W,E);O[n]=new re(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(W,E);O[n]=new re(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){O[t]=new re(t,1,!1,t.toLowerCase(),null,!1,!1)}),O.xlinkHref=new re("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){O[t]=new re(t,1,!1,t.toLowerCase(),null,!0,!0)});function I(t,n,o,a){var c=O.hasOwnProperty(n)?O[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(te(n,o,c,a)&&(o=null),a||c===null?z(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var le=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Y=Symbol.for("react.element"),pe=Symbol.for("react.portal"),ne=Symbol.for("react.fragment"),ie=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),xe=Symbol.for("react.provider"),Ce=Symbol.for("react.context"),ye=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),Pe=Symbol.for("react.memo"),_e=Symbol.for("react.lazy"),ke=Symbol.for("react.offscreen"),R=Symbol.iterator;function D(t){return t===null||typeof t!="object"?null:(t=R&&t[R]||t["@@iterator"],typeof t=="function"?t:null)}var K=Object.assign,v;function _(t){if(v===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);v=n&&n[1]||""}return`
`+v+t}var ue=!1;function ce(t,n){if(!t||ue)return"";ue=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(P){var a=P}Reflect.construct(t,[],n)}else{try{n.call()}catch(P){a=P}t.call(n.prototype)}else{try{throw Error()}catch(P){a=P}t()}}catch(P){if(P&&a&&typeof P.stack=="string"){for(var c=P.stack.split(`
`),u=a.stack.split(`
`),p=c.length-1,x=u.length-1;1<=p&&0<=x&&c[p]!==u[x];)x--;for(;1<=p&&0<=x;p--,x--)if(c[p]!==u[x]){if(p!==1||x!==1)do if(p--,x--,0>x||c[p]!==u[x]){var j=`
`+c[p].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=p&&0<=x);break}}}finally{ue=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?_(t):""}function Me(t){switch(t.tag){case 5:return _(t.type);case 16:return _("Lazy");case 13:return _("Suspense");case 19:return _("SuspenseList");case 0:case 2:case 15:return t=ce(t.type,!1),t;case 11:return t=ce(t.type.render,!1),t;case 1:return t=ce(t.type,!0),t;default:return""}}function me(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ne:return"Fragment";case pe:return"Portal";case g:return"Profiler";case ie:return"StrictMode";case G:return"Suspense";case ae:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ce:return(t.displayName||"Context")+".Consumer";case xe:return(t._context.displayName||"Context")+".Provider";case ye:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Pe:return n=t.displayName||null,n!==null?n:me(t.type)||"Memo";case _e:n=t._payload,t=t._init;try{return me(t(n))}catch{}}return null}function he(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return me(n);case 8:return n===ie?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function we(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Re(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function M(t){var n=Re(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,u=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(p){a=""+p,u.call(this,p)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Be(t){t._valueTracker||(t._valueTracker=M(t))}function Ie(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=Re(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function ot(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Lt(t,n){var o=n.checked;return K({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function ut(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=we(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Ot(t,n){n=n.checked,n!=null&&I(t,"checked",n,!1)}function nr(t,n){Ot(t,n);var o=we(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?ln(t,n.type,o):n.hasOwnProperty("defaultValue")&&ln(t,n.type,we(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function rt(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function ln(t,n,o){(n!=="number"||ot(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Qe=Array.isArray;function It(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+we(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Ut(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return K({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function cn(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(Qe(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:we(o)}}function vt(t,n){var o=we(n.value),a=we(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function rr(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function wn(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Dn(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?wn(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var We,ht=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(We=We||document.createElement("div"),We.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=We.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function wt(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var Et={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},sr=["Webkit","ms","Moz","O"];Object.keys(Et).forEach(function(t){sr.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),Et[n]=Et[t]})});function Tn(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||Et.hasOwnProperty(t)&&Et[t]?(""+n).trim():n+"px"}function Bn(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=Tn(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var en=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function or(t,n){if(n){if(en[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function wr(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hn=null;function tt(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var q=null,Ze=null,St=null;function Cs(t){if(t=pi(t)){if(typeof q!="function")throw Error(i(280));var n=t.stateNode;n&&(n=pa(n),q(t.stateNode,t.type,n))}}function ir(t){Ze?St?St.push(t):St=[t]:Ze=t}function un(){if(Ze){var t=Ze,n=St;if(St=Ze=null,Cs(t),n)for(t=0;t<n.length;t++)Cs(n[t])}}function it(t,n){return t(n)}function at(){}var Un=!1;function ee(t,n,o){if(Un)return t(n,o);Un=!0;try{return it(t,n,o)}finally{Un=!1,(Ze!==null||St!==null)&&(at(),un())}}function Sr(t,n){var o=t.stateNode;if(o===null)return null;var a=pa(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var ar=!1;if(y)try{var Mr={};Object.defineProperty(Mr,"passive",{get:function(){ar=!0}}),window.addEventListener("test",Mr,Mr),window.removeEventListener("test",Mr,Mr)}catch{ar=!1}function An(t,n,o,a,c,u,p,x,j){var P=Array.prototype.slice.call(arguments,3);try{n.apply(o,P)}catch(X){this.onError(X)}}var Rt=!1,dn=null,pn=!1,Wn=null,Qt={onError:function(t){Rt=!0,dn=t}};function no(t,n,o,a,c,u,p,x,j){Rt=!1,dn=null,An.apply(Qt,arguments)}function zr(t,n,o,a,c,u,p,x,j){if(no.apply(this,arguments),Rt){if(Rt){var P=dn;Rt=!1,dn=null}else throw Error(i(198));pn||(pn=!0,Wn=P)}}function tn(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function Sn(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function ns(t){if(tn(t)!==t)throw Error(i(188))}function Jo(t){var n=t.alternate;if(!n){if(n=tn(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===o)return ns(c),t;if(u===a)return ns(c),n;u=u.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=u;else{for(var p=!1,x=c.child;x;){if(x===o){p=!0,o=c,a=u;break}if(x===a){p=!0,a=c,o=u;break}x=x.sibling}if(!p){for(x=u.child;x;){if(x===o){p=!0,o=u,a=c;break}if(x===a){p=!0,a=u,o=c;break}x=x.sibling}if(!p)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function Lr(t){return t=Jo(t),t!==null?rs(t):null}function rs(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=rs(t);if(n!==null)return n;t=t.sibling}return null}var $s=s.unstable_scheduleCallback,jn=s.unstable_cancelCallback,ro=s.unstable_shouldYield,jr=s.unstable_requestPaint,st=s.unstable_now,Zo=s.unstable_getCurrentPriorityLevel,kn=s.unstable_ImmediatePriority,Vn=s.unstable_UserBlockingPriority,ss=s.unstable_NormalPriority,so=s.unstable_LowPriority,et=s.unstable_IdlePriority,_t=null,fn=null;function Te(t){if(fn&&typeof fn.onCommitFiberRoot=="function")try{fn.onCommitFiberRoot(_t,t,void 0,(t.current.flags&128)===128)}catch{}}var jt=Math.clz32?Math.clz32:kr,os=Math.log,Or=Math.LN2;function kr(t){return t>>>=0,t===0?32:31-(os(t)/Or|0)|0}var hn=64,Nr=4194304;function Wt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Ft(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,p=o&268435455;if(p!==0){var x=p&~c;x!==0?a=Wt(x):(u&=p,u!==0&&(a=Wt(u)))}else p=o&~c,p!==0?a=Wt(p):u!==0&&(a=Wt(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-jt(n),c=1<<o,a|=t[o],n&=~c;return a}function C(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function U(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var p=31-jt(u),x=1<<p,j=c[p];j===-1?((x&o)===0||(x&a)!==0)&&(c[p]=C(x,n)):j<=n&&(t.expiredLanes|=x),u&=~x}}function ge(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Ae(){var t=hn;return hn<<=1,(hn&4194240)===0&&(hn=64),t}function Ge(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function Ct(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-jt(n),t[n]=o}function nn(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-jt(o),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~u}}function Vt(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-jt(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var Le=0;function Ye(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Xt,Tt,kt,At,Er,Fr=!1,Dr=[],Pn=null,nt=null,mt=null,Gn=new Map,Mn=new Map,Nn=[],ei="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function oo(t,n){switch(t){case"focusin":case"focusout":Pn=null;break;case"dragenter":case"dragleave":nt=null;break;case"mouseover":case"mouseout":mt=null;break;case"pointerover":case"pointerout":Gn.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mn.delete(n.pointerId)}}function Is(t,n,o,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=pi(n),n!==null&&Tt(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function ea(t,n,o,a,c){switch(n){case"focusin":return Pn=Is(Pn,t,n,o,a,c),!0;case"dragenter":return nt=Is(nt,t,n,o,a,c),!0;case"mouseover":return mt=Is(mt,t,n,o,a,c),!0;case"pointerover":var u=c.pointerId;return Gn.set(u,Is(Gn.get(u)||null,t,n,o,a,c)),!0;case"gotpointercapture":return u=c.pointerId,Mn.set(u,Is(Mn.get(u)||null,t,n,o,a,c)),!0}return!1}function ti(t){var n=zs(t.target);if(n!==null){var o=tn(n);if(o!==null){if(n=o.tag,n===13){if(n=Sn(o),n!==null){t.blockedOn=n,Er(t.priority,function(){kt(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Rs(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=lo(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);Hn=a,o.target.dispatchEvent(a),Hn=null}else return n=pi(o),n!==null&&Tt(n),t.blockedOn=o,!1;n.shift()}return!0}function ta(t,n,o){Rs(t)&&o.delete(n)}function na(){Fr=!1,Pn!==null&&Rs(Pn)&&(Pn=null),nt!==null&&Rs(nt)&&(nt=null),mt!==null&&Rs(mt)&&(mt=null),Gn.forEach(ta),Mn.forEach(ta)}function Ts(t,n){t.blockedOn===n&&(t.blockedOn=null,Fr||(Fr=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,na)))}function As(t){function n(c){return Ts(c,t)}if(0<Dr.length){Ts(Dr[0],t);for(var o=1;o<Dr.length;o++){var a=Dr[o];a.blockedOn===t&&(a.blockedOn=null)}}for(Pn!==null&&Ts(Pn,t),nt!==null&&Ts(nt,t),mt!==null&&Ts(mt,t),Gn.forEach(n),Mn.forEach(n),o=0;o<Nn.length;o++)a=Nn[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<Nn.length&&(o=Nn[0],o.blockedOn===null);)ti(o),o.blockedOn===null&&Nn.shift()}var is=le.ReactCurrentBatchConfig,io=!0;function ra(t,n,o,a){var c=Le,u=is.transition;is.transition=null;try{Le=1,ao(t,n,o,a)}finally{Le=c,is.transition=u}}function sa(t,n,o,a){var c=Le,u=is.transition;is.transition=null;try{Le=4,ao(t,n,o,a)}finally{Le=c,is.transition=u}}function ao(t,n,o,a){if(io){var c=lo(t,n,o,a);if(c===null)Ql(t,n,a,Ps,o),oo(t,a);else if(ea(c,t,n,o,a))a.stopPropagation();else if(oo(t,a),n&4&&-1<ei.indexOf(t)){for(;c!==null;){var u=pi(c);if(u!==null&&Xt(u),u=lo(t,n,o,a),u===null&&Ql(t,n,a,Ps,o),u===c)break;c=u}c!==null&&a.stopPropagation()}else Ql(t,n,a,null,o)}}var Ps=null;function lo(t,n,o,a){if(Ps=null,t=tt(a),t=zs(t),t!==null)if(n=tn(t),n===null)t=null;else if(o=n.tag,o===13){if(t=Sn(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return Ps=t,null}function ni(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Zo()){case kn:return 1;case Vn:return 4;case ss:case so:return 16;case et:return 536870912;default:return 16}default:return 16}}var lr=null,co=null,Ms=null;function m(){if(Ms)return Ms;var t,n=co,o=n.length,a,c="value"in lr?lr.value:lr.textContent,u=c.length;for(t=0;t<o&&n[t]===c[t];t++);var p=o-t;for(a=1;a<=p&&n[o-a]===c[u-a];a++);return Ms=c.slice(t,1<a?1-a:void 0)}function H(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function w(){return!0}function L(){return!1}function V(t){function n(o,a,c,u,p){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=p,this.currentTarget=null;for(var x in t)t.hasOwnProperty(x)&&(o=t[x],this[x]=o?o(u):u[x]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?w:L,this.isPropagationStopped=L,this}return K(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=w)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=w)},persist:function(){},isPersistent:w}),n}var oe={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Oe=V(oe),mn=K({},oe,{view:0,detail:0}),lt=V(mn),gn,as,_r,Cr=K({},mn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fl,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==_r&&(_r&&t.type==="mousemove"?(gn=t.screenX-_r.screenX,as=t.screenY-_r.screenY):as=gn=0,_r=t),gn)},movementY:function(t){return"movementY"in t?t.movementY:as}}),cr=V(Cr),uo=K({},Cr,{dataTransfer:0}),Jm=V(uo),Zm=K({},mn,{relatedTarget:0}),Ol=V(Zm),eg=K({},oe,{animationName:0,elapsedTime:0,pseudoElement:0}),tg=V(eg),ng=K({},oe,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),rg=V(ng),sg=K({},oe,{data:0}),kd=V(sg),og={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ig={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ag={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lg(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ag[t])?!!n[t]:!1}function Fl(){return lg}var cg=K({},mn,{key:function(t){if(t.key){var n=og[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=H(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ig[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fl,charCode:function(t){return t.type==="keypress"?H(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?H(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ug=V(cg),dg=K({},Cr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nd=V(dg),pg=K({},mn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fl}),fg=V(pg),hg=K({},oe,{propertyName:0,elapsedTime:0,pseudoElement:0}),mg=V(hg),gg=K({},Cr,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),xg=V(gg),yg=[9,13,27,32],Dl=y&&"CompositionEvent"in window,ri=null;y&&"documentMode"in document&&(ri=document.documentMode);var bg=y&&"TextEvent"in window&&!ri,Ed=y&&(!Dl||ri&&8<ri&&11>=ri),_d=" ",Cd=!1;function $d(t,n){switch(t){case"keyup":return yg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Id(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var po=!1;function vg(t,n){switch(t){case"compositionend":return Id(n);case"keypress":return n.which!==32?null:(Cd=!0,_d);case"textInput":return t=n.data,t===_d&&Cd?null:t;default:return null}}function wg(t,n){if(po)return t==="compositionend"||!Dl&&$d(t,n)?(t=m(),Ms=co=lr=null,po=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ed&&n.locale!=="ko"?null:n.data;default:return null}}var Sg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Sg[t.type]:n==="textarea"}function Td(t,n,o,a){ir(a),n=ca(n,"onChange"),0<n.length&&(o=new Oe("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var si=null,oi=null;function jg(t){Qd(t,0)}function oa(t){var n=xo(t);if(Ie(n))return t}function kg(t,n){if(t==="change")return n}var Ad=!1;if(y){var Bl;if(y){var Hl="oninput"in document;if(!Hl){var Pd=document.createElement("div");Pd.setAttribute("oninput","return;"),Hl=typeof Pd.oninput=="function"}Bl=Hl}else Bl=!1;Ad=Bl&&(!document.documentMode||9<document.documentMode)}function Md(){si&&(si.detachEvent("onpropertychange",zd),oi=si=null)}function zd(t){if(t.propertyName==="value"&&oa(oi)){var n=[];Td(n,oi,t,tt(t)),ee(jg,n)}}function Ng(t,n,o){t==="focusin"?(Md(),si=n,oi=o,si.attachEvent("onpropertychange",zd)):t==="focusout"&&Md()}function Eg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return oa(oi)}function _g(t,n){if(t==="click")return oa(n)}function Cg(t,n){if(t==="input"||t==="change")return oa(n)}function $g(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ur=typeof Object.is=="function"?Object.is:$g;function ii(t,n){if(ur(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!b.call(n,c)||!ur(t[c],n[c]))return!1}return!0}function Ld(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Od(t,n){var o=Ld(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Ld(o)}}function Fd(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Fd(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Dd(){for(var t=window,n=ot();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=ot(t.document)}return n}function Ul(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Ig(t){var n=Dd(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&Fd(o.ownerDocument.documentElement,o)){if(a!==null&&Ul(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=Od(o,u);var p=Od(o,a);c&&p&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==p.node||t.focusOffset!==p.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(p.node,p.offset)):(n.setEnd(p.node,p.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Rg=y&&"documentMode"in document&&11>=document.documentMode,fo=null,Wl=null,ai=null,Vl=!1;function Bd(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Vl||fo==null||fo!==ot(a)||(a=fo,"selectionStart"in a&&Ul(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ai&&ii(ai,a)||(ai=a,a=ca(Wl,"onSelect"),0<a.length&&(n=new Oe("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=fo)))}function ia(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var ho={animationend:ia("Animation","AnimationEnd"),animationiteration:ia("Animation","AnimationIteration"),animationstart:ia("Animation","AnimationStart"),transitionend:ia("Transition","TransitionEnd")},Gl={},Hd={};y&&(Hd=document.createElement("div").style,"AnimationEvent"in window||(delete ho.animationend.animation,delete ho.animationiteration.animation,delete ho.animationstart.animation),"TransitionEvent"in window||delete ho.transitionend.transition);function aa(t){if(Gl[t])return Gl[t];if(!ho[t])return t;var n=ho[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in Hd)return Gl[t]=n[o];return t}var Ud=aa("animationend"),Wd=aa("animationiteration"),Vd=aa("animationstart"),Gd=aa("transitionend"),qd=new Map,Yd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ls(t,n){qd.set(t,n),f(n,[t])}for(var ql=0;ql<Yd.length;ql++){var Yl=Yd[ql],Tg=Yl.toLowerCase(),Ag=Yl[0].toUpperCase()+Yl.slice(1);ls(Tg,"on"+Ag)}ls(Ud,"onAnimationEnd"),ls(Wd,"onAnimationIteration"),ls(Vd,"onAnimationStart"),ls("dblclick","onDoubleClick"),ls("focusin","onFocus"),ls("focusout","onBlur"),ls(Gd,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var li="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Pg=new Set("cancel close invalid load scroll toggle".split(" ").concat(li));function Kd(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,zr(a,n,void 0,t),t.currentTarget=null}function Qd(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var p=a.length-1;0<=p;p--){var x=a[p],j=x.instance,P=x.currentTarget;if(x=x.listener,j!==u&&c.isPropagationStopped())break e;Kd(c,x,P),u=j}else for(p=0;p<a.length;p++){if(x=a[p],j=x.instance,P=x.currentTarget,x=x.listener,j!==u&&c.isPropagationStopped())break e;Kd(c,x,P),u=j}}}if(pn)throw t=Wn,pn=!1,Wn=null,t}function dt(t,n){var o=n[nc];o===void 0&&(o=n[nc]=new Set);var a=t+"__bubble";o.has(a)||(Xd(n,t,2,!1),o.add(a))}function Kl(t,n,o){var a=0;n&&(a|=4),Xd(o,t,a,n)}var la="_reactListening"+Math.random().toString(36).slice(2);function ci(t){if(!t[la]){t[la]=!0,l.forEach(function(o){o!=="selectionchange"&&(Pg.has(o)||Kl(o,!1,t),Kl(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[la]||(n[la]=!0,Kl("selectionchange",!1,n))}}function Xd(t,n,o,a){switch(ni(n)){case 1:var c=ra;break;case 4:c=sa;break;default:c=ao}o=c.bind(null,n,o,t),c=void 0,!ar||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function Ql(t,n,o,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var p=a.tag;if(p===3||p===4){var x=a.stateNode.containerInfo;if(x===c||x.nodeType===8&&x.parentNode===c)break;if(p===4)for(p=a.return;p!==null;){var j=p.tag;if((j===3||j===4)&&(j=p.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;p=p.return}for(;x!==null;){if(p=zs(x),p===null)return;if(j=p.tag,j===5||j===6){a=u=p;continue e}x=x.parentNode}}a=a.return}ee(function(){var P=u,X=tt(o),Z=[];e:{var Q=qd.get(t);if(Q!==void 0){var ve=Oe,je=t;switch(t){case"keypress":if(H(o)===0)break e;case"keydown":case"keyup":ve=ug;break;case"focusin":je="focus",ve=Ol;break;case"focusout":je="blur",ve=Ol;break;case"beforeblur":case"afterblur":ve=Ol;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ve=cr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ve=Jm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ve=fg;break;case Ud:case Wd:case Vd:ve=tg;break;case Gd:ve=mg;break;case"scroll":ve=lt;break;case"wheel":ve=xg;break;case"copy":case"cut":case"paste":ve=rg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ve=Nd}var Ne=(n&4)!==0,$t=!Ne&&t==="scroll",$=Ne?Q!==null?Q+"Capture":null:Q;Ne=[];for(var k=P,T;k!==null;){T=k;var se=T.stateNode;if(T.tag===5&&se!==null&&(T=se,$!==null&&(se=Sr(k,$),se!=null&&Ne.push(ui(k,se,T)))),$t)break;k=k.return}0<Ne.length&&(Q=new ve(Q,je,null,o,X),Z.push({event:Q,listeners:Ne}))}}if((n&7)===0){e:{if(Q=t==="mouseover"||t==="pointerover",ve=t==="mouseout"||t==="pointerout",Q&&o!==Hn&&(je=o.relatedTarget||o.fromElement)&&(zs(je)||je[Br]))break e;if((ve||Q)&&(Q=X.window===X?X:(Q=X.ownerDocument)?Q.defaultView||Q.parentWindow:window,ve?(je=o.relatedTarget||o.toElement,ve=P,je=je?zs(je):null,je!==null&&($t=tn(je),je!==$t||je.tag!==5&&je.tag!==6)&&(je=null)):(ve=null,je=P),ve!==je)){if(Ne=cr,se="onMouseLeave",$="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Ne=Nd,se="onPointerLeave",$="onPointerEnter",k="pointer"),$t=ve==null?Q:xo(ve),T=je==null?Q:xo(je),Q=new Ne(se,k+"leave",ve,o,X),Q.target=$t,Q.relatedTarget=T,se=null,zs(X)===P&&(Ne=new Ne($,k+"enter",je,o,X),Ne.target=T,Ne.relatedTarget=$t,se=Ne),$t=se,ve&&je)t:{for(Ne=ve,$=je,k=0,T=Ne;T;T=mo(T))k++;for(T=0,se=$;se;se=mo(se))T++;for(;0<k-T;)Ne=mo(Ne),k--;for(;0<T-k;)$=mo($),T--;for(;k--;){if(Ne===$||$!==null&&Ne===$.alternate)break t;Ne=mo(Ne),$=mo($)}Ne=null}else Ne=null;ve!==null&&Jd(Z,Q,ve,Ne,!1),je!==null&&$t!==null&&Jd(Z,$t,je,Ne,!0)}}e:{if(Q=P?xo(P):window,ve=Q.nodeName&&Q.nodeName.toLowerCase(),ve==="select"||ve==="input"&&Q.type==="file")var Ee=kg;else if(Rd(Q))if(Ad)Ee=Cg;else{Ee=Eg;var Fe=Ng}else(ve=Q.nodeName)&&ve.toLowerCase()==="input"&&(Q.type==="checkbox"||Q.type==="radio")&&(Ee=_g);if(Ee&&(Ee=Ee(t,P))){Td(Z,Ee,o,X);break e}Fe&&Fe(t,Q,P),t==="focusout"&&(Fe=Q._wrapperState)&&Fe.controlled&&Q.type==="number"&&ln(Q,"number",Q.value)}switch(Fe=P?xo(P):window,t){case"focusin":(Rd(Fe)||Fe.contentEditable==="true")&&(fo=Fe,Wl=P,ai=null);break;case"focusout":ai=Wl=fo=null;break;case"mousedown":Vl=!0;break;case"contextmenu":case"mouseup":case"dragend":Vl=!1,Bd(Z,o,X);break;case"selectionchange":if(Rg)break;case"keydown":case"keyup":Bd(Z,o,X)}var De;if(Dl)e:{switch(t){case"compositionstart":var He="onCompositionStart";break e;case"compositionend":He="onCompositionEnd";break e;case"compositionupdate":He="onCompositionUpdate";break e}He=void 0}else po?$d(t,o)&&(He="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(He="onCompositionStart");He&&(Ed&&o.locale!=="ko"&&(po||He!=="onCompositionStart"?He==="onCompositionEnd"&&po&&(De=m()):(lr=X,co="value"in lr?lr.value:lr.textContent,po=!0)),Fe=ca(P,He),0<Fe.length&&(He=new kd(He,t,null,o,X),Z.push({event:He,listeners:Fe}),De?He.data=De:(De=Id(o),De!==null&&(He.data=De)))),(De=bg?vg(t,o):wg(t,o))&&(P=ca(P,"onBeforeInput"),0<P.length&&(X=new kd("onBeforeInput","beforeinput",null,o,X),Z.push({event:X,listeners:P}),X.data=De))}Qd(Z,n)})}function ui(t,n,o){return{instance:t,listener:n,currentTarget:o}}function ca(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=Sr(t,o),u!=null&&a.unshift(ui(t,u,c)),u=Sr(t,n),u!=null&&a.push(ui(t,u,c))),t=t.return}return a}function mo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Jd(t,n,o,a,c){for(var u=n._reactName,p=[];o!==null&&o!==a;){var x=o,j=x.alternate,P=x.stateNode;if(j!==null&&j===a)break;x.tag===5&&P!==null&&(x=P,c?(j=Sr(o,u),j!=null&&p.unshift(ui(o,j,x))):c||(j=Sr(o,u),j!=null&&p.push(ui(o,j,x)))),o=o.return}p.length!==0&&t.push({event:n,listeners:p})}var Mg=/\r\n?/g,zg=/\u0000|\uFFFD/g;function Zd(t){return(typeof t=="string"?t:""+t).replace(Mg,`
`).replace(zg,"")}function ua(t,n,o){if(n=Zd(n),Zd(t)!==n&&o)throw Error(i(425))}function da(){}var Xl=null,Jl=null;function Zl(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ec=typeof setTimeout=="function"?setTimeout:void 0,Lg=typeof clearTimeout=="function"?clearTimeout:void 0,ep=typeof Promise=="function"?Promise:void 0,Og=typeof queueMicrotask=="function"?queueMicrotask:typeof ep<"u"?function(t){return ep.resolve(null).then(t).catch(Fg)}:ec;function Fg(t){setTimeout(function(){throw t})}function tc(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),As(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);As(n)}function cs(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function tp(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var go=Math.random().toString(36).slice(2),$r="__reactFiber$"+go,di="__reactProps$"+go,Br="__reactContainer$"+go,nc="__reactEvents$"+go,Dg="__reactListeners$"+go,Bg="__reactHandles$"+go;function zs(t){var n=t[$r];if(n)return n;for(var o=t.parentNode;o;){if(n=o[Br]||o[$r]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=tp(t);t!==null;){if(o=t[$r])return o;t=tp(t)}return n}t=o,o=t.parentNode}return null}function pi(t){return t=t[$r]||t[Br],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function xo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function pa(t){return t[di]||null}var rc=[],yo=-1;function us(t){return{current:t}}function pt(t){0>yo||(t.current=rc[yo],rc[yo]=null,yo--)}function ct(t,n){yo++,rc[yo]=t.current,t.current=n}var ds={},rn=us(ds),En=us(!1),Ls=ds;function bo(t,n){var o=t.type.contextTypes;if(!o)return ds;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in o)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function _n(t){return t=t.childContextTypes,t!=null}function fa(){pt(En),pt(rn)}function np(t,n,o){if(rn.current!==ds)throw Error(i(168));ct(rn,n),ct(En,o)}function rp(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,he(t)||"Unknown",c));return K({},o,a)}function ha(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ds,Ls=rn.current,ct(rn,t),ct(En,En.current),!0}function sp(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=rp(t,n,Ls),a.__reactInternalMemoizedMergedChildContext=t,pt(En),pt(rn),ct(rn,t)):pt(En),ct(En,o)}var Hr=null,ma=!1,sc=!1;function op(t){Hr===null?Hr=[t]:Hr.push(t)}function Hg(t){ma=!0,op(t)}function ps(){if(!sc&&Hr!==null){sc=!0;var t=0,n=Le;try{var o=Hr;for(Le=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}Hr=null,ma=!1}catch(c){throw Hr!==null&&(Hr=Hr.slice(t+1)),$s(kn,ps),c}finally{Le=n,sc=!1}}return null}var vo=[],wo=0,ga=null,xa=0,qn=[],Yn=0,Os=null,Ur=1,Wr="";function Fs(t,n){vo[wo++]=xa,vo[wo++]=ga,ga=t,xa=n}function ip(t,n,o){qn[Yn++]=Ur,qn[Yn++]=Wr,qn[Yn++]=Os,Os=t;var a=Ur;t=Wr;var c=32-jt(a)-1;a&=~(1<<c),o+=1;var u=32-jt(n)+c;if(30<u){var p=c-c%5;u=(a&(1<<p)-1).toString(32),a>>=p,c-=p,Ur=1<<32-jt(n)+c|o<<c|a,Wr=u+t}else Ur=1<<u|o<<c|a,Wr=t}function oc(t){t.return!==null&&(Fs(t,1),ip(t,1,0))}function ic(t){for(;t===ga;)ga=vo[--wo],vo[wo]=null,xa=vo[--wo],vo[wo]=null;for(;t===Os;)Os=qn[--Yn],qn[Yn]=null,Wr=qn[--Yn],qn[Yn]=null,Ur=qn[--Yn],qn[Yn]=null}var zn=null,Ln=null,gt=!1,dr=null;function ap(t,n){var o=Jn(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function lp(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,zn=t,Ln=cs(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,zn=t,Ln=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=Os!==null?{id:Ur,overflow:Wr}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=Jn(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,zn=t,Ln=null,!0):!1;default:return!1}}function ac(t){return(t.mode&1)!==0&&(t.flags&128)===0}function lc(t){if(gt){var n=Ln;if(n){var o=n;if(!lp(t,n)){if(ac(t))throw Error(i(418));n=cs(o.nextSibling);var a=zn;n&&lp(t,n)?ap(a,o):(t.flags=t.flags&-4097|2,gt=!1,zn=t)}}else{if(ac(t))throw Error(i(418));t.flags=t.flags&-4097|2,gt=!1,zn=t}}}function cp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;zn=t}function ya(t){if(t!==zn)return!1;if(!gt)return cp(t),gt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!Zl(t.type,t.memoizedProps)),n&&(n=Ln)){if(ac(t))throw up(),Error(i(418));for(;n;)ap(t,n),n=cs(n.nextSibling)}if(cp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){Ln=cs(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}Ln=null}}else Ln=zn?cs(t.stateNode.nextSibling):null;return!0}function up(){for(var t=Ln;t;)t=cs(t.nextSibling)}function So(){Ln=zn=null,gt=!1}function cc(t){dr===null?dr=[t]:dr.push(t)}var Ug=le.ReactCurrentBatchConfig;function fi(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(p){var x=c.refs;p===null?delete x[u]:x[u]=p},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function ba(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function dp(t){var n=t._init;return n(t._payload)}function pp(t){function n($,k){if(t){var T=$.deletions;T===null?($.deletions=[k],$.flags|=16):T.push(k)}}function o($,k){if(!t)return null;for(;k!==null;)n($,k),k=k.sibling;return null}function a($,k){for($=new Map;k!==null;)k.key!==null?$.set(k.key,k):$.set(k.index,k),k=k.sibling;return $}function c($,k){return $=vs($,k),$.index=0,$.sibling=null,$}function u($,k,T){return $.index=T,t?(T=$.alternate,T!==null?(T=T.index,T<k?($.flags|=2,k):T):($.flags|=2,k)):($.flags|=1048576,k)}function p($){return t&&$.alternate===null&&($.flags|=2),$}function x($,k,T,se){return k===null||k.tag!==6?(k=eu(T,$.mode,se),k.return=$,k):(k=c(k,T),k.return=$,k)}function j($,k,T,se){var Ee=T.type;return Ee===ne?X($,k,T.props.children,se,T.key):k!==null&&(k.elementType===Ee||typeof Ee=="object"&&Ee!==null&&Ee.$$typeof===_e&&dp(Ee)===k.type)?(se=c(k,T.props),se.ref=fi($,k,T),se.return=$,se):(se=Ua(T.type,T.key,T.props,null,$.mode,se),se.ref=fi($,k,T),se.return=$,se)}function P($,k,T,se){return k===null||k.tag!==4||k.stateNode.containerInfo!==T.containerInfo||k.stateNode.implementation!==T.implementation?(k=tu(T,$.mode,se),k.return=$,k):(k=c(k,T.children||[]),k.return=$,k)}function X($,k,T,se,Ee){return k===null||k.tag!==7?(k=qs(T,$.mode,se,Ee),k.return=$,k):(k=c(k,T),k.return=$,k)}function Z($,k,T){if(typeof k=="string"&&k!==""||typeof k=="number")return k=eu(""+k,$.mode,T),k.return=$,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case Y:return T=Ua(k.type,k.key,k.props,null,$.mode,T),T.ref=fi($,null,k),T.return=$,T;case pe:return k=tu(k,$.mode,T),k.return=$,k;case _e:var se=k._init;return Z($,se(k._payload),T)}if(Qe(k)||D(k))return k=qs(k,$.mode,T,null),k.return=$,k;ba($,k)}return null}function Q($,k,T,se){var Ee=k!==null?k.key:null;if(typeof T=="string"&&T!==""||typeof T=="number")return Ee!==null?null:x($,k,""+T,se);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Y:return T.key===Ee?j($,k,T,se):null;case pe:return T.key===Ee?P($,k,T,se):null;case _e:return Ee=T._init,Q($,k,Ee(T._payload),se)}if(Qe(T)||D(T))return Ee!==null?null:X($,k,T,se,null);ba($,T)}return null}function ve($,k,T,se,Ee){if(typeof se=="string"&&se!==""||typeof se=="number")return $=$.get(T)||null,x(k,$,""+se,Ee);if(typeof se=="object"&&se!==null){switch(se.$$typeof){case Y:return $=$.get(se.key===null?T:se.key)||null,j(k,$,se,Ee);case pe:return $=$.get(se.key===null?T:se.key)||null,P(k,$,se,Ee);case _e:var Fe=se._init;return ve($,k,T,Fe(se._payload),Ee)}if(Qe(se)||D(se))return $=$.get(T)||null,X(k,$,se,Ee,null);ba(k,se)}return null}function je($,k,T,se){for(var Ee=null,Fe=null,De=k,He=k=0,Yt=null;De!==null&&He<T.length;He++){De.index>He?(Yt=De,De=null):Yt=De.sibling;var Xe=Q($,De,T[He],se);if(Xe===null){De===null&&(De=Yt);break}t&&De&&Xe.alternate===null&&n($,De),k=u(Xe,k,He),Fe===null?Ee=Xe:Fe.sibling=Xe,Fe=Xe,De=Yt}if(He===T.length)return o($,De),gt&&Fs($,He),Ee;if(De===null){for(;He<T.length;He++)De=Z($,T[He],se),De!==null&&(k=u(De,k,He),Fe===null?Ee=De:Fe.sibling=De,Fe=De);return gt&&Fs($,He),Ee}for(De=a($,De);He<T.length;He++)Yt=ve(De,$,He,T[He],se),Yt!==null&&(t&&Yt.alternate!==null&&De.delete(Yt.key===null?He:Yt.key),k=u(Yt,k,He),Fe===null?Ee=Yt:Fe.sibling=Yt,Fe=Yt);return t&&De.forEach(function(ws){return n($,ws)}),gt&&Fs($,He),Ee}function Ne($,k,T,se){var Ee=D(T);if(typeof Ee!="function")throw Error(i(150));if(T=Ee.call(T),T==null)throw Error(i(151));for(var Fe=Ee=null,De=k,He=k=0,Yt=null,Xe=T.next();De!==null&&!Xe.done;He++,Xe=T.next()){De.index>He?(Yt=De,De=null):Yt=De.sibling;var ws=Q($,De,Xe.value,se);if(ws===null){De===null&&(De=Yt);break}t&&De&&ws.alternate===null&&n($,De),k=u(ws,k,He),Fe===null?Ee=ws:Fe.sibling=ws,Fe=ws,De=Yt}if(Xe.done)return o($,De),gt&&Fs($,He),Ee;if(De===null){for(;!Xe.done;He++,Xe=T.next())Xe=Z($,Xe.value,se),Xe!==null&&(k=u(Xe,k,He),Fe===null?Ee=Xe:Fe.sibling=Xe,Fe=Xe);return gt&&Fs($,He),Ee}for(De=a($,De);!Xe.done;He++,Xe=T.next())Xe=ve(De,$,He,Xe.value,se),Xe!==null&&(t&&Xe.alternate!==null&&De.delete(Xe.key===null?He:Xe.key),k=u(Xe,k,He),Fe===null?Ee=Xe:Fe.sibling=Xe,Fe=Xe);return t&&De.forEach(function(Sx){return n($,Sx)}),gt&&Fs($,He),Ee}function $t($,k,T,se){if(typeof T=="object"&&T!==null&&T.type===ne&&T.key===null&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case Y:e:{for(var Ee=T.key,Fe=k;Fe!==null;){if(Fe.key===Ee){if(Ee=T.type,Ee===ne){if(Fe.tag===7){o($,Fe.sibling),k=c(Fe,T.props.children),k.return=$,$=k;break e}}else if(Fe.elementType===Ee||typeof Ee=="object"&&Ee!==null&&Ee.$$typeof===_e&&dp(Ee)===Fe.type){o($,Fe.sibling),k=c(Fe,T.props),k.ref=fi($,Fe,T),k.return=$,$=k;break e}o($,Fe);break}else n($,Fe);Fe=Fe.sibling}T.type===ne?(k=qs(T.props.children,$.mode,se,T.key),k.return=$,$=k):(se=Ua(T.type,T.key,T.props,null,$.mode,se),se.ref=fi($,k,T),se.return=$,$=se)}return p($);case pe:e:{for(Fe=T.key;k!==null;){if(k.key===Fe)if(k.tag===4&&k.stateNode.containerInfo===T.containerInfo&&k.stateNode.implementation===T.implementation){o($,k.sibling),k=c(k,T.children||[]),k.return=$,$=k;break e}else{o($,k);break}else n($,k);k=k.sibling}k=tu(T,$.mode,se),k.return=$,$=k}return p($);case _e:return Fe=T._init,$t($,k,Fe(T._payload),se)}if(Qe(T))return je($,k,T,se);if(D(T))return Ne($,k,T,se);ba($,T)}return typeof T=="string"&&T!==""||typeof T=="number"?(T=""+T,k!==null&&k.tag===6?(o($,k.sibling),k=c(k,T),k.return=$,$=k):(o($,k),k=eu(T,$.mode,se),k.return=$,$=k),p($)):o($,k)}return $t}var jo=pp(!0),fp=pp(!1),va=us(null),wa=null,ko=null,uc=null;function dc(){uc=ko=wa=null}function pc(t){var n=va.current;pt(va),t._currentValue=n}function fc(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function No(t,n){wa=t,uc=ko=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(Cn=!0),t.firstContext=null)}function Kn(t){var n=t._currentValue;if(uc!==t)if(t={context:t,memoizedValue:n,next:null},ko===null){if(wa===null)throw Error(i(308));ko=t,wa.dependencies={lanes:0,firstContext:t}}else ko=ko.next=t;return n}var Ds=null;function hc(t){Ds===null?Ds=[t]:Ds.push(t)}function hp(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,hc(n)):(o.next=c.next,c.next=o),n.interleaved=o,Vr(t,a)}function Vr(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var fs=!1;function mc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mp(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Gr(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function hs(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(Ke&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,Vr(t,o)}return c=a.interleaved,c===null?(n.next=n,hc(a)):(n.next=c.next,c.next=n),a.interleaved=n,Vr(t,o)}function Sa(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Vt(t,o)}}function gp(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,u=null;if(o=o.firstBaseUpdate,o!==null){do{var p={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};u===null?c=u=p:u=u.next=p,o=o.next}while(o!==null);u===null?c=u=n:u=u.next=n}else c=u=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function ja(t,n,o,a){var c=t.updateQueue;fs=!1;var u=c.firstBaseUpdate,p=c.lastBaseUpdate,x=c.shared.pending;if(x!==null){c.shared.pending=null;var j=x,P=j.next;j.next=null,p===null?u=P:p.next=P,p=j;var X=t.alternate;X!==null&&(X=X.updateQueue,x=X.lastBaseUpdate,x!==p&&(x===null?X.firstBaseUpdate=P:x.next=P,X.lastBaseUpdate=j))}if(u!==null){var Z=c.baseState;p=0,X=P=j=null,x=u;do{var Q=x.lane,ve=x.eventTime;if((a&Q)===Q){X!==null&&(X=X.next={eventTime:ve,lane:0,tag:x.tag,payload:x.payload,callback:x.callback,next:null});e:{var je=t,Ne=x;switch(Q=n,ve=o,Ne.tag){case 1:if(je=Ne.payload,typeof je=="function"){Z=je.call(ve,Z,Q);break e}Z=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ne.payload,Q=typeof je=="function"?je.call(ve,Z,Q):je,Q==null)break e;Z=K({},Z,Q);break e;case 2:fs=!0}}x.callback!==null&&x.lane!==0&&(t.flags|=64,Q=c.effects,Q===null?c.effects=[x]:Q.push(x))}else ve={eventTime:ve,lane:Q,tag:x.tag,payload:x.payload,callback:x.callback,next:null},X===null?(P=X=ve,j=Z):X=X.next=ve,p|=Q;if(x=x.next,x===null){if(x=c.shared.pending,x===null)break;Q=x,x=Q.next,Q.next=null,c.lastBaseUpdate=Q,c.shared.pending=null}}while(!0);if(X===null&&(j=Z),c.baseState=j,c.firstBaseUpdate=P,c.lastBaseUpdate=X,n=c.shared.interleaved,n!==null){c=n;do p|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);Us|=p,t.lanes=p,t.memoizedState=Z}}function xp(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var hi={},Ir=us(hi),mi=us(hi),gi=us(hi);function Bs(t){if(t===hi)throw Error(i(174));return t}function gc(t,n){switch(ct(gi,n),ct(mi,t),ct(Ir,hi),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Dn(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=Dn(n,t)}pt(Ir),ct(Ir,n)}function Eo(){pt(Ir),pt(mi),pt(gi)}function yp(t){Bs(gi.current);var n=Bs(Ir.current),o=Dn(n,t.type);n!==o&&(ct(mi,t),ct(Ir,o))}function xc(t){mi.current===t&&(pt(Ir),pt(mi))}var xt=us(0);function ka(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var yc=[];function bc(){for(var t=0;t<yc.length;t++)yc[t]._workInProgressVersionPrimary=null;yc.length=0}var Na=le.ReactCurrentDispatcher,vc=le.ReactCurrentBatchConfig,Hs=0,yt=null,Dt=null,Gt=null,Ea=!1,xi=!1,yi=0,Wg=0;function sn(){throw Error(i(321))}function wc(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!ur(t[o],n[o]))return!1;return!0}function Sc(t,n,o,a,c,u){if(Hs=u,yt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Na.current=t===null||t.memoizedState===null?Yg:Kg,t=o(a,c),xi){u=0;do{if(xi=!1,yi=0,25<=u)throw Error(i(301));u+=1,Gt=Dt=null,n.updateQueue=null,Na.current=Qg,t=o(a,c)}while(xi)}if(Na.current=$a,n=Dt!==null&&Dt.next!==null,Hs=0,Gt=Dt=yt=null,Ea=!1,n)throw Error(i(300));return t}function jc(){var t=yi!==0;return yi=0,t}function Rr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?yt.memoizedState=Gt=t:Gt=Gt.next=t,Gt}function Qn(){if(Dt===null){var t=yt.alternate;t=t!==null?t.memoizedState:null}else t=Dt.next;var n=Gt===null?yt.memoizedState:Gt.next;if(n!==null)Gt=n,Dt=t;else{if(t===null)throw Error(i(310));Dt=t,t={memoizedState:Dt.memoizedState,baseState:Dt.baseState,baseQueue:Dt.baseQueue,queue:Dt.queue,next:null},Gt===null?yt.memoizedState=Gt=t:Gt=Gt.next=t}return Gt}function bi(t,n){return typeof n=="function"?n(t):n}function kc(t){var n=Qn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=Dt,c=a.baseQueue,u=o.pending;if(u!==null){if(c!==null){var p=c.next;c.next=u.next,u.next=p}a.baseQueue=c=u,o.pending=null}if(c!==null){u=c.next,a=a.baseState;var x=p=null,j=null,P=u;do{var X=P.lane;if((Hs&X)===X)j!==null&&(j=j.next={lane:0,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null}),a=P.hasEagerState?P.eagerState:t(a,P.action);else{var Z={lane:X,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null};j===null?(x=j=Z,p=a):j=j.next=Z,yt.lanes|=X,Us|=X}P=P.next}while(P!==null&&P!==u);j===null?p=a:j.next=x,ur(a,n.memoizedState)||(Cn=!0),n.memoizedState=a,n.baseState=p,n.baseQueue=j,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do u=c.lane,yt.lanes|=u,Us|=u,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function Nc(t){var n=Qn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,u=n.memoizedState;if(c!==null){o.pending=null;var p=c=c.next;do u=t(u,p.action),p=p.next;while(p!==c);ur(u,n.memoizedState)||(Cn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),o.lastRenderedState=u}return[u,a]}function bp(){}function vp(t,n){var o=yt,a=Qn(),c=n(),u=!ur(a.memoizedState,c);if(u&&(a.memoizedState=c,Cn=!0),a=a.queue,Ec(jp.bind(null,o,a,t),[t]),a.getSnapshot!==n||u||Gt!==null&&Gt.memoizedState.tag&1){if(o.flags|=2048,vi(9,Sp.bind(null,o,a,c,n),void 0,null),qt===null)throw Error(i(349));(Hs&30)!==0||wp(o,n,c)}return c}function wp(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=yt.updateQueue,n===null?(n={lastEffect:null,stores:null},yt.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function Sp(t,n,o,a){n.value=o,n.getSnapshot=a,kp(n)&&Np(t)}function jp(t,n,o){return o(function(){kp(n)&&Np(t)})}function kp(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!ur(t,o)}catch{return!0}}function Np(t){var n=Vr(t,1);n!==null&&mr(n,t,1,-1)}function Ep(t){var n=Rr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:bi,lastRenderedState:t},n.queue=t,t=t.dispatch=qg.bind(null,yt,t),[n.memoizedState,t]}function vi(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=yt.updateQueue,n===null?(n={lastEffect:null,stores:null},yt.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function _p(){return Qn().memoizedState}function _a(t,n,o,a){var c=Rr();yt.flags|=t,c.memoizedState=vi(1|n,o,void 0,a===void 0?null:a)}function Ca(t,n,o,a){var c=Qn();a=a===void 0?null:a;var u=void 0;if(Dt!==null){var p=Dt.memoizedState;if(u=p.destroy,a!==null&&wc(a,p.deps)){c.memoizedState=vi(n,o,u,a);return}}yt.flags|=t,c.memoizedState=vi(1|n,o,u,a)}function Cp(t,n){return _a(8390656,8,t,n)}function Ec(t,n){return Ca(2048,8,t,n)}function $p(t,n){return Ca(4,2,t,n)}function Ip(t,n){return Ca(4,4,t,n)}function Rp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Tp(t,n,o){return o=o!=null?o.concat([t]):null,Ca(4,4,Rp.bind(null,n,t),o)}function _c(){}function Ap(t,n){var o=Qn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&wc(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function Pp(t,n){var o=Qn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&wc(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function Mp(t,n,o){return(Hs&21)===0?(t.baseState&&(t.baseState=!1,Cn=!0),t.memoizedState=o):(ur(o,n)||(o=Ae(),yt.lanes|=o,Us|=o,t.baseState=!0),n)}function Vg(t,n){var o=Le;Le=o!==0&&4>o?o:4,t(!0);var a=vc.transition;vc.transition={};try{t(!1),n()}finally{Le=o,vc.transition=a}}function zp(){return Qn().memoizedState}function Gg(t,n,o){var a=ys(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},Lp(t))Op(n,o);else if(o=hp(t,n,o,a),o!==null){var c=yn();mr(o,t,a,c),Fp(o,n,a)}}function qg(t,n,o){var a=ys(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(Lp(t))Op(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var p=n.lastRenderedState,x=u(p,o);if(c.hasEagerState=!0,c.eagerState=x,ur(x,p)){var j=n.interleaved;j===null?(c.next=c,hc(n)):(c.next=j.next,j.next=c),n.interleaved=c;return}}catch{}finally{}o=hp(t,n,c,a),o!==null&&(c=yn(),mr(o,t,a,c),Fp(o,n,a))}}function Lp(t){var n=t.alternate;return t===yt||n!==null&&n===yt}function Op(t,n){xi=Ea=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function Fp(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Vt(t,o)}}var $a={readContext:Kn,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useInsertionEffect:sn,useLayoutEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useMutableSource:sn,useSyncExternalStore:sn,useId:sn,unstable_isNewReconciler:!1},Yg={readContext:Kn,useCallback:function(t,n){return Rr().memoizedState=[t,n===void 0?null:n],t},useContext:Kn,useEffect:Cp,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,_a(4194308,4,Rp.bind(null,n,t),o)},useLayoutEffect:function(t,n){return _a(4194308,4,t,n)},useInsertionEffect:function(t,n){return _a(4,2,t,n)},useMemo:function(t,n){var o=Rr();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=Rr();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=Gg.bind(null,yt,t),[a.memoizedState,t]},useRef:function(t){var n=Rr();return t={current:t},n.memoizedState=t},useState:Ep,useDebugValue:_c,useDeferredValue:function(t){return Rr().memoizedState=t},useTransition:function(){var t=Ep(!1),n=t[0];return t=Vg.bind(null,t[1]),Rr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=yt,c=Rr();if(gt){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),qt===null)throw Error(i(349));(Hs&30)!==0||wp(a,n,o)}c.memoizedState=o;var u={value:o,getSnapshot:n};return c.queue=u,Cp(jp.bind(null,a,u,t),[t]),a.flags|=2048,vi(9,Sp.bind(null,a,u,o,n),void 0,null),o},useId:function(){var t=Rr(),n=qt.identifierPrefix;if(gt){var o=Wr,a=Ur;o=(a&~(1<<32-jt(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=yi++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=Wg++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},Kg={readContext:Kn,useCallback:Ap,useContext:Kn,useEffect:Ec,useImperativeHandle:Tp,useInsertionEffect:$p,useLayoutEffect:Ip,useMemo:Pp,useReducer:kc,useRef:_p,useState:function(){return kc(bi)},useDebugValue:_c,useDeferredValue:function(t){var n=Qn();return Mp(n,Dt.memoizedState,t)},useTransition:function(){var t=kc(bi)[0],n=Qn().memoizedState;return[t,n]},useMutableSource:bp,useSyncExternalStore:vp,useId:zp,unstable_isNewReconciler:!1},Qg={readContext:Kn,useCallback:Ap,useContext:Kn,useEffect:Ec,useImperativeHandle:Tp,useInsertionEffect:$p,useLayoutEffect:Ip,useMemo:Pp,useReducer:Nc,useRef:_p,useState:function(){return Nc(bi)},useDebugValue:_c,useDeferredValue:function(t){var n=Qn();return Dt===null?n.memoizedState=t:Mp(n,Dt.memoizedState,t)},useTransition:function(){var t=Nc(bi)[0],n=Qn().memoizedState;return[t,n]},useMutableSource:bp,useSyncExternalStore:vp,useId:zp,unstable_isNewReconciler:!1};function pr(t,n){if(t&&t.defaultProps){n=K({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function Cc(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:K({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Ia={isMounted:function(t){return(t=t._reactInternals)?tn(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=yn(),c=ys(t),u=Gr(a,c);u.payload=n,o!=null&&(u.callback=o),n=hs(t,u,c),n!==null&&(mr(n,t,c,a),Sa(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=yn(),c=ys(t),u=Gr(a,c);u.tag=1,u.payload=n,o!=null&&(u.callback=o),n=hs(t,u,c),n!==null&&(mr(n,t,c,a),Sa(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=yn(),a=ys(t),c=Gr(o,a);c.tag=2,n!=null&&(c.callback=n),n=hs(t,c,a),n!==null&&(mr(n,t,a,o),Sa(n,t,a))}};function Dp(t,n,o,a,c,u,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,p):n.prototype&&n.prototype.isPureReactComponent?!ii(o,a)||!ii(c,u):!0}function Bp(t,n,o){var a=!1,c=ds,u=n.contextType;return typeof u=="object"&&u!==null?u=Kn(u):(c=_n(n)?Ls:rn.current,a=n.contextTypes,u=(a=a!=null)?bo(t,c):ds),n=new n(o,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Ia,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function Hp(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&Ia.enqueueReplaceState(n,n.state,null)}function $c(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},mc(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Kn(u):(u=_n(n)?Ls:rn.current,c.context=bo(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Cc(t,n,u,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&Ia.enqueueReplaceState(c,c.state,null),ja(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function _o(t,n){try{var o="",a=n;do o+=Me(a),a=a.return;while(a);var c=o}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function Ic(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function Rc(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var Xg=typeof WeakMap=="function"?WeakMap:Map;function Up(t,n,o){o=Gr(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){La||(La=!0,Gc=a),Rc(t,n)},o}function Wp(t,n,o){o=Gr(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){Rc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(o.callback=function(){Rc(t,n),typeof a!="function"&&(gs===null?gs=new Set([this]):gs.add(this));var p=n.stack;this.componentDidCatch(n.value,{componentStack:p!==null?p:""})}),o}function Vp(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new Xg;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=dx.bind(null,t,n,o),n.then(t,t))}function Gp(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function qp(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=Gr(-1,1),n.tag=2,hs(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var Jg=le.ReactCurrentOwner,Cn=!1;function xn(t,n,o,a){n.child=t===null?fp(n,null,o,a):jo(n,t.child,o,a)}function Yp(t,n,o,a,c){o=o.render;var u=n.ref;return No(n,c),a=Sc(t,n,o,a,u,c),o=jc(),t!==null&&!Cn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,qr(t,n,c)):(gt&&o&&oc(n),n.flags|=1,xn(t,n,a,c),n.child)}function Kp(t,n,o,a,c){if(t===null){var u=o.type;return typeof u=="function"&&!Zc(u)&&u.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=u,Qp(t,n,u,a,c)):(t=Ua(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var p=u.memoizedProps;if(o=o.compare,o=o!==null?o:ii,o(p,a)&&t.ref===n.ref)return qr(t,n,c)}return n.flags|=1,t=vs(u,a),t.ref=n.ref,t.return=n,n.child=t}function Qp(t,n,o,a,c){if(t!==null){var u=t.memoizedProps;if(ii(u,a)&&t.ref===n.ref)if(Cn=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Cn=!0);else return n.lanes=t.lanes,qr(t,n,c)}return Tc(t,n,o,a,c)}function Xp(t,n,o){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},ct($o,On),On|=o;else{if((o&1073741824)===0)return t=u!==null?u.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,ct($o,On),On|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:o,ct($o,On),On|=a}else u!==null?(a=u.baseLanes|o,n.memoizedState=null):a=o,ct($o,On),On|=a;return xn(t,n,c,o),n.child}function Jp(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function Tc(t,n,o,a,c){var u=_n(o)?Ls:rn.current;return u=bo(n,u),No(n,c),o=Sc(t,n,o,a,u,c),a=jc(),t!==null&&!Cn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,qr(t,n,c)):(gt&&a&&oc(n),n.flags|=1,xn(t,n,o,c),n.child)}function Zp(t,n,o,a,c){if(_n(o)){var u=!0;ha(n)}else u=!1;if(No(n,c),n.stateNode===null)Ta(t,n),Bp(n,o,a),$c(n,o,a,c),a=!0;else if(t===null){var p=n.stateNode,x=n.memoizedProps;p.props=x;var j=p.context,P=o.contextType;typeof P=="object"&&P!==null?P=Kn(P):(P=_n(o)?Ls:rn.current,P=bo(n,P));var X=o.getDerivedStateFromProps,Z=typeof X=="function"||typeof p.getSnapshotBeforeUpdate=="function";Z||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(x!==a||j!==P)&&Hp(n,p,a,P),fs=!1;var Q=n.memoizedState;p.state=Q,ja(n,a,p,c),j=n.memoizedState,x!==a||Q!==j||En.current||fs?(typeof X=="function"&&(Cc(n,o,X,a),j=n.memoizedState),(x=fs||Dp(n,o,x,a,Q,j,P))?(Z||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(n.flags|=4194308)):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=j),p.props=a,p.state=j,p.context=P,a=x):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{p=n.stateNode,mp(t,n),x=n.memoizedProps,P=n.type===n.elementType?x:pr(n.type,x),p.props=P,Z=n.pendingProps,Q=p.context,j=o.contextType,typeof j=="object"&&j!==null?j=Kn(j):(j=_n(o)?Ls:rn.current,j=bo(n,j));var ve=o.getDerivedStateFromProps;(X=typeof ve=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(x!==Z||Q!==j)&&Hp(n,p,a,j),fs=!1,Q=n.memoizedState,p.state=Q,ja(n,a,p,c);var je=n.memoizedState;x!==Z||Q!==je||En.current||fs?(typeof ve=="function"&&(Cc(n,o,ve,a),je=n.memoizedState),(P=fs||Dp(n,o,P,a,Q,je,j)||!1)?(X||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(a,je,j),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(a,je,j)),typeof p.componentDidUpdate=="function"&&(n.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof p.componentDidUpdate!="function"||x===t.memoizedProps&&Q===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&Q===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=je),p.props=a,p.state=je,p.context=j,a=P):(typeof p.componentDidUpdate!="function"||x===t.memoizedProps&&Q===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&Q===t.memoizedState||(n.flags|=1024),a=!1)}return Ac(t,n,o,a,u,c)}function Ac(t,n,o,a,c,u){Jp(t,n);var p=(n.flags&128)!==0;if(!a&&!p)return c&&sp(n,o,!1),qr(t,n,u);a=n.stateNode,Jg.current=n;var x=p&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&p?(n.child=jo(n,t.child,null,u),n.child=jo(n,null,x,u)):xn(t,n,x,u),n.memoizedState=a.state,c&&sp(n,o,!0),n.child}function ef(t){var n=t.stateNode;n.pendingContext?np(t,n.pendingContext,n.pendingContext!==n.context):n.context&&np(t,n.context,!1),gc(t,n.containerInfo)}function tf(t,n,o,a,c){return So(),cc(c),n.flags|=256,xn(t,n,o,a),n.child}var Pc={dehydrated:null,treeContext:null,retryLane:0};function Mc(t){return{baseLanes:t,cachePool:null,transitions:null}}function nf(t,n,o){var a=n.pendingProps,c=xt.current,u=!1,p=(n.flags&128)!==0,x;if((x=p)||(x=t!==null&&t.memoizedState===null?!1:(c&2)!==0),x?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),ct(xt,c&1),t===null)return lc(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(p=a.children,t=a.fallback,u?(a=n.mode,u=n.child,p={mode:"hidden",children:p},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=p):u=Wa(p,a,0,null),t=qs(t,a,o,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=Mc(o),n.memoizedState=Pc,t):zc(n,p));if(c=t.memoizedState,c!==null&&(x=c.dehydrated,x!==null))return Zg(t,n,p,a,x,c,o);if(u){u=a.fallback,p=n.mode,c=t.child,x=c.sibling;var j={mode:"hidden",children:a.children};return(p&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=j,n.deletions=null):(a=vs(c,j),a.subtreeFlags=c.subtreeFlags&14680064),x!==null?u=vs(x,u):(u=qs(u,p,o,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,p=t.child.memoizedState,p=p===null?Mc(o):{baseLanes:p.baseLanes|o,cachePool:null,transitions:p.transitions},u.memoizedState=p,u.childLanes=t.childLanes&~o,n.memoizedState=Pc,a}return u=t.child,t=u.sibling,a=vs(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function zc(t,n){return n=Wa({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function Ra(t,n,o,a){return a!==null&&cc(a),jo(n,t.child,null,o),t=zc(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Zg(t,n,o,a,c,u,p){if(o)return n.flags&256?(n.flags&=-257,a=Ic(Error(i(422))),Ra(t,n,p,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=Wa({mode:"visible",children:a.children},c,0,null),u=qs(u,c,p,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&jo(n,t.child,null,p),n.child.memoizedState=Mc(p),n.memoizedState=Pc,u);if((n.mode&1)===0)return Ra(t,n,p,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var x=a.dgst;return a=x,u=Error(i(419)),a=Ic(u,a,void 0),Ra(t,n,p,a)}if(x=(p&t.childLanes)!==0,Cn||x){if(a=qt,a!==null){switch(p&-p){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|p))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,Vr(t,c),mr(a,t,c,-1))}return Jc(),a=Ic(Error(i(421))),Ra(t,n,p,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=px.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Ln=cs(c.nextSibling),zn=n,gt=!0,dr=null,t!==null&&(qn[Yn++]=Ur,qn[Yn++]=Wr,qn[Yn++]=Os,Ur=t.id,Wr=t.overflow,Os=n),n=zc(n,a.children),n.flags|=4096,n)}function rf(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),fc(t.return,n,o)}function Lc(t,n,o,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=o,u.tailMode=c)}function sf(t,n,o){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(xn(t,n,a.children,o),a=xt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&rf(t,o,n);else if(t.tag===19)rf(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(ct(xt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&ka(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),Lc(n,!1,c,o,u);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&ka(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}Lc(n,!0,o,null,u);break;case"together":Lc(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Ta(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function qr(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),Us|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=vs(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=vs(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function ex(t,n,o){switch(n.tag){case 3:ef(n),So();break;case 5:yp(n);break;case 1:_n(n.type)&&ha(n);break;case 4:gc(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;ct(va,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(ct(xt,xt.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?nf(t,n,o):(ct(xt,xt.current&1),t=qr(t,n,o),t!==null?t.sibling:null);ct(xt,xt.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return sf(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),ct(xt,xt.current),a)break;return null;case 22:case 23:return n.lanes=0,Xp(t,n,o)}return qr(t,n,o)}var of,Oc,af,lf;of=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Oc=function(){},af=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,Bs(Ir.current);var u=null;switch(o){case"input":c=Lt(t,c),a=Lt(t,a),u=[];break;case"select":c=K({},c,{value:void 0}),a=K({},a,{value:void 0}),u=[];break;case"textarea":c=Ut(t,c),a=Ut(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=da)}or(o,a);var p;o=null;for(P in c)if(!a.hasOwnProperty(P)&&c.hasOwnProperty(P)&&c[P]!=null)if(P==="style"){var x=c[P];for(p in x)x.hasOwnProperty(p)&&(o||(o={}),o[p]="")}else P!=="dangerouslySetInnerHTML"&&P!=="children"&&P!=="suppressContentEditableWarning"&&P!=="suppressHydrationWarning"&&P!=="autoFocus"&&(d.hasOwnProperty(P)?u||(u=[]):(u=u||[]).push(P,null));for(P in a){var j=a[P];if(x=c!=null?c[P]:void 0,a.hasOwnProperty(P)&&j!==x&&(j!=null||x!=null))if(P==="style")if(x){for(p in x)!x.hasOwnProperty(p)||j&&j.hasOwnProperty(p)||(o||(o={}),o[p]="");for(p in j)j.hasOwnProperty(p)&&x[p]!==j[p]&&(o||(o={}),o[p]=j[p])}else o||(u||(u=[]),u.push(P,o)),o=j;else P==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,x=x?x.__html:void 0,j!=null&&x!==j&&(u=u||[]).push(P,j)):P==="children"?typeof j!="string"&&typeof j!="number"||(u=u||[]).push(P,""+j):P!=="suppressContentEditableWarning"&&P!=="suppressHydrationWarning"&&(d.hasOwnProperty(P)?(j!=null&&P==="onScroll"&&dt("scroll",t),u||x===j||(u=[])):(u=u||[]).push(P,j))}o&&(u=u||[]).push("style",o);var P=u;(n.updateQueue=P)&&(n.flags|=4)}},lf=function(t,n,o,a){o!==a&&(n.flags|=4)};function wi(t,n){if(!gt)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function on(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function tx(t,n,o){var a=n.pendingProps;switch(ic(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return on(n),null;case 1:return _n(n.type)&&fa(),on(n),null;case 3:return a=n.stateNode,Eo(),pt(En),pt(rn),bc(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ya(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,dr!==null&&(Kc(dr),dr=null))),Oc(t,n),on(n),null;case 5:xc(n);var c=Bs(gi.current);if(o=n.type,t!==null&&n.stateNode!=null)af(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return on(n),null}if(t=Bs(Ir.current),ya(n)){a=n.stateNode,o=n.type;var u=n.memoizedProps;switch(a[$r]=n,a[di]=u,t=(n.mode&1)!==0,o){case"dialog":dt("cancel",a),dt("close",a);break;case"iframe":case"object":case"embed":dt("load",a);break;case"video":case"audio":for(c=0;c<li.length;c++)dt(li[c],a);break;case"source":dt("error",a);break;case"img":case"image":case"link":dt("error",a),dt("load",a);break;case"details":dt("toggle",a);break;case"input":ut(a,u),dt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},dt("invalid",a);break;case"textarea":cn(a,u),dt("invalid",a)}or(o,u),c=null;for(var p in u)if(u.hasOwnProperty(p)){var x=u[p];p==="children"?typeof x=="string"?a.textContent!==x&&(u.suppressHydrationWarning!==!0&&ua(a.textContent,x,t),c=["children",x]):typeof x=="number"&&a.textContent!==""+x&&(u.suppressHydrationWarning!==!0&&ua(a.textContent,x,t),c=["children",""+x]):d.hasOwnProperty(p)&&x!=null&&p==="onScroll"&&dt("scroll",a)}switch(o){case"input":Be(a),rt(a,u,!0);break;case"textarea":Be(a),rr(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=da)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{p=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=wn(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=p.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=p.createElement(o,{is:a.is}):(t=p.createElement(o),o==="select"&&(p=t,a.multiple?p.multiple=!0:a.size&&(p.size=a.size))):t=p.createElementNS(t,o),t[$r]=n,t[di]=a,of(t,n,!1,!1),n.stateNode=t;e:{switch(p=wr(o,a),o){case"dialog":dt("cancel",t),dt("close",t),c=a;break;case"iframe":case"object":case"embed":dt("load",t),c=a;break;case"video":case"audio":for(c=0;c<li.length;c++)dt(li[c],t);c=a;break;case"source":dt("error",t),c=a;break;case"img":case"image":case"link":dt("error",t),dt("load",t),c=a;break;case"details":dt("toggle",t),c=a;break;case"input":ut(t,a),c=Lt(t,a),dt("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=K({},a,{value:void 0}),dt("invalid",t);break;case"textarea":cn(t,a),c=Ut(t,a),dt("invalid",t);break;default:c=a}or(o,c),x=c;for(u in x)if(x.hasOwnProperty(u)){var j=x[u];u==="style"?Bn(t,j):u==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&ht(t,j)):u==="children"?typeof j=="string"?(o!=="textarea"||j!=="")&&wt(t,j):typeof j=="number"&&wt(t,""+j):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?j!=null&&u==="onScroll"&&dt("scroll",t):j!=null&&I(t,u,j,p))}switch(o){case"input":Be(t),rt(t,a,!1);break;case"textarea":Be(t),rr(t);break;case"option":a.value!=null&&t.setAttribute("value",""+we(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?It(t,!!a.multiple,u,!1):a.defaultValue!=null&&It(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=da)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return on(n),null;case 6:if(t&&n.stateNode!=null)lf(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=Bs(gi.current),Bs(Ir.current),ya(n)){if(a=n.stateNode,o=n.memoizedProps,a[$r]=n,(u=a.nodeValue!==o)&&(t=zn,t!==null))switch(t.tag){case 3:ua(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ua(a.nodeValue,o,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[$r]=n,n.stateNode=a}return on(n),null;case 13:if(pt(xt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(gt&&Ln!==null&&(n.mode&1)!==0&&(n.flags&128)===0)up(),So(),n.flags|=98560,u=!1;else if(u=ya(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[$r]=n}else So(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;on(n),u=!1}else dr!==null&&(Kc(dr),dr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(xt.current&1)!==0?Bt===0&&(Bt=3):Jc())),n.updateQueue!==null&&(n.flags|=4),on(n),null);case 4:return Eo(),Oc(t,n),t===null&&ci(n.stateNode.containerInfo),on(n),null;case 10:return pc(n.type._context),on(n),null;case 17:return _n(n.type)&&fa(),on(n),null;case 19:if(pt(xt),u=n.memoizedState,u===null)return on(n),null;if(a=(n.flags&128)!==0,p=u.rendering,p===null)if(a)wi(u,!1);else{if(Bt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(p=ka(t),p!==null){for(n.flags|=128,wi(u,!1),a=p.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)u=o,t=a,u.flags&=14680066,p=u.alternate,p===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=p.childLanes,u.lanes=p.lanes,u.child=p.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=p.memoizedProps,u.memoizedState=p.memoizedState,u.updateQueue=p.updateQueue,u.type=p.type,t=p.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return ct(xt,xt.current&1|2),n.child}t=t.sibling}u.tail!==null&&st()>Io&&(n.flags|=128,a=!0,wi(u,!1),n.lanes=4194304)}else{if(!a)if(t=ka(p),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),wi(u,!0),u.tail===null&&u.tailMode==="hidden"&&!p.alternate&&!gt)return on(n),null}else 2*st()-u.renderingStartTime>Io&&o!==1073741824&&(n.flags|=128,a=!0,wi(u,!1),n.lanes=4194304);u.isBackwards?(p.sibling=n.child,n.child=p):(o=u.last,o!==null?o.sibling=p:n.child=p,u.last=p)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=st(),n.sibling=null,o=xt.current,ct(xt,a?o&1|2:o&1),n):(on(n),null);case 22:case 23:return Xc(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(On&1073741824)!==0&&(on(n),n.subtreeFlags&6&&(n.flags|=8192)):on(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function nx(t,n){switch(ic(n),n.tag){case 1:return _n(n.type)&&fa(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Eo(),pt(En),pt(rn),bc(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return xc(n),null;case 13:if(pt(xt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));So()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return pt(xt),null;case 4:return Eo(),null;case 10:return pc(n.type._context),null;case 22:case 23:return Xc(),null;case 24:return null;default:return null}}var Aa=!1,an=!1,rx=typeof WeakSet=="function"?WeakSet:Set,Se=null;function Co(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){Nt(t,n,a)}else o.current=null}function Fc(t,n,o){try{o()}catch(a){Nt(t,n,a)}}var cf=!1;function sx(t,n){if(Xl=io,t=Dd(),Ul(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{o.nodeType,u.nodeType}catch{o=null;break e}var p=0,x=-1,j=-1,P=0,X=0,Z=t,Q=null;t:for(;;){for(var ve;Z!==o||c!==0&&Z.nodeType!==3||(x=p+c),Z!==u||a!==0&&Z.nodeType!==3||(j=p+a),Z.nodeType===3&&(p+=Z.nodeValue.length),(ve=Z.firstChild)!==null;)Q=Z,Z=ve;for(;;){if(Z===t)break t;if(Q===o&&++P===c&&(x=p),Q===u&&++X===a&&(j=p),(ve=Z.nextSibling)!==null)break;Z=Q,Q=Z.parentNode}Z=ve}o=x===-1||j===-1?null:{start:x,end:j}}else o=null}o=o||{start:0,end:0}}else o=null;for(Jl={focusedElem:t,selectionRange:o},io=!1,Se=n;Se!==null;)if(n=Se,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Se=t;else for(;Se!==null;){n=Se;try{var je=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var Ne=je.memoizedProps,$t=je.memoizedState,$=n.stateNode,k=$.getSnapshotBeforeUpdate(n.elementType===n.type?Ne:pr(n.type,Ne),$t);$.__reactInternalSnapshotBeforeUpdate=k}break;case 3:var T=n.stateNode.containerInfo;T.nodeType===1?T.textContent="":T.nodeType===9&&T.documentElement&&T.removeChild(T.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(se){Nt(n,n.return,se)}if(t=n.sibling,t!==null){t.return=n.return,Se=t;break}Se=n.return}return je=cf,cf=!1,je}function Si(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&Fc(n,o,u)}c=c.next}while(c!==a)}}function Pa(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function Dc(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function uf(t){var n=t.alternate;n!==null&&(t.alternate=null,uf(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[$r],delete n[di],delete n[nc],delete n[Dg],delete n[Bg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function df(t){return t.tag===5||t.tag===3||t.tag===4}function pf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||df(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Bc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=da));else if(a!==4&&(t=t.child,t!==null))for(Bc(t,n,o),t=t.sibling;t!==null;)Bc(t,n,o),t=t.sibling}function Hc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Hc(t,n,o),t=t.sibling;t!==null;)Hc(t,n,o),t=t.sibling}var Jt=null,fr=!1;function ms(t,n,o){for(o=o.child;o!==null;)ff(t,n,o),o=o.sibling}function ff(t,n,o){if(fn&&typeof fn.onCommitFiberUnmount=="function")try{fn.onCommitFiberUnmount(_t,o)}catch{}switch(o.tag){case 5:an||Co(o,n);case 6:var a=Jt,c=fr;Jt=null,ms(t,n,o),Jt=a,fr=c,Jt!==null&&(fr?(t=Jt,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Jt.removeChild(o.stateNode));break;case 18:Jt!==null&&(fr?(t=Jt,o=o.stateNode,t.nodeType===8?tc(t.parentNode,o):t.nodeType===1&&tc(t,o),As(t)):tc(Jt,o.stateNode));break;case 4:a=Jt,c=fr,Jt=o.stateNode.containerInfo,fr=!0,ms(t,n,o),Jt=a,fr=c;break;case 0:case 11:case 14:case 15:if(!an&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,p=u.destroy;u=u.tag,p!==void 0&&((u&2)!==0||(u&4)!==0)&&Fc(o,n,p),c=c.next}while(c!==a)}ms(t,n,o);break;case 1:if(!an&&(Co(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(x){Nt(o,n,x)}ms(t,n,o);break;case 21:ms(t,n,o);break;case 22:o.mode&1?(an=(a=an)||o.memoizedState!==null,ms(t,n,o),an=a):ms(t,n,o);break;default:ms(t,n,o)}}function hf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new rx),n.forEach(function(a){var c=fx.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function hr(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var u=t,p=n,x=p;e:for(;x!==null;){switch(x.tag){case 5:Jt=x.stateNode,fr=!1;break e;case 3:Jt=x.stateNode.containerInfo,fr=!0;break e;case 4:Jt=x.stateNode.containerInfo,fr=!0;break e}x=x.return}if(Jt===null)throw Error(i(160));ff(u,p,c),Jt=null,fr=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(P){Nt(c,n,P)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)mf(n,t),n=n.sibling}function mf(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(hr(n,t),Tr(t),a&4){try{Si(3,t,t.return),Pa(3,t)}catch(Ne){Nt(t,t.return,Ne)}try{Si(5,t,t.return)}catch(Ne){Nt(t,t.return,Ne)}}break;case 1:hr(n,t),Tr(t),a&512&&o!==null&&Co(o,o.return);break;case 5:if(hr(n,t),Tr(t),a&512&&o!==null&&Co(o,o.return),t.flags&32){var c=t.stateNode;try{wt(c,"")}catch(Ne){Nt(t,t.return,Ne)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,p=o!==null?o.memoizedProps:u,x=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{x==="input"&&u.type==="radio"&&u.name!=null&&Ot(c,u),wr(x,p);var P=wr(x,u);for(p=0;p<j.length;p+=2){var X=j[p],Z=j[p+1];X==="style"?Bn(c,Z):X==="dangerouslySetInnerHTML"?ht(c,Z):X==="children"?wt(c,Z):I(c,X,Z,P)}switch(x){case"input":nr(c,u);break;case"textarea":vt(c,u);break;case"select":var Q=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var ve=u.value;ve!=null?It(c,!!u.multiple,ve,!1):Q!==!!u.multiple&&(u.defaultValue!=null?It(c,!!u.multiple,u.defaultValue,!0):It(c,!!u.multiple,u.multiple?[]:"",!1))}c[di]=u}catch(Ne){Nt(t,t.return,Ne)}}break;case 6:if(hr(n,t),Tr(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(Ne){Nt(t,t.return,Ne)}}break;case 3:if(hr(n,t),Tr(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{As(n.containerInfo)}catch(Ne){Nt(t,t.return,Ne)}break;case 4:hr(n,t),Tr(t);break;case 13:hr(n,t),Tr(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(Vc=st())),a&4&&hf(t);break;case 22:if(X=o!==null&&o.memoizedState!==null,t.mode&1?(an=(P=an)||X,hr(n,t),an=P):hr(n,t),Tr(t),a&8192){if(P=t.memoizedState!==null,(t.stateNode.isHidden=P)&&!X&&(t.mode&1)!==0)for(Se=t,X=t.child;X!==null;){for(Z=Se=X;Se!==null;){switch(Q=Se,ve=Q.child,Q.tag){case 0:case 11:case 14:case 15:Si(4,Q,Q.return);break;case 1:Co(Q,Q.return);var je=Q.stateNode;if(typeof je.componentWillUnmount=="function"){a=Q,o=Q.return;try{n=a,je.props=n.memoizedProps,je.state=n.memoizedState,je.componentWillUnmount()}catch(Ne){Nt(a,o,Ne)}}break;case 5:Co(Q,Q.return);break;case 22:if(Q.memoizedState!==null){yf(Z);continue}}ve!==null?(ve.return=Q,Se=ve):yf(Z)}X=X.sibling}e:for(X=null,Z=t;;){if(Z.tag===5){if(X===null){X=Z;try{c=Z.stateNode,P?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(x=Z.stateNode,j=Z.memoizedProps.style,p=j!=null&&j.hasOwnProperty("display")?j.display:null,x.style.display=Tn("display",p))}catch(Ne){Nt(t,t.return,Ne)}}}else if(Z.tag===6){if(X===null)try{Z.stateNode.nodeValue=P?"":Z.memoizedProps}catch(Ne){Nt(t,t.return,Ne)}}else if((Z.tag!==22&&Z.tag!==23||Z.memoizedState===null||Z===t)&&Z.child!==null){Z.child.return=Z,Z=Z.child;continue}if(Z===t)break e;for(;Z.sibling===null;){if(Z.return===null||Z.return===t)break e;X===Z&&(X=null),Z=Z.return}X===Z&&(X=null),Z.sibling.return=Z.return,Z=Z.sibling}}break;case 19:hr(n,t),Tr(t),a&4&&hf(t);break;case 21:break;default:hr(n,t),Tr(t)}}function Tr(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(df(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(wt(c,""),a.flags&=-33);var u=pf(t);Hc(t,u,c);break;case 3:case 4:var p=a.stateNode.containerInfo,x=pf(t);Bc(t,x,p);break;default:throw Error(i(161))}}catch(j){Nt(t,t.return,j)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function ox(t,n,o){Se=t,gf(t)}function gf(t,n,o){for(var a=(t.mode&1)!==0;Se!==null;){var c=Se,u=c.child;if(c.tag===22&&a){var p=c.memoizedState!==null||Aa;if(!p){var x=c.alternate,j=x!==null&&x.memoizedState!==null||an;x=Aa;var P=an;if(Aa=p,(an=j)&&!P)for(Se=c;Se!==null;)p=Se,j=p.child,p.tag===22&&p.memoizedState!==null?bf(c):j!==null?(j.return=p,Se=j):bf(c);for(;u!==null;)Se=u,gf(u),u=u.sibling;Se=c,Aa=x,an=P}xf(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,Se=u):xf(t)}}function xf(t){for(;Se!==null;){var n=Se;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:an||Pa(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!an)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:pr(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&xp(n,u,a);break;case 3:var p=n.updateQueue;if(p!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}xp(n,p,o)}break;case 5:var x=n.stateNode;if(o===null&&n.flags&4){o=x;var j=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&o.focus();break;case"img":j.src&&(o.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var P=n.alternate;if(P!==null){var X=P.memoizedState;if(X!==null){var Z=X.dehydrated;Z!==null&&As(Z)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}an||n.flags&512&&Dc(n)}catch(Q){Nt(n,n.return,Q)}}if(n===t){Se=null;break}if(o=n.sibling,o!==null){o.return=n.return,Se=o;break}Se=n.return}}function yf(t){for(;Se!==null;){var n=Se;if(n===t){Se=null;break}var o=n.sibling;if(o!==null){o.return=n.return,Se=o;break}Se=n.return}}function bf(t){for(;Se!==null;){var n=Se;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{Pa(4,n)}catch(j){Nt(n,o,j)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(j){Nt(n,c,j)}}var u=n.return;try{Dc(n)}catch(j){Nt(n,u,j)}break;case 5:var p=n.return;try{Dc(n)}catch(j){Nt(n,p,j)}}}catch(j){Nt(n,n.return,j)}if(n===t){Se=null;break}var x=n.sibling;if(x!==null){x.return=n.return,Se=x;break}Se=n.return}}var ix=Math.ceil,Ma=le.ReactCurrentDispatcher,Uc=le.ReactCurrentOwner,Xn=le.ReactCurrentBatchConfig,Ke=0,qt=null,Pt=null,Zt=0,On=0,$o=us(0),Bt=0,ji=null,Us=0,za=0,Wc=0,ki=null,$n=null,Vc=0,Io=1/0,Yr=null,La=!1,Gc=null,gs=null,Oa=!1,xs=null,Fa=0,Ni=0,qc=null,Da=-1,Ba=0;function yn(){return(Ke&6)!==0?st():Da!==-1?Da:Da=st()}function ys(t){return(t.mode&1)===0?1:(Ke&2)!==0&&Zt!==0?Zt&-Zt:Ug.transition!==null?(Ba===0&&(Ba=Ae()),Ba):(t=Le,t!==0||(t=window.event,t=t===void 0?16:ni(t.type)),t)}function mr(t,n,o,a){if(50<Ni)throw Ni=0,qc=null,Error(i(185));Ct(t,o,a),((Ke&2)===0||t!==qt)&&(t===qt&&((Ke&2)===0&&(za|=o),Bt===4&&bs(t,Zt)),In(t,a),o===1&&Ke===0&&(n.mode&1)===0&&(Io=st()+500,ma&&ps()))}function In(t,n){var o=t.callbackNode;U(t,n);var a=Ft(t,t===qt?Zt:0);if(a===0)o!==null&&jn(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&jn(o),n===1)t.tag===0?Hg(wf.bind(null,t)):op(wf.bind(null,t)),Og(function(){(Ke&6)===0&&ps()}),o=null;else{switch(Ye(a)){case 1:o=kn;break;case 4:o=Vn;break;case 16:o=ss;break;case 536870912:o=et;break;default:o=ss}o=$f(o,vf.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function vf(t,n){if(Da=-1,Ba=0,(Ke&6)!==0)throw Error(i(327));var o=t.callbackNode;if(Ro()&&t.callbackNode!==o)return null;var a=Ft(t,t===qt?Zt:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=Ha(t,a);else{n=a;var c=Ke;Ke|=2;var u=jf();(qt!==t||Zt!==n)&&(Yr=null,Io=st()+500,Vs(t,n));do try{cx();break}catch(x){Sf(t,x)}while(!0);dc(),Ma.current=u,Ke=c,Pt!==null?n=0:(qt=null,Zt=0,n=Bt)}if(n!==0){if(n===2&&(c=ge(t),c!==0&&(a=c,n=Yc(t,c))),n===1)throw o=ji,Vs(t,0),bs(t,a),In(t,st()),o;if(n===6)bs(t,a);else{if(c=t.current.alternate,(a&30)===0&&!ax(c)&&(n=Ha(t,a),n===2&&(u=ge(t),u!==0&&(a=u,n=Yc(t,u))),n===1))throw o=ji,Vs(t,0),bs(t,a),In(t,st()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:Gs(t,$n,Yr);break;case 3:if(bs(t,a),(a&130023424)===a&&(n=Vc+500-st(),10<n)){if(Ft(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){yn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=ec(Gs.bind(null,t,$n,Yr),n);break}Gs(t,$n,Yr);break;case 4:if(bs(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var p=31-jt(a);u=1<<p,p=n[p],p>c&&(c=p),a&=~u}if(a=c,a=st()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*ix(a/1960))-a,10<a){t.timeoutHandle=ec(Gs.bind(null,t,$n,Yr),a);break}Gs(t,$n,Yr);break;case 5:Gs(t,$n,Yr);break;default:throw Error(i(329))}}}return In(t,st()),t.callbackNode===o?vf.bind(null,t):null}function Yc(t,n){var o=ki;return t.current.memoizedState.isDehydrated&&(Vs(t,n).flags|=256),t=Ha(t,n),t!==2&&(n=$n,$n=o,n!==null&&Kc(n)),t}function Kc(t){$n===null?$n=t:$n.push.apply($n,t)}function ax(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],u=c.getSnapshot;c=c.value;try{if(!ur(u(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function bs(t,n){for(n&=~Wc,n&=~za,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-jt(n),a=1<<o;t[o]=-1,n&=~a}}function wf(t){if((Ke&6)!==0)throw Error(i(327));Ro();var n=Ft(t,0);if((n&1)===0)return In(t,st()),null;var o=Ha(t,n);if(t.tag!==0&&o===2){var a=ge(t);a!==0&&(n=a,o=Yc(t,a))}if(o===1)throw o=ji,Vs(t,0),bs(t,n),In(t,st()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,Gs(t,$n,Yr),In(t,st()),null}function Qc(t,n){var o=Ke;Ke|=1;try{return t(n)}finally{Ke=o,Ke===0&&(Io=st()+500,ma&&ps())}}function Ws(t){xs!==null&&xs.tag===0&&(Ke&6)===0&&Ro();var n=Ke;Ke|=1;var o=Xn.transition,a=Le;try{if(Xn.transition=null,Le=1,t)return t()}finally{Le=a,Xn.transition=o,Ke=n,(Ke&6)===0&&ps()}}function Xc(){On=$o.current,pt($o)}function Vs(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Lg(o)),Pt!==null)for(o=Pt.return;o!==null;){var a=o;switch(ic(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&fa();break;case 3:Eo(),pt(En),pt(rn),bc();break;case 5:xc(a);break;case 4:Eo();break;case 13:pt(xt);break;case 19:pt(xt);break;case 10:pc(a.type._context);break;case 22:case 23:Xc()}o=o.return}if(qt=t,Pt=t=vs(t.current,null),Zt=On=n,Bt=0,ji=null,Wc=za=Us=0,$n=ki=null,Ds!==null){for(n=0;n<Ds.length;n++)if(o=Ds[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,u=o.pending;if(u!==null){var p=u.next;u.next=c,a.next=p}o.pending=a}Ds=null}return t}function Sf(t,n){do{var o=Pt;try{if(dc(),Na.current=$a,Ea){for(var a=yt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}Ea=!1}if(Hs=0,Gt=Dt=yt=null,xi=!1,yi=0,Uc.current=null,o===null||o.return===null){Bt=1,ji=n,Pt=null;break}e:{var u=t,p=o.return,x=o,j=n;if(n=Zt,x.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var P=j,X=x,Z=X.tag;if((X.mode&1)===0&&(Z===0||Z===11||Z===15)){var Q=X.alternate;Q?(X.updateQueue=Q.updateQueue,X.memoizedState=Q.memoizedState,X.lanes=Q.lanes):(X.updateQueue=null,X.memoizedState=null)}var ve=Gp(p);if(ve!==null){ve.flags&=-257,qp(ve,p,x,u,n),ve.mode&1&&Vp(u,P,n),n=ve,j=P;var je=n.updateQueue;if(je===null){var Ne=new Set;Ne.add(j),n.updateQueue=Ne}else je.add(j);break e}else{if((n&1)===0){Vp(u,P,n),Jc();break e}j=Error(i(426))}}else if(gt&&x.mode&1){var $t=Gp(p);if($t!==null){($t.flags&65536)===0&&($t.flags|=256),qp($t,p,x,u,n),cc(_o(j,x));break e}}u=j=_o(j,x),Bt!==4&&(Bt=2),ki===null?ki=[u]:ki.push(u),u=p;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var $=Up(u,j,n);gp(u,$);break e;case 1:x=j;var k=u.type,T=u.stateNode;if((u.flags&128)===0&&(typeof k.getDerivedStateFromError=="function"||T!==null&&typeof T.componentDidCatch=="function"&&(gs===null||!gs.has(T)))){u.flags|=65536,n&=-n,u.lanes|=n;var se=Wp(u,x,n);gp(u,se);break e}}u=u.return}while(u!==null)}Nf(o)}catch(Ee){n=Ee,Pt===o&&o!==null&&(Pt=o=o.return);continue}break}while(!0)}function jf(){var t=Ma.current;return Ma.current=$a,t===null?$a:t}function Jc(){(Bt===0||Bt===3||Bt===2)&&(Bt=4),qt===null||(Us&268435455)===0&&(za&268435455)===0||bs(qt,Zt)}function Ha(t,n){var o=Ke;Ke|=2;var a=jf();(qt!==t||Zt!==n)&&(Yr=null,Vs(t,n));do try{lx();break}catch(c){Sf(t,c)}while(!0);if(dc(),Ke=o,Ma.current=a,Pt!==null)throw Error(i(261));return qt=null,Zt=0,Bt}function lx(){for(;Pt!==null;)kf(Pt)}function cx(){for(;Pt!==null&&!ro();)kf(Pt)}function kf(t){var n=Cf(t.alternate,t,On);t.memoizedProps=t.pendingProps,n===null?Nf(t):Pt=n,Uc.current=null}function Nf(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=tx(o,n,On),o!==null){Pt=o;return}}else{if(o=nx(o,n),o!==null){o.flags&=32767,Pt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Bt=6,Pt=null;return}}if(n=n.sibling,n!==null){Pt=n;return}Pt=n=t}while(n!==null);Bt===0&&(Bt=5)}function Gs(t,n,o){var a=Le,c=Xn.transition;try{Xn.transition=null,Le=1,ux(t,n,o,a)}finally{Xn.transition=c,Le=a}return null}function ux(t,n,o,a){do Ro();while(xs!==null);if((Ke&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=o.lanes|o.childLanes;if(nn(t,u),t===qt&&(Pt=qt=null,Zt=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Oa||(Oa=!0,$f(ss,function(){return Ro(),null})),u=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||u){u=Xn.transition,Xn.transition=null;var p=Le;Le=1;var x=Ke;Ke|=4,Uc.current=null,sx(t,o),mf(o,t),Ig(Jl),io=!!Xl,Jl=Xl=null,t.current=o,ox(o),jr(),Ke=x,Le=p,Xn.transition=u}else t.current=o;if(Oa&&(Oa=!1,xs=t,Fa=c),u=t.pendingLanes,u===0&&(gs=null),Te(o.stateNode),In(t,st()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(La)throw La=!1,t=Gc,Gc=null,t;return(Fa&1)!==0&&t.tag!==0&&Ro(),u=t.pendingLanes,(u&1)!==0?t===qc?Ni++:(Ni=0,qc=t):Ni=0,ps(),null}function Ro(){if(xs!==null){var t=Ye(Fa),n=Xn.transition,o=Le;try{if(Xn.transition=null,Le=16>t?16:t,xs===null)var a=!1;else{if(t=xs,xs=null,Fa=0,(Ke&6)!==0)throw Error(i(331));var c=Ke;for(Ke|=4,Se=t.current;Se!==null;){var u=Se,p=u.child;if((Se.flags&16)!==0){var x=u.deletions;if(x!==null){for(var j=0;j<x.length;j++){var P=x[j];for(Se=P;Se!==null;){var X=Se;switch(X.tag){case 0:case 11:case 15:Si(8,X,u)}var Z=X.child;if(Z!==null)Z.return=X,Se=Z;else for(;Se!==null;){X=Se;var Q=X.sibling,ve=X.return;if(uf(X),X===P){Se=null;break}if(Q!==null){Q.return=ve,Se=Q;break}Se=ve}}}var je=u.alternate;if(je!==null){var Ne=je.child;if(Ne!==null){je.child=null;do{var $t=Ne.sibling;Ne.sibling=null,Ne=$t}while(Ne!==null)}}Se=u}}if((u.subtreeFlags&2064)!==0&&p!==null)p.return=u,Se=p;else e:for(;Se!==null;){if(u=Se,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Si(9,u,u.return)}var $=u.sibling;if($!==null){$.return=u.return,Se=$;break e}Se=u.return}}var k=t.current;for(Se=k;Se!==null;){p=Se;var T=p.child;if((p.subtreeFlags&2064)!==0&&T!==null)T.return=p,Se=T;else e:for(p=k;Se!==null;){if(x=Se,(x.flags&2048)!==0)try{switch(x.tag){case 0:case 11:case 15:Pa(9,x)}}catch(Ee){Nt(x,x.return,Ee)}if(x===p){Se=null;break e}var se=x.sibling;if(se!==null){se.return=x.return,Se=se;break e}Se=x.return}}if(Ke=c,ps(),fn&&typeof fn.onPostCommitFiberRoot=="function")try{fn.onPostCommitFiberRoot(_t,t)}catch{}a=!0}return a}finally{Le=o,Xn.transition=n}}return!1}function Ef(t,n,o){n=_o(o,n),n=Up(t,n,1),t=hs(t,n,1),n=yn(),t!==null&&(Ct(t,1,n),In(t,n))}function Nt(t,n,o){if(t.tag===3)Ef(t,t,o);else for(;n!==null;){if(n.tag===3){Ef(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(gs===null||!gs.has(a))){t=_o(o,t),t=Wp(n,t,1),n=hs(n,t,1),t=yn(),n!==null&&(Ct(n,1,t),In(n,t));break}}n=n.return}}function dx(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=yn(),t.pingedLanes|=t.suspendedLanes&o,qt===t&&(Zt&o)===o&&(Bt===4||Bt===3&&(Zt&130023424)===Zt&&500>st()-Vc?Vs(t,0):Wc|=o),In(t,n)}function _f(t,n){n===0&&((t.mode&1)===0?n=1:(n=Nr,Nr<<=1,(Nr&130023424)===0&&(Nr=4194304)));var o=yn();t=Vr(t,n),t!==null&&(Ct(t,n,o),In(t,o))}function px(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),_f(t,o)}function fx(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),_f(t,o)}var Cf;Cf=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||En.current)Cn=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return Cn=!1,ex(t,n,o);Cn=(t.flags&131072)!==0}else Cn=!1,gt&&(n.flags&1048576)!==0&&ip(n,xa,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Ta(t,n),t=n.pendingProps;var c=bo(n,rn.current);No(n,o),c=Sc(null,n,a,t,c,o);var u=jc();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,_n(a)?(u=!0,ha(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,mc(n),c.updater=Ia,n.stateNode=c,c._reactInternals=n,$c(n,a,t,o),n=Ac(null,n,a,!0,u,o)):(n.tag=0,gt&&u&&oc(n),xn(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(Ta(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=mx(a),t=pr(a,t),c){case 0:n=Tc(null,n,a,t,o);break e;case 1:n=Zp(null,n,a,t,o);break e;case 11:n=Yp(null,n,a,t,o);break e;case 14:n=Kp(null,n,a,pr(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:pr(a,c),Tc(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:pr(a,c),Zp(t,n,a,c,o);case 3:e:{if(ef(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,mp(t,n),ja(n,a,null,o);var p=n.memoizedState;if(a=p.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:p.cache,pendingSuspenseBoundaries:p.pendingSuspenseBoundaries,transitions:p.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=_o(Error(i(423)),n),n=tf(t,n,a,o,c);break e}else if(a!==c){c=_o(Error(i(424)),n),n=tf(t,n,a,o,c);break e}else for(Ln=cs(n.stateNode.containerInfo.firstChild),zn=n,gt=!0,dr=null,o=fp(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(So(),a===c){n=qr(t,n,o);break e}xn(t,n,a,o)}n=n.child}return n;case 5:return yp(n),t===null&&lc(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,p=c.children,Zl(a,c)?p=null:u!==null&&Zl(a,u)&&(n.flags|=32),Jp(t,n),xn(t,n,p,o),n.child;case 6:return t===null&&lc(n),null;case 13:return nf(t,n,o);case 4:return gc(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=jo(n,null,a,o):xn(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:pr(a,c),Yp(t,n,a,c,o);case 7:return xn(t,n,n.pendingProps,o),n.child;case 8:return xn(t,n,n.pendingProps.children,o),n.child;case 12:return xn(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,p=c.value,ct(va,a._currentValue),a._currentValue=p,u!==null)if(ur(u.value,p)){if(u.children===c.children&&!En.current){n=qr(t,n,o);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var x=u.dependencies;if(x!==null){p=u.child;for(var j=x.firstContext;j!==null;){if(j.context===a){if(u.tag===1){j=Gr(-1,o&-o),j.tag=2;var P=u.updateQueue;if(P!==null){P=P.shared;var X=P.pending;X===null?j.next=j:(j.next=X.next,X.next=j),P.pending=j}}u.lanes|=o,j=u.alternate,j!==null&&(j.lanes|=o),fc(u.return,o,n),x.lanes|=o;break}j=j.next}}else if(u.tag===10)p=u.type===n.type?null:u.child;else if(u.tag===18){if(p=u.return,p===null)throw Error(i(341));p.lanes|=o,x=p.alternate,x!==null&&(x.lanes|=o),fc(p,o,n),p=u.sibling}else p=u.child;if(p!==null)p.return=u;else for(p=u;p!==null;){if(p===n){p=null;break}if(u=p.sibling,u!==null){u.return=p.return,p=u;break}p=p.return}u=p}xn(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,No(n,o),c=Kn(c),a=a(c),n.flags|=1,xn(t,n,a,o),n.child;case 14:return a=n.type,c=pr(a,n.pendingProps),c=pr(a.type,c),Kp(t,n,a,c,o);case 15:return Qp(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:pr(a,c),Ta(t,n),n.tag=1,_n(a)?(t=!0,ha(n)):t=!1,No(n,o),Bp(n,a,c),$c(n,a,c,o),Ac(null,n,a,!0,t,o);case 19:return sf(t,n,o);case 22:return Xp(t,n,o)}throw Error(i(156,n.tag))};function $f(t,n){return $s(t,n)}function hx(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(t,n,o,a){return new hx(t,n,o,a)}function Zc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function mx(t){if(typeof t=="function")return Zc(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ye)return 11;if(t===Pe)return 14}return 2}function vs(t,n){var o=t.alternate;return o===null?(o=Jn(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function Ua(t,n,o,a,c,u){var p=2;if(a=t,typeof t=="function")Zc(t)&&(p=1);else if(typeof t=="string")p=5;else e:switch(t){case ne:return qs(o.children,c,u,n);case ie:p=8,c|=8;break;case g:return t=Jn(12,o,n,c|2),t.elementType=g,t.lanes=u,t;case G:return t=Jn(13,o,n,c),t.elementType=G,t.lanes=u,t;case ae:return t=Jn(19,o,n,c),t.elementType=ae,t.lanes=u,t;case ke:return Wa(o,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case xe:p=10;break e;case Ce:p=9;break e;case ye:p=11;break e;case Pe:p=14;break e;case _e:p=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=Jn(p,o,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function qs(t,n,o,a){return t=Jn(7,t,a,n),t.lanes=o,t}function Wa(t,n,o,a){return t=Jn(22,t,a,n),t.elementType=ke,t.lanes=o,t.stateNode={isHidden:!1},t}function eu(t,n,o){return t=Jn(6,t,null,n),t.lanes=o,t}function tu(t,n,o){return n=Jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function gx(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ge(0),this.expirationTimes=Ge(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ge(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function nu(t,n,o,a,c,u,p,x,j){return t=new gx(t,n,o,x,j),n===1?(n=1,u===!0&&(n|=8)):n=0,u=Jn(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},mc(u),t}function xx(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:pe,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function If(t){if(!t)return ds;t=t._reactInternals;e:{if(tn(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(_n(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(_n(o))return rp(t,o,n)}return n}function Rf(t,n,o,a,c,u,p,x,j){return t=nu(o,a,!0,t,c,u,p,x,j),t.context=If(null),o=t.current,a=yn(),c=ys(o),u=Gr(a,c),u.callback=n??null,hs(o,u,c),t.current.lanes=c,Ct(t,c,a),In(t,a),t}function Va(t,n,o,a){var c=n.current,u=yn(),p=ys(c);return o=If(o),n.context===null?n.context=o:n.pendingContext=o,n=Gr(u,p),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=hs(c,n,p),t!==null&&(mr(t,c,p,u),Sa(t,c,p)),p}function Ga(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Tf(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function ru(t,n){Tf(t,n),(t=t.alternate)&&Tf(t,n)}function yx(){return null}var Af=typeof reportError=="function"?reportError:function(t){console.error(t)};function su(t){this._internalRoot=t}qa.prototype.render=su.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));Va(t,n,null,null)},qa.prototype.unmount=su.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Ws(function(){Va(null,t,null,null)}),n[Br]=null}};function qa(t){this._internalRoot=t}qa.prototype.unstable_scheduleHydration=function(t){if(t){var n=At();t={blockedOn:null,target:t,priority:n};for(var o=0;o<Nn.length&&n!==0&&n<Nn[o].priority;o++);Nn.splice(o,0,t),o===0&&ti(t)}};function ou(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ya(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Pf(){}function bx(t,n,o,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var P=Ga(p);u.call(P)}}var p=Rf(n,a,t,0,null,!1,!1,"",Pf);return t._reactRootContainer=p,t[Br]=p.current,ci(t.nodeType===8?t.parentNode:t),Ws(),p}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var x=a;a=function(){var P=Ga(j);x.call(P)}}var j=nu(t,0,!1,null,null,!1,!1,"",Pf);return t._reactRootContainer=j,t[Br]=j.current,ci(t.nodeType===8?t.parentNode:t),Ws(function(){Va(n,j,o,a)}),j}function Ka(t,n,o,a,c){var u=o._reactRootContainer;if(u){var p=u;if(typeof c=="function"){var x=c;c=function(){var j=Ga(p);x.call(j)}}Va(n,p,t,c)}else p=bx(o,n,t,c,a);return Ga(p)}Xt=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=Wt(n.pendingLanes);o!==0&&(Vt(n,o|1),In(n,st()),(Ke&6)===0&&(Io=st()+500,ps()))}break;case 13:Ws(function(){var a=Vr(t,1);if(a!==null){var c=yn();mr(a,t,1,c)}}),ru(t,1)}},Tt=function(t){if(t.tag===13){var n=Vr(t,134217728);if(n!==null){var o=yn();mr(n,t,134217728,o)}ru(t,134217728)}},kt=function(t){if(t.tag===13){var n=ys(t),o=Vr(t,n);if(o!==null){var a=yn();mr(o,t,n,a)}ru(t,n)}},At=function(){return Le},Er=function(t,n){var o=Le;try{return Le=t,n()}finally{Le=o}},q=function(t,n,o){switch(n){case"input":if(nr(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=pa(a);if(!c)throw Error(i(90));Ie(a),nr(a,c)}}}break;case"textarea":vt(t,o);break;case"select":n=o.value,n!=null&&It(t,!!o.multiple,n,!1)}},it=Qc,at=Ws;var vx={usingClientEntryPoint:!1,Events:[pi,xo,pa,ir,un,Qc]},Ei={findFiberByHostInstance:zs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wx={bundleType:Ei.bundleType,version:Ei.version,rendererPackageName:Ei.rendererPackageName,rendererConfig:Ei.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:le.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Lr(t),t===null?null:t.stateNode},findFiberByHostInstance:Ei.findFiberByHostInstance||yx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qa.isDisabled&&Qa.supportsFiber)try{_t=Qa.inject(wx),fn=Qa}catch{}}return Rn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vx,Rn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ou(n))throw Error(i(200));return xx(t,n,null,o)},Rn.createRoot=function(t,n){if(!ou(t))throw Error(i(299));var o=!1,a="",c=Af;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=nu(t,1,!1,null,null,o,!1,a,c),t[Br]=n.current,ci(t.nodeType===8?t.parentNode:t),new su(n)},Rn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=Lr(n),t=t===null?null:t.stateNode,t},Rn.flushSync=function(t){return Ws(t)},Rn.hydrate=function(t,n,o){if(!Ya(n))throw Error(i(200));return Ka(null,t,n,!0,o)},Rn.hydrateRoot=function(t,n,o){if(!ou(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,u="",p=Af;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(u=o.identifierPrefix),o.onRecoverableError!==void 0&&(p=o.onRecoverableError)),n=Rf(n,null,t,1,o??null,c,!1,u,p),t[Br]=n.current,ci(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new qa(n)},Rn.render=function(t,n,o){if(!Ya(n))throw Error(i(200));return Ka(null,t,n,!1,o)},Rn.unmountComponentAtNode=function(t){if(!Ya(t))throw Error(i(40));return t._reactRootContainer?(Ws(function(){Ka(null,null,t,!1,function(){t._reactRootContainer=null,t[Br]=null})}),!0):!1},Rn.unstable_batchedUpdates=Qc,Rn.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!Ya(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return Ka(t,n,o,!1,a)},Rn.version="18.3.1-next-f1338f8080-20240426",Rn}var Hf;function Ix(){if(Hf)return lu.exports;Hf=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(s){console.error(s)}}return e(),lu.exports=$x(),lu.exports}var Uf;function Rx(){if(Uf)return Xa;Uf=1;var e=Ix();return Xa.createRoot=e.createRoot,Xa.hydrateRoot=e.hydrateRoot,Xa}var Tx=Rx();const Ax="modulepreload",Px=function(e){return"/"+e},Wf={},to=function(s,i,l){let d=Promise.resolve();if(i&&i.length>0){let h=function(F){return Promise.all(F.map(A=>Promise.resolve(A).then(B=>({status:"fulfilled",value:B}),B=>({status:"rejected",reason:B}))))};document.getElementsByTagName("link");const y=document.querySelector("meta[property=csp-nonce]"),b=(y==null?void 0:y.nonce)||(y==null?void 0:y.getAttribute("nonce"));d=h(i.map(F=>{if(F=Px(F),F in Wf)return;Wf[F]=!0;const A=F.endsWith(".css"),B=A?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${F}"]${B}`))return;const z=document.createElement("link");if(z.rel=A?"stylesheet":Ax,A||(z.as="script"),z.crossOrigin="",z.href=F,b&&z.setAttribute("nonce",b),document.head.appendChild(z),A)return new Promise((J,te)=>{z.addEventListener("load",J),z.addEventListener("error",()=>te(new Error(`Unable to preload CSS for ${F}`)))})}))}function f(h){const y=new Event("vite:preloadError",{cancelable:!0});if(y.payload=h,window.dispatchEvent(y),!y.defaultPrevented)throw h}return d.then(h=>{for(const y of h||[])y.status==="rejected"&&f(y.reason);return s().catch(f)})};var ft="-ms-",Gi="-moz-",Je="-webkit-",Jh="comm",Rl="rule",od="decl",Mx="@import",zx="@namespace",Zh="@keyframes",Lx="@layer",em=Math.abs,id=String.fromCharCode,Du=Object.assign;function Ox(e,s){return Ht(e,0)^45?(((s<<2^Ht(e,0))<<2^Ht(e,1))<<2^Ht(e,2))<<2^Ht(e,3):0}function tm(e){return e.trim()}function Zr(e,s){return(e=s.exec(e))?e[0]:e}function Ue(e,s,i){return e.replace(s,i)}function cl(e,s,i){return e.indexOf(s,i)}function Ht(e,s){return e.charCodeAt(s)|0}function Zs(e,s,i){return e.slice(s,i)}function xr(e){return e.length}function nm(e){return e.length}function Di(e,s){return s.push(e),e}function Fx(e,s){return e.map(s).join("")}function Vf(e,s){return e.filter(function(i){return!Zr(i,s)})}var Tl=1,Go=1,rm=0,tr=0,Mt=0,Ko="";function Al(e,s,i,l,d,f,h,y){return{value:e,root:s,parent:i,type:l,props:d,children:f,line:Tl,column:Go,length:h,return:"",siblings:y}}function Ss(e,s){return Du(Al("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},s)}function To(e){for(;e.root;)e=Ss(e.root,{children:[e]});Di(e,e.siblings)}function Dx(){return Mt}function Bx(){return Mt=tr>0?Ht(Ko,--tr):0,Go--,Mt===10&&(Go=1,Tl--),Mt}function vr(){return Mt=tr<rm?Ht(Ko,tr++):0,Go++,Mt===10&&(Go=1,Tl++),Mt}function ks(){return Ht(Ko,tr)}function ul(){return tr}function Pl(e,s){return Zs(Ko,e,s)}function Ki(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Hx(e){return Tl=Go=1,rm=xr(Ko=e),tr=0,[]}function Ux(e){return Ko="",e}function du(e){return tm(Pl(tr-1,Bu(e===91?e+2:e===40?e+1:e)))}function Wx(e){for(;(Mt=ks())&&Mt<33;)vr();return Ki(e)>2||Ki(Mt)>3?"":" "}function Vx(e,s){for(;--s&&vr()&&!(Mt<48||Mt>102||Mt>57&&Mt<65||Mt>70&&Mt<97););return Pl(e,ul()+(s<6&&ks()==32&&vr()==32))}function Bu(e){for(;vr();)switch(Mt){case e:return tr;case 34:case 39:e!==34&&e!==39&&Bu(Mt);break;case 40:e===41&&Bu(e);break;case 92:vr();break}return tr}function Gx(e,s){for(;vr()&&e+Mt!==57;)if(e+Mt===84&&ks()===47)break;return"/*"+Pl(s,tr-1)+"*"+id(e===47?e:vr())}function qx(e){for(;!Ki(ks());)vr();return Pl(e,tr)}function Yx(e){return Ux(dl("",null,null,null,[""],e=Hx(e),0,[0],e))}function dl(e,s,i,l,d,f,h,y,b){for(var F=0,A=0,B=h,z=0,J=0,te=0,re=1,O=1,W=1,E=0,I="",le=d,Y=f,pe=l,ne=I;O;)switch(te=E,E=vr()){case 40:if(te!=108&&Ht(ne,B-1)==58){cl(ne+=Ue(du(E),"&","&\f"),"&\f",em(F?y[F-1]:0))!=-1&&(W=-1);break}case 34:case 39:case 91:ne+=du(E);break;case 9:case 10:case 13:case 32:ne+=Wx(te);break;case 92:ne+=Vx(ul()-1,7);continue;case 47:switch(ks()){case 42:case 47:Di(Kx(Gx(vr(),ul()),s,i,b),b),(Ki(te||1)==5||Ki(ks()||1)==5)&&xr(ne)&&Zs(ne,-1,void 0)!==" "&&(ne+=" ");break;default:ne+="/"}break;case 123*re:y[F++]=xr(ne)*W;case 125*re:case 59:case 0:switch(E){case 0:case 125:O=0;case 59+A:W==-1&&(ne=Ue(ne,/\f/g,"")),J>0&&(xr(ne)-B||re===0&&te===47)&&Di(J>32?qf(ne+";",l,i,B-1,b):qf(Ue(ne," ","")+";",l,i,B-2,b),b);break;case 59:ne+=";";default:if(Di(pe=Gf(ne,s,i,F,A,d,y,I,le=[],Y=[],B,f),f),E===123)if(A===0)dl(ne,s,pe,pe,le,f,B,y,Y);else{switch(z){case 99:if(Ht(ne,3)===110)break;case 108:if(Ht(ne,2)===97)break;default:A=0;case 100:case 109:case 115:}A?dl(e,pe,pe,l&&Di(Gf(e,pe,pe,0,0,d,y,I,d,le=[],B,Y),Y),d,Y,B,y,l?le:Y):dl(ne,pe,pe,pe,[""],Y,0,y,Y)}}F=A=J=0,re=W=1,I=ne="",B=h;break;case 58:B=1+xr(ne),J=te;default:if(re<1){if(E==123)--re;else if(E==125&&re++==0&&Bx()==125)continue}switch(ne+=id(E),E*re){case 38:W=A>0?1:(ne+="\f",-1);break;case 44:y[F++]=(xr(ne)-1)*W,W=1;break;case 64:ks()===45&&(ne+=du(vr())),z=ks(),A=B=xr(I=ne+=qx(ul())),E++;break;case 45:te===45&&xr(ne)==2&&(re=0)}}return f}function Gf(e,s,i,l,d,f,h,y,b,F,A,B){for(var z=d-1,J=d===0?f:[""],te=nm(J),re=0,O=0,W=0;re<l;++re)for(var E=0,I=Zs(e,z+1,z=em(O=h[re])),le=e;E<te;++E)(le=tm(O>0?J[E]+" "+I:Ue(I,/&\f/g,J[E])))&&(b[W++]=le);return Al(e,s,i,d===0?Rl:y,b,F,A,B)}function Kx(e,s,i,l){return Al(e,s,i,Jh,id(Dx()),Zs(e,2,-2),0,l)}function qf(e,s,i,l,d){return Al(e,s,i,od,Zs(e,0,l),Zs(e,l+1,-1),l,d)}function sm(e,s,i){switch(Ox(e,s)){case 5103:return Je+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Je+e+e;case 4855:return Je+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return Gi+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Je+e+Gi+e+ft+e+e;case 5936:switch(Ht(e,s+11)){case 114:return Je+e+ft+Ue(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Je+e+ft+Ue(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Je+e+ft+Ue(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return Je+e+ft+e+e;case 6165:return Je+e+ft+"flex-"+e+e;case 5187:return Je+e+Ue(e,/(\w+).+(:[^]+)/,Je+"box-$1$2"+ft+"flex-$1$2")+e;case 5443:return Je+e+ft+"flex-item-"+Ue(e,/flex-|-self/g,"")+(Zr(e,/flex-|baseline/)?"":ft+"grid-row-"+Ue(e,/flex-|-self/g,""))+e;case 4675:return Je+e+ft+"flex-line-pack"+Ue(e,/align-content|flex-|-self/g,"")+e;case 5548:return Je+e+ft+Ue(e,"shrink","negative")+e;case 5292:return Je+e+ft+Ue(e,"basis","preferred-size")+e;case 6060:return Je+"box-"+Ue(e,"-grow","")+Je+e+ft+Ue(e,"grow","positive")+e;case 4554:return Je+Ue(e,/([^-])(transform)/g,"$1"+Je+"$2")+e;case 6187:return Ue(Ue(Ue(e,/(zoom-|grab)/,Je+"$1"),/(image-set)/,Je+"$1"),e,"")+e;case 5495:case 3959:return Ue(e,/(image-set\([^]*)/,Je+"$1$`$1");case 4968:return Ue(Ue(e,/(.+:)(flex-)?(.*)/,Je+"box-pack:$3"+ft+"flex-pack:$3"),/space-between/,"justify")+Je+e+e;case 4200:if(!Zr(e,/flex-|baseline/))return ft+"grid-column-align"+Zs(e,s)+e;break;case 2592:case 3360:return ft+Ue(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return s=d,Zr(l.props,/grid-\w+-end/)})?~cl(e+(i=i[s].value),"span",0)?e:ft+Ue(e,"-start","")+e+ft+"grid-row-span:"+(~cl(i,"span",0)?Zr(i,/\d+/):+Zr(i,/\d+/)-+Zr(e,/\d+/))+";":ft+Ue(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return Zr(l.props,/grid-\w+-start/)})?e:ft+Ue(Ue(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Ue(e,/(.+)-inline(.+)/,Je+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(xr(e)-1-s>6)switch(Ht(e,s+1)){case 109:if(Ht(e,s+4)!==45)break;case 102:return Ue(e,/(.+:)(.+)-([^]+)/,"$1"+Je+"$2-$3$1"+Gi+(Ht(e,s+3)==108?"$3":"$2-$3"))+e;case 115:return~cl(e,"stretch",0)?sm(Ue(e,"stretch","fill-available"),s,i)+e:e}break;case 5152:case 5920:return Ue(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,f,h,y,b,F){return ft+d+":"+f+F+(h?ft+d+"-span:"+(y?b:+b-+f)+F:"")+e});case 4949:if(Ht(e,s+6)===121)return Ue(e,":",":"+Je)+e;break;case 6444:switch(Ht(e,Ht(e,14)===45?18:11)){case 120:return Ue(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Je+(Ht(e,14)===45?"inline-":"")+"box$3$1"+Je+"$2$3$1"+ft+"$2box$3")+e;case 100:return Ue(e,":",":"+ft)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ue(e,"scroll-","scroll-snap-")+e}return e}function kl(e,s){for(var i="",l=0;l<e.length;l++)i+=s(e[l],l,e,s)||"";return i}function Qx(e,s,i,l){switch(e.type){case Lx:if(e.children.length)break;case Mx:case zx:case od:return e.return=e.return||e.value;case Jh:return"";case Zh:return e.return=e.value+"{"+kl(e.children,l)+"}";case Rl:if(!xr(e.value=e.props.join(",")))return""}return xr(i=kl(e.children,l))?e.return=e.value+"{"+i+"}":""}function Xx(e){var s=nm(e);return function(i,l,d,f){for(var h="",y=0;y<s;y++)h+=e[y](i,l,d,f)||"";return h}}function Jx(e){return function(s){s.root||(s=s.return)&&e(s)}}function Zx(e,s,i,l){if(e.length>-1&&!e.return)switch(e.type){case od:e.return=sm(e.value,e.length,i);return;case Zh:return kl([Ss(e,{value:Ue(e.value,"@","@"+Je)})],l);case Rl:if(e.length)return Fx(i=e.props,function(d){switch(Zr(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":To(Ss(e,{props:[Ue(d,/:(read-\w+)/,":"+Gi+"$1")]})),To(Ss(e,{props:[d]})),Du(e,{props:Vf(i,l)});break;case"::placeholder":To(Ss(e,{props:[Ue(d,/:(plac\w+)/,":"+Je+"input-$1")]})),To(Ss(e,{props:[Ue(d,/:(plac\w+)/,":"+Gi+"$1")]})),To(Ss(e,{props:[Ue(d,/:(plac\w+)/,ft+"input-$1")]})),To(Ss(e,{props:[d]})),Du(e,{props:Vf(i,l)});break}return""})}}var Uo={};function ts(e,...s){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${s.length>0?` Args: ${s.join(", ")}`:""}`)}var pu,fu;const qo=typeof process<"u"&&Uo!==void 0&&(Uo.REACT_APP_SC_ATTR||Uo.SC_ATTR)||"data-styled",om="active",im="data-styled-version",Ml="6.6.0",ad=`/*!sc*/
`,qi=typeof window<"u"&&typeof document<"u";if(!Kt.createContext)throw ts(19);function Yf(e){if(typeof process<"u"&&Uo!==void 0){const s=Uo[e];if(s!==void 0&&s!=="")return s!=="false"}}const e0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(fu=(pu=Yf("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&pu!==void 0?pu:Yf("SC_DISABLE_SPEEDY"))!==null&&fu!==void 0?fu:typeof process<"u"&&Uo!==void 0&&!1),am="sc-keyframes-",t0={};let pl=new Map,Nl=new Map,fl=1;const Bi=e=>{if(pl.has(e))return pl.get(e);for(;Nl.has(fl);)fl++;const s=fl++;return pl.set(e,s),Nl.set(s,e),s},n0=e=>Nl.get(e),r0=(e,s)=>{fl=s+1,pl.set(e,s),Nl.set(s,e)},ld=Object.freeze([]),Yo=Object.freeze({});function lm(e,s,i=Yo){return e.theme!==i.theme&&e.theme||s||i.theme}const s0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,o0=/(^-|-$)/g;function cm(e){return e.replace(s0,"-").replace(o0,"")}const i0=/(a)(d)/gi,Kf=e=>String.fromCharCode(e+(e>25?39:97));function cd(e){let s,i="";for(s=Math.abs(e);s>52;s=s/52|0)i=Kf(s%52)+i;return(Kf(s%52)+i).replace(i0,"$1-$2")}const Hu=5381,Xs=(e,s)=>{let i=s.length;for(;i;)e=33*e^s.charCodeAt(--i);return e},um=e=>Xs(Hu,e);function ud(e){return cd(um(e)>>>0)}function a0(e){return e.displayName||e.name||"Component"}function Uu(e){return typeof e=="string"&&!0}function l0(e){return Uu(e)?`styled.${e}`:`Styled(${a0(e)})`}const dm=Symbol.for("react.memo"),c0=Symbol.for("react.forward_ref"),u0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},d0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},pm={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},p0={[c0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[dm]:pm};function Qf(e){return("type"in(s=e)&&s.type.$$typeof)===dm?pm:"$$typeof"in e?p0[e.$$typeof]:u0;var s}const f0=Object.defineProperty,h0=Object.getOwnPropertyNames,m0=Object.getOwnPropertySymbols,g0=Object.getOwnPropertyDescriptor,x0=Object.getPrototypeOf,y0=Object.prototype;function fm(e,s,i){if(typeof s!="string"){const l=x0(s);l&&l!==y0&&fm(e,l,i);const d=h0(s).concat(m0(s)),f=Qf(e),h=Qf(s);for(let y=0;y<d.length;++y){const b=d[y];if(!(b in d0||i&&i[b]||h&&b in h||f&&b in f)){const F=g0(s,b);try{f0(e,b,F)}catch{}}}}return e}function Qo(e){return typeof e=="function"}const b0=Symbol.for("react.forward_ref");function dd(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===b0&&"styledComponentId"in e}function Hi(e,s){return e&&s?e+" "+s:e||s||""}function El(e,s){return e.join("")}function Qi(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Wu(e,s,i=!1){if(!i&&!Qi(e)&&!Array.isArray(e))return s;if(Array.isArray(s))for(let l=0;l<s.length;l++)e[l]=Wu(e[l],s[l]);else if(Qi(s))for(const l in s)e[l]=Wu(e[l],s[l]);return e}function pd(e,s){Object.defineProperty(e,"toString",{value:s})}const v0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let s=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)s+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)s-=this.groupSizes[i];return this._cGroup=e,this._cIndex=s,s}insertRules(e,s){if(e>=this.groupSizes.length){const d=this.groupSizes,f=d.length;let h=f;for(;e>=h;)if(h<<=1,h<0)throw ts(16,`${e}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let y=f;y<h;y++)this.groupSizes[y]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,f=s.length;d<f;d++)this.tag.insertRule(i,s[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const s=this.groupSizes[e],i=this.indexOfGroup(e),l=i+s;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);s>0&&this._cGroup>e&&(this._cIndex-=s)}}getGroup(e){let s="";if(e>=this.length||this.groupSizes[e]===0)return s;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let f=l;f<d;f++)s+=this.tag.getRule(f)+ad;return s}},w0=`style[${qo}][${im}="${Ml}"]`,S0=new RegExp(`^${qo}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Xf=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Vu=e=>{if(!e)return document;if(Xf(e))return e;if("getRootNode"in e){const s=e.getRootNode();if(Xf(s))return s}return document},j0=(e,s,i)=>{const l=i.split(",");let d;for(let f=0,h=l.length;f<h;f++)(d=l[f])&&e.registerName(s,d)},k0=(e,s)=>{var i;const l=((i=s.textContent)!==null&&i!==void 0?i:"").split(ad),d=[];for(let f=0,h=l.length;f<h;f++){const y=l[f].trim();if(!y)continue;const b=y.match(S0);if(b){const F=0|parseInt(b[1],10),A=b[2];F!==0&&(r0(A,F),j0(e,A,b[3]),e.getTag().insertRules(F,d)),d.length=0}else d.push(y)}},hu=e=>{const i=Vu(e.options.target).querySelectorAll(w0);for(let l=0,d=i.length;l<d;l++){const f=i[l];f&&f.getAttribute(qo)!==om&&(k0(e,f),f.parentNode&&f.parentNode.removeChild(f))}};let Ci=!1;function N0(){if(Ci!==!1)return Ci;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Ci=e.nonce||e.getAttribute("content")||void 0;const s=document.head.querySelector('meta[name="sc-nonce"]');if(s)return Ci=s.getAttribute("content")||void 0}return Ci=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const hm=(e,s)=>{if(typeof document>"u")throw ts(20);const i=document.head,l=e||i,d=document.createElement("style"),f=(b=>{const F=Array.from(b.querySelectorAll(`style[${qo}]`));return F[F.length-1]})(l),h=f!==void 0?f.nextSibling:null;d.setAttribute(qo,om),d.setAttribute(im,Ml);const y=s||N0();return y&&d.setAttribute("nonce",y),l.insertBefore(d,h),d},E0=class{constructor(e,s){this.element=hm(e,s),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let f=0,h=d.length;f<h;f++){const y=d[f];if(y.ownerNode===i)return y}throw ts(17)})(this.element),this.length=0}insertRule(e,s){try{return this.sheet.insertRule(s,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const s=this.sheet.cssRules[e];return s&&s.cssText?s.cssText:""}},_0=class{constructor(e,s){this.element=hm(e,s),this.nodes=this.element.childNodes,this.length=0}insertRule(e,s){if(e<=this.length&&e>=0){const i=document.createTextNode(s);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Jf=qi;const C0={isServer:!qi,useCSSOMInjection:!e0};class Ji{static registerId(s){return Bi(s)}constructor(s=Yo,i={},l){this.options=Object.assign(Object.assign({},C0),s),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!s.isServer,!this.server&&qi&&Jf&&(Jf=!1,hu(this)),pd(this,()=>(d=>{const f=d.getTag(),{length:h}=f;let y="";for(let b=0;b<h;b++){const F=n0(b);if(F===void 0)continue;const A=d.names.get(F);if(A===void 0||!A.size)continue;const B=f.getGroup(b);if(B.length===0)continue;const z=qo+".g"+b+'[id="'+F+'"]';let J="";for(const te of A)te.length>0&&(J+=te+",");y+=B+z+'{content:"'+J+'"}'+ad}return y})(this))}rehydrate(){!this.server&&qi&&hu(this)}reconstructWithOptions(s,i=!0){const l=new Ji(Object.assign(Object.assign({},this.options),s),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&qi&&s.target!==this.options.target&&Vu(this.options.target)!==Vu(s.target)&&hu(l),l}allocateGSInstance(s){return this.gs[s]=(this.gs[s]||0)+1}getTag(){return this.tag||(this.tag=(s=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new E0(l,d):new _0(l,d))(this.options),new v0(s)));var s}hasNameForId(s,i){var l,d;return(d=(l=this.names.get(s))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(s,i){Bi(s),s.startsWith(am)&&this.keyframeIds.add(s);const l=this.names.get(s);l?l.add(i):this.names.set(s,new Set([i]))}insertRules(s,i,l){this.registerName(s,i),this.getTag().insertRules(Bi(s),l)}clearNames(s){this.names.has(s)&&this.names.get(s).clear()}clearRules(s){this.getTag().clearGroup(Bi(s)),this.clearNames(s)}clearTag(){this.tag=void 0}}const mm=new WeakSet,$0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function I0(e,s){return s==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||e in $0||e.startsWith("--")?String(s).trim():s+"px"}const Qs=47;function Zf(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let s="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);s+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return s.startsWith("ms-")?"-"+s:s}const gm=Symbol.for("sc-keyframes");function R0(e){return typeof e=="object"&&e!==null&&gm in e}function xm(e){return Qo(e)&&!(e.prototype&&e.prototype.isReactComponent)}const ym=e=>e==null||e===!1||e==="",T0=Symbol.for("react.client.reference");function eh(e){return e.$$typeof===T0}function bm(e,s){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!ym(l)&&(Array.isArray(l)&&mm.has(l)||Qo(l)?s.push(Zf(i)+":",l,";"):Qi(l)?(s.push(i+" {"),bm(l,s),s.push("}")):s.push(Zf(i)+": "+I0(i,l)+";"))}}function Ns(e,s,i,l,d=[]){if(ym(e))return d;const f=typeof e;if(f==="string")return d.push(e),d;if(f==="function"){if(eh(e))return d;if(xm(e)&&s){const h=e(s);return Ns(h,s,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let h=0;h<e.length;h++)Ns(e[h],s,i,l,d);return d}return dd(e)?(d.push(`.${e.styledComponentId}`),d):R0(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):eh(e)?d:Qi(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(bm(e,d),d):(d.push(e.toString()),d)}const A0=um(Ml);class P0{constructor(s,i,l){this.rules=s,this.componentId=i,this.baseHash=Xs(A0,i),this.baseStyle=l,Ji.registerId(i)}generateAndInjectStyles(s,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(s,i,l):"";{let f="";for(let h=0;h<this.rules.length;h++){const y=this.rules[h];if(typeof y=="string")f+=y;else if(y)if(xm(y)){const b=y(s);typeof b=="string"?f+=b:b!=null&&b!==!1&&(f+=El(Ns(b,s,i,l)))}else f+=El(Ns(y,s,i,l))}if(f){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+f:f;let y=this.dynamicNameCache.get(h);if(!y){if(y=cd(Xs(Xs(this.baseHash,l.hash),f)>>>0),this.dynamicNameCache.size>=200){const b=this.dynamicNameCache.keys().next().value;b!==void 0&&this.dynamicNameCache.delete(b)}this.dynamicNameCache.set(h,y)}if(!i.hasNameForId(this.componentId,y)){const b=l(f,"."+y,void 0,this.componentId);i.insertRules(this.componentId,y,b)}d=Hi(d,y)}}return d}}const M0=/&/g;function vm(e,s){let i=0;for(;--s>=0&&e.charCodeAt(s)===92;)i++;return!(1&~i)}function mu(e){const s=e.length;let i="",l=0,d=0,f=0,h=!1,y=!1;for(let b=0;b<s;b++){const F=e.charCodeAt(b);if(f!==0||h||F!==Qs||e.charCodeAt(b+1)!==42)if(h)F===42&&e.charCodeAt(b+1)===Qs&&(h=!1,b++);else if(F!==34&&F!==39||vm(e,b)){if(f===0)if(F===123)d++;else if(F===125){if(d--,d<0){y=!0;let A=b+1;for(;A<s;){const B=e.charCodeAt(A);if(B===59||B===10)break;A++}A<s&&e.charCodeAt(A)===59&&A++,d=0,b=A-1,l=A;continue}d===0&&(i+=e.substring(l,b+1),l=b+1)}else F===59&&d===0&&(i+=e.substring(l,b+1),l=b+1)}else f===0?f=F:f===F&&(f=0);else h=!0,b++}return y||d!==0||f!==0?(l<s&&d===0&&f===0&&(i+=e.substring(l)),i):e}function wm(e,s){const i=s+" ",l=","+i;for(let d=0;d<e.length;d++){const f=e[d];if(f.type==="rule"){f.value=(i+f.value).replaceAll(",",l);const h=f.props,y=[];for(let b=0;b<h.length;b++)y[b]=i+h[b];f.props=y}Array.isArray(f.children)&&f.type!=="@keyframes"&&wm(f.children,s)}return e}function z0({options:e=Yo,plugins:s=ld}=Yo){let i,l,d;const f=(z,J,te)=>te.startsWith(l)&&te.endsWith(l)&&te.replaceAll(l,"").length>0?`.${i}`:z,h=s.slice();h.push(z=>{z.type===Rl&&z.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),z.props[0]=z.props[0].replace(M0,l).replace(d,f))}),e.prefix&&h.push(Zx),h.push(Qx);let y=[];const b=Xx(h.concat(Jx(z=>y.push(z)))),F=(z,J="",te="",re="&")=>{i=re,l=J,d=void 0;const O=(function(E){const I=E.indexOf("//")!==-1,le=E.indexOf("}")!==-1;if(!I&&!le)return E;if(!I)return mu(E);const Y=E.length;let pe="",ne=0,ie=0,g=0,xe=0,Ce=0,ye=!1;for(;ie<Y;){const G=E.charCodeAt(ie);if(G!==34&&G!==39||vm(E,ie))if(g===0)if(G===Qs&&ie+1<Y&&E.charCodeAt(ie+1)===42){for(ie+=2;ie+1<Y&&(E.charCodeAt(ie)!==42||E.charCodeAt(ie+1)!==Qs);)ie++;ie+=2}else if(G!==40)if(G!==41)if(xe>0)ie++;else if(G===42&&ie+1<Y&&E.charCodeAt(ie+1)===Qs)pe+=E.substring(ne,ie),ie+=2,ne=ie,ye=!0;else if(G===Qs&&ie+1<Y&&E.charCodeAt(ie+1)===Qs){for(pe+=E.substring(ne,ie);ie<Y&&E.charCodeAt(ie)!==10;)ie++;ne=ie,ye=!0}else G===123?Ce++:G===125&&Ce--,ie++;else xe>0&&xe--,ie++;else xe++,ie++;else ie++;else g===0?g=G:g===G&&(g=0),ie++}return ye?(ne<Y&&(pe+=E.substring(ne)),Ce===0?pe:mu(pe)):Ce===0?E:mu(E)})(z);let W=Yx(te||J?te+" "+J+" { "+O+" }":O);return e.namespace&&(W=wm(W,e.namespace)),y=[],kl(W,b),y},A=e;let B=Hu;for(let z=0;z<s.length;z++)s[z].name||ts(15),B=Xs(B,s[z].name);return A!=null&&A.namespace&&(B=Xs(B,A.namespace)),A!=null&&A.prefix&&(B=Xs(B,"p")),F.hash=B!==Hu?B.toString():"",F}const L0=new Ji,Gu=z0(),Sm=Kt.createContext({shouldForwardProp:void 0,styleSheet:L0,stylis:Gu,stylisPlugins:void 0});Sm.Consumer;function jm(){return Kt.useContext(Sm)}const Xi=Kt.createContext(void 0);Xi.Consumer;function hl(e){const s=Kt.useContext(Xi),i=Kt.useMemo(()=>(function(l,d){if(!l)throw ts(14);if(Qo(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw ts(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,s),[e.theme,s]);return e.children?Kt.createElement(Xi.Provider,{value:i},e.children):null}const gu={};function O0(e,s){const i=typeof e!="string"?"sc":cm(e);gu[i]=(gu[i]||0)+1;const l=i+"-"+ud(Ml+i+gu[i]);return s?s+"-"+l:l}function F0(e,s,i){const l=dd(e),d=e,f=!Uu(e),{attrs:h=ld,componentId:y=O0(s.displayName,s.parentComponentId),displayName:b=l0(e)}=s,F=s.displayName&&s.componentId?cm(s.displayName)+"-"+s.componentId:s.componentId||y,A=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:B}=s;if(l&&d.shouldForwardProp){const re=d.shouldForwardProp;if(s.shouldForwardProp){const O=s.shouldForwardProp;B=(W,E)=>re(W,E)&&O(W,E)}else B=re}const z=new P0(i,F,l?d.componentStyle:void 0);function J(re,O){return(function(W,E,I){const{attrs:le,componentStyle:Y,defaultProps:pe,foldedComponentIds:ne,styledComponentId:ie,target:g}=W,xe=Kt.useContext(Xi),Ce=jm(),ye=W.shouldForwardProp||Ce.shouldForwardProp,G=lm(E,xe,pe)||Yo,[ae,Pe]=(function(v,_,ue){const ce=Object.assign(Object.assign({},_),{className:void 0,theme:ue});let Me=null;const me=v.length>1;for(let he=0;he<v.length;he++){const we=v[he],Re=Qo(we)?we(me?Object.assign({},ce):ce):we;for(const M in Re)M==="className"?ce.className=Hi(ce.className,Re[M]):M==="style"?ce.style=Object.assign(Object.assign({},ce.style),Re[M]):Re[M]===void 0?M in ce&&(ce[M]!==void 0&&(Me||(Me=[])).push(M),ce[M]=void 0):ce[M]=Re[M]}return"className"in _&&typeof _.className=="string"&&(ce.className=Hi(ce.className,_.className)),[ce,Me]})(le,E,G),_e=Y.generateAndInjectStyles(ae,Ce.styleSheet,Ce.stylis),ke=ae.as||g,R=Uu(ke),D=(function(v,_,ue,ce,Me,me){const he={};for(const we in v)we[0]==="$"||we==="as"||we==="theme"&&v.theme===ue||(we==="forwardedAs"?v.forwardedAs!==void 0&&(he.as=v.forwardedAs):v[we]===void 0?we==="className"||Me||me!==null&&me.indexOf(we)!==-1||ce&&!ce(we,_)||(he[we]=void 0):ce&&!ce(we,_)||(he[we]=v[we]));return he})(ae,ke,G,ye,R,Pe);let K=Hi(ne,ie);return _e&&(K+=" "+_e),ae.className&&(K+=" "+ae.className),D[R&&ke.includes("-")?"class":"className"]=K,I&&(D.ref=I),S.createElement(ke,D)})(te,re,O)}J.displayName=b;let te=Kt.forwardRef(J);return te.attrs=A,te.componentStyle=z,te.displayName=b,te.shouldForwardProp=B,te.foldedComponentIds=l?Hi(d.foldedComponentIds,d.styledComponentId):"",te.styledComponentId=F,te.target=l?d.target:e,Object.defineProperty(te,"defaultProps",{get(){return this._foldedDefaultProps},set(re){this._foldedDefaultProps=l?(function(O,...W){for(const E of W)Wu(O,E,!0);return O})({},d.defaultProps,re):re}}),pd(te,()=>`.${te.styledComponentId}`),f&&fm(te,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),te}var D0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function th(e,s){const i=[e[0]];for(let l=0,d=s.length;l<d;l+=1)i.push(s[l],e[l+1]);return i}const nh=e=>(mm.add(e),e);function fd(e,...s){if(Qo(e)||Qi(e))return nh(Ns(th(ld,[e,...s])));const i=e;return s.length===0&&i.length===1&&typeof i[0]=="string"?Ns(i):nh(Ns(th(i,s)))}function qu(e,s,i=Yo){if(!s)throw ts(1,s);const l=(d,...f)=>e(s,i,fd(d,...f));return l.attrs=d=>qu(e,s,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>qu(e,s,Object.assign(Object.assign({},i),d)),l}const km=e=>qu(F0,e),N=km;D0.forEach(e=>{N[e]=km(e)});class B0{constructor(s,i){this.instanceRules=new Map,this.rules=s,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const f=l[d];if(Qo(f)&&!dd(f))return!1}return!0})(s),Ji.registerId(this.componentId)}removeStyles(s,i){this.instanceRules.delete(s),this.rebuildGroup(i)}renderStyles(s,i,l,d){const f=this.componentId;if(this.isStatic){if(l.hasNameForId(f,f+s))this.instanceRules.has(s)||this.computeRules(s,i,l,d);else{const y=this.computeRules(s,i,l,d);l.insertRules(f,y.name,y.rules)}return}const h=this.instanceRules.get(s);if(this.computeRules(s,i,l,d),!l.server&&h){const y=h.rules,b=this.instanceRules.get(s).rules;if(y.length===b.length){let F=!0;for(let A=0;A<y.length;A++)if(y[A]!==b[A]){F=!1;break}if(F)return}}this.rebuildGroup(l)}computeRules(s,i,l,d){const f=El(Ns(this.rules,i,l,d)),h={name:this.componentId+s,rules:d(f,"")};return this.instanceRules.set(s,h),h}rebuildGroup(s){const i=this.componentId;s.clearRules(i);for(const l of this.instanceRules.values())s.insertRules(i,l.name,l.rules)}}function H0(e,...s){const i=fd(e,...s),l=`sc-global-${ud(JSON.stringify(i))}`,d=new B0(i,l),f=y=>{const b=jm(),F=Kt.useContext(Xi);let A;{const B=Kt.useRef(null);B.current===null&&(B.current=b.styleSheet.allocateGSInstance(l)),A=B.current}b.styleSheet.server&&h(A,y,b.styleSheet,F,b.stylis);{const B=d.isStatic?[A,b.styleSheet,d]:[A,y,b.styleSheet,F,b.stylis,d],z=Kt.useRef(d);Kt.useLayoutEffect(()=>{b.styleSheet.server||(z.current!==d&&(b.styleSheet.clearRules(l),z.current=d),h(A,y,b.styleSheet,F,b.stylis))},B),Kt.useLayoutEffect(()=>()=>{b.styleSheet.server||d.removeStyles(A,b.styleSheet)},[A,b.styleSheet,d])}return b.styleSheet.server&&d.instanceRules.delete(A),null};function h(y,b,F,A,B){if(d.isStatic)d.renderStyles(y,t0,F,B);else{const z=Object.assign(Object.assign({},b),{theme:lm(b,A,f.defaultProps)});d.renderStyles(y,z,F,B)}}return Kt.memo(f)}var Nm;class U0{constructor(s,i){this[Nm]=!0,this.inject=(l,d=Gu)=>{const f=this.getName(d);if(!l.hasNameForId(this.id,f)){const h=d(this.rules,f,"@keyframes");l.insertRules(this.id,f,h)}},this.name=s,this.id=am+s,this.rules=i,Bi(this.id),pd(this,()=>{throw ts(12,String(this.name))})}getName(s=Gu){return s.hash?this.name+cd(+s.hash>>>0):this.name}}function Zi(e,...s){const i=El(fd(e,...s)),l=ud(i);return new U0(l,i)}Nm=gm;const fe={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},W0={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function hd(e,s="2.3.0"){if(!e||typeof e!="string")return!1;const i=f=>{const h=String(f).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=i(e),d=i(s);if(!l||!d)return!1;for(let f=0;f<3;f+=1){if(l[f]<d[f])return!0;if(l[f]>d[f])return!1}return!1}function be(e){if(!e||typeof e!="string")return e||"";if(!e.includes("Ã")&&!e.includes("Â"))return e;try{const s=new Uint8Array(e.length);for(let l=0;l<e.length;l++)s[l]=e.charCodeAt(l)&255;const i=new TextDecoder("utf-8",{fatal:!1}).decode(s);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const ml=H0`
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
`,Pr=Object.create(null);Pr.open="0";Pr.close="1";Pr.ping="2";Pr.pong="3";Pr.message="4";Pr.upgrade="5";Pr.noop="6";const gl=Object.create(null);Object.keys(Pr).forEach(e=>{gl[Pr[e]]=e});const Yu={type:"error",data:"parser error"},Em=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",_m=typeof ArrayBuffer=="function",Cm=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,md=({type:e,data:s},i,l)=>Em&&s instanceof Blob?i?l(s):rh(s,l):_m&&(s instanceof ArrayBuffer||Cm(s))?i?l(s):rh(new Blob([s]),l):l(Pr[e]+(s||"")),rh=(e,s)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];s("b"+(l||""))},i.readAsDataURL(e)};function sh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let xu;function V0(e,s){if(Em&&e.data instanceof Blob)return e.data.arrayBuffer().then(sh).then(s);if(_m&&(e.data instanceof ArrayBuffer||Cm(e.data)))return s(sh(e.data));md(e,!1,i=>{xu||(xu=new TextEncoder),s(xu.encode(i))})}const oh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ui=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<oh.length;e++)Ui[oh.charCodeAt(e)]=e;const G0=e=>{let s=e.length*.75,i=e.length,l,d=0,f,h,y,b;e[e.length-1]==="="&&(s--,e[e.length-2]==="="&&s--);const F=new ArrayBuffer(s),A=new Uint8Array(F);for(l=0;l<i;l+=4)f=Ui[e.charCodeAt(l)],h=Ui[e.charCodeAt(l+1)],y=Ui[e.charCodeAt(l+2)],b=Ui[e.charCodeAt(l+3)],A[d++]=f<<2|h>>4,A[d++]=(h&15)<<4|y>>2,A[d++]=(y&3)<<6|b&63;return F},q0=typeof ArrayBuffer=="function",gd=(e,s)=>{if(typeof e!="string")return{type:"message",data:$m(e,s)};const i=e.charAt(0);return i==="b"?{type:"message",data:Y0(e.substring(1),s)}:gl[i]?e.length>1?{type:gl[i],data:e.substring(1)}:{type:gl[i]}:Yu},Y0=(e,s)=>{if(q0){const i=G0(e);return $m(i,s)}else return{base64:!0,data:e}},$m=(e,s)=>{switch(s){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},Im="",K0=(e,s)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((f,h)=>{md(f,!1,y=>{l[h]=y,++d===i&&s(l.join(Im))})})},Q0=(e,s)=>{const i=e.split(Im),l=[];for(let d=0;d<i.length;d++){const f=gd(i[d],s);if(l.push(f),f.type==="error")break}return l};function X0(){return new TransformStream({transform(e,s){V0(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const f=new DataView(d.buffer);f.setUint8(0,126),f.setUint16(1,l)}else{d=new Uint8Array(9);const f=new DataView(d.buffer);f.setUint8(0,127),f.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),s.enqueue(d),s.enqueue(i)})}})}let yu;function Ja(e){return e.reduce((s,i)=>s+i.length,0)}function Za(e,s){if(e[0].length===s)return e.shift();const i=new Uint8Array(s);let l=0;for(let d=0;d<s;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function J0(e,s){yu||(yu=new TextDecoder);const i=[];let l=0,d=-1,f=!1;return new TransformStream({transform(h,y){for(i.push(h);;){if(l===0){if(Ja(i)<1)break;const b=Za(i,1);f=(b[0]&128)===128,d=b[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(Ja(i)<2)break;const b=Za(i,2);d=new DataView(b.buffer,b.byteOffset,b.length).getUint16(0),l=3}else if(l===2){if(Ja(i)<8)break;const b=Za(i,8),F=new DataView(b.buffer,b.byteOffset,b.length),A=F.getUint32(0);if(A>Math.pow(2,21)-1){y.enqueue(Yu);break}d=A*Math.pow(2,32)+F.getUint32(4),l=3}else{if(Ja(i)<d)break;const b=Za(i,d);y.enqueue(gd(f?b:yu.decode(b),s)),l=0}if(d===0||d>e){y.enqueue(Yu);break}}}})}const Rm=4;function zt(e){if(e)return Z0(e)}function Z0(e){for(var s in zt.prototype)e[s]=zt.prototype[s];return e}zt.prototype.on=zt.prototype.addEventListener=function(e,s){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(s),this};zt.prototype.once=function(e,s){function i(){this.off(e,i),s.apply(this,arguments)}return i.fn=s,this.on(e,i),this};zt.prototype.off=zt.prototype.removeListener=zt.prototype.removeAllListeners=zt.prototype.removeEventListener=function(e,s){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===s||l.fn===s){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};zt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var s=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)s[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,s)}return this};zt.prototype.emitReserved=zt.prototype.emit;zt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};zt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const zl=typeof Promise=="function"&&typeof Promise.resolve=="function"?s=>Promise.resolve().then(s):(s,i)=>i(s,0),er=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),ey="arraybuffer";function Tm(e,...s){return s.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const ty=er.setTimeout,ny=er.clearTimeout;function Ll(e,s){s.useNativeTimers?(e.setTimeoutFn=ty.bind(er),e.clearTimeoutFn=ny.bind(er)):(e.setTimeoutFn=er.setTimeout.bind(er),e.clearTimeoutFn=er.clearTimeout.bind(er))}const ry=1.33;function sy(e){return typeof e=="string"?oy(e):Math.ceil((e.byteLength||e.size)*ry)}function oy(e){let s=0,i=0;for(let l=0,d=e.length;l<d;l++)s=e.charCodeAt(l),s<128?i+=1:s<2048?i+=2:s<55296||s>=57344?i+=3:(l++,i+=4);return i}function Am(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function iy(e){let s="";for(let i in e)e.hasOwnProperty(i)&&(s.length&&(s+="&"),s+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return s}function ay(e){let s={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let f=i[l].split("=");s[decodeURIComponent(f[0])]=decodeURIComponent(f[1])}return s}class ly extends Error{constructor(s,i,l){super(s),this.description=i,this.context=l,this.type="TransportError"}}class xd extends zt{constructor(s){super(),this.writable=!1,Ll(this,s),this.opts=s,this.query=s.query,this.socket=s.socket,this.supportsBinary=!s.forceBase64}onError(s,i,l){return super.emitReserved("error",new ly(s,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(s){this.readyState==="open"&&this.write(s)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(s){const i=gd(s,this.socket.binaryType);this.onPacket(i)}onPacket(s){super.emitReserved("packet",s)}onClose(s){this.readyState="closed",super.emitReserved("close",s)}pause(s){}createUri(s,i={}){return s+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const s=this.opts.hostname;return s.indexOf(":")===-1?s:"["+s+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(s){const i=iy(s);return i.length?"?"+i:""}}class cy extends xd{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(s){this.readyState="pausing";const i=()=>{this.readyState="paused",s()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(s){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};Q0(s,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const s=()=>{this.write([{type:"close"}])};this.readyState==="open"?s():this.once("open",s)}write(s){this.writable=!1,K0(s,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const s=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=Am()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(s,i)}}let Pm=!1;try{Pm=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const uy=Pm;function dy(){}class py extends cy{constructor(s){if(super(s),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&s.hostname!==location.hostname||l!==s.port}}doWrite(s,i){const l=this.request({method:"POST",data:s});l.on("success",i),l.on("error",(d,f)=>{this.onError("xhr post error",d,f)})}doPoll(){const s=this.request();s.on("data",this.onData.bind(this)),s.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=s}}class Ar extends zt{constructor(s,i,l){super(),this.createRequest=s,Ll(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var s;const i=Tm(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(s=this._opts.cookieJar)===null||s===void 0||s.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Ar.requestsCount++,Ar.requests[this._index]=this)}_onError(s){this.emitReserved("error",s,this._xhr),this._cleanup(!0)}_cleanup(s){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=dy,s)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Ar.requests[this._index],this._xhr=null}}_onLoad(){const s=this._xhr.responseText;s!==null&&(this.emitReserved("data",s),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Ar.requestsCount=0;Ar.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",ih);else if(typeof addEventListener=="function"){const e="onpagehide"in er?"pagehide":"unload";addEventListener(e,ih,!1)}}function ih(){for(let e in Ar.requests)Ar.requests.hasOwnProperty(e)&&Ar.requests[e].abort()}const fy=(function(){const e=Mm({xdomain:!1});return e&&e.responseType!==null})();class hy extends py{constructor(s){super(s);const i=s&&s.forceBase64;this.supportsBinary=fy&&!i}request(s={}){return Object.assign(s,{xd:this.xd},this.opts),new Ar(Mm,this.uri(),s)}}function Mm(e){const s=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!s||uy))return new XMLHttpRequest}catch{}if(!s)try{return new er[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const zm=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class my extends xd{get name(){return"websocket"}doOpen(){const s=this.uri(),i=this.opts.protocols,l=zm?{}:Tm(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(s,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=s=>this.onClose({description:"websocket connection closed",context:s}),this.ws.onmessage=s=>this.onData(s.data),this.ws.onerror=s=>this.onError("websocket error",s)}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;md(l,this.supportsBinary,f=>{try{this.doWrite(l,f)}catch{}d&&zl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const s=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=Am()),this.supportsBinary||(i.b64=1),this.createUri(s,i)}}const bu=er.WebSocket||er.MozWebSocket;class gy extends my{createSocket(s,i,l){return zm?new bu(s,i,l):i?new bu(s,i):new bu(s)}doWrite(s,i){this.ws.send(i)}}class xy extends xd{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(s){return this.emitReserved("error",s)}this._transport.closed.then(()=>{this.onClose()}).catch(s=>{this.onError("webtransport error",s)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(s=>{const i=J0(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=s.readable.pipeThrough(i).getReader(),d=X0();d.readable.pipeTo(s.writable),this._writer=d.writable.getWriter();const f=()=>{l.read().then(({done:y,value:b})=>{y||(this.onPacket(b),f())}).catch(y=>{})};f();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;this._writer.write(l).then(()=>{d&&zl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var s;(s=this._transport)===null||s===void 0||s.close()}}const yy={websocket:gy,webtransport:xy,polling:hy},by=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,vy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Ku(e){if(e.length>8e3)throw"URI too long";const s=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=by.exec(e||""),f={},h=14;for(;h--;)f[vy[h]]=d[h]||"";return i!=-1&&l!=-1&&(f.source=s,f.host=f.host.substring(1,f.host.length-1).replace(/;/g,":"),f.authority=f.authority.replace("[","").replace("]","").replace(/;/g,":"),f.ipv6uri=!0),f.pathNames=wy(f,f.path),f.queryKey=Sy(f,f.query),f}function wy(e,s){const i=/\/{2,9}/g,l=s.replace(i,"/").split("/");return(s.slice(0,1)=="/"||s.length===0)&&l.splice(0,1),s.slice(-1)=="/"&&l.splice(l.length-1,1),l}function Sy(e,s){const i={};return s.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,f){d&&(i[d]=f)}),i}const Qu=typeof addEventListener=="function"&&typeof removeEventListener=="function",xl=[];Qu&&addEventListener("offline",()=>{xl.forEach(e=>e())},!1);let Lm=class Do extends zt{constructor(s,i={}){var l,d;if(super(),this.binaryType=ey,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,s&&typeof s=="object"&&(i=s,s=null),s){const f=Ku(s);i.hostname=f.host,i.secure=f.protocol==="https"||f.protocol==="wss",i.port=f.port,f.query&&(i.query=f.query)}else i.host&&(i.hostname=Ku(i.host).host);if(Ll(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(f=>{const h=f.prototype.name;this.transports.push(h),this._transportsByName[h]=f})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=yy),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=ay(this.opts.query)),Qu&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},xl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(s){const i=Object.assign({},this.opts.query);i.EIO=Rm,i.transport=s,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[s]);return new this._transportsByName[s](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const s=this.opts.rememberUpgrade&&Do.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(s);i.open(),this.setTransport(i)}setTransport(s){this.transport&&this.transport.removeAllListeners(),this.transport=s,s.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(s){let i=this.createTransport(s),l=!1;Do.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",B=>{if(!l)if(B.type==="pong"&&B.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;Do.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(A(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const z=new Error("probe error");z.transport=i.name,this.emitReserved("upgradeError",z)}}))};function f(){l||(l=!0,A(),i.close(),i=null)}const h=B=>{const z=new Error("probe error: "+B);z.transport=i.name,f(),this.emitReserved("upgradeError",z)};function y(){h("transport closed")}function b(){h("socket closed")}function F(B){i&&B.name!==i.name&&f()}const A=()=>{i.removeListener("open",d),i.removeListener("error",h),i.removeListener("close",y),this.off("close",b),this.off("upgrading",F)};i.once("open",d),i.once("error",h),i.once("close",y),this.once("close",b),this.once("upgrading",F),this._upgrades.indexOf("webtransport")!==-1&&s!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",Do.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let s=0;s<this._upgrades.length;s++)this._probe(this._upgrades[s])}_onPacket(s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",s),this.emitReserved("heartbeat"),s.type){case"open":this.onHandshake(JSON.parse(s.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=s.data,this._onError(i);break;case"message":this.emitReserved("data",s.data),this.emitReserved("message",s.data);break}}onHandshake(s){this.emitReserved("handshake",s),this.id=s.sid,this.transport.query.sid=s.sid,this._upgrades=this._filterUpgrades(s.upgrades),this._pingInterval=s.pingInterval,this._pingTimeout=s.pingTimeout,this._maxPayload=s.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const s=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+s,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},s),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const s=this._getWritablePackets();this.transport.send(s),this._prevBufferLen=s.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=sy(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const s=Date.now()>this._pingTimeoutTime;return s&&(this._pingTimeoutTime=0,zl(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),s}write(s,i,l){return this._sendPacket("message",s,i,l),this}send(s,i,l){return this._sendPacket("message",s,i,l),this}_sendPacket(s,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const f={type:s,data:i,options:l};this.emitReserved("packetCreate",f),this.writeBuffer.push(f),d&&this.once("flush",d),this.flush()}close(){const s=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),s()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():s()}):this.upgrading?l():s()),this}_onError(s){if(Do.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",s),this._onClose("transport error",s)}_onClose(s,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Qu&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=xl.indexOf(this._offlineEventListener);l!==-1&&xl.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",s,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(s){const i=[];for(let l=0;l<s.length;l++)~this.transports.indexOf(s[l])&&i.push(s[l]);return i}};Lm.protocol=Rm;function jy(e,s="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=Ku(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const f=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+f+":"+l.port+s,l.href=l.protocol+"://"+f+(i&&i.port===l.port?"":":"+l.port),l}const ky=typeof ArrayBuffer=="function",Ny=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Om=Object.prototype.toString,Ey=typeof Blob=="function"||typeof Blob<"u"&&Om.call(Blob)==="[object BlobConstructor]",_y=typeof File=="function"||typeof File<"u"&&Om.call(File)==="[object FileConstructor]";function yd(e){return ky&&(e instanceof ArrayBuffer||Ny(e))||Ey&&e instanceof Blob||_y&&e instanceof File}function yl(e,s){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(yl(e[i]))return!0;return!1}if(yd(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return yl(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&yl(e[i]))return!0;return!1}function Cy(e){const s=[],i=e.data,l=e;return l.data=bl(i,s),l.attachments=s.length,{packet:l,buffers:s}}function bl(e,s,i){if(!e)return e;if(yd(e)){const l={_placeholder:!0,num:s.length};return s.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=bl(e[d],s);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return bl(e.toJSON(),s,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=bl(e[d],s));return l}return e}function $y(e,s){return e.data=Xu(e.data,s),delete e.attachments,e}function Xu(e,s){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<s.length)return s[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=Xu(e[i],s);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=Xu(e[i],s));return e}const Iy=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var qe;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(qe||(qe={}));class Ry{constructor(s){this.replacer=s}encode(s){return(s.type===qe.EVENT||s.type===qe.ACK)&&yl(s)?this.encodeAsBinary({type:s.type===qe.EVENT?qe.BINARY_EVENT:qe.BINARY_ACK,nsp:s.nsp,data:s.data,id:s.id}):[this.encodeAsString(s)]}encodeAsString(s){let i=""+s.type;return(s.type===qe.BINARY_EVENT||s.type===qe.BINARY_ACK)&&(i+=s.attachments+"-"),s.nsp&&s.nsp!=="/"&&(i+=s.nsp+","),s.id!=null&&(i+=s.id),s.data!=null&&(i+=JSON.stringify(s.data,this.replacer)),i}encodeAsBinary(s){const i=Cy(s),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class bd extends zt{constructor(s){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof s=="function"?{reviver:s}:s)}add(s){let i;if(typeof s=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(s);const l=i.type===qe.BINARY_EVENT;l||i.type===qe.BINARY_ACK?(i.type=l?qe.EVENT:qe.ACK,this.reconstructor=new Ty(i)):super.emitReserved("decoded",i)}else if(yd(s)||s.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(s),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+s)}decodeString(s){let i=0;const l={type:Number(s.charAt(0))};if(qe[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===qe.BINARY_EVENT||l.type===qe.BINARY_ACK){const f=i+1;for(;s.charAt(++i)!=="-"&&i!=s.length;);const h=s.substring(f,i);if(h!=Number(h)||s.charAt(i)!=="-")throw new Error("Illegal attachments");const y=Number(h);if(!Ay(y)||y<1)throw new Error("Illegal attachments");if(y>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=y}if(s.charAt(i+1)==="/"){const f=i+1;for(;++i&&!(s.charAt(i)===","||i===s.length););l.nsp=s.substring(f,i)}else l.nsp="/";const d=s.charAt(i+1);if(d!==""&&Number(d)==d){const f=i+1;for(;++i;){const h=s.charAt(i);if(h==null||Number(h)!=h){--i;break}if(i===s.length)break}l.id=Number(s.substring(f,i+1))}if(s.charAt(++i)){const f=this.tryParse(s.substr(i));if(bd.isPayloadValid(l.type,f))l.data=f;else throw new Error("invalid payload")}return l}tryParse(s){try{return JSON.parse(s,this.opts.reviver)}catch{return!1}}static isPayloadValid(s,i){switch(s){case qe.CONNECT:return ah(i);case qe.DISCONNECT:return i===void 0;case qe.CONNECT_ERROR:return typeof i=="string"||ah(i);case qe.EVENT:case qe.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Iy.indexOf(i[0])===-1);case qe.ACK:case qe.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Ty{constructor(s){this.packet=s,this.buffers=[],this.reconPack=s}takeBinaryData(s){if(this.buffers.push(s),this.buffers.length===this.reconPack.attachments){const i=$y(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Ay=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function ah(e){return Object.prototype.toString.call(e)==="[object Object]"}const Py=Object.freeze(Object.defineProperty({__proto__:null,Decoder:bd,Encoder:Ry,get PacketType(){return qe}},Symbol.toStringTag,{value:"Module"}));function yr(e,s,i){return e.on(s,i),function(){e.off(s,i)}}const My=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Fm extends zt{constructor(s,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=s,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const s=this.io;this.subs=[yr(s,"open",this.onopen.bind(this)),yr(s,"packet",this.onpacket.bind(this)),yr(s,"error",this.onerror.bind(this)),yr(s,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...s){return s.unshift("message"),this.emit.apply(this,s),this}emit(s,...i){var l,d,f;if(My.hasOwnProperty(s))throw new Error('"'+s.toString()+'" is a reserved event name');if(i.unshift(s),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const h={type:qe.EVENT,data:i};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const A=this.ids++,B=i.pop();this._registerAckCallback(A,B),h.id=A}const y=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,b=this.connected&&!(!((f=this.io.engine)===null||f===void 0)&&f._hasPingExpired());return this.flags.volatile&&!y||(b?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(s,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[s]=i;return}const f=this.io.setTimeoutFn(()=>{delete this.acks[s];for(let y=0;y<this.sendBuffer.length;y++)this.sendBuffer[y].id===s&&this.sendBuffer.splice(y,1);i.call(this,new Error("operation has timed out"))},d),h=(...y)=>{this.io.clearTimeoutFn(f),i.apply(this,y)};h.withError=!0,this.acks[s]=h}emitWithAck(s,...i){return new Promise((l,d)=>{const f=(h,y)=>h?d(h):l(y);f.withError=!0,i.push(f),this.emit(s,...i)})}_addToQueue(s){let i;typeof s[s.length-1]=="function"&&(i=s.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:s,flags:Object.assign({fromQueue:!0},this.flags)};s.push((d,...f)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...f)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(s=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!s||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(s){s.nsp=this.nsp,this.io._packet(s)}onopen(){typeof this.auth=="function"?this.auth(s=>{this._sendConnectPacket(s)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(s){this.packet({type:qe.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},s):s})}onerror(s){this.connected||this.emitReserved("connect_error",s)}onclose(s,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",s,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(s=>{if(!this.sendBuffer.some(l=>String(l.id)===s)){const l=this.acks[s];delete this.acks[s],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(s){if(s.nsp===this.nsp)switch(s.type){case qe.CONNECT:s.data&&s.data.sid?this.onconnect(s.data.sid,s.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case qe.EVENT:case qe.BINARY_EVENT:this.onevent(s);break;case qe.ACK:case qe.BINARY_ACK:this.onack(s);break;case qe.DISCONNECT:this.ondisconnect();break;case qe.CONNECT_ERROR:this.destroy();const l=new Error(s.data.message);l.data=s.data.data,this.emitReserved("connect_error",l);break}}onevent(s){const i=s.data||[];s.id!=null&&i.push(this.ack(s.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(s){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,s)}super.emit.apply(this,s),this._pid&&s.length&&typeof s[s.length-1]=="string"&&(this._lastOffset=s[s.length-1])}ack(s){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:qe.ACK,id:s,data:d}))}}onack(s){const i=this.acks[s.id];typeof i=="function"&&(delete this.acks[s.id],i.withError&&s.data.unshift(null),i.apply(this,s.data))}onconnect(s,i){this.id=s,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(s=>this.emitEvent(s)),this.receiveBuffer=[],this.sendBuffer.forEach(s=>{this.notifyOutgoingListeners(s),this.packet(s)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(s=>s()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:qe.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(s){return this.flags.compress=s,this}get volatile(){return this.flags.volatile=!0,this}timeout(s){return this.flags.timeout=s,this}onAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(s),this}prependAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(s),this}offAny(s){if(!this._anyListeners)return this;if(s){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(s),this}prependAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(s),this}offAnyOutgoing(s){if(!this._anyOutgoingListeners)return this;if(s){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(s){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,s.data)}}}function Xo(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}Xo.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var s=Math.random(),i=Math.floor(s*this.jitter*e);e=(Math.floor(s*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};Xo.prototype.reset=function(){this.attempts=0};Xo.prototype.setMin=function(e){this.ms=e};Xo.prototype.setMax=function(e){this.max=e};Xo.prototype.setJitter=function(e){this.jitter=e};class Ju extends zt{constructor(s,i){var l;super(),this.nsps={},this.subs=[],s&&typeof s=="object"&&(i=s,s=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,Ll(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new Xo({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=s;const d=i.parser||Py;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(s){return arguments.length?(this._reconnection=!!s,s||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(s){return s===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=s,this)}reconnectionDelay(s){var i;return s===void 0?this._reconnectionDelay:(this._reconnectionDelay=s,(i=this.backoff)===null||i===void 0||i.setMin(s),this)}randomizationFactor(s){var i;return s===void 0?this._randomizationFactor:(this._randomizationFactor=s,(i=this.backoff)===null||i===void 0||i.setJitter(s),this)}reconnectionDelayMax(s){var i;return s===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=s,(i=this.backoff)===null||i===void 0||i.setMax(s),this)}timeout(s){return arguments.length?(this._timeout=s,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(s){if(~this._readyState.indexOf("open"))return this;this.engine=new Lm(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=yr(i,"open",function(){l.onopen(),s&&s()}),f=y=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",y),s?s(y):this.maybeReconnectOnOpen()},h=yr(i,"error",f);if(this._timeout!==!1){const y=this._timeout,b=this.setTimeoutFn(()=>{d(),f(new Error("timeout")),i.close()},y);this.opts.autoUnref&&b.unref(),this.subs.push(()=>{this.clearTimeoutFn(b)})}return this.subs.push(d),this.subs.push(h),this}connect(s){return this.open(s)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const s=this.engine;this.subs.push(yr(s,"ping",this.onping.bind(this)),yr(s,"data",this.ondata.bind(this)),yr(s,"error",this.onerror.bind(this)),yr(s,"close",this.onclose.bind(this)),yr(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(s){try{this.decoder.add(s)}catch(i){this.onclose("parse error",i)}}ondecoded(s){zl(()=>{this.emitReserved("packet",s)},this.setTimeoutFn)}onerror(s){this.emitReserved("error",s)}socket(s,i){let l=this.nsps[s];return l?this._autoConnect&&!l.active&&l.connect():(l=new Fm(this,s,i),this.nsps[s]=l),l}_destroy(s){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(s){const i=this.encoder.encode(s);for(let l=0;l<i.length;l++)this.engine.write(i[l],s.options)}cleanup(){this.subs.forEach(s=>s()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(s,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",s,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const s=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{s.skipReconnect||(this.emitReserved("reconnect_attempt",s.backoff.attempts),!s.skipReconnect&&s.open(d=>{d?(s._reconnecting=!1,s.reconnect(),this.emitReserved("reconnect_error",d)):s.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const s=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",s)}}const $i={};function vl(e,s){typeof e=="object"&&(s=e,e=void 0),s=s||{};const i=jy(e,s.path||"/socket.io"),l=i.source,d=i.id,f=i.path,h=$i[d]&&f in $i[d].nsps,y=s.forceNew||s["force new connection"]||s.multiplex===!1||h;let b;return y?b=new Ju(l,s):($i[d]||($i[d]=new Ju(l,s)),b=$i[d]),i.query&&!s.query&&(s.query=i.queryKey),b.socket(i.path,s)}Object.assign(vl,{Manager:Ju,Socket:Fm,io:vl,connect:vl});const wl="";async function de(e,{method:s="GET",token:i,body:l,headers:d={}}={}){const f=await fetch(`${wl}${e}`,{method:s,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await f.json().catch(()=>({}));if(!f.ok){const y=new Error(h.error||`Falha na requisição (${f.status})`);throw y.status=f.status,y}return h}const ze={login(e,s){return de("/api/auth/login",{method:"POST",body:{email:e,password:s}})},getMe(e){return de("/api/auth/me",{token:e})},logout(e){return e?de("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:s,newPassword:i}){return de("/api/auth/change-password",{method:"POST",token:e,body:{current_password:s,new_password:i}})},getUsers(e){return de("/api/users",{token:e})},createUser(e,{name:s,email:i,password:l,role:d}){return de("/api/users",{method:"POST",token:e,body:{name:s,email:i,password:l,role:d}})},updateUser(e,s,i){return de(`/api/users/${s}`,{method:"PUT",token:e,body:i})},deleteUser(e,s){return de(`/api/users/${s}`,{method:"DELETE",token:e})},getAuditLogs(e){return de("/api/audit-logs",{token:e})},getInventoryChanges(e,{machineId:s,limit:i=120}={}){const l=new URLSearchParams;s&&l.set("machine_id",s),i&&l.set("limit",i);const d=l.toString();return de(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},async downloadAgentInstaller(e){const s=await fetch(`${wl}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const f=await s.json().catch(()=>({})),h=new Error(f.error||`Falha ao baixar instalador (${s.status})`);throw h.status=s.status,h}const i=await s.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,s,i=!0,l=""){return de(`/api/machines/${s}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return de("/api/units",{token:e})},createUnit(e,s){return de("/api/units",{method:"POST",token:e,body:s})},updateUnit(e,s,i){return de(`/api/units/${s}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,s){return de(`/api/units/${s}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,s,{floorLevel:i=null}={}){return de(`/api/units/${s}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,s,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return de(`/api/units/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,s,i){return de(`/api/units/${s}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,s,i){return de(`/api/sectors/${s}`,{method:"PUT",token:e,body:i})},deleteSector(e,s,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return de(`/api/sectors/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:s,status:i}={}){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("status",i);const d=l.toString();return de(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,s){return de(`/api/machines/${s}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,s){return de(`/api/machines/${s}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,s){return de(`/api/machines/${s}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return de("/api/agent/version")},updateMachineAgent(e,s){return de(`/api/machines/${s}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return de("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:s,unitId:i,neighborhood:l,q:d,sort:f,limit:h}={}){const y=new URLSearchParams;s&&s!=="ALL"&&y.set("filter",s),i&&y.set("unit_id",String(i)),l&&y.set("neighborhood",l),d&&y.set("q",d),f&&y.set("sort",f),h&&y.set("limit",String(h));const b=y.toString();return de(`/api/messages/inbox${b?`?${b}`:""}`,{token:e})},getMachineMessages(e,s){return de(`/api/machines/${s}/messages`,{token:e})},sendMachineMessage(e,s,i){return de(`/api/machines/${s}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,s){return de(`/api/machines/${s}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,s,{unitId:i,sectorId:l}){return de(`/api/machines/${s}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return de("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,s,i){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return de(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:s,taskCode:i,parameters:l,reason:d}){return de("/api/command",{method:"POST",token:e,body:{machine_id:s,task_code:i,parameters:l,reason:d}})},getAlerts(e){return de("/api/alerts",{token:e})},getPolicyCatalog(e){return de("/api/policies/catalog",{token:e})},createPolicyCategory(e,s){return de("/api/policies/categories",{method:"POST",token:e,body:s})},updatePolicyCategory(e,s,i){return de(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,s){return de(`/api/policies/categories/${encodeURIComponent(s)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,s){return de(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"DELETE",token:e})},getPolicies(e){return de("/api/policies",{token:e})},createPolicy(e,s){return de("/api/policies",{method:"POST",token:e,body:s})},updatePolicy(e,s,i){return de(`/api/policies/${s}`,{method:"PUT",token:e,body:i})},deletePolicy(e,s){return de(`/api/policies/${s}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,s){return de(`/api/machines/${s}/effective-policy`,{token:e})},getRemoteConfig(e){return de("/api/remote/config",{token:e})},updateRemoteConfig(e,s){return de("/api/remote/config",{method:"PUT",token:e,body:s})},async downloadTechnicianSetupScript(e){const s=await fetch(`${wl}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const h=await s.json().catch(()=>({})),y=new Error(h.error||`Falha ao baixar script (${s.status})`);throw y.status=s.status,y}const i=await s.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),f=document.createElement("a");return f.href=d,f.download="pulso-remote-setup.cmd",document.body.appendChild(f),f.click(),f.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:s,limit:i=40}={}){const l=new URLSearchParams;s&&l.set("machine_id",String(s)),i&&l.set("limit",String(i));const d=l.toString();return de(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,s){return de(`/api/machines/${s}/remote-status`,{token:e})},startRemoteSession(e,s,{reason:i=""}={}){return de(`/api/machines/${s}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,s){return de(`/api/remote/sessions/${encodeURIComponent(s)}/end`,{method:"POST",token:e})},getNetworkDevices(e,{unitId:s,type:i,status:l,search:d}={}){const f=new URLSearchParams;s&&f.set("unitId",String(s)),i&&i!=="ALL"&&f.set("type",i),l&&l!=="ALL"&&f.set("status",l),d&&f.set("search",d);const h=f.toString()?`?${f.toString()}`:"";return de(`/api/network/devices${h}`,{token:e})},getNetworkDeviceDetail(e,s,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return de(`/api/network/devices/${s}${l}`,{token:e})},getNetworkDevicePrintAudit(e,s,i=30){return de(`/api/network/devices/${s}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,s){return de("/api/network/devices",{method:"POST",token:e,body:s})},updateNetworkDevice(e,s,i){return de(`/api/network/devices/${s}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,s){return de(`/api/network/devices/${s}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,s){return de(`/api/network/devices/${s}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,s){return de(`/api/network/units/${s}/probe`,{token:e})},updateUnitProbeSettings(e,s,i){return de(`/api/network/units/${s}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,s){return de(`/api/network/units/${s}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,s,i={}){return de(`/api/network/units/${s}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:s,deviceId:i,status:l,limit:d}={}){const f=new URLSearchParams;s&&f.set("unitId",String(s)),i&&f.set("deviceId",String(i)),l&&f.set("status",l),d&&f.set("limit",String(d));const h=f.toString()?`?${f.toString()}`:"";return de(`/api/network/alerts${h}`,{token:e})},acknowledgeNetworkAlert(e,s){return de(`/api/network/alerts/${s}/ack`,{method:"POST",token:e})},getEnergyOverview(e,{days:s=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(s)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),de(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,s,i=30){return de(`/api/energy/machines/${s}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return de("/api/energy/settings",{token:e})},updateEnergySettings(e,s){return de("/api/energy/settings",{method:"PUT",token:e,body:s})},updateUnitEnergySettings(e,s,i){return de(`/api/energy/units/${s}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,s,i){return de(`/api/energy/machines/${s}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,s,i){return de(`/api/machines/${s}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,s,i){return de(`/api/energy/network-devices/${s}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:f=null}={}){const h=new URLSearchParams;return s&&h.set("preset",s),i&&h.set("start_date",i),l&&h.set("end_date",l),d&&d!=="ALL"&&h.set("unit_id",String(d)),f&&f!=="ALL"&&h.set("neighborhood",String(f)),de(`/api/reports/executive?${h.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:f=null,sections:h=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const y=new URLSearchParams;s&&y.set("preset",s),i&&y.set("start_date",i),l&&y.set("end_date",l),d&&d!=="ALL"&&y.set("unit_id",String(d)),f&&f!=="ALL"&&y.set("neighborhood",String(f)),Array.isArray(h)&&h.length>0&&y.set("sections",h.join(","));const b=await fetch(`${wl}/api/reports/executive/xlsx?${y.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!b.ok){let J=`Falha ao gerar planilha Excel (${b.status})`;try{const te=await b.json();te!=null&&te.error&&(J=te.error)}catch{}throw new Error(J)}const F=await b.blob(),A=b.headers.get("Content-Disposition")||"",B=/filename="?([^"]+)"?/i.exec(A),z=B?B[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:F,filename:z}},auditExecutiveReportExport(e,s){return de("/api/reports/executive/audit-export",{method:"POST",token:e,body:s})},getPowerSchedules(e){return de("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,s){return de("/api/power/schedules",{method:"POST",token:e,body:s})},updatePowerShutdownSchedule(e,s,i){return de(`/api/power/schedules/${s}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,s){return de(`/api/power/schedules/${s}`,{method:"DELETE",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:s,inventory:i,metrics:l}){return de("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":s},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function zy(e,s={}){const l=vl("/dashboard",{auth:{token:e},reconnection:!0});return s.onMachineUpdated&&l.on("machine:updated",s.onMachineUpdated),s.onMachineDeleted&&l.on("machine:deleted",s.onMachineDeleted),s.onAlertTriggered&&l.on("alert:triggered",s.onAlertTriggered),s.onTaskUpdated&&l.on("task:updated",s.onTaskUpdated),s.onAgentMessage&&l.on("agent:message",s.onAgentMessage),s.onAgentMessagesAck&&l.on("agent:messages_ack",s.onAgentMessagesAck),s.onAgentMessagesDelivered&&l.on("agent:messages_delivered",s.onAgentMessagesDelivered),s.onUnitsUpdated&&l.on("units:updated",s.onUnitsUpdated),s.onAuditCreated&&l.on("audit:created",s.onAuditCreated),s.onPoliciesUpdated&&l.on("policies:updated",s.onPoliciesUpdated),s.onPolicyMachineSynced&&l.on("policy:machine_synced",s.onPolicyMachineSynced),s.onRemoteConfigUpdated&&l.on("remote:config_updated",s.onRemoteConfigUpdated),s.onRemoteSessionUpdated&&l.on("remote:session_updated",s.onRemoteSessionUpdated),s.onRemoteMachineUpdated&&l.on("remote:machine_updated",s.onRemoteMachineUpdated),s.onNetworkDeviceUpdated&&l.on("network:device_updated",s.onNetworkDeviceUpdated),s.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",s.onNetworkDiscoveryCompleted),s.onNetworkAlert&&l.on("network:alert",s.onNetworkAlert),s.onNetworkProbeUpdated&&l.on("network:probe_updated",s.onNetworkProbeUpdated),s.onNetworkPrintUpdated&&l.on("network:print_updated",s.onNetworkPrintUpdated),s.onEnergyUpdated&&l.on("energy:updated",s.onEnergyUpdated),s.onPowerSchedulesUpdated&&l.on("power:schedules_updated",s.onPowerSchedulesUpdated),s.onConnect&&l.on("connect",s.onConnect),s.onDisconnect&&l.on("disconnect",s.onDisconnect),l}function $e({size:e=15,strokeWidth:s=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:s,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function _l({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function vu(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function Sl(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function Cl(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function es(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function jl(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function vd(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function Zu(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function lh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function ch(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function ed(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function uh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function Dm(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Ly(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Es(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function $l(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function Wo(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Oy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function Fy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function eo(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function Dy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function By(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function Hy(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function Bm(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Hm(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function wd(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function Yi(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function Bo(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Zn(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Il(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Ks(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function js(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Sd(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Um(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function Uy(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Wm(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function _s(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function wu(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function Su(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function dh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function ph(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Kv(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Wy(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function Vy(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Qv(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function Gy(e){return r.jsxs($e,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function fh(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function qy(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function el(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Xv(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Jv(e){return r.jsx($e,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Zv(e){return r.jsxs($e,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function ew(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function hh(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Yy(e){return r.jsxs($e,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function tw(e){return r.jsxs($e,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function nw(e){return r.jsxs($e,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function rw(e){return r.jsxs($e,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function mh(e){return r.jsx($e,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const Ky=Zi`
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
`,ju=N.div`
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
`,gh=N.div`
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
`;function h1({onAuthenticated:e,sessionNotice:s=""}){const[i,l]=S.useState(""),[d,f]=S.useState(""),[h,y]=S.useState(!1),[b,F]=S.useState(!1),[A,B]=S.useState(""),[z,J]=S.useState("checking"),te=!1;S.useEffect(()=>{let W=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(I=>I.ok?I.json():Promise.reject(new Error("HTTP"))).then(I=>{W&&J((I==null?void 0:I.status)==="ok"?"ok":"down")}).catch(()=>{W&&J("down")}),()=>{W=!1,E.abort()}},[]);async function re(W){W.preventDefault(),B("");const E=i.trim();if(!E||!d){B("Informe seu e-mail e senha para continuar.");return}F(!0);try{await e(E,d)}catch(I){B((I==null?void 0:I.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{F(!1)}}const O=z==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:z==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(Qy,{children:[r.jsxs(Xy,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(Jy,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(_l,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(Zy,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(e1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(t1,{children:[r.jsxs(n1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(wd,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(r1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(s1,{children:[r.jsxs(ju,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Yi,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs(ju,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Yi,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs(ju,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(Yi,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(o1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(i1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(a1,{children:[r.jsx(_l,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(l1,{children:[r.jsxs(c1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(A||s)&&r.jsxs(p1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(eo,{size:16})}),r.jsx("span",{children:A||s})]}),r.jsxs(u1,{onSubmit:re,noValidate:!0,children:[r.jsxs(gh,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:W=>l(W.target.value),disabled:b,required:!0})})]}),r.jsxs(gh,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:W=>f(W.target.value),disabled:b,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>y(W=>!W),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:b,children:h?r.jsx(Hm,{size:17}):r.jsx(Bm,{size:17})})]})]}),r.jsx(d1,{type:"submit",disabled:b,children:b?"Validando credenciais...":"Entrar no painel"})]}),te]}),r.jsxs(f1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:O.color}}),r.jsx("span",{children:O.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const xh=86400,m1=180,g1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],bt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},sw="#2563EB",Wi="#0F766E",ow="#475569",Vm={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},x1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function Gm(e={}){const s=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(s&&s!=="UNKNOWN"&&Vm[s])return s;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function yh(e){const s=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):Gm(e);return Vm[s]||"Desktop"}function ku(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return"<1M";const i=Math.floor(s/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function iw(e,s=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=s)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],f=Math.max(5,s-d.length-1);return`${i.slice(0,f)}…${d}`}return`${i.slice(0,s-1)}…`}function qm(e,s=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,f=Number.isFinite(d),h=l&&f?Math.max(0,Math.floor((s-d)/1e3)):null,y=!!(l&&f&&h>=xh),b=hd(e==null?void 0:e.agent_version,"2.3.0"),F=e==null?void 0:e.idle_seconds,A=!l&&!b&&F!==null&&F!==void 0&&Number.isFinite(Number(F)),B=A?Math.max(0,Math.floor(Number(F))):null,z=!!(A&&B>=m1),J=!!(A&&B>=xh),te=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),re=y?"OFFLINE_24H":i,O=bt[re]||bt.NORMAL;let W="ONLINE",E="ONLINE";if(i==="CRITICAL")W="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")W="ATENÇÃO",E="ATENÇÃO";else if(l)if(f){const le=ku(h);W=`OFFLINE · ${le}`,E=y?`OFF · ${le}`:`OFFLINE · ${le}`}else W="OFFLINE",E="OFFLINE";else z&&(W="ONLINE · OCIOSO",E="OCIOSO");let I=15;return i==="CRITICAL"?I=90:y?I=72:i==="WARNING"?I=58:l?I=34:z&&(I=24),te>0&&(I+=50+Math.min(20,te*4)),{rawHealth:i,visualKey:re,visual:O,isOnline:!l,isOffline:l,isOffline24h:y,hasValidLastSeen:f,offlineSeconds:h,offlineDurationShort:l&&f?ku(h):null,hasReliableIdle:A,idleSeconds:B,idleDurationShort:A&&B>=60?ku(B):null,isOnlineIdle:z,isIdle24h:J,pendingMessages:te,statusLabel:W,compactStatusLabel:E,priority:I}}function y1(e,s="ALL",i=Date.now()){if(!s||s==="ALL")return!0;const l=qm(e,i);switch(s){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function b1(e=[],s=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=qm(l,s);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const bh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],v1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Wo},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Um},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Sd},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:Uy},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Es},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Wm},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:$l},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:ed},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Es},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:js}};function Ii(e){const s=v1[e==null?void 0:e.code];return s||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:be((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:be((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Oy}}const w1=Zi`
  from { opacity: 0; }
  to { opacity: 1; }
`,S1=Zi`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,jd=Zi`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,j1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function vh(e){const s=String(e||"2.3.0").trim(),i=s.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${s}`}function tl(e,s=80,i=92){return e>=i?fe.colors.status.CRITICAL:e>=s?fe.colors.status.WARNING:fe.colors.textPrimary}function nl(e,s=80,i=92,l=fe.colors.brandPrimary){return e>=i?fe.colors.status.CRITICAL:e>=s?fe.colors.status.WARNING:l}const wh=N.aside`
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
`,Sh=N.header`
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
`,jh=N.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,kh=N.span`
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
`,Kr=N.button`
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
`,Nh=N.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,Eh=N.div`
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
`,Nu=N.button`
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
`,Eu=N.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,T1=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,rl=N.div`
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
`,A1=N.div`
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
`,Qr=N.div`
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
`,_u=N.button`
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
`,_h=N.div`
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
`,Ch=N.button`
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
      animation: ${jd} 1.1s ease-in-out infinite;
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
    animation: ${({$pulsing:e})=>e?jd:"none"} 1.2s ease-in-out infinite;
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
`,Ri=N.div`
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
`,Ti=N.div`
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
`,Ai=N.div`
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
`,Pi=N.div`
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
`,Cu=N.li`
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
    animation: ${({$state:e})=>e==="active"?jd:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:s})=>e==="error"?s.colors.status.CRITICAL:e==="pending"?s.colors.textMuted:s.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,$u=N.div`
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
`,$h=N.div`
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
`,Ao=N.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="ok"||e==="brand"?s.colors.brandPrimary:s.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,Po=N.div`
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
`,bn=N.button`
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
`;function Mi(e,s=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return s&&d>0?`${l}m ${d}s`:`${l} min`;const f=Math.floor(l/60),h=l%60;if(f<24)return h>0?`${f}h ${h}m`:`${f}h`;const y=Math.floor(f/24),b=f%24;return b>0?`${y}d ${b}h`:`${y} dia(s)`}function sb(e){const s=be(e||"").trim();if(!s)return{structured:!1,items:[],message:""};const i=s.split("|").map(f=>f.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const f of i){const h=f.indexOf(":");h>0&&h<36&&h<f.length-1?l.push({label:f.slice(0,h).trim(),value:f.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:s}:{structured:!1,items:[],message:s}}function Ih(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:fe.colors.status.CRITICAL,bg:fe.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:fe.colors.status.CRITICAL,bg:fe.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:fe.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:fe.colors.status.WARNING,bg:fe.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:fe.colors.status.NORMAL,bg:fe.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function ob({telemetryHistory:e=[]}){const s=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:f}=S.useMemo(()=>{if(!s)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=e.slice(0,14).reverse(),y=400,b=36,F=(y-6)/Math.max(1,h.length-1),A=O=>h.map((W,E)=>{const I=Math.min(100,Math.max(0,Number(W[O]||0)));return{x:Number((E*F+2).toFixed(1)),y:Number((b-I/100*(b-8)-4).toFixed(1))}}),B=A("cpu_usage_pct"),z=A("ram_usage_pct"),J=O=>O.map((W,E)=>`${E===0?"M":"L"}${W.x},${W.y}`).join(" "),te=J(B),re=`${te} L${B[B.length-1].x},${b} L${B[0].x},${b} Z`;return{cpuPath:te,cpuAreaPath:re,ramPath:J(z),lastCpuPt:B[B.length-1]}},[s,e]);return r.jsxs(A1,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:fe.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:fe.colors.status.OFFLINE}})," RAM"]})]})]}),s?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),f&&r.jsx("circle",{cx:f.x,cy:f.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function sl(e){const s=String(e||"").replace(/\s+/g,"");return s?/^\d{9}$/.test(s)?`${s.slice(0,3)} ${s.slice(3,6)} ${s.slice(6)}`:s:"—"}function ib({token:e=null,diagnostics:s,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:f,requestedTab:h=null,policySyncNonce:y=0,remoteSyncNonce:b=0,energySyncNonce:F=0,onManageMachinePolicies:A=null,onOpenRemoteSettings:B=null,onDispatchTask:z,onLoadPrinters:J,onRefreshTelemetryNow:te,onUpdateMachineAgent:re,onSendMessage:O,onAckMessages:W=null,onUpdateLocation:E,onDeleteMachine:I,onFocusCamera:le,onClose:Y=null}){var _t,fn,Te,jt,os,Or,kr,hn,Nr,Wt,Ft;const[pe,ne]=S.useState(null),[ie,g]=S.useState(null),[xe,Ce]=S.useState(null),[ye,G]=S.useState(null),[ae,Pe]=S.useState(!1),[_e,ke]=S.useState({idle:"",active:""}),[R,D]=S.useState(!1),[K,v]=S.useState(!1),[_,ue]=S.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[ce,Me]=S.useState(!1),[me,he]=S.useState(""),[we,Re]=S.useState(!1),[M,Be]=S.useState(null),[Ie,ot]=S.useState(null),[Lt,ut]=S.useState(null),[Ot,nr]=S.useState("ALL"),[rt,ln]=S.useState(!1),[Qe,It]=S.useState("DIAG"),[Ut,cn]=S.useState(!1),[vt,rr]=S.useState(null),[wn,Dn]=S.useState(Date.now()),[We,ht]=S.useState(null),[wt,Et]=S.useState({open:!1,task:null}),[sr,Tn]=S.useState(!1),Bn=S.useRef(null),en=S.useRef(null),or=S.useRef(0),wr=S.useRef(0);function Hn(){wr.current=or.current,ot(null)}S.useEffect(()=>{const C=setInterval(()=>Dn(Date.now()),1e3);return()=>clearInterval(C)},[]);const tt=((_t=s==null?void 0:s.machine)==null?void 0:_t.id)||null;S.useEffect(()=>{if(!e||!tt){g(null);return}let C=!1;return ze.getMachineEffectivePolicy(e,tt).then(U=>{C||g(U||null)}).catch(()=>{C||g(null)}),()=>{C=!0}},[e,tt,y]),S.useEffect(()=>{if(!e||!tt){G(null),Pe(!1);return}let C=!1;return ze.getMachineEnergyDetail(e,tt,30).then(U=>{var ge,Ae;C||(G(U||null),ke({idle:((ge=U==null?void 0:U.calibration)==null?void 0:ge.custom_idle_watts)!=null?String(U.calibration.custom_idle_watts):"",active:((Ae=U==null?void 0:U.calibration)==null?void 0:Ae.custom_active_watts)!=null?String(U.calibration.custom_active_watts):""}))}).catch(()=>{C||G(null)}),()=>{C=!0}},[e,tt,F]),S.useEffect(()=>{if(!e||!tt){Ce(null);return}let C=!1;return ze.getMachineRemoteStatus(e,tt).then(U=>{C||(Ce(U||null),U&&!U.active_session&&ue(ge=>ge.open&&ge.step==="ACTIVE"&&!ge.busy?(Be({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):ge))}).catch(()=>{C||Ce(null)}),()=>{C=!0}},[e,tt,b]),S.useEffect(()=>{ue({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[tt]);async function q(){if(!(!e||!tt))try{const C=await ze.getMachineRemoteStatus(e,tt);Ce(C||null)}catch{}}async function Ze(C){var U,ge;if(C&&C.preventDefault&&C.preventDefault(),!(!e||!tt)){ue(Ae=>({...Ae,busy:!0,error:""}));try{const Ae=await ze.startRemoteSession(e,tt,{reason:_.reason.trim()});if(ue(Ge=>({...Ge,open:!0,step:"ACTIVE",busy:!1,error:"",session:Ae.session||null,connection:Ae.connection||null,showPassword:!1,copiedPass:!1})),q(),(U=Ae==null?void 0:Ae.connection)!=null&&U.launch_uri&&typeof window<"u"&&!((ge=window.navigator)!=null&&ge.webdriver))try{const Ge=document.createElement("iframe");Ge.style.display="none",Ge.src=Ae.connection.launch_uri,document.body.appendChild(Ge),setTimeout(()=>{try{Ge.remove()}catch{}},2500)}catch{}}catch(Ae){ue(Ge=>({...Ge,busy:!1,error:Ae.message}))}}}async function St(C){if(!(!e||!C)){ue(U=>({...U,ending:!0,error:""}));try{await ze.endRemoteSession(e,C),Ce(U=>U&&{...U,active_session:null}),ue({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),Be({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),q()}catch(U){ue(ge=>({...ge,ending:!1,error:U.message}))}}}S.useEffect(()=>()=>{en.current&&clearTimeout(en.current)},[]);const Cs=!!(Ie||We!=null&&We.open||wt.open||sr||_.open);S.useEffect(()=>{if(!Cs)return;function C(U){U.key==="Escape"&&(Ie?Hn():_.open?ue(ge=>({...ge,open:!1})):We!=null&&We.open?ht(null):wt.open?Et({open:!1,task:null}):sr&&Tn(!1))}return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[Cs,Ie,We==null?void 0:We.open,wt.open,sr]),S.useEffect(()=>{Qe==="CHAT"&&Bn.current&&(Bn.current.scrollTop=Bn.current.scrollHeight)},[l.length,Qe]);const ir=((fn=s==null?void 0:s.machine)==null?void 0:fn.id)||null,un=Math.max(0,Number(((Te=s==null?void 0:s.machine)==null?void 0:Te.pending_messages_count)||0)),it=S.useRef("");S.useEffect(()=>{cn(!1),ut(null),it.current=""},[ir]),S.useEffect(()=>{if(Qe!=="CHAT"||rt||!ir||un<=0||!W||(f==null?void 0:f.role)==="VIEWER")return;const C=`${ir}:${un}:${l.length}`;it.current!==C&&(it.current=C,W(ir))},[Qe,rt,ir,un,l.length,W,f==null?void 0:f.role]),S.useEffect(()=>{h!=null&&h.tab&&["DIAG","ACTIONS","CHAT"].includes(h.tab)&&(It(h.tab),ln(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const at=((jt=s==null?void 0:s.tasks)==null?void 0:jt[0])||null;S.useEffect(()=>{if(!(!at||!Ie)&&(Ie.taskId===at.task_id||Ie.taskCode===at.task_code&&Ie.status==="RUNNING")&&at.output_summary){const C={...Ie,taskId:at.task_id,status:at.status||"COMPLETED",summary:be(at.output_summary),timestamp:new Date(at.completed_at||at.issued_at||Date.now()).toLocaleTimeString("pt-BR")};ot(C),ut(C),Be({type:"ok",text:`${Ie.title}: ${be(at.output_summary)}`})}},[at==null?void 0:at.task_id,at==null?void 0:at.status,at==null?void 0:at.output_summary]);function Un(C,U){var Ae;const ge=String(U||"").trim();ge&&((Ae=navigator==null?void 0:navigator.clipboard)!=null&&Ae.writeText&&navigator.clipboard.writeText(ge).catch(()=>{}),rr(C),en.current&&clearTimeout(en.current),en.current=setTimeout(()=>rr(null),1800))}const ee=(s==null?void 0:s.machine)||null;if(!ee)return r.jsx(wh,{$collapsed:rt,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(Sh,{style:{borderBottom:"none"},children:[r.jsx(jh,{children:"Aguardando agentes"}),r.jsx(Nh,{children:"Nenhuma estação selecionada"}),r.jsx(Eh,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:Sr=[],telemetry:ar=[],telemetryHistory:Mr=[]}=s,An=ar.length>0?ar:Mr,Rt=An[0]||null,dn=Number(ee.cpu_usage_pct)>0?Number(ee.cpu_usage_pct):Number((Rt==null?void 0:Rt.cpu_usage_pct)||0),pn=Number(ee.ram_usage_pct)>0?Number(ee.ram_usage_pct):Number((Rt==null?void 0:Rt.ram_usage_pct)||0),Wn=Number(ee.disk_usage_pct)>0?Number(ee.disk_usage_pct):Number((Rt==null?void 0:Rt.disk_usage_pct)||0),Qt=Number(ee.temperature_c)>0?Number(ee.temperature_c):Number((Rt==null?void 0:Rt.temperature_c)||0),no=fe.colors.status[ee.health_status]||fe.colors.status.NORMAL,zr=fe.colors.statusBg[ee.health_status]||"rgba(30, 36, 32, 0.06)",tn=Math.max(0,Number(ee.idle_seconds||0)),Sn=ee.health_status==="OFFLINE",ns=ee.last_seen_at?Math.max(0,Math.floor((wn-new Date(ee.last_seen_at).getTime())/1e3)):0,Jo=ee.last_seen_at?Math.max(0,Math.floor((wn-new Date(ee.last_seen_at).getTime())/1e3)):0,Lr=!Sn&&tn>0?tn+Math.min(Jo,3):tn,rs=hd(ee.agent_version,"2.3.0"),$s=Mi(ee.uptime_seconds||0,!1),jn=Sn?ns>=86400?{badge:"Inativo >24h",alertIcon:!0,color:fe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Mi(ns)}`}:{badge:"Offline",alertIcon:!1,color:fe.colors.status.OFFLINE,bg:fe.colors.bgSurfaceSubtle,headline:`Desligado há ${Mi(ns)}`}:Lr>=86400?{badge:"Inativo >24h",alertIcon:!0,color:fe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Mi(Lr)}`}:rs?{badge:vh(ee.agent_version||"2.2.0"),alertIcon:!1,color:fe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:Lr<180?{badge:`Ligado ${$s}`,alertIcon:!1,color:fe.colors.status.NORMAL,bg:fe.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${$s}`,alertIcon:!1,color:fe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Mi(Lr)}`};async function ro(){Me(!0),Be(null);try{const C=await te(ee.id);Be({type:"ok",text:C.message||"Telemetria atualizada em tempo real."})}catch(C){Be({type:"err",text:`Falha na coleta: ${C.message}`})}finally{Me(!1)}}async function jr(C){if(C.preventDefault(),!(!me.trim()||!O)){Re(!0);try{await O(ee.id,me.trim()),Be({type:"ok",text:`Mensagem enviada para ${ee.hostname}.`}),he("")}catch(U){Be({type:"err",text:`Falha ao enviar mensagem: ${U.message}`})}finally{Re(!1)}}}async function st(C){const U=C.target.value;if(!U||!E)return;const[ge,Ae]=U.split(":").map(Number);if(!(!ge||!Ae))try{await E(ee.id,{unitId:ge,sectorId:Ae}),cn(!1),Be({type:"ok",text:"Localização da estação atualizada."})}catch(Ge){Be({type:"err",text:`Erro ao mover estação: ${Ge.message}`})}}async function Zo(C){if(C.code==="INSTALL_APPROVED_PRINTER"){Vn(C);return}if(C.code==="REBOOT_WORKSTATION"){Et({open:!0,task:C});return}await kn(C)}async function kn(C,U={}){var Vt,Le;const Ae=Ii(C).label||be(C.title),Ge=++or.current,Ct=Ye=>{ut(Ye),wr.current!==Ge&&ot(Ye)};ne(C.code),Be({type:"busy",text:`Executando "${Ae}" em ${ee.hostname}...`});const nn={taskId:null,taskCode:C.code,title:Ae,status:"RUNNING",summary:`Enviando "${Ae}" para o Agente Windows (${ee.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:C,paramsRef:U};ot(nn),ut(nn);try{if(C.code==="SYNC_TELEMETRY_NOW"&&te){const kt=await te(ee.id),At=`Estação: ${ee.hostname} | IPv4: ${ee.ip_address} | CPU: ${dn.toFixed(1)}% | RAM: ${pn.toFixed(1)}% | Disco: ${Wn.toFixed(1)}% | Temperatura: ${Qt>0?`${Qt.toFixed(1)}°C`:"N/D"}`;Be({type:"ok",text:kt.message||At}),Ct({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:C.code,title:Ae,status:"COMPLETED",summary:At,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:C,paramsRef:U});return}if(C.code==="UPDATE_AGENT"&&re){const At=(await re(ee.id)).message||"Atualização OTA silenciosa despachada para o computador.";Be({type:"ok",text:`${Ae}: ${At}`}),Ct({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:C.code,title:Ae,status:"COMPLETED",summary:At,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:C,paramsRef:U});return}const Ye=await z({machineId:ee.id,taskCode:C.code,parameters:U}),Xt=((Vt=Ye==null?void 0:Ye.task)==null?void 0:Vt.status)||"DISPATCHED",Tt=Xt==="DISPATCHED"||Xt==="PENDING";Be({type:Tt?"busy":Xt==="FAILED"?"err":"ok",text:Tt?`Ordem enfileirada para ${ee.hostname} (aguardando execução real do agente).`:`Retorno de ${ee.hostname}: ${be(((Le=Ye==null?void 0:Ye.task)==null?void 0:Le.output_summary)||Xt)}`}),Ye!=null&&Ye.task&&Ct({taskId:Ye.task.task_id,taskCode:Ye.task.task_code,title:Ae,status:Xt,summary:be(Ye.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ye.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:C,paramsRef:U})}catch(Ye){Be({type:"err",text:`Falha: ${Ye.message}`}),Ct({taskId:null,taskCode:C.code,title:Ae,status:"FAILED",summary:`Erro ao despachar comando: ${Ye.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:C,paramsRef:U})}finally{ne(null)}}async function Vn(C){ht({open:!0,task:C,loading:!0,printers:[],selectedId:null,error:null});try{const U=J?await J(ee.unit_id,ee.id):[];ht(ge=>{var Ae;return ge&&{...ge,loading:!1,printers:U,selectedId:((Ae=U[0])==null?void 0:Ae.id)??null,error:U.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(U){const ge=String((U==null?void 0:U.message)||""),Ae=/Rota n[ãa]o encontrada|404/i.test(ge);ht(Ge=>Ge&&{...Ge,loading:!1,error:Ae?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ge}`})}}async function ss(){if(!We)return;const C=We.printers.find(ge=>ge.id===We.selectedId);if(!C)return;const U=We.task;ht(null),await kn(U,{printer_ip:C.ip_address,printer_name:C.name})}async function so(){const C=wt.task;Et({open:!1,task:null}),C&&await kn(C)}const et=i.length>0&&!!E&&(f==null?void 0:f.role)!=="VIEWER";return r.jsxs(r.Fragment,{children:[r.jsxs(wh,{$collapsed:rt,"aria-label":"Painel inspetor do computador",children:[r.jsxs(Sh,{children:[r.jsxs(k1,{children:[r.jsxs(N1,{children:[r.jsxs(jh,{children:["#",ee.id," · ",vh(ee.agent_version)]}),r.jsxs(kh,{$color:no,$bgColor:zr,children:[r.jsx("span",{className:"dot"}),j1[ee.health_status]||ee.health_status]})]}),r.jsxs(E1,{children:[r.jsx(Kr,{type:"button",onClick:le,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(Ly,{size:15})}),r.jsx(Kr,{type:"button","data-desktop-only-tool":"true",onClick:()=>ln(C=>!C),title:rt?"Expandir painel":"Recolher painel","aria-label":rt?"Expandir painel":"Recolher painel",children:rt?r.jsx(vd,{size:15}):r.jsx(Zu,{size:15})}),I&&(f==null?void 0:f.role)!=="VIEWER"&&r.jsx(Kr,{type:"button",$danger:!0,onClick:()=>Tn(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(Cl,{size:15})}),Y&&r.jsx(Kr,{type:"button","data-drawer-close":"true",onClick:Y,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(es,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(Nh,{children:be(ee.hostname)}),r.jsxs(Eh,{children:[r.jsxs("span",{className:"loc-text",title:`${be(ee.unit_name)} · ${be(ee.sector_name)}`,children:[be(ee.unit_name)," · ",be(ee.sector_name)]}),et&&!rt&&r.jsxs(_1,{type:"button",$open:Ut,onClick:()=>cn(C=>!C),"aria-expanded":Ut,title:"Mover estação para outra unidade ou setor",children:[r.jsx(Il,{size:11}),r.jsx("span",{children:Ut?"Fechar":"Mover"})]})]})]}),Ut&&et&&!rt&&r.jsx(C1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${ee.unit_id}:${ee.sector_id}`,onChange:st,children:i.map(C=>(C.sectors||[]).map(U=>r.jsxs("option",{value:`${C.id}:${U.id}`,children:[be(C.name)," — ",be(U.name)]},`${C.id}:${U.id}`)))}),r.jsxs($1,{$bg:jn.bg,$color:jn.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:jn.headline})]}),r.jsxs("span",{className:"act-right",children:[jn.alertIcon&&r.jsx(eo,{size:12}),r.jsx("span",{children:jn.badge})]})]})]}),!rt&&r.jsxs(I1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(Nu,{type:"button",role:"tab","aria-selected":Qe==="DIAG",$active:Qe==="DIAG",onClick:()=>It("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(Nu,{type:"button",role:"tab","aria-selected":Qe==="ACTIONS",$active:Qe==="ACTIONS",onClick:()=>It("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:d.length})]}),O&&r.jsxs(Nu,{type:"button",role:"tab","aria-selected":Qe==="CHAT",$active:Qe==="CHAT",$highlight:un>0,"data-drawer-chat-tab":"true",onClick:()=>It("CHAT"),children:[r.jsx("span",{children:"Chat"}),un>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:un})]})]}),r.jsxs(R1,{ref:Qe==="CHAT"?Bn:null,children:[(rt||Qe==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsxs(T1,{children:[r.jsxs(rl,{$tone:tl(dn,80,92),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[dn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,dn)}%`,background:nl(dn,80,92)}})})]}),r.jsxs(rl,{$tone:tl(pn,80,92),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[pn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,pn)}%`,background:nl(pn,80,92,fe.colors.brandPrimaryLight)}})})]}),r.jsxs(rl,{$tone:tl(Wn,82,92),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[Wn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Wn)}%`,background:nl(Wn,82,92,fe.colors.status.OFFLINE)}})})]}),r.jsxs(rl,{$tone:Qt>0?tl(Qt,75,85):fe.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:Qt>0?`${Qt.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Qt>0?Math.min(100,Qt/95*100):0}%`,background:nl(Qt,75,85,fe.colors.brandPrimaryLight)}})})]})]}),Sn&&r.jsxs(M1,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",ee.last_seen_at?new Date(ee.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!rt&&r.jsxs(r.Fragment,{children:[r.jsx(ob,{telemetryHistory:An}),r.jsxs(P1,{children:[r.jsxs(Qr,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(_u,{type:"button",$copied:vt==="ip",onClick:()=>Un("ip",ee.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:ee.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:vt==="ip"?r.jsx(Zn,{size:13}):r.jsx(Bo,{size:12})})]})})]}),r.jsxs(Qr,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:ee.mac_address?r.jsxs(_u,{type:"button",$copied:vt==="mac",onClick:()=>Un("mac",ee.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:ee.mac_address}),r.jsx("span",{className:"copy-ico",children:vt==="mac"?r.jsx(Zn,{size:13}):r.jsx(Bo,{size:12})})]}):r.jsx("span",{style:{color:fe.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Qr,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:ee.spooler_running?fe.colors.status.NORMAL:fe.colors.status.CRITICAL},children:[r.jsx(Es,{size:13}),r.jsx("span",{children:ee.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(Qr,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[be(ee.manufacturer||"N/D")," ",be(ee.model||"")]})]}),r.jsxs(Qr,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:ee.serial_number?r.jsxs(_u,{type:"button",$copied:vt==="serial",onClick:()=>Un("serial",ee.serial_number),title:`Copiar serial (confiança ${ee.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:ee.serial_number}),r.jsx("span",{style:{color:fe.colors.textMuted,fontSize:"0.68rem"},children:ee.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:vt==="serial"?r.jsx(Zn,{size:13}):r.jsx(Bo,{size:12})})]}):r.jsx("span",{style:{color:fe.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Qr,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(f==null?void 0:f.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:K,value:Gm(ee),onChange:async C=>{const U=C.target.value;if(!(!e||!tt)){v(!0);try{await ze.updateMachineChassisType(e,tt,U),Be({type:"ok",text:`Tipo atualizado para ${yh(U)} (mapa 3D e energia sincronizados).`})}catch(ge){Be({type:"err",text:ge.message})}finally{v(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${fe.colors.borderStrong}`,background:fe.colors.bgSurface,color:fe.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:x1.map(C=>r.jsx("option",{value:C.value,children:C.label},C.value))}):r.jsx("span",{children:yh(ee)})})]}),r.jsxs(Qr,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:be(ee.cpu_model||ee.processor||"Não informado")})]}),r.jsxs(Qr,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[(Number(ee.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",ee.disk_total_gb||0," GB ",ee.disk_type||"N/D"]})]}),r.jsxs(Qr,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:be(ee.os_version||"Windows")})]})]}),ye&&(()=>{var Vt,Le,Ye,Xt;const C=ye.live_estimate||{},U=ye.installed_projection||{},ge=ye.period_summary||{},Ae=ye.hardware_profile||{},Ge=(f==null?void 0:f.role)==="ADMIN_N2",Ct=Ae.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Ae.power_plan==="POWER_SAVER"?"Economia":Ae.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function nn(Tt=!1){if(!(!e||!tt)){D(!0);try{const kt=await ze.updateMachineEnergyCalibration(e,tt,Tt?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:_e.idle!==""?Number(_e.idle):null,custom_active_watts:_e.active!==""?Number(_e.active):null});kt!=null&&kt.detail&&G(kt.detail),Pe(!1),Be({type:"ok",text:Tt?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(kt){Be({type:"err",text:kt.message})}finally{D(!1)}}}return r.jsxs(_h,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(js,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:C.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:C.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:C.total_watts>0?`${Math.round(C.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(ge.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ge.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(U.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(U.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:ge.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(ge.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ge.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((Vt=C.breakdown)==null?void 0:Vt.cpu_watts)||0),"W · Plataforma"," ",Math.round((((Le=C.breakdown)==null?void 0:Le.platform_watts)||0)+(((Ye=C.breakdown)==null?void 0:Ye.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((Xt=C.breakdown)==null?void 0:Xt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Ct})]}),Array.isArray(C.warnings)&&C.warnings.length>0&&r.jsx("div",{className:"ps-event",children:C.warnings[0]}),ae&&Ge?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:_e.idle,onChange:Tt=>ke(kt=>({...kt,idle:Tt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:_e.active,onChange:Tt=>ke(kt=>({...kt,active:Tt.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:R,onClick:()=>nn(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:R,onClick:()=>Pe(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:R,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>nn(!1),children:R?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[ye.city_name||"Ipojuca - PE"," · R$ ",Number(ye.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),Ge&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>Pe(!0),children:"Calibrar (W)"})]})]})})()]})]}),!rt&&Qe==="ACTIONS"&&(()=>{var kt,At,Er,Fr,Dr,Pn;const C=bh.map(nt=>({...nt,items:d.filter(mt=>Ii(mt).group===nt.id)})).filter(nt=>nt.items.length>0&&(Ot==="ALL"||Ot===nt.id)),U=((kt=ie==null?void 0:ie.sync)==null?void 0:kt.status)||"NONE",ge=U==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:U==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:U==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Ae=((At=ie==null?void 0:ie.blocked_domains)==null?void 0:At.length)||0,Ge=((Er=ie==null?void 0:ie.blocked_apps)==null?void 0:Er.length)||0,Ct=((Fr=ie==null?void 0:ie.allowed_domains)==null?void 0:Fr.length)||0,nn=(f==null?void 0:f.role)==="ADMIN_N2"&&!!A,Vt=(f==null?void 0:f.role)==="ADMIN_N2"||(f==null?void 0:f.role)==="TECH_N1",Le=(xe==null?void 0:xe.active_session)||null,Ye=!!(xe!=null&&xe.can_connect),Xt=!!(xe!=null&&xe.config_enabled),Tt=Le?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:Xt?xe!=null&&xe.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Ye?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[xe&&r.jsxs(L1,{$active:!!Le,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(el,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":Le?"ACTIVE":Xt?Ye?"READY":xe.last_error?"ERROR":"PENDING":"DISABLED",style:{background:Tt.bg,color:Tt.color},children:Tt.label})]}),r.jsx("div",{className:"ra-meta",children:Ye?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:sl(xe.rustdesk_id)}),xe.rustdesk_version?` · v${xe.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):Xt?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),xe.last_error&&r.jsx("div",{className:"ra-error",children:be(xe.last_error)}),Le&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:be(Le.user_name||"TI")}),Le.reason?` · ${be(Le.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:Vt?r.jsxs(r.Fragment,{children:[Ye?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>ue({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(el,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):B&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:fe.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>B(),children:"Configurar Acesso Remoto"}),Le&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:_.ending,onClick:()=>St(Le.session_uuid),children:[r.jsx(js,{size:12}),r.jsx("span",{children:_.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:fe.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),ie&&r.jsxs(_h,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[Ae+Ge>0?r.jsx(Vy,{size:13}):r.jsx(wd,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":U,style:{background:ge.bg,color:ge.color},children:ge.label})]}),r.jsx("div",{className:"ps-counts",children:Ae+Ge>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:Ae})," ",Ae===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:Ge})," ",Ge===1?"programa bloqueado":"programas bloqueados",Ct>0?` · ${Ct} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),U==="ERROR"&&((Dr=ie.sync)==null?void 0:Dr.last_error)&&r.jsx("div",{className:"ps-error",children:be(ie.sync.last_error)}),((Pn=ie.sync)==null?void 0:Pn.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",be(ie.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(ie.matched_policies||[]).length>0?`Regras: ${ie.matched_policies.map(nt=>be(nt.name)).slice(0,2).join(", ")}${ie.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),nn&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>A(ee),children:"Gerenciar bloqueios"})]})]}),r.jsxs(B1,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(H1,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(Ch,{type:"button",$active:Ot==="ALL",onClick:()=>nr("ALL"),children:["Todas (",d.length,")"]}),bh.map(nt=>r.jsx(Ch,{type:"button",$active:Ot===nt.id,onClick:()=>nr(nt.id),children:nt.id==="SYSTEM"?"Sistema":nt.label},nt.id))]}),C.map(nt=>r.jsxs(U1,{children:[r.jsxs(W1,{children:[r.jsx("span",{children:nt.label}),r.jsx("span",{className:"grp-count",children:nt.items.length})]}),r.jsx(V1,{children:nt.items.map(mt=>{const Gn=mt.permittedForCurrentUser,Mn=pe===mt.code,Nn=Ii(mt),ei=Nn.Icon,oo=mt.riskLevel==="MEDIUM"||mt.riskLevel==="HIGH";return r.jsxs(G1,{type:"button",$risk:mt.riskLevel,disabled:!Gn||Mn,onClick:()=>Zo(mt),title:be(mt.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(ei,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:Nn.label}),r.jsx("span",{className:"act-sub",children:Nn.subtitle})]}),r.jsx("span",{className:"act-trail",children:Gn?Mn?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[oo&&r.jsx("span",{className:"act-risk-pill",children:W0[mt.riskLevel]||mt.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(Zu,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},mt.code)})})]},nt.id))]})})(),!rt&&Qe==="CHAT"&&O&&r.jsx(Y1,{children:l.length===0?r.jsxs(K1,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(C=>{const U=C.direction==="SERVER_TO_CLIENT",ge=C.created_at?new Date(C.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(Q1,{$fromTi:U,children:r.jsxs(X1,{$fromTi:U,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:be(C.sender)}),ge&&r.jsx("span",{className:"cb-time",children:ge})]}),r.jsx("div",{children:be(C.message)}),U&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(C.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(Yy,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(_s,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},C.id)})})]}),!rt&&Qe==="DIAG"&&r.jsx(Eu,{children:r.jsxs(z1,{type:"button",onClick:ro,disabled:ce,children:[r.jsx($l,{size:14}),r.jsx("span",{children:ce?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!rt&&Qe==="ACTIONS"&&(()=>{const C=Sr[0]||null,U=Lt||(C?{taskId:C.task_id,taskCode:C.task_code,title:Ii({code:C.task_code,title:C.task_code}).label,status:C.status||"COMPLETED",summary:be(C.output_summary||"Execução registrada no histórico."),timestamp:new Date(C.completed_at||C.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(Ge=>Ge.code===C.task_code)||null}:null),ge=U?Ih(U.status):null,Ae=U&&(U.status==="RUNNING"||U.status==="DISPATCHED"||U.status==="PENDING");return r.jsx(Eu,{children:r.jsxs(q1,{$tone:ge?ge.color:fe.colors.textMuted,$pulsing:!!Ae,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:U?`Última ação: ${U.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:U?`${ge.label} · ${U.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),U&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>ot(U),children:"Ver retorno"})]})})})(),!rt&&Qe==="CHAT"&&O&&r.jsx(Eu,{children:(f==null?void 0:f.role)!=="VIEWER"?r.jsxs(J1,{onSubmit:jr,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:me,onChange:C=>he(C.target.value)}),r.jsxs("button",{type:"submit",disabled:we||!me.trim(),children:[r.jsx(Fy,{size:13}),r.jsx("span",{children:"Enviar"})]})]}):r.jsx("div",{style:{fontSize:"0.74rem",color:fe.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(We==null?void 0:We.open)&&r.jsx(Ri,{onClick:()=>ht(null),children:r.jsxs(Ti,{onClick:C=>C.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(Ai,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Pi,{$tone:"brand",children:r.jsx(Es,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:be(ee.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:ee.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Kr,{type:"button",onClick:()=>ht(null),"aria-label":"Fechar",children:r.jsx(es,{size:15})})})]}),We.loading&&r.jsxs($h,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(_s,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),We.error&&r.jsx(Ao,{$tone:"danger",children:We.error}),!We.loading&&We.printers.length>0&&r.jsx(nb,{children:We.printers.map(C=>{const U=C.id===We.selectedId;return r.jsxs(rb,{$selected:U,$source:C.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:U,onChange:()=>ht(ge=>ge&&{...ge,selectedId:C.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(Es,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:C.name}),r.jsx("span",{className:"pr-tag",children:C.source==="NETWORK"?"Rede":C.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[C.ip_address,C.model?` · ${C.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:U&&r.jsx(Zn,{size:11,strokeWidth:2.4})})]},C.id)})}),r.jsxs(Po,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(bn,{type:"button",onClick:()=>ht(null),children:"Cancelar"}),r.jsx(bn,{type:"button",$variant:"primary",disabled:!We.selectedId,onClick:ss,children:"Instalar impressora"})]})]})]})}),wt.open&&r.jsx(Ri,{onClick:()=>Et({open:!1,task:null}),children:r.jsxs(Ti,{onClick:C=>C.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[r.jsxs(Ai,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Pi,{$tone:"danger",children:r.jsx(js,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Requer confirmação"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Kr,{type:"button",onClick:()=>Et({open:!1,task:null}),"aria-label":"Fechar",children:r.jsx(es,{size:15})})})]}),r.jsxs($u,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:be(ee.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:ee.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),r.jsx(Ao,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(Po,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(bn,{type:"button",onClick:()=>Et({open:!1,task:null}),children:"Cancelar"}),r.jsxs(bn,{type:"button",$variant:"danger",onClick:so,children:[r.jsx(js,{size:13}),r.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),Ie&&(()=>{const U=Ii({code:Ie.taskCode,title:Ie.title}).Icon,ge=Ih(Ie.status),Ae=sb(Ie.summary),Ge=Ie.status==="RUNNING"||Ie.status==="DISPATCHED"||Ie.status==="PENDING",Ct=Ie.status==="FAILED"||Ie.status==="EXPIRED",nn=Ct?"error":Ge?"active":"done",Vt=Ct?"error":Ge?"pending":"done";return r.jsx(Ri,{onClick:Hn,children:r.jsxs(Ti,{onClick:Le=>Le.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${Ie.title}`,children:[r.jsxs(Ai,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Pi,{$tone:ge.tone==="danger"?"danger":ge.tone==="warning"?"warning":"brand",children:r.jsx(U,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:Ie.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:be(ee.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:ee.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:Ie.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(kh,{$color:ge.color,$bgColor:ge.bg,children:[r.jsx("span",{className:"dot"}),ge.label]}),r.jsx(Kr,{type:"button",onClick:Hn,"aria-label":"Fechar",children:r.jsx(es,{size:15})})]})]}),r.jsxs(Z1,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Cu,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(Zn,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Cu,{$state:nn,children:[r.jsx("span",{className:"st-mark",children:nn==="done"?r.jsx(Zn,{size:10,strokeWidth:2.5}):nn==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:nn==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Cu,{$state:Vt,children:[r.jsx("span",{className:"st-mark",children:Vt==="done"?r.jsx(Zn,{size:10,strokeWidth:2.5}):Vt==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:Vt==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Ae.structured?r.jsx(eb,{children:Ae.items.map((Le,Ye)=>r.jsxs(tb,{children:[r.jsx("dt",{children:Le.label}),r.jsx("dd",{children:Le.value})]},Ye))}):r.jsxs($h,{$tone:ge.tone==="danger"?"danger":ge.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Ct?r.jsx(eo,{size:16}):Ge?r.jsx(_s,{size:16}):r.jsx(Zn,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:ge.lead}),r.jsx("span",{className:"on-msg",children:Ae.message})]})]}),r.jsxs(Po,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(bn,{type:"button",$variant:"ghost",$copied:vt==="report",onClick:()=>Un("report",Ae.message),title:"Copiar saída completa da tarefa",children:[vt==="report"?r.jsx(Zn,{size:13}):r.jsx(Bo,{size:13}),r.jsx("span",{children:vt==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[Ie.taskRef&&!Ge&&r.jsxs(bn,{type:"button",onClick:()=>kn(Ie.taskRef,Ie.paramsRef||{}),children:[r.jsx($l,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(bn,{type:"button",$variant:"primary",onClick:Hn,children:"Fechar"})]})]})]})})})(),sr&&r.jsx(Ri,{onClick:()=>Tn(!1),children:r.jsxs(Ti,{onClick:C=>C.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(Ai,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Pi,{$tone:"danger",children:r.jsx(Cl,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover equipamento do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação permanente"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Registrada na auditoria"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Kr,{type:"button",onClick:()=>Tn(!1),"aria-label":"Fechar",children:r.jsx(es,{size:15})})})]}),r.jsxs($u,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:be(ee.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:ee.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:be(ee.sector_name||"N/D")})]})]}),r.jsx(Ao,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),r.jsxs(Po,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(bn,{type:"button",onClick:()=>Tn(!1),children:"Cancelar"}),r.jsx(bn,{type:"button",$variant:"danger",onClick:async()=>{Tn(!1),I&&await I(ee.id)},children:"Confirmar remoção"})]})]})]})}),_.open&&r.jsx(Ri,{onClick:()=>!_.busy&&!_.ending&&ue(C=>({...C,open:!1})),children:r.jsxs(Ti,{onClick:C=>C.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(Ai,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Pi,{$tone:"brand",children:r.jsx(el,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:_.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:be(ee.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",sl(((os=_.connection)==null?void 0:os.rustdesk_id)||(xe==null?void 0:xe.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Kr,{type:"button",onClick:()=>ue(C=>({...C,open:!1})),"aria-label":"Fechar",children:r.jsx(es,{size:15})})})]}),_.error&&r.jsx(Ao,{$tone:"danger",children:_.error}),_.step==="CONFIRM"?r.jsxs("form",{onSubmit:Ze,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs($u,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:be(ee.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:sl(xe==null?void 0:xe.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(xe==null?void 0:xe.server_host)||"Self-Hosted"})]})]}),r.jsxs(O1,{children:[r.jsx("label",{htmlFor:"remote-session-reason",children:"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),r.jsx("input",{id:"remote-session-reason",type:"text",maxLength:255,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:_.reason,onChange:C=>ue(U=>({...U,reason:C.target.value}))})]}),r.jsx(Ao,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(Po,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(bn,{type:"button",disabled:_.busy,onClick:()=>ue(C=>({...C,open:!1})),children:"Cancelar"}),r.jsx(bn,{type:"submit",$variant:"primary",disabled:_.busy,"data-remote-confirm-connect":"true",children:_.busy?"Abrindo sessão...":"Conectar agora"})]})]})]}):r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Ao,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(D1,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((Or=_.connection)==null?void 0:Or.launch_uri)||"#","data-remote-launch-uri":((kr=_.connection)==null?void 0:kr.launch_uri)||"",children:[r.jsx(el,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((hn=_.connection)==null?void 0:hn.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(F1,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:sl((Nr=_.connection)==null?void 0:Nr.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((Wt=_.connection)==null?void 0:Wt.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(Wy,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:_.showPassword?((Ft=_.connection)==null?void 0:Ft.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(bn,{type:"button",onClick:()=>ue(C=>({...C,showPassword:!C.showPassword})),children:[_.showPassword?r.jsx(Hm,{size:13}):r.jsx(Bm,{size:13}),r.jsx("span",{children:_.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(bn,{type:"button",$copied:_.copiedPass,onClick:()=>{var C,U;(C=_.connection)!=null&&C.session_password&&((U=navigator.clipboard)==null||U.writeText(_.connection.session_password).catch(()=>{}),ue(ge=>({...ge,copiedPass:!0})),setTimeout(()=>ue(ge=>({...ge,copiedPass:!1})),1800))},children:[_.copiedPass?r.jsx(Zn,{size:13}):r.jsx(Bo,{size:13}),r.jsx("span",{children:_.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(Po,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:fe.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(bn,{type:"button",disabled:_.ending,onClick:()=>ue(C=>({...C,open:!1})),children:"Manter aberta"}),r.jsxs(bn,{type:"button",$variant:"danger",disabled:_.ending,"data-remote-end-session":"true",onClick:()=>{var C;return St((C=_.session)==null?void 0:C.session_uuid)},children:[r.jsx(js,{size:13}),r.jsx("span",{children:_.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const Rh={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},Th={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},Ah={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function ab(e,s=15){switch(e){case"PRINTER":return r.jsx(Es,{size:s});case"SWITCH":return r.jsx(Sd,{size:s});case"ROUTER":case"ACCESS_POINT":return r.jsx(Um,{size:s});case"UPS":return r.jsx(js,{size:s});default:return r.jsx(Wo,{size:s})}}function lb(e){if(e==null||Number.isNaN(Number(e)))return"—";const s=Math.max(0,Math.floor(Number(e))),i=Math.floor(s/86400),l=Math.floor(s%86400/3600),d=Math.floor(s%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const cb=N.div`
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
`,Ph=N.span`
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
`,Xr=N.section`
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
`,Mh=N.div`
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
`,Jr=N.button`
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
`,ol=N.div`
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
`,zh=N.div`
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
`;function Nb({token:e,deviceId:s,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:f,onDeletedDevice:h,onUpdatedDevice:y,onOpenUnitInMap:b,onOpenProbeMachine:F}){var ce,Me,me,he,we,Re;const[A,B]=S.useState(null),[z,J]=S.useState(30),[te,re]=S.useState(!0),[O,W]=S.useState(!1),[E,I]=S.useState(!1),[le,Y]=S.useState(null),pe=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",ne=(i==null?void 0:i.role)==="ADMIN_N2",ie=S.useCallback(async()=>{if(!(!e||!s))try{const M=await ze.getNetworkDeviceDetail(e,s,z);B(M)}catch(M){Y({tone:"danger",text:M.message||"Falha ao carregar ativo de rede."})}finally{re(!1)}},[e,s,z]);if(S.useEffect(()=>{re(!0),Y(null),ie()},[ie,l]),!s)return null;const g=(A==null?void 0:A.device)||null,xe=(A==null?void 0:A.snapshots)||[],Ce=(A==null?void 0:A.alerts)||[],ye=(A==null?void 0:A.unit_probe)||null,G=(A==null?void 0:A.print_audit)||null,ae=(g==null?void 0:g.metrics)||{},Pe=Rh[g==null?void 0:g.device_type]||Rh.OTHER,_e=g!=null&&g.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:Th[g==null?void 0:g.health_status]||Th.UNKNOWN,ke=()=>{var Be;const M=(g==null?void 0:g.ip_address)||(g==null?void 0:g.hostname);M&&((Be=navigator.clipboard)==null||Be.writeText(M).catch(()=>{}),I(!0),setTimeout(()=>I(!1),1800))},R=async()=>{var M;if(!(!g||O)){W(!0),Y(null);try{const Be=await ze.probeNetworkDeviceNow(e,g.id);Y({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((M=Be.probe_machine)==null?void 0:M.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Be){Y({tone:"danger",text:Be.message})}finally{W(!1)}}},D=async()=>{if(!(!g||O)){W(!0),Y(null);try{const M=!g.maintenance_mode,Be=await ze.updateNetworkDevice(e,g.id,{maintenance_mode:M});Y({tone:"ok",text:M?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),y==null||y(Be.device),await ie()}catch(M){Y({tone:"danger",text:M.message})}finally{W(!1)}}},K=async M=>{try{await ze.acknowledgeNetworkAlert(e,M),await ie()}catch(Be){Y({tone:"danger",text:Be.message})}},v=async(M,Be)=>{if(!(!pe||O||!M)){W(!0),Y(null);try{await ze.dispatchAuthorizedTask(e,{machineId:M,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(g==null?void 0:g.name)||(g==null?void 0:g.ip_address)})`}),Y({tone:"ok",text:`Reinício do Spooler enviado para ${Be||"a estação"}. A fila deve normalizar em instantes.`})}catch(Ie){Y({tone:"danger",text:Ie.message||"Falha ao reiniciar spooler."})}finally{W(!1)}}},_=async()=>{if(!(!g||!ne||O)&&window.confirm(`Remover "${g.name}" (${g.ip_address||g.hostname||"sem IP"}) do monitoramento?`)){W(!0);try{await ze.deleteNetworkDevice(e,g.id),h==null||h(g.id),d==null||d()}catch(M){Y({tone:"danger",text:M.message}),W(!1)}}},ue=Math.max(20,...xe.map(M=>M.latency_ms!==null&&M.latency_ms!==void 0?Number(M.latency_ms):0));return r.jsx(cb,{onClick:d,"data-network-drawer":"true",children:r.jsxs(ub,{onClick:M=>M.stopPropagation(),children:[r.jsxs(db,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[ab(g==null?void 0:g.device_type,13),Pe.label,g!=null&&g.unit_name?` · ${g.unit_name}`:""]}),r.jsx("h2",{children:(g==null?void 0:g.name)||(te?"Carregando ativo...":"Ativo de Rede")}),g&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Ph,{$bg:_e.bg,$fg:_e.fg,$dot:_e.dot,children:[r.jsx("span",{className:"dot"}),_e.label]}),r.jsxs(hb,{type:"button",onClick:ke,title:g.ip_address?"Copiar endereço IP":"Copiar hostname",children:[g.ip_address||g.hostname||"Aguardando DHCP",E?r.jsx(Zn,{size:12}):r.jsx(Bo,{size:12})]}),g.hostname&&g.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:g.hostname}),g.sector_name&&r.jsx("span",{children:g.sector_name})]})]}),r.jsx(pb,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:r.jsx(es,{size:16})})]}),r.jsxs(fb,{children:[te&&!g&&r.jsx(ol,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),le&&r.jsx(ol,{$tone:le.tone,children:le.text}),g&&r.jsxs(r.Fragment,{children:[g.status_reason&&g.health_status!=="ONLINE"&&r.jsxs(ol,{$tone:g.health_status==="OFFLINE"||g.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",g.status_reason]}),r.jsxs(mb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:g.latency_ms!==null&&g.latency_ms!==void 0?`${g.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:g.packet_loss_pct!==null&&g.packet_loss_pct!==void 0?`${g.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:lb(g.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:ae.snmp_ok?"Ativo":ae.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(Xr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(wd,{size:14})," Ações operacionais"]}),(ye==null?void 0:ye.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:ye.elected_machine.hostname}),ye.failover_active?" (failover)":""]})]}),r.jsxs(bb,{children:[pe&&r.jsxs(Jr,{type:"button",$variant:"primary",onClick:R,disabled:O,children:[r.jsx($l,{size:14})," Testar agora"]}),(ye==null?void 0:ye.elected_machine)&&F&&r.jsxs(Jr,{type:"button",onClick:()=>F(ye.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(Yi,{size:14}),ye.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),g.management_url&&r.jsx(Jr,{type:"button",onClick:()=>window.open(g.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),g.sector_id&&b&&r.jsxs(Jr,{type:"button",onClick:()=>{b(g.unit_id,g.id),d==null||d()},children:[r.jsx(Il,{size:14})," Ver no Mapa 3D"]}),pe&&r.jsx(Jr,{type:"button",onClick:D,disabled:O,children:g.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),pe&&f&&r.jsxs(Jr,{type:"button",onClick:()=>f(g),children:[r.jsx(Sl,{size:14})," Editar"]}),ne&&r.jsxs(Jr,{type:"button",$variant:"danger",onClick:_,disabled:O,children:[r.jsx(Cl,{size:14})," Excluir"]})]})]}),g.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(Xr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Es,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[ae.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:ae.printer_status}),ae.page_count!==null&&ae.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(ae.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(ae.printer_errors)&&ae.printer_errors.length>0&&r.jsxs(ol,{$tone:"danger",children:[r.jsx(eo,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",ae.printer_errors.join(" · ")]}),Array.isArray(ae.toners)&&ae.toners.length>0?ae.toners.map((M,Be)=>{const Ie=M.level_pct,ot=Ie!==null&&Ie<=Number(g.toner_crit_pct??5),Lt=Ie!==null&&!ot&&Ie<=Number(g.toner_warn_pct??15),ut=M.color&&M.color.startsWith("#")?M.color:Ah[M.color]||Ah.black;return r.jsxs(Mh,{$color:ut,$warn:Lt,$crit:ot,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:M.name}),r.jsx("span",{className:"t-pct",children:Ie!==null?`${Ie}%`:M.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Ie!==null?Ie:100}%`}})})]},`${M.name}-${Be}`)}):r.jsx("span",{className:"sec-sub",children:ae.snmp_ok||ae.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(Xr,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(_s,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((ce=G==null?void 0:G.live_queue)==null?void 0:ce.length)||0," na fila das estações",(G==null?void 0:G.ipp_queued_count)!==null&&(G==null?void 0:G.ipp_queued_count)!==void 0?` · ${G.ipp_queued_count} na impressora (IPP)`:""]})]}),G!=null&&G.live_queue&&G.live_queue.length>0?G.live_queue.map(M=>r.jsxs(kb,{$err:!!M.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[M.user_name," · ",M.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[M.job_status,M.pages_total>0?` · ${M.pages_printed}/${M.pages_total} pág(s)`:""]})]}),pe&&M.machine_id&&r.jsx(Jr,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:O,onClick:()=>v(M.machine_id,M.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${M.machine_id}-${M.spooler_job_id}-${M.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(Xr,{"data-printer-audit":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Wo,{size:14})," Impressões auditadas (por quem)"]}),r.jsx(wb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(M=>r.jsx("button",{type:"button",className:z===M.d?"active":"",onClick:()=>J(M.d),children:M.label},M.d))})]}),r.jsxs(Sb,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((Me=G==null?void 0:G.totals)==null?void 0:Me.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs (",z,"d)"]}),r.jsx("span",{className:"mk-val",children:((me=G==null?void 0:G.totals)==null?void 0:me.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((he=G==null?void 0:G.totals)==null?void 0:he.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((we=G==null?void 0:G.totals)==null?void 0:we.errors_period)||0)>0?"#C81E1E":void 0},children:((Re=G==null?void 0:G.totals)==null?void 0:Re.errors_period)??0})]})]}),G!=null&&G.by_user&&G.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(jb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:G.by_user.slice(0,8).map(M=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:M.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(M.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:M.jobs_count}),r.jsx("td",{className:"num",children:M.pages_total})]},M.user_name))})]}),G.recent_jobs&&G.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),G.recent_jobs.slice(0,6).map(M=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:M.user_name})," · ",M.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:M.status==="ERROR"?"#C81E1E":"#334155"},children:[M.status==="ERROR"?"Erro":`${M.pages} pág`," ·"," ",new Date(M.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},M.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(g.device_type==="SWITCH"||g.device_type==="ROUTER"||g.device_type==="ACCESS_POINT")&&r.jsxs(Xr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Sd,{size:14})," Interfaces & Portas"]}),ae.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:ae.ports_up??0})," / ",ae.ports_total," UP"]}):null]}),Array.isArray(ae.ports)&&ae.ports.length>0?r.jsx(gb,{children:ae.ports.map(M=>r.jsxs(xb,{$up:M.status==="UP",title:`${M.name} — ${M.status}${M.speed_mbps?` (${M.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",M.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:M.name}),r.jsx("span",{className:"p-spd",children:M.status==="UP"?M.speed_mbps>=1e3?`${(M.speed_mbps/1e3).toFixed(0)} Gbps`:M.speed_mbps?`${M.speed_mbps} Mbps`:"UP":"DOWN"})]},`${M.index}-${M.name}`))}):r.jsx("span",{className:"sec-sub",children:ae.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),g.device_type==="UPS"&&r.jsxs(Xr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(js,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Ph,{$bg:ae.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:ae.on_battery?"#991B1B":"#166534",$dot:ae.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),ae.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(Mh,{$color:ae.battery_pct!==null&&ae.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:ae.battery_pct!==null&&ae.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:ae.battery_pct!==null&&ae.battery_pct!==void 0?`${ae.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${ae.battery_pct??0}%`}})})]}),r.jsxs(zh,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:ae.input_voltage!==null&&ae.input_voltage!==void 0?`${ae.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:ae.output_load_pct!==null&&ae.output_load_pct!==void 0?`${ae.output_load_pct}%`:"—"})]})]}),xe.length>0&&r.jsxs(Xr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(_s,{size:14})," Últimas ",xe.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(yb,{children:xe.map((M,Be)=>{const Ie=M.health_status==="OFFLINE"||M.health_status==="CRITICAL",ot=M.health_status==="WARNING",Lt=Ie?100:Math.max(18,Math.min(100,Math.round((M.latency_ms||3)/ue*100))),ut=Ie?"#C81E1E":ot?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${Lt}%`,background:ut},title:`${M.health_status} · ${M.latency_ms!==null?`${M.latency_ms}ms`:"sem resposta"}`},M.id||Be)})})]}),Ce.length>0&&r.jsxs(Xr,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(eo,{size:14})," Histórico de alertas (",Ce.length,")"]})}),Ce.slice(0,6).map(M=>r.jsxs(vb,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:M.message}),r.jsxs("div",{className:"a-meta",children:[M.status," · ",M.alert_type,M.acknowledged_by?` · Reconhecido por ${M.acknowledged_by}`:""]})]}),M.status==="OPEN"&&pe&&r.jsxs(Jr,{type:"button",onClick:()=>K(M.id),children:[r.jsx(qy,{size:13})," Reconhecer"]})]},M.id))]}),r.jsxs(Xr,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(zh,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:g.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:g.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:g.hostname||g.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:g.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:g.hostname&&g.mac_address?"Automático (Hostname/DNS + MAC)":g.hostname?"Automático (Hostname/DNS)":g.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(ae.open_ports)&&ae.open_ports.length>0?ae.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:g.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[g.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:g.last_checked_at?`${new Date(g.last_checked_at).toLocaleString("pt-BR")} (${g.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const Ho="__NO_NEIGHBORHOOD__",Eb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Lh={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Js(e){return be(String((e==null?void 0:e.neighborhood)||"").trim())}function Vo(e){return Js(e)||Ho}function il(e){return e===Ho?"Sem bairro":e}function Oh(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const _b=Zi`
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
`,Fh=N.button`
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
`,Tb=N.div`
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
`,Ab=N.button`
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
`,Dh=N.button`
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
    color: ${Wi};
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
`;function Db({units:e=[],selectedUnitId:s=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Pe,_e,ke;const[f,h]=S.useState(!1),[y,b]=S.useState(""),[F,A]=S.useState(0),B=S.useRef(null),z=S.useRef(null),J=S.useMemo(()=>e.find(R=>Number(R.id)===Number(s))||e[0]||null,[e,s]),te=S.useMemo(()=>{var D,K;const R=new Map;for(const v of e){const _=Vo(v),ue=R.get(_)||{key:_,label:il(_),count:0,criticalCount:0,totalMachines:0};ue.count+=1,ue.criticalCount+=Number(((D=v.summary)==null?void 0:D.CRITICAL)||0),ue.totalMachines+=Number(((K=v.summary)==null?void 0:K.total)||0),R.set(_,ue)}return[...R.values()].sort((v,_)=>v.key===Ho?1:_.key===Ho?-1:v.label.localeCompare(_.label,"pt-BR"))},[e]),re=S.useMemo(()=>i==="ALL"?"ALL":te.some(R=>R.key===i)?i:"ALL",[i,te]),O=S.useMemo(()=>re==="ALL"?e:e.filter(R=>Vo(R)===re),[e,re]),W=S.useMemo(()=>{const R=Oh(y.trim());return R?O.filter(D=>Oh(`${be(D.name)} ${D.code||""} ${Js(D)} ${Lh[D.unit_type]||D.unit_type||""}`).includes(R)):O},[O,y]),E=S.useMemo(()=>{if(!(re==="ALL"&&!y.trim()&&te.length>1))return[{key:"FLAT",label:null,items:W}];const D=new Map;for(const K of W){const v=Vo(K);D.has(v)||D.set(v,{key:v,label:il(v),items:[]}),D.get(v).items.push(K)}return[...D.values()].sort((K,v)=>K.key===Ho?1:v.key===Ho?-1:K.label.localeCompare(v.label,"pt-BR"))},[W,re,y,te.length]),I=S.useMemo(()=>E.flatMap(R=>R.items),[E]);S.useEffect(()=>{if(!f)return;const R=D=>{B.current&&!B.current.contains(D.target)&&h(!1)};return document.addEventListener("mousedown",R),()=>document.removeEventListener("mousedown",R)},[f]),S.useEffect(()=>{const R=D=>{var K,v;if((D.ctrlKey||D.metaKey)&&D.key.toLowerCase()==="k"){const _=String(((K=document.activeElement)==null?void 0:K.tagName)||"").toLowerCase();if(!!((v=document.activeElement)!=null&&v.closest('[role="dialog"]'))&&(_==="input"||_==="textarea"||_==="select"))return;D.preventDefault(),h(ce=>!ce)}else D.key==="Escape"&&f&&h(!1)};return window.addEventListener("keydown",R),()=>window.removeEventListener("keydown",R)},[f]),S.useEffect(()=>{if(f){const R=I.findIndex(D=>Number(D.id)===Number(s));A(R>=0?R:0),setTimeout(()=>{var D;return(D=z.current)==null?void 0:D.focus()},20)}else b("")},[f]),S.useEffect(()=>{A(0)},[re,y]);const le=R=>{R&&(d&&d(R.id),h(!1))},Y=R=>{if(O.length<=1)return;const D=O.findIndex(v=>Number(v.id)===Number(s)),K=D<0?0:(D+R+O.length)%O.length;d&&d(O[K].id)},pe=R=>{if(R.key==="ArrowDown")R.preventDefault(),I.length>0&&A(D=>(D+1)%I.length);else if(R.key==="ArrowUp")R.preventDefault(),I.length>0&&A(D=>(D-1+I.length)%I.length);else if(R.key==="Enter"){R.preventDefault();const D=I[F];D&&le(D)}else R.key==="Escape"&&(R.preventDefault(),h(!1))},ne=re!=="ALL"?il(re):Js(J)||"Todas",ie=be((J==null?void 0:J.name)||"Selecionar unidade"),g=Number(((Pe=J==null?void 0:J.summary)==null?void 0:Pe.total)||0),xe=Number(((_e=J==null?void 0:J.summary)==null?void 0:_e.CRITICAL)||0)>0,Ce=Number(((ke=J==null?void 0:J.summary)==null?void 0:ke.OFFLINE_24H)||0)>0,ye=xe?bt.CRITICAL.accent:Ce?bt.OFFLINE_24H.accent:null,G=O.findIndex(R=>Number(R.id)===Number(s)),ae=re==="ALL"?"todas as unidades":`bairro ${il(re)}`;return r.jsxs(Cb,{ref:B,"data-unit-picker":"root",children:[r.jsxs($b,{type:"button","data-unit-picker":"trigger",$open:f,$hasFilter:re!=="ALL",$dotColor:ye,"aria-haspopup":"listbox","aria-expanded":f,title:`Unidade ativa: ${ie} · ${ne} (${g} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h(R=>!R),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(Il,{size:12}),r.jsx("span",{children:ne})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:ie}),r.jsx("span",{className:"p-cnt",children:g}),ye&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(jl,{size:13})})]}),O.length>1&&r.jsxs(Ib,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(Fh,{type:"button","data-unit-picker":"prev",onClick:()=>Y(-1),title:`Unidade anterior em ${ae} (${G>=0?`${G+1}/${O.length}`:O.length})`,"aria-label":`Unidade anterior em ${ae}`,children:r.jsx(vd,{size:13})}),r.jsx(Fh,{type:"button","data-unit-picker":"next",onClick:()=>Y(1),title:`Próxima unidade em ${ae} (${G>=0?`${G+1}/${O.length}`:O.length})`,"aria-label":`Próxima unidade em ${ae}`,children:r.jsx(Zu,{size:13})})]}),f&&r.jsxs(Rb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(Tb,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(Dm,{size:14})}),r.jsx("input",{ref:z,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:y,onChange:R=>b(R.target.value),onKeyDown:pe}),y&&r.jsx(Ab,{type:"button",onClick:()=>b(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(es,{size:13})})]}),r.jsxs(Pb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(Dh,{type:"button",role:"tab","aria-selected":re==="ALL","data-neighborhood-chip":"ALL",$active:re==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),te.map(R=>{const D=re===R.key;return r.jsxs(Dh,{type:"button",role:"tab","aria-selected":D,"data-neighborhood-chip":R.key,$active:D,onClick:()=>l&&l(D?"ALL":R.key),title:`${R.label}: ${R.count} ${R.count===1?"unidade":"unidades"} (${R.totalMachines} PCs)`,children:[R.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:R.label}),r.jsx("span",{className:"n-cnt",children:R.count})]},R.key)})]}),r.jsx(Mb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:I.length===0?r.jsxs(Ob,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{b(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map(R=>r.jsxs(Kt.Fragment,{children:[R.label&&r.jsxs(zb,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(Il,{size:11}),r.jsx("span",{children:R.label})]}),r.jsxs("span",{className:"g-cnt",children:[R.items.length," ",R.items.length===1?"unidade":"unidades"]})]}),R.items.map(D=>{var M,Be,Ie,ot;const K=I.findIndex(Lt=>Number(Lt.id)===Number(D.id)),v=Number(D.id)===Number(s),_=K===F,ue=be(D.name),ce=Js(D),Me=Lh[D.unit_type]||D.unit_type||"USF",me=Number(((M=D.summary)==null?void 0:M.total)||0),he=Number(((Be=D.summary)==null?void 0:Be.CRITICAL)||0),we=Number(((Ie=D.summary)==null?void 0:Ie.OFFLINE_24H)||0),Re=Number(((ot=D.summary)==null?void 0:ot.pending_messages)||0);return r.jsxs(Lb,{type:"button",role:"option","aria-selected":v,"data-unit-option":D.id,$selected:v,$highlighted:_,onMouseEnter:()=>A(K),onClick:()=>le(D),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:ue})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:Me}),D.code&&r.jsxs("span",{children:["· ",D.code]}),!R.label&&ce&&r.jsxs("span",{children:["· ",ce]})]})]}),r.jsxs("div",{className:"u-right",children:[he>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${he} em estado crítico`,children:["● ",he]}),we>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${we} offline há mais de 24h`,children:[r.jsx(_s,{size:10}),we]}),Re>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${Re} mensagem(ns) pendente(s)`,children:[r.jsx(Ks,{size:10}),Re]}),r.jsxs("span",{className:"u-pcs",children:[me," ",me===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:v&&r.jsx(Zn,{size:13,strokeWidth:2.4})})]})]},D.id)})]},R.key))}),r.jsxs(Fb,{children:[r.jsxs("span",{children:[I.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",te.length," ",te.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Bb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],Iu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Hb=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function Bh(e,s="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||s}function Hh(e,s=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(s||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const Ub=N.div`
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
`,Uh=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,Mo=N.button`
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
`,zo=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,vn=N.div`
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
`,Ru=N.label`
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
`,zi=N.div`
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
`,Wh=N.button`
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
`;function Zb({isOpen:e,initialMode:s="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:f=[],onClose:h,onCreateUnit:y,onUpdateUnit:b,onDeleteUnit:F,onCreateSector:A,onUpdateSector:B,onDeleteSector:z,onApplyCorporateTemplate:J=null,onReorganizeUnitLayout:te=null,defaultFloorLevel:re=1}){var tt;const[O,W]=S.useState(s),[E,I]=S.useState(!1),[le,Y]=S.useState(""),[pe,ne]=S.useState(""),[ie,g]=S.useState(""),[xe,Ce]=S.useState(!1),[ye,G]=S.useState("USF"),[ae,Pe]=S.useState(""),[_e,ke]=S.useState(""),[R,D]=S.useState(!0),[K,v]=S.useState(""),_=S.useMemo(()=>{const q=new Set(Eb);for(const Ze of i){const St=Js(Ze);St&&q.add(St)}return[...q].sort((Ze,St)=>Ze.localeCompare(St,"pt-BR"))},[i]),[ue,ce]=S.useState(""),[Me,me]=S.useState(""),[he,we]=S.useState(!1),[Re,M]=S.useState("CONS"),[Be,Ie]=S.useState(1),[ot,Lt]=S.useState(!0),[ut,Ot]=S.useState(!0),[nr,rt]=S.useState(!1),[ln,Qe]=S.useState(""),[It,Ut]=S.useState(""),[cn,vt]=S.useState("9"),[rr,wn]=S.useState("5"),[Dn,We]=S.useState(""),ht=S.useMemo(()=>i.filter(q=>Number(q.id)!==Number(l==null?void 0:l.id)),[i,l]),wt=S.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(q=>Number(q.id)!==Number(d==null?void 0:d.id)),[l,d]),Et=S.useMemo(()=>d?f.filter(q=>Number(q.sector_id)===Number(d.id)).length:0,[f,d]),sr=Number(((tt=l==null?void 0:l.summary)==null?void 0:tt.total)??f.length??0),Tn=l==null?void 0:l.id,Bn=d==null?void 0:d.id;if(S.useEffect(()=>{var q,Ze;e&&(W(s),Y(""),I(!1),s==="CREATE_UNIT"?(ne(""),g(""),Ce(!1),G("USF"),Pe(""),ke(""),D(!0)):s==="EDIT_UNIT"&&l?(ne(be(l.name||"")),g(l.code||""),Ce(!0),G(l.unit_type||"USF"),Pe(Js(l)),ke(be(l.address||""))):s==="DELETE_UNIT"?v((q=ht[0])!=null&&q.id?String(ht[0].id):""):s==="CREATE_SECTOR"?(ce(""),me(""),we(!1),M((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ie(Math.max(1,Number(re||1))),Lt(!0),Ot(!0),rt(!1),Qe(""),Ut(""),vt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),wn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):s==="EDIT_SECTOR"&&d?(ce(be(d.name||"")),me(d.code||""),we(!0),M(Hh(d,l==null?void 0:l.unit_type)),Ie(Math.max(1,Number(d.floor_level||1))),Lt(!1),rt(!1),Qe(String(d.bounds_x??0)),Ut(String(d.bounds_z??0)),vt(String(d.width_3d??9)),wn(String(d.depth_3d??5))):s==="DELETE_SECTOR"&&We((Ze=wt[0])!=null&&Ze.id?String(wt[0].id):""))},[e,s,Tn,Bn]),!e)return null;const en=q=>{var Ze,St;Y(""),W(q),q==="CREATE_UNIT"?(ne(""),g(""),Ce(!1),G("USF"),Pe(""),ke(""),D(!0)):q==="EDIT_UNIT"&&l?(ne(be(l.name||"")),g(l.code||""),Ce(!0),G(l.unit_type||"USF"),Pe(Js(l)),ke(be(l.address||""))):q==="DELETE_UNIT"?v((Ze=ht[0])!=null&&Ze.id?String(ht[0].id):""):q==="CREATE_SECTOR"?(ce(""),me(""),we(!1),M((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ie(Math.max(1,Number(re||1))),Lt(!0),Ot(!0),rt(!1),Qe(""),Ut(""),vt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),wn((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):q==="EDIT_SECTOR"&&d?(ce(be(d.name||"")),me(d.code||""),we(!0),M(Hh(d,l==null?void 0:l.unit_type)),Ie(Math.max(1,Number(d.floor_level||1))),Lt(!1),rt(!1),Qe(String(d.bounds_x??0)),Ut(String(d.bounds_z??0)),vt(String(d.width_3d??9)),wn(String(d.depth_3d??5))):q==="DELETE_SECTOR"&&We((St=wt[0])!=null&&St.id?String(wt[0].id):"")},or=async q=>{q.preventDefault(),Y(""),I(!0);try{O==="CREATE_UNIT"?await y({name:pe,code:ie,unit_type:ye,neighborhood:ae,address:_e,create_default_sectors:R,corporate_template:ye==="SEDE"?R:!1}):O==="EDIT_UNIT"&&l?await b(l.id,{name:pe,code:ie,unit_type:ye,neighborhood:ae,address:_e}):O==="DELETE_UNIT"&&l?await F(l.id,{target_unit_id:K?Number(K):void 0}):O==="CREATE_SECTOR"&&l?await A(l.id,{name:ue,code:Me,room_theme:Re,floor_level:Number(Be||1),auto_size:ut,...ut?{}:{width_3d:Number(cn||9),depth_3d:Number(rr||5)},...ot?{}:{bounds_x:ln===""?void 0:Number(ln),bounds_z:It===""?void 0:Number(It)}}):O==="EDIT_SECTOR"&&d?await B(d.id,{name:ue,code:Me,room_theme:Re,floor_level:Number(Be||1),width_3d:Number(cn||9),depth_3d:Number(rr||5),bounds_x:ln===""?void 0:Number(ln),bounds_z:It===""?void 0:Number(It)}):O==="DELETE_SECTOR"&&d&&await z(d.id,{target_sector_id:Dn?Number(Dn):void 0}),h()}catch(Ze){Y((Ze==null?void 0:Ze.message)||"Não foi possível concluir a operação.")}finally{I(!1)}},wr=O==="EDIT_SECTOR"||O==="DELETE_SECTOR",Hn={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${be((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${be((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${be((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${be((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${be((d==null?void 0:d.name)||"")}`}[O];return r.jsx(Ub,{onClick:()=>!E&&h(),children:r.jsxs(Wb,{onClick:q=>q.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(Vb,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?be(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:Hn})]}),r.jsx(Gb,{type:"button",onClick:()=>!E&&h(),title:"Fechar",children:"✕"})]}),wr?r.jsxs(Uh,{children:[r.jsx(Mo,{type:"button",$active:O==="EDIT_SECTOR",onClick:()=>en("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(Mo,{type:"button",$danger:!0,$active:O==="DELETE_SECTOR",onClick:()=>en("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(Uh,{children:[r.jsx(Mo,{type:"button",$active:O==="CREATE_UNIT",onClick:()=>en("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(Mo,{type:"button",$active:O==="CREATE_SECTOR",onClick:()=>en("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(Mo,{type:"button",$active:O==="EDIT_UNIT",onClick:()=>en("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(Mo,{type:"button",$danger:!0,$active:O==="DELETE_UNIT",onClick:()=>en("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(qb,{onSubmit:or,children:[le&&r.jsx(zi,{$tone:"danger",children:le}),(O==="CREATE_UNIT"||O==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(zo,{$cols:"2fr 1fr",children:[r.jsxs(vn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:pe,onChange:q=>{const Ze=q.target.value;ne(Ze),!xe&&O==="CREATE_UNIT"&&g(Bh(Ze,"UNI"))}})]}),r.jsxs(vn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:ie,onChange:q=>{Ce(!0),g(q.target.value.toUpperCase())}})]})]}),r.jsxs(zo,{$cols:"1fr 1fr",children:[r.jsxs(vn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:ye,onChange:q=>G(q.target.value),children:Bb.map(q=>r.jsx("option",{value:q.value,children:q.label},q.value))})]}),r.jsxs(vn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:ae,onChange:q=>Pe(q.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:_.map(q=>r.jsx("option",{value:q},q))})]})]}),r.jsxs(vn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:_e,onChange:q=>ke(q.target.value)})]}),O==="CREATE_UNIT"&&r.jsxs(Ru,{children:[r.jsx("input",{type:"checkbox",checked:R,onChange:q=>D(q.target.checked)}),r.jsx("span",{children:ye==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),O==="EDIT_UNIT"&&l&&J&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:E,onClick:async()=>{I(!0),Y("");try{await J(l.id),h()}catch(q){Y((q==null?void 0:q.message)||"Falha ao aplicar planta empresarial.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),O==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&te&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{I(!0),Y("");try{await te(l.id),h()}catch(q){Y((q==null?void 0:q.message)||"Falha ao reorganizar corredores da planta.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),O==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[ht.length===0?r.jsxs(zi,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:be(l.name)}),"."]}):r.jsxs(zi,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:be(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[sr," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),ht.length>0&&sr>0&&r.jsxs(vn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:K,onChange:q=>v(q.target.value),required:!0,children:ht.map(q=>r.jsxs("option",{value:q.id,children:["[",q.code,"] ",be(q.name)]},q.id))})]})]}),(O==="CREATE_SECTOR"||O==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(zo,{$cols:"2fr 1fr",children:[r.jsxs(vn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:ue,onChange:q=>{const Ze=q.target.value;ce(Ze),!he&&O==="CREATE_SECTOR"&&me(Bh(Ze,"SETOR"))}})]}),r.jsxs(vn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:Me,onChange:q=>{we(!0),me(q.target.value.toUpperCase())}})]})]}),r.jsx(zo,{$cols:"1fr",children:r.jsxs(vn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:Be,onChange:q=>Ie(Number(q.target.value)),children:Hb.map(q=>r.jsx("option",{value:q.value,children:q.label},q.value))})]})}),r.jsxs(vn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(Yb,{children:((l==null?void 0:l.unit_type)==="SEDE"?Iu:[...Iu.filter(q=>q.group==="CLINIC"),...Iu.filter(q=>q.group==="CORP")]).map(q=>r.jsxs(Kb,{type:"button",$selected:Re===q.value,onClick:()=>M(q.value),children:[r.jsx("div",{className:"t-code",children:q.value}),r.jsx("div",{className:"t-name",children:q.label}),r.jsx("div",{className:"t-desc",children:q.desc})]},q.value))})]}),r.jsx(Xb,{type:"button",onClick:()=>rt(q=>!q),children:nr?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),nr&&r.jsxs(Qb,{children:[O==="CREATE_SECTOR"&&r.jsxs(Ru,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:ot,onChange:q=>Lt(q.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),O==="CREATE_SECTOR"&&r.jsxs(Ru,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:ut,onChange:q=>Ot(q.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(zo,{$cols:"repeat(2, 1fr)",children:[r.jsxs(vn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:cn,disabled:O==="CREATE_SECTOR"&&ut,onChange:q=>vt(q.target.value)})]}),r.jsxs(vn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:rr,disabled:O==="CREATE_SECTOR"&&ut,onChange:q=>wn(q.target.value)})]})]}),(!ot||O==="EDIT_SECTOR")&&r.jsxs(zo,{$cols:"repeat(2, 1fr)",children:[r.jsxs(vn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:ln,placeholder:"-4.5, 4.5, 13.5...",onChange:q=>Qe(q.target.value)})]}),r.jsxs(vn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:It,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:q=>Ut(q.target.value)})]})]})]})]}),O==="DELETE_SECTOR"&&d&&r.jsxs(r.Fragment,{children:[wt.length===0&&Et>0?r.jsxs(zi,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:be(d.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[Et," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(zi,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:be(d.name)})," (",d.code,") da unidade ",r.jsx("strong",{children:be((l==null?void 0:l.name)||"")}),"?",Et>0?` Os ${Et} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),wt.length>0&&Et>0&&r.jsxs(vn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:Dn,onChange:q=>We(q.target.value),required:!0,children:wt.map(q=>r.jsxs("option",{value:q.id,children:["[",q.code,"] ",be(q.name)]},q.id))})]})]}),r.jsxs(Jb,{children:[r.jsx(Wh,{type:"button",onClick:()=>!E&&h(),disabled:E,children:"Cancelar"}),r.jsx(Wh,{type:"submit",$variant:O==="DELETE_UNIT"||O==="DELETE_SECTOR"?"danger":"primary",disabled:E||O==="DELETE_UNIT"&&ht.length===0||O==="DELETE_SECTOR"&&wt.length===0&&Et>0,children:E?"Processando...":O==="CREATE_UNIT"?"Criar Unidade":O==="EDIT_UNIT"?"Salvar Unidade":O==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":O==="CREATE_SECTOR"?"Criar Setor 3D":O==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const al=.38,Vh=.35,Ym=1.24,ev=.18,tv=3.25;function br(e){const s=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(s)||s<1?1:Math.min(5,s)}function Km(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*tv}function Lo(e=[]){const s=new Set;for(const i of e)s.add(br(i));return s.size===0?[1]:Array.from(s).sort((i,l)=>i-l)}function Qm(e){const s=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),f=l/2,h=d/2,y=br(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:y,floorY:Km(y),bx:s,bz:i,w:l,d,hw:f,hd:h,x0:s-f,x1:s+f,z0:i-h,z1:i+h}}function Vi(e,s,i,l){return Math.min(s,l)-Math.max(e,i)}function Tu(e,s,i=[]){const l=i.map(([h,y])=>[Math.max(e,h),Math.min(s,y)]).filter(([h,y])=>y-h>.04).sort((h,y)=>h[0]-y[0]),d=[];let f=e;for(const[h,y]of l)h-f>.04&&d.push([f,h]),f=Math.max(f,y);return s-f>.04&&d.push([f,s]),d}function Xm(e=[],s=1){var W;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(Qm),l=((W=i[0])==null?void 0:W.floorLevel)||Number(s||1),d=new Map;for(const E of i){let I=!1,le=!1,Y=!1,pe=!1;for(const ne of i)ne.id!==E.id&&(Vi(E.x0,E.x1,ne.x0,ne.x1)>Vh&&(Math.abs(ne.z1-E.z0)<al&&(I=!0),Math.abs(ne.z0-E.z1)<al&&(le=!0)),Vi(E.z0,E.z1,ne.z0,ne.z1)>Vh&&(Math.abs(ne.x1-E.x0)<al&&(Y=!0),Math.abs(ne.x0-E.x1)<al&&(pe=!0)));d.set(E.id,{north:I,south:le,west:Y,east:pe})}const f=[...i].sort((E,I)=>E.bz-I.bz||E.bx-I.bx),h=[];for(const E of f){let I=h.find(le=>Math.abs(le.bz-E.bz)<.45);I||(I={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},h.push(I)),I.boxes.push(E),I.z0=Math.min(I.z0,E.z0),I.z1=Math.max(I.z1,E.z1),I.x0=Math.min(I.x0,E.x0),I.x1=Math.max(I.x1,E.x1)}h.sort((E,I)=>E.z0-I.z0);const y=i.reduce((E,I)=>Math.min(E,I.x0),1/0),b=[];for(let E=0;E<h.length-1;E+=1){const I=h[E],le=h[E+1],Y=le.z0-I.z1;Y>=.8&&b.push({kind:"horizontal",x0:Math.min(I.x0,le.x0),x1:Math.max(I.x1,le.x1),z0:I.z1,z1:le.z0,width:Y,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const F=b.length>0?Math.min(2.8,Math.max(1.8,b[0].width)):i.some(E=>E.w>=10)?2.2:2;if(h.length>=2)for(let E=0;E<h.length;E+=1){const I=h[E];if(b.some(ne=>Math.abs(I.z0-ne.z1)<.55||Math.abs(I.z1-ne.z0)<.55))continue;const Y=E>0&&Math.abs(I.z0-h[E-1].z1)<.55,pe=E<h.length-1&&Math.abs(h[E+1].z0-I.z1)<.55;Y&&!pe?b.push({kind:"horizontal",x0:Math.min(y,I.x0),x1:I.x1,z0:I.z1,z1:I.z1+F,width:F,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):pe&&!Y&&b.push({kind:"horizontal",x0:Math.min(y,I.x0),x1:I.x1,z0:I.z0-F,z1:I.z0,width:F,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}b.sort((E,I)=>E.z0-I.z0),b.forEach((E,I)=>{E.index=I,b.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${I+1} (${l}º Andar)`:`Corredor ${I+1}`});const A=i.some(E=>{const I=d.get(E.id);return(I==null?void 0:I.north)&&(I==null?void 0:I.south)}),B=[];if(b.length>=2||b.length>=1&&A){const E=Math.min(2.5,Math.max(2,F));for(const Y of b)Y.x0=Math.min(Y.x0,y);let I=Math.min(...b.map(Y=>Y.z0)),le=Math.max(...b.map(Y=>Y.z1));if(A)for(const Y of i){const pe=d.get(Y.id);pe!=null&&pe.north&&(pe!=null&&pe.south)&&(I=Math.min(I,Y.z0),le=Math.max(le,Y.z1))}B.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:y-E,x1:y,z0:I,z1:le,width:E})}const z=[...b,...B],J=[],te=new Map;for(const E of i){const I=d.get(E.id)||{north:!1,south:!1,west:!1};let le=null;for(const Y of b)if(!(Vi(E.x0,E.x1,Y.x0,Y.x1)<.5)){if(!I.south){const pe=Math.abs(E.z1-Y.z0);pe<.6&&(!le||pe<le.distance)&&(le={distance:pe,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:Y.index})}if(!I.north){const pe=Math.abs(E.z0-Y.z1);pe<.6&&(!le||pe<le.distance)&&(le={distance:pe,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:Y.index})}}if(!le&&!I.west&&B.length>0){const Y=B[0];Math.abs(E.x0-Y.x1)<.6&&Vi(E.z0,E.z1,Y.z0,Y.z1)>Ym&&(le={distance:Math.abs(E.x0-Y.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(le){const Y={id:E.id,x:le.x,z:le.z,side:le.side,wallSide:le.wallSide,corridorIndex:le.corridorIndex};J.push(Y),te.set(E.id,Y)}}let re=!1,O="";if(A)re=!0,O="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&J.length<i.length)re=!0,O="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of b){const I=J.filter(Y=>Y.corridorIndex===E.index&&Y.wallSide==="south").length,le=J.filter(Y=>Y.corridorIndex===E.index&&Y.wallSide==="north").length;if(Math.abs(I-le)>=2){re=!0,O="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:b,transversalBands:B,corridorBands:z,doors:J,doorBySector:te,hasLayoutWarning:re,layoutWarningReason:O}}function aw(e=[],s=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),f=e.filter(g=>br(g)===d),h=f.length>0?f:e,y=Km(d),b=Xm(h,d),{boxes:F,horizontalBands:A,transversalBands:B,corridorBands:z,doors:J,doorBySector:te}=b,re=[],O=new Map,W=ev/2,E=Ym/2,I=(g,xe,Ce,ye)=>{xe-g>.04&&ye-Ce>.04&&re.push({minX:g,maxX:xe,minZ:Ce,maxZ:ye})};for(const g of F){const xe=te.get(g.id)||null,Ce=(xe==null?void 0:xe.wallSide)||null,ye=Ce==="south",G=Ce==="north",ae=Ce==="west";if(G){const K=xe.x;I(g.x0,K-E,g.z0-W,g.z0+W),I(K+E,g.x1,g.z0-W,g.z0+W)}else I(g.x0,g.x1,g.z0-W,g.z0+W);if(ye){const K=xe.x;I(g.x0,K-E,g.z1-W,g.z1+W),I(K+E,g.x1,g.z1-W,g.z1+W)}else I(g.x0,g.x1,g.z1-W,g.z1+W);if(ae){const K=xe.z;I(g.x0-W,g.x0+W,g.z0,K-E),I(g.x0-W,g.x0+W,K+E,g.z1)}else I(g.x0-W,g.x0+W,g.z0,g.z1);I(g.x1-W,g.x1+W,g.z0,g.z1);const Pe=g.roomTheme==="MEET";let _e=g.bx,ke=g.bz,R=g.bx,D=g.bz;ae?(_e=g.x0+Math.min(1.02,g.w*.2),ke=g.bz,R=g.bx+g.w*.25,D=g.bz):G?(_e=xe?xe.x:g.bx,ke=g.z0+Math.min(1.02,g.d*.22),R=Pe?g.bx:_e,D=g.bz+g.d*.28):(_e=xe?xe.x:g.bx,ke=g.z1-Math.min(1.02,g.d*.22),R=Pe?g.bx:_e,D=g.bz-g.d*.28),O.set(g.id,{sectorId:g.id,name:g.name,floorLevel:g.floorLevel,floorY:g.floorY,doorWallSide:Ce,entry:[_e,g.floorY+1.62,ke],lookAt:[R,g.floorY+1.32,D],box:g})}const le=B[0]||null;for(const g of A){!!le&&Math.abs(g.x0-le.x1)<.45&&Vi(g.z0,g.z1,le.z0,le.z1)>.6||I(g.x0-W,g.x0+W,g.z0,g.z1),I(g.x1-W,g.x1+W,g.z0,g.z1);const Ce=F.filter(G=>Math.abs(G.z1-g.z0)<.45).map(G=>[G.x0,G.x1]);for(const[G,ae]of Tu(g.x0,g.x1,Ce))I(G,ae,g.z0-W,g.z0+W);const ye=F.filter(G=>Math.abs(G.z0-g.z1)<.45).map(G=>[G.x0,G.x1]);for(const[G,ae]of Tu(g.x0,g.x1,ye))I(G,ae,g.z1-W,g.z1+W)}for(const g of B){I(g.x0-W,g.x0+W,g.z0,g.z1),I(g.x0,g.x1,g.z0-W,g.z0+W),I(g.x0,g.x1,g.z1-W,g.z1+W);const xe=[...A.filter(Ce=>Math.abs(Ce.x0-g.x1)<.45).map(Ce=>[Ce.z0,Ce.z1]),...F.filter(Ce=>Math.abs(Ce.x0-g.x1)<.45).map(Ce=>[Ce.z0,Ce.z1])];for(const[Ce,ye]of Tu(g.z0,g.z1,xe))I(g.x1-W,g.x1+W,Ce,ye)}let Y=1/0,pe=-1/0,ne=1/0,ie=-1/0;for(const g of F)Y=Math.min(Y,g.x0),pe=Math.max(pe,g.x1),ne=Math.min(ne,g.z0),ie=Math.max(ie,g.z1);for(const g of z)Y=Math.min(Y,g.x0),pe=Math.max(pe,g.x1),ne=Math.min(ne,g.z0),ie=Math.max(ie,g.z1);return Number.isFinite(Y)||(Y=-9,pe=9,ne=-6,ie=6),{floorLevel:d,baseY:y,topology:b,horizontalBands:A,transversalBands:B,corridorBands:z,doors:J,wallColliders:re,roomEntries:O,roomBoxes:F,walkBounds:{minX:Y+.32,maxX:pe-.32,minZ:ne+.32,maxZ:ie-.32}}}function lw(e,s,i=[],l=[],d=null){const f=d!=null?i.filter(h=>br(h)===Number(d)):i;for(const h of f){const y=Qm(h);if(e>=y.x0&&e<=y.x1&&s>=y.z0&&s<=y.z1)return{type:"SECTOR",sectorId:y.id,name:y.name,floorLevel:y.floorLevel}}for(const h of l)if(e>=h.x0&&e<=h.x1&&s>=h.z0&&s<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const nv=S.lazy(()=>to(()=>import("./DigitalTwin3D-BY1Ekb_H.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),rv=S.lazy(()=>to(()=>import("./ModelShowcase-DGmk0ydC.js"),__vite__mapDeps([2,1]))),sv=S.lazy(()=>to(()=>import("./InventoryView-CuHxfFpE.js"),[]).then(e=>({default:e.InventoryView}))),ov=S.lazy(()=>to(()=>import("./MonitoringAuditView-LwHwKf5F.js"),[]).then(e=>({default:e.MonitoringAuditView}))),iv=S.lazy(()=>to(()=>import("./SettingsView-DJ39fjyC.js"),[]).then(e=>({default:e.SettingsView}))),av=S.lazy(()=>to(()=>import("./NetworkOverviewView-Bic21KNX.js"),[]).then(e=>({default:e.NetworkOverviewView}))),lv=S.lazy(()=>to(()=>import("./MessagesInboxView-D3EwJsRT.js"),[])),Gh={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function td(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function qh(e){const s=td(e).split(/\s+/).filter(Boolean);return s.length===0?"TI":s.length===1?s[0].slice(0,2).toUpperCase():`${s[0][0]}${s[s.length-1][0]}`.toUpperCase()}const cv=N.div`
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
`,Oo=N.button`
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
`,Yh=N.div`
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
`,Au=N.span`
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
`;const Li=N.button`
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
`,gr=N.button`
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
`,Oi=N.button`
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
`,Ys=N.span`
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
`,Pu=N.button`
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
`,Fn=N.button`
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
`,Tv=N.button`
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
`,Av=N.aside`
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
`,Mu=N.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,zu=N.div`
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
`,ll=N.div`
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
`,Lu=N.button`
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
`,Fi=N.button`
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
`,Kh=N.p`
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
`,nd=N.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Qh=86400;function Ou(e,s){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((s-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=Qh?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=Qh?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function Fo(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return`${s}s`;const i=Math.floor(s/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const rd="rmm.authToken";function Xh(){try{return window.sessionStorage.getItem(rd)||null}catch{return null}}function Fu(e){try{e?window.sessionStorage.setItem(rd,e):window.sessionStorage.removeItem(rd)}catch{}}function qv(){const e=S.useMemo(()=>{const s=new URLSearchParams(window.location.search);return s.get("showcase")!=="1"?null:{angle:s.get("angle")||"iso"}},[]);return e?r.jsxs(hl,{theme:fe,children:[r.jsx(ml,{}),r.jsx(S.Suspense,{fallback:r.jsx(nd,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(rv,{angle:e.angle})})]}):r.jsx(Yv,{})}function Yv(){var ra,sa,ao,Ps,lo,ni,lr,co,Ms;const[e,s]=S.useState({token:null,user:null,checking:!0}),[i,l]=S.useState(""),[d,f]=S.useState({open:!1,busy:!1,resultMsg:""}),[h,y]=S.useState([]),[b,F]=S.useState(1),[A,B]=S.useState([]),[z,J]=S.useState("MAP"),[te,re]=S.useState(null),[O,W]=S.useState(null),[E,I]=S.useState(null),[le,Y]=S.useState(null),[pe,ne]=S.useState(null),[ie,g]=S.useState(null),[xe,Ce]=S.useState(null),[ye,G]=S.useState(null),[ae,Pe]=S.useState(null),[_e,ke]=S.useState(null),[R,D]=S.useState([]),[K,v]=S.useState([]),[_,ue]=S.useState([]),[ce,Me]=S.useState(!1),[me,he]=S.useState("ISO"),[we,Re]=S.useState("ALL"),[M,Be]=S.useState(0),Ie=S.useRef(me);Ie.current=me;const[ot,Lt]=S.useState(()=>{var m;try{const H=window.localStorage.getItem("rmm.twinQuality");if(H==="FAST"||H==="BALANCED"||H==="HIGH")return H;const w=Number(((m=window.navigator)==null?void 0:m.hardwareConcurrency)||8);return w<=2?"FAST":w<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[ut,Ot]=S.useState("ALL"),[nr,rt]=S.useState(null),[ln,Qe]=S.useState(0),[It,Ut]=S.useState(0),[cn,vt]=S.useState([]),[rr,wn]=S.useState([]),[Dn,We]=S.useState(0),[ht,wt]=S.useState(0),[Et,sr]=S.useState(0),[Tn,Bn]=S.useState("TARIFF"),[en,or]=S.useState({}),[wr,Hn]=S.useState(null),[tt,q]=S.useState(null),[Ze,St]=S.useState(null),[Cs,ir]=S.useState(null),[un,it]=S.useState(!1),[at,Un]=S.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[ee,Sr]=S.useState(()=>{try{const m=window.localStorage.getItem("rmm.topControlsCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=767}catch{return!1}}),[ar,Mr]=S.useState(""),[An,Rt]=S.useState(()=>{try{const m=window.localStorage.getItem("rmm.dockCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[dn,pn]=S.useState(()=>{try{const m=window.localStorage.getItem("rmm.leftRailCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1366}catch{return!1}}),Wn=S.useRef(b),Qt=S.useRef(ye),no=S.useRef(null);S.useEffect(()=>{Wn.current=b},[b]),S.useEffect(()=>{Qt.current=ye},[ye]),S.useEffect(()=>{var m;no.current=(m=_e==null?void 0:_e.machine)!=null&&m.id?Number(_e.machine.id):null},[(ra=_e==null?void 0:_e.machine)==null?void 0:ra.id]);const[zr,tn]=S.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});S.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",zr||"ALL")}catch{}},[zr]),S.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",An?"1":"0")}catch{}},[An]),S.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",ee?"1":"0")}catch{}},[ee]),S.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",dn?"1":"0")}catch{}},[dn]);const[Sn,ns]=S.useState(Date.now()),[Jo,Lr]=S.useState(()=>Date.now()),[rs,$s]=S.useState({furniture:!0,labels:!0}),[jn,ro]=S.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),jr=S.useCallback((m="")=>{const H=Xh();H&&ze.logout(H),Fu(null),s({token:null,user:null,checking:!1}),Me(!1),y([]),B([]),J("MAP"),ke(null),D([]),ue([]),l(m)},[]),st=S.useCallback(async()=>{if(e.token)try{await ze.downloadAgentInstaller(e.token)}catch(m){(m==null?void 0:m.status)===401&&jr("Sua sessão expirou. Faça login novamente.")}},[e.token,jr]),Zo=S.useCallback(async(m,H)=>{const w=await ze.login(m,H);return Fu(w.token),l(""),s({token:w.token,user:w.user,checking:!1}),w},[]);S.useEffect(()=>{const m=Xh();if(!m){s({token:null,user:null,checking:!1});return}ze.getMe(m).then(H=>{s({token:m,user:H.user,checking:!1})}).catch(()=>{Fu(null),s({token:null,user:null,checking:!1})})},[]);const kn=((sa=e.user)==null?void 0:sa.role)==="ADMIN_N2"||((ao=e.user)==null?void 0:ao.role)==="TECH_N1",Vn=(m,H=null)=>{ro({isOpen:!0,mode:m,targetSector:H})},ss=()=>{ro(m=>({...m,isOpen:!1}))};S.useEffect(()=>{const m=setInterval(()=>ns(Date.now()),1e3),H=setInterval(()=>Lr(Date.now()),3e4);return()=>{clearInterval(m),clearInterval(H)}},[]);const so=m=>{$s(H=>({...H,[m]:!H[m]}))},et=S.useCallback(async(m,H,w)=>{var L;try{const[V,oe,Oe,mn,lt,gn]=await Promise.all([ze.getUnits(m),ze.getMachines(m),ze.getTaskCatalog(m),ze.getAlerts(m),ze.getNetworkDevices(m).catch(()=>({devices:[],open_alerts:[]})),ze.getEnergyOverview(m,{days:30}).catch(()=>null)]),as=oe.machines||[],_r=as.filter(cr=>Number(cr.unit_id)===Number(H));if(y(V.units||[]),B(as),v(Oe.tasks||[]),ue(mn.alerts||[]),vt(lt.devices||[]),wn(lt.open_alerts||[]),gn!=null&&gn.by_unit){const cr={};for(const uo of gn.by_unit)cr[Number(uo.unit_id)]=uo;or(cr)}const Cr=w&&_r.some(cr=>cr.id===Number(w))?w:((L=_r[0])==null?void 0:L.id)||null;if(Cr){const[cr,uo]=await Promise.all([ze.getMachineDiagnostics(m,Cr),ze.getMachineMessages(m,Cr).catch(()=>({messages:[]}))]);ke(cr),D(uo.messages||[])}else ke(null),D([])}catch(V){if((V==null?void 0:V.status)===401){jr("Sua sessão expirou. Faça login novamente.");return}throw V}},[jr]);S.useEffect(()=>{e.token&&ze.getAgentVersionInfo().then(m=>re(m)).catch(()=>{})},[e.token]),S.useEffect(()=>{if(!e.token)return;const m=e.token,H=zy(m,{onConnect:()=>Me(!0),onDisconnect:()=>Me(!1),onMachineUpdated:w=>{const L=Number(Wn.current),V=Number(w.unit_id),oe=L>0&&V===L;B(Oe=>Oe.some(lt=>lt.id===w.id)?Oe.map(lt=>lt.id===w.id?w:lt):[...Oe,w]),ke(Oe=>!Oe||!Oe.machine?Oe:Oe.machine.id===w.id?oe?{...Oe,machine:w}:null:Oe),ze.getUnits(m).then(Oe=>y(Oe.units||[])).catch(()=>{})},onMachineDeleted:({id:w})=>{B(L=>L.filter(V=>V.id!==Number(w))),ke(L=>{var V;return((V=L==null?void 0:L.machine)==null?void 0:V.id)===Number(w)?null:L}),ze.getUnits(m).then(L=>y(L.units||[])).catch(()=>{})},onAlertTriggered:w=>{ue(L=>[w,...L.filter(V=>V.id!==w.id).slice(0,99)])},onTaskUpdated:w=>{w&&Ce({event:w,nonce:Date.now()});const L=Qt.current;w&&w.machine_id&&ke(V=>{var lt;if(!V||Number((lt=V.machine)==null?void 0:lt.id)!==Number(w.machine_id))return V;const oe=V.tasks||[],mn=oe.some(gn=>gn.task_id===w.task_id)?oe.map(gn=>gn.task_id===w.task_id?w:gn):[w,...oe];return{...V,tasks:mn}}),w!=null&&w.machine_id&&Number(w.machine_id)===Number(L)&&ze.getMachineDiagnostics(m,w.machine_id).then(V=>{Number(Qt.current)===Number(w.machine_id)&&ke(V)}).catch(()=>{})},onAgentMessage:w=>{if(!w||!w.machine_id)return;const L=Number(w.machine_id);Y({event:w,nonce:Date.now()}),B(oe=>oe.map(Oe=>Number(Oe.id)!==L?Oe:w.direction==="CLIENT_TO_SERVER"?{...Oe,pending_messages_count:Math.max(0,Number(Oe.pending_messages_count||0))+1,last_client_message_at:w.created_at||new Date().toISOString(),last_client_message_id:w.id||Oe.last_client_message_id||null}:w.direction==="SERVER_TO_CLIENT"?{...Oe,pending_messages_count:0}:Oe)),ke(oe=>!(oe!=null&&oe.machine)||Number(oe.machine.id)!==L?oe:w.direction==="CLIENT_TO_SERVER"?{...oe,machine:{...oe.machine,pending_messages_count:Math.max(0,Number(oe.machine.pending_messages_count||0))+1,last_client_message_at:w.created_at||new Date().toISOString(),last_client_message_id:w.id||oe.machine.last_client_message_id||null}}:w.direction==="SERVER_TO_CLIENT"?{...oe,machine:{...oe.machine,pending_messages_count:0}}:oe),ze.getUnits(m).then(oe=>y(oe.units||[])).catch(()=>{});const V=Number(Qt.current||no.current||0);!V||L!==V||D(oe=>w.id!==void 0&&oe.some(Oe=>Oe.id===w.id)?oe:[...oe,w])},onAgentMessagesAck:w=>{if(!w||!w.machine_id)return;const L=Number(w.machine_id);ne({event:w,nonce:Date.now()}),B(V=>V.map(oe=>Number(oe.id)===L?{...oe,pending_messages_count:0}:oe)),ke(V=>V!=null&&V.machine&&Number(V.machine.id)===L?{...V,machine:{...V.machine,pending_messages_count:0}}:V),ze.getUnits(m).then(V=>y(V.units||[])).catch(()=>{})},onAgentMessagesDelivered:w=>{if(!w||!w.machine_id)return;const L=Number(w.machine_id);if(g({event:w,nonce:Date.now()}),Number(Qt.current)===L&&Array.isArray(w.message_ids)){const V=new Set(w.message_ids.map(oe=>Number(oe)));D(oe=>oe.map(Oe=>V.has(Number(Oe.id))?{...Oe,delivered_to_agent:1}:Oe))}},onUnitsUpdated:w=>{Array.isArray(w==null?void 0:w.units)&&y(w.units)},onAuditCreated:w=>{w&&w.id&&W(w)},onPoliciesUpdated:()=>{Qe(w=>w+1)},onPolicyMachineSynced:()=>{Qe(w=>w+1)},onRemoteConfigUpdated:()=>{Ut(w=>w+1)},onRemoteSessionUpdated:()=>{Ut(w=>w+1)},onRemoteMachineUpdated:()=>{Ut(w=>w+1)},onNetworkDeviceUpdated:w=>{if(We(L=>L+1),(w==null?void 0:w.action)==="deleted"&&w.device_id){vt(L=>L.filter(V=>Number(V.id)!==Number(w.device_id)));return}w!=null&&w.device&&vt(L=>L.some(oe=>Number(oe.id)===Number(w.device.id))?L.map(oe=>Number(oe.id)===Number(w.device.id)?w.device:oe):[w.device,...L])},onNetworkDiscoveryCompleted:w=>{Hn({...w,nonce:Date.now()})},onNetworkAlert:w=>{We(L=>L+1),w!=null&&w.alert&&wn(L=>{const V=Number(w.alert.id);return w.action==="resolved"?L.filter(Oe=>Number(Oe.id)!==V):L.some(Oe=>Number(Oe.id)===V)?L.map(Oe=>Number(Oe.id)===V?w.alert:Oe):[w.alert,...L]})},onNetworkProbeUpdated:()=>{We(w=>w+1)},onNetworkPrintUpdated:()=>{We(w=>w+1)},onEnergyUpdated:()=>{wt(w=>w+1),ze.getEnergyOverview(m,{days:30}).then(w=>{if(w!=null&&w.by_unit){const L={};for(const V of w.by_unit)L[Number(V.unit_id)]=V;or(L)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{sr(w=>w+1)}});return()=>{H.close()}},[e.token]),S.useEffect(()=>{if(!e.token)return;et(e.token,b,ye).catch(()=>{});const m=setInterval(()=>{et(e.token,b,ye).catch(()=>{})},12e3);return()=>clearInterval(m)},[e.token,b,ye,et]),S.useEffect(()=>{h.length>0&&!h.some(m=>m.id===Number(b))&&(F(h[0].id),Pe(null),G(null),ke(null))},[h,b]);const _t=S.useMemo(()=>A.filter(m=>Number(m.unit_id)===Number(b)),[A,b]),fn=S.useMemo(()=>cn.filter(m=>Number(m.unit_id)===Number(b)),[cn,b]),Te=h.find(m=>m.id===Number(b))||h[0],jt=S.useMemo(()=>Lo((Te==null?void 0:Te.sectors)||[]),[Te==null?void 0:Te.sectors]),os=jt.length>1,Or=S.useRef(Te);Or.current=Te,S.useEffect(()=>{Re(jt.length>1?"ALL":jt[0]||1)},[Te==null?void 0:Te.id,jt.length]);const kr=S.useCallback(m=>{var L;if(!(m!=null&&m.sector_id))return;const H=((L=Or.current)==null?void 0:L.sectors)||[];if(Lo(H).length<=1)return;const w=H.find(V=>Number(V.id)===Number(m.sector_id));w&&Re(br(w))},[]),hn=_t.find(m=>m.id===Number(ye))||_t[0]||null,Nr=S.useMemo(()=>((Te==null?void 0:Te.sectors)||[]).find(m=>m.id===Number(ae))||null,[Te,ae]),Wt=S.useMemo(()=>{const m=_.filter(w=>w.status!=="RESOLVED").length,H=A.filter(w=>Ou(w,Sn).isInactive24h?!_.some(V=>Number(V.machine_id)===Number(w.id)&&V.metric_name==="INACTIVITY_24H"&&V.status!=="RESOLVED"):!1).length;return m+H},[_,A,Sn]),Ft=S.useMemo(()=>A.reduce((m,H)=>m+Math.max(0,Number(H.pending_messages_count||0)),0),[A]);S.useEffect(()=>{document.title=Ft>0?`(${Ft}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[Ft]);const C=Jo,U=S.useMemo(()=>b1(_t,C),[_t,C]),ge=S.useMemo(()=>{let m=_t;if(ut!=="ALL"&&(m=m.filter(w=>y1(w,ut,C))),!ar.trim())return m;const H=ar.toLowerCase();return m.filter(w=>String(w.hostname||"").toLowerCase().includes(H)||String(w.ip_address||"").toLowerCase().includes(H)||String(w.sector_name||"").toLowerCase().includes(H))},[_t,ut,C,ar]),Ae=h.reduce((m,H)=>{var w,L,V,oe,Oe;return{total:m.total+(((w=H.summary)==null?void 0:w.total)||0),NORMAL:m.NORMAL+(((L=H.summary)==null?void 0:L.NORMAL)||0),WARNING:m.WARNING+(((V=H.summary)==null?void 0:V.WARNING)||0),CRITICAL:m.CRITICAL+(((oe=H.summary)==null?void 0:oe.CRITICAL)||0),OFFLINE:m.OFFLINE+(((Oe=H.summary)==null?void 0:Oe.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function Ge(m){const H=await ze.dispatchAuthorizedTask(e.token,m);return await et(e.token,b,m.machineId),H}async function Ct(m,H){return(await ze.getApprovedPrinters(e.token,m,H)).printers||[]}async function nn(m){const H=await ze.refreshMachineTelemetryNow(e.token,m);return await et(e.token,b,m),H}async function Vt(m){const H=await ze.updateMachineAgent(e.token,m);return await et(e.token,b,m),H}async function Le(){f(m=>({...m,busy:!0,resultMsg:""}));try{const m=await ze.updateAllAgents(e.token);await et(e.token,b,ye),f({open:!0,busy:!1,resultMsg:m.message||"Ordem de atualização enviada para todas as máquinas."})}catch(m){f({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${m.message}`})}}async function Ye(m,H){const w=await ze.sendMachineMessage(e.token,m,H);return await et(e.token,b,m),w}const Xt=S.useCallback(async m=>{var w,L;if(!e.token||!m||((w=e.user)==null?void 0:w.role)!=="TECH_N1"&&((L=e.user)==null?void 0:L.role)!=="ADMIN_N2")return;const H=Number(m);B(V=>V.map(oe=>Number(oe.id)===H?{...oe,pending_messages_count:0}:oe)),ke(V=>V!=null&&V.machine&&Number(V.machine.id)===H?{...V,machine:{...V.machine,pending_messages_count:0}}:V);try{await ze.ackMachineMessages(e.token,H),ze.getUnits(e.token).then(V=>y(V.units||[])).catch(()=>{})}catch{}},[e.token,(Ps=e.user)==null?void 0:Ps.role]);async function Tt(m,{unitId:H,sectorId:w}){const L=await ze.updateMachineLocation(e.token,m,{unitId:H,sectorId:w}),V=z==="MAP"?Number(H):b;return z==="MAP"&&F(Number(H)),await et(e.token,V,m),L}async function kt(m,H){const w=await ze.revokeMachine(e.token,m,H,H?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await et(e.token,b,ye),w}const At=S.useCallback(()=>{Un(!0);try{window.innerWidth<=1366&&pn(!0)}catch{}},[]);S.useEffect(()=>{if(!un)return;const m=H=>{H.key==="Escape"&&it(!1)};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[un]);function Er(m){if(!m)return;const H=h.find(w=>Number(w.id)===Number(m.unit_id));if(m.unit_id&&F(Number(m.unit_id)),H&&Lo(H.sectors||[]).length>1){const w=(H.sectors||[]).find(L=>Number(L.id)===Number(m.sector_id));w&&setTimeout(()=>Re(br(w)),0)}G(Number(m.id)),Pe(null),he("FOCUS"),J("MAP"),At()}function Fr(m){m&&(F(Number(m.id)),tn(Vo(m)),G(null),Pe(null),Ot("ALL"),ke(null),he("ISO"),J("MAP"))}function Dr(m,H){!m||!H||(F(Number(m.id)),tn(Vo(m)),G(Number(H.id)),I({machineId:Number(H.id),nonce:Date.now()}),J("MESSAGES"))}const Pn=S.useCallback(m=>{m&&(G(m.id),kr(m),At(),Ie.current!=="FIRST_PERSON"&&(Pe(null),he("FOCUS")))},[kr,At]),nt=S.useCallback(m=>{m&&(G(m.id),kr(m),At(),Ie.current!=="FIRST_PERSON"&&(Pe(null),he("FOCUS")),rt({tab:"CHAT",nonce:Date.now()}))},[kr,At]),mt=S.useCallback(m=>{var H;m&&(Lo(((H=Or.current)==null?void 0:H.sectors)||[]).length>1&&Re(br(m)),Pe(Number(m.id)),he("SECTOR"))},[]),Gn=S.useCallback(m=>{var H;m!=null&&m.id&&(Pe(Number(m.id)),Lo(((H=Or.current)==null?void 0:H.sectors)||[]).length>1&&Re(br(m))),Be(w=>w+1),he("FIRST_PERSON")},[]),Mn=S.useCallback(()=>{Pe(null),he("ISO")},[]),Nn=S.useCallback(()=>{Ie.current!=="FREE"&&Ie.current!=="FIRST_PERSON"&&he("FREE")},[]);S.useEffect(()=>{if(z!=="MAP"||me!=="FIRST_PERSON")return;const m=H=>{var L;if(H.key!=="Escape")return;const w=(((L=document.activeElement)==null?void 0:L.tagName)||"").toUpperCase();w==="INPUT"||w==="TEXTAREA"||w==="SELECT"||jn.open||d.open||(H.preventDefault(),Mn())};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[z,me,jn.open,d.open,Mn]);async function ei(m){await ze.deleteMachine(e.token,m),G(null),await et(e.token,b,null)}async function oo(m){var L;const H=await ze.createUnit(e.token,m);Array.isArray(H.units)&&y(H.units);const w=((L=H.unit)==null?void 0:L.id)||b;if(H.unit&&zr!=="ALL"){const V=Vo(H.unit);V!==zr&&tn(V)}return F(w),G(null),Pe(null),ke(null),he("ISO"),await et(e.token,w,null),H}async function Is(m,H){const w=await ze.updateUnit(e.token,m,H);return Array.isArray(w.units)&&y(w.units),await et(e.token,b,ye),w}const[ea,ti]=S.useState(!1),Rs=S.useMemo(()=>{const m=(Te==null?void 0:Te.sectors)||[];if(m.length<2)return{hasWarning:!1,reason:""};const H=Lo(m);for(const w of H){const L=m.filter(oe=>br(oe)===w),V=Xm(L,w);if(V.hasLayoutWarning)return{hasWarning:!0,reason:V.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Te]);async function ta(m){const H=await ze.applyCorporateTemplate(e.token,m);return Array.isArray(H.units)&&y(H.units),Re("ALL"),Pe(null),he("ISO"),await et(e.token,Number(m),null),H}async function na(m,H=null){ti(!0);try{const w=await ze.reorganizeUnitLayout(e.token,m,{floorLevel:H});return Array.isArray(w.units)&&y(w.units),Pe(null),me==="FIRST_PERSON"&&he("ISO"),await et(e.token,Number(m),ye),w}finally{ti(!1)}}async function Ts(m,H){var oe;const w=await ze.deleteUnit(e.token,m,H),L=Array.isArray(w.units)?w.units:[];y(L);const V=w.target_unit_id||((oe=L[0])==null?void 0:oe.id)||1;return F(V),G(null),Pe(null),ke(null),he("ISO"),await et(e.token,V,null),w}async function As(m,H){var L;const w=await ze.createSector(e.token,m,H);return Array.isArray(w.units)&&y(w.units),(L=w.sector)!=null&&L.id&&(Pe(w.sector.id),he("SECTOR")),await et(e.token,b,ye),w}async function is(m,H){const w=await ze.updateSector(e.token,m,H);return Array.isArray(w.units)&&y(w.units),await et(e.token,b,ye),w}async function io(m,H){const w=await ze.deleteSector(e.token,m,H);return Array.isArray(w.units)&&y(w.units),Number(ae)===Number(m)&&(Pe(null),he("ISO")),await et(e.token,b,ye),w}return e.checking?r.jsxs(hl,{theme:fe,children:[r.jsx(ml,{}),r.jsx(nd,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(hl,{theme:fe,children:[r.jsx(ml,{}),r.jsx(h1,{onAuthenticated:Zo,sessionNotice:i})]}):r.jsxs(hl,{theme:fe,children:[r.jsx(ml,{}),z==="MAP"&&r.jsx(S.Suspense,{fallback:r.jsx(nd,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(nv,{activeUnit:Te,machines:_t,networkDevices:fn,selectedMachine:hn,selectedNetworkDeviceId:tt,selectedSector:Nr,activeFloor:we,activeFilter:ut,nowTimestamp:C,cameraMode:me,fpEntryNonce:M,qualityMode:ot,sceneLayers:rs,onUserOrbit:Nn,onSelectMachine:Pn,onSelectNetworkDevice:m=>q((m==null?void 0:m.id)||null),onOpenMachineChat:nt,onSelectSector:mt,onEnterSector:Gn,onExitToOverview:Mn})}),r.jsxs(cv,{children:[r.jsxs(uv,{children:[r.jsxs(Yh,{children:[r.jsx(_l,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":z==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(Au,{className:"brand-dot-inline",$color:ce?fe.colors.status.NORMAL:fe.colors.status.WARNING,title:ce?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(Au,{$color:ce?fe.colors.status.NORMAL:fe.colors.status.WARNING}),r.jsx("span",{children:ce?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(Ys,{"aria-hidden":"true"}),r.jsxs(dv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(Oo,{type:"button",$active:z==="NETWORK","aria-current":z==="NETWORK"?"page":void 0,onClick:()=>J("NETWORK"),children:[r.jsx(Wo,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Oo,{type:"button",$active:z==="MAP","aria-current":z==="MAP"?"page":void 0,onClick:()=>J("MAP"),children:[r.jsx(wu,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Oo,{type:"button",$active:z==="MESSAGES","aria-current":z==="MESSAGES"?"page":void 0,onClick:()=>J("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(Ks,{size:13}),r.jsx("span",{children:"Mensagens"}),Ft>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:Ft})]}),r.jsxs(Oo,{type:"button",$active:z==="INVENTORY","aria-current":z==="INVENTORY"?"page":void 0,onClick:()=>J("INVENTORY"),children:[r.jsx(Su,{size:13}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Oo,{type:"button",$active:z==="MONITORING","aria-current":z==="MONITORING"?"page":void 0,onClick:()=>J("MONITORING"),children:[r.jsx(dh,{size:13}),r.jsx("span",{children:"Monitoramento"}),Wt>0&&r.jsx("span",{className:"m-badge",children:Wt})]}),r.jsxs(Oo,{type:"button",$active:z==="SETTINGS","aria-current":z==="SETTINGS"?"page":void 0,onClick:()=>J("SETTINGS"),children:[r.jsx(ph,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),z==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(Ys,{"aria-hidden":"true"}),r.jsxs(hv,{"aria-label":"Unidades de Saúde",children:[r.jsx(Db,{units:h,selectedUnitId:b,neighborhoodFilter:zr,onNeighborhoodFilterChange:tn,onSelectUnit:m=>{F(m),G(null),Pe(null),Ot("ALL"),ke(null),he("ISO")}}),kn&&r.jsxs(mv,{children:[r.jsx(Li,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>Vn("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(vu,{size:14})}),Te&&r.jsx(Li,{type:"button",$iconOnly:!0,onClick:()=>Vn("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(Sl,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(gv,{children:[r.jsxs(Li,{type:"button",onClick:st,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(ch,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((lo=e.user)==null?void 0:lo.role)==="ADMIN_N2"&&r.jsxs(Li,{type:"button",$accent:!0,onClick:()=>f({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(ed,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(Ys,{"aria-hidden":"true"}),r.jsxs(wv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:qh(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:td(e.user.name)}),r.jsx("span",{className:"u-role",children:Gh[e.user.role]||e.user.role})]}),r.jsx(Fi,{type:"button",$danger:!0,onClick:()=>jr(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(uh,{size:14})})]})]}),r.jsxs(xv,{type:"button","data-mobile-menu-btn":"true",$dotColor:Wt>0?"#C81E1E":"#0F766E",onClick:()=>it(!0),"aria-label":"Abrir menu de navegação","aria-expanded":un,children:[r.jsx(mh,{size:19}),(Wt>0||Ft>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),z==="MAP"?r.jsxs(Sv,{children:[r.jsxs(jv,{children:[r.jsxs(Ev,{children:[r.jsx(Iv,{children:ee?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:fe.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:fe.colors.textSecondary,padding:"0 8px"},children:`3D · ${me}`}),r.jsxs(Fn,{type:"button",onClick:()=>Sr(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(jl,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(Fn,{type:"button",$active:me==="ISO",onClick:()=>{Pe(null),he("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(Fn,{type:"button",$active:me==="TOP",onClick:()=>he("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(Fn,{type:"button",$active:me==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(me==="FIRST_PERSON")Mn();else{const m=Nr||((Te==null?void 0:Te.sectors)||[]).find(H=>Number(H.id)===Number(hn==null?void 0:hn.sector_id))||((Te==null?void 0:Te.sectors)||[])[0]||null;Gn(m)}},title:me==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(hh,{size:13}),r.jsx("span",{children:me==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(Fn,{type:"button",$active:me==="FOCUS",onClick:()=>he("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(Fn,{type:"button",$active:me==="ORBIT",onClick:()=>he(m=>m==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),os&&r.jsxs(r.Fragment,{children:[r.jsx(Ys,{"aria-hidden":"true"}),r.jsxs(Fn,{type:"button","data-floor-btn":"ALL",$active:we==="ALL",onClick:()=>{Re("ALL"),Pe(null),(me==="FIRST_PERSON"||me==="SECTOR")&&he("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",jt.length,")"]}),jt.map(m=>r.jsxs(Fn,{type:"button","data-floor-btn":String(m),$active:Number(we)===m,onClick:()=>{Re(m),Pe(null),(me==="FIRST_PERSON"||me==="SECTOR")&&he("ISO")},title:`Exibir ${m}º andar em corte aberto`,children:[m,"º Andar"]},`fl-btn-${m}`))]}),r.jsx(Ys,{"aria-hidden":"true"}),r.jsxs(Fn,{type:"button",$active:rs.furniture,onClick:()=>so("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(Dy,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(Fn,{type:"button",$active:rs.labels,onClick:()=>so("labels"),title:"Alternar rótulos das estações",children:[r.jsx(By,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsxs(Fn,{type:"button","data-quality-toggle":"true",$active:ot==="HIGH",onClick:()=>{Lt(m=>{const H=m==="HIGH"?"BALANCED":m==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",H)}catch{}return H})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(Wm,{size:13}),r.jsx("span",{children:ot==="HIGH"?"Realista":ot==="BALANCED"?"Equilibrado":"Fluido"})]}),((ni=e.user)==null?void 0:ni.role)==="ADMIN_N2"&&Te&&Rs.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(Ys,{"aria-hidden":"true"}),r.jsxs(Fn,{type:"button","data-reorganize-layout":"true",disabled:ea,onClick:()=>na(Te.id),title:`${Rs.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(eo,{size:13}),r.jsx("span",{children:ea?"Organizando...":"Organizar corredores"})]})]}),r.jsx(Ys,{"aria-hidden":"true"}),r.jsx(Fn,{type:"button",onClick:()=>Sr(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(jl,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!ee||ut!=="ALL")&&r.jsxs(_v,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[g1.filter(m=>m.id!=="IDLE"||U.supportsIdleCount>0||U.idle>0).map(m=>{const H={ALL:U.total,ONLINE:U.online,WARNING:U.warning,CRITICAL:U.critical,OFFLINE:U.offline,OFFLINE_24H:U.offline24h,IDLE:U.idle,MESSAGES:U.withMessages},w={ALL:{dot:fe.colors.textSecondary,tone:fe.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:bt.NORMAL.accent,tone:bt.NORMAL.text,bg:bt.NORMAL.pillBg},WARNING:{dot:bt.WARNING.accent,tone:bt.WARNING.text,bg:bt.WARNING.pillBg},CRITICAL:{dot:bt.CRITICAL.accent,tone:bt.CRITICAL.text,bg:bt.CRITICAL.pillBg},OFFLINE:{dot:bt.OFFLINE.accent,tone:bt.OFFLINE.text,bg:bt.OFFLINE.pillBg},OFFLINE_24H:{dot:bt.OFFLINE_24H.accent,tone:bt.OFFLINE_24H.text,bg:bt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Wi,tone:Wi,bg:"rgba(15, 118, 110, 0.12)"}},L=w[m.id]||w.ALL,V=H[m.id]??0,oe=ut===m.id;return r.jsxs(Cv,{type:"button","data-map-filter":m.id,$active:oe,$zero:V===0&&m.id!=="ALL",$dot:L.dot,$tone:L.tone,$activeBg:L.bg,"aria-pressed":oe,onClick:()=>Ot(Oe=>Oe===m.id&&m.id!=="ALL"?"ALL":m.id),children:[m.id==="MESSAGES"?r.jsx(Ks,{size:11}):m.id==="OFFLINE_24H"?r.jsx(_s,{size:11}):m.id==="IDLE"?r.jsx(fh,{size:11}):m.id==="CRITICAL"?r.jsx(Gy,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:m.label}),r.jsx("span",{className:"f-cnt",children:V})]},m.id)}),ut!=="ALL"&&r.jsxs(Lu,{type:"button",onClick:()=>Ot("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(lh,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(Rv,{children:[(()=>{const H=[..._t.map(L=>({machine:L,info:Ou(L,Sn)})).filter(({info:L})=>L.isInactive24h).filter(({machine:L})=>!_.some(V=>Number(V.machine_id)===Number(L.id)&&V.metric_name==="INACTIVITY_24H"&&V.status!=="RESOLVED")).map(({machine:L,info:V})=>({id:`live-inact-${L.id}`,machine_id:L.id,hostname:L.hostname,unit_name:L.unit_name||(Te==null?void 0:Te.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:V.mode==="OFFLINE"?`Sem comunicação há ${Fo(V.seconds)} (>24h).`:`Ligado sem interação há ${Fo(V.seconds)} (>24h).`})),..._],w=H.filter(L=>L.status!=="RESOLVED").length;return dn?r.jsxs(Tv,{type:"button",onClick:()=>pn(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(Hy,{size:15}),r.jsx("span",{children:"Painel"}),w>0&&r.jsx("span",{className:"alert-pill",children:w})]}):r.jsxs(Av,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(Mu,{children:[r.jsxs(zu,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${Ae.total} PCs`,children:[U.total," PCs"]}),r.jsx(Fi,{type:"button",onClick:()=>pn(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(vd,{size:14})})]})]}),r.jsxs(Pv,{children:[r.jsxs(ll,{$color:fe.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:U.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(ll,{$color:fe.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:U.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(ll,{$color:fe.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:U.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(ll,{$color:fe.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:U.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(U.offline24h>0||U.totalPendingMessages>0||U.idle>0)&&r.jsxs($v,{children:[U.offline24h>0&&r.jsxs(Pu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>Ot(L=>L==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(_s,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:U.offline24h})]})]}),U.totalPendingMessages>0&&r.jsxs(Pu,{type:"button",$color:Wi,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>Ot(L=>L==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(Ks,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:U.totalPendingMessages})]})]}),U.idle>0&&r.jsxs(Pu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>Ot(L=>L==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(fh,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:U.idle})]})]})]})]}),r.jsxs(Mu,{children:[r.jsxs(zu,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Te==null?void 0:Te.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[ae&&r.jsxs(Lu,{type:"button",onClick:()=>{Pe(null),he("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(lh,{size:12}),r.jsx("span",{children:"Geral"})]}),kn&&Te&&r.jsxs(Lu,{type:"button",onClick:()=>Vn("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(vu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Te==null?void 0:Te.sectors)||[]).length===0?r.jsxs(Kh,{children:["Nenhum setor cadastrado."," ",kn&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(Mv,{children:(os?jt:[null]).map(L=>{const V=L===null?(Te==null?void 0:Te.sectors)||[]:((Te==null?void 0:Te.sectors)||[]).filter(oe=>br(oe)===L);return r.jsxs(Kt.Fragment,{children:[L!==null&&r.jsxs("button",{type:"button",onClick:()=>{Re(L),Pe(null),he("ISO")},style:{border:"none",background:Number(we)===L?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(we)===L?fe.colors.brandPrimary:fe.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:L>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:L===1?"1º Andar (Térreo)":`${L}º Andar`}),r.jsxs("span",{children:[V.length," salas"]})]}),V.map(oe=>{const Oe=_t.filter(lt=>Number(lt.sector_id)===Number(oe.id)),mn=ae===oe.id;return r.jsxs(zv,{$selected:mn,onClick:()=>{mn?(Pe(null),he("ISO")):(os&&Re(br(oe)),Pe(oe.id),he("SECTOR"))},title:`Filtrar e aproximar no setor ${be(oe.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:be(oe.name)}),r.jsx("div",{className:"s-code",children:oe.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:Oe.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(Fi,{type:"button",title:`Entrar em ${be(oe.name)} (1ª pessoa)`,"aria-label":`Entrar em ${be(oe.name)} em primeira pessoa`,onClick:lt=>{lt.stopPropagation(),Gn(oe)},children:r.jsx(hh,{size:13})}),kn&&r.jsxs(r.Fragment,{children:[r.jsx(Fi,{type:"button",title:`Editar setor ${be(oe.name)}`,"aria-label":`Editar setor ${be(oe.name)}`,onClick:lt=>{lt.stopPropagation(),Vn("EDIT_SECTOR",oe)},children:r.jsx(Sl,{size:13})}),r.jsx(Fi,{type:"button",$danger:!0,title:`Excluir setor ${be(oe.name)}`,"aria-label":`Excluir setor ${be(oe.name)}`,onClick:lt=>{lt.stopPropagation(),Vn("DELETE_SECTOR",oe)},children:r.jsx(Cl,{size:13})})]})]})]})]},oe.id)})]},`rail-fl-${L??"all"}`)})})]}),r.jsxs(Mu,{children:[r.jsxs(zu,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[w," ",w===1?"ativo":"ativos"]})]}),H.length===0?r.jsx(Kh,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):H.slice(0,5).map(L=>r.jsxs(Lv,{type:"button",$severity:L.severity,$clickable:!!L.machine_id,onClick:()=>{L.machine_id&&(G(Number(L.machine_id)),he("FOCUS"),At())},title:L.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:be(L.hostname||`PC #${L.machine_id}`)}),r.jsx("span",{className:"a-tag",children:L.metric_name==="INACTIVITY_24H"&&L.status!=="RESOLVED"?"Inativo >24h":L.status||L.severity})]}),r.jsx("div",{className:"a-msg",children:be(L.message)}),r.jsxs("div",{className:"a-meta",children:[be(L.unit_name||""),L.external_ticket_id?` · #${L.external_ticket_id}`:""]})]},L.id||L.incident_key))]})]})})(),!at&&(_e==null?void 0:_e.machine)&&r.jsxs(Nv,{type:"button","data-drawer-reopen":"true",onClick:()=>At(),title:`Abrir inspetor de ${be(_e.machine.hostname)}`,children:[r.jsx(Yi,{size:14}),r.jsx("span",{children:be(_e.machine.hostname)})]})]}),r.jsxs(Ov,{children:[r.jsxs(Fv,{type:"button",$collapsed:An,onClick:()=>Rt(m=>!m),"aria-expanded":!An,"aria-controls":"rmm-bottom-dock","aria-label":An?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(jl,{size:13})}),r.jsx("span",{children:An?`${_t.length} ${_t.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(Dv,{id:"rmm-bottom-dock",$collapsed:An,"aria-hidden":An,children:[r.jsxs(Bv,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:be((Te==null?void 0:Te.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[ge.length," de ",_t.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(Dm,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:ar,onChange:m=>Mr(m.target.value)})]})]}),ge.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:fe.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),r.jsx("button",{type:"button",onClick:st,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:fe.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),ge.map(m=>{const H=fe.colors.status[m.health_status]||fe.colors.status.NORMAL,w=(hn==null?void 0:hn.id)===m.id,L=Math.min(100,Math.max(0,Number(m.cpu_usage_pct||0))),V=Math.min(100,Math.max(0,Number(m.ram_usage_pct||0))),oe=Math.min(100,Math.max(0,Number(m.disk_usage_pct||0))),Oe=Math.max(0,Math.floor(Number(m.idle_seconds||0))),mn=hd(m.agent_version,"2.3.0"),lt=Ou(m,Sn),gn=m.last_seen_at?Math.max(0,Math.floor((Sn-new Date(m.last_seen_at).getTime())/1e3)):0,as=lt.isInactive24h?`Inativo >24h (${Fo(lt.seconds)})`:m.health_status==="OFFLINE"?`Desligado há ${Fo(gn)}`:mn?`Ativo (${m.agent_version||"2.2.0"})`:Oe<180?`Em uso (${Fo(Oe)})`:`Ocioso há ${Fo(Oe)}`,_r=lt.isInactive24h?fe.colors.status.CRITICAL:m.health_status==="OFFLINE"?fe.colors.status.OFFLINE:Oe<180?fe.colors.status.NORMAL:fe.colors.status.WARNING,Cr=m.health_status==="NORMAL"?"Online":m.health_status==="WARNING"?"Atenção":m.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(Hv,{type:"button",$selected:w,$inact:lt.isInactive24h,$prnOk:!!m.spooler_running,onClick:()=>{G(m.id),kr(m),he("FOCUS"),At()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(Au,{$color:H}),m.sector_code]}),r.jsx("span",{children:Cr})]}),r.jsxs("div",{className:"n-host",children:[r.jsx("span",{children:m.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(m.pending_messages_count||0)>0&&r.jsxs("span",{title:`${m.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Wi,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(Ks,{size:10}),m.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:m.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(Es,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",L.toFixed(0),"% · RAM ",V.toFixed(0),"% · ",m.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:_r},children:[lt.isInactive24h&&r.jsx(eo,{size:12}),r.jsx("span",{children:as})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${L.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${L}%`,background:fe.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${V.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${V}%`,background:fe.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${oe.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${oe}%`,background:fe.colors.status.OFFLINE}})})]})]},m.id)})]})]})]}),(!dn||at&&_e)&&r.jsx(kv,{onClick:()=>{pn(!0),Un(!1)},"aria-hidden":"true"}),at&&_e&&r.jsx(ib,{token:e.token,diagnostics:_e,units:h,chatMessages:R,taskCatalog:K,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:nr,policySyncNonce:ln,remoteSyncNonce:It,energySyncNonce:ht,onManageMachinePolicies:m=>{St("POLICIES"),ir(m||null),J("SETTINGS")},onOpenRemoteSettings:()=>{St("REMOTE"),J("SETTINGS")},onDispatchTask:Ge,onLoadPrinters:Ct,onRefreshTelemetryNow:nn,onUpdateMachineAgent:Vt,onSendMessage:Ye,onAckMessages:Xt,onUpdateLocation:Tt,onDeleteMachine:ei,onFocusCamera:()=>he("FOCUS"),onClose:()=>Un(!1)})]}):r.jsx(pv,{$lockScroll:z==="MESSAGES",children:r.jsxs(S.Suspense,{fallback:r.jsx(fv,{children:"Carregando módulo..."}),children:[z==="NETWORK"&&r.jsx(av,{units:h,allMachines:A,networkDevices:cn,energyByUnit:en,nowTimestamp:Sn,socketConnected:ce,onOpenUnitInMap:Fr,onOpenMachineChatInMap:Dr,onRefreshFleet:()=>et(e.token,b,ye)}),z==="MESSAGES"&&r.jsx(lv,{token:e.token,currentUser:e.user,units:h,allMachines:A,alerts:_,nowTimestamp:Sn,targetMachineRequest:E,latestMessageEvent:le,latestAckEvent:pe,latestDeliveredEvent:ie,latestTaskEvent:xe,onOpenMachineInMap:Er,onRefreshUnits:()=>ze.getUnits(e.token).then(m=>y(m.units||[])).catch(()=>{})}),z==="INVENTORY"&&r.jsx(sv,{token:e.token,units:h,allMachines:A,networkDevices:cn,networkSyncNonce:Dn,latestDiscoveryEvent:wr,currentUser:e.user,latestAgentVersion:(te==null?void 0:te.latest_version)||"2.10.0-native-exe",onOpenMachineInMap:Er,onOpenUnitInMap:(m,H)=>{const w=h.find(L=>Number(L.id)===Number(m));w&&Fr(w),H&&q(H)},onUpdateLocation:Tt,onRevokeMachine:kt,onRefreshFleet:()=>et(e.token,b,ye)}),z==="MONITORING"&&r.jsx(ov,{token:e.token,units:h,allMachines:A,alerts:_,networkAlerts:rr,currentUser:e.user,latestAuditEvent:O,energySyncNonce:ht,onOpenMachineInMap:Er,onOpenEnergySettings:()=>{Bn("TARIFF"),St("ENERGY"),J("SETTINGS")},onOpenPowerSchedules:()=>{Bn("SHUTDOWN"),St("ENERGY"),J("SETTINGS")},onRefreshFleet:()=>et(e.token,b,ye)}),z==="SETTINGS"&&r.jsx(iv,{token:e.token,currentUser:e.user,units:h,allMachines:A,agentInfo:te,onDownloadAgent:st,onRevokeMachine:kt,initialSection:Ze,energyInitialSubTab:Tn,policySyncNonce:ln,remoteSyncNonce:It,powerSyncNonce:Et,policyTargetMachine:Cs,onClearPolicyTarget:()=>ir(null)})]})}),r.jsxs(vv,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(Oi,{type:"button",$active:z==="NETWORK",onClick:()=>{it(!1),J("NETWORK")},children:[r.jsx(Wo,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Oi,{type:"button",$active:z==="MAP",onClick:()=>{it(!1),J("MAP")},children:[r.jsx(wu,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Oi,{type:"button",$active:z==="MESSAGES",$badgeTone:"msg",onClick:()=>{it(!1),J("MESSAGES")},children:[r.jsx(Ks,{size:18}),r.jsx("span",{children:"Mensagens"}),Ft>0&&r.jsx("span",{className:"b-badge",children:Ft>99?"99+":Ft})]}),r.jsxs(Oi,{type:"button",$active:z==="INVENTORY",onClick:()=>{it(!1),J("INVENTORY")},children:[r.jsx(Su,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Oi,{type:"button",$active:z==="MONITORING"||z==="SETTINGS"||un,onClick:()=>it(m=>!m),children:[r.jsx(mh,{size:18}),r.jsx("span",{children:"Mais"}),Wt>0&&r.jsx("span",{className:"b-badge",children:Wt>99?"99+":Wt})]})]}),un&&r.jsx(yv,{"data-mobile-nav-backdrop":"true",onClick:()=>it(!1),children:r.jsxs(bv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:m=>m.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(Yh,{children:[r.jsx(_l,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:fe.colors.textSecondary},children:ce?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(Li,{type:"button",$iconOnly:!0,onClick:()=>it(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(es,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:qh(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:td(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[Gh[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(gr,{type:"button",$active:z==="NETWORK",onClick:()=>{J("NETWORK"),it(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Wo,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(gr,{type:"button",$active:z==="MAP",onClick:()=>{J("MAP"),it(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(wu,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(gr,{type:"button",$active:z==="MESSAGES",onClick:()=>{J("MESSAGES"),it(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(Ks,{size:17}),r.jsx("span",{children:"Mensagens"})]}),Ft>0&&r.jsx("span",{className:"item-badge msg",children:Ft})]}),r.jsx(gr,{type:"button",$active:z==="INVENTORY",onClick:()=>{J("INVENTORY"),it(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Su,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(gr,{type:"button",$active:z==="MONITORING",onClick:()=>{J("MONITORING"),it(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(dh,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),Wt>0&&r.jsx("span",{className:"item-badge",children:Wt})]}),r.jsx(gr,{type:"button",$active:z==="SETTINGS",onClick:()=>{J("SETTINGS"),it(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ph,{size:17}),r.jsx("span",{children:"Configurações"})]})}),kn&&z==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(gr,{type:"button",onClick:()=>{it(!1),Vn("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(vu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Te&&r.jsx(gr,{type:"button",onClick:()=>{it(!1),Vn("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Sl,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[r.jsx(gr,{type:"button",onClick:()=>{it(!1),st()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ch,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((lr=e.user)==null?void 0:lr.role)==="ADMIN_N2"&&r.jsx(gr,{type:"button",onClick:()=>{it(!1),f({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(ed,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(gr,{type:"button",$danger:!0,onClick:()=>{it(!1),jr("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(uh,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(Zb,{isOpen:jn.isOpen,initialMode:jn.mode,units:h,activeUnit:Te,targetSector:jn.targetSector,machines:_t,onClose:ss,onCreateUnit:oo,onUpdateUnit:Is,onDeleteUnit:Ts,onCreateSector:As,onUpdateSector:is,onDeleteSector:io,onApplyCorporateTemplate:((co=e.user)==null?void 0:co.role)==="ADMIN_N2"?ta:null,onReorganizeUnitLayout:((Ms=e.user)==null?void 0:Ms.role)==="ADMIN_N2"?na:null,defaultFloorLevel:we!=="ALL"?Number(we):1}),tt&&z==="MAP"&&r.jsx(Nb,{token:e.token,deviceId:tt,currentUser:e.user,syncNonce:Dn,onClose:()=>q(null),onDeletedDevice:()=>{q(null),et(e.token,b,ye)},onUpdatedDevice:()=>et(e.token,b,ye),onOpenProbeMachine:m=>{q(null);const H=A.find(w=>Number(w.id)===Number(m));H&&Er(H)}}),d.open&&r.jsx(Uv,{onClick:()=>!d.busy&&f({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(Wv,{onClick:m=>m.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[Ae.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&r.jsx("div",{className:"modal-result",children:d.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(Gv,{type:"button",disabled:d.busy,onClick:()=>f({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&r.jsx(Vv,{type:"button",disabled:d.busy,onClick:Le,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}Tx.createRoot(document.getElementById("root")).render(r.jsx(Kt.StrictMode,{children:r.jsx(qv,{})}));export{Dy as $,ze as A,Dm as B,Rh as C,Ym as D,$l as E,tv as F,Um as G,ph as H,fh as I,vu as J,Th as K,ab as L,Wi as M,Il as N,Nb as O,es as P,Zn as Q,Kt as R,sw as S,Vo as T,Ho as U,Js as V,ev as W,hd as X,yh as Y,ch as Z,Qv as _,Gm as a,Bo as a0,Sl as a1,wd as a2,Vy as a3,il as a4,Wo as a5,Yi as a6,Es as a7,Sd as a8,Su as a9,Cl as aa,Bm as ab,el as ac,Oy as ad,Xv as ae,Jv as af,Wy as ag,Kv as ah,Hm as ai,b1 as aj,_l as ak,bt as al,Zv as am,vd as an,Zu as ao,ew as ap,tw as aq,nw as ar,fe as as,wu as at,rw as au,Yy as av,Fy as aw,ku as ax,Wm as ay,br as b,iw as c,qm as d,Ks as e,be as f,Km as g,N as h,ow as i,r as j,Gy as k,eo as l,_s as m,js as n,qy as o,Lo as p,Xm as q,S as r,lw as s,hh as t,lh as u,aw as v,y1 as w,Tx as x,sd as y,jx as z};
