const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-Dsx0T2cK.js","assets/assetLoader-DjVD2xTU.js","assets/ModelShowcase-DLfemr-F.js","assets/MonitoringAuditView-BD1BX8cb.js","assets/RemoteRecordingPlayerModal-hrmKh6wR.js","assets/SettingsView-BxjC8fxy.js"])))=>i.map(i=>d[i]);
(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const f of d)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function i(d){const f={};return d.integrity&&(f.integrity=d.integrity),d.referrerPolicy&&(f.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?f.credentials="include":d.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function l(d){if(d.ep)return;d.ep=!0;const f=i(d);fetch(d.href,f)}})();function kx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var pu={exports:{}},Mi={},fu={exports:{}},Ke={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bf;function Nx(){if(Bf)return Ke;Bf=1;var e=Symbol.for("react.element"),s=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),h=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),b=Symbol.for("react.suspense"),D=Symbol.for("react.memo"),A=Symbol.for("react.lazy"),H=Symbol.iterator;function z(w){return w===null||typeof w!="object"?null:(w=H&&w[H]||w["@@iterator"],typeof w=="function"?w:null)}var Z={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},re=Object.assign,oe={};function F(w,O,Ne){this.props=w,this.context=O,this.refs=oe,this.updater=Ne||Z}F.prototype.isReactComponent={},F.prototype.setState=function(w,O){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,O,"setState")},F.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function U(){}U.prototype=F.prototype;function E(w,O,Ne){this.props=w,this.context=O,this.refs=oe,this.updater=Ne||Z}var I=E.prototype=new U;I.constructor=E,re(I,F.prototype),I.isPureReactComponent=!0;var ue=Array.isArray,K=Object.prototype.hasOwnProperty,de={current:null},se={key:!0,ref:!0,__self:!0,__source:!0};function ae(w,O,Ne){var V,be={},me=null,fe=null;if(O!=null)for(V in O.ref!==void 0&&(fe=O.ref),O.key!==void 0&&(me=""+O.key),O)K.call(O,V)&&!se.hasOwnProperty(V)&&(be[V]=O[V]);var xe=arguments.length-2;if(xe===1)be.children=Ne;else if(1<xe){for(var Re=Array(xe),P=0;P<xe;P++)Re[P]=arguments[P+2];be.children=Re}if(w&&w.defaultProps)for(V in xe=w.defaultProps,xe)be[V]===void 0&&(be[V]=xe[V]);return{$$typeof:e,type:w,key:me,ref:fe,props:be,_owner:de.current}}function g(w,O){return{$$typeof:e,type:w.type,key:O,ref:w.ref,props:w.props,_owner:w._owner}}function he(w){return typeof w=="object"&&w!==null&&w.$$typeof===e}function $e(w){var O={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(Ne){return O[Ne]})}var we=/\/+/g;function W(w,O){return typeof w=="object"&&w!==null&&w.key!=null?$e(""+w.key):O.toString(36)}function ne(w,O,Ne,V,be){var me=typeof w;(me==="undefined"||me==="boolean")&&(w=null);var fe=!1;if(w===null)fe=!0;else switch(me){case"string":case"number":fe=!0;break;case"object":switch(w.$$typeof){case e:case s:fe=!0}}if(fe)return fe=w,be=be(fe),w=V===""?"."+W(fe,0):V,ue(be)?(Ne="",w!=null&&(Ne=w.replace(we,"$&/")+"/"),ne(be,O,Ne,"",function(P){return P})):be!=null&&(he(be)&&(be=g(be,Ne+(!be.key||fe&&fe.key===be.key?"":(""+be.key).replace(we,"$&/")+"/")+w)),O.push(be)),1;if(fe=0,V=V===""?".":V+":",ue(w))for(var xe=0;xe<w.length;xe++){me=w[xe];var Re=V+W(me,xe);fe+=ne(me,O,Ne,Re,be)}else if(Re=z(w),typeof Re=="function")for(w=Re.call(w),xe=0;!(me=w.next()).done;)me=me.value,Re=V+W(me,xe++),fe+=ne(me,O,Ne,Re,be);else if(me==="object")throw O=String(w),Error("Objects are not valid as a React child (found: "+(O==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":O)+"). If you meant to render a collection of children, use an array instead.");return fe}function Te(w,O,Ne){if(w==null)return w;var V=[],be=0;return ne(w,V,"","",function(me){return O.call(Ne,me,be++)}),V}function Pe(w){if(w._status===-1){var O=w._result;O=O(),O.then(function(Ne){(w._status===0||w._status===-1)&&(w._status=1,w._result=Ne)},function(Ne){(w._status===0||w._status===-1)&&(w._status=2,w._result=Ne)}),w._status===-1&&(w._status=0,w._result=O)}if(w._status===1)return w._result.default;throw w._result}var ke={current:null},$={transition:null},B={ReactCurrentDispatcher:ke,ReactCurrentBatchConfig:$,ReactCurrentOwner:de};function Y(){throw Error("act(...) is not supported in production builds of React.")}return Ke.Children={map:Te,forEach:function(w,O,Ne){Te(w,function(){O.apply(this,arguments)},Ne)},count:function(w){var O=0;return Te(w,function(){O++}),O},toArray:function(w){return Te(w,function(O){return O})||[]},only:function(w){if(!he(w))throw Error("React.Children.only expected to receive a single React element child.");return w}},Ke.Component=F,Ke.Fragment=i,Ke.Profiler=d,Ke.PureComponent=E,Ke.StrictMode=l,Ke.Suspense=b,Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=B,Ke.act=Y,Ke.cloneElement=function(w,O,Ne){if(w==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+w+".");var V=re({},w.props),be=w.key,me=w.ref,fe=w._owner;if(O!=null){if(O.ref!==void 0&&(me=O.ref,fe=de.current),O.key!==void 0&&(be=""+O.key),w.type&&w.type.defaultProps)var xe=w.type.defaultProps;for(Re in O)K.call(O,Re)&&!se.hasOwnProperty(Re)&&(V[Re]=O[Re]===void 0&&xe!==void 0?xe[Re]:O[Re])}var Re=arguments.length-2;if(Re===1)V.children=Ne;else if(1<Re){xe=Array(Re);for(var P=0;P<Re;P++)xe[P]=arguments[P+2];V.children=xe}return{$$typeof:e,type:w.type,key:be,ref:me,props:V,_owner:fe}},Ke.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},w.Provider={$$typeof:f,_context:w},w.Consumer=w},Ke.createElement=ae,Ke.createFactory=function(w){var O=ae.bind(null,w);return O.type=w,O},Ke.createRef=function(){return{current:null}},Ke.forwardRef=function(w){return{$$typeof:x,render:w}},Ke.isValidElement=he,Ke.lazy=function(w){return{$$typeof:A,_payload:{_status:-1,_result:w},_init:Pe}},Ke.memo=function(w,O){return{$$typeof:D,type:w,compare:O===void 0?null:O}},Ke.startTransition=function(w){var O=$.transition;$.transition={};try{w()}finally{$.transition=O}},Ke.unstable_act=Y,Ke.useCallback=function(w,O){return ke.current.useCallback(w,O)},Ke.useContext=function(w){return ke.current.useContext(w)},Ke.useDebugValue=function(){},Ke.useDeferredValue=function(w){return ke.current.useDeferredValue(w)},Ke.useEffect=function(w,O){return ke.current.useEffect(w,O)},Ke.useId=function(){return ke.current.useId()},Ke.useImperativeHandle=function(w,O,Ne){return ke.current.useImperativeHandle(w,O,Ne)},Ke.useInsertionEffect=function(w,O){return ke.current.useInsertionEffect(w,O)},Ke.useLayoutEffect=function(w,O){return ke.current.useLayoutEffect(w,O)},Ke.useMemo=function(w,O){return ke.current.useMemo(w,O)},Ke.useReducer=function(w,O,Ne){return ke.current.useReducer(w,O,Ne)},Ke.useRef=function(w){return ke.current.useRef(w)},Ke.useState=function(w){return ke.current.useState(w)},Ke.useSyncExternalStore=function(w,O,Ne){return ke.current.useSyncExternalStore(w,O,Ne)},Ke.useTransition=function(){return ke.current.useTransition()},Ke.version="18.3.1",Ke}var Hf;function ud(){return Hf||(Hf=1,fu.exports=Nx()),fu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uf;function Ex(){if(Uf)return Mi;Uf=1;var e=ud(),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function h(x,b,D){var A,H={},z=null,Z=null;D!==void 0&&(z=""+D),b.key!==void 0&&(z=""+b.key),b.ref!==void 0&&(Z=b.ref);for(A in b)l.call(b,A)&&!f.hasOwnProperty(A)&&(H[A]=b[A]);if(x&&x.defaultProps)for(A in b=x.defaultProps,b)H[A]===void 0&&(H[A]=b[A]);return{$$typeof:s,type:x,key:z,ref:Z,props:H,_owner:d.current}}return Mi.Fragment=i,Mi.jsx=h,Mi.jsxs=h,Mi}var Wf;function _x(){return Wf||(Wf=1,pu.exports=Ex()),pu.exports}var r=_x(),v=ud();const Ut=kx(v);var sl={},hu={exports:{}},Nn={},mu={exports:{}},gu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vf;function Cx(){return Vf||(Vf=1,(function(e){function s($,B){var Y=$.length;$.push(B);e:for(;0<Y;){var w=Y-1>>>1,O=$[w];if(0<d(O,B))$[w]=B,$[Y]=O,Y=w;else break e}}function i($){return $.length===0?null:$[0]}function l($){if($.length===0)return null;var B=$[0],Y=$.pop();if(Y!==B){$[0]=Y;e:for(var w=0,O=$.length,Ne=O>>>1;w<Ne;){var V=2*(w+1)-1,be=$[V],me=V+1,fe=$[me];if(0>d(be,Y))me<O&&0>d(fe,be)?($[w]=fe,$[me]=Y,w=me):($[w]=be,$[V]=Y,w=V);else if(me<O&&0>d(fe,Y))$[w]=fe,$[me]=Y,w=me;else break e}}return B}function d($,B){var Y=$.sortIndex-B.sortIndex;return Y!==0?Y:$.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;e.unstable_now=function(){return f.now()}}else{var h=Date,x=h.now();e.unstable_now=function(){return h.now()-x}}var b=[],D=[],A=1,H=null,z=3,Z=!1,re=!1,oe=!1,F=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I($){for(var B=i(D);B!==null;){if(B.callback===null)l(D);else if(B.startTime<=$)l(D),B.sortIndex=B.expirationTime,s(b,B);else break;B=i(D)}}function ue($){if(oe=!1,I($),!re)if(i(b)!==null)re=!0,Pe(K);else{var B=i(D);B!==null&&ke(ue,B.startTime-$)}}function K($,B){re=!1,oe&&(oe=!1,U(ae),ae=-1),Z=!0;var Y=z;try{for(I(B),H=i(b);H!==null&&(!(H.expirationTime>B)||$&&!$e());){var w=H.callback;if(typeof w=="function"){H.callback=null,z=H.priorityLevel;var O=w(H.expirationTime<=B);B=e.unstable_now(),typeof O=="function"?H.callback=O:H===i(b)&&l(b),I(B)}else l(b);H=i(b)}if(H!==null)var Ne=!0;else{var V=i(D);V!==null&&ke(ue,V.startTime-B),Ne=!1}return Ne}finally{H=null,z=Y,Z=!1}}var de=!1,se=null,ae=-1,g=5,he=-1;function $e(){return!(e.unstable_now()-he<g)}function we(){if(se!==null){var $=e.unstable_now();he=$;var B=!0;try{B=se(!0,$)}finally{B?W():(de=!1,se=null)}}else de=!1}var W;if(typeof E=="function")W=function(){E(we)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,Te=ne.port2;ne.port1.onmessage=we,W=function(){Te.postMessage(null)}}else W=function(){F(we,0)};function Pe($){se=$,de||(de=!0,W())}function ke($,B){ae=F(function(){$(e.unstable_now())},B)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function($){$.callback=null},e.unstable_continueExecution=function(){re||Z||(re=!0,Pe(K))},e.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):g=0<$?Math.floor(1e3/$):5},e.unstable_getCurrentPriorityLevel=function(){return z},e.unstable_getFirstCallbackNode=function(){return i(b)},e.unstable_next=function($){switch(z){case 1:case 2:case 3:var B=3;break;default:B=z}var Y=z;z=B;try{return $()}finally{z=Y}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function($,B){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var Y=z;z=$;try{return B()}finally{z=Y}},e.unstable_scheduleCallback=function($,B,Y){var w=e.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?w+Y:w):Y=w,$){case 1:var O=-1;break;case 2:O=250;break;case 5:O=1073741823;break;case 4:O=1e4;break;default:O=5e3}return O=Y+O,$={id:A++,callback:B,priorityLevel:$,startTime:Y,expirationTime:O,sortIndex:-1},Y>w?($.sortIndex=Y,s(D,$),i(b)===null&&$===i(D)&&(oe?(U(ae),ae=-1):oe=!0,ke(ue,Y-w))):($.sortIndex=O,s(b,$),re||Z||(re=!0,Pe(K))),$},e.unstable_shouldYield=$e,e.unstable_wrapCallback=function($){var B=z;return function(){var Y=z;z=B;try{return $.apply(this,arguments)}finally{z=Y}}}})(gu)),gu}var Gf;function $x(){return Gf||(Gf=1,mu.exports=Cx()),mu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qf;function Ix(){if(qf)return Nn;qf=1;var e=ud(),s=$x();function i(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function f(t,n){h(t,n),h(t+"Capture",n)}function h(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var x=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),b=Object.prototype.hasOwnProperty,D=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,A={},H={};function z(t){return b.call(H,t)?!0:b.call(A,t)?!1:D.test(t)?H[t]=!0:(A[t]=!0,!1)}function Z(t,n,o,a){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return a?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function re(t,n,o,a){if(n===null||typeof n>"u"||Z(t,n,o,a))return!0;if(a)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function oe(t,n,o,a,c,u,p){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=a,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=p}var F={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){F[t]=new oe(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];F[n]=new oe(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){F[t]=new oe(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){F[t]=new oe(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){F[t]=new oe(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){F[t]=new oe(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){F[t]=new oe(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){F[t]=new oe(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){F[t]=new oe(t,5,!1,t.toLowerCase(),null,!1,!1)});var U=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(U,E);F[n]=new oe(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(U,E);F[n]=new oe(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(U,E);F[n]=new oe(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){F[t]=new oe(t,1,!1,t.toLowerCase(),null,!1,!1)}),F.xlinkHref=new oe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){F[t]=new oe(t,1,!1,t.toLowerCase(),null,!0,!0)});function I(t,n,o,a){var c=F.hasOwnProperty(n)?F[n]:null;(c!==null?c.type!==0:a||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(re(n,o,c,a)&&(o=null),a||c===null?z(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,a=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,a?t.setAttributeNS(a,n,o):t.setAttribute(n,o))))}var ue=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,K=Symbol.for("react.element"),de=Symbol.for("react.portal"),se=Symbol.for("react.fragment"),ae=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),he=Symbol.for("react.provider"),$e=Symbol.for("react.context"),we=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),Te=Symbol.for("react.memo"),Pe=Symbol.for("react.lazy"),ke=Symbol.for("react.offscreen"),$=Symbol.iterator;function B(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var Y=Object.assign,w;function O(t){if(w===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);w=n&&n[1]||""}return`
`+w+t}var Ne=!1;function V(t,n){if(!t||Ne)return"";Ne=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(T){var a=T}Reflect.construct(t,[],n)}else{try{n.call()}catch(T){a=T}t.call(n.prototype)}else{try{throw Error()}catch(T){a=T}t()}}catch(T){if(T&&a&&typeof T.stack=="string"){for(var c=T.stack.split(`
`),u=a.stack.split(`
`),p=c.length-1,y=u.length-1;1<=p&&0<=y&&c[p]!==u[y];)y--;for(;1<=p&&0<=y;p--,y--)if(c[p]!==u[y]){if(p!==1||y!==1)do if(p--,y--,0>y||c[p]!==u[y]){var j=`
`+c[p].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=p&&0<=y);break}}}finally{Ne=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?O(t):""}function be(t){switch(t.tag){case 5:return O(t.type);case 16:return O("Lazy");case 13:return O("Suspense");case 19:return O("SuspenseList");case 0:case 2:case 15:return t=V(t.type,!1),t;case 11:return t=V(t.type.render,!1),t;case 1:return t=V(t.type,!0),t;default:return""}}function me(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case se:return"Fragment";case de:return"Portal";case g:return"Profiler";case ae:return"StrictMode";case W:return"Suspense";case ne:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case $e:return(t.displayName||"Context")+".Consumer";case he:return(t._context.displayName||"Context")+".Provider";case we:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Te:return n=t.displayName||null,n!==null?n:me(t.type)||"Memo";case Pe:n=t._payload,t=t._init;try{return me(t(n))}catch{}}return null}function fe(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return me(n);case 8:return n===ae?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function xe(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Re(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function P(t){var n=Re(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),a=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,u=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(p){a=""+p,u.call(this,p)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Xe(t){t._valueTracker||(t._valueTracker=P(t))}function Ze(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),a="";return t&&(a=Re(t)?t.checked?"true":"false":t.value),t=a,t!==o?(n.setValue(t),!0):!1}function We(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function He(t,n){var o=n.checked;return Y({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function ct(t,n){var o=n.defaultValue==null?"":n.defaultValue,a=n.checked!=null?n.checked:n.defaultChecked;o=xe(n.value!=null?n.value:o),t._wrapperState={initialChecked:a,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Qt(t,n){n=n.checked,n!=null&&I(t,"checked",n,!1)}function En(t,n){Qt(t,n);var o=xe(n.value),a=n.type;if(o!=null)a==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?an(t,n.type,o):n.hasOwnProperty("defaultValue")&&an(t,n.type,xe(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function on(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var a=n.type;if(!(a!=="submit"&&a!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function an(t,n,o){(n!=="number"||We(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var et=Array.isArray;function Lt(t,n,o,a){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&a&&(t[o].defaultSelected=!0)}else{for(o=""+xe(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,a&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function nt(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(i(91));return Y({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Xt(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(i(92));if(et(o)){if(1<o.length)throw Error(i(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:xe(o)}}function Wt(t,n){var o=xe(n.value),a=xe(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),a!=null&&(t.defaultValue=""+a)}function hn(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function Et(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function _n(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?Et(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Jt,Zt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,a,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,a,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(Jt=Jt||document.createElement("div"),Jt.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Jt.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function Ve(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var gt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Un=["Webkit","ms","Moz","O"];Object.keys(gt).forEach(function(t){Un.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),gt[n]=gt[t]})});function Cn(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||gt.hasOwnProperty(t)&&gt[t]?(""+n).trim():n+"px"}function Wn(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var a=o.indexOf("--")===0,c=Cn(o,n[o],a);o==="float"&&(o="cssFloat"),a?t.setProperty(o,c):t[o]=c}}var Vt=Y({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function $n(t,n){if(n){if(Vt[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(i(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(i(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(i(61))}if(n.style!=null&&typeof n.style!="object")throw Error(i(62))}}function In(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wr=null;function Rn(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var G=null,Fe=null,yt=null;function co(t){if(t=vi(t)){if(typeof G!="function")throw Error(i(280));var n=t.stateNode;n&&(n=ba(n),G(t.stateNode,t.type,n))}}function ss(t){Fe?yt?yt.push(t):yt=[t]:Fe=t}function sr(){if(Fe){var t=Fe,n=yt;if(yt=Fe=null,co(t),n)for(t=0;t<n.length;t++)co(n[t])}}function st(t,n){return t(n)}function An(){}var or=!1;function lt(t,n,o){if(or)return t(n,o);or=!0;try{return st(t,n,o)}finally{or=!1,(Fe!==null||yt!==null)&&(An(),sr())}}function Tn(t,n){var o=t.stateNode;if(o===null)return null;var a=ba(o);if(a===null)return null;o=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(i(231,n,typeof o));return o}var te=!1;if(x)try{var Mr={};Object.defineProperty(Mr,"passive",{get:function(){te=!0}}),window.addEventListener("test",Mr,Mr),window.removeEventListener("test",Mr,Mr)}catch{te=!1}function Pn(t,n,o,a,c,u,p,y,j){var T=Array.prototype.slice.call(arguments,3);try{n.apply(o,T)}catch(J){this.onError(J)}}var zr=!1,Vn=null,St=!1,Gn=null,Mn={onError:function(t){zr=!0,Vn=t}};function Sr(t,n,o,a,c,u,p,y,j){zr=!1,Vn=null,Pn.apply(Mn,arguments)}function Gt(t,n,o,a,c,u,p,y,j){if(Sr.apply(this,arguments),zr){if(zr){var T=Vn;zr=!1,Vn=null}else throw Error(i(198));St||(St=!0,Gn=T)}}function mn(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function qn(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function os(t){if(mn(t)!==t)throw Error(i(188))}function Ts(t){var n=t.alternate;if(!n){if(n=mn(t),n===null)throw Error(i(188));return n!==t?null:t}for(var o=t,a=n;;){var c=o.return;if(c===null)break;var u=c.alternate;if(u===null){if(a=c.return,a!==null){o=a;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===o)return os(c),t;if(u===a)return os(c),n;u=u.sibling}throw Error(i(188))}if(o.return!==a.return)o=c,a=u;else{for(var p=!1,y=c.child;y;){if(y===o){p=!0,o=c,a=u;break}if(y===a){p=!0,a=c,o=u;break}y=y.sibling}if(!p){for(y=u.child;y;){if(y===o){p=!0,o=u,a=c;break}if(y===a){p=!0,a=u,o=c;break}y=y.sibling}if(!p)throw Error(i(189))}}if(o.alternate!==a)throw Error(i(190))}if(o.tag!==3)throw Error(i(188));return o.stateNode.current===o?t:n}function is(t){return t=Ts(t),t!==null?as(t):null}function as(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=as(t);if(n!==null)return n;t=t.sibling}return null}var Lr=s.unstable_scheduleCallback,jr=s.unstable_cancelCallback,Ps=s.unstable_shouldYield,gn=s.unstable_requestPaint,at=s.unstable_now,ii=s.unstable_getCurrentPriorityLevel,ir=s.unstable_ImmediatePriority,Kn=s.unstable_UserBlockingPriority,ar=s.unstable_NormalPriority,uo=s.unstable_LowPriority,ot=s.unstable_IdlePriority,$t=null,ln=null;function Ae(t){if(ln&&typeof ln.onCommitFiberRoot=="function")try{ln.onCommitFiberRoot($t,t,void 0,(t.current.flags&128)===128)}catch{}}var jt=Math.clz32?Math.clz32:kr,ls=Math.log,Or=Math.LN2;function kr(t){return t>>>=0,t===0?32:31-(ls(t)/Or|0)|0}var cn=64,Nr=4194304;function zn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Er(t,n){var o=t.pendingLanes;if(o===0)return 0;var a=0,c=t.suspendedLanes,u=t.pingedLanes,p=o&268435455;if(p!==0){var y=p&~c;y!==0?a=zn(y):(u&=p,u!==0&&(a=zn(u)))}else p=o&~c,p!==0?a=zn(p):u!==0&&(a=zn(u));if(a===0)return 0;if(n!==0&&n!==a&&(n&c)===0&&(c=a&-a,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((a&4)!==0&&(a|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=a;0<n;)o=31-jt(n),c=1<<o,a|=t[o],n&=~c;return a}function cs(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _r(t,n){for(var o=t.suspendedLanes,a=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var p=31-jt(u),y=1<<p,j=c[p];j===-1?((y&o)===0||(y&a)!==0)&&(c[p]=cs(y,n)):j<=n&&(t.expiredLanes|=y),u&=~y}}function _(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function q(){var t=cn;return cn<<=1,(cn&4194240)===0&&(cn=64),t}function ye(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function Se(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-jt(n),t[n]=o}function qe(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-jt(o),u=1<<c;n[c]=0,a[c]=-1,t[c]=-1,o&=~u}}function Ue(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var a=31-jt(o),c=1<<a;c&n|t[a]&n&&(t[a]|=n),o&=~c}}var Be=0;function Ot(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var pt,Ye,qt,Ft,_t,xn=!1,Fr=[],yn=null,bn=null,It=null,it=new Map,kt=new Map,Ln=[],po="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function us(t,n){switch(t){case"focusin":case"focusout":yn=null;break;case"dragenter":case"dragleave":bn=null;break;case"mouseover":case"mouseout":It=null;break;case"pointerover":case"pointerout":it.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":kt.delete(n.pointerId)}}function Dr(t,n,o,a,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:o,eventSystemFlags:a,nativeEvent:u,targetContainers:[c]},n!==null&&(n=vi(n),n!==null&&Ye(n)),t):(t.eventSystemFlags|=a,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function Ms(t,n,o,a,c){switch(n){case"focusin":return yn=Dr(yn,t,n,o,a,c),!0;case"dragenter":return bn=Dr(bn,t,n,o,a,c),!0;case"mouseover":return It=Dr(It,t,n,o,a,c),!0;case"pointerover":var u=c.pointerId;return it.set(u,Dr(it.get(u)||null,t,n,o,a,c)),!0;case"gotpointercapture":return u=c.pointerId,kt.set(u,Dr(kt.get(u)||null,t,n,o,a,c)),!0}return!1}function zs(t){var n=Us(t.target);if(n!==null){var o=mn(n);if(o!==null){if(n=o.tag,n===13){if(n=qn(o),n!==null){t.blockedOn=n,_t(t.priority,function(){qt(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function fo(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=li(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var a=new o.constructor(o.type,o);wr=a,o.target.dispatchEvent(a),wr=null}else return n=vi(o),n!==null&&Ye(n),t.blockedOn=o,!1;n.shift()}return!0}function ca(t,n,o){fo(t)&&o.delete(n)}function Ul(){xn=!1,yn!==null&&fo(yn)&&(yn=null),bn!==null&&fo(bn)&&(bn=null),It!==null&&fo(It)&&(It=null),it.forEach(ca),kt.forEach(ca)}function Ls(t,n){t.blockedOn===n&&(t.blockedOn=null,xn||(xn=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,Ul)))}function ds(t){function n(c){return Ls(c,t)}if(0<Fr.length){Ls(Fr[0],t);for(var o=1;o<Fr.length;o++){var a=Fr[o];a.blockedOn===t&&(a.blockedOn=null)}}for(yn!==null&&Ls(yn,t),bn!==null&&Ls(bn,t),It!==null&&Ls(It,t),it.forEach(n),kt.forEach(n),o=0;o<Ln.length;o++)a=Ln[o],a.blockedOn===t&&(a.blockedOn=null);for(;0<Ln.length&&(o=Ln[0],o.blockedOn===null);)zs(o),o.blockedOn===null&&Ln.shift()}var Br=ue.ReactCurrentBatchConfig,Os=!0;function Wl(t,n,o,a){var c=Be,u=Br.transition;Br.transition=null;try{Be=1,ai(t,n,o,a)}finally{Be=c,Br.transition=u}}function ua(t,n,o,a){var c=Be,u=Br.transition;Br.transition=null;try{Be=4,ai(t,n,o,a)}finally{Be=c,Br.transition=u}}function ai(t,n,o,a){if(Os){var c=li(t,n,o,a);if(c===null)nc(t,n,a,ho,o),us(t,a);else if(Ms(c,t,n,o,a))a.stopPropagation();else if(us(t,a),n&4&&-1<po.indexOf(t)){for(;c!==null;){var u=vi(c);if(u!==null&&pt(u),u=li(t,n,o,a),u===null&&nc(t,n,a,ho,o),u===c)break;c=u}c!==null&&a.stopPropagation()}else nc(t,n,a,null,o)}}var ho=null;function li(t,n,o,a){if(ho=null,t=Rn(a),t=Us(t),t!==null)if(n=mn(t),n===null)t=null;else if(o=n.tag,o===13){if(t=qn(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return ho=t,null}function da(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ii()){case ir:return 1;case Kn:return 4;case ar:case uo:return 16;case ot:return 536870912;default:return 16}default:return 16}}var lr=null,mo=null,Fs=null;function ci(){if(Fs)return Fs;var t,n=mo,o=n.length,a,c="value"in lr?lr.value:lr.textContent,u=c.length;for(t=0;t<o&&n[t]===c[t];t++);var p=o-t;for(a=1;a<=p&&n[o-a]===c[u-a];a++);return Fs=c.slice(t,1<a?1-a:void 0)}function Ds(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Bs(){return!0}function ui(){return!1}function en(t){function n(o,a,c,u,p){this._reactName=o,this._targetInst=c,this.type=a,this.nativeEvent=u,this.target=p,this.currentTarget=null;for(var y in t)t.hasOwnProperty(y)&&(o=t[y],this[y]=o?o(u):u[y]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Bs:ui,this.isPropagationStopped=ui,this}return Y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Bs)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Bs)},persist:function(){},isPersistent:Bs}),n}var Hr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},go=en(Hr),m=Y({},Hr,{view:0,detail:0}),M=en(m),S,L,Q,le=Y({},m,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vl,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Q&&(Q&&t.type==="mousemove"?(S=t.screenX-Q.screenX,L=t.screenY-Q.screenY):L=S=0,Q=t),S)},movementY:function(t){return"movementY"in t?t.movementY:L}}),Oe=en(le),cr=Y({},le,{dataTransfer:0}),ut=en(cr),On=Y({},m,{relatedTarget:0}),ps=en(On),xo=Y({},Hr,{animationName:0,elapsedTime:0,pseudoElement:0}),Hs=en(xo),Cr=Y({},Hr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),yo=en(Cr),og=Y({},Hr,{data:0}),Id=en(og),ig={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ag={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cg(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=lg[t])?!!n[t]:!1}function Vl(){return cg}var ug=Y({},m,{key:function(t){if(t.key){var n=ig[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ds(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ag[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vl,charCode:function(t){return t.type==="keypress"?Ds(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ds(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),dg=en(ug),pg=Y({},le,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Rd=en(pg),fg=Y({},m,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vl}),hg=en(fg),mg=Y({},Hr,{propertyName:0,elapsedTime:0,pseudoElement:0}),gg=en(mg),xg=Y({},le,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),yg=en(xg),bg=[9,13,27,32],Gl=x&&"CompositionEvent"in window,di=null;x&&"documentMode"in document&&(di=document.documentMode);var vg=x&&"TextEvent"in window&&!di,Ad=x&&(!Gl||di&&8<di&&11>=di),Td=" ",Pd=!1;function Md(t,n){switch(t){case"keyup":return bg.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var bo=!1;function wg(t,n){switch(t){case"compositionend":return zd(n);case"keypress":return n.which!==32?null:(Pd=!0,Td);case"textInput":return t=n.data,t===Td&&Pd?null:t;default:return null}}function Sg(t,n){if(bo)return t==="compositionend"||!Gl&&Md(t,n)?(t=ci(),Fs=mo=lr=null,bo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ad&&n.locale!=="ko"?null:n.data;default:return null}}var jg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ld(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!jg[t.type]:n==="textarea"}function Od(t,n,o,a){ss(a),n=ga(n,"onChange"),0<n.length&&(o=new go("onChange","change",null,o,a),t.push({event:o,listeners:n}))}var pi=null,fi=null;function kg(t){np(t,0)}function pa(t){var n=ko(t);if(Ze(n))return t}function Ng(t,n){if(t==="change")return n}var Fd=!1;if(x){var ql;if(x){var Kl="oninput"in document;if(!Kl){var Dd=document.createElement("div");Dd.setAttribute("oninput","return;"),Kl=typeof Dd.oninput=="function"}ql=Kl}else ql=!1;Fd=ql&&(!document.documentMode||9<document.documentMode)}function Bd(){pi&&(pi.detachEvent("onpropertychange",Hd),fi=pi=null)}function Hd(t){if(t.propertyName==="value"&&pa(fi)){var n=[];Od(n,fi,t,Rn(t)),lt(kg,n)}}function Eg(t,n,o){t==="focusin"?(Bd(),pi=n,fi=o,pi.attachEvent("onpropertychange",Hd)):t==="focusout"&&Bd()}function _g(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return pa(fi)}function Cg(t,n){if(t==="click")return pa(n)}function $g(t,n){if(t==="input"||t==="change")return pa(n)}function Ig(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ur=typeof Object.is=="function"?Object.is:Ig;function hi(t,n){if(ur(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),a=Object.keys(n);if(o.length!==a.length)return!1;for(a=0;a<o.length;a++){var c=o[a];if(!b.call(n,c)||!ur(t[c],n[c]))return!1}return!0}function Ud(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Wd(t,n){var o=Ud(t);t=0;for(var a;o;){if(o.nodeType===3){if(a=t+o.textContent.length,t<=n&&a>=n)return{node:o,offset:n-t};t=a}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Ud(o)}}function Vd(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Vd(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Gd(){for(var t=window,n=We();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=We(t.document)}return n}function Yl(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function Rg(t){var n=Gd(),o=t.focusedElem,a=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&Vd(o.ownerDocument.documentElement,o)){if(a!==null&&Yl(o)){if(n=a.start,t=a.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,u=Math.min(a.start,c);a=a.end===void 0?u:Math.min(a.end,c),!t.extend&&u>a&&(c=a,a=u,u=c),c=Wd(o,u);var p=Wd(o,a);c&&p&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==p.node||t.focusOffset!==p.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>a?(t.addRange(n),t.extend(p.node,p.offset)):(n.setEnd(p.node,p.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Ag=x&&"documentMode"in document&&11>=document.documentMode,vo=null,Ql=null,mi=null,Xl=!1;function qd(t,n,o){var a=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Xl||vo==null||vo!==We(a)||(a=vo,"selectionStart"in a&&Yl(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),mi&&hi(mi,a)||(mi=a,a=ga(Ql,"onSelect"),0<a.length&&(n=new go("onSelect","select",null,n,o),t.push({event:n,listeners:a}),n.target=vo)))}function fa(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var wo={animationend:fa("Animation","AnimationEnd"),animationiteration:fa("Animation","AnimationIteration"),animationstart:fa("Animation","AnimationStart"),transitionend:fa("Transition","TransitionEnd")},Jl={},Kd={};x&&(Kd=document.createElement("div").style,"AnimationEvent"in window||(delete wo.animationend.animation,delete wo.animationiteration.animation,delete wo.animationstart.animation),"TransitionEvent"in window||delete wo.transitionend.transition);function ha(t){if(Jl[t])return Jl[t];if(!wo[t])return t;var n=wo[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in Kd)return Jl[t]=n[o];return t}var Yd=ha("animationend"),Qd=ha("animationiteration"),Xd=ha("animationstart"),Jd=ha("transitionend"),Zd=new Map,ep="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fs(t,n){Zd.set(t,n),f(n,[t])}for(var Zl=0;Zl<ep.length;Zl++){var ec=ep[Zl],Tg=ec.toLowerCase(),Pg=ec[0].toUpperCase()+ec.slice(1);fs(Tg,"on"+Pg)}fs(Yd,"onAnimationEnd"),fs(Qd,"onAnimationIteration"),fs(Xd,"onAnimationStart"),fs("dblclick","onDoubleClick"),fs("focusin","onFocus"),fs("focusout","onBlur"),fs(Jd,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var gi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Mg=new Set("cancel close invalid load scroll toggle".split(" ").concat(gi));function tp(t,n,o){var a=t.type||"unknown-event";t.currentTarget=o,Gt(a,n,void 0,t),t.currentTarget=null}function np(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var a=t[o],c=a.event;a=a.listeners;e:{var u=void 0;if(n)for(var p=a.length-1;0<=p;p--){var y=a[p],j=y.instance,T=y.currentTarget;if(y=y.listener,j!==u&&c.isPropagationStopped())break e;tp(c,y,T),u=j}else for(p=0;p<a.length;p++){if(y=a[p],j=y.instance,T=y.currentTarget,y=y.listener,j!==u&&c.isPropagationStopped())break e;tp(c,y,T),u=j}}}if(St)throw t=Gn,St=!1,Gn=null,t}function ft(t,n){var o=n[lc];o===void 0&&(o=n[lc]=new Set);var a=t+"__bubble";o.has(a)||(rp(n,t,2,!1),o.add(a))}function tc(t,n,o){var a=0;n&&(a|=4),rp(o,t,a,n)}var ma="_reactListening"+Math.random().toString(36).slice(2);function xi(t){if(!t[ma]){t[ma]=!0,l.forEach(function(o){o!=="selectionchange"&&(Mg.has(o)||tc(o,!1,t),tc(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ma]||(n[ma]=!0,tc("selectionchange",!1,n))}}function rp(t,n,o,a){switch(da(n)){case 1:var c=Wl;break;case 4:c=ua;break;default:c=ai}o=c.bind(null,n,o,t),c=void 0,!te||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),a?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function nc(t,n,o,a,c){var u=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var p=a.tag;if(p===3||p===4){var y=a.stateNode.containerInfo;if(y===c||y.nodeType===8&&y.parentNode===c)break;if(p===4)for(p=a.return;p!==null;){var j=p.tag;if((j===3||j===4)&&(j=p.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;p=p.return}for(;y!==null;){if(p=Us(y),p===null)return;if(j=p.tag,j===5||j===6){a=u=p;continue e}y=y.parentNode}}a=a.return}lt(function(){var T=u,J=Rn(o),ee=[];e:{var X=Zd.get(t);if(X!==void 0){var ve=go,Ee=t;switch(t){case"keypress":if(Ds(o)===0)break e;case"keydown":case"keyup":ve=dg;break;case"focusin":Ee="focus",ve=ps;break;case"focusout":Ee="blur",ve=ps;break;case"beforeblur":case"afterblur":ve=ps;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ve=Oe;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ve=ut;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ve=hg;break;case Yd:case Qd:case Xd:ve=Hs;break;case Jd:ve=gg;break;case"scroll":ve=M;break;case"wheel":ve=yg;break;case"copy":case"cut":case"paste":ve=yo;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ve=Rd}var _e=(n&4)!==0,Ct=!_e&&t==="scroll",C=_e?X!==null?X+"Capture":null:X;_e=[];for(var k=T,R;k!==null;){R=k;var ie=R.stateNode;if(R.tag===5&&ie!==null&&(R=ie,C!==null&&(ie=Tn(k,C),ie!=null&&_e.push(yi(k,ie,R)))),Ct)break;k=k.return}0<_e.length&&(X=new ve(X,Ee,null,o,J),ee.push({event:X,listeners:_e}))}}if((n&7)===0){e:{if(X=t==="mouseover"||t==="pointerover",ve=t==="mouseout"||t==="pointerout",X&&o!==wr&&(Ee=o.relatedTarget||o.fromElement)&&(Us(Ee)||Ee[Ur]))break e;if((ve||X)&&(X=J.window===J?J:(X=J.ownerDocument)?X.defaultView||X.parentWindow:window,ve?(Ee=o.relatedTarget||o.toElement,ve=T,Ee=Ee?Us(Ee):null,Ee!==null&&(Ct=mn(Ee),Ee!==Ct||Ee.tag!==5&&Ee.tag!==6)&&(Ee=null)):(ve=null,Ee=T),ve!==Ee)){if(_e=Oe,ie="onMouseLeave",C="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(_e=Rd,ie="onPointerLeave",C="onPointerEnter",k="pointer"),Ct=ve==null?X:ko(ve),R=Ee==null?X:ko(Ee),X=new _e(ie,k+"leave",ve,o,J),X.target=Ct,X.relatedTarget=R,ie=null,Us(J)===T&&(_e=new _e(C,k+"enter",Ee,o,J),_e.target=R,_e.relatedTarget=Ct,ie=_e),Ct=ie,ve&&Ee)t:{for(_e=ve,C=Ee,k=0,R=_e;R;R=So(R))k++;for(R=0,ie=C;ie;ie=So(ie))R++;for(;0<k-R;)_e=So(_e),k--;for(;0<R-k;)C=So(C),R--;for(;k--;){if(_e===C||C!==null&&_e===C.alternate)break t;_e=So(_e),C=So(C)}_e=null}else _e=null;ve!==null&&sp(ee,X,ve,_e,!1),Ee!==null&&Ct!==null&&sp(ee,Ct,Ee,_e,!0)}}e:{if(X=T?ko(T):window,ve=X.nodeName&&X.nodeName.toLowerCase(),ve==="select"||ve==="input"&&X.type==="file")var Ce=Ng;else if(Ld(X))if(Fd)Ce=$g;else{Ce=_g;var ze=Eg}else(ve=X.nodeName)&&ve.toLowerCase()==="input"&&(X.type==="checkbox"||X.type==="radio")&&(Ce=Cg);if(Ce&&(Ce=Ce(t,T))){Od(ee,Ce,o,J);break e}ze&&ze(t,X,T),t==="focusout"&&(ze=X._wrapperState)&&ze.controlled&&X.type==="number"&&an(X,"number",X.value)}switch(ze=T?ko(T):window,t){case"focusin":(Ld(ze)||ze.contentEditable==="true")&&(vo=ze,Ql=T,mi=null);break;case"focusout":mi=Ql=vo=null;break;case"mousedown":Xl=!0;break;case"contextmenu":case"mouseup":case"dragend":Xl=!1,qd(ee,o,J);break;case"selectionchange":if(Ag)break;case"keydown":case"keyup":qd(ee,o,J)}var Le;if(Gl)e:{switch(t){case"compositionstart":var De="onCompositionStart";break e;case"compositionend":De="onCompositionEnd";break e;case"compositionupdate":De="onCompositionUpdate";break e}De=void 0}else bo?Md(t,o)&&(De="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(De="onCompositionStart");De&&(Ad&&o.locale!=="ko"&&(bo||De!=="onCompositionStart"?De==="onCompositionEnd"&&bo&&(Le=ci()):(lr=J,mo="value"in lr?lr.value:lr.textContent,bo=!0)),ze=ga(T,De),0<ze.length&&(De=new Id(De,t,null,o,J),ee.push({event:De,listeners:ze}),Le?De.data=Le:(Le=zd(o),Le!==null&&(De.data=Le)))),(Le=vg?wg(t,o):Sg(t,o))&&(T=ga(T,"onBeforeInput"),0<T.length&&(J=new Id("onBeforeInput","beforeinput",null,o,J),ee.push({event:J,listeners:T}),J.data=Le))}np(ee,n)})}function yi(t,n,o){return{instance:t,listener:n,currentTarget:o}}function ga(t,n){for(var o=n+"Capture",a=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=Tn(t,o),u!=null&&a.unshift(yi(t,u,c)),u=Tn(t,n),u!=null&&a.push(yi(t,u,c))),t=t.return}return a}function So(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function sp(t,n,o,a,c){for(var u=n._reactName,p=[];o!==null&&o!==a;){var y=o,j=y.alternate,T=y.stateNode;if(j!==null&&j===a)break;y.tag===5&&T!==null&&(y=T,c?(j=Tn(o,u),j!=null&&p.unshift(yi(o,j,y))):c||(j=Tn(o,u),j!=null&&p.push(yi(o,j,y)))),o=o.return}p.length!==0&&t.push({event:n,listeners:p})}var zg=/\r\n?/g,Lg=/\u0000|\uFFFD/g;function op(t){return(typeof t=="string"?t:""+t).replace(zg,`
`).replace(Lg,"")}function xa(t,n,o){if(n=op(n),op(t)!==n&&o)throw Error(i(425))}function ya(){}var rc=null,sc=null;function oc(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ic=typeof setTimeout=="function"?setTimeout:void 0,Og=typeof clearTimeout=="function"?clearTimeout:void 0,ip=typeof Promise=="function"?Promise:void 0,Fg=typeof queueMicrotask=="function"?queueMicrotask:typeof ip<"u"?function(t){return ip.resolve(null).then(t).catch(Dg)}:ic;function Dg(t){setTimeout(function(){throw t})}function ac(t,n){var o=n,a=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(a===0){t.removeChild(c),ds(n);return}a--}else o!=="$"&&o!=="$?"&&o!=="$!"||a++;o=c}while(o);ds(n)}function hs(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function ap(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var jo=Math.random().toString(36).slice(2),$r="__reactFiber$"+jo,bi="__reactProps$"+jo,Ur="__reactContainer$"+jo,lc="__reactEvents$"+jo,Bg="__reactListeners$"+jo,Hg="__reactHandles$"+jo;function Us(t){var n=t[$r];if(n)return n;for(var o=t.parentNode;o;){if(n=o[Ur]||o[$r]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=ap(t);t!==null;){if(o=t[$r])return o;t=ap(t)}return n}t=o,o=t.parentNode}return null}function vi(t){return t=t[$r]||t[Ur],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ko(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(i(33))}function ba(t){return t[bi]||null}var cc=[],No=-1;function ms(t){return{current:t}}function ht(t){0>No||(t.current=cc[No],cc[No]=null,No--)}function dt(t,n){No++,cc[No]=t.current,t.current=n}var gs={},tn=ms(gs),vn=ms(!1),Ws=gs;function Eo(t,n){var o=t.type.contextTypes;if(!o)return gs;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===n)return a.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in o)c[u]=n[u];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function wn(t){return t=t.childContextTypes,t!=null}function va(){ht(vn),ht(tn)}function lp(t,n,o){if(tn.current!==gs)throw Error(i(168));dt(tn,n),dt(vn,o)}function cp(t,n,o){var a=t.stateNode;if(n=n.childContextTypes,typeof a.getChildContext!="function")return o;a=a.getChildContext();for(var c in a)if(!(c in n))throw Error(i(108,fe(t)||"Unknown",c));return Y({},o,a)}function wa(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||gs,Ws=tn.current,dt(tn,t),dt(vn,vn.current),!0}function up(t,n,o){var a=t.stateNode;if(!a)throw Error(i(169));o?(t=cp(t,n,Ws),a.__reactInternalMemoizedMergedChildContext=t,ht(vn),ht(tn),dt(tn,t)):ht(vn),dt(vn,o)}var Wr=null,Sa=!1,uc=!1;function dp(t){Wr===null?Wr=[t]:Wr.push(t)}function Ug(t){Sa=!0,dp(t)}function xs(){if(!uc&&Wr!==null){uc=!0;var t=0,n=Be;try{var o=Wr;for(Be=1;t<o.length;t++){var a=o[t];do a=a(!0);while(a!==null)}Wr=null,Sa=!1}catch(c){throw Wr!==null&&(Wr=Wr.slice(t+1)),Lr(ir,xs),c}finally{Be=n,uc=!1}}return null}var _o=[],Co=0,ja=null,ka=0,Yn=[],Qn=0,Vs=null,Vr=1,Gr="";function Gs(t,n){_o[Co++]=ka,_o[Co++]=ja,ja=t,ka=n}function pp(t,n,o){Yn[Qn++]=Vr,Yn[Qn++]=Gr,Yn[Qn++]=Vs,Vs=t;var a=Vr;t=Gr;var c=32-jt(a)-1;a&=~(1<<c),o+=1;var u=32-jt(n)+c;if(30<u){var p=c-c%5;u=(a&(1<<p)-1).toString(32),a>>=p,c-=p,Vr=1<<32-jt(n)+c|o<<c|a,Gr=u+t}else Vr=1<<u|o<<c|a,Gr=t}function dc(t){t.return!==null&&(Gs(t,1),pp(t,1,0))}function pc(t){for(;t===ja;)ja=_o[--Co],_o[Co]=null,ka=_o[--Co],_o[Co]=null;for(;t===Vs;)Vs=Yn[--Qn],Yn[Qn]=null,Gr=Yn[--Qn],Yn[Qn]=null,Vr=Yn[--Qn],Yn[Qn]=null}var Fn=null,Dn=null,xt=!1,dr=null;function fp(t,n){var o=er(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function hp(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,Fn=t,Dn=hs(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,Fn=t,Dn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=Vs!==null?{id:Vr,overflow:Gr}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=er(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,Fn=t,Dn=null,!0):!1;default:return!1}}function fc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function hc(t){if(xt){var n=Dn;if(n){var o=n;if(!hp(t,n)){if(fc(t))throw Error(i(418));n=hs(o.nextSibling);var a=Fn;n&&hp(t,n)?fp(a,o):(t.flags=t.flags&-4097|2,xt=!1,Fn=t)}}else{if(fc(t))throw Error(i(418));t.flags=t.flags&-4097|2,xt=!1,Fn=t}}}function mp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Fn=t}function Na(t){if(t!==Fn)return!1;if(!xt)return mp(t),xt=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!oc(t.type,t.memoizedProps)),n&&(n=Dn)){if(fc(t))throw gp(),Error(i(418));for(;n;)fp(t,n),n=hs(n.nextSibling)}if(mp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(i(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){Dn=hs(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}Dn=null}}else Dn=Fn?hs(t.stateNode.nextSibling):null;return!0}function gp(){for(var t=Dn;t;)t=hs(t.nextSibling)}function $o(){Dn=Fn=null,xt=!1}function mc(t){dr===null?dr=[t]:dr.push(t)}var Wg=ue.ReactCurrentBatchConfig;function wi(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(i(309));var a=o.stateNode}if(!a)throw Error(i(147,t));var c=a,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(p){var y=c.refs;p===null?delete y[u]:y[u]=p},n._stringRef=u,n)}if(typeof t!="string")throw Error(i(284));if(!o._owner)throw Error(i(290,t))}return t}function Ea(t,n){throw t=Object.prototype.toString.call(n),Error(i(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function xp(t){var n=t._init;return n(t._payload)}function yp(t){function n(C,k){if(t){var R=C.deletions;R===null?(C.deletions=[k],C.flags|=16):R.push(k)}}function o(C,k){if(!t)return null;for(;k!==null;)n(C,k),k=k.sibling;return null}function a(C,k){for(C=new Map;k!==null;)k.key!==null?C.set(k.key,k):C.set(k.index,k),k=k.sibling;return C}function c(C,k){return C=Ns(C,k),C.index=0,C.sibling=null,C}function u(C,k,R){return C.index=R,t?(R=C.alternate,R!==null?(R=R.index,R<k?(C.flags|=2,k):R):(C.flags|=2,k)):(C.flags|=1048576,k)}function p(C){return t&&C.alternate===null&&(C.flags|=2),C}function y(C,k,R,ie){return k===null||k.tag!==6?(k=iu(R,C.mode,ie),k.return=C,k):(k=c(k,R),k.return=C,k)}function j(C,k,R,ie){var Ce=R.type;return Ce===se?J(C,k,R.props.children,ie,R.key):k!==null&&(k.elementType===Ce||typeof Ce=="object"&&Ce!==null&&Ce.$$typeof===Pe&&xp(Ce)===k.type)?(ie=c(k,R.props),ie.ref=wi(C,k,R),ie.return=C,ie):(ie=Qa(R.type,R.key,R.props,null,C.mode,ie),ie.ref=wi(C,k,R),ie.return=C,ie)}function T(C,k,R,ie){return k===null||k.tag!==4||k.stateNode.containerInfo!==R.containerInfo||k.stateNode.implementation!==R.implementation?(k=au(R,C.mode,ie),k.return=C,k):(k=c(k,R.children||[]),k.return=C,k)}function J(C,k,R,ie,Ce){return k===null||k.tag!==7?(k=eo(R,C.mode,ie,Ce),k.return=C,k):(k=c(k,R),k.return=C,k)}function ee(C,k,R){if(typeof k=="string"&&k!==""||typeof k=="number")return k=iu(""+k,C.mode,R),k.return=C,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case K:return R=Qa(k.type,k.key,k.props,null,C.mode,R),R.ref=wi(C,null,k),R.return=C,R;case de:return k=au(k,C.mode,R),k.return=C,k;case Pe:var ie=k._init;return ee(C,ie(k._payload),R)}if(et(k)||B(k))return k=eo(k,C.mode,R,null),k.return=C,k;Ea(C,k)}return null}function X(C,k,R,ie){var Ce=k!==null?k.key:null;if(typeof R=="string"&&R!==""||typeof R=="number")return Ce!==null?null:y(C,k,""+R,ie);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case K:return R.key===Ce?j(C,k,R,ie):null;case de:return R.key===Ce?T(C,k,R,ie):null;case Pe:return Ce=R._init,X(C,k,Ce(R._payload),ie)}if(et(R)||B(R))return Ce!==null?null:J(C,k,R,ie,null);Ea(C,R)}return null}function ve(C,k,R,ie,Ce){if(typeof ie=="string"&&ie!==""||typeof ie=="number")return C=C.get(R)||null,y(k,C,""+ie,Ce);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case K:return C=C.get(ie.key===null?R:ie.key)||null,j(k,C,ie,Ce);case de:return C=C.get(ie.key===null?R:ie.key)||null,T(k,C,ie,Ce);case Pe:var ze=ie._init;return ve(C,k,R,ze(ie._payload),Ce)}if(et(ie)||B(ie))return C=C.get(R)||null,J(k,C,ie,Ce,null);Ea(k,ie)}return null}function Ee(C,k,R,ie){for(var Ce=null,ze=null,Le=k,De=k=0,Ht=null;Le!==null&&De<R.length;De++){Le.index>De?(Ht=Le,Le=null):Ht=Le.sibling;var tt=X(C,Le,R[De],ie);if(tt===null){Le===null&&(Le=Ht);break}t&&Le&&tt.alternate===null&&n(C,Le),k=u(tt,k,De),ze===null?Ce=tt:ze.sibling=tt,ze=tt,Le=Ht}if(De===R.length)return o(C,Le),xt&&Gs(C,De),Ce;if(Le===null){for(;De<R.length;De++)Le=ee(C,R[De],ie),Le!==null&&(k=u(Le,k,De),ze===null?Ce=Le:ze.sibling=Le,ze=Le);return xt&&Gs(C,De),Ce}for(Le=a(C,Le);De<R.length;De++)Ht=ve(Le,C,De,R[De],ie),Ht!==null&&(t&&Ht.alternate!==null&&Le.delete(Ht.key===null?De:Ht.key),k=u(Ht,k,De),ze===null?Ce=Ht:ze.sibling=Ht,ze=Ht);return t&&Le.forEach(function(Es){return n(C,Es)}),xt&&Gs(C,De),Ce}function _e(C,k,R,ie){var Ce=B(R);if(typeof Ce!="function")throw Error(i(150));if(R=Ce.call(R),R==null)throw Error(i(151));for(var ze=Ce=null,Le=k,De=k=0,Ht=null,tt=R.next();Le!==null&&!tt.done;De++,tt=R.next()){Le.index>De?(Ht=Le,Le=null):Ht=Le.sibling;var Es=X(C,Le,tt.value,ie);if(Es===null){Le===null&&(Le=Ht);break}t&&Le&&Es.alternate===null&&n(C,Le),k=u(Es,k,De),ze===null?Ce=Es:ze.sibling=Es,ze=Es,Le=Ht}if(tt.done)return o(C,Le),xt&&Gs(C,De),Ce;if(Le===null){for(;!tt.done;De++,tt=R.next())tt=ee(C,tt.value,ie),tt!==null&&(k=u(tt,k,De),ze===null?Ce=tt:ze.sibling=tt,ze=tt);return xt&&Gs(C,De),Ce}for(Le=a(C,Le);!tt.done;De++,tt=R.next())tt=ve(Le,C,De,tt.value,ie),tt!==null&&(t&&tt.alternate!==null&&Le.delete(tt.key===null?De:tt.key),k=u(tt,k,De),ze===null?Ce=tt:ze.sibling=tt,ze=tt);return t&&Le.forEach(function(jx){return n(C,jx)}),xt&&Gs(C,De),Ce}function Ct(C,k,R,ie){if(typeof R=="object"&&R!==null&&R.type===se&&R.key===null&&(R=R.props.children),typeof R=="object"&&R!==null){switch(R.$$typeof){case K:e:{for(var Ce=R.key,ze=k;ze!==null;){if(ze.key===Ce){if(Ce=R.type,Ce===se){if(ze.tag===7){o(C,ze.sibling),k=c(ze,R.props.children),k.return=C,C=k;break e}}else if(ze.elementType===Ce||typeof Ce=="object"&&Ce!==null&&Ce.$$typeof===Pe&&xp(Ce)===ze.type){o(C,ze.sibling),k=c(ze,R.props),k.ref=wi(C,ze,R),k.return=C,C=k;break e}o(C,ze);break}else n(C,ze);ze=ze.sibling}R.type===se?(k=eo(R.props.children,C.mode,ie,R.key),k.return=C,C=k):(ie=Qa(R.type,R.key,R.props,null,C.mode,ie),ie.ref=wi(C,k,R),ie.return=C,C=ie)}return p(C);case de:e:{for(ze=R.key;k!==null;){if(k.key===ze)if(k.tag===4&&k.stateNode.containerInfo===R.containerInfo&&k.stateNode.implementation===R.implementation){o(C,k.sibling),k=c(k,R.children||[]),k.return=C,C=k;break e}else{o(C,k);break}else n(C,k);k=k.sibling}k=au(R,C.mode,ie),k.return=C,C=k}return p(C);case Pe:return ze=R._init,Ct(C,k,ze(R._payload),ie)}if(et(R))return Ee(C,k,R,ie);if(B(R))return _e(C,k,R,ie);Ea(C,R)}return typeof R=="string"&&R!==""||typeof R=="number"?(R=""+R,k!==null&&k.tag===6?(o(C,k.sibling),k=c(k,R),k.return=C,C=k):(o(C,k),k=iu(R,C.mode,ie),k.return=C,C=k),p(C)):o(C,k)}return Ct}var Io=yp(!0),bp=yp(!1),_a=ms(null),Ca=null,Ro=null,gc=null;function xc(){gc=Ro=Ca=null}function yc(t){var n=_a.current;ht(_a),t._currentValue=n}function bc(t,n,o){for(;t!==null;){var a=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),t===o)break;t=t.return}}function Ao(t,n){Ca=t,gc=Ro=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(Sn=!0),t.firstContext=null)}function Xn(t){var n=t._currentValue;if(gc!==t)if(t={context:t,memoizedValue:n,next:null},Ro===null){if(Ca===null)throw Error(i(308));Ro=t,Ca.dependencies={lanes:0,firstContext:t}}else Ro=Ro.next=t;return n}var qs=null;function vc(t){qs===null?qs=[t]:qs.push(t)}function vp(t,n,o,a){var c=n.interleaved;return c===null?(o.next=o,vc(n)):(o.next=c.next,c.next=o),n.interleaved=o,qr(t,a)}function qr(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var ys=!1;function wc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function wp(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Kr(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function bs(t,n,o){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(Je&2)!==0){var c=a.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n,qr(t,o)}return c=a.interleaved,c===null?(n.next=n,vc(a)):(n.next=c.next,c.next=n),a.interleaved=n,qr(t,o)}function $a(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Ue(t,o)}}function Sp(t,n){var o=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,o===a)){var c=null,u=null;if(o=o.firstBaseUpdate,o!==null){do{var p={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};u===null?c=u=p:u=u.next=p,o=o.next}while(o!==null);u===null?c=u=n:u=u.next=n}else c=u=n;o={baseState:a.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:a.shared,effects:a.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function Ia(t,n,o,a){var c=t.updateQueue;ys=!1;var u=c.firstBaseUpdate,p=c.lastBaseUpdate,y=c.shared.pending;if(y!==null){c.shared.pending=null;var j=y,T=j.next;j.next=null,p===null?u=T:p.next=T,p=j;var J=t.alternate;J!==null&&(J=J.updateQueue,y=J.lastBaseUpdate,y!==p&&(y===null?J.firstBaseUpdate=T:y.next=T,J.lastBaseUpdate=j))}if(u!==null){var ee=c.baseState;p=0,J=T=j=null,y=u;do{var X=y.lane,ve=y.eventTime;if((a&X)===X){J!==null&&(J=J.next={eventTime:ve,lane:0,tag:y.tag,payload:y.payload,callback:y.callback,next:null});e:{var Ee=t,_e=y;switch(X=n,ve=o,_e.tag){case 1:if(Ee=_e.payload,typeof Ee=="function"){ee=Ee.call(ve,ee,X);break e}ee=Ee;break e;case 3:Ee.flags=Ee.flags&-65537|128;case 0:if(Ee=_e.payload,X=typeof Ee=="function"?Ee.call(ve,ee,X):Ee,X==null)break e;ee=Y({},ee,X);break e;case 2:ys=!0}}y.callback!==null&&y.lane!==0&&(t.flags|=64,X=c.effects,X===null?c.effects=[y]:X.push(y))}else ve={eventTime:ve,lane:X,tag:y.tag,payload:y.payload,callback:y.callback,next:null},J===null?(T=J=ve,j=ee):J=J.next=ve,p|=X;if(y=y.next,y===null){if(y=c.shared.pending,y===null)break;X=y,y=X.next,X.next=null,c.lastBaseUpdate=X,c.shared.pending=null}}while(!0);if(J===null&&(j=ee),c.baseState=j,c.firstBaseUpdate=T,c.lastBaseUpdate=J,n=c.shared.interleaved,n!==null){c=n;do p|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);Qs|=p,t.lanes=p,t.memoizedState=ee}}function jp(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var a=t[n],c=a.callback;if(c!==null){if(a.callback=null,a=o,typeof c!="function")throw Error(i(191,c));c.call(a)}}}var Si={},Ir=ms(Si),ji=ms(Si),ki=ms(Si);function Ks(t){if(t===Si)throw Error(i(174));return t}function Sc(t,n){switch(dt(ki,n),dt(ji,t),dt(Ir,Si),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:_n(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=_n(n,t)}ht(Ir),dt(Ir,n)}function To(){ht(Ir),ht(ji),ht(ki)}function kp(t){Ks(ki.current);var n=Ks(Ir.current),o=_n(n,t.type);n!==o&&(dt(ji,t),dt(Ir,o))}function jc(t){ji.current===t&&(ht(Ir),ht(ji))}var bt=ms(0);function Ra(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var kc=[];function Nc(){for(var t=0;t<kc.length;t++)kc[t]._workInProgressVersionPrimary=null;kc.length=0}var Aa=ue.ReactCurrentDispatcher,Ec=ue.ReactCurrentBatchConfig,Ys=0,vt=null,Pt=null,Dt=null,Ta=!1,Ni=!1,Ei=0,Vg=0;function nn(){throw Error(i(321))}function _c(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!ur(t[o],n[o]))return!1;return!0}function Cc(t,n,o,a,c,u){if(Ys=u,vt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Aa.current=t===null||t.memoizedState===null?Yg:Qg,t=o(a,c),Ni){u=0;do{if(Ni=!1,Ei=0,25<=u)throw Error(i(301));u+=1,Dt=Pt=null,n.updateQueue=null,Aa.current=Xg,t=o(a,c)}while(Ni)}if(Aa.current=za,n=Pt!==null&&Pt.next!==null,Ys=0,Dt=Pt=vt=null,Ta=!1,n)throw Error(i(300));return t}function $c(){var t=Ei!==0;return Ei=0,t}function Rr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Dt===null?vt.memoizedState=Dt=t:Dt=Dt.next=t,Dt}function Jn(){if(Pt===null){var t=vt.alternate;t=t!==null?t.memoizedState:null}else t=Pt.next;var n=Dt===null?vt.memoizedState:Dt.next;if(n!==null)Dt=n,Pt=t;else{if(t===null)throw Error(i(310));Pt=t,t={memoizedState:Pt.memoizedState,baseState:Pt.baseState,baseQueue:Pt.baseQueue,queue:Pt.queue,next:null},Dt===null?vt.memoizedState=Dt=t:Dt=Dt.next=t}return Dt}function _i(t,n){return typeof n=="function"?n(t):n}function Ic(t){var n=Jn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=Pt,c=a.baseQueue,u=o.pending;if(u!==null){if(c!==null){var p=c.next;c.next=u.next,u.next=p}a.baseQueue=c=u,o.pending=null}if(c!==null){u=c.next,a=a.baseState;var y=p=null,j=null,T=u;do{var J=T.lane;if((Ys&J)===J)j!==null&&(j=j.next={lane:0,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),a=T.hasEagerState?T.eagerState:t(a,T.action);else{var ee={lane:J,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null};j===null?(y=j=ee,p=a):j=j.next=ee,vt.lanes|=J,Qs|=J}T=T.next}while(T!==null&&T!==u);j===null?p=a:j.next=y,ur(a,n.memoizedState)||(Sn=!0),n.memoizedState=a,n.baseState=p,n.baseQueue=j,o.lastRenderedState=a}if(t=o.interleaved,t!==null){c=t;do u=c.lane,vt.lanes|=u,Qs|=u,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function Rc(t){var n=Jn(),o=n.queue;if(o===null)throw Error(i(311));o.lastRenderedReducer=t;var a=o.dispatch,c=o.pending,u=n.memoizedState;if(c!==null){o.pending=null;var p=c=c.next;do u=t(u,p.action),p=p.next;while(p!==c);ur(u,n.memoizedState)||(Sn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),o.lastRenderedState=u}return[u,a]}function Np(){}function Ep(t,n){var o=vt,a=Jn(),c=n(),u=!ur(a.memoizedState,c);if(u&&(a.memoizedState=c,Sn=!0),a=a.queue,Ac($p.bind(null,o,a,t),[t]),a.getSnapshot!==n||u||Dt!==null&&Dt.memoizedState.tag&1){if(o.flags|=2048,Ci(9,Cp.bind(null,o,a,c,n),void 0,null),Bt===null)throw Error(i(349));(Ys&30)!==0||_p(o,n,c)}return c}function _p(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=vt.updateQueue,n===null?(n={lastEffect:null,stores:null},vt.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function Cp(t,n,o,a){n.value=o,n.getSnapshot=a,Ip(n)&&Rp(t)}function $p(t,n,o){return o(function(){Ip(n)&&Rp(t)})}function Ip(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!ur(t,o)}catch{return!0}}function Rp(t){var n=qr(t,1);n!==null&&mr(n,t,1,-1)}function Ap(t){var n=Rr();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_i,lastRenderedState:t},n.queue=t,t=t.dispatch=Kg.bind(null,vt,t),[n.memoizedState,t]}function Ci(t,n,o,a){return t={tag:t,create:n,destroy:o,deps:a,next:null},n=vt.updateQueue,n===null?(n={lastEffect:null,stores:null},vt.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(a=o.next,o.next=t,t.next=a,n.lastEffect=t)),t}function Tp(){return Jn().memoizedState}function Pa(t,n,o,a){var c=Rr();vt.flags|=t,c.memoizedState=Ci(1|n,o,void 0,a===void 0?null:a)}function Ma(t,n,o,a){var c=Jn();a=a===void 0?null:a;var u=void 0;if(Pt!==null){var p=Pt.memoizedState;if(u=p.destroy,a!==null&&_c(a,p.deps)){c.memoizedState=Ci(n,o,u,a);return}}vt.flags|=t,c.memoizedState=Ci(1|n,o,u,a)}function Pp(t,n){return Pa(8390656,8,t,n)}function Ac(t,n){return Ma(2048,8,t,n)}function Mp(t,n){return Ma(4,2,t,n)}function zp(t,n){return Ma(4,4,t,n)}function Lp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Op(t,n,o){return o=o!=null?o.concat([t]):null,Ma(4,4,Lp.bind(null,n,t),o)}function Tc(){}function Fp(t,n){var o=Jn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&_c(n,a[1])?a[0]:(o.memoizedState=[t,n],t)}function Dp(t,n){var o=Jn();n=n===void 0?null:n;var a=o.memoizedState;return a!==null&&n!==null&&_c(n,a[1])?a[0]:(t=t(),o.memoizedState=[t,n],t)}function Bp(t,n,o){return(Ys&21)===0?(t.baseState&&(t.baseState=!1,Sn=!0),t.memoizedState=o):(ur(o,n)||(o=q(),vt.lanes|=o,Qs|=o,t.baseState=!0),n)}function Gg(t,n){var o=Be;Be=o!==0&&4>o?o:4,t(!0);var a=Ec.transition;Ec.transition={};try{t(!1),n()}finally{Be=o,Ec.transition=a}}function Hp(){return Jn().memoizedState}function qg(t,n,o){var a=js(t);if(o={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null},Up(t))Wp(n,o);else if(o=vp(t,n,o,a),o!==null){var c=dn();mr(o,t,a,c),Vp(o,n,a)}}function Kg(t,n,o){var a=js(t),c={lane:a,action:o,hasEagerState:!1,eagerState:null,next:null};if(Up(t))Wp(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var p=n.lastRenderedState,y=u(p,o);if(c.hasEagerState=!0,c.eagerState=y,ur(y,p)){var j=n.interleaved;j===null?(c.next=c,vc(n)):(c.next=j.next,j.next=c),n.interleaved=c;return}}catch{}finally{}o=vp(t,n,c,a),o!==null&&(c=dn(),mr(o,t,a,c),Vp(o,n,a))}}function Up(t){var n=t.alternate;return t===vt||n!==null&&n===vt}function Wp(t,n){Ni=Ta=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function Vp(t,n,o){if((o&4194240)!==0){var a=n.lanes;a&=t.pendingLanes,o|=a,n.lanes=o,Ue(t,o)}}var za={readContext:Xn,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useInsertionEffect:nn,useLayoutEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useMutableSource:nn,useSyncExternalStore:nn,useId:nn,unstable_isNewReconciler:!1},Yg={readContext:Xn,useCallback:function(t,n){return Rr().memoizedState=[t,n===void 0?null:n],t},useContext:Xn,useEffect:Pp,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,Pa(4194308,4,Lp.bind(null,n,t),o)},useLayoutEffect:function(t,n){return Pa(4194308,4,t,n)},useInsertionEffect:function(t,n){return Pa(4,2,t,n)},useMemo:function(t,n){var o=Rr();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var a=Rr();return n=o!==void 0?o(n):n,a.memoizedState=a.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},a.queue=t,t=t.dispatch=qg.bind(null,vt,t),[a.memoizedState,t]},useRef:function(t){var n=Rr();return t={current:t},n.memoizedState=t},useState:Ap,useDebugValue:Tc,useDeferredValue:function(t){return Rr().memoizedState=t},useTransition:function(){var t=Ap(!1),n=t[0];return t=Gg.bind(null,t[1]),Rr().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var a=vt,c=Rr();if(xt){if(o===void 0)throw Error(i(407));o=o()}else{if(o=n(),Bt===null)throw Error(i(349));(Ys&30)!==0||_p(a,n,o)}c.memoizedState=o;var u={value:o,getSnapshot:n};return c.queue=u,Pp($p.bind(null,a,u,t),[t]),a.flags|=2048,Ci(9,Cp.bind(null,a,u,o,n),void 0,null),o},useId:function(){var t=Rr(),n=Bt.identifierPrefix;if(xt){var o=Gr,a=Vr;o=(a&~(1<<32-jt(a)-1)).toString(32)+o,n=":"+n+"R"+o,o=Ei++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=Vg++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},Qg={readContext:Xn,useCallback:Fp,useContext:Xn,useEffect:Ac,useImperativeHandle:Op,useInsertionEffect:Mp,useLayoutEffect:zp,useMemo:Dp,useReducer:Ic,useRef:Tp,useState:function(){return Ic(_i)},useDebugValue:Tc,useDeferredValue:function(t){var n=Jn();return Bp(n,Pt.memoizedState,t)},useTransition:function(){var t=Ic(_i)[0],n=Jn().memoizedState;return[t,n]},useMutableSource:Np,useSyncExternalStore:Ep,useId:Hp,unstable_isNewReconciler:!1},Xg={readContext:Xn,useCallback:Fp,useContext:Xn,useEffect:Ac,useImperativeHandle:Op,useInsertionEffect:Mp,useLayoutEffect:zp,useMemo:Dp,useReducer:Rc,useRef:Tp,useState:function(){return Rc(_i)},useDebugValue:Tc,useDeferredValue:function(t){var n=Jn();return Pt===null?n.memoizedState=t:Bp(n,Pt.memoizedState,t)},useTransition:function(){var t=Rc(_i)[0],n=Jn().memoizedState;return[t,n]},useMutableSource:Np,useSyncExternalStore:Ep,useId:Hp,unstable_isNewReconciler:!1};function pr(t,n){if(t&&t.defaultProps){n=Y({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function Pc(t,n,o,a){n=t.memoizedState,o=o(a,n),o=o==null?n:Y({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var La={isMounted:function(t){return(t=t._reactInternals)?mn(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var a=dn(),c=js(t),u=Kr(a,c);u.payload=n,o!=null&&(u.callback=o),n=bs(t,u,c),n!==null&&(mr(n,t,c,a),$a(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var a=dn(),c=js(t),u=Kr(a,c);u.tag=1,u.payload=n,o!=null&&(u.callback=o),n=bs(t,u,c),n!==null&&(mr(n,t,c,a),$a(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=dn(),a=js(t),c=Kr(o,a);c.tag=2,n!=null&&(c.callback=n),n=bs(t,c,a),n!==null&&(mr(n,t,a,o),$a(n,t,a))}};function Gp(t,n,o,a,c,u,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,u,p):n.prototype&&n.prototype.isPureReactComponent?!hi(o,a)||!hi(c,u):!0}function qp(t,n,o){var a=!1,c=gs,u=n.contextType;return typeof u=="object"&&u!==null?u=Xn(u):(c=wn(n)?Ws:tn.current,a=n.contextTypes,u=(a=a!=null)?Eo(t,c):gs),n=new n(o,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=La,t.stateNode=n,n._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function Kp(t,n,o,a){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,a),n.state!==t&&La.enqueueReplaceState(n,n.state,null)}function Mc(t,n,o,a){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},wc(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Xn(u):(u=wn(n)?Ws:tn.current,c.context=Eo(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Pc(t,n,u,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&La.enqueueReplaceState(c,c.state,null),Ia(t,o,c,a),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function Po(t,n){try{var o="",a=n;do o+=be(a),a=a.return;while(a);var c=o}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function zc(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function Lc(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var Jg=typeof WeakMap=="function"?WeakMap:Map;function Yp(t,n,o){o=Kr(-1,o),o.tag=3,o.payload={element:null};var a=n.value;return o.callback=function(){Wa||(Wa=!0,Jc=a),Lc(t,n)},o}function Qp(t,n,o){o=Kr(-1,o),o.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var c=n.value;o.payload=function(){return a(c)},o.callback=function(){Lc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(o.callback=function(){Lc(t,n),typeof a!="function"&&(ws===null?ws=new Set([this]):ws.add(this));var p=n.stack;this.componentDidCatch(n.value,{componentStack:p!==null?p:""})}),o}function Xp(t,n,o){var a=t.pingCache;if(a===null){a=t.pingCache=new Jg;var c=new Set;a.set(n,c)}else c=a.get(n),c===void 0&&(c=new Set,a.set(n,c));c.has(o)||(c.add(o),t=px.bind(null,t,n,o),n.then(t,t))}function Jp(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function Zp(t,n,o,a,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=Kr(-1,1),n.tag=2,bs(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var Zg=ue.ReactCurrentOwner,Sn=!1;function un(t,n,o,a){n.child=t===null?bp(n,null,o,a):Io(n,t.child,o,a)}function ef(t,n,o,a,c){o=o.render;var u=n.ref;return Ao(n,c),a=Cc(t,n,o,a,u,c),o=$c(),t!==null&&!Sn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Yr(t,n,c)):(xt&&o&&dc(n),n.flags|=1,un(t,n,a,c),n.child)}function tf(t,n,o,a,c){if(t===null){var u=o.type;return typeof u=="function"&&!ou(u)&&u.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=u,nf(t,n,u,a,c)):(t=Qa(o.type,null,a,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var p=u.memoizedProps;if(o=o.compare,o=o!==null?o:hi,o(p,a)&&t.ref===n.ref)return Yr(t,n,c)}return n.flags|=1,t=Ns(u,a),t.ref=n.ref,t.return=n,n.child=t}function nf(t,n,o,a,c){if(t!==null){var u=t.memoizedProps;if(hi(u,a)&&t.ref===n.ref)if(Sn=!1,n.pendingProps=a=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Sn=!0);else return n.lanes=t.lanes,Yr(t,n,c)}return Oc(t,n,o,a,c)}function rf(t,n,o){var a=n.pendingProps,c=a.children,u=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},dt(zo,Bn),Bn|=o;else{if((o&1073741824)===0)return t=u!==null?u.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,dt(zo,Bn),Bn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=u!==null?u.baseLanes:o,dt(zo,Bn),Bn|=a}else u!==null?(a=u.baseLanes|o,n.memoizedState=null):a=o,dt(zo,Bn),Bn|=a;return un(t,n,c,o),n.child}function sf(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function Oc(t,n,o,a,c){var u=wn(o)?Ws:tn.current;return u=Eo(n,u),Ao(n,c),o=Cc(t,n,o,a,u,c),a=$c(),t!==null&&!Sn?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Yr(t,n,c)):(xt&&a&&dc(n),n.flags|=1,un(t,n,o,c),n.child)}function of(t,n,o,a,c){if(wn(o)){var u=!0;wa(n)}else u=!1;if(Ao(n,c),n.stateNode===null)Fa(t,n),qp(n,o,a),Mc(n,o,a,c),a=!0;else if(t===null){var p=n.stateNode,y=n.memoizedProps;p.props=y;var j=p.context,T=o.contextType;typeof T=="object"&&T!==null?T=Xn(T):(T=wn(o)?Ws:tn.current,T=Eo(n,T));var J=o.getDerivedStateFromProps,ee=typeof J=="function"||typeof p.getSnapshotBeforeUpdate=="function";ee||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(y!==a||j!==T)&&Kp(n,p,a,T),ys=!1;var X=n.memoizedState;p.state=X,Ia(n,a,p,c),j=n.memoizedState,y!==a||X!==j||vn.current||ys?(typeof J=="function"&&(Pc(n,o,J,a),j=n.memoizedState),(y=ys||Gp(n,o,y,a,X,j,T))?(ee||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(n.flags|=4194308)):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=j),p.props=a,p.state=j,p.context=T,a=y):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{p=n.stateNode,wp(t,n),y=n.memoizedProps,T=n.type===n.elementType?y:pr(n.type,y),p.props=T,ee=n.pendingProps,X=p.context,j=o.contextType,typeof j=="object"&&j!==null?j=Xn(j):(j=wn(o)?Ws:tn.current,j=Eo(n,j));var ve=o.getDerivedStateFromProps;(J=typeof ve=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(y!==ee||X!==j)&&Kp(n,p,a,j),ys=!1,X=n.memoizedState,p.state=X,Ia(n,a,p,c);var Ee=n.memoizedState;y!==ee||X!==Ee||vn.current||ys?(typeof ve=="function"&&(Pc(n,o,ve,a),Ee=n.memoizedState),(T=ys||Gp(n,o,T,a,X,Ee,j)||!1)?(J||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(a,Ee,j),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(a,Ee,j)),typeof p.componentDidUpdate=="function"&&(n.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof p.componentDidUpdate!="function"||y===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=Ee),p.props=a,p.state=Ee,p.context=j,a=T):(typeof p.componentDidUpdate!="function"||y===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),a=!1)}return Fc(t,n,o,a,u,c)}function Fc(t,n,o,a,c,u){sf(t,n);var p=(n.flags&128)!==0;if(!a&&!p)return c&&up(n,o,!1),Yr(t,n,u);a=n.stateNode,Zg.current=n;var y=p&&typeof o.getDerivedStateFromError!="function"?null:a.render();return n.flags|=1,t!==null&&p?(n.child=Io(n,t.child,null,u),n.child=Io(n,null,y,u)):un(t,n,y,u),n.memoizedState=a.state,c&&up(n,o,!0),n.child}function af(t){var n=t.stateNode;n.pendingContext?lp(t,n.pendingContext,n.pendingContext!==n.context):n.context&&lp(t,n.context,!1),Sc(t,n.containerInfo)}function lf(t,n,o,a,c){return $o(),mc(c),n.flags|=256,un(t,n,o,a),n.child}var Dc={dehydrated:null,treeContext:null,retryLane:0};function Bc(t){return{baseLanes:t,cachePool:null,transitions:null}}function cf(t,n,o){var a=n.pendingProps,c=bt.current,u=!1,p=(n.flags&128)!==0,y;if((y=p)||(y=t!==null&&t.memoizedState===null?!1:(c&2)!==0),y?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),dt(bt,c&1),t===null)return hc(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(p=a.children,t=a.fallback,u?(a=n.mode,u=n.child,p={mode:"hidden",children:p},(a&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=p):u=Xa(p,a,0,null),t=eo(t,a,o,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=Bc(o),n.memoizedState=Dc,t):Hc(n,p));if(c=t.memoizedState,c!==null&&(y=c.dehydrated,y!==null))return ex(t,n,p,a,y,c,o);if(u){u=a.fallback,p=n.mode,c=t.child,y=c.sibling;var j={mode:"hidden",children:a.children};return(p&1)===0&&n.child!==c?(a=n.child,a.childLanes=0,a.pendingProps=j,n.deletions=null):(a=Ns(c,j),a.subtreeFlags=c.subtreeFlags&14680064),y!==null?u=Ns(y,u):(u=eo(u,p,o,null),u.flags|=2),u.return=n,a.return=n,a.sibling=u,n.child=a,a=u,u=n.child,p=t.child.memoizedState,p=p===null?Bc(o):{baseLanes:p.baseLanes|o,cachePool:null,transitions:p.transitions},u.memoizedState=p,u.childLanes=t.childLanes&~o,n.memoizedState=Dc,a}return u=t.child,t=u.sibling,a=Ns(u,{mode:"visible",children:a.children}),(n.mode&1)===0&&(a.lanes=o),a.return=n,a.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=a,n.memoizedState=null,a}function Hc(t,n){return n=Xa({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function Oa(t,n,o,a){return a!==null&&mc(a),Io(n,t.child,null,o),t=Hc(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function ex(t,n,o,a,c,u,p){if(o)return n.flags&256?(n.flags&=-257,a=zc(Error(i(422))),Oa(t,n,p,a)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=a.fallback,c=n.mode,a=Xa({mode:"visible",children:a.children},c,0,null),u=eo(u,c,p,null),u.flags|=2,a.return=n,u.return=n,a.sibling=u,n.child=a,(n.mode&1)!==0&&Io(n,t.child,null,p),n.child.memoizedState=Bc(p),n.memoizedState=Dc,u);if((n.mode&1)===0)return Oa(t,n,p,null);if(c.data==="$!"){if(a=c.nextSibling&&c.nextSibling.dataset,a)var y=a.dgst;return a=y,u=Error(i(419)),a=zc(u,a,void 0),Oa(t,n,p,a)}if(y=(p&t.childLanes)!==0,Sn||y){if(a=Bt,a!==null){switch(p&-p){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(a.suspendedLanes|p))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,qr(t,c),mr(a,t,c,-1))}return su(),a=zc(Error(i(421))),Oa(t,n,p,a)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=fx.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,Dn=hs(c.nextSibling),Fn=n,xt=!0,dr=null,t!==null&&(Yn[Qn++]=Vr,Yn[Qn++]=Gr,Yn[Qn++]=Vs,Vr=t.id,Gr=t.overflow,Vs=n),n=Hc(n,a.children),n.flags|=4096,n)}function uf(t,n,o){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n),bc(t.return,n,o)}function Uc(t,n,o,a,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:o,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=o,u.tailMode=c)}function df(t,n,o){var a=n.pendingProps,c=a.revealOrder,u=a.tail;if(un(t,n,a.children,o),a=bt.current,(a&2)!==0)a=a&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&uf(t,o,n);else if(t.tag===19)uf(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(dt(bt,a),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&Ra(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),Uc(n,!1,c,o,u);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Ra(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}Uc(n,!0,o,null,u);break;case"together":Uc(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Fa(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function Yr(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),Qs|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(i(153));if(n.child!==null){for(t=n.child,o=Ns(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=Ns(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function tx(t,n,o){switch(n.tag){case 3:af(n),$o();break;case 5:kp(n);break;case 1:wn(n.type)&&wa(n);break;case 4:Sc(n,n.stateNode.containerInfo);break;case 10:var a=n.type._context,c=n.memoizedProps.value;dt(_a,a._currentValue),a._currentValue=c;break;case 13:if(a=n.memoizedState,a!==null)return a.dehydrated!==null?(dt(bt,bt.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?cf(t,n,o):(dt(bt,bt.current&1),t=Yr(t,n,o),t!==null?t.sibling:null);dt(bt,bt.current&1);break;case 19:if(a=(o&n.childLanes)!==0,(t.flags&128)!==0){if(a)return df(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),dt(bt,bt.current),a)break;return null;case 22:case 23:return n.lanes=0,rf(t,n,o)}return Yr(t,n,o)}var pf,Wc,ff,hf;pf=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Wc=function(){},ff=function(t,n,o,a){var c=t.memoizedProps;if(c!==a){t=n.stateNode,Ks(Ir.current);var u=null;switch(o){case"input":c=He(t,c),a=He(t,a),u=[];break;case"select":c=Y({},c,{value:void 0}),a=Y({},a,{value:void 0}),u=[];break;case"textarea":c=nt(t,c),a=nt(t,a),u=[];break;default:typeof c.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=ya)}$n(o,a);var p;o=null;for(T in c)if(!a.hasOwnProperty(T)&&c.hasOwnProperty(T)&&c[T]!=null)if(T==="style"){var y=c[T];for(p in y)y.hasOwnProperty(p)&&(o||(o={}),o[p]="")}else T!=="dangerouslySetInnerHTML"&&T!=="children"&&T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&T!=="autoFocus"&&(d.hasOwnProperty(T)?u||(u=[]):(u=u||[]).push(T,null));for(T in a){var j=a[T];if(y=c!=null?c[T]:void 0,a.hasOwnProperty(T)&&j!==y&&(j!=null||y!=null))if(T==="style")if(y){for(p in y)!y.hasOwnProperty(p)||j&&j.hasOwnProperty(p)||(o||(o={}),o[p]="");for(p in j)j.hasOwnProperty(p)&&y[p]!==j[p]&&(o||(o={}),o[p]=j[p])}else o||(u||(u=[]),u.push(T,o)),o=j;else T==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,y=y?y.__html:void 0,j!=null&&y!==j&&(u=u||[]).push(T,j)):T==="children"?typeof j!="string"&&typeof j!="number"||(u=u||[]).push(T,""+j):T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&(d.hasOwnProperty(T)?(j!=null&&T==="onScroll"&&ft("scroll",t),u||y===j||(u=[])):(u=u||[]).push(T,j))}o&&(u=u||[]).push("style",o);var T=u;(n.updateQueue=T)&&(n.flags|=4)}},hf=function(t,n,o,a){o!==a&&(n.flags|=4)};function $i(t,n){if(!xt)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var a=null;o!==null;)o.alternate!==null&&(a=o),o=o.sibling;a===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function rn(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,a=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags&14680064,a|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,a|=c.subtreeFlags,a|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=a,t.childLanes=o,n}function nx(t,n,o){var a=n.pendingProps;switch(pc(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rn(n),null;case 1:return wn(n.type)&&va(),rn(n),null;case 3:return a=n.stateNode,To(),ht(vn),ht(tn),Nc(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Na(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,dr!==null&&(tu(dr),dr=null))),Wc(t,n),rn(n),null;case 5:jc(n);var c=Ks(ki.current);if(o=n.type,t!==null&&n.stateNode!=null)ff(t,n,o,a,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!a){if(n.stateNode===null)throw Error(i(166));return rn(n),null}if(t=Ks(Ir.current),Na(n)){a=n.stateNode,o=n.type;var u=n.memoizedProps;switch(a[$r]=n,a[bi]=u,t=(n.mode&1)!==0,o){case"dialog":ft("cancel",a),ft("close",a);break;case"iframe":case"object":case"embed":ft("load",a);break;case"video":case"audio":for(c=0;c<gi.length;c++)ft(gi[c],a);break;case"source":ft("error",a);break;case"img":case"image":case"link":ft("error",a),ft("load",a);break;case"details":ft("toggle",a);break;case"input":ct(a,u),ft("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!u.multiple},ft("invalid",a);break;case"textarea":Xt(a,u),ft("invalid",a)}$n(o,u),c=null;for(var p in u)if(u.hasOwnProperty(p)){var y=u[p];p==="children"?typeof y=="string"?a.textContent!==y&&(u.suppressHydrationWarning!==!0&&xa(a.textContent,y,t),c=["children",y]):typeof y=="number"&&a.textContent!==""+y&&(u.suppressHydrationWarning!==!0&&xa(a.textContent,y,t),c=["children",""+y]):d.hasOwnProperty(p)&&y!=null&&p==="onScroll"&&ft("scroll",a)}switch(o){case"input":Xe(a),on(a,u,!0);break;case"textarea":Xe(a),hn(a);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(a.onclick=ya)}a=c,n.updateQueue=a,a!==null&&(n.flags|=4)}else{p=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Et(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=p.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=p.createElement(o,{is:a.is}):(t=p.createElement(o),o==="select"&&(p=t,a.multiple?p.multiple=!0:a.size&&(p.size=a.size))):t=p.createElementNS(t,o),t[$r]=n,t[bi]=a,pf(t,n,!1,!1),n.stateNode=t;e:{switch(p=In(o,a),o){case"dialog":ft("cancel",t),ft("close",t),c=a;break;case"iframe":case"object":case"embed":ft("load",t),c=a;break;case"video":case"audio":for(c=0;c<gi.length;c++)ft(gi[c],t);c=a;break;case"source":ft("error",t),c=a;break;case"img":case"image":case"link":ft("error",t),ft("load",t),c=a;break;case"details":ft("toggle",t),c=a;break;case"input":ct(t,a),c=He(t,a),ft("invalid",t);break;case"option":c=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},c=Y({},a,{value:void 0}),ft("invalid",t);break;case"textarea":Xt(t,a),c=nt(t,a),ft("invalid",t);break;default:c=a}$n(o,c),y=c;for(u in y)if(y.hasOwnProperty(u)){var j=y[u];u==="style"?Wn(t,j):u==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Zt(t,j)):u==="children"?typeof j=="string"?(o!=="textarea"||j!=="")&&Ve(t,j):typeof j=="number"&&Ve(t,""+j):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?j!=null&&u==="onScroll"&&ft("scroll",t):j!=null&&I(t,u,j,p))}switch(o){case"input":Xe(t),on(t,a,!1);break;case"textarea":Xe(t),hn(t);break;case"option":a.value!=null&&t.setAttribute("value",""+xe(a.value));break;case"select":t.multiple=!!a.multiple,u=a.value,u!=null?Lt(t,!!a.multiple,u,!1):a.defaultValue!=null&&Lt(t,!!a.multiple,a.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=ya)}switch(o){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return rn(n),null;case 6:if(t&&n.stateNode!=null)hf(t,n,t.memoizedProps,a);else{if(typeof a!="string"&&n.stateNode===null)throw Error(i(166));if(o=Ks(ki.current),Ks(Ir.current),Na(n)){if(a=n.stateNode,o=n.memoizedProps,a[$r]=n,(u=a.nodeValue!==o)&&(t=Fn,t!==null))switch(t.tag){case 3:xa(a.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&xa(a.nodeValue,o,(t.mode&1)!==0)}u&&(n.flags|=4)}else a=(o.nodeType===9?o:o.ownerDocument).createTextNode(a),a[$r]=n,n.stateNode=a}return rn(n),null;case 13:if(ht(bt),a=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(xt&&Dn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)gp(),$o(),n.flags|=98560,u=!1;else if(u=Na(n),a!==null&&a.dehydrated!==null){if(t===null){if(!u)throw Error(i(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[$r]=n}else $o(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;rn(n),u=!1}else dr!==null&&(tu(dr),dr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(bt.current&1)!==0?Mt===0&&(Mt=3):su())),n.updateQueue!==null&&(n.flags|=4),rn(n),null);case 4:return To(),Wc(t,n),t===null&&xi(n.stateNode.containerInfo),rn(n),null;case 10:return yc(n.type._context),rn(n),null;case 17:return wn(n.type)&&va(),rn(n),null;case 19:if(ht(bt),u=n.memoizedState,u===null)return rn(n),null;if(a=(n.flags&128)!==0,p=u.rendering,p===null)if(a)$i(u,!1);else{if(Mt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(p=Ra(t),p!==null){for(n.flags|=128,$i(u,!1),a=p.updateQueue,a!==null&&(n.updateQueue=a,n.flags|=4),n.subtreeFlags=0,a=o,o=n.child;o!==null;)u=o,t=a,u.flags&=14680066,p=u.alternate,p===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=p.childLanes,u.lanes=p.lanes,u.child=p.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=p.memoizedProps,u.memoizedState=p.memoizedState,u.updateQueue=p.updateQueue,u.type=p.type,t=p.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return dt(bt,bt.current&1|2),n.child}t=t.sibling}u.tail!==null&&at()>Lo&&(n.flags|=128,a=!0,$i(u,!1),n.lanes=4194304)}else{if(!a)if(t=Ra(p),t!==null){if(n.flags|=128,a=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),$i(u,!0),u.tail===null&&u.tailMode==="hidden"&&!p.alternate&&!xt)return rn(n),null}else 2*at()-u.renderingStartTime>Lo&&o!==1073741824&&(n.flags|=128,a=!0,$i(u,!1),n.lanes=4194304);u.isBackwards?(p.sibling=n.child,n.child=p):(o=u.last,o!==null?o.sibling=p:n.child=p,u.last=p)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=at(),n.sibling=null,o=bt.current,dt(bt,a?o&1|2:o&1),n):(rn(n),null);case 22:case 23:return ru(),a=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(n.flags|=8192),a&&(n.mode&1)!==0?(Bn&1073741824)!==0&&(rn(n),n.subtreeFlags&6&&(n.flags|=8192)):rn(n),null;case 24:return null;case 25:return null}throw Error(i(156,n.tag))}function rx(t,n){switch(pc(n),n.tag){case 1:return wn(n.type)&&va(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return To(),ht(vn),ht(tn),Nc(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return jc(n),null;case 13:if(ht(bt),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(i(340));$o()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ht(bt),null;case 4:return To(),null;case 10:return yc(n.type._context),null;case 22:case 23:return ru(),null;case 24:return null;default:return null}}var Da=!1,sn=!1,sx=typeof WeakSet=="function"?WeakSet:Set,je=null;function Mo(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(a){Nt(t,n,a)}else o.current=null}function Vc(t,n,o){try{o()}catch(a){Nt(t,n,a)}}var mf=!1;function ox(t,n){if(rc=Os,t=Gd(),Yl(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var a=o.getSelection&&o.getSelection();if(a&&a.rangeCount!==0){o=a.anchorNode;var c=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{o.nodeType,u.nodeType}catch{o=null;break e}var p=0,y=-1,j=-1,T=0,J=0,ee=t,X=null;t:for(;;){for(var ve;ee!==o||c!==0&&ee.nodeType!==3||(y=p+c),ee!==u||a!==0&&ee.nodeType!==3||(j=p+a),ee.nodeType===3&&(p+=ee.nodeValue.length),(ve=ee.firstChild)!==null;)X=ee,ee=ve;for(;;){if(ee===t)break t;if(X===o&&++T===c&&(y=p),X===u&&++J===a&&(j=p),(ve=ee.nextSibling)!==null)break;ee=X,X=ee.parentNode}ee=ve}o=y===-1||j===-1?null:{start:y,end:j}}else o=null}o=o||{start:0,end:0}}else o=null;for(sc={focusedElem:t,selectionRange:o},Os=!1,je=n;je!==null;)if(n=je,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,je=t;else for(;je!==null;){n=je;try{var Ee=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(Ee!==null){var _e=Ee.memoizedProps,Ct=Ee.memoizedState,C=n.stateNode,k=C.getSnapshotBeforeUpdate(n.elementType===n.type?_e:pr(n.type,_e),Ct);C.__reactInternalSnapshotBeforeUpdate=k}break;case 3:var R=n.stateNode.containerInfo;R.nodeType===1?R.textContent="":R.nodeType===9&&R.documentElement&&R.removeChild(R.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(ie){Nt(n,n.return,ie)}if(t=n.sibling,t!==null){t.return=n.return,je=t;break}je=n.return}return Ee=mf,mf=!1,Ee}function Ii(t,n,o){var a=n.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var c=a=a.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&Vc(n,o,u)}c=c.next}while(c!==a)}}function Ba(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var a=o.create;o.destroy=a()}o=o.next}while(o!==n)}}function Gc(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function gf(t){var n=t.alternate;n!==null&&(t.alternate=null,gf(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[$r],delete n[bi],delete n[lc],delete n[Bg],delete n[Hg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function xf(t){return t.tag===5||t.tag===3||t.tag===4}function yf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||xf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function qc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=ya));else if(a!==4&&(t=t.child,t!==null))for(qc(t,n,o),t=t.sibling;t!==null;)qc(t,n,o),t=t.sibling}function Kc(t,n,o){var a=t.tag;if(a===5||a===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Kc(t,n,o),t=t.sibling;t!==null;)Kc(t,n,o),t=t.sibling}var Kt=null,fr=!1;function vs(t,n,o){for(o=o.child;o!==null;)bf(t,n,o),o=o.sibling}function bf(t,n,o){if(ln&&typeof ln.onCommitFiberUnmount=="function")try{ln.onCommitFiberUnmount($t,o)}catch{}switch(o.tag){case 5:sn||Mo(o,n);case 6:var a=Kt,c=fr;Kt=null,vs(t,n,o),Kt=a,fr=c,Kt!==null&&(fr?(t=Kt,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Kt.removeChild(o.stateNode));break;case 18:Kt!==null&&(fr?(t=Kt,o=o.stateNode,t.nodeType===8?ac(t.parentNode,o):t.nodeType===1&&ac(t,o),ds(t)):ac(Kt,o.stateNode));break;case 4:a=Kt,c=fr,Kt=o.stateNode.containerInfo,fr=!0,vs(t,n,o),Kt=a,fr=c;break;case 0:case 11:case 14:case 15:if(!sn&&(a=o.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){c=a=a.next;do{var u=c,p=u.destroy;u=u.tag,p!==void 0&&((u&2)!==0||(u&4)!==0)&&Vc(o,n,p),c=c.next}while(c!==a)}vs(t,n,o);break;case 1:if(!sn&&(Mo(o,n),a=o.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=o.memoizedProps,a.state=o.memoizedState,a.componentWillUnmount()}catch(y){Nt(o,n,y)}vs(t,n,o);break;case 21:vs(t,n,o);break;case 22:o.mode&1?(sn=(a=sn)||o.memoizedState!==null,vs(t,n,o),sn=a):vs(t,n,o);break;default:vs(t,n,o)}}function vf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new sx),n.forEach(function(a){var c=hx.bind(null,t,a);o.has(a)||(o.add(a),a.then(c,c))})}}function hr(t,n){var o=n.deletions;if(o!==null)for(var a=0;a<o.length;a++){var c=o[a];try{var u=t,p=n,y=p;e:for(;y!==null;){switch(y.tag){case 5:Kt=y.stateNode,fr=!1;break e;case 3:Kt=y.stateNode.containerInfo,fr=!0;break e;case 4:Kt=y.stateNode.containerInfo,fr=!0;break e}y=y.return}if(Kt===null)throw Error(i(160));bf(u,p,c),Kt=null,fr=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(T){Nt(c,n,T)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)wf(n,t),n=n.sibling}function wf(t,n){var o=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(hr(n,t),Ar(t),a&4){try{Ii(3,t,t.return),Ba(3,t)}catch(_e){Nt(t,t.return,_e)}try{Ii(5,t,t.return)}catch(_e){Nt(t,t.return,_e)}}break;case 1:hr(n,t),Ar(t),a&512&&o!==null&&Mo(o,o.return);break;case 5:if(hr(n,t),Ar(t),a&512&&o!==null&&Mo(o,o.return),t.flags&32){var c=t.stateNode;try{Ve(c,"")}catch(_e){Nt(t,t.return,_e)}}if(a&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,p=o!==null?o.memoizedProps:u,y=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{y==="input"&&u.type==="radio"&&u.name!=null&&Qt(c,u),In(y,p);var T=In(y,u);for(p=0;p<j.length;p+=2){var J=j[p],ee=j[p+1];J==="style"?Wn(c,ee):J==="dangerouslySetInnerHTML"?Zt(c,ee):J==="children"?Ve(c,ee):I(c,J,ee,T)}switch(y){case"input":En(c,u);break;case"textarea":Wt(c,u);break;case"select":var X=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var ve=u.value;ve!=null?Lt(c,!!u.multiple,ve,!1):X!==!!u.multiple&&(u.defaultValue!=null?Lt(c,!!u.multiple,u.defaultValue,!0):Lt(c,!!u.multiple,u.multiple?[]:"",!1))}c[bi]=u}catch(_e){Nt(t,t.return,_e)}}break;case 6:if(hr(n,t),Ar(t),a&4){if(t.stateNode===null)throw Error(i(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(_e){Nt(t,t.return,_e)}}break;case 3:if(hr(n,t),Ar(t),a&4&&o!==null&&o.memoizedState.isDehydrated)try{ds(n.containerInfo)}catch(_e){Nt(t,t.return,_e)}break;case 4:hr(n,t),Ar(t);break;case 13:hr(n,t),Ar(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(Xc=at())),a&4&&vf(t);break;case 22:if(J=o!==null&&o.memoizedState!==null,t.mode&1?(sn=(T=sn)||J,hr(n,t),sn=T):hr(n,t),Ar(t),a&8192){if(T=t.memoizedState!==null,(t.stateNode.isHidden=T)&&!J&&(t.mode&1)!==0)for(je=t,J=t.child;J!==null;){for(ee=je=J;je!==null;){switch(X=je,ve=X.child,X.tag){case 0:case 11:case 14:case 15:Ii(4,X,X.return);break;case 1:Mo(X,X.return);var Ee=X.stateNode;if(typeof Ee.componentWillUnmount=="function"){a=X,o=X.return;try{n=a,Ee.props=n.memoizedProps,Ee.state=n.memoizedState,Ee.componentWillUnmount()}catch(_e){Nt(a,o,_e)}}break;case 5:Mo(X,X.return);break;case 22:if(X.memoizedState!==null){kf(ee);continue}}ve!==null?(ve.return=X,je=ve):kf(ee)}J=J.sibling}e:for(J=null,ee=t;;){if(ee.tag===5){if(J===null){J=ee;try{c=ee.stateNode,T?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(y=ee.stateNode,j=ee.memoizedProps.style,p=j!=null&&j.hasOwnProperty("display")?j.display:null,y.style.display=Cn("display",p))}catch(_e){Nt(t,t.return,_e)}}}else if(ee.tag===6){if(J===null)try{ee.stateNode.nodeValue=T?"":ee.memoizedProps}catch(_e){Nt(t,t.return,_e)}}else if((ee.tag!==22&&ee.tag!==23||ee.memoizedState===null||ee===t)&&ee.child!==null){ee.child.return=ee,ee=ee.child;continue}if(ee===t)break e;for(;ee.sibling===null;){if(ee.return===null||ee.return===t)break e;J===ee&&(J=null),ee=ee.return}J===ee&&(J=null),ee.sibling.return=ee.return,ee=ee.sibling}}break;case 19:hr(n,t),Ar(t),a&4&&vf(t);break;case 21:break;default:hr(n,t),Ar(t)}}function Ar(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(xf(o)){var a=o;break e}o=o.return}throw Error(i(160))}switch(a.tag){case 5:var c=a.stateNode;a.flags&32&&(Ve(c,""),a.flags&=-33);var u=yf(t);Kc(t,u,c);break;case 3:case 4:var p=a.stateNode.containerInfo,y=yf(t);qc(t,y,p);break;default:throw Error(i(161))}}catch(j){Nt(t,t.return,j)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function ix(t,n,o){je=t,Sf(t)}function Sf(t,n,o){for(var a=(t.mode&1)!==0;je!==null;){var c=je,u=c.child;if(c.tag===22&&a){var p=c.memoizedState!==null||Da;if(!p){var y=c.alternate,j=y!==null&&y.memoizedState!==null||sn;y=Da;var T=sn;if(Da=p,(sn=j)&&!T)for(je=c;je!==null;)p=je,j=p.child,p.tag===22&&p.memoizedState!==null?Nf(c):j!==null?(j.return=p,je=j):Nf(c);for(;u!==null;)je=u,Sf(u),u=u.sibling;je=c,Da=y,sn=T}jf(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,je=u):jf(t)}}function jf(t){for(;je!==null;){var n=je;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:sn||Ba(5,n);break;case 1:var a=n.stateNode;if(n.flags&4&&!sn)if(o===null)a.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:pr(n.type,o.memoizedProps);a.componentDidUpdate(c,o.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&jp(n,u,a);break;case 3:var p=n.updateQueue;if(p!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}jp(n,p,o)}break;case 5:var y=n.stateNode;if(o===null&&n.flags&4){o=y;var j=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&o.focus();break;case"img":j.src&&(o.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var T=n.alternate;if(T!==null){var J=T.memoizedState;if(J!==null){var ee=J.dehydrated;ee!==null&&ds(ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}sn||n.flags&512&&Gc(n)}catch(X){Nt(n,n.return,X)}}if(n===t){je=null;break}if(o=n.sibling,o!==null){o.return=n.return,je=o;break}je=n.return}}function kf(t){for(;je!==null;){var n=je;if(n===t){je=null;break}var o=n.sibling;if(o!==null){o.return=n.return,je=o;break}je=n.return}}function Nf(t){for(;je!==null;){var n=je;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{Ba(4,n)}catch(j){Nt(n,o,j)}break;case 1:var a=n.stateNode;if(typeof a.componentDidMount=="function"){var c=n.return;try{a.componentDidMount()}catch(j){Nt(n,c,j)}}var u=n.return;try{Gc(n)}catch(j){Nt(n,u,j)}break;case 5:var p=n.return;try{Gc(n)}catch(j){Nt(n,p,j)}}}catch(j){Nt(n,n.return,j)}if(n===t){je=null;break}var y=n.sibling;if(y!==null){y.return=n.return,je=y;break}je=n.return}}var ax=Math.ceil,Ha=ue.ReactCurrentDispatcher,Yc=ue.ReactCurrentOwner,Zn=ue.ReactCurrentBatchConfig,Je=0,Bt=null,Rt=null,Yt=0,Bn=0,zo=ms(0),Mt=0,Ri=null,Qs=0,Ua=0,Qc=0,Ai=null,jn=null,Xc=0,Lo=1/0,Qr=null,Wa=!1,Jc=null,ws=null,Va=!1,Ss=null,Ga=0,Ti=0,Zc=null,qa=-1,Ka=0;function dn(){return(Je&6)!==0?at():qa!==-1?qa:qa=at()}function js(t){return(t.mode&1)===0?1:(Je&2)!==0&&Yt!==0?Yt&-Yt:Wg.transition!==null?(Ka===0&&(Ka=q()),Ka):(t=Be,t!==0||(t=window.event,t=t===void 0?16:da(t.type)),t)}function mr(t,n,o,a){if(50<Ti)throw Ti=0,Zc=null,Error(i(185));Se(t,o,a),((Je&2)===0||t!==Bt)&&(t===Bt&&((Je&2)===0&&(Ua|=o),Mt===4&&ks(t,Yt)),kn(t,a),o===1&&Je===0&&(n.mode&1)===0&&(Lo=at()+500,Sa&&xs()))}function kn(t,n){var o=t.callbackNode;_r(t,n);var a=Er(t,t===Bt?Yt:0);if(a===0)o!==null&&jr(o),t.callbackNode=null,t.callbackPriority=0;else if(n=a&-a,t.callbackPriority!==n){if(o!=null&&jr(o),n===1)t.tag===0?Ug(_f.bind(null,t)):dp(_f.bind(null,t)),Fg(function(){(Je&6)===0&&xs()}),o=null;else{switch(Ot(a)){case 1:o=ir;break;case 4:o=Kn;break;case 16:o=ar;break;case 536870912:o=ot;break;default:o=ar}o=Mf(o,Ef.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function Ef(t,n){if(qa=-1,Ka=0,(Je&6)!==0)throw Error(i(327));var o=t.callbackNode;if(Oo()&&t.callbackNode!==o)return null;var a=Er(t,t===Bt?Yt:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||n)n=Ya(t,a);else{n=a;var c=Je;Je|=2;var u=$f();(Bt!==t||Yt!==n)&&(Qr=null,Lo=at()+500,Js(t,n));do try{ux();break}catch(y){Cf(t,y)}while(!0);xc(),Ha.current=u,Je=c,Rt!==null?n=0:(Bt=null,Yt=0,n=Mt)}if(n!==0){if(n===2&&(c=_(t),c!==0&&(a=c,n=eu(t,c))),n===1)throw o=Ri,Js(t,0),ks(t,a),kn(t,at()),o;if(n===6)ks(t,a);else{if(c=t.current.alternate,(a&30)===0&&!lx(c)&&(n=Ya(t,a),n===2&&(u=_(t),u!==0&&(a=u,n=eu(t,u))),n===1))throw o=Ri,Js(t,0),ks(t,a),kn(t,at()),o;switch(t.finishedWork=c,t.finishedLanes=a,n){case 0:case 1:throw Error(i(345));case 2:Zs(t,jn,Qr);break;case 3:if(ks(t,a),(a&130023424)===a&&(n=Xc+500-at(),10<n)){if(Er(t,0)!==0)break;if(c=t.suspendedLanes,(c&a)!==a){dn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=ic(Zs.bind(null,t,jn,Qr),n);break}Zs(t,jn,Qr);break;case 4:if(ks(t,a),(a&4194240)===a)break;for(n=t.eventTimes,c=-1;0<a;){var p=31-jt(a);u=1<<p,p=n[p],p>c&&(c=p),a&=~u}if(a=c,a=at()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*ax(a/1960))-a,10<a){t.timeoutHandle=ic(Zs.bind(null,t,jn,Qr),a);break}Zs(t,jn,Qr);break;case 5:Zs(t,jn,Qr);break;default:throw Error(i(329))}}}return kn(t,at()),t.callbackNode===o?Ef.bind(null,t):null}function eu(t,n){var o=Ai;return t.current.memoizedState.isDehydrated&&(Js(t,n).flags|=256),t=Ya(t,n),t!==2&&(n=jn,jn=o,n!==null&&tu(n)),t}function tu(t){jn===null?jn=t:jn.push.apply(jn,t)}function lx(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var a=0;a<o.length;a++){var c=o[a],u=c.getSnapshot;c=c.value;try{if(!ur(u(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ks(t,n){for(n&=~Qc,n&=~Ua,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-jt(n),a=1<<o;t[o]=-1,n&=~a}}function _f(t){if((Je&6)!==0)throw Error(i(327));Oo();var n=Er(t,0);if((n&1)===0)return kn(t,at()),null;var o=Ya(t,n);if(t.tag!==0&&o===2){var a=_(t);a!==0&&(n=a,o=eu(t,a))}if(o===1)throw o=Ri,Js(t,0),ks(t,n),kn(t,at()),o;if(o===6)throw Error(i(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,Zs(t,jn,Qr),kn(t,at()),null}function nu(t,n){var o=Je;Je|=1;try{return t(n)}finally{Je=o,Je===0&&(Lo=at()+500,Sa&&xs())}}function Xs(t){Ss!==null&&Ss.tag===0&&(Je&6)===0&&Oo();var n=Je;Je|=1;var o=Zn.transition,a=Be;try{if(Zn.transition=null,Be=1,t)return t()}finally{Be=a,Zn.transition=o,Je=n,(Je&6)===0&&xs()}}function ru(){Bn=zo.current,ht(zo)}function Js(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Og(o)),Rt!==null)for(o=Rt.return;o!==null;){var a=o;switch(pc(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&va();break;case 3:To(),ht(vn),ht(tn),Nc();break;case 5:jc(a);break;case 4:To();break;case 13:ht(bt);break;case 19:ht(bt);break;case 10:yc(a.type._context);break;case 22:case 23:ru()}o=o.return}if(Bt=t,Rt=t=Ns(t.current,null),Yt=Bn=n,Mt=0,Ri=null,Qc=Ua=Qs=0,jn=Ai=null,qs!==null){for(n=0;n<qs.length;n++)if(o=qs[n],a=o.interleaved,a!==null){o.interleaved=null;var c=a.next,u=o.pending;if(u!==null){var p=u.next;u.next=c,a.next=p}o.pending=a}qs=null}return t}function Cf(t,n){do{var o=Rt;try{if(xc(),Aa.current=za,Ta){for(var a=vt.memoizedState;a!==null;){var c=a.queue;c!==null&&(c.pending=null),a=a.next}Ta=!1}if(Ys=0,Dt=Pt=vt=null,Ni=!1,Ei=0,Yc.current=null,o===null||o.return===null){Mt=1,Ri=n,Rt=null;break}e:{var u=t,p=o.return,y=o,j=n;if(n=Yt,y.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var T=j,J=y,ee=J.tag;if((J.mode&1)===0&&(ee===0||ee===11||ee===15)){var X=J.alternate;X?(J.updateQueue=X.updateQueue,J.memoizedState=X.memoizedState,J.lanes=X.lanes):(J.updateQueue=null,J.memoizedState=null)}var ve=Jp(p);if(ve!==null){ve.flags&=-257,Zp(ve,p,y,u,n),ve.mode&1&&Xp(u,T,n),n=ve,j=T;var Ee=n.updateQueue;if(Ee===null){var _e=new Set;_e.add(j),n.updateQueue=_e}else Ee.add(j);break e}else{if((n&1)===0){Xp(u,T,n),su();break e}j=Error(i(426))}}else if(xt&&y.mode&1){var Ct=Jp(p);if(Ct!==null){(Ct.flags&65536)===0&&(Ct.flags|=256),Zp(Ct,p,y,u,n),mc(Po(j,y));break e}}u=j=Po(j,y),Mt!==4&&(Mt=2),Ai===null?Ai=[u]:Ai.push(u),u=p;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var C=Yp(u,j,n);Sp(u,C);break e;case 1:y=j;var k=u.type,R=u.stateNode;if((u.flags&128)===0&&(typeof k.getDerivedStateFromError=="function"||R!==null&&typeof R.componentDidCatch=="function"&&(ws===null||!ws.has(R)))){u.flags|=65536,n&=-n,u.lanes|=n;var ie=Qp(u,y,n);Sp(u,ie);break e}}u=u.return}while(u!==null)}Rf(o)}catch(Ce){n=Ce,Rt===o&&o!==null&&(Rt=o=o.return);continue}break}while(!0)}function $f(){var t=Ha.current;return Ha.current=za,t===null?za:t}function su(){(Mt===0||Mt===3||Mt===2)&&(Mt=4),Bt===null||(Qs&268435455)===0&&(Ua&268435455)===0||ks(Bt,Yt)}function Ya(t,n){var o=Je;Je|=2;var a=$f();(Bt!==t||Yt!==n)&&(Qr=null,Js(t,n));do try{cx();break}catch(c){Cf(t,c)}while(!0);if(xc(),Je=o,Ha.current=a,Rt!==null)throw Error(i(261));return Bt=null,Yt=0,Mt}function cx(){for(;Rt!==null;)If(Rt)}function ux(){for(;Rt!==null&&!Ps();)If(Rt)}function If(t){var n=Pf(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,n===null?Rf(t):Rt=n,Yc.current=null}function Rf(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=nx(o,n,Bn),o!==null){Rt=o;return}}else{if(o=rx(o,n),o!==null){o.flags&=32767,Rt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Mt=6,Rt=null;return}}if(n=n.sibling,n!==null){Rt=n;return}Rt=n=t}while(n!==null);Mt===0&&(Mt=5)}function Zs(t,n,o){var a=Be,c=Zn.transition;try{Zn.transition=null,Be=1,dx(t,n,o,a)}finally{Zn.transition=c,Be=a}return null}function dx(t,n,o,a){do Oo();while(Ss!==null);if((Je&6)!==0)throw Error(i(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(i(177));t.callbackNode=null,t.callbackPriority=0;var u=o.lanes|o.childLanes;if(qe(t,u),t===Bt&&(Rt=Bt=null,Yt=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Va||(Va=!0,Mf(ar,function(){return Oo(),null})),u=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||u){u=Zn.transition,Zn.transition=null;var p=Be;Be=1;var y=Je;Je|=4,Yc.current=null,ox(t,o),wf(o,t),Rg(sc),Os=!!rc,sc=rc=null,t.current=o,ix(o),gn(),Je=y,Be=p,Zn.transition=u}else t.current=o;if(Va&&(Va=!1,Ss=t,Ga=c),u=t.pendingLanes,u===0&&(ws=null),Ae(o.stateNode),kn(t,at()),n!==null)for(a=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],a(c.value,{componentStack:c.stack,digest:c.digest});if(Wa)throw Wa=!1,t=Jc,Jc=null,t;return(Ga&1)!==0&&t.tag!==0&&Oo(),u=t.pendingLanes,(u&1)!==0?t===Zc?Ti++:(Ti=0,Zc=t):Ti=0,xs(),null}function Oo(){if(Ss!==null){var t=Ot(Ga),n=Zn.transition,o=Be;try{if(Zn.transition=null,Be=16>t?16:t,Ss===null)var a=!1;else{if(t=Ss,Ss=null,Ga=0,(Je&6)!==0)throw Error(i(331));var c=Je;for(Je|=4,je=t.current;je!==null;){var u=je,p=u.child;if((je.flags&16)!==0){var y=u.deletions;if(y!==null){for(var j=0;j<y.length;j++){var T=y[j];for(je=T;je!==null;){var J=je;switch(J.tag){case 0:case 11:case 15:Ii(8,J,u)}var ee=J.child;if(ee!==null)ee.return=J,je=ee;else for(;je!==null;){J=je;var X=J.sibling,ve=J.return;if(gf(J),J===T){je=null;break}if(X!==null){X.return=ve,je=X;break}je=ve}}}var Ee=u.alternate;if(Ee!==null){var _e=Ee.child;if(_e!==null){Ee.child=null;do{var Ct=_e.sibling;_e.sibling=null,_e=Ct}while(_e!==null)}}je=u}}if((u.subtreeFlags&2064)!==0&&p!==null)p.return=u,je=p;else e:for(;je!==null;){if(u=je,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Ii(9,u,u.return)}var C=u.sibling;if(C!==null){C.return=u.return,je=C;break e}je=u.return}}var k=t.current;for(je=k;je!==null;){p=je;var R=p.child;if((p.subtreeFlags&2064)!==0&&R!==null)R.return=p,je=R;else e:for(p=k;je!==null;){if(y=je,(y.flags&2048)!==0)try{switch(y.tag){case 0:case 11:case 15:Ba(9,y)}}catch(Ce){Nt(y,y.return,Ce)}if(y===p){je=null;break e}var ie=y.sibling;if(ie!==null){ie.return=y.return,je=ie;break e}je=y.return}}if(Je=c,xs(),ln&&typeof ln.onPostCommitFiberRoot=="function")try{ln.onPostCommitFiberRoot($t,t)}catch{}a=!0}return a}finally{Be=o,Zn.transition=n}}return!1}function Af(t,n,o){n=Po(o,n),n=Yp(t,n,1),t=bs(t,n,1),n=dn(),t!==null&&(Se(t,1,n),kn(t,n))}function Nt(t,n,o){if(t.tag===3)Af(t,t,o);else for(;n!==null;){if(n.tag===3){Af(n,t,o);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ws===null||!ws.has(a))){t=Po(o,t),t=Qp(n,t,1),n=bs(n,t,1),t=dn(),n!==null&&(Se(n,1,t),kn(n,t));break}}n=n.return}}function px(t,n,o){var a=t.pingCache;a!==null&&a.delete(n),n=dn(),t.pingedLanes|=t.suspendedLanes&o,Bt===t&&(Yt&o)===o&&(Mt===4||Mt===3&&(Yt&130023424)===Yt&&500>at()-Xc?Js(t,0):Qc|=o),kn(t,n)}function Tf(t,n){n===0&&((t.mode&1)===0?n=1:(n=Nr,Nr<<=1,(Nr&130023424)===0&&(Nr=4194304)));var o=dn();t=qr(t,n),t!==null&&(Se(t,n,o),kn(t,o))}function fx(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),Tf(t,o)}function hx(t,n){var o=0;switch(t.tag){case 13:var a=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(i(314))}a!==null&&a.delete(n),Tf(t,o)}var Pf;Pf=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||vn.current)Sn=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return Sn=!1,tx(t,n,o);Sn=(t.flags&131072)!==0}else Sn=!1,xt&&(n.flags&1048576)!==0&&pp(n,ka,n.index);switch(n.lanes=0,n.tag){case 2:var a=n.type;Fa(t,n),t=n.pendingProps;var c=Eo(n,tn.current);Ao(n,o),c=Cc(null,n,a,t,c,o);var u=$c();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,wn(a)?(u=!0,wa(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,wc(n),c.updater=La,n.stateNode=c,c._reactInternals=n,Mc(n,a,t,o),n=Fc(null,n,a,!0,u,o)):(n.tag=0,xt&&u&&dc(n),un(null,n,c,o),n=n.child),n;case 16:a=n.elementType;e:{switch(Fa(t,n),t=n.pendingProps,c=a._init,a=c(a._payload),n.type=a,c=n.tag=gx(a),t=pr(a,t),c){case 0:n=Oc(null,n,a,t,o);break e;case 1:n=of(null,n,a,t,o);break e;case 11:n=ef(null,n,a,t,o);break e;case 14:n=tf(null,n,a,pr(a.type,t),o);break e}throw Error(i(306,a,""))}return n;case 0:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:pr(a,c),Oc(t,n,a,c,o);case 1:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:pr(a,c),of(t,n,a,c,o);case 3:e:{if(af(n),t===null)throw Error(i(387));a=n.pendingProps,u=n.memoizedState,c=u.element,wp(t,n),Ia(n,a,null,o);var p=n.memoizedState;if(a=p.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:p.cache,pendingSuspenseBoundaries:p.pendingSuspenseBoundaries,transitions:p.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=Po(Error(i(423)),n),n=lf(t,n,a,o,c);break e}else if(a!==c){c=Po(Error(i(424)),n),n=lf(t,n,a,o,c);break e}else for(Dn=hs(n.stateNode.containerInfo.firstChild),Fn=n,xt=!0,dr=null,o=bp(n,null,a,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if($o(),a===c){n=Yr(t,n,o);break e}un(t,n,a,o)}n=n.child}return n;case 5:return kp(n),t===null&&hc(n),a=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,p=c.children,oc(a,c)?p=null:u!==null&&oc(a,u)&&(n.flags|=32),sf(t,n),un(t,n,p,o),n.child;case 6:return t===null&&hc(n),null;case 13:return cf(t,n,o);case 4:return Sc(n,n.stateNode.containerInfo),a=n.pendingProps,t===null?n.child=Io(n,null,a,o):un(t,n,a,o),n.child;case 11:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:pr(a,c),ef(t,n,a,c,o);case 7:return un(t,n,n.pendingProps,o),n.child;case 8:return un(t,n,n.pendingProps.children,o),n.child;case 12:return un(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(a=n.type._context,c=n.pendingProps,u=n.memoizedProps,p=c.value,dt(_a,a._currentValue),a._currentValue=p,u!==null)if(ur(u.value,p)){if(u.children===c.children&&!vn.current){n=Yr(t,n,o);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var y=u.dependencies;if(y!==null){p=u.child;for(var j=y.firstContext;j!==null;){if(j.context===a){if(u.tag===1){j=Kr(-1,o&-o),j.tag=2;var T=u.updateQueue;if(T!==null){T=T.shared;var J=T.pending;J===null?j.next=j:(j.next=J.next,J.next=j),T.pending=j}}u.lanes|=o,j=u.alternate,j!==null&&(j.lanes|=o),bc(u.return,o,n),y.lanes|=o;break}j=j.next}}else if(u.tag===10)p=u.type===n.type?null:u.child;else if(u.tag===18){if(p=u.return,p===null)throw Error(i(341));p.lanes|=o,y=p.alternate,y!==null&&(y.lanes|=o),bc(p,o,n),p=u.sibling}else p=u.child;if(p!==null)p.return=u;else for(p=u;p!==null;){if(p===n){p=null;break}if(u=p.sibling,u!==null){u.return=p.return,p=u;break}p=p.return}u=p}un(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,a=n.pendingProps.children,Ao(n,o),c=Xn(c),a=a(c),n.flags|=1,un(t,n,a,o),n.child;case 14:return a=n.type,c=pr(a,n.pendingProps),c=pr(a.type,c),tf(t,n,a,c,o);case 15:return nf(t,n,n.type,n.pendingProps,o);case 17:return a=n.type,c=n.pendingProps,c=n.elementType===a?c:pr(a,c),Fa(t,n),n.tag=1,wn(a)?(t=!0,wa(n)):t=!1,Ao(n,o),qp(n,a,c),Mc(n,a,c,o),Fc(null,n,a,!0,t,o);case 19:return df(t,n,o);case 22:return rf(t,n,o)}throw Error(i(156,n.tag))};function Mf(t,n){return Lr(t,n)}function mx(t,n,o,a){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function er(t,n,o,a){return new mx(t,n,o,a)}function ou(t){return t=t.prototype,!(!t||!t.isReactComponent)}function gx(t){if(typeof t=="function")return ou(t)?1:0;if(t!=null){if(t=t.$$typeof,t===we)return 11;if(t===Te)return 14}return 2}function Ns(t,n){var o=t.alternate;return o===null?(o=er(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function Qa(t,n,o,a,c,u){var p=2;if(a=t,typeof t=="function")ou(t)&&(p=1);else if(typeof t=="string")p=5;else e:switch(t){case se:return eo(o.children,c,u,n);case ae:p=8,c|=8;break;case g:return t=er(12,o,n,c|2),t.elementType=g,t.lanes=u,t;case W:return t=er(13,o,n,c),t.elementType=W,t.lanes=u,t;case ne:return t=er(19,o,n,c),t.elementType=ne,t.lanes=u,t;case ke:return Xa(o,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case he:p=10;break e;case $e:p=9;break e;case we:p=11;break e;case Te:p=14;break e;case Pe:p=16,a=null;break e}throw Error(i(130,t==null?t:typeof t,""))}return n=er(p,o,n,c),n.elementType=t,n.type=a,n.lanes=u,n}function eo(t,n,o,a){return t=er(7,t,a,n),t.lanes=o,t}function Xa(t,n,o,a){return t=er(22,t,a,n),t.elementType=ke,t.lanes=o,t.stateNode={isHidden:!1},t}function iu(t,n,o){return t=er(6,t,null,n),t.lanes=o,t}function au(t,n,o){return n=er(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function xx(t,n,o,a,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ye(0),this.expirationTimes=ye(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ye(0),this.identifierPrefix=a,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function lu(t,n,o,a,c,u,p,y,j){return t=new xx(t,n,o,y,j),n===1?(n=1,u===!0&&(n|=8)):n=0,u=er(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:a,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},wc(u),t}function yx(t,n,o){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:de,key:a==null?null:""+a,children:t,containerInfo:n,implementation:o}}function zf(t){if(!t)return gs;t=t._reactInternals;e:{if(mn(t)!==t||t.tag!==1)throw Error(i(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(wn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(i(171))}if(t.tag===1){var o=t.type;if(wn(o))return cp(t,o,n)}return n}function Lf(t,n,o,a,c,u,p,y,j){return t=lu(o,a,!0,t,c,u,p,y,j),t.context=zf(null),o=t.current,a=dn(),c=js(o),u=Kr(a,c),u.callback=n??null,bs(o,u,c),t.current.lanes=c,Se(t,c,a),kn(t,a),t}function Ja(t,n,o,a){var c=n.current,u=dn(),p=js(c);return o=zf(o),n.context===null?n.context=o:n.pendingContext=o,n=Kr(u,p),n.payload={element:t},a=a===void 0?null:a,a!==null&&(n.callback=a),t=bs(c,n,p),t!==null&&(mr(t,c,p,u),$a(t,c,p)),p}function Za(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Of(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function cu(t,n){Of(t,n),(t=t.alternate)&&Of(t,n)}function bx(){return null}var Ff=typeof reportError=="function"?reportError:function(t){console.error(t)};function uu(t){this._internalRoot=t}el.prototype.render=uu.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(i(409));Ja(t,n,null,null)},el.prototype.unmount=uu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Xs(function(){Ja(null,t,null,null)}),n[Ur]=null}};function el(t){this._internalRoot=t}el.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ft();t={blockedOn:null,target:t,priority:n};for(var o=0;o<Ln.length&&n!==0&&n<Ln[o].priority;o++);Ln.splice(o,0,t),o===0&&zs(t)}};function du(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function tl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Df(){}function vx(t,n,o,a,c){if(c){if(typeof a=="function"){var u=a;a=function(){var T=Za(p);u.call(T)}}var p=Lf(n,a,t,0,null,!1,!1,"",Df);return t._reactRootContainer=p,t[Ur]=p.current,xi(t.nodeType===8?t.parentNode:t),Xs(),p}for(;c=t.lastChild;)t.removeChild(c);if(typeof a=="function"){var y=a;a=function(){var T=Za(j);y.call(T)}}var j=lu(t,0,!1,null,null,!1,!1,"",Df);return t._reactRootContainer=j,t[Ur]=j.current,xi(t.nodeType===8?t.parentNode:t),Xs(function(){Ja(n,j,o,a)}),j}function nl(t,n,o,a,c){var u=o._reactRootContainer;if(u){var p=u;if(typeof c=="function"){var y=c;c=function(){var j=Za(p);y.call(j)}}Ja(n,p,t,c)}else p=vx(o,n,t,c,a);return Za(p)}pt=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=zn(n.pendingLanes);o!==0&&(Ue(n,o|1),kn(n,at()),(Je&6)===0&&(Lo=at()+500,xs()))}break;case 13:Xs(function(){var a=qr(t,1);if(a!==null){var c=dn();mr(a,t,1,c)}}),cu(t,1)}},Ye=function(t){if(t.tag===13){var n=qr(t,134217728);if(n!==null){var o=dn();mr(n,t,134217728,o)}cu(t,134217728)}},qt=function(t){if(t.tag===13){var n=js(t),o=qr(t,n);if(o!==null){var a=dn();mr(o,t,n,a)}cu(t,n)}},Ft=function(){return Be},_t=function(t,n){var o=Be;try{return Be=t,n()}finally{Be=o}},G=function(t,n,o){switch(n){case"input":if(En(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var a=o[n];if(a!==t&&a.form===t.form){var c=ba(a);if(!c)throw Error(i(90));Ze(a),En(a,c)}}}break;case"textarea":Wt(t,o);break;case"select":n=o.value,n!=null&&Lt(t,!!o.multiple,n,!1)}},st=nu,An=Xs;var wx={usingClientEntryPoint:!1,Events:[vi,ko,ba,ss,sr,nu]},Pi={findFiberByHostInstance:Us,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Sx={bundleType:Pi.bundleType,version:Pi.version,rendererPackageName:Pi.rendererPackageName,rendererConfig:Pi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ue.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=is(t),t===null?null:t.stateNode},findFiberByHostInstance:Pi.findFiberByHostInstance||bx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var rl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rl.isDisabled&&rl.supportsFiber)try{$t=rl.inject(Sx),ln=rl}catch{}}return Nn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=wx,Nn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!du(n))throw Error(i(200));return yx(t,n,null,o)},Nn.createRoot=function(t,n){if(!du(t))throw Error(i(299));var o=!1,a="",c=Ff;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=lu(t,1,!1,null,null,o,!1,a,c),t[Ur]=n.current,xi(t.nodeType===8?t.parentNode:t),new uu(n)},Nn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(i(188)):(t=Object.keys(t).join(","),Error(i(268,t)));return t=is(n),t=t===null?null:t.stateNode,t},Nn.flushSync=function(t){return Xs(t)},Nn.hydrate=function(t,n,o){if(!tl(n))throw Error(i(200));return nl(null,t,n,!0,o)},Nn.hydrateRoot=function(t,n,o){if(!du(t))throw Error(i(405));var a=o!=null&&o.hydratedSources||null,c=!1,u="",p=Ff;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(u=o.identifierPrefix),o.onRecoverableError!==void 0&&(p=o.onRecoverableError)),n=Lf(n,null,t,1,o??null,c,!1,u,p),t[Ur]=n.current,xi(t),a)for(t=0;t<a.length;t++)o=a[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new el(n)},Nn.render=function(t,n,o){if(!tl(n))throw Error(i(200));return nl(null,t,n,!1,o)},Nn.unmountComponentAtNode=function(t){if(!tl(t))throw Error(i(40));return t._reactRootContainer?(Xs(function(){nl(null,null,t,!1,function(){t._reactRootContainer=null,t[Ur]=null})}),!0):!1},Nn.unstable_batchedUpdates=nu,Nn.unstable_renderSubtreeIntoContainer=function(t,n,o,a){if(!tl(o))throw Error(i(200));if(t==null||t._reactInternals===void 0)throw Error(i(38));return nl(t,n,o,!1,a)},Nn.version="18.3.1-next-f1338f8080-20240426",Nn}var Kf;function Rx(){if(Kf)return hu.exports;Kf=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(s){console.error(s)}}return e(),hu.exports=Ix(),hu.exports}var Yf;function Ax(){if(Yf)return sl;Yf=1;var e=Rx();return sl.createRoot=e.createRoot,sl.hydrateRoot=e.hydrateRoot,sl}var Tx=Ax();const Px="modulepreload",Mx=function(e){return"/"+e},Qf={},lo=function(s,i,l){let d=Promise.resolve();if(i&&i.length>0){let h=function(D){return Promise.all(D.map(A=>Promise.resolve(A).then(H=>({status:"fulfilled",value:H}),H=>({status:"rejected",reason:H}))))};document.getElementsByTagName("link");const x=document.querySelector("meta[property=csp-nonce]"),b=(x==null?void 0:x.nonce)||(x==null?void 0:x.getAttribute("nonce"));d=h(i.map(D=>{if(D=Mx(D),D in Qf)return;Qf[D]=!0;const A=D.endsWith(".css"),H=A?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${D}"]${H}`))return;const z=document.createElement("link");if(z.rel=A?"stylesheet":Px,A||(z.as="script"),z.crossOrigin="",z.href=D,b&&z.setAttribute("nonce",b),document.head.appendChild(z),A)return new Promise((Z,re)=>{z.addEventListener("load",Z),z.addEventListener("error",()=>re(new Error(`Unable to preload CSS for ${D}`)))})}))}function f(h){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=h,window.dispatchEvent(x),!x.defaultPrevented)throw h}return d.then(h=>{for(const x of h||[])x.status==="rejected"&&f(x.reason);return s().catch(f)})};var mt="-ms-",ta="-moz-",rt="-webkit-",om="comm",zl="rule",dd="decl",zx="@import",Lx="@namespace",im="@keyframes",Ox="@layer",am=Math.abs,pd=String.fromCharCode,Gu=Object.assign;function Fx(e,s){return zt(e,0)^45?(((s<<2^zt(e,0))<<2^zt(e,1))<<2^zt(e,2))<<2^zt(e,3):0}function lm(e){return e.trim()}function ts(e,s){return(e=s.exec(e))?e[0]:e}function Ge(e,s,i){return e.replace(s,i)}function ml(e,s,i){return e.indexOf(s,i)}function zt(e,s){return e.charCodeAt(s)|0}function io(e,s,i){return e.slice(s,i)}function xr(e){return e.length}function cm(e){return e.length}function Yi(e,s){return s.push(e),e}function Dx(e,s){return e.map(s).join("")}function Xf(e,s){return e.filter(function(i){return!ts(i,s)})}var Ll=1,ei=1,um=0,rr=0,At=0,ri="";function Ol(e,s,i,l,d,f,h,x){return{value:e,root:s,parent:i,type:l,props:d,children:f,line:Ll,column:ei,length:h,return:"",siblings:x}}function _s(e,s){return Gu(Ol("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},s)}function Fo(e){for(;e.root;)e=_s(e.root,{children:[e]});Yi(e,e.siblings)}function Bx(){return At}function Hx(){return At=rr>0?zt(ri,--rr):0,ei--,At===10&&(ei=1,Ll--),At}function vr(){return At=rr<um?zt(ri,rr++):0,ei++,At===10&&(ei=1,Ll++),At}function $s(){return zt(ri,rr)}function gl(){return rr}function Fl(e,s){return io(ri,e,s)}function sa(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Ux(e){return Ll=ei=1,um=xr(ri=e),rr=0,[]}function Wx(e){return ri="",e}function xu(e){return lm(Fl(rr-1,qu(e===91?e+2:e===40?e+1:e)))}function Vx(e){for(;(At=$s())&&At<33;)vr();return sa(e)>2||sa(At)>3?"":" "}function Gx(e,s){for(;--s&&vr()&&!(At<48||At>102||At>57&&At<65||At>70&&At<97););return Fl(e,gl()+(s<6&&$s()==32&&vr()==32))}function qu(e){for(;vr();)switch(At){case e:return rr;case 34:case 39:e!==34&&e!==39&&qu(At);break;case 40:e===41&&qu(e);break;case 92:vr();break}return rr}function qx(e,s){for(;vr()&&e+At!==57;)if(e+At===84&&$s()===47)break;return"/*"+Fl(s,rr-1)+"*"+pd(e===47?e:vr())}function Kx(e){for(;!sa($s());)vr();return Fl(e,rr)}function Yx(e){return Wx(xl("",null,null,null,[""],e=Ux(e),0,[0],e))}function xl(e,s,i,l,d,f,h,x,b){for(var D=0,A=0,H=h,z=0,Z=0,re=0,oe=1,F=1,U=1,E=0,I="",ue=d,K=f,de=l,se=I;F;)switch(re=E,E=vr()){case 40:if(re!=108&&zt(se,H-1)==58){ml(se+=Ge(xu(E),"&","&\f"),"&\f",am(D?x[D-1]:0))!=-1&&(U=-1);break}case 34:case 39:case 91:se+=xu(E);break;case 9:case 10:case 13:case 32:se+=Vx(re);break;case 92:se+=Gx(gl()-1,7);continue;case 47:switch($s()){case 42:case 47:Yi(Qx(qx(vr(),gl()),s,i,b),b),(sa(re||1)==5||sa($s()||1)==5)&&xr(se)&&io(se,-1,void 0)!==" "&&(se+=" ");break;default:se+="/"}break;case 123*oe:x[D++]=xr(se)*U;case 125*oe:case 59:case 0:switch(E){case 0:case 125:F=0;case 59+A:U==-1&&(se=Ge(se,/\f/g,"")),Z>0&&(xr(se)-H||oe===0&&re===47)&&Yi(Z>32?Zf(se+";",l,i,H-1,b):Zf(Ge(se," ","")+";",l,i,H-2,b),b);break;case 59:se+=";";default:if(Yi(de=Jf(se,s,i,D,A,d,x,I,ue=[],K=[],H,f),f),E===123)if(A===0)xl(se,s,de,de,ue,f,H,x,K);else{switch(z){case 99:if(zt(se,3)===110)break;case 108:if(zt(se,2)===97)break;default:A=0;case 100:case 109:case 115:}A?xl(e,de,de,l&&Yi(Jf(e,de,de,0,0,d,x,I,d,ue=[],H,K),K),d,K,H,x,l?ue:K):xl(se,de,de,de,[""],K,0,x,K)}}D=A=Z=0,oe=U=1,I=se="",H=h;break;case 58:H=1+xr(se),Z=re;default:if(oe<1){if(E==123)--oe;else if(E==125&&oe++==0&&Hx()==125)continue}switch(se+=pd(E),E*oe){case 38:U=A>0?1:(se+="\f",-1);break;case 44:x[D++]=(xr(se)-1)*U,U=1;break;case 64:$s()===45&&(se+=xu(vr())),z=$s(),A=H=xr(I=se+=Kx(gl())),E++;break;case 45:re===45&&xr(se)==2&&(oe=0)}}return f}function Jf(e,s,i,l,d,f,h,x,b,D,A,H){for(var z=d-1,Z=d===0?f:[""],re=cm(Z),oe=0,F=0,U=0;oe<l;++oe)for(var E=0,I=io(e,z+1,z=am(F=h[oe])),ue=e;E<re;++E)(ue=lm(F>0?Z[E]+" "+I:Ge(I,/&\f/g,Z[E])))&&(b[U++]=ue);return Ol(e,s,i,d===0?zl:x,b,D,A,H)}function Qx(e,s,i,l){return Ol(e,s,i,om,pd(Bx()),io(e,2,-2),0,l)}function Zf(e,s,i,l,d){return Ol(e,s,i,dd,io(e,0,l),io(e,l+1,-1),l,d)}function dm(e,s,i){switch(Fx(e,s)){case 5103:return rt+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return rt+e+e;case 4855:return rt+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return ta+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return rt+e+ta+e+mt+e+e;case 5936:switch(zt(e,s+11)){case 114:return rt+e+mt+Ge(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return rt+e+mt+Ge(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return rt+e+mt+Ge(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return rt+e+mt+e+e;case 6165:return rt+e+mt+"flex-"+e+e;case 5187:return rt+e+Ge(e,/(\w+).+(:[^]+)/,rt+"box-$1$2"+mt+"flex-$1$2")+e;case 5443:return rt+e+mt+"flex-item-"+Ge(e,/flex-|-self/g,"")+(ts(e,/flex-|baseline/)?"":mt+"grid-row-"+Ge(e,/flex-|-self/g,""))+e;case 4675:return rt+e+mt+"flex-line-pack"+Ge(e,/align-content|flex-|-self/g,"")+e;case 5548:return rt+e+mt+Ge(e,"shrink","negative")+e;case 5292:return rt+e+mt+Ge(e,"basis","preferred-size")+e;case 6060:return rt+"box-"+Ge(e,"-grow","")+rt+e+mt+Ge(e,"grow","positive")+e;case 4554:return rt+Ge(e,/([^-])(transform)/g,"$1"+rt+"$2")+e;case 6187:return Ge(Ge(Ge(e,/(zoom-|grab)/,rt+"$1"),/(image-set)/,rt+"$1"),e,"")+e;case 5495:case 3959:return Ge(e,/(image-set\([^]*)/,rt+"$1$`$1");case 4968:return Ge(Ge(e,/(.+:)(flex-)?(.*)/,rt+"box-pack:$3"+mt+"flex-pack:$3"),/space-between/,"justify")+rt+e+e;case 4200:if(!ts(e,/flex-|baseline/))return mt+"grid-column-align"+io(e,s)+e;break;case 2592:case 3360:return mt+Ge(e,"template-","")+e;case 4384:case 3616:return i&&i.some(function(l,d){return s=d,ts(l.props,/grid-\w+-end/)})?~ml(e+(i=i[s].value),"span",0)?e:mt+Ge(e,"-start","")+e+mt+"grid-row-span:"+(~ml(i,"span",0)?ts(i,/\d+/):+ts(i,/\d+/)-+ts(e,/\d+/))+";":mt+Ge(e,"-start","")+e;case 4896:case 4128:return i&&i.some(function(l){return ts(l.props,/grid-\w+-start/)})?e:mt+Ge(Ge(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Ge(e,/(.+)-inline(.+)/,rt+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(xr(e)-1-s>6)switch(zt(e,s+1)){case 109:if(zt(e,s+4)!==45)break;case 102:return Ge(e,/(.+:)(.+)-([^]+)/,"$1"+rt+"$2-$3$1"+ta+(zt(e,s+3)==108?"$3":"$2-$3"))+e;case 115:return~ml(e,"stretch",0)?dm(Ge(e,"stretch","fill-available"),s,i)+e:e}break;case 5152:case 5920:return Ge(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,f,h,x,b,D){return mt+d+":"+f+D+(h?mt+d+"-span:"+(x?b:+b-+f)+D:"")+e});case 4949:if(zt(e,s+6)===121)return Ge(e,":",":"+rt)+e;break;case 6444:switch(zt(e,zt(e,14)===45?18:11)){case 120:return Ge(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+rt+(zt(e,14)===45?"inline-":"")+"box$3$1"+rt+"$2$3$1"+mt+"$2box$3")+e;case 100:return Ge(e,":",":"+mt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ge(e,"scroll-","scroll-snap-")+e}return e}function $l(e,s){for(var i="",l=0;l<e.length;l++)i+=s(e[l],l,e,s)||"";return i}function Xx(e,s,i,l){switch(e.type){case Ox:if(e.children.length)break;case zx:case Lx:case dd:return e.return=e.return||e.value;case om:return"";case im:return e.return=e.value+"{"+$l(e.children,l)+"}";case zl:if(!xr(e.value=e.props.join(",")))return""}return xr(i=$l(e.children,l))?e.return=e.value+"{"+i+"}":""}function Jx(e){var s=cm(e);return function(i,l,d,f){for(var h="",x=0;x<s;x++)h+=e[x](i,l,d,f)||"";return h}}function Zx(e){return function(s){s.root||(s=s.return)&&e(s)}}function e0(e,s,i,l){if(e.length>-1&&!e.return)switch(e.type){case dd:e.return=dm(e.value,e.length,i);return;case im:return $l([_s(e,{value:Ge(e.value,"@","@"+rt)})],l);case zl:if(e.length)return Dx(i=e.props,function(d){switch(ts(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Fo(_s(e,{props:[Ge(d,/:(read-\w+)/,":"+ta+"$1")]})),Fo(_s(e,{props:[d]})),Gu(e,{props:Xf(i,l)});break;case"::placeholder":Fo(_s(e,{props:[Ge(d,/:(plac\w+)/,":"+rt+"input-$1")]})),Fo(_s(e,{props:[Ge(d,/:(plac\w+)/,":"+ta+"$1")]})),Fo(_s(e,{props:[Ge(d,/:(plac\w+)/,mt+"input-$1")]})),Fo(_s(e,{props:[d]})),Gu(e,{props:Xf(i,l)});break}return""})}}var Xo={};function rs(e,...s){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${s.length>0?` Args: ${s.join(", ")}`:""}`)}var yu,bu;const ti=typeof process<"u"&&Xo!==void 0&&(Xo.REACT_APP_SC_ATTR||Xo.SC_ATTR)||"data-styled",pm="active",fm="data-styled-version",Dl="6.6.0",fd=`/*!sc*/
`,na=typeof window<"u"&&typeof document<"u";if(!Ut.createContext)throw rs(19);function eh(e){if(typeof process<"u"&&Xo!==void 0){const s=Xo[e];if(s!==void 0&&s!=="")return s!=="false"}}const t0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(bu=(yu=eh("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&yu!==void 0?yu:eh("SC_DISABLE_SPEEDY"))!==null&&bu!==void 0?bu:typeof process<"u"&&Xo!==void 0&&!1),hm="sc-keyframes-",n0={};let yl=new Map,Il=new Map,bl=1;const Qi=e=>{if(yl.has(e))return yl.get(e);for(;Il.has(bl);)bl++;const s=bl++;return yl.set(e,s),Il.set(s,e),s},r0=e=>Il.get(e),s0=(e,s)=>{bl=s+1,yl.set(e,s),Il.set(s,e)},hd=Object.freeze([]),ni=Object.freeze({});function mm(e,s,i=ni){return e.theme!==i.theme&&e.theme||s||i.theme}const o0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,i0=/(^-|-$)/g;function gm(e){return e.replace(o0,"-").replace(i0,"")}const a0=/(a)(d)/gi,th=e=>String.fromCharCode(e+(e>25?39:97));function md(e){let s,i="";for(s=Math.abs(e);s>52;s=s/52|0)i=th(s%52)+i;return(th(s%52)+i).replace(a0,"$1-$2")}const Ku=5381,so=(e,s)=>{let i=s.length;for(;i;)e=33*e^s.charCodeAt(--i);return e},xm=e=>so(Ku,e);function gd(e){return md(xm(e)>>>0)}function l0(e){return e.displayName||e.name||"Component"}function Yu(e){return typeof e=="string"&&!0}function c0(e){return Yu(e)?`styled.${e}`:`Styled(${l0(e)})`}const ym=Symbol.for("react.memo"),u0=Symbol.for("react.forward_ref"),d0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},p0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},bm={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},f0={[u0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[ym]:bm};function nh(e){return("type"in(s=e)&&s.type.$$typeof)===ym?bm:"$$typeof"in e?f0[e.$$typeof]:d0;var s}const h0=Object.defineProperty,m0=Object.getOwnPropertyNames,g0=Object.getOwnPropertySymbols,x0=Object.getOwnPropertyDescriptor,y0=Object.getPrototypeOf,b0=Object.prototype;function vm(e,s,i){if(typeof s!="string"){const l=y0(s);l&&l!==b0&&vm(e,l,i);const d=m0(s).concat(g0(s)),f=nh(e),h=nh(s);for(let x=0;x<d.length;++x){const b=d[x];if(!(b in p0||i&&i[b]||h&&b in h||f&&b in f)){const D=x0(s,b);try{h0(e,b,D)}catch{}}}}return e}function si(e){return typeof e=="function"}const v0=Symbol.for("react.forward_ref");function xd(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===v0&&"styledComponentId"in e}function Xi(e,s){return e&&s?e+" "+s:e||s||""}function Rl(e,s){return e.join("")}function oa(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Qu(e,s,i=!1){if(!i&&!oa(e)&&!Array.isArray(e))return s;if(Array.isArray(s))for(let l=0;l<s.length;l++)e[l]=Qu(e[l],s[l]);else if(oa(s))for(const l in s)e[l]=Qu(e[l],s[l]);return e}function yd(e,s){Object.defineProperty(e,"toString",{value:s})}const w0=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let s=this._cIndex;if(e>this._cGroup)for(let i=this._cGroup;i<e;i++)s+=this.groupSizes[i];else for(let i=this._cGroup-1;i>=e;i--)s-=this.groupSizes[i];return this._cGroup=e,this._cIndex=s,s}insertRules(e,s){if(e>=this.groupSizes.length){const d=this.groupSizes,f=d.length;let h=f;for(;e>=h;)if(h<<=1,h<0)throw rs(16,`${e}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let x=f;x<h;x++)this.groupSizes[x]=0}let i=this.indexOfGroup(e+1),l=0;for(let d=0,f=s.length;d<f;d++)this.tag.insertRule(i,s[d])&&(this.groupSizes[e]++,i++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const s=this.groupSizes[e],i=this.indexOfGroup(e),l=i+s;this.groupSizes[e]=0;for(let d=i;d<l;d++)this.tag.deleteRule(i);s>0&&this._cGroup>e&&(this._cIndex-=s)}}getGroup(e){let s="";if(e>=this.length||this.groupSizes[e]===0)return s;const i=this.groupSizes[e],l=this.indexOfGroup(e),d=l+i;for(let f=l;f<d;f++)s+=this.tag.getRule(f)+fd;return s}},S0=`style[${ti}][${fm}="${Dl}"]`,j0=new RegExp(`^${ti}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),rh=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Xu=e=>{if(!e)return document;if(rh(e))return e;if("getRootNode"in e){const s=e.getRootNode();if(rh(s))return s}return document},k0=(e,s,i)=>{const l=i.split(",");let d;for(let f=0,h=l.length;f<h;f++)(d=l[f])&&e.registerName(s,d)},N0=(e,s)=>{var i;const l=((i=s.textContent)!==null&&i!==void 0?i:"").split(fd),d=[];for(let f=0,h=l.length;f<h;f++){const x=l[f].trim();if(!x)continue;const b=x.match(j0);if(b){const D=0|parseInt(b[1],10),A=b[2];D!==0&&(s0(A,D),k0(e,A,b[3]),e.getTag().insertRules(D,d)),d.length=0}else d.push(x)}},vu=e=>{const i=Xu(e.options.target).querySelectorAll(S0);for(let l=0,d=i.length;l<d;l++){const f=i[l];f&&f.getAttribute(ti)!==pm&&(N0(e,f),f.parentNode&&f.parentNode.removeChild(f))}};let zi=!1;function E0(){if(zi!==!1)return zi;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return zi=e.nonce||e.getAttribute("content")||void 0;const s=document.head.querySelector('meta[name="sc-nonce"]');if(s)return zi=s.getAttribute("content")||void 0}return zi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const wm=(e,s)=>{if(typeof document>"u")throw rs(20);const i=document.head,l=e||i,d=document.createElement("style"),f=(b=>{const D=Array.from(b.querySelectorAll(`style[${ti}]`));return D[D.length-1]})(l),h=f!==void 0?f.nextSibling:null;d.setAttribute(ti,pm),d.setAttribute(fm,Dl);const x=s||E0();return x&&d.setAttribute("nonce",x),l.insertBefore(d,h),d},_0=class{constructor(e,s){this.element=wm(e,s),this.element.appendChild(document.createTextNode("")),this.sheet=(i=>{var l;if(i.sheet)return i.sheet;const d=(l=i.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let f=0,h=d.length;f<h;f++){const x=d[f];if(x.ownerNode===i)return x}throw rs(17)})(this.element),this.length=0}insertRule(e,s){try{return this.sheet.insertRule(s,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const s=this.sheet.cssRules[e];return s&&s.cssText?s.cssText:""}},C0=class{constructor(e,s){this.element=wm(e,s),this.nodes=this.element.childNodes,this.length=0}insertRule(e,s){if(e<=this.length&&e>=0){const i=document.createTextNode(s);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let sh=na;const $0={isServer:!na,useCSSOMInjection:!t0};class aa{static registerId(s){return Qi(s)}constructor(s=ni,i={},l){this.options=Object.assign(Object.assign({},$0),s),this.gs=i,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!s.isServer,!this.server&&na&&sh&&(sh=!1,vu(this)),yd(this,()=>(d=>{const f=d.getTag(),{length:h}=f;let x="";for(let b=0;b<h;b++){const D=r0(b);if(D===void 0)continue;const A=d.names.get(D);if(A===void 0||!A.size)continue;const H=f.getGroup(b);if(H.length===0)continue;const z=ti+".g"+b+'[id="'+D+'"]';let Z="";for(const re of A)re.length>0&&(Z+=re+",");x+=H+z+'{content:"'+Z+'"}'+fd}return x})(this))}rehydrate(){!this.server&&na&&vu(this)}reconstructWithOptions(s,i=!0){const l=new aa(Object.assign(Object.assign({},this.options),s),this.gs,i&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&na&&s.target!==this.options.target&&Xu(this.options.target)!==Xu(s.target)&&vu(l),l}allocateGSInstance(s){return this.gs[s]=(this.gs[s]||0)+1}getTag(){return this.tag||(this.tag=(s=(({useCSSOMInjection:i,target:l,nonce:d})=>i?new _0(l,d):new C0(l,d))(this.options),new w0(s)));var s}hasNameForId(s,i){var l,d;return(d=(l=this.names.get(s))===null||l===void 0?void 0:l.has(i))!==null&&d!==void 0&&d}registerName(s,i){Qi(s),s.startsWith(hm)&&this.keyframeIds.add(s);const l=this.names.get(s);l?l.add(i):this.names.set(s,new Set([i]))}insertRules(s,i,l){this.registerName(s,i),this.getTag().insertRules(Qi(s),l)}clearNames(s){this.names.has(s)&&this.names.get(s).clear()}clearRules(s){this.getTag().clearGroup(Qi(s)),this.clearNames(s)}clearTag(){this.tag=void 0}}const Sm=new WeakSet,I0={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function R0(e,s){return s==null||typeof s=="boolean"||s===""?"":typeof s!="number"||s===0||e in I0||e.startsWith("--")?String(s).trim():s+"px"}const ro=47;function oh(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let s="";for(let i=0;i<e.length;i++){const l=e.charCodeAt(i);s+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[i]}return s.startsWith("ms-")?"-"+s:s}const jm=Symbol.for("sc-keyframes");function A0(e){return typeof e=="object"&&e!==null&&jm in e}function km(e){return si(e)&&!(e.prototype&&e.prototype.isReactComponent)}const Nm=e=>e==null||e===!1||e==="",T0=Symbol.for("react.client.reference");function ih(e){return e.$$typeof===T0}function Em(e,s){for(const i in e){const l=e[i];e.hasOwnProperty(i)&&!Nm(l)&&(Array.isArray(l)&&Sm.has(l)||si(l)?s.push(oh(i)+":",l,";"):oa(l)?(s.push(i+" {"),Em(l,s),s.push("}")):s.push(oh(i)+": "+R0(i,l)+";"))}}function Is(e,s,i,l,d=[]){if(Nm(e))return d;const f=typeof e;if(f==="string")return d.push(e),d;if(f==="function"){if(ih(e))return d;if(km(e)&&s){const h=e(s);return Is(h,s,i,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let h=0;h<e.length;h++)Is(e[h],s,i,l,d);return d}return xd(e)?(d.push(`.${e.styledComponentId}`),d):A0(e)?(i?(e.inject(i,l),d.push(e.getName(l))):d.push(e),d):ih(e)?d:oa(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(Em(e,d),d):(d.push(e.toString()),d)}const P0=xm(Dl);class M0{constructor(s,i,l){this.rules=s,this.componentId=i,this.baseHash=so(P0,i),this.baseStyle=l,aa.registerId(i)}generateAndInjectStyles(s,i,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(s,i,l):"";{let f="";for(let h=0;h<this.rules.length;h++){const x=this.rules[h];if(typeof x=="string")f+=x;else if(x)if(km(x)){const b=x(s);typeof b=="string"?f+=b:b!=null&&b!==!1&&(f+=Rl(Is(b,s,i,l)))}else f+=Rl(Is(x,s,i,l))}if(f){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+f:f;let x=this.dynamicNameCache.get(h);if(!x){if(x=md(so(so(this.baseHash,l.hash),f)>>>0),this.dynamicNameCache.size>=200){const b=this.dynamicNameCache.keys().next().value;b!==void 0&&this.dynamicNameCache.delete(b)}this.dynamicNameCache.set(h,x)}if(!i.hasNameForId(this.componentId,x)){const b=l(f,"."+x,void 0,this.componentId);i.insertRules(this.componentId,x,b)}d=Xi(d,x)}}return d}}const z0=/&/g;function _m(e,s){let i=0;for(;--s>=0&&e.charCodeAt(s)===92;)i++;return!(1&~i)}function wu(e){const s=e.length;let i="",l=0,d=0,f=0,h=!1,x=!1;for(let b=0;b<s;b++){const D=e.charCodeAt(b);if(f!==0||h||D!==ro||e.charCodeAt(b+1)!==42)if(h)D===42&&e.charCodeAt(b+1)===ro&&(h=!1,b++);else if(D!==34&&D!==39||_m(e,b)){if(f===0)if(D===123)d++;else if(D===125){if(d--,d<0){x=!0;let A=b+1;for(;A<s;){const H=e.charCodeAt(A);if(H===59||H===10)break;A++}A<s&&e.charCodeAt(A)===59&&A++,d=0,b=A-1,l=A;continue}d===0&&(i+=e.substring(l,b+1),l=b+1)}else D===59&&d===0&&(i+=e.substring(l,b+1),l=b+1)}else f===0?f=D:f===D&&(f=0);else h=!0,b++}return x||d!==0||f!==0?(l<s&&d===0&&f===0&&(i+=e.substring(l)),i):e}function Cm(e,s){const i=s+" ",l=","+i;for(let d=0;d<e.length;d++){const f=e[d];if(f.type==="rule"){f.value=(i+f.value).replaceAll(",",l);const h=f.props,x=[];for(let b=0;b<h.length;b++)x[b]=i+h[b];f.props=x}Array.isArray(f.children)&&f.type!=="@keyframes"&&Cm(f.children,s)}return e}function L0({options:e=ni,plugins:s=hd}=ni){let i,l,d;const f=(z,Z,re)=>re.startsWith(l)&&re.endsWith(l)&&re.replaceAll(l,"").length>0?`.${i}`:z,h=s.slice();h.push(z=>{z.type===zl&&z.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),z.props[0]=z.props[0].replace(z0,l).replace(d,f))}),e.prefix&&h.push(e0),h.push(Xx);let x=[];const b=Jx(h.concat(Zx(z=>x.push(z)))),D=(z,Z="",re="",oe="&")=>{i=oe,l=Z,d=void 0;const F=(function(E){const I=E.indexOf("//")!==-1,ue=E.indexOf("}")!==-1;if(!I&&!ue)return E;if(!I)return wu(E);const K=E.length;let de="",se=0,ae=0,g=0,he=0,$e=0,we=!1;for(;ae<K;){const W=E.charCodeAt(ae);if(W!==34&&W!==39||_m(E,ae))if(g===0)if(W===ro&&ae+1<K&&E.charCodeAt(ae+1)===42){for(ae+=2;ae+1<K&&(E.charCodeAt(ae)!==42||E.charCodeAt(ae+1)!==ro);)ae++;ae+=2}else if(W!==40)if(W!==41)if(he>0)ae++;else if(W===42&&ae+1<K&&E.charCodeAt(ae+1)===ro)de+=E.substring(se,ae),ae+=2,se=ae,we=!0;else if(W===ro&&ae+1<K&&E.charCodeAt(ae+1)===ro){for(de+=E.substring(se,ae);ae<K&&E.charCodeAt(ae)!==10;)ae++;se=ae,we=!0}else W===123?$e++:W===125&&$e--,ae++;else he>0&&he--,ae++;else he++,ae++;else ae++;else g===0?g=W:g===W&&(g=0),ae++}return we?(se<K&&(de+=E.substring(se)),$e===0?de:wu(de)):$e===0?E:wu(E)})(z);let U=Yx(re||Z?re+" "+Z+" { "+F+" }":F);return e.namespace&&(U=Cm(U,e.namespace)),x=[],$l(U,b),x},A=e;let H=Ku;for(let z=0;z<s.length;z++)s[z].name||rs(15),H=so(H,s[z].name);return A!=null&&A.namespace&&(H=so(H,A.namespace)),A!=null&&A.prefix&&(H=so(H,"p")),D.hash=H!==Ku?H.toString():"",D}const O0=new aa,Ju=L0(),$m=Ut.createContext({shouldForwardProp:void 0,styleSheet:O0,stylis:Ju,stylisPlugins:void 0});$m.Consumer;function Im(){return Ut.useContext($m)}const ia=Ut.createContext(void 0);ia.Consumer;function vl(e){const s=Ut.useContext(ia),i=Ut.useMemo(()=>(function(l,d){if(!l)throw rs(14);if(si(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw rs(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,s),[e.theme,s]);return e.children?Ut.createElement(ia.Provider,{value:i},e.children):null}const Su={};function F0(e,s){const i=typeof e!="string"?"sc":gm(e);Su[i]=(Su[i]||0)+1;const l=i+"-"+gd(Dl+i+Su[i]);return s?s+"-"+l:l}function D0(e,s,i){const l=xd(e),d=e,f=!Yu(e),{attrs:h=hd,componentId:x=F0(s.displayName,s.parentComponentId),displayName:b=c0(e)}=s,D=s.displayName&&s.componentId?gm(s.displayName)+"-"+s.componentId:s.componentId||x,A=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:H}=s;if(l&&d.shouldForwardProp){const oe=d.shouldForwardProp;if(s.shouldForwardProp){const F=s.shouldForwardProp;H=(U,E)=>oe(U,E)&&F(U,E)}else H=oe}const z=new M0(i,D,l?d.componentStyle:void 0);function Z(oe,F){return(function(U,E,I){const{attrs:ue,componentStyle:K,defaultProps:de,foldedComponentIds:se,styledComponentId:ae,target:g}=U,he=Ut.useContext(ia),$e=Im(),we=U.shouldForwardProp||$e.shouldForwardProp,W=mm(E,he,de)||ni,[ne,Te]=(function(w,O,Ne){const V=Object.assign(Object.assign({},O),{className:void 0,theme:Ne});let be=null;const me=w.length>1;for(let fe=0;fe<w.length;fe++){const xe=w[fe],Re=si(xe)?xe(me?Object.assign({},V):V):xe;for(const P in Re)P==="className"?V.className=Xi(V.className,Re[P]):P==="style"?V.style=Object.assign(Object.assign({},V.style),Re[P]):Re[P]===void 0?P in V&&(V[P]!==void 0&&(be||(be=[])).push(P),V[P]=void 0):V[P]=Re[P]}return"className"in O&&typeof O.className=="string"&&(V.className=Xi(V.className,O.className)),[V,be]})(ue,E,W),Pe=K.generateAndInjectStyles(ne,$e.styleSheet,$e.stylis),ke=ne.as||g,$=Yu(ke),B=(function(w,O,Ne,V,be,me){const fe={};for(const xe in w)xe[0]==="$"||xe==="as"||xe==="theme"&&w.theme===Ne||(xe==="forwardedAs"?w.forwardedAs!==void 0&&(fe.as=w.forwardedAs):w[xe]===void 0?xe==="className"||be||me!==null&&me.indexOf(xe)!==-1||V&&!V(xe,O)||(fe[xe]=void 0):V&&!V(xe,O)||(fe[xe]=w[xe]));return fe})(ne,ke,W,we,$,Te);let Y=Xi(se,ae);return Pe&&(Y+=" "+Pe),ne.className&&(Y+=" "+ne.className),B[$&&ke.includes("-")?"class":"className"]=Y,I&&(B.ref=I),v.createElement(ke,B)})(re,oe,F)}Z.displayName=b;let re=Ut.forwardRef(Z);return re.attrs=A,re.componentStyle=z,re.displayName=b,re.shouldForwardProp=H,re.foldedComponentIds=l?Xi(d.foldedComponentIds,d.styledComponentId):"",re.styledComponentId=D,re.target=l?d.target:e,Object.defineProperty(re,"defaultProps",{get(){return this._foldedDefaultProps},set(oe){this._foldedDefaultProps=l?(function(F,...U){for(const E of U)Qu(F,E,!0);return F})({},d.defaultProps,oe):oe}}),yd(re,()=>`.${re.styledComponentId}`),f&&vm(re,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),re}var B0=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function ah(e,s){const i=[e[0]];for(let l=0,d=s.length;l<d;l+=1)i.push(s[l],e[l+1]);return i}const lh=e=>(Sm.add(e),e);function bd(e,...s){if(si(e)||oa(e))return lh(Is(ah(hd,[e,...s])));const i=e;return s.length===0&&i.length===1&&typeof i[0]=="string"?Is(i):lh(Is(ah(i,s)))}function Zu(e,s,i=ni){if(!s)throw rs(1,s);const l=(d,...f)=>e(s,i,bd(d,...f));return l.attrs=d=>Zu(e,s,Object.assign(Object.assign({},i),{attrs:Array.prototype.concat(i.attrs,d).filter(Boolean)})),l.withConfig=d=>Zu(e,s,Object.assign(Object.assign({},i),d)),l}const Rm=e=>Zu(D0,e),N=Rm;B0.forEach(e=>{N[e]=Rm(e)});class H0{constructor(s,i){this.instanceRules=new Map,this.rules=s,this.componentId=i,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const f=l[d];if(si(f)&&!xd(f))return!1}return!0})(s),aa.registerId(this.componentId)}removeStyles(s,i){this.instanceRules.delete(s),this.rebuildGroup(i)}renderStyles(s,i,l,d){const f=this.componentId;if(this.isStatic){if(l.hasNameForId(f,f+s))this.instanceRules.has(s)||this.computeRules(s,i,l,d);else{const x=this.computeRules(s,i,l,d);l.insertRules(f,x.name,x.rules)}return}const h=this.instanceRules.get(s);if(this.computeRules(s,i,l,d),!l.server&&h){const x=h.rules,b=this.instanceRules.get(s).rules;if(x.length===b.length){let D=!0;for(let A=0;A<x.length;A++)if(x[A]!==b[A]){D=!1;break}if(D)return}}this.rebuildGroup(l)}computeRules(s,i,l,d){const f=Rl(Is(this.rules,i,l,d)),h={name:this.componentId+s,rules:d(f,"")};return this.instanceRules.set(s,h),h}rebuildGroup(s){const i=this.componentId;s.clearRules(i);for(const l of this.instanceRules.values())s.insertRules(i,l.name,l.rules)}}function U0(e,...s){const i=bd(e,...s),l=`sc-global-${gd(JSON.stringify(i))}`,d=new H0(i,l),f=x=>{const b=Im(),D=Ut.useContext(ia);let A;{const H=Ut.useRef(null);H.current===null&&(H.current=b.styleSheet.allocateGSInstance(l)),A=H.current}b.styleSheet.server&&h(A,x,b.styleSheet,D,b.stylis);{const H=d.isStatic?[A,b.styleSheet,d]:[A,x,b.styleSheet,D,b.stylis,d],z=Ut.useRef(d);Ut.useLayoutEffect(()=>{b.styleSheet.server||(z.current!==d&&(b.styleSheet.clearRules(l),z.current=d),h(A,x,b.styleSheet,D,b.stylis))},H),Ut.useLayoutEffect(()=>()=>{b.styleSheet.server||d.removeStyles(A,b.styleSheet)},[A,b.styleSheet,d])}return b.styleSheet.server&&d.instanceRules.delete(A),null};function h(x,b,D,A,H){if(d.isStatic)d.renderStyles(x,n0,D,H);else{const z=Object.assign(Object.assign({},b),{theme:mm(b,A,f.defaultProps)});d.renderStyles(x,z,D,H)}}return Ut.memo(f)}var Am;class W0{constructor(s,i){this[Am]=!0,this.inject=(l,d=Ju)=>{const f=this.getName(d);if(!l.hasNameForId(this.id,f)){const h=d(this.rules,f,"@keyframes");l.insertRules(this.id,f,h)}},this.name=s,this.id=hm+s,this.rules=i,Qi(this.id),yd(this,()=>{throw rs(12,String(this.name))})}getName(s=Ju){return s.hash?this.name+md(+s.hash>>>0):this.name}}function la(e,...s){const i=Rl(bd(e,...s)),l=gd(i);return new W0(l,i)}Am=jm;const pe={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},V0={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function vd(e,s="2.3.0"){if(!e||typeof e!="string")return!1;const i=f=>{const h=String(f).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=i(e),d=i(s);if(!l||!d)return!1;for(let f=0;f<3;f+=1){if(l[f]<d[f])return!0;if(l[f]>d[f])return!1}return!1}function ge(e){if(!e||typeof e!="string")return e||"";if(!e.includes("Ã")&&!e.includes("Â"))return e;try{const s=new Uint8Array(e.length);for(let l=0;l<e.length;l++)s[l]=e.charCodeAt(l)&255;const i=new TextDecoder("utf-8",{fatal:!1}).decode(s);if(!i.includes("�"))return i}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const wl=U0`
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
`,Pr=Object.create(null);Pr.open="0";Pr.close="1";Pr.ping="2";Pr.pong="3";Pr.message="4";Pr.upgrade="5";Pr.noop="6";const Sl=Object.create(null);Object.keys(Pr).forEach(e=>{Sl[Pr[e]]=e});const ed={type:"error",data:"parser error"},Tm=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Pm=typeof ArrayBuffer=="function",Mm=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,wd=({type:e,data:s},i,l)=>Tm&&s instanceof Blob?i?l(s):ch(s,l):Pm&&(s instanceof ArrayBuffer||Mm(s))?i?l(s):ch(new Blob([s]),l):l(Pr[e]+(s||"")),ch=(e,s)=>{const i=new FileReader;return i.onload=function(){const l=i.result.split(",")[1];s("b"+(l||""))},i.readAsDataURL(e)};function uh(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let ju;function G0(e,s){if(Tm&&e.data instanceof Blob)return e.data.arrayBuffer().then(uh).then(s);if(Pm&&(e.data instanceof ArrayBuffer||Mm(e.data)))return s(uh(e.data));wd(e,!1,i=>{ju||(ju=new TextEncoder),s(ju.encode(i))})}const dh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ji=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<dh.length;e++)Ji[dh.charCodeAt(e)]=e;const q0=e=>{let s=e.length*.75,i=e.length,l,d=0,f,h,x,b;e[e.length-1]==="="&&(s--,e[e.length-2]==="="&&s--);const D=new ArrayBuffer(s),A=new Uint8Array(D);for(l=0;l<i;l+=4)f=Ji[e.charCodeAt(l)],h=Ji[e.charCodeAt(l+1)],x=Ji[e.charCodeAt(l+2)],b=Ji[e.charCodeAt(l+3)],A[d++]=f<<2|h>>4,A[d++]=(h&15)<<4|x>>2,A[d++]=(x&3)<<6|b&63;return D},K0=typeof ArrayBuffer=="function",Sd=(e,s)=>{if(typeof e!="string")return{type:"message",data:zm(e,s)};const i=e.charAt(0);return i==="b"?{type:"message",data:Y0(e.substring(1),s)}:Sl[i]?e.length>1?{type:Sl[i],data:e.substring(1)}:{type:Sl[i]}:ed},Y0=(e,s)=>{if(K0){const i=q0(e);return zm(i,s)}else return{base64:!0,data:e}},zm=(e,s)=>{switch(s){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},Lm="",Q0=(e,s)=>{const i=e.length,l=new Array(i);let d=0;e.forEach((f,h)=>{wd(f,!1,x=>{l[h]=x,++d===i&&s(l.join(Lm))})})},X0=(e,s)=>{const i=e.split(Lm),l=[];for(let d=0;d<i.length;d++){const f=Sd(i[d],s);if(l.push(f),f.type==="error")break}return l};function J0(){return new TransformStream({transform(e,s){G0(e,i=>{const l=i.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const f=new DataView(d.buffer);f.setUint8(0,126),f.setUint16(1,l)}else{d=new Uint8Array(9);const f=new DataView(d.buffer);f.setUint8(0,127),f.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),s.enqueue(d),s.enqueue(i)})}})}let ku;function ol(e){return e.reduce((s,i)=>s+i.length,0)}function il(e,s){if(e[0].length===s)return e.shift();const i=new Uint8Array(s);let l=0;for(let d=0;d<s;d++)i[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),i}function Z0(e,s){ku||(ku=new TextDecoder);const i=[];let l=0,d=-1,f=!1;return new TransformStream({transform(h,x){for(i.push(h);;){if(l===0){if(ol(i)<1)break;const b=il(i,1);f=(b[0]&128)===128,d=b[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(ol(i)<2)break;const b=il(i,2);d=new DataView(b.buffer,b.byteOffset,b.length).getUint16(0),l=3}else if(l===2){if(ol(i)<8)break;const b=il(i,8),D=new DataView(b.buffer,b.byteOffset,b.length),A=D.getUint32(0);if(A>Math.pow(2,21)-1){x.enqueue(ed);break}d=A*Math.pow(2,32)+D.getUint32(4),l=3}else{if(ol(i)<d)break;const b=il(i,d);x.enqueue(Sd(f?b:ku.decode(b),s)),l=0}if(d===0||d>e){x.enqueue(ed);break}}}})}const Om=4;function Tt(e){if(e)return ey(e)}function ey(e){for(var s in Tt.prototype)e[s]=Tt.prototype[s];return e}Tt.prototype.on=Tt.prototype.addEventListener=function(e,s){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(s),this};Tt.prototype.once=function(e,s){function i(){this.off(e,i),s.apply(this,arguments)}return i.fn=s,this.on(e,i),this};Tt.prototype.off=Tt.prototype.removeListener=Tt.prototype.removeAllListeners=Tt.prototype.removeEventListener=function(e,s){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var i=this._callbacks["$"+e];if(!i)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<i.length;d++)if(l=i[d],l===s||l.fn===s){i.splice(d,1);break}return i.length===0&&delete this._callbacks["$"+e],this};Tt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var s=new Array(arguments.length-1),i=this._callbacks["$"+e],l=1;l<arguments.length;l++)s[l-1]=arguments[l];if(i){i=i.slice(0);for(var l=0,d=i.length;l<d;++l)i[l].apply(this,s)}return this};Tt.prototype.emitReserved=Tt.prototype.emit;Tt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Tt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const Bl=typeof Promise=="function"&&typeof Promise.resolve=="function"?s=>Promise.resolve().then(s):(s,i)=>i(s,0),nr=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),ty="arraybuffer";function Fm(e,...s){return s.reduce((i,l)=>(e.hasOwnProperty(l)&&(i[l]=e[l]),i),{})}const ny=nr.setTimeout,ry=nr.clearTimeout;function Hl(e,s){s.useNativeTimers?(e.setTimeoutFn=ny.bind(nr),e.clearTimeoutFn=ry.bind(nr)):(e.setTimeoutFn=nr.setTimeout.bind(nr),e.clearTimeoutFn=nr.clearTimeout.bind(nr))}const sy=1.33;function oy(e){return typeof e=="string"?iy(e):Math.ceil((e.byteLength||e.size)*sy)}function iy(e){let s=0,i=0;for(let l=0,d=e.length;l<d;l++)s=e.charCodeAt(l),s<128?i+=1:s<2048?i+=2:s<55296||s>=57344?i+=3:(l++,i+=4);return i}function Dm(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function ay(e){let s="";for(let i in e)e.hasOwnProperty(i)&&(s.length&&(s+="&"),s+=encodeURIComponent(i)+"="+encodeURIComponent(e[i]));return s}function ly(e){let s={},i=e.split("&");for(let l=0,d=i.length;l<d;l++){let f=i[l].split("=");s[decodeURIComponent(f[0])]=decodeURIComponent(f[1])}return s}class cy extends Error{constructor(s,i,l){super(s),this.description=i,this.context=l,this.type="TransportError"}}class jd extends Tt{constructor(s){super(),this.writable=!1,Hl(this,s),this.opts=s,this.query=s.query,this.socket=s.socket,this.supportsBinary=!s.forceBase64}onError(s,i,l){return super.emitReserved("error",new cy(s,i,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(s){this.readyState==="open"&&this.write(s)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(s){const i=Sd(s,this.socket.binaryType);this.onPacket(i)}onPacket(s){super.emitReserved("packet",s)}onClose(s){this.readyState="closed",super.emitReserved("close",s)}pause(s){}createUri(s,i={}){return s+"://"+this._hostname()+this._port()+this.opts.path+this._query(i)}_hostname(){const s=this.opts.hostname;return s.indexOf(":")===-1?s:"["+s+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(s){const i=ay(s);return i.length?"?"+i:""}}class uy extends jd{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(s){this.readyState="pausing";const i=()=>{this.readyState="paused",s()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||i()})),this.writable||(l++,this.once("drain",function(){--l||i()}))}else i()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(s){const i=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};X0(s,this.socket.binaryType).forEach(i),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const s=()=>{this.write([{type:"close"}])};this.readyState==="open"?s():this.once("open",s)}write(s){this.writable=!1,Q0(s,i=>{this.doWrite(i,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const s=this.opts.secure?"https":"http",i=this.query||{};return this.opts.timestampRequests!==!1&&(i[this.opts.timestampParam]=Dm()),!this.supportsBinary&&!i.sid&&(i.b64=1),this.createUri(s,i)}}let Bm=!1;try{Bm=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const dy=Bm;function py(){}class fy extends uy{constructor(s){if(super(s),typeof location<"u"){const i=location.protocol==="https:";let l=location.port;l||(l=i?"443":"80"),this.xd=typeof location<"u"&&s.hostname!==location.hostname||l!==s.port}}doWrite(s,i){const l=this.request({method:"POST",data:s});l.on("success",i),l.on("error",(d,f)=>{this.onError("xhr post error",d,f)})}doPoll(){const s=this.request();s.on("data",this.onData.bind(this)),s.on("error",(i,l)=>{this.onError("xhr poll error",i,l)}),this.pollXhr=s}}class Tr extends Tt{constructor(s,i,l){super(),this.createRequest=s,Hl(this,l),this._opts=l,this._method=l.method||"GET",this._uri=i,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var s;const i=Fm(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");i.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(i);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(s=this._opts.cookieJar)===null||s===void 0||s.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=Tr.requestsCount++,Tr.requests[this._index]=this)}_onError(s){this.emitReserved("error",s,this._xhr),this._cleanup(!0)}_cleanup(s){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=py,s)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Tr.requests[this._index],this._xhr=null}}_onLoad(){const s=this._xhr.responseText;s!==null&&(this.emitReserved("data",s),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Tr.requestsCount=0;Tr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",ph);else if(typeof addEventListener=="function"){const e="onpagehide"in nr?"pagehide":"unload";addEventListener(e,ph,!1)}}function ph(){for(let e in Tr.requests)Tr.requests.hasOwnProperty(e)&&Tr.requests[e].abort()}const hy=(function(){const e=Hm({xdomain:!1});return e&&e.responseType!==null})();class my extends fy{constructor(s){super(s);const i=s&&s.forceBase64;this.supportsBinary=hy&&!i}request(s={}){return Object.assign(s,{xd:this.xd},this.opts),new Tr(Hm,this.uri(),s)}}function Hm(e){const s=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!s||dy))return new XMLHttpRequest}catch{}if(!s)try{return new nr[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Um=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class gy extends jd{get name(){return"websocket"}doOpen(){const s=this.uri(),i=this.opts.protocols,l=Um?{}:Fm(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(s,i,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=s=>this.onClose({description:"websocket connection closed",context:s}),this.ws.onmessage=s=>this.onData(s.data),this.ws.onerror=s=>this.onError("websocket error",s)}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;wd(l,this.supportsBinary,f=>{try{this.doWrite(l,f)}catch{}d&&Bl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const s=this.opts.secure?"wss":"ws",i=this.query||{};return this.opts.timestampRequests&&(i[this.opts.timestampParam]=Dm()),this.supportsBinary||(i.b64=1),this.createUri(s,i)}}const Nu=nr.WebSocket||nr.MozWebSocket;class xy extends gy{createSocket(s,i,l){return Um?new Nu(s,i,l):i?new Nu(s,i):new Nu(s)}doWrite(s,i){this.ws.send(i)}}class yy extends jd{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(s){return this.emitReserved("error",s)}this._transport.closed.then(()=>{this.onClose()}).catch(s=>{this.onError("webtransport error",s)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(s=>{const i=Z0(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=s.readable.pipeThrough(i).getReader(),d=J0();d.readable.pipeTo(s.writable),this._writer=d.writable.getWriter();const f=()=>{l.read().then(({done:x,value:b})=>{x||(this.onPacket(b),f())}).catch(x=>{})};f();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(s){this.writable=!1;for(let i=0;i<s.length;i++){const l=s[i],d=i===s.length-1;this._writer.write(l).then(()=>{d&&Bl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var s;(s=this._transport)===null||s===void 0||s.close()}}const by={websocket:xy,webtransport:yy,polling:my},vy=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,wy=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function td(e){if(e.length>8e3)throw"URI too long";const s=e,i=e.indexOf("["),l=e.indexOf("]");i!=-1&&l!=-1&&(e=e.substring(0,i)+e.substring(i,l).replace(/:/g,";")+e.substring(l,e.length));let d=vy.exec(e||""),f={},h=14;for(;h--;)f[wy[h]]=d[h]||"";return i!=-1&&l!=-1&&(f.source=s,f.host=f.host.substring(1,f.host.length-1).replace(/;/g,":"),f.authority=f.authority.replace("[","").replace("]","").replace(/;/g,":"),f.ipv6uri=!0),f.pathNames=Sy(f,f.path),f.queryKey=jy(f,f.query),f}function Sy(e,s){const i=/\/{2,9}/g,l=s.replace(i,"/").split("/");return(s.slice(0,1)=="/"||s.length===0)&&l.splice(0,1),s.slice(-1)=="/"&&l.splice(l.length-1,1),l}function jy(e,s){const i={};return s.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,f){d&&(i[d]=f)}),i}const nd=typeof addEventListener=="function"&&typeof removeEventListener=="function",jl=[];nd&&addEventListener("offline",()=>{jl.forEach(e=>e())},!1);let Wm=class qo extends Tt{constructor(s,i={}){var l,d;if(super(),this.binaryType=ty,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,s&&typeof s=="object"&&(i=s,s=null),s){const f=td(s);i.hostname=f.host,i.secure=f.protocol==="https"||f.protocol==="wss",i.port=f.port,f.query&&(i.query=f.query)}else i.host&&(i.hostname=td(i.host).host);if(Hl(this,i),this.secure=i.secure!=null?i.secure:typeof location<"u"&&location.protocol==="https:",i.hostname&&!i.port&&(i.port=this.secure?"443":"80"),this.hostname=i.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=i.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),i.transportImplementations&&i.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");i.transportImplementations||!((l=i.transports)===null||l===void 0)&&l.length&&typeof i.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=i.transportImplementations)!==null&&d!==void 0?d:i.transports).forEach(f=>{const h=f.prototype.name;this.transports.push(h),this._transportsByName[h]=f})):(this.transports=i.transports?[...i.transports]:["polling","websocket","webtransport"],this._transportsByName=by),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},i),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=ly(this.opts.query)),nd&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},jl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(s){const i=Object.assign({},this.opts.query);i.EIO=Om,i.transport=s,this.id&&(i.sid=this.id);const l=Object.assign({},this.opts,{query:i,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[s]);return new this._transportsByName[s](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const s=this.opts.rememberUpgrade&&qo.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const i=this.createTransport(s);i.open(),this.setTransport(i)}setTransport(s){this.transport&&this.transport.removeAllListeners(),this.transport=s,s.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",i=>this._onClose("transport close",i))}_probe(s){let i=this.createTransport(s),l=!1;qo.priorWebsocketSuccess=!1;const d=()=>{l||(i.send([{type:"ping",data:"probe"}]),i.once("packet",H=>{if(!l)if(H.type==="pong"&&H.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",i),!i)return;qo.priorWebsocketSuccess=i.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(A(),this.setTransport(i),i.send([{type:"upgrade"}]),this.emitReserved("upgrade",i),i=null,this.upgrading=!1,this.flush())})}else{const z=new Error("probe error");z.transport=i.name,this.emitReserved("upgradeError",z)}}))};function f(){l||(l=!0,A(),i.close(),i=null)}const h=H=>{const z=new Error("probe error: "+H);z.transport=i.name,f(),this.emitReserved("upgradeError",z)};function x(){h("transport closed")}function b(){h("socket closed")}function D(H){i&&H.name!==i.name&&f()}const A=()=>{i.removeListener("open",d),i.removeListener("error",h),i.removeListener("close",x),this.off("close",b),this.off("upgrading",D)};i.once("open",d),i.once("error",h),i.once("close",x),this.once("close",b),this.once("upgrading",D),this._upgrades.indexOf("webtransport")!==-1&&s!=="webtransport"?this.setTimeoutFn(()=>{l||i.open()},200):i.open()}onOpen(){if(this.readyState="open",qo.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let s=0;s<this._upgrades.length;s++)this._probe(this._upgrades[s])}_onPacket(s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",s),this.emitReserved("heartbeat"),s.type){case"open":this.onHandshake(JSON.parse(s.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const i=new Error("server error");i.code=s.data,this._onError(i);break;case"message":this.emitReserved("data",s.data),this.emitReserved("message",s.data);break}}onHandshake(s){this.emitReserved("handshake",s),this.id=s.sid,this.transport.query.sid=s.sid,this._upgrades=this._filterUpgrades(s.upgrades),this._pingInterval=s.pingInterval,this._pingTimeout=s.pingTimeout,this._maxPayload=s.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const s=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+s,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},s),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const s=this._getWritablePackets();this.transport.send(s),this._prevBufferLen=s.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let i=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(i+=oy(d)),l>0&&i>this._maxPayload)return this.writeBuffer.slice(0,l);i+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const s=Date.now()>this._pingTimeoutTime;return s&&(this._pingTimeoutTime=0,Bl(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),s}write(s,i,l){return this._sendPacket("message",s,i,l),this}send(s,i,l){return this._sendPacket("message",s,i,l),this}_sendPacket(s,i,l,d){if(typeof i=="function"&&(d=i,i=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const f={type:s,data:i,options:l};this.emitReserved("packetCreate",f),this.writeBuffer.push(f),d&&this.once("flush",d),this.flush()}close(){const s=()=>{this._onClose("forced close"),this.transport.close()},i=()=>{this.off("upgrade",i),this.off("upgradeError",i),s()},l=()=>{this.once("upgrade",i),this.once("upgradeError",i)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():s()}):this.upgrading?l():s()),this}_onError(s){if(qo.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",s),this._onClose("transport error",s)}_onClose(s,i){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),nd&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=jl.indexOf(this._offlineEventListener);l!==-1&&jl.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",s,i),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(s){const i=[];for(let l=0;l<s.length;l++)~this.transports.indexOf(s[l])&&i.push(s[l]);return i}};Wm.protocol=Om;function ky(e,s="",i){let l=e;i=i||typeof location<"u"&&location,e==null&&(e=i.protocol+"//"+i.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=i.protocol+e:e=i.host+e),/^(https?|wss?):\/\//.test(e)||(typeof i<"u"?e=i.protocol+"//"+e:e="https://"+e),l=td(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const f=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+f+":"+l.port+s,l.href=l.protocol+"://"+f+(i&&i.port===l.port?"":":"+l.port),l}const Ny=typeof ArrayBuffer=="function",Ey=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Vm=Object.prototype.toString,_y=typeof Blob=="function"||typeof Blob<"u"&&Vm.call(Blob)==="[object BlobConstructor]",Cy=typeof File=="function"||typeof File<"u"&&Vm.call(File)==="[object FileConstructor]";function kd(e){return Ny&&(e instanceof ArrayBuffer||Ey(e))||_y&&e instanceof Blob||Cy&&e instanceof File}function kl(e,s){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let i=0,l=e.length;i<l;i++)if(kl(e[i]))return!0;return!1}if(kd(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return kl(e.toJSON(),!0);for(const i in e)if(Object.prototype.hasOwnProperty.call(e,i)&&kl(e[i]))return!0;return!1}function $y(e){const s=[],i=e.data,l=e;return l.data=Nl(i,s),l.attachments=s.length,{packet:l,buffers:s}}function Nl(e,s,i){if(!e)return e;if(kd(e)){const l={_placeholder:!0,num:s.length};return s.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=Nl(e[d],s);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!i)return Nl(e.toJSON(),s,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=Nl(e[d],s));return l}return e}function Iy(e,s){return e.data=rd(e.data,s),delete e.attachments,e}function rd(e,s){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<s.length)return s[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let i=0;i<e.length;i++)e[i]=rd(e[i],s);else if(typeof e=="object")for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(e[i]=rd(e[i],s));return e}const Ry=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Qe;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(Qe||(Qe={}));class Ay{constructor(s){this.replacer=s}encode(s){return(s.type===Qe.EVENT||s.type===Qe.ACK)&&kl(s)?this.encodeAsBinary({type:s.type===Qe.EVENT?Qe.BINARY_EVENT:Qe.BINARY_ACK,nsp:s.nsp,data:s.data,id:s.id}):[this.encodeAsString(s)]}encodeAsString(s){let i=""+s.type;return(s.type===Qe.BINARY_EVENT||s.type===Qe.BINARY_ACK)&&(i+=s.attachments+"-"),s.nsp&&s.nsp!=="/"&&(i+=s.nsp+","),s.id!=null&&(i+=s.id),s.data!=null&&(i+=JSON.stringify(s.data,this.replacer)),i}encodeAsBinary(s){const i=$y(s),l=this.encodeAsString(i.packet),d=i.buffers;return d.unshift(l),d}}class Nd extends Tt{constructor(s){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof s=="function"?{reviver:s}:s)}add(s){let i;if(typeof s=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");i=this.decodeString(s);const l=i.type===Qe.BINARY_EVENT;l||i.type===Qe.BINARY_ACK?(i.type=l?Qe.EVENT:Qe.ACK,this.reconstructor=new Ty(i)):super.emitReserved("decoded",i)}else if(kd(s)||s.base64)if(this.reconstructor)i=this.reconstructor.takeBinaryData(s),i&&(this.reconstructor=null,super.emitReserved("decoded",i));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+s)}decodeString(s){let i=0;const l={type:Number(s.charAt(0))};if(Qe[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===Qe.BINARY_EVENT||l.type===Qe.BINARY_ACK){const f=i+1;for(;s.charAt(++i)!=="-"&&i!=s.length;);const h=s.substring(f,i);if(h!=Number(h)||s.charAt(i)!=="-")throw new Error("Illegal attachments");const x=Number(h);if(!Py(x)||x<1)throw new Error("Illegal attachments");if(x>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=x}if(s.charAt(i+1)==="/"){const f=i+1;for(;++i&&!(s.charAt(i)===","||i===s.length););l.nsp=s.substring(f,i)}else l.nsp="/";const d=s.charAt(i+1);if(d!==""&&Number(d)==d){const f=i+1;for(;++i;){const h=s.charAt(i);if(h==null||Number(h)!=h){--i;break}if(i===s.length)break}l.id=Number(s.substring(f,i+1))}if(s.charAt(++i)){const f=this.tryParse(s.substr(i));if(Nd.isPayloadValid(l.type,f))l.data=f;else throw new Error("invalid payload")}return l}tryParse(s){try{return JSON.parse(s,this.opts.reviver)}catch{return!1}}static isPayloadValid(s,i){switch(s){case Qe.CONNECT:return fh(i);case Qe.DISCONNECT:return i===void 0;case Qe.CONNECT_ERROR:return typeof i=="string"||fh(i);case Qe.EVENT:case Qe.BINARY_EVENT:return Array.isArray(i)&&(typeof i[0]=="number"||typeof i[0]=="string"&&Ry.indexOf(i[0])===-1);case Qe.ACK:case Qe.BINARY_ACK:return Array.isArray(i)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Ty{constructor(s){this.packet=s,this.buffers=[],this.reconPack=s}takeBinaryData(s){if(this.buffers.push(s),this.buffers.length===this.reconPack.attachments){const i=Iy(this.reconPack,this.buffers);return this.finishedReconstruction(),i}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Py=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function fh(e){return Object.prototype.toString.call(e)==="[object Object]"}const My=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Nd,Encoder:Ay,get PacketType(){return Qe}},Symbol.toStringTag,{value:"Module"}));function yr(e,s,i){return e.on(s,i),function(){e.off(s,i)}}const zy=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Gm extends Tt{constructor(s,i,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=s,this.nsp=i,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const s=this.io;this.subs=[yr(s,"open",this.onopen.bind(this)),yr(s,"packet",this.onpacket.bind(this)),yr(s,"error",this.onerror.bind(this)),yr(s,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...s){return s.unshift("message"),this.emit.apply(this,s),this}emit(s,...i){var l,d,f;if(zy.hasOwnProperty(s))throw new Error('"'+s.toString()+'" is a reserved event name');if(i.unshift(s),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(i),this;const h={type:Qe.EVENT,data:i};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof i[i.length-1]=="function"){const A=this.ids++,H=i.pop();this._registerAckCallback(A,H),h.id=A}const x=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,b=this.connected&&!(!((f=this.io.engine)===null||f===void 0)&&f._hasPingExpired());return this.flags.volatile&&!x||(b?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(s,i){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[s]=i;return}const f=this.io.setTimeoutFn(()=>{delete this.acks[s];for(let x=0;x<this.sendBuffer.length;x++)this.sendBuffer[x].id===s&&this.sendBuffer.splice(x,1);i.call(this,new Error("operation has timed out"))},d),h=(...x)=>{this.io.clearTimeoutFn(f),i.apply(this,x)};h.withError=!0,this.acks[s]=h}emitWithAck(s,...i){return new Promise((l,d)=>{const f=(h,x)=>h?d(h):l(x);f.withError=!0,i.push(f),this.emit(s,...i)})}_addToQueue(s){let i;typeof s[s.length-1]=="function"&&(i=s.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:s,flags:Object.assign({fromQueue:!0},this.flags)};s.push((d,...f)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),i&&i(d)):(this._queue.shift(),i&&i(null,...f)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(s=!1){if(!this.connected||this._queue.length===0)return;const i=this._queue[0];i.pending&&!s||(i.pending=!0,i.tryCount++,this.flags=i.flags,this.emit.apply(this,i.args))}packet(s){s.nsp=this.nsp,this.io._packet(s)}onopen(){typeof this.auth=="function"?this.auth(s=>{this._sendConnectPacket(s)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(s){this.packet({type:Qe.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},s):s})}onerror(s){this.connected||this.emitReserved("connect_error",s)}onclose(s,i){this.connected=!1,delete this.id,this.emitReserved("disconnect",s,i),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(s=>{if(!this.sendBuffer.some(l=>String(l.id)===s)){const l=this.acks[s];delete this.acks[s],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(s){if(s.nsp===this.nsp)switch(s.type){case Qe.CONNECT:s.data&&s.data.sid?this.onconnect(s.data.sid,s.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Qe.EVENT:case Qe.BINARY_EVENT:this.onevent(s);break;case Qe.ACK:case Qe.BINARY_ACK:this.onack(s);break;case Qe.DISCONNECT:this.ondisconnect();break;case Qe.CONNECT_ERROR:this.destroy();const l=new Error(s.data.message);l.data=s.data.data,this.emitReserved("connect_error",l);break}}onevent(s){const i=s.data||[];s.id!=null&&i.push(this.ack(s.id)),this.connected?this.emitEvent(i):this.receiveBuffer.push(Object.freeze(i))}emitEvent(s){if(this._anyListeners&&this._anyListeners.length){const i=this._anyListeners.slice();for(const l of i)l.apply(this,s)}super.emit.apply(this,s),this._pid&&s.length&&typeof s[s.length-1]=="string"&&(this._lastOffset=s[s.length-1])}ack(s){const i=this;let l=!1;return function(...d){l||(l=!0,i.packet({type:Qe.ACK,id:s,data:d}))}}onack(s){const i=this.acks[s.id];typeof i=="function"&&(delete this.acks[s.id],i.withError&&s.data.unshift(null),i.apply(this,s.data))}onconnect(s,i){this.id=s,this.recovered=i&&this._pid===i,this._pid=i,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(s=>this.emitEvent(s)),this.receiveBuffer=[],this.sendBuffer.forEach(s=>{this.notifyOutgoingListeners(s),this.packet(s)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(s=>s()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Qe.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(s){return this.flags.compress=s,this}get volatile(){return this.flags.volatile=!0,this}timeout(s){return this.flags.timeout=s,this}onAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(s),this}prependAny(s){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(s),this}offAny(s){if(!this._anyListeners)return this;if(s){const i=this._anyListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(s),this}prependAnyOutgoing(s){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(s),this}offAnyOutgoing(s){if(!this._anyOutgoingListeners)return this;if(s){const i=this._anyOutgoingListeners;for(let l=0;l<i.length;l++)if(s===i[l])return i.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(s){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const i=this._anyOutgoingListeners.slice();for(const l of i)l.apply(this,s.data)}}}function oi(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}oi.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var s=Math.random(),i=Math.floor(s*this.jitter*e);e=(Math.floor(s*10)&1)==0?e-i:e+i}return Math.min(e,this.max)|0};oi.prototype.reset=function(){this.attempts=0};oi.prototype.setMin=function(e){this.ms=e};oi.prototype.setMax=function(e){this.max=e};oi.prototype.setJitter=function(e){this.jitter=e};class sd extends Tt{constructor(s,i){var l;super(),this.nsps={},this.subs=[],s&&typeof s=="object"&&(i=s,s=void 0),i=i||{},i.path=i.path||"/socket.io",this.opts=i,Hl(this,i),this.reconnection(i.reconnection!==!1),this.reconnectionAttempts(i.reconnectionAttempts||1/0),this.reconnectionDelay(i.reconnectionDelay||1e3),this.reconnectionDelayMax(i.reconnectionDelayMax||5e3),this.randomizationFactor((l=i.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new oi({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(i.timeout==null?2e4:i.timeout),this._readyState="closed",this.uri=s;const d=i.parser||My;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=i.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(s){return arguments.length?(this._reconnection=!!s,s||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(s){return s===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=s,this)}reconnectionDelay(s){var i;return s===void 0?this._reconnectionDelay:(this._reconnectionDelay=s,(i=this.backoff)===null||i===void 0||i.setMin(s),this)}randomizationFactor(s){var i;return s===void 0?this._randomizationFactor:(this._randomizationFactor=s,(i=this.backoff)===null||i===void 0||i.setJitter(s),this)}reconnectionDelayMax(s){var i;return s===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=s,(i=this.backoff)===null||i===void 0||i.setMax(s),this)}timeout(s){return arguments.length?(this._timeout=s,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(s){if(~this._readyState.indexOf("open"))return this;this.engine=new Wm(this.uri,this.opts);const i=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=yr(i,"open",function(){l.onopen(),s&&s()}),f=x=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",x),s?s(x):this.maybeReconnectOnOpen()},h=yr(i,"error",f);if(this._timeout!==!1){const x=this._timeout,b=this.setTimeoutFn(()=>{d(),f(new Error("timeout")),i.close()},x);this.opts.autoUnref&&b.unref(),this.subs.push(()=>{this.clearTimeoutFn(b)})}return this.subs.push(d),this.subs.push(h),this}connect(s){return this.open(s)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const s=this.engine;this.subs.push(yr(s,"ping",this.onping.bind(this)),yr(s,"data",this.ondata.bind(this)),yr(s,"error",this.onerror.bind(this)),yr(s,"close",this.onclose.bind(this)),yr(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(s){try{this.decoder.add(s)}catch(i){this.onclose("parse error",i)}}ondecoded(s){Bl(()=>{this.emitReserved("packet",s)},this.setTimeoutFn)}onerror(s){this.emitReserved("error",s)}socket(s,i){let l=this.nsps[s];return l?this._autoConnect&&!l.active&&l.connect():(l=new Gm(this,s,i),this.nsps[s]=l),l}_destroy(s){const i=Object.keys(this.nsps);for(const l of i)if(this.nsps[l].active)return;this._close()}_packet(s){const i=this.encoder.encode(s);for(let l=0;l<i.length;l++)this.engine.write(i[l],s.options)}cleanup(){this.subs.forEach(s=>s()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(s,i){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",s,i),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const s=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const i=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{s.skipReconnect||(this.emitReserved("reconnect_attempt",s.backoff.attempts),!s.skipReconnect&&s.open(d=>{d?(s._reconnecting=!1,s.reconnect(),this.emitReserved("reconnect_error",d)):s.onreconnect()}))},i);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const s=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",s)}}const Li={};function El(e,s){typeof e=="object"&&(s=e,e=void 0),s=s||{};const i=ky(e,s.path||"/socket.io"),l=i.source,d=i.id,f=i.path,h=Li[d]&&f in Li[d].nsps,x=s.forceNew||s["force new connection"]||s.multiplex===!1||h;let b;return x?b=new sd(l,s):(Li[d]||(Li[d]=new sd(l,s)),b=Li[d]),i.query&&!s.query&&(s.query=i.queryKey),b.socket(i.path,s)}Object.assign(El,{Manager:sd,Socket:Gm,io:El,connect:El});const Ko="";async function ce(e,{method:s="GET",token:i,body:l,headers:d={}}={}){const f=await fetch(`${Ko}${e}`,{method:s,cache:"no-store",headers:{"Content-Type":"application/json",...i?{Authorization:`Bearer ${i}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await f.json().catch(()=>({}));if(!f.ok){const x=new Error(h.error||`Falha na requisição (${f.status})`);throw x.status=f.status,x}return h}const Me={login(e,s){return ce("/api/auth/login",{method:"POST",body:{email:e,password:s}})},getMe(e){return ce("/api/auth/me",{token:e})},logout(e){return e?ce("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:s,newPassword:i}){return ce("/api/auth/change-password",{method:"POST",token:e,body:{current_password:s,new_password:i}})},getUsers(e){return ce("/api/users",{token:e})},createUser(e,{name:s,email:i,password:l,role:d}){return ce("/api/users",{method:"POST",token:e,body:{name:s,email:i,password:l,role:d}})},updateUser(e,s,i){return ce(`/api/users/${s}`,{method:"PUT",token:e,body:i})},deleteUser(e,s){return ce(`/api/users/${s}`,{method:"DELETE",token:e})},getAuditLogs(e,{category:s="ALL",q:i="",machineId:l=null,limit:d=100,offset:f=0}={}){const h=new URLSearchParams;s&&s!=="ALL"&&h.set("category",String(s)),i&&String(i).trim()&&h.set("q",String(i).trim()),l&&h.set("machine_id",String(l)),d&&h.set("limit",String(d)),f>0&&h.set("offset",String(f));const x=h.toString();return ce(`/api/audit-logs${x?`?${x}`:""}`,{token:e})},getInventoryChanges(e,{machineId:s,limit:i=120}={}){const l=new URLSearchParams;s&&l.set("machine_id",s),i&&l.set("limit",i);const d=l.toString();return ce(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},async downloadAgentInstaller(e){const s=await fetch(`${Ko}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const f=await s.json().catch(()=>({})),h=new Error(f.error||`Falha ao baixar instalador (${s.status})`);throw h.status=s.status,h}const i=await s.blob(),l=window.URL.createObjectURL(i),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,s,i=!0,l=""){return ce(`/api/machines/${s}/revoke`,{method:"POST",token:e,body:{revoked:i,reason:l}})},getUnits(e){return ce("/api/units",{token:e})},createUnit(e,s){return ce("/api/units",{method:"POST",token:e,body:s})},updateUnit(e,s,i){return ce(`/api/units/${s}`,{method:"PUT",token:e,body:i})},applyCorporateTemplate(e,s){return ce(`/api/units/${s}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,s,{floorLevel:i=null}={}){return ce(`/api/units/${s}/reorganize-layout`,{method:"POST",token:e,body:i?{floor_level:Number(i)}:{}})},deleteUnit(e,s,i={}){const l=new URLSearchParams;i.target_unit_id&&l.set("target_unit_id",i.target_unit_id),i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ce(`/api/units/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},createSector(e,s,i){return ce(`/api/units/${s}/sectors`,{method:"POST",token:e,body:i})},updateSector(e,s,i){return ce(`/api/sectors/${s}`,{method:"PUT",token:e,body:i})},deleteSector(e,s,i={}){const l=new URLSearchParams;i.target_sector_id&&l.set("target_sector_id",i.target_sector_id);const d=l.toString();return ce(`/api/sectors/${s}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:i})},getMachines(e,{unitId:s,status:i}={}){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("status",i);const d=l.toString();return ce(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,s){return ce(`/api/machines/${s}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,s){return ce(`/api/machines/${s}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,s){return ce(`/api/machines/${s}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return ce("/api/agent/version")},updateMachineAgent(e,s){return ce(`/api/machines/${s}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return ce("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:s,unitId:i,neighborhood:l,q:d,sort:f,limit:h}={}){const x=new URLSearchParams;s&&s!=="ALL"&&x.set("filter",s),i&&x.set("unit_id",String(i)),l&&x.set("neighborhood",l),d&&x.set("q",d),f&&x.set("sort",f),h&&x.set("limit",String(h));const b=x.toString();return ce(`/api/messages/inbox${b?`?${b}`:""}`,{token:e})},getMachineMessages(e,s){return ce(`/api/machines/${s}/messages`,{token:e})},sendMachineMessage(e,s,i){return ce(`/api/machines/${s}/messages`,{method:"POST",token:e,body:{message:i}})},ackMachineMessages(e,s){return ce(`/api/machines/${s}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,s,{unitId:i,sectorId:l}){return ce(`/api/machines/${s}/location`,{method:"POST",token:e,body:{unit_id:i,sector_id:l}})},getTaskCatalog(e){return ce("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,s,i){const l=new URLSearchParams;s&&l.set("unit_id",s),i&&l.set("machine_id",i);const d=l.toString()?`?${l.toString()}`:"";return ce(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:s,taskCode:i,parameters:l,reason:d}){return ce("/api/command",{method:"POST",token:e,body:{machine_id:s,task_code:i,parameters:l,reason:d}})},getAlerts(e){return ce("/api/alerts",{token:e})},getPolicyCatalog(e){return ce("/api/policies/catalog",{token:e})},createPolicyCategory(e,s){return ce("/api/policies/categories",{method:"POST",token:e,body:s})},updatePolicyCategory(e,s,i){return ce(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"PUT",token:e,body:i})},resetPolicyCategory(e,s){return ce(`/api/policies/categories/${encodeURIComponent(s)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,s){return ce(`/api/policies/categories/${encodeURIComponent(s)}`,{method:"DELETE",token:e})},getPolicies(e){return ce("/api/policies",{token:e})},createPolicy(e,s){return ce("/api/policies",{method:"POST",token:e,body:s})},updatePolicy(e,s,i){return ce(`/api/policies/${s}`,{method:"PUT",token:e,body:i})},deletePolicy(e,s){return ce(`/api/policies/${s}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,s){return ce(`/api/machines/${s}/effective-policy`,{token:e})},getRemoteConfig(e){return ce("/api/remote/config",{token:e})},updateRemoteConfig(e,s){return ce("/api/remote/config",{method:"PUT",token:e,body:s})},async downloadTechnicianSetupScript(e){const s=await fetch(`${Ko}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!s.ok){const h=await s.json().catch(()=>({})),x=new Error(h.error||`Falha ao baixar script (${s.status})`);throw x.status=s.status,x}const i=await s.text(),l=new Blob([i],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),f=document.createElement("a");return f.href=d,f.download="pulso-remote-setup.cmd",document.body.appendChild(f),f.click(),f.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:i.length}},getRemoteSessions(e,{machineId:s,limit:i=40}={}){const l=new URLSearchParams;s&&l.set("machine_id",String(s)),i&&l.set("limit",String(i));const d=l.toString();return ce(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,s){return ce(`/api/machines/${s}/remote-status`,{token:e})},startRemoteSession(e,s,{reason:i=""}={}){return ce(`/api/machines/${s}/remote-sessions`,{method:"POST",token:e,body:{reason:i}})},endRemoteSession(e,s){return ce(`/api/remote/sessions/${encodeURIComponent(s)}/end`,{method:"POST",token:e})},getRemoteRecordingStorage(e){return ce("/api/remote/recordings/storage",{token:e})},getRemoteSessionRecording(e,s){return ce(`/api/remote/sessions/${encodeURIComponent(s)}/recording`,{token:e})},async fetchRemoteRecordingFrameBlob(e,s,i){const l=await fetch(`${Ko}/api/remote/sessions/${encodeURIComponent(s)}/recording/frames/${Number(i)}`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!l.ok){const d=await l.json().catch(()=>({})),f=new Error(d.error||`Falha ao carregar quadro #${i} (${l.status})`);throw f.status=l.status,f}return l.blob()},async fetchRemoteRecordingVideoBlob(e,s){const i=await fetch(`${Ko}/api/remote/sessions/${encodeURIComponent(s)}/recording/video`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!i.ok){const l=await i.json().catch(()=>({})),d=new Error(l.error||`Falha ao carregar vídeo MP4 (${i.status})`);throw d.status=i.status,d}return i.blob()},verifyRemoteSessionRecording(e,s){return ce(`/api/remote/sessions/${encodeURIComponent(s)}/recording/verify`,{method:"POST",token:e})},auditRemoteRecordingExport(e,s,i="webm"){return ce(`/api/remote/sessions/${encodeURIComponent(s)}/recording/audit-export`,{method:"POST",token:e,body:{format:i}})},getNetworkDevices(e,{unitId:s,type:i,status:l,search:d}={}){const f=new URLSearchParams;s&&f.set("unitId",String(s)),i&&i!=="ALL"&&f.set("type",i),l&&l!=="ALL"&&f.set("status",l),d&&f.set("search",d);const h=f.toString()?`?${f.toString()}`:"";return ce(`/api/network/devices${h}`,{token:e})},getNetworkDeviceDetail(e,s,i=30){const l=i?`?days=${encodeURIComponent(String(i))}`:"";return ce(`/api/network/devices/${s}${l}`,{token:e})},getNetworkDevicePrintAudit(e,s,i=30){return ce(`/api/network/devices/${s}/print-audit?days=${encodeURIComponent(String(i))}`,{token:e})},createNetworkDevice(e,s){return ce("/api/network/devices",{method:"POST",token:e,body:s})},updateNetworkDevice(e,s,i){return ce(`/api/network/devices/${s}`,{method:"PATCH",token:e,body:i})},deleteNetworkDevice(e,s){return ce(`/api/network/devices/${s}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,s){return ce(`/api/network/devices/${s}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,s){return ce(`/api/network/units/${s}/probe`,{token:e})},updateUnitProbeSettings(e,s,i){return ce(`/api/network/units/${s}/probe`,{method:"PUT",token:e,body:i})},getDiscoveredNetworkDevices(e,s){return ce(`/api/network/units/${s}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,s,i={}){return ce(`/api/network/units/${s}/discover`,{method:"POST",token:e,body:i})},getNetworkAlerts(e,{unitId:s,deviceId:i,status:l,limit:d}={}){const f=new URLSearchParams;s&&f.set("unitId",String(s)),i&&f.set("deviceId",String(i)),l&&f.set("status",l),d&&f.set("limit",String(d));const h=f.toString()?`?${f.toString()}`:"";return ce(`/api/network/alerts${h}`,{token:e})},acknowledgeNetworkAlert(e,s){return ce(`/api/network/alerts/${s}/ack`,{method:"POST",token:e})},getEnergyOverview(e,{days:s=30,unitId:i=null,assetScope:l="ALL"}={}){const d=new URLSearchParams;return d.set("days",String(s)),i&&i!=="ALL"&&d.set("unit_id",String(i)),l&&d.set("asset_scope",String(l)),ce(`/api/energy/overview?${d.toString()}`,{token:e})},getMachineEnergyDetail(e,s,i=30){return ce(`/api/energy/machines/${s}?days=${Number(i)||30}`,{token:e})},getEnergySettings(e){return ce("/api/energy/settings",{token:e})},updateEnergySettings(e,s){return ce("/api/energy/settings",{method:"PUT",token:e,body:s})},updateUnitEnergySettings(e,s,i){return ce(`/api/energy/units/${s}/settings`,{method:"PUT",token:e,body:i})},updateMachineEnergyCalibration(e,s,i){return ce(`/api/energy/machines/${s}/calibration`,{method:"PUT",token:e,body:i})},updateMachineChassisType(e,s,i){return ce(`/api/machines/${s}/chassis`,{method:"PUT",token:e,body:{chassis_type:i}})},updateNetworkDeviceEnergyCalibration(e,s,i){return ce(`/api/energy/network-devices/${s}/calibration`,{method:"PUT",token:e,body:i})},getExecutiveReport(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:f=null}={}){const h=new URLSearchParams;return s&&h.set("preset",s),i&&h.set("start_date",i),l&&h.set("end_date",l),d&&d!=="ALL"&&h.set("unit_id",String(d)),f&&f!=="ALL"&&h.set("neighborhood",String(f)),ce(`/api/reports/executive?${h.toString()}`,{token:e})},async downloadExecutiveReportXlsx(e,{preset:s="30D",startDate:i=null,endDate:l=null,unitId:d=null,neighborhood:f=null,sections:h=["SLA","ENERGY","PRINTING","INVENTORY"]}={}){const x=new URLSearchParams;s&&x.set("preset",s),i&&x.set("start_date",i),l&&x.set("end_date",l),d&&d!=="ALL"&&x.set("unit_id",String(d)),f&&f!=="ALL"&&x.set("neighborhood",String(f)),Array.isArray(h)&&h.length>0&&x.set("sections",h.join(","));const b=await fetch(`${Ko}/api/reports/executive/xlsx?${x.toString()}`,{method:"GET",headers:{Authorization:`Bearer ${e}`}});if(!b.ok){let Z=`Falha ao gerar planilha Excel (${b.status})`;try{const re=await b.json();re!=null&&re.error&&(Z=re.error)}catch{}throw new Error(Z)}const D=await b.blob(),A=b.headers.get("Content-Disposition")||"",H=/filename="?([^"]+)"?/i.exec(A),z=H?H[1]:`pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0,10)}.xlsx`;return{blob:D,filename:z}},auditExecutiveReportExport(e,s){return ce("/api/reports/executive/audit-export",{method:"POST",token:e,body:s})},getPowerSchedules(e){return ce("/api/power/schedules",{token:e})},createPowerShutdownSchedule(e,s){return ce("/api/power/schedules",{method:"POST",token:e,body:s})},updatePowerShutdownSchedule(e,s,i){return ce(`/api/power/schedules/${s}`,{method:"PUT",token:e,body:i})},deletePowerShutdownSchedule(e,s){return ce(`/api/power/schedules/${s}`,{method:"DELETE",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:s,inventory:i,metrics:l}){return ce("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":s},body:{agent_version:"1.0.0",inventory:i,metrics:l}})}};function Ly(e,s={}){const l=El("/dashboard",{auth:{token:e},reconnection:!0});return s.onMachineUpdated&&l.on("machine:updated",s.onMachineUpdated),s.onMachineDeleted&&l.on("machine:deleted",s.onMachineDeleted),s.onAlertTriggered&&l.on("alert:triggered",s.onAlertTriggered),s.onTaskUpdated&&l.on("task:updated",s.onTaskUpdated),s.onAgentMessage&&l.on("agent:message",s.onAgentMessage),s.onAgentMessagesAck&&l.on("agent:messages_ack",s.onAgentMessagesAck),s.onAgentMessagesDelivered&&l.on("agent:messages_delivered",s.onAgentMessagesDelivered),s.onUnitsUpdated&&l.on("units:updated",s.onUnitsUpdated),s.onAuditCreated&&l.on("audit:created",s.onAuditCreated),s.onPoliciesUpdated&&l.on("policies:updated",s.onPoliciesUpdated),s.onPolicyMachineSynced&&l.on("policy:machine_synced",s.onPolicyMachineSynced),s.onRemoteConfigUpdated&&l.on("remote:config_updated",s.onRemoteConfigUpdated),s.onRemoteSessionUpdated&&l.on("remote:session_updated",s.onRemoteSessionUpdated),s.onRemoteMachineUpdated&&l.on("remote:machine_updated",s.onRemoteMachineUpdated),s.onNetworkDeviceUpdated&&l.on("network:device_updated",s.onNetworkDeviceUpdated),s.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",s.onNetworkDiscoveryCompleted),s.onNetworkAlert&&l.on("network:alert",s.onNetworkAlert),s.onNetworkProbeUpdated&&l.on("network:probe_updated",s.onNetworkProbeUpdated),s.onNetworkPrintUpdated&&l.on("network:print_updated",s.onNetworkPrintUpdated),s.onEnergyUpdated&&l.on("energy:updated",s.onEnergyUpdated),s.onPowerSchedulesUpdated&&l.on("power:schedules_updated",s.onPowerSchedulesUpdated),s.onConnect&&l.on("connect",s.onConnect),s.onDisconnect&&l.on("disconnect",s.onDisconnect),l}function Ie({size:e=15,strokeWidth:s=1.65,children:i,...l}){return r.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:s,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:i})}function Al({size:e=24}){return r.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[r.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),r.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Eu(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M12 5v14M5 12h14"})})}function _l(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function Tl(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M8 6V4h8v2"}),r.jsx("path",{d:"M19 6l-1 14H6L5 6"}),r.jsx("path",{d:"M10 11v6M14 11v6"})]})}function ns(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function Cl(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M6 9l6 6 6-6"})})}function Ed(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M15 18l-6-6 6-6"})})}function od(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M9 18l6-6-6-6"})})}function hh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),r.jsx("path",{d:"M3 3v5h5"})]})}function mh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3v12"}),r.jsx("path",{d:"M7 10l5 5 5-5"}),r.jsx("path",{d:"M5 20h14"})]})}function id(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 16V7"}),r.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),r.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function gh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("path",{d:"M16 17l5-5-5-5"}),r.jsx("path",{d:"M21 12H9"})]})}function qm(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"11",cy:"11",r:"7"}),r.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function Oy(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"7"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function Rs(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M6 9V3h12v6"}),r.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),r.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function Pl(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),r.jsx("path",{d:"M3 3v5h5"}),r.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),r.jsx("path",{d:"M21 21v-5h-5"})]})}function Jo(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function Fy(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M4 17l6-6-6-6"}),r.jsx("path",{d:"M12 19h8"})]})}function Dy(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M22 2L11 13"}),r.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function ao(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),r.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function By(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),r.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),r.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function Hy(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),r.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function Uy(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M9 4v16"})]})}function Km(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Ym(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),r.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),r.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),r.jsx("path",{d:"M2 2l20 20"})]})}function _d(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),r.jsx("path",{d:"M9 12l2 2 4-4"})]})}function ra(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]})}function Yo(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),r.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function tr(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})}function Ml(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function no(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function Cs(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 2v10"}),r.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function Cd(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M22 12H2"}),r.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),r.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),r.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Qm(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),r.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),r.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function Wy(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Xm(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),r.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function As(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M12 7v5l3 2"})]})}function _u(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),r.jsx("path",{d:"M9 4v14M15 6v14"})]})}function Cu(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),r.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),r.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function xh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function yh(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Yv(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"9",cy:"7",r:"4"}),r.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),r.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function Vy(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),r.jsx("path",{d:"M21 2l-9.6 9.6"}),r.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function Gy(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Qv(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),r.jsx("path",{d:"M9 21v-4h6v4"}),r.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function qy(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),r.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function bh(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function Ky(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"9"}),r.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Oi(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),r.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Xv(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),r.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Jv(e){return r.jsx(Ie,{...e,children:r.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Zv(e){return r.jsxs(Ie,{...e,children:[r.jsx("circle",{cx:"12",cy:"12",r:"4"}),r.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function ew(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function vh(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),r.jsx("path",{d:"M2 20h20"}),r.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),r.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Yy(e){return r.jsxs(Ie,{...e,children:[r.jsx("path",{d:"M18 6L7 17l-5-5"}),r.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function tw(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function nw(e){return r.jsxs(Ie,{...e,children:[r.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),r.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function rw(e){return r.jsxs(Ie,{...e,children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),r.jsx("path",{d:"M15 4v16"})]})}function wh(e){return r.jsx(Ie,{...e,children:r.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"})})}const Qy=la`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,Xy=N.div`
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
`,Jy=N.section`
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
`,Zy=N.header`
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
`,e1=N.div`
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
`,t1=N.div`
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
`,n1=N.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,r1=N.div`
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
`,s1=N.svg`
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
    animation: ${Qy} 3.2s linear infinite;
  }
`,o1=N.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,$u=N.div`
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
`,i1=N.div`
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
`,a1=N.main`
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
`,l1=N.header`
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
`,c1=N.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,u1=N.div`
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
`,d1=N.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Sh=N.div`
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
`,p1=N.button`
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
`,f1=N.div`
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
`;const h1=N.footer`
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
`;function m1({onAuthenticated:e,sessionNotice:s=""}){const[i,l]=v.useState(""),[d,f]=v.useState(""),[h,x]=v.useState(!1),[b,D]=v.useState(!1),[A,H]=v.useState(""),[z,Z]=v.useState("checking"),re=!1;v.useEffect(()=>{let U=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(I=>I.ok?I.json():Promise.reject(new Error("HTTP"))).then(I=>{U&&Z((I==null?void 0:I.status)==="ok"?"ok":"down")}).catch(()=>{U&&Z("down")}),()=>{U=!1,E.abort()}},[]);async function oe(U){U.preventDefault(),H("");const E=i.trim();if(!E||!d){H("Informe seu e-mail e senha para continuar.");return}D(!0);try{await e(E,d)}catch(I){H((I==null?void 0:I.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{D(!1)}}const F=z==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:z==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return r.jsxs(Xy,{children:[r.jsxs(Jy,{"aria-label":"Visão geral do Pulso RMM",children:[r.jsxs(Zy,{children:[r.jsxs("div",{className:"brand-left",children:[r.jsx(Al,{size:28}),r.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),r.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),r.jsxs(e1,{children:[r.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",r.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),r.jsxs(t1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[r.jsxs("div",{className:"topo-head",children:[r.jsx("span",{children:"Arquitetura de comunicação autenticada"}),r.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),r.jsxs(n1,{children:[r.jsxs(r1,{children:[r.jsx("span",{className:"hub-icon",children:r.jsx(_d,{size:17})}),r.jsx("div",{className:"hub-title",children:"Central TI"}),r.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),r.jsxs(s1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),r.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),r.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),r.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),r.jsxs(o1,{children:[r.jsxs($u,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ra,{size:14})}),r.jsx("span",{children:"Recepção"})]}),r.jsx("span",{className:"ep-tag",children:"REC"})]}),r.jsxs($u,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ra,{size:14})}),r.jsx("span",{children:"Consultórios"})]}),r.jsx("span",{className:"ep-tag",children:"CONS"})]}),r.jsxs($u,{children:[r.jsxs("span",{className:"ep-left",children:[r.jsx("span",{className:"ep-icon",children:r.jsx(ra,{size:14})}),r.jsx("span",{children:"Farmácia"})]}),r.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),r.jsxs(i1,{children:[r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Telemetria contínua"}),r.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Manutenção homologada"}),r.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),r.jsxs("div",{className:"pillar",children:[r.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),r.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),r.jsxs(a1,{"aria-label":"Autenticação do painel Pulso RMM",children:[r.jsxs(l1,{children:[r.jsx(Al,{size:28}),r.jsxs("div",{children:[r.jsx("div",{className:"m-title",children:"Pulso RMM"}),r.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),r.jsxs(c1,{children:[r.jsxs(u1,{children:[r.jsx("h2",{children:"Entrar no painel"}),r.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(A||s)&&r.jsxs(f1,{role:"alert",children:[r.jsx("span",{className:"err-icon",children:r.jsx(ao,{size:16})}),r.jsx("span",{children:A||s})]}),r.jsxs(d1,{onSubmit:oe,noValidate:!0,children:[r.jsxs(Sh,{children:[r.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),r.jsx("div",{className:"input-box",children:r.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:i,onChange:U=>l(U.target.value),disabled:b,required:!0})})]}),r.jsxs(Sh,{$hasToggle:!0,children:[r.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),r.jsxs("div",{className:"input-box",children:[r.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:U=>f(U.target.value),disabled:b,required:!0}),r.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>x(U=>!U),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:b,children:h?r.jsx(Ym,{size:17}):r.jsx(Km,{size:17})})]})]}),r.jsx(p1,{type:"submit",disabled:b,children:b?"Validando credenciais...":"Entrar no painel"})]}),re]}),r.jsxs(h1,{children:[r.jsxs("div",{className:"health-row",children:[r.jsx("span",{className:"health-dot",style:{background:F.color}}),r.jsx("span",{children:F.label})]}),r.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const jh=86400,g1=180,x1=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],wt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},sw="#2563EB",Zi="#0F766E",ow="#475569",Jm={DESKTOP:"Desktop",LAPTOP:"Notebook",MINI_PC:"Mini PC",ALL_IN_ONE:"All-in-One",SERVER:"Servidor",UNKNOWN:"Desktop"},y1=[{value:"DESKTOP",label:"Desktop"},{value:"LAPTOP",label:"Notebook"},{value:"MINI_PC",label:"Mini PC"},{value:"ALL_IN_ONE",label:"All-in-One"},{value:"SERVER",label:"Servidor"}];function Zm(e={}){const s=String((e==null?void 0:e.inferred_chassis)||(e==null?void 0:e.chassis_type)||"").trim().toUpperCase().replace(/[\s-]+/g,"_");if(s&&s!=="UNKNOWN"&&Jm[s])return s;if(Number(e==null?void 0:e.battery_present)===1||(e==null?void 0:e.battery_present)===!0)return"LAPTOP";const i=`${(e==null?void 0:e.manufacturer)||""} ${(e==null?void 0:e.model)||""} ${(e==null?void 0:e.cpu_model)||""}`.toLowerCase();return/\b(poweredge|proliant|thinksystem|primergy|server|xeon)\b/.test(i)?"SERVER":/\b(all[- ]?in[- ]?one|aio|optiplex\s*\d{3,4}\s*aio|proone|thinkcentre\s*neo\s*\d+a)\b/.test(i)?"ALL_IN_ONE":/\b(micro|tiny|mini\b|mff|dm\b|nuc|elitedesk\s*\d+\s*mini|prodesk\s*\d+\s*mini|optiplex\s*\d+\s*micro|thinkcentre\s*m\d+q)\b/.test(i)?"MINI_PC":/\b(latitude|thinkpad|ideapad|inspiron\s*1[34567]|vostro\s*3[45]|probook|elitebook|pavilion\s*1|book|notebook|laptop|vivobook|zenbook|aspire\s*[357]|galaxy\s*book)\b/.test(i)||/\bi[3579]-\d{4,5}[upy]\b|\bryzen\s*[3579]\s*\d{4}[uh]\b/i.test(String((e==null?void 0:e.cpu_model)||""))?"LAPTOP":"DESKTOP"}function kh(e){const s=typeof e=="string"?String(e).trim().toUpperCase().replace(/[\s-]+/g,"_"):Zm(e);return Jm[s]||"Desktop"}function Iu(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return"<1M";const i=Math.floor(s/60);if(i<60)return`${i}M`;const l=Math.floor(i/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function iw(e,s=14){const i=String(e||"ESTAÇÃO").trim();if(i.length<=s)return i;const l=i.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],f=Math.max(5,s-d.length-1);return`${i.slice(0,f)}…${d}`}return`${i.slice(0,s-1)}…`}function eg(e,s=Date.now()){const i=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=i==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,f=Number.isFinite(d),h=l&&f?Math.max(0,Math.floor((s-d)/1e3)):null,x=!!(l&&f&&h>=jh),b=vd(e==null?void 0:e.agent_version,"2.3.0"),D=e==null?void 0:e.idle_seconds,A=!l&&!b&&D!==null&&D!==void 0&&Number.isFinite(Number(D)),H=A?Math.max(0,Math.floor(Number(D))):null,z=!!(A&&H>=g1),Z=!!(A&&H>=jh),re=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),oe=x?"OFFLINE_24H":i,F=wt[oe]||wt.NORMAL;let U="ONLINE",E="ONLINE";if(i==="CRITICAL")U="CRÍTICO",E="CRÍTICO";else if(i==="WARNING")U="ATENÇÃO",E="ATENÇÃO";else if(l)if(f){const ue=Iu(h);U=`OFFLINE · ${ue}`,E=x?`OFF · ${ue}`:`OFFLINE · ${ue}`}else U="OFFLINE",E="OFFLINE";else z&&(U="ONLINE · OCIOSO",E="OCIOSO");let I=15;return i==="CRITICAL"?I=90:x?I=72:i==="WARNING"?I=58:l?I=34:z&&(I=24),re>0&&(I+=50+Math.min(20,re*4)),{rawHealth:i,visualKey:oe,visual:F,isOnline:!l,isOffline:l,isOffline24h:x,hasValidLastSeen:f,offlineSeconds:h,offlineDurationShort:l&&f?Iu(h):null,hasReliableIdle:A,idleSeconds:H,idleDurationShort:A&&H>=60?Iu(H):null,isOnlineIdle:z,isIdle24h:Z,pendingMessages:re,statusLabel:U,compactStatusLabel:E,priority:I}}function b1(e,s="ALL",i=Date.now()){if(!s||s==="ALL")return!0;const l=eg(e,i);switch(s){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function v1(e=[],s=Date.now()){const i={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=eg(l,s);i.total+=1,d.isOnline&&(i.online+=1),d.rawHealth==="NORMAL"?i.normal+=1:d.rawHealth==="WARNING"?i.warning+=1:d.rawHealth==="CRITICAL"?i.critical+=1:d.rawHealth==="OFFLINE"&&(i.offline+=1),d.isOffline24h&&(i.offline24h+=1),d.hasReliableIdle&&(i.supportsIdleCount+=1),d.isOnlineIdle&&(i.idle+=1),d.pendingMessages>0&&(i.withMessages+=1,i.totalPendingMessages+=d.pendingMessages)}return i}const Nh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],w1={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:Jo},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Qm},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:Cd},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:Wy},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:Rs},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Xm},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:Pl},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:id},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:Rs},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:Cs}};function Fi(e){const s=w1[e==null?void 0:e.code];return s||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:ge((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:ge((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:Fy}}const S1=la`
  from { opacity: 0; }
  to { opacity: 1; }
`,j1=la`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,$d=la`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,k1={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function Eh(e){const s=String(e||"2.3.0").trim(),i=s.match(/(\d+\.\d+(?:\.\d+)?)/);return i?`v${i[1]}`:`v${s}`}function al(e,s=80,i=92){return e>=i?pe.colors.status.CRITICAL:e>=s?pe.colors.status.WARNING:pe.colors.textPrimary}function ll(e,s=80,i=92,l=pe.colors.brandPrimary){return e>=i?pe.colors.status.CRITICAL:e>=s?pe.colors.status.WARNING:l}const _h=N.aside`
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
`,Ch=N.header`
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
`,N1=N.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,E1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,$h=N.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,Ih=N.span`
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
`,_1=N.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,Xr=N.button`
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
`,Rh=N.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;

  @media (max-height: 700px) {
    font-size: 1.06rem;
  }
`,Ah=N.div`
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
`,C1=N.button`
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
`,Ru=N.button`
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
`,Au=N.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,T1=N.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,cl=N.div`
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
`,Jr=N.div`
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
`,Tu=N.button`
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
`,Th=N.div`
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
`,Ph=N.div`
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
`,Mh=N.button`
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
      animation: ${$d} 1.1s ease-in-out infinite;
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
    animation: ${({$pulsing:e})=>e?$d:"none"} 1.2s ease-in-out infinite;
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
`,Di=N.div`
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
  animation: ${S1} 160ms ease-out;
`,Bi=N.div`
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
  animation: ${j1} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Hi=N.div`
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
`,Ui=N.div`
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
`,Pu=N.li`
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
    animation: ${({$state:e})=>e==="active"?$d:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:s})=>e==="error"?s.colors.status.CRITICAL:e==="pending"?s.colors.textMuted:s.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Mu=N.div`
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
`,zh=N.div`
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
`,Do=N.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:s})=>e==="danger"?s.colors.status.CRITICAL:e==="ok"||e==="brand"?s.colors.brandPrimary:s.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,Bo=N.div`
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
`,pn=N.button`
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
`;function Wi(e,s=!0){const i=Math.max(0,Math.floor(Number(e||0)));if(i<60)return`${i}s`;const l=Math.floor(i/60),d=i%60;if(l<60)return s&&d>0?`${l}m ${d}s`:`${l} min`;const f=Math.floor(l/60),h=l%60;if(f<24)return h>0?`${f}h ${h}m`:`${f}h`;const x=Math.floor(f/24),b=f%24;return b>0?`${x}d ${b}h`:`${x} dia(s)`}function sb(e){const s=ge(e||"").trim();if(!s)return{structured:!1,items:[],message:""};const i=s.split("|").map(f=>f.trim()).filter(Boolean),l=[];let d=i.length>=2;for(const f of i){const h=f.indexOf(":");h>0&&h<36&&h<f.length-1?l.push({label:f.slice(0,h).trim(),value:f.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:s}:{structured:!1,items:[],message:s}}function Lh(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:pe.colors.status.CRITICAL,bg:pe.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:pe.colors.status.CRITICAL,bg:pe.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:pe.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:pe.colors.status.WARNING,bg:pe.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:pe.colors.status.NORMAL,bg:pe.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function ob({telemetryHistory:e=[]}){const s=Array.isArray(e)&&e.length>=2,{cpuPath:i,cpuAreaPath:l,ramPath:d,lastCpuPt:f}=v.useMemo(()=>{if(!s)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=e.slice(0,14).reverse(),x=400,b=36,D=(x-6)/Math.max(1,h.length-1),A=F=>h.map((U,E)=>{const I=Math.min(100,Math.max(0,Number(U[F]||0)));return{x:Number((E*D+2).toFixed(1)),y:Number((b-I/100*(b-8)-4).toFixed(1))}}),H=A("cpu_usage_pct"),z=A("ram_usage_pct"),Z=F=>F.map((U,E)=>`${E===0?"M":"L"}${U.x},${U.y}`).join(" "),re=Z(H),oe=`${re} L${H[H.length-1].x},${b} L${H[0].x},${b} Z`;return{cpuPath:re,cpuAreaPath:oe,ramPath:Z(z),lastCpuPt:H[H.length-1]}},[s,e]);return r.jsxs(P1,{children:[r.jsxs("div",{className:"spark-head",children:[r.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),r.jsxs("div",{className:"spark-legend",children:[r.jsxs("span",{children:[r.jsx("i",{style:{background:pe.colors.brandPrimary}})," CPU"]}),r.jsxs("span",{children:[r.jsx("i",{style:{background:pe.colors.status.OFFLINE}})," RAM"]})]})]}),s?r.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),r.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),r.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),r.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),r.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),r.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),r.jsx("path",{d:i,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),f&&r.jsx("circle",{cx:f.x,cy:f.y,r:"3",fill:"#2D6A4F"})]}):r.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function ul(e){const s=String(e||"").replace(/\s+/g,"");return s?/^\d{9}$/.test(s)?`${s.slice(0,3)} ${s.slice(3,6)} ${s.slice(6)}`:s:"—"}function ib({token:e=null,diagnostics:s,units:i=[],chatMessages:l=[],taskCatalog:d=[],currentUser:f,requestedTab:h=null,policySyncNonce:x=0,remoteSyncNonce:b=0,energySyncNonce:D=0,onManageMachinePolicies:A=null,onOpenRemoteSettings:H=null,onDispatchTask:z,onLoadPrinters:Z,onRefreshTelemetryNow:re,onUpdateMachineAgent:oe,onSendMessage:F,onAckMessages:U=null,onUpdateLocation:E,onDeleteMachine:I,onFocusCamera:ue,onClose:K=null}){var Ae,jt,ls,Or,kr,cn,Nr,zn,Er,cs,_r;const[de,se]=v.useState(null),[ae,g]=v.useState(null),[he,$e]=v.useState(null),[we,W]=v.useState(""),[ne,Te]=v.useState(null),[Pe,ke]=v.useState(!1),[$,B]=v.useState({idle:"",active:""}),[Y,w]=v.useState(!1),[O,Ne]=v.useState(!1),[V,be]=v.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[me,fe]=v.useState(!1),[xe,Re]=v.useState(""),[P,Xe]=v.useState(!1),[Ze,We]=v.useState(null),[He,ct]=v.useState(null),[Qt,En]=v.useState(null),[on,an]=v.useState("ALL"),[et,Lt]=v.useState(!1),[nt,Xt]=v.useState("DIAG"),[Wt,hn]=v.useState(!1),[Et,_n]=v.useState(null),[Jt,Zt]=v.useState(Date.now()),[Ve,gt]=v.useState(null),[Un,Cn]=v.useState({open:!1,task:null}),[Wn,Vt]=v.useState(!1),$n=v.useRef(null),In=v.useRef(null),wr=v.useRef(0),Rn=v.useRef(0);function G(){Rn.current=wr.current,ct(null)}v.useEffect(()=>{const _=setInterval(()=>Zt(Date.now()),1e3);return()=>clearInterval(_)},[]);const Fe=((Ae=s==null?void 0:s.machine)==null?void 0:Ae.id)||null;v.useEffect(()=>{if(!e||!Fe){g(null);return}let _=!1;return Me.getMachineEffectivePolicy(e,Fe).then(q=>{_||g(q||null)}).catch(()=>{_||g(null)}),()=>{_=!0}},[e,Fe,x]),v.useEffect(()=>{if(!e||!Fe){Te(null),ke(!1);return}let _=!1;return Me.getMachineEnergyDetail(e,Fe,30).then(q=>{var ye,Se;_||(Te(q||null),B({idle:((ye=q==null?void 0:q.calibration)==null?void 0:ye.custom_idle_watts)!=null?String(q.calibration.custom_idle_watts):"",active:((Se=q==null?void 0:q.calibration)==null?void 0:Se.custom_active_watts)!=null?String(q.calibration.custom_active_watts):""}))}).catch(()=>{_||Te(null)}),()=>{_=!0}},[e,Fe,D]),v.useEffect(()=>{if(!e||!Fe){$e(null),W("");return}let _=!1;return W(""),Me.getMachineRemoteStatus(e,Fe).then(q=>{_||($e(q||null),W(""),q&&!q.active_session&&be(ye=>ye.open&&ye.step==="ACTIVE"&&!ye.busy?(We({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):ye))}).catch(q=>{_||($e(null),W((q==null?void 0:q.message)||"Não foi possível consultar o status do acesso remoto."))}),()=>{_=!0}},[e,Fe,b]),v.useEffect(()=>{be({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[Fe]);async function yt(){if(!(!e||!Fe))try{const _=await Me.getMachineRemoteStatus(e,Fe);$e(_||null),W("")}catch(_){W((_==null?void 0:_.message)||"Não foi possível consultar o status do acesso remoto.")}}async function co(_){var q,ye;if(_&&_.preventDefault&&_.preventDefault(),!(!e||!Fe)){be(Se=>({...Se,busy:!0,error:""}));try{const Se=await Me.startRemoteSession(e,Fe,{reason:V.reason.trim()});if(be(qe=>({...qe,open:!0,step:"ACTIVE",busy:!1,error:"",session:Se.session||null,connection:Se.connection||null,showPassword:!1,copiedPass:!1})),yt(),(q=Se==null?void 0:Se.connection)!=null&&q.launch_uri&&typeof window<"u"&&!((ye=window.navigator)!=null&&ye.webdriver))try{const qe=document.createElement("iframe");qe.style.display="none",qe.src=Se.connection.launch_uri,document.body.appendChild(qe),setTimeout(()=>{try{qe.remove()}catch{}},2500)}catch{}}catch(Se){be(qe=>({...qe,busy:!1,error:Se.message}))}}}async function ss(_){if(!(!e||!_)){be(q=>({...q,ending:!0,error:""}));try{await Me.endRemoteSession(e,_),$e(q=>q&&{...q,active_session:null}),be({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),We({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),yt()}catch(q){be(ye=>({...ye,ending:!1,error:q.message}))}}}v.useEffect(()=>()=>{In.current&&clearTimeout(In.current)},[]);const sr=!!(He||Ve!=null&&Ve.open||Un.open||Wn||V.open);v.useEffect(()=>{if(!sr)return;function _(q){q.key==="Escape"&&(He?G():V.open?be(ye=>({...ye,open:!1})):Ve!=null&&Ve.open?gt(null):Un.open?Cn({open:!1,task:null}):Wn&&Vt(!1))}return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)},[sr,He,Ve==null?void 0:Ve.open,Un.open,Wn]),v.useEffect(()=>{nt==="CHAT"&&$n.current&&($n.current.scrollTop=$n.current.scrollHeight)},[l.length,nt]);const st=((jt=s==null?void 0:s.machine)==null?void 0:jt.id)||null,An=Math.max(0,Number(((ls=s==null?void 0:s.machine)==null?void 0:ls.pending_messages_count)||0)),or=v.useRef("");v.useEffect(()=>{hn(!1),En(null),or.current=""},[st]),v.useEffect(()=>{if(nt!=="CHAT"||et||!st||An<=0||!U||(f==null?void 0:f.role)==="VIEWER")return;const _=`${st}:${An}:${l.length}`;or.current!==_&&(or.current=_,U(st))},[nt,et,st,An,l.length,U,f==null?void 0:f.role]),v.useEffect(()=>{h!=null&&h.tab&&["DIAG","ACTIONS","CHAT"].includes(h.tab)&&(Xt(h.tab),Lt(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const lt=((Or=s==null?void 0:s.tasks)==null?void 0:Or[0])||null;v.useEffect(()=>{if(!(!lt||!He)&&(He.taskId===lt.task_id||He.taskCode===lt.task_code&&He.status==="RUNNING")&&lt.output_summary){const _={...He,taskId:lt.task_id,status:lt.status||"COMPLETED",summary:ge(lt.output_summary),timestamp:new Date(lt.completed_at||lt.issued_at||Date.now()).toLocaleTimeString("pt-BR")};ct(_),En(_),We({type:"ok",text:`${He.title}: ${ge(lt.output_summary)}`})}},[lt==null?void 0:lt.task_id,lt==null?void 0:lt.status,lt==null?void 0:lt.output_summary]);function Tn(_,q){var Se;const ye=String(q||"").trim();ye&&((Se=navigator==null?void 0:navigator.clipboard)!=null&&Se.writeText&&navigator.clipboard.writeText(ye).catch(()=>{}),_n(_),In.current&&clearTimeout(In.current),In.current=setTimeout(()=>_n(null),1800))}const te=(s==null?void 0:s.machine)||null;if(!te)return r.jsx(_h,{$collapsed:et,"aria-label":"Painel de diagnóstico da estação",children:r.jsxs(Ch,{style:{borderBottom:"none"},children:[r.jsx($h,{children:"Aguardando agentes"}),r.jsx(Rh,{children:"Nenhuma estação selecionada"}),r.jsx(Ah,{children:r.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:Mr=[],telemetry:Pn=[],telemetryHistory:zr=[]}=s,Vn=Pn.length>0?Pn:zr,St=Vn[0]||null,Gn=Number(te.cpu_usage_pct)>0?Number(te.cpu_usage_pct):Number((St==null?void 0:St.cpu_usage_pct)||0),Mn=Number(te.ram_usage_pct)>0?Number(te.ram_usage_pct):Number((St==null?void 0:St.ram_usage_pct)||0),Sr=Number(te.disk_usage_pct)>0?Number(te.disk_usage_pct):Number((St==null?void 0:St.disk_usage_pct)||0),Gt=Number(te.temperature_c)>0?Number(te.temperature_c):Number((St==null?void 0:St.temperature_c)||0),mn=pe.colors.status[te.health_status]||pe.colors.status.NORMAL,qn=pe.colors.statusBg[te.health_status]||"rgba(30, 36, 32, 0.06)",os=Math.max(0,Number(te.idle_seconds||0)),Ts=te.health_status==="OFFLINE",is=te.last_seen_at?Math.max(0,Math.floor((Jt-new Date(te.last_seen_at).getTime())/1e3)):0,as=te.last_seen_at?Math.max(0,Math.floor((Jt-new Date(te.last_seen_at).getTime())/1e3)):0,Lr=!Ts&&os>0?os+Math.min(as,3):os,jr=vd(te.agent_version,"2.3.0"),Ps=Wi(te.uptime_seconds||0,!1),gn=Ts?is>=86400?{badge:"Inativo >24h",alertIcon:!0,color:pe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${Wi(is)}`}:{badge:"Offline",alertIcon:!1,color:pe.colors.status.OFFLINE,bg:pe.colors.bgSurfaceSubtle,headline:`Desligado há ${Wi(is)}`}:Lr>=86400?{badge:"Inativo >24h",alertIcon:!0,color:pe.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${Wi(Lr)}`}:jr?{badge:Eh(te.agent_version||"2.2.0"),alertIcon:!1,color:pe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:Lr<180?{badge:`Ligado ${Ps}`,alertIcon:!1,color:pe.colors.status.NORMAL,bg:pe.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${Ps}`,alertIcon:!1,color:pe.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${Wi(Lr)}`};async function at(){fe(!0),We(null);try{const _=await re(te.id);We({type:"ok",text:_.message||"Telemetria atualizada em tempo real."})}catch(_){We({type:"err",text:`Falha na coleta: ${_.message}`})}finally{fe(!1)}}async function ii(_){if(_.preventDefault(),!(!xe.trim()||!F)){Xe(!0);try{await F(te.id,xe.trim()),We({type:"ok",text:`Mensagem enviada para ${te.hostname}.`}),Re("")}catch(q){We({type:"err",text:`Falha ao enviar mensagem: ${q.message}`})}finally{Xe(!1)}}}async function ir(_){const q=_.target.value;if(!q||!E)return;const[ye,Se]=q.split(":").map(Number);if(!(!ye||!Se))try{await E(te.id,{unitId:ye,sectorId:Se}),hn(!1),We({type:"ok",text:"Localização da estação atualizada."})}catch(qe){We({type:"err",text:`Erro ao mover estação: ${qe.message}`})}}async function Kn(_){if(_.code==="INSTALL_APPROVED_PRINTER"){uo(_);return}if(_.code==="REBOOT_WORKSTATION"){Cn({open:!0,task:_});return}await ar(_)}async function ar(_,q={}){var Ot,pt;const Se=Fi(_).label||ge(_.title),qe=++wr.current,Ue=Ye=>{En(Ye),Rn.current!==qe&&ct(Ye)};se(_.code),We({type:"busy",text:`Executando "${Se}" em ${te.hostname}...`});const Be={taskId:null,taskCode:_.code,title:Se,status:"RUNNING",summary:`Enviando "${Se}" para o Agente Windows (${te.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:q};ct(Be),En(Be);try{if(_.code==="SYNC_TELEMETRY_NOW"&&re){const _t=await re(te.id),xn=`Estação: ${te.hostname} | IPv4: ${te.ip_address} | CPU: ${Gn.toFixed(1)}% | RAM: ${Mn.toFixed(1)}% | Disco: ${Sr.toFixed(1)}% | Temperatura: ${Gt>0?`${Gt.toFixed(1)}°C`:"N/D"}`;We({type:"ok",text:_t.message||xn}),Ue({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:_.code,title:Se,status:"COMPLETED",summary:xn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:q});return}if(_.code==="UPDATE_AGENT"&&oe){const xn=(await oe(te.id)).message||"Atualização OTA silenciosa despachada para o computador.";We({type:"ok",text:`${Se}: ${xn}`}),Ue({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:_.code,title:Se,status:"COMPLETED",summary:xn,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:q});return}const Ye=await z({machineId:te.id,taskCode:_.code,parameters:q}),qt=((Ot=Ye==null?void 0:Ye.task)==null?void 0:Ot.status)||"DISPATCHED",Ft=qt==="DISPATCHED"||qt==="PENDING";We({type:Ft?"busy":qt==="FAILED"?"err":"ok",text:Ft?`Ordem enfileirada para ${te.hostname} (aguardando execução real do agente).`:`Retorno de ${te.hostname}: ${ge(((pt=Ye==null?void 0:Ye.task)==null?void 0:pt.output_summary)||qt)}`}),Ye!=null&&Ye.task&&Ue({taskId:Ye.task.task_id,taskCode:Ye.task.task_code,title:Se,status:qt,summary:ge(Ye.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ye.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:q})}catch(Ye){We({type:"err",text:`Falha: ${Ye.message}`}),Ue({taskId:null,taskCode:_.code,title:Se,status:"FAILED",summary:`Erro ao despachar comando: ${Ye.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:_,paramsRef:q})}finally{se(null)}}async function uo(_){gt({open:!0,task:_,loading:!0,printers:[],selectedId:null,error:null});try{const q=Z?await Z(te.unit_id,te.id):[];gt(ye=>{var Se;return ye&&{...ye,loading:!1,printers:q,selectedId:((Se=q[0])==null?void 0:Se.id)??null,error:q.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(q){const ye=String((q==null?void 0:q.message)||""),Se=/Rota n[ãa]o encontrada|404/i.test(ye);gt(qe=>qe&&{...qe,loading:!1,error:Se?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${ye}`})}}async function ot(){if(!Ve)return;const _=Ve.printers.find(ye=>ye.id===Ve.selectedId);if(!_)return;const q=Ve.task;gt(null),await ar(q,{printer_ip:_.ip_address,printer_name:_.name})}async function $t(){const _=Un.task;Cn({open:!1,task:null}),_&&await ar(_)}const ln=i.length>0&&!!E&&(f==null?void 0:f.role)!=="VIEWER";return r.jsxs(r.Fragment,{children:[r.jsxs(_h,{$collapsed:et,"aria-label":"Painel inspetor do computador",children:[r.jsxs(Ch,{children:[r.jsxs(N1,{children:[r.jsxs(E1,{children:[r.jsxs($h,{children:["#",te.id," · ",Eh(te.agent_version)]}),r.jsxs(Ih,{$color:mn,$bgColor:qn,children:[r.jsx("span",{className:"dot"}),k1[te.health_status]||te.health_status]})]}),r.jsxs(_1,{children:[r.jsx(Xr,{type:"button",onClick:ue,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:r.jsx(Oy,{size:15})}),r.jsx(Xr,{type:"button","data-desktop-only-tool":"true",onClick:()=>Lt(_=>!_),title:et?"Expandir painel":"Recolher painel","aria-label":et?"Expandir painel":"Recolher painel",children:et?r.jsx(Ed,{size:15}):r.jsx(od,{size:15})}),I&&(f==null?void 0:f.role)!=="VIEWER"&&r.jsx(Xr,{type:"button",$danger:!0,onClick:()=>Vt(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:r.jsx(Tl,{size:15})}),K&&r.jsx(Xr,{type:"button","data-drawer-close":"true",onClick:K,title:"Fechar painel inspetor","aria-label":"Fechar painel inspetor",children:r.jsx(ns,{size:16})})]})]}),r.jsxs("div",{children:[r.jsx(Rh,{children:ge(te.hostname)}),r.jsxs(Ah,{children:[r.jsxs("span",{className:"loc-text",title:`${ge(te.unit_name)} · ${ge(te.sector_name)}`,children:[ge(te.unit_name)," · ",ge(te.sector_name)]}),ln&&!et&&r.jsxs(C1,{type:"button",$open:Wt,onClick:()=>hn(_=>!_),"aria-expanded":Wt,title:"Mover estação para outra unidade ou setor",children:[r.jsx(Ml,{size:11}),r.jsx("span",{children:Wt?"Fechar":"Mover"})]})]})]}),Wt&&ln&&!et&&r.jsx($1,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${te.unit_id}:${te.sector_id}`,onChange:ir,children:i.map(_=>(_.sectors||[]).map(q=>r.jsxs("option",{value:`${_.id}:${q.id}`,children:[ge(_.name)," — ",ge(q.name)]},`${_.id}:${q.id}`)))}),r.jsxs(I1,{$bg:gn.bg,$color:gn.color,children:[r.jsxs("span",{className:"act-left",children:[r.jsx("span",{className:"act-dot"}),r.jsx("span",{className:"act-headline",children:gn.headline})]}),r.jsxs("span",{className:"act-right",children:[gn.alertIcon&&r.jsx(ao,{size:12}),r.jsx("span",{children:gn.badge})]})]})]}),!et&&r.jsxs(R1,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[r.jsx(Ru,{type:"button",role:"tab","aria-selected":nt==="DIAG",$active:nt==="DIAG",onClick:()=>Xt("DIAG"),children:r.jsx("span",{children:"Visão geral"})}),r.jsxs(Ru,{type:"button",role:"tab","aria-selected":nt==="ACTIONS",$active:nt==="ACTIONS",onClick:()=>Xt("ACTIONS"),children:[r.jsx("span",{children:"Ações"}),r.jsx("span",{className:"tab-count",children:d.length})]}),F&&r.jsxs(Ru,{type:"button",role:"tab","aria-selected":nt==="CHAT",$active:nt==="CHAT",$highlight:An>0,"data-drawer-chat-tab":"true",onClick:()=>Xt("CHAT"),children:[r.jsx("span",{children:"Chat"}),An>0&&r.jsx("span",{className:"tab-count","data-drawer-chat-badge":"true",children:An})]})]}),r.jsxs(A1,{ref:nt==="CHAT"?$n:null,children:[(et||nt==="DIAG")&&r.jsxs(r.Fragment,{children:[r.jsxs(T1,{children:[r.jsxs(cl,{$tone:al(Gn,80,92),children:[r.jsx("span",{className:"m-lbl",children:"CPU"}),r.jsxs("span",{className:"m-val",children:[Gn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Gn)}%`,background:ll(Gn,80,92)}})})]}),r.jsxs(cl,{$tone:al(Mn,80,92),children:[r.jsx("span",{className:"m-lbl",children:"RAM"}),r.jsxs("span",{className:"m-val",children:[Mn.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Mn)}%`,background:ll(Mn,80,92,pe.colors.brandPrimaryLight)}})})]}),r.jsxs(cl,{$tone:al(Sr,82,92),children:[r.jsx("span",{className:"m-lbl",children:"Disco"}),r.jsxs("span",{className:"m-val",children:[Sr.toFixed(0),"%"]}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Math.min(100,Sr)}%`,background:ll(Sr,82,92,pe.colors.status.OFFLINE)}})})]}),r.jsxs(cl,{$tone:Gt>0?al(Gt,75,85):pe.colors.textMuted,children:[r.jsx("span",{className:"m-lbl",children:"Temp."}),r.jsx("span",{className:"m-val",children:Gt>0?`${Gt.toFixed(0)}°C`:"N/D"}),r.jsx("div",{className:"m-track",children:r.jsx("i",{style:{width:`${Gt>0?Math.min(100,Gt/95*100):0}%`,background:ll(Gt,75,85,pe.colors.brandPrimaryLight)}})})]})]}),Ts&&r.jsxs(z1,{children:[r.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",te.last_seen_at?new Date(te.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!et&&r.jsxs(r.Fragment,{children:[r.jsx(ob,{telemetryHistory:Vn}),r.jsxs(M1,{children:[r.jsxs(Jr,{children:[r.jsx("dt",{children:"Endereço IP"}),r.jsx("dd",{className:"mono",children:r.jsxs(Tu,{type:"button",$copied:Et==="ip",onClick:()=>Tn("ip",te.ip_address),title:"Copiar endereço IPv4",children:[r.jsx("span",{children:te.ip_address||"0.0.0.0"}),r.jsx("span",{className:"copy-ico",children:Et==="ip"?r.jsx(tr,{size:13}):r.jsx(Yo,{size:12})})]})})]}),r.jsxs(Jr,{children:[r.jsx("dt",{children:"Endereço MAC"}),r.jsx("dd",{className:"mono",children:te.mac_address?r.jsxs(Tu,{type:"button",$copied:Et==="mac",onClick:()=>Tn("mac",te.mac_address),title:"Copiar endereço MAC",children:[r.jsx("span",{children:te.mac_address}),r.jsx("span",{className:"copy-ico",children:Et==="mac"?r.jsx(tr,{size:13}):r.jsx(Yo,{size:12})})]}):r.jsx("span",{style:{color:pe.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Jr,{children:[r.jsx("dt",{children:"Spooler de impressão"}),r.jsxs("dd",{style:{color:te.spooler_running?pe.colors.status.NORMAL:pe.colors.status.CRITICAL},children:[r.jsx(Rs,{size:13}),r.jsx("span",{children:te.spooler_running?"Ativo":"Parado"})]})]}),r.jsxs(Jr,{children:[r.jsx("dt",{children:"Equipamento"}),r.jsxs("dd",{children:[ge(te.manufacturer||"N/D")," ",ge(te.model||"")]})]}),r.jsxs(Jr,{children:[r.jsx("dt",{children:"Serial"}),r.jsx("dd",{className:"mono",children:te.serial_number?r.jsxs(Tu,{type:"button",$copied:Et==="serial",onClick:()=>Tn("serial",te.serial_number),title:`Copiar serial (confiança ${te.identity_confidence||"LOW"})`,children:[r.jsx("span",{children:te.serial_number}),r.jsx("span",{style:{color:pe.colors.textMuted,fontSize:"0.68rem"},children:te.identity_confidence||"LOW"}),r.jsx("span",{className:"copy-ico",children:Et==="serial"?r.jsx(tr,{size:13}):r.jsx(Yo,{size:12})})]}):r.jsx("span",{style:{color:pe.colors.textMuted},children:"Não informado"})})]}),r.jsxs(Jr,{children:[r.jsx("dt",{children:"Tipo"}),r.jsx("dd",{children:(f==null?void 0:f.role)==="ADMIN_N2"?r.jsx("select",{"data-drawer-chassis-select":"true",disabled:O,value:Zm(te),onChange:async _=>{const q=_.target.value;if(!(!e||!Fe)){Ne(!0);try{await Me.updateMachineChassisType(e,Fe,q),We({type:"ok",text:`Tipo atualizado para ${kh(q)} (mapa 3D e energia sincronizados).`})}catch(ye){We({type:"err",text:ye.message})}finally{Ne(!1)}}},style:{height:26,padding:"0 8px",borderRadius:5,border:`1px solid ${pe.colors.borderStrong}`,background:pe.colors.bgSurface,color:pe.colors.textPrimary,fontSize:"0.75rem",fontWeight:600,cursor:"pointer"},children:y1.map(_=>r.jsx("option",{value:_.value,children:_.label},_.value))}):r.jsx("span",{children:kh(te)})})]}),r.jsxs(Jr,{children:[r.jsx("dt",{children:"Processador"}),r.jsx("dd",{children:ge(te.cpu_model||te.processor||"Não informado")})]}),r.jsxs(Jr,{children:[r.jsx("dt",{children:"Memória e disco"}),r.jsxs("dd",{className:"mono",children:[(Number(te.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",te.disk_total_gb||0," GB ",te.disk_type||"N/D"]})]}),r.jsxs(Jr,{children:[r.jsx("dt",{children:"Sistema"}),r.jsx("dd",{children:ge(te.os_version||"Windows")})]})]}),ne&&(()=>{var Ot,pt,Ye,qt;const _=ne.live_estimate||{},q=ne.installed_projection||{},ye=ne.period_summary||{},Se=ne.hardware_profile||{},qe=(f==null?void 0:f.role)==="ADMIN_N2",Ue=Se.power_plan==="HIGH_PERFORMANCE"?"Alto Desempenho":Se.power_plan==="POWER_SAVER"?"Economia":Se.power_plan==="BALANCED"?"Equilibrado":"Padrão";async function Be(Ft=!1){if(!(!e||!Fe)){w(!0);try{const _t=await Me.updateMachineEnergyCalibration(e,Fe,Ft?{custom_idle_watts:null,custom_active_watts:null}:{custom_idle_watts:$.idle!==""?Number($.idle):null,custom_active_watts:$.active!==""?Number($.active):null});_t!=null&&_t.detail&&Te(_t.detail),ke(!1),We({type:"ok",text:Ft?"Calibração manual removida — cálculo automático por hardware restaurado.":"Potência (W) calibrada com sucesso para esta estação."})}catch(_t){We({type:"err",text:_t.message})}finally{w(!1)}}}return r.jsxs(Th,{"data-machine-energy-card":"true",style:{marginTop:10},children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[r.jsx(Cs,{size:13}),r.jsx("span",{children:"Consumo de energia"})]}),r.jsx("span",{className:"ps-pill",style:{background:_.total_watts>0?"rgba(45,106,79,0.12)":"rgba(100,116,139,0.12)",color:_.total_watts>0?"#166534":"#475569",fontFamily:"monospace"},children:_.total_watts>0?`${Math.round(_.total_watts)} W agora`:"0 W (offline)"})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:6},children:[r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Real (30d)"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem"},children:["R$ ",Number(ye.cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ye.kwh||0).toFixed(2).replace(".",",")," kWh"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Projeção/mês"}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:"#166534"},children:["R$ ",Number(q.cost_per_month_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:["R$ ",Number(q.cost_per_day_brl||0).toFixed(2).replace(".",","),"/dia"]})]}),r.jsxs("div",{style:{background:"#fff",border:"1px solid rgba(30,36,32,0.08)",borderRadius:6,padding:"6px 7px"},children:[r.jsx("div",{style:{fontSize:"0.62rem",color:"#64748B",fontWeight:600},children:"Fora exped."}),r.jsxs("div",{style:{fontFamily:"monospace",fontWeight:700,fontSize:"0.78rem",color:ye.after_hours_cost_brl>0?"#B45309":"#334155"},children:["R$ ",Number(ye.after_hours_cost_brl||0).toFixed(2).replace(".",",")]}),r.jsxs("div",{style:{fontSize:"0.62rem",color:"#64748B"},children:[Number(ye.after_hours_hours||0).toFixed(1).replace(".",","),"h"]})]})]}),r.jsxs("div",{className:"ps-counts",children:["CPU ",Math.round(((Ot=_.breakdown)==null?void 0:Ot.cpu_watts)||0),"W · Plataforma"," ",Math.round((((pt=_.breakdown)==null?void 0:pt.platform_watts)||0)+(((Ye=_.breakdown)==null?void 0:Ye.psu_loss_watts)||0)),"W · Monitor"," ",Math.round(((qt=_.breakdown)==null?void 0:qt.monitors_watts)||0),"W · Plano: ",r.jsx("strong",{children:Ue})]}),Array.isArray(_.warnings)&&_.warnings.length>0&&r.jsx("div",{className:"ps-event",children:_.warnings[0]}),Pe&&qe?r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,background:"#fff",padding:8,borderRadius:6,border:"1px solid rgba(30,36,32,0.1)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Ocioso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 45",value:$.idle,onChange:Ft=>B(_t=>({..._t,idle:Ft.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]}),r.jsxs("label",{style:{fontSize:"0.66rem",color:"#475569",display:"flex",flexDirection:"column",gap:2},children:["Em uso (W)",r.jsx("input",{type:"number",min:"1",max:"2500",step:"0.5",placeholder:"Ex.: 85",value:$.active,onChange:Ft=>B(_t=>({..._t,active:Ft.target.value})),style:{height:28,padding:"0 6px",border:"1px solid #CBD5E1",borderRadius:5,fontSize:"0.74rem"}})]})]}),r.jsxs("div",{style:{display:"flex",gap:6,justifyContent:"flex-end"},children:[r.jsx("button",{type:"button",className:"ps-link",disabled:Y,onClick:()=>Be(!0),children:"Restaurar auto"}),r.jsx("button",{type:"button",className:"ps-link",disabled:Y,onClick:()=>ke(!1),children:"Cancelar"}),r.jsx("button",{type:"button",className:"ps-link",disabled:Y,style:{background:"#2D6A4F",color:"#fff",borderColor:"#2D6A4F"},onClick:()=>Be(!1),children:Y?"Salvando...":"Salvar"})]})]}):r.jsxs("div",{className:"ps-foot",children:[r.jsxs("span",{children:[ne.city_name||"Ipojuca - PE"," · R$ ",Number(ne.effective_tariff_brl||1.125).toFixed(3).replace(".",","),"/kWh"]}),qe&&r.jsx("button",{type:"button",className:"ps-link",onClick:()=>ke(!0),children:"Calibrar (W)"})]})]})})()]})]}),!et&&nt==="ACTIONS"&&(()=>{var _t,xn,Fr,yn,bn,It;const _=Nh.map(it=>({...it,items:d.filter(kt=>Fi(kt).group===it.id)})).filter(it=>it.items.length>0&&(on==="ALL"||on===it.id)),q=((_t=ae==null?void 0:ae.sync)==null?void 0:_t.status)||"NONE",ye=q==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:q==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:q==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Se=((xn=ae==null?void 0:ae.blocked_domains)==null?void 0:xn.length)||0,qe=((Fr=ae==null?void 0:ae.blocked_apps)==null?void 0:Fr.length)||0,Ue=((yn=ae==null?void 0:ae.allowed_domains)==null?void 0:yn.length)||0,Be=(f==null?void 0:f.role)==="ADMIN_N2"&&!!A,Ot=(f==null?void 0:f.role)==="ADMIN_N2"||(f==null?void 0:f.role)==="TECH_N1",pt=(he==null?void 0:he.active_session)||null,Ye=!!(he!=null&&he.can_connect),qt=!!(he!=null&&he.config_enabled),Ft=pt?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:qt?he!=null&&he.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Ye?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return r.jsxs(r.Fragment,{children:[!he&&we&&r.jsxs(Ph,{$active:!1,"data-machine-remote-card":"error",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Oi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill",style:{background:"rgba(200,30,30,0.12)",color:"#B91C1C"},children:"Indisponível"})]}),r.jsx("div",{className:"ra-error",children:we}),r.jsx("div",{className:"ra-actions",children:r.jsx("button",{type:"button",className:"ra-sec-btn",onClick:()=>yt(),children:"Tentar novamente"})})]}),he&&r.jsxs(Ph,{$active:!!pt,"data-machine-remote-card":"true",children:[r.jsxs("div",{className:"ra-top",children:[r.jsxs("span",{className:"ra-title",children:[r.jsx(Oi,{size:13}),r.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),r.jsx("span",{className:"ra-pill","data-machine-remote-state":pt?"ACTIVE":qt?Ye?"READY":he.last_error?"ERROR":"PENDING":"DISABLED",style:{background:Ft.bg,color:Ft.color},children:Ft.label})]}),r.jsx("div",{className:"ra-meta",children:Ye?r.jsxs(r.Fragment,{children:[r.jsxs("span",{children:["ID:"," ",r.jsx("span",{className:"ra-id",children:ul(he.rustdesk_id)}),he.rustdesk_version?` · v${he.rustdesk_version}`:""]}),r.jsx("span",{children:"Cofre AES-256-GCM"})]}):qt?r.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):r.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),he.last_error&&r.jsx("div",{className:"ra-error",children:ge(he.last_error)}),pt&&r.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",r.jsx("strong",{children:ge(pt.user_name||"TI")}),pt.reason?` · ${ge(pt.reason)}`:""]}),r.jsx("div",{className:"ra-actions",children:Ot?r.jsxs(r.Fragment,{children:[Ye?r.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>be({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[r.jsx(Oi,{size:13}),r.jsx("span",{children:"Acesso Remoto"})]}):H&&r.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:pe.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>H(),children:"Configurar Acesso Remoto"}),pt&&r.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:V.ending,onClick:()=>ss(pt.session_uuid),children:[r.jsx(Cs,{size:12}),r.jsx("span",{children:V.ending?"Encerrando...":"Encerrar sessão"})]})]}):r.jsx("span",{style:{fontSize:"0.69rem",color:pe.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),ae&&r.jsxs(Th,{"data-machine-policy-card":"true",children:[r.jsxs("div",{className:"ps-top",children:[r.jsxs("span",{className:"ps-title",children:[Se+qe>0?r.jsx(Gy,{size:13}):r.jsx(_d,{size:13}),r.jsx("span",{children:"Bloqueios nesta estação"})]}),r.jsx("span",{className:"ps-pill","data-machine-policy-sync":q,style:{background:ye.bg,color:ye.color},children:ye.label})]}),r.jsx("div",{className:"ps-counts",children:Se+qe>0?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:Se})," ",Se===1?"site bloqueado":"sites bloqueados"," ·"," ",r.jsx("strong",{children:qe})," ",qe===1?"programa bloqueado":"programas bloqueados",Ue>0?` · ${Ue} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),q==="ERROR"&&((bn=ae.sync)==null?void 0:bn.last_error)&&r.jsx("div",{className:"ps-error",children:ge(ae.sync.last_error)}),((It=ae.sync)==null?void 0:It.last_blocked_event)&&r.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",ge(ae.sync.last_blocked_event)]}),r.jsxs("div",{className:"ps-foot",children:[r.jsx("span",{children:(ae.matched_policies||[]).length>0?`Regras: ${ae.matched_policies.map(it=>ge(it.name)).slice(0,2).join(", ")}${ae.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),Be&&r.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>A(te),children:"Gerenciar bloqueios"})]})]}),r.jsxs(B1,{children:[r.jsx("span",{children:"Catálogo homologado"}),r.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),r.jsxs(H1,{role:"group","aria-label":"Filtrar ações por categoria",children:[r.jsxs(Mh,{type:"button",$active:on==="ALL",onClick:()=>an("ALL"),children:["Todas (",d.length,")"]}),Nh.map(it=>r.jsx(Mh,{type:"button",$active:on===it.id,onClick:()=>an(it.id),children:it.id==="SYSTEM"?"Sistema":it.label},it.id))]}),_.map(it=>r.jsxs(U1,{children:[r.jsxs(W1,{children:[r.jsx("span",{children:it.label}),r.jsx("span",{className:"grp-count",children:it.items.length})]}),r.jsx(V1,{children:it.items.map(kt=>{const Ln=kt.permittedForCurrentUser,po=de===kt.code,us=Fi(kt),Dr=us.Icon,Ms=kt.riskLevel==="MEDIUM"||kt.riskLevel==="HIGH";return r.jsxs(G1,{type:"button",$risk:kt.riskLevel,disabled:!Ln||po,onClick:()=>Kn(kt),title:ge(kt.description),children:[r.jsx("span",{className:"act-ico",children:r.jsx(Dr,{size:15})}),r.jsxs("span",{className:"act-copy",children:[r.jsx("span",{className:"act-title",children:us.label}),r.jsx("span",{className:"act-sub",children:us.subtitle})]}),r.jsx("span",{className:"act-trail",children:Ln?po?r.jsxs("span",{className:"act-busy",children:[r.jsx("i",{}),"Enviando"]}):r.jsxs(r.Fragment,{children:[Ms&&r.jsx("span",{className:"act-risk-pill",children:V0[kt.riskLevel]||kt.riskLevel}),r.jsx("span",{className:"act-chev",children:r.jsx(od,{size:14})})]}):r.jsx("span",{className:"act-locked",children:"Restrito"})})]},kt.code)})})]},it.id))]})})(),!et&&nt==="CHAT"&&F&&r.jsx(K1,{children:l.length===0?r.jsxs(Y1,{children:[r.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(_=>{const q=_.direction==="SERVER_TO_CLIENT",ye=_.created_at?new Date(_.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return r.jsx(Q1,{$fromTi:q,children:r.jsxs(X1,{$fromTi:q,children:[r.jsxs("div",{className:"cb-head",children:[r.jsx("span",{className:"cb-sender",children:ge(_.sender)}),ye&&r.jsx("span",{className:"cb-time",children:ye})]}),r.jsx("div",{children:ge(_.message)}),q&&r.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(_.delivered_to_agent)?r.jsxs(r.Fragment,{children:[r.jsx(Yy,{size:11}),r.jsx("span",{children:"Entregue no PC"})]}):r.jsxs(r.Fragment,{children:[r.jsx(As,{size:10}),r.jsx("span",{children:"Na fila do agente"})]})})]})},_.id)})})]}),!et&&nt==="DIAG"&&r.jsx(Au,{children:r.jsxs(L1,{type:"button",onClick:at,disabled:me,children:[r.jsx(Pl,{size:14}),r.jsx("span",{children:me?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!et&&nt==="ACTIONS"&&(()=>{const _=Mr[0]||null,q=Qt||(_?{taskId:_.task_id,taskCode:_.task_code,title:Fi({code:_.task_code,title:_.task_code}).label,status:_.status||"COMPLETED",summary:ge(_.output_summary||"Execução registrada no histórico."),timestamp:new Date(_.completed_at||_.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(qe=>qe.code===_.task_code)||null}:null),ye=q?Lh(q.status):null,Se=q&&(q.status==="RUNNING"||q.status==="DISPATCHED"||q.status==="PENDING");return r.jsx(Au,{children:r.jsxs(q1,{$tone:ye?ye.color:pe.colors.textMuted,$pulsing:!!Se,children:[r.jsxs("div",{className:"le-left",children:[r.jsx("span",{className:"le-dot"}),r.jsxs("div",{className:"le-text",children:[r.jsx("span",{className:"le-title",children:q?`Última ação: ${q.title}`:"Pronto para executar ações"}),r.jsx("span",{className:"le-meta",children:q?`${ye.label} · ${q.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),q&&r.jsx("button",{type:"button",className:"le-btn",onClick:()=>ct(q),children:"Ver retorno"})]})})})(),!et&&nt==="CHAT"&&F&&r.jsx(Au,{children:(f==null?void 0:f.role)!=="VIEWER"?r.jsxs(J1,{onSubmit:ii,children:[r.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:xe,onChange:_=>Re(_.target.value)}),r.jsxs("button",{type:"submit",disabled:P||!xe.trim(),children:[r.jsx(Dy,{size:13}),r.jsx("span",{children:"Enviar"})]})]}):r.jsx("div",{style:{fontSize:"0.74rem",color:pe.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(Ve==null?void 0:Ve.open)&&r.jsx(Di,{onClick:()=>gt(null),children:r.jsxs(Bi,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[r.jsxs(Hi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Ui,{$tone:"brand",children:r.jsx(Rs,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Instalar impressora homologada"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ge(te.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:te.ip_address})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Xr,{type:"button",onClick:()=>gt(null),"aria-label":"Fechar",children:r.jsx(ns,{size:15})})})]}),Ve.loading&&r.jsxs(zh,{$tone:"warning",children:[r.jsx("span",{className:"on-ico",children:r.jsx(As,{size:15})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),r.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),Ve.error&&r.jsx(Do,{$tone:"danger",children:Ve.error}),!Ve.loading&&Ve.printers.length>0&&r.jsx(nb,{children:Ve.printers.map(_=>{const q=_.id===Ve.selectedId;return r.jsxs(rb,{$selected:q,$source:_.source,children:[r.jsx("input",{type:"radio",name:"approved_printer",checked:q,onChange:()=>gt(ye=>ye&&{...ye,selectedId:_.id})}),r.jsxs("span",{className:"pr-left",children:[r.jsx("span",{className:"pr-ico",children:r.jsx(Rs,{size:15})}),r.jsxs("span",{className:"pr-info",children:[r.jsxs("span",{className:"pr-name",children:[r.jsx("span",{children:_.name}),r.jsx("span",{className:"pr-tag",children:_.source==="NETWORK"?"Rede":_.source==="INSTALLED"?"Instalada":"Homologada"})]}),r.jsxs("span",{className:"pr-ip",children:[_.ip_address,_.model?` · ${_.model}`:""]})]})]}),r.jsx("span",{className:"pr-check",children:q&&r.jsx(tr,{size:11,strokeWidth:2.4})})]},_.id)})}),r.jsxs(Bo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Risco Alto · Admin N2"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(pn,{type:"button",onClick:()=>gt(null),children:"Cancelar"}),r.jsx(pn,{type:"button",$variant:"primary",disabled:!Ve.selectedId,onClick:ot,children:"Instalar impressora"})]})]})]})}),Un.open&&r.jsx(Di,{onClick:()=>Cn({open:!1,task:null}),children:r.jsxs(Bi,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[r.jsxs(Hi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Ui,{$tone:"danger",children:r.jsx(Cs,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Reiniciar estação de trabalho"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação de alto impacto"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Requer confirmação"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Xr,{type:"button",onClick:()=>Cn({open:!1,task:null}),"aria-label":"Fechar",children:r.jsx(ns,{size:15})})})]}),r.jsxs(Mu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ge(te.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:te.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Aviso na tela"}),r.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),r.jsx(Do,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),r.jsxs(Bo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(pn,{type:"button",onClick:()=>Cn({open:!1,task:null}),children:"Cancelar"}),r.jsxs(pn,{type:"button",$variant:"danger",onClick:$t,children:[r.jsx(Cs,{size:13}),r.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),He&&(()=>{const q=Fi({code:He.taskCode,title:He.title}).Icon,ye=Lh(He.status),Se=sb(He.summary),qe=He.status==="RUNNING"||He.status==="DISPATCHED"||He.status==="PENDING",Ue=He.status==="FAILED"||He.status==="EXPIRED",Be=Ue?"error":qe?"active":"done",Ot=Ue?"error":qe?"pending":"done";return r.jsx(Di,{onClick:G,children:r.jsxs(Bi,{onClick:pt=>pt.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${He.title}`,children:[r.jsxs(Hi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Ui,{$tone:ye.tone==="danger"?"danger":ye.tone==="warning"?"warning":"brand",children:r.jsx(q,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:He.title}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ge(te.hostname)}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:te.ip_address}),r.jsx("span",{children:"·"}),r.jsx("span",{className:"m-mono",children:He.timestamp})]})]})]}),r.jsxs("div",{className:"mh-right",children:[r.jsxs(Ih,{$color:ye.color,$bgColor:ye.bg,children:[r.jsx("span",{className:"dot"}),ye.label]}),r.jsx(Xr,{type:"button",onClick:G,"aria-label":"Fechar",children:r.jsx(ns,{size:15})})]})]}),r.jsxs(Z1,{"aria-label":"Etapas da execução remota",children:[r.jsxs(Pu,{$state:"done",children:[r.jsx("span",{className:"st-mark",children:r.jsx(tr,{size:10,strokeWidth:2.5})}),r.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),r.jsxs(Pu,{$state:Be,children:[r.jsx("span",{className:"st-mark",children:Be==="done"?r.jsx(tr,{size:10,strokeWidth:2.5}):Be==="error"?"!":"2"}),r.jsx("span",{className:"st-lbl",children:Be==="active"?"Na fila do agente":"Enviada ao agente"})]}),r.jsxs(Pu,{$state:Ot,children:[r.jsx("span",{className:"st-mark",children:Ot==="done"?r.jsx(tr,{size:10,strokeWidth:2.5}):Ot==="error"?"!":"3"}),r.jsx("span",{className:"st-lbl",children:Ot==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Se.structured?r.jsx(eb,{children:Se.items.map((pt,Ye)=>r.jsxs(tb,{children:[r.jsx("dt",{children:pt.label}),r.jsx("dd",{children:pt.value})]},Ye))}):r.jsxs(zh,{$tone:ye.tone==="danger"?"danger":ye.tone==="warning"?"warning":"brand",children:[r.jsx("span",{className:"on-ico",children:Ue?r.jsx(ao,{size:16}):qe?r.jsx(As,{size:16}):r.jsx(tr,{size:16})}),r.jsxs("span",{className:"on-body",children:[r.jsx("span",{className:"on-lead",children:ye.lead}),r.jsx("span",{className:"on-msg",children:Se.message})]})]}),r.jsxs(Bo,{children:[r.jsx("div",{className:"mf-left",children:r.jsxs(pn,{type:"button",$variant:"ghost",$copied:Et==="report",onClick:()=>Tn("report",Se.message),title:"Copiar saída completa da tarefa",children:[Et==="report"?r.jsx(tr,{size:13}):r.jsx(Yo,{size:13}),r.jsx("span",{children:Et==="report"?"Copiado":"Copiar resultado"})]})}),r.jsxs("div",{className:"mf-right",children:[He.taskRef&&!qe&&r.jsxs(pn,{type:"button",onClick:()=>ar(He.taskRef,He.paramsRef||{}),children:[r.jsx(Pl,{size:13}),r.jsx("span",{children:"Executar novamente"})]}),r.jsx(pn,{type:"button",$variant:"primary",onClick:G,children:"Fechar"})]})]})]})})})(),Wn&&r.jsx(Di,{onClick:()=>Vt(!1),children:r.jsxs(Bi,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[r.jsxs(Hi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Ui,{$tone:"danger",children:r.jsx(Tl,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:"Remover equipamento do painel"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:"Ação permanente"}),r.jsx("span",{children:"·"}),r.jsx("span",{children:"Registrada na auditoria"})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Xr,{type:"button",onClick:()=>Vt(!1),"aria-label":"Fechar",children:r.jsx(ns,{size:15})})})]}),r.jsxs(Mu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ge(te.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Endereço IP"}),r.jsx("span",{className:"ts-v",children:te.ip_address||"0.0.0.0"})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Setor"}),r.jsx("span",{className:"ts-v",children:ge(te.sector_name||"N/D")})]})]}),r.jsx(Do,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),r.jsxs(Bo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Esc para cancelar"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(pn,{type:"button",onClick:()=>Vt(!1),children:"Cancelar"}),r.jsx(pn,{type:"button",$variant:"danger",onClick:async()=>{Vt(!1),I&&await I(te.id)},children:"Confirmar remoção"})]})]})]})}),V.open&&r.jsx(Di,{onClick:()=>!V.busy&&!V.ending&&be(_=>({..._,open:!1})),children:r.jsxs(Bi,{onClick:_=>_.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[r.jsxs(Hi,{children:[r.jsxs("div",{className:"mh-left",children:[r.jsx(Ui,{$tone:"brand",children:r.jsx(Oi,{size:18})}),r.jsxs("div",{className:"mh-copy",children:[r.jsx("h3",{children:V.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),r.jsxs("div",{className:"m-sub",children:[r.jsx("span",{children:ge(te.hostname)}),r.jsx("span",{children:"·"}),r.jsxs("span",{className:"m-mono",children:["ID ",ul(((kr=V.connection)==null?void 0:kr.rustdesk_id)||(he==null?void 0:he.rustdesk_id))]})]})]})]}),r.jsx("div",{className:"mh-right",children:r.jsx(Xr,{type:"button",onClick:()=>be(_=>({..._,open:!1})),"aria-label":"Fechar",children:r.jsx(ns,{size:15})})})]}),V.error&&r.jsx(Do,{$tone:"danger",children:V.error}),V.step==="CONFIRM"?r.jsxs("form",{onSubmit:co,style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsxs(Mu,{children:[r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Estação"}),r.jsx("span",{className:"ts-v",children:ge(te.hostname)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"RustDesk ID"}),r.jsx("span",{className:"ts-v",children:ul(he==null?void 0:he.rustdesk_id)})]}),r.jsxs("div",{className:"ts-cell",children:[r.jsx("span",{className:"ts-k",children:"Servidor"}),r.jsx("span",{className:"ts-v",children:(he==null?void 0:he.server_host)||"Self-Hosted"})]})]}),r.jsxs(O1,{children:[r.jsx("label",{htmlFor:"remote-session-reason",children:"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),r.jsx("input",{id:"remote-session-reason",type:"text",maxLength:255,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:V.reason,onChange:_=>be(q=>({...q,reason:_.target.value}))})]}),r.jsx(Do,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),r.jsxs(Bo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(pn,{type:"button",disabled:V.busy,onClick:()=>be(_=>({..._,open:!1})),children:"Cancelar"}),r.jsx(pn,{type:"submit",$variant:"primary",disabled:V.busy,"data-remote-confirm-connect":"true",children:V.busy?"Abrindo sessão...":"Conectar agora"})]})]})]}):r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[r.jsx(Do,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),r.jsxs(D1,{children:[r.jsxs("a",{className:"ra-launch-primary",href:((cn=V.connection)==null?void 0:cn.launch_uri)||"#","data-remote-launch-uri":((Nr=V.connection)==null?void 0:Nr.launch_uri)||"",children:[r.jsx(Oi,{size:14}),r.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),r.jsx("a",{className:"ra-launch-secondary",href:((zn=V.connection)==null?void 0:zn.fallback_uri)||"#",children:r.jsx("span",{children:"Abrir rustdesk://"})})]}),r.jsxs(F1,{children:[r.jsxs("div",{className:"rc-row",children:[r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"ID da estação"}),r.jsx("div",{className:"rc-v",children:ul((Er=V.connection)==null?void 0:Er.rustdesk_id)})]}),r.jsxs("div",{children:[r.jsx("div",{className:"rc-k",children:"Servidor institucional"}),r.jsx("div",{className:"rc-v",children:((cs=V.connection)==null?void 0:cs.server_host)||"—"})]})]}),r.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"rc-k",children:[r.jsx(Vy,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),r.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:V.showPassword?((_r=V.connection)==null?void 0:_r.session_password)||"—":"••••••••••••••••••••"})]}),r.jsxs("div",{className:"rc-btns",children:[r.jsxs(pn,{type:"button",onClick:()=>be(_=>({..._,showPassword:!_.showPassword})),children:[V.showPassword?r.jsx(Ym,{size:13}):r.jsx(Km,{size:13}),r.jsx("span",{children:V.showPassword?"Ocultar":"Mostrar"})]}),r.jsxs(pn,{type:"button",$copied:V.copiedPass,onClick:()=>{var _,q;(_=V.connection)!=null&&_.session_password&&((q=navigator.clipboard)==null||q.writeText(V.connection.session_password).catch(()=>{}),be(ye=>({...ye,copiedPass:!0})),setTimeout(()=>be(ye=>({...ye,copiedPass:!1})),1800))},children:[V.copiedPass?r.jsx(tr,{size:13}):r.jsx(Yo,{size:13}),r.jsx("span",{children:V.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),r.jsxs(Bo,{children:[r.jsx("div",{className:"mf-left",children:r.jsx("span",{style:{fontSize:"0.71rem",color:pe.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),r.jsxs("div",{className:"mf-right",children:[r.jsx(pn,{type:"button",disabled:V.ending,onClick:()=>be(_=>({..._,open:!1})),children:"Manter aberta"}),r.jsxs(pn,{type:"button",$variant:"danger",disabled:V.ending,"data-remote-end-session":"true",onClick:()=>{var _;return ss((_=V.session)==null?void 0:_.session_uuid)},children:[r.jsx(Cs,{size:13}),r.jsx("span",{children:V.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const Oh={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},Fh={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},Dh={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function ab(e,s=15){switch(e){case"PRINTER":return r.jsx(Rs,{size:s});case"SWITCH":return r.jsx(Cd,{size:s});case"ROUTER":case"ACCESS_POINT":return r.jsx(Qm,{size:s});case"UPS":return r.jsx(Cs,{size:s});default:return r.jsx(Jo,{size:s})}}function lb(e){if(e==null||Number.isNaN(Number(e)))return"—";const s=Math.max(0,Math.floor(Number(e))),i=Math.floor(s/86400),l=Math.floor(s%86400/3600),d=Math.floor(s%3600/60);return i>0?`${i}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const cb=N.div`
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
`,Bh=N.span`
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
`,Zr=N.section`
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
`,Hh=N.div`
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
`,es=N.button`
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
`,dl=N.div`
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
`,Uh=N.div`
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
`;function Nb({token:e,deviceId:s,currentUser:i,syncNonce:l=0,onClose:d,onEditDevice:f,onDeletedDevice:h,onUpdatedDevice:x,onOpenUnitInMap:b,onOpenProbeMachine:D}){var V,be,me,fe,xe,Re;const[A,H]=v.useState(null),[z,Z]=v.useState(30),[re,oe]=v.useState(!0),[F,U]=v.useState(!1),[E,I]=v.useState(!1),[ue,K]=v.useState(null),de=(i==null?void 0:i.role)==="TECH_N1"||(i==null?void 0:i.role)==="ADMIN_N2",se=(i==null?void 0:i.role)==="ADMIN_N2",ae=v.useCallback(async()=>{if(!(!e||!s))try{const P=await Me.getNetworkDeviceDetail(e,s,z);H(P)}catch(P){K({tone:"danger",text:P.message||"Falha ao carregar ativo de rede."})}finally{oe(!1)}},[e,s,z]);if(v.useEffect(()=>{oe(!0),K(null),ae()},[ae,l]),!s)return null;const g=(A==null?void 0:A.device)||null,he=(A==null?void 0:A.snapshots)||[],$e=(A==null?void 0:A.alerts)||[],we=(A==null?void 0:A.unit_probe)||null,W=(A==null?void 0:A.print_audit)||null,ne=(g==null?void 0:g.metrics)||{},Te=Oh[g==null?void 0:g.device_type]||Oh.OTHER,Pe=g!=null&&g.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:Fh[g==null?void 0:g.health_status]||Fh.UNKNOWN,ke=()=>{var Xe;const P=(g==null?void 0:g.ip_address)||(g==null?void 0:g.hostname);P&&((Xe=navigator.clipboard)==null||Xe.writeText(P).catch(()=>{}),I(!0),setTimeout(()=>I(!1),1800))},$=async()=>{var P;if(!(!g||F)){U(!0),K(null);try{const Xe=await Me.probeNetworkDeviceNow(e,g.id);K({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((P=Xe.probe_machine)==null?void 0:P.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(Xe){K({tone:"danger",text:Xe.message})}finally{U(!1)}}},B=async()=>{if(!(!g||F)){U(!0),K(null);try{const P=!g.maintenance_mode,Xe=await Me.updateNetworkDevice(e,g.id,{maintenance_mode:P});K({tone:"ok",text:P?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),x==null||x(Xe.device),await ae()}catch(P){K({tone:"danger",text:P.message})}finally{U(!1)}}},Y=async P=>{try{await Me.acknowledgeNetworkAlert(e,P),await ae()}catch(Xe){K({tone:"danger",text:Xe.message})}},w=async(P,Xe)=>{if(!(!de||F||!P)){U(!0),K(null);try{await Me.dispatchAuthorizedTask(e,{machineId:P,taskCode:"RESTART_SPOOLER",parameters:{},reason:`Limpar fila de impressão travada (${(g==null?void 0:g.name)||(g==null?void 0:g.ip_address)})`}),K({tone:"ok",text:`Reinício do Spooler enviado para ${Xe||"a estação"}. A fila deve normalizar em instantes.`})}catch(Ze){K({tone:"danger",text:Ze.message||"Falha ao reiniciar spooler."})}finally{U(!1)}}},O=async()=>{if(!(!g||!se||F)&&window.confirm(`Remover "${g.name}" (${g.ip_address||g.hostname||"sem IP"}) do monitoramento?`)){U(!0);try{await Me.deleteNetworkDevice(e,g.id),h==null||h(g.id),d==null||d()}catch(P){K({tone:"danger",text:P.message}),U(!1)}}},Ne=Math.max(20,...he.map(P=>P.latency_ms!==null&&P.latency_ms!==void 0?Number(P.latency_ms):0));return r.jsx(cb,{onClick:d,"data-network-drawer":"true",children:r.jsxs(ub,{onClick:P=>P.stopPropagation(),children:[r.jsxs(db,{children:[r.jsxs("div",{className:"title-wrap",children:[r.jsxs("span",{className:"eyebrow",children:[ab(g==null?void 0:g.device_type,13),Te.label,g!=null&&g.unit_name?` · ${g.unit_name}`:""]}),r.jsx("h2",{children:(g==null?void 0:g.name)||(re?"Carregando ativo...":"Ativo de Rede")}),g&&r.jsxs("div",{className:"sub-meta",children:[r.jsxs(Bh,{$bg:Pe.bg,$fg:Pe.fg,$dot:Pe.dot,children:[r.jsx("span",{className:"dot"}),Pe.label]}),r.jsxs(hb,{type:"button",onClick:ke,title:g.ip_address?"Copiar endereço IP":"Copiar hostname",children:[g.ip_address||g.hostname||"Aguardando DHCP",E?r.jsx(tr,{size:12}):r.jsx(Yo,{size:12})]}),g.hostname&&g.ip_address&&r.jsx("span",{style:{fontFamily:"monospace",fontSize:"0.71rem"},children:g.hostname}),g.sector_name&&r.jsx("span",{children:g.sector_name})]})]}),r.jsx(pb,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:r.jsx(ns,{size:16})})]}),r.jsxs(fb,{children:[re&&!g&&r.jsx(dl,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),ue&&r.jsx(dl,{$tone:ue.tone,children:ue.text}),g&&r.jsxs(r.Fragment,{children:[g.status_reason&&g.health_status!=="ONLINE"&&r.jsxs(dl,{$tone:g.health_status==="OFFLINE"||g.health_status==="CRITICAL"?"danger":"warn",children:[r.jsx("strong",{children:"Diagnóstico:"})," ",g.status_reason]}),r.jsxs(mb,{children:[r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Latência"}),r.jsx("span",{className:"val",children:g.latency_ms!==null&&g.latency_ms!==void 0?`${g.latency_ms} ms`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Perda"}),r.jsx("span",{className:"val",children:g.packet_loss_pct!==null&&g.packet_loss_pct!==void 0?`${g.packet_loss_pct}%`:"—"})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"Uptime"}),r.jsx("span",{className:"val",children:lb(g.uptime_seconds)})]}),r.jsxs("div",{className:"cell",children:[r.jsx("span",{className:"lbl",children:"SNMP"}),r.jsx("span",{className:"val",children:ne.snmp_ok?"Ativo":ne.ipp_ok?"IPP":"ICMP/TCP"})]})]}),r.jsxs(Zr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(_d,{size:14})," Ações operacionais"]}),(we==null?void 0:we.elected_machine)&&r.jsxs("span",{className:"sec-sub",children:["Sonda: ",r.jsx("strong",{children:we.elected_machine.hostname}),we.failover_active?" (failover)":""]})]}),r.jsxs(bb,{children:[de&&r.jsxs(es,{type:"button",$variant:"primary",onClick:$,disabled:F,children:[r.jsx(Pl,{size:14})," Testar agora"]}),(we==null?void 0:we.elected_machine)&&D&&r.jsxs(es,{type:"button",onClick:()=>D(we.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[r.jsx(ra,{size:14}),we.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),g.management_url&&r.jsx(es,{type:"button",onClick:()=>window.open(g.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),g.sector_id&&b&&r.jsxs(es,{type:"button",onClick:()=>{b(g.unit_id,g.id),d==null||d()},children:[r.jsx(Ml,{size:14})," Ver no Mapa 3D"]}),de&&r.jsx(es,{type:"button",onClick:B,disabled:F,children:g.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),de&&f&&r.jsxs(es,{type:"button",onClick:()=>f(g),children:[r.jsx(_l,{size:14})," Editar"]}),se&&r.jsxs(es,{type:"button",$variant:"danger",onClick:O,disabled:F,children:[r.jsx(Tl,{size:14})," Excluir"]})]})]}),g.device_type==="PRINTER"&&r.jsxs(r.Fragment,{children:[r.jsxs(Zr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Rs,{size:14})," Tinta / Toner & Status de Hardware"]}),r.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[ne.printer_status&&r.jsx("span",{style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:"rgba(31,122,84,0.1)",color:"#166534"},children:ne.printer_status}),ne.page_count!==null&&ne.page_count!==void 0&&r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:Number(ne.page_count).toLocaleString("pt-BR")})," págs totais"]})]})]}),Array.isArray(ne.printer_errors)&&ne.printer_errors.length>0&&r.jsxs(dl,{$tone:"danger",children:[r.jsx(ao,{size:13,style:{verticalAlign:"middle",marginRight:5}}),r.jsx("strong",{children:"Erros detectados:"})," ",ne.printer_errors.join(" · ")]}),Array.isArray(ne.toners)&&ne.toners.length>0?ne.toners.map((P,Xe)=>{const Ze=P.level_pct,We=Ze!==null&&Ze<=Number(g.toner_crit_pct??5),He=Ze!==null&&!We&&Ze<=Number(g.toner_warn_pct??15),ct=P.color&&P.color.startsWith("#")?P.color:Dh[P.color]||Dh.black;return r.jsxs(Hh,{$color:ct,$warn:He,$crit:We,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:P.name}),r.jsx("span",{className:"t-pct",children:Ze!==null?`${Ze}%`:P.supply_status||"OK"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${Ze!==null?Ze:100}%`}})})]},`${P.name}-${Xe}`)}):r.jsx("span",{className:"sec-sub",children:ne.snmp_ok||ne.ipp_ok?"A impressora respondeu ao protocolo, mas este modelo não expôs os níveis de tinta/toner via SNMP nem IPP.":'Para ler nível de tinta/toner automaticamente, mantenha IPP (porta 631) ou SNMP v2c (community "public") ativos na interface web da impressora.'})]}),r.jsxs(Zr,{"data-printer-queue":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(As,{size:14})," Fila de impressão ao vivo"]}),r.jsxs("span",{className:"sec-sub",children:[((V=W==null?void 0:W.live_queue)==null?void 0:V.length)||0," na fila das estações",(W==null?void 0:W.ipp_queued_count)!==null&&(W==null?void 0:W.ipp_queued_count)!==void 0?` · ${W.ipp_queued_count} na impressora (IPP)`:""]})]}),W!=null&&W.live_queue&&W.live_queue.length>0?W.live_queue.map(P=>r.jsxs(kb,{$err:!!P.is_error,children:[r.jsxs("div",{className:"q-main",children:[r.jsxs("span",{className:"q-title",children:[P.user_name," · ",P.machine_hostname]}),r.jsxs("span",{className:"q-sub",children:[P.job_status,P.pages_total>0?` · ${P.pages_printed}/${P.pages_total} pág(s)`:""]})]}),de&&P.machine_id&&r.jsx(es,{type:"button",style:{height:26,padding:"0 8px",fontSize:"0.7rem"},disabled:F,onClick:()=>w(P.machine_id,P.machine_hostname),title:"Reiniciar serviço Spooler na estação para destravar a fila",children:"Limpar fila"})]},`${P.machine_id}-${P.spooler_job_id}-${P.id}`)):r.jsx("span",{className:"sec-sub",children:"Nenhum trabalho pendente na fila de impressão no momento."})]}),r.jsxs(Zr,{"data-printer-audit":"true",children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Jo,{size:14})," Impressões auditadas (por quem)"]}),r.jsx(wb,{children:[{d:1,label:"Hoje"},{d:7,label:"7d"},{d:30,label:"30d"}].map(P=>r.jsx("button",{type:"button",className:z===P.d?"active":"",onClick:()=>Z(P.d),children:P.label},P.d))})]}),r.jsxs(Sb,{children:[r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Págs hoje"}),r.jsx("span",{className:"mk-val",children:((be=W==null?void 0:W.totals)==null?void 0:be.pages_today)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsxs("span",{className:"mk-lbl",children:["Págs (",z,"d)"]}),r.jsx("span",{className:"mk-val",children:((me=W==null?void 0:W.totals)==null?void 0:me.pages_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Trabalhos"}),r.jsx("span",{className:"mk-val",children:((fe=W==null?void 0:W.totals)==null?void 0:fe.jobs_period)??0})]}),r.jsxs("div",{className:"mk",children:[r.jsx("span",{className:"mk-lbl",children:"Erros"}),r.jsx("span",{className:"mk-val",style:{color:(((xe=W==null?void 0:W.totals)==null?void 0:xe.errors_period)||0)>0?"#C81E1E":void 0},children:((Re=W==null?void 0:W.totals)==null?void 0:Re.errors_period)??0})]})]}),W!=null&&W.by_user&&W.by_user.length>0?r.jsxs(r.Fragment,{children:[r.jsxs(jb,{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Usuário"}),r.jsx("th",{children:"Estação"}),r.jsx("th",{style:{textAlign:"right"},children:"Trabs."}),r.jsx("th",{style:{textAlign:"right"},children:"Págs."})]})}),r.jsx("tbody",{children:W.by_user.slice(0,8).map(P=>r.jsxs("tr",{children:[r.jsx("td",{style:{fontWeight:600},children:P.user_name}),r.jsx("td",{style:{color:"#64748B",fontSize:"0.69rem"},children:(P.machines||[]).join(", ")||"—"}),r.jsx("td",{className:"num",children:P.jobs_count}),r.jsx("td",{className:"num",children:P.pages_total})]},P.user_name))})]}),W.recent_jobs&&W.recent_jobs.length>0&&r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,marginTop:4},children:[r.jsx("span",{className:"sec-sub",style:{fontWeight:700},children:"Últimas impressões"}),W.recent_jobs.slice(0,6).map(P=>r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.71rem",padding:"4px 0",borderBottom:"1px solid rgba(148,163,184,0.16)"},children:[r.jsxs("span",{children:[r.jsx("strong",{children:P.user_name})," · ",P.machine_hostname]}),r.jsxs("span",{style:{fontFamily:"monospace",color:P.status==="ERROR"?"#C81E1E":"#334155"},children:[P.status==="ERROR"?"Erro":`${P.pages} pág`," ·"," ",new Date(P.printed_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})]})]},P.id))]})]}):r.jsx("span",{className:"sec-sub",children:"Nenhuma impressão auditada neste período ainda. Assim que as estações com PulsoRMMService v2.10.1+ imprimirem nesta impressora, a contagem por usuário aparecerá aqui automaticamente (LGPD: títulos de documentos não são coletados)."})]})]}),(g.device_type==="SWITCH"||g.device_type==="ROUTER"||g.device_type==="ACCESS_POINT")&&r.jsxs(Zr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Cd,{size:14})," Interfaces & Portas"]}),ne.ports_total?r.jsxs("span",{className:"sec-sub",children:[r.jsx("strong",{children:ne.ports_up??0})," / ",ne.ports_total," UP"]}):null]}),Array.isArray(ne.ports)&&ne.ports.length>0?r.jsx(gb,{children:ne.ports.map(P=>r.jsxs(xb,{$up:P.status==="UP",title:`${P.name} — ${P.status}${P.speed_mbps?` (${P.speed_mbps} Mbps)`:""}`,children:[r.jsxs("div",{className:"p-top",children:[r.jsxs("span",{children:["#",P.index]}),r.jsx("span",{className:"p-dot"})]}),r.jsx("span",{className:"p-name",children:P.name}),r.jsx("span",{className:"p-spd",children:P.status==="UP"?P.speed_mbps>=1e3?`${(P.speed_mbps/1e3).toFixed(0)} Gbps`:P.speed_mbps?`${P.speed_mbps} Mbps`:"UP":"DOWN"})]},`${P.index}-${P.name}`))}):r.jsx("span",{className:"sec-sub",children:ne.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),g.device_type==="UPS"&&r.jsxs(Zr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(Cs,{size:14})," Energia & Bateria (UPS-MIB)"]}),r.jsxs(Bh,{$bg:ne.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:ne.on_battery?"#991B1B":"#166534",$dot:ne.on_battery?"#C81E1E":"#1F7A54",children:[r.jsx("span",{className:"dot"}),ne.on_battery?"Em bateria":"Rede elétrica"]})]}),r.jsxs(Hh,{$color:ne.battery_pct!==null&&ne.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:ne.battery_pct!==null&&ne.battery_pct<=25,children:[r.jsxs("div",{className:"t-top",children:[r.jsx("span",{className:"t-name",children:"Carga da bateria"}),r.jsx("span",{className:"t-pct",children:ne.battery_pct!==null&&ne.battery_pct!==void 0?`${ne.battery_pct}%`:"—"})]}),r.jsx("div",{className:"t-bar",children:r.jsx("div",{className:"t-fill",style:{width:`${ne.battery_pct??0}%`}})})]}),r.jsxs(Uh,{children:[r.jsx("span",{className:"k",children:"Tensão entrada"}),r.jsx("span",{className:"v mono",children:ne.input_voltage!==null&&ne.input_voltage!==void 0?`${ne.input_voltage} V`:"—"}),r.jsx("span",{className:"k",children:"Carga saída"}),r.jsx("span",{className:"v mono",children:ne.output_load_pct!==null&&ne.output_load_pct!==void 0?`${ne.output_load_pct}%`:"—"})]})]}),he.length>0&&r.jsxs(Zr,{children:[r.jsxs("div",{className:"sec-head",children:[r.jsxs("span",{className:"sec-title",children:[r.jsx(As,{size:14})," Últimas ",he.length," sondagens"]}),r.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),r.jsx(yb,{children:he.map((P,Xe)=>{const Ze=P.health_status==="OFFLINE"||P.health_status==="CRITICAL",We=P.health_status==="WARNING",He=Ze?100:Math.max(18,Math.min(100,Math.round((P.latency_ms||3)/Ne*100))),ct=Ze?"#C81E1E":We?"#D97706":"#1F7A54";return r.jsx("div",{className:"bar",style:{height:`${He}%`,background:ct},title:`${P.health_status} · ${P.latency_ms!==null?`${P.latency_ms}ms`:"sem resposta"}`},P.id||Xe)})})]}),$e.length>0&&r.jsxs(Zr,{children:[r.jsx("div",{className:"sec-head",children:r.jsxs("span",{className:"sec-title",children:[r.jsx(ao,{size:14})," Histórico de alertas (",$e.length,")"]})}),$e.slice(0,6).map(P=>r.jsxs(vb,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"a-msg",children:P.message}),r.jsxs("div",{className:"a-meta",children:[P.status," · ",P.alert_type,P.acknowledged_by?` · Reconhecido por ${P.acknowledged_by}`:""]})]}),P.status==="OPEN"&&de&&r.jsxs(es,{type:"button",onClick:()=>Y(P.id),children:[r.jsx(Ky,{size:13})," Reconhecer"]})]},P.id))]}),r.jsxs(Zr,{children:[r.jsx("div",{className:"sec-head",children:r.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),r.jsxs(Uh,{children:[r.jsx("span",{className:"k",children:"Fabricante"}),r.jsx("span",{className:"v",children:g.vendor||"—"}),r.jsx("span",{className:"k",children:"Modelo"}),r.jsx("span",{className:"v",children:g.model||"—"}),r.jsx("span",{className:"k",children:"Hostname (DHCP)"}),r.jsx("span",{className:"v mono",children:g.hostname||g.sys_name||"—"}),r.jsx("span",{className:"k",children:"MAC Address"}),r.jsx("span",{className:"v mono",children:g.mac_address||"—"}),r.jsx("span",{className:"k",children:"Rastreio DHCP"}),r.jsx("span",{className:"v",children:g.hostname&&g.mac_address?"Automático (Hostname/DNS + MAC)":g.hostname?"Automático (Hostname/DNS)":g.mac_address?"Automático (MAC Address)":"IP fixo (MAC será capturado na 1ª sonda)"}),r.jsx("span",{className:"k",children:"Portas abertas"}),r.jsx("span",{className:"v mono",children:Array.isArray(ne.open_ports)&&ne.open_ports.length>0?ne.open_ports.join(", "):"—"}),r.jsx("span",{className:"k",children:"sysDescr"}),r.jsx("span",{className:"v",children:g.sys_descr||"—"}),r.jsx("span",{className:"k",children:"Intervalo"}),r.jsxs("span",{className:"v mono",children:[g.poll_interval_sec,"s"]}),r.jsx("span",{className:"k",children:"Última sonda"}),r.jsx("span",{className:"v",children:g.last_checked_at?`${new Date(g.last_checked_at).toLocaleString("pt-BR")} (${g.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const Qo="__NO_NEIGHBORHOOD__",Eb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],Wh={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function oo(e){return ge(String((e==null?void 0:e.neighborhood)||"").trim())}function Zo(e){return oo(e)||Qo}function pl(e){return e===Qo?"Sem bairro":e}function Vh(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const _b=la`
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
    background: ${({$dotColor:e})=>e||wt.CRITICAL.accent};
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
`,Gh=N.button`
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
`,qh=N.button`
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
    background: ${wt.CRITICAL.accent};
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
    color: ${wt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${wt.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${Zi};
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
`;function Db({units:e=[],selectedUnitId:s=null,neighborhoodFilter:i="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Te,Pe,ke;const[f,h]=v.useState(!1),[x,b]=v.useState(""),[D,A]=v.useState(0),H=v.useRef(null),z=v.useRef(null),Z=v.useMemo(()=>e.find($=>Number($.id)===Number(s))||e[0]||null,[e,s]),re=v.useMemo(()=>{var B,Y;const $=new Map;for(const w of e){const O=Zo(w),Ne=$.get(O)||{key:O,label:pl(O),count:0,criticalCount:0,totalMachines:0};Ne.count+=1,Ne.criticalCount+=Number(((B=w.summary)==null?void 0:B.CRITICAL)||0),Ne.totalMachines+=Number(((Y=w.summary)==null?void 0:Y.total)||0),$.set(O,Ne)}return[...$.values()].sort((w,O)=>w.key===Qo?1:O.key===Qo?-1:w.label.localeCompare(O.label,"pt-BR"))},[e]),oe=v.useMemo(()=>i==="ALL"?"ALL":re.some($=>$.key===i)?i:"ALL",[i,re]),F=v.useMemo(()=>oe==="ALL"?e:e.filter($=>Zo($)===oe),[e,oe]),U=v.useMemo(()=>{const $=Vh(x.trim());return $?F.filter(B=>Vh(`${ge(B.name)} ${B.code||""} ${oo(B)} ${Wh[B.unit_type]||B.unit_type||""}`).includes($)):F},[F,x]),E=v.useMemo(()=>{if(!(oe==="ALL"&&!x.trim()&&re.length>1))return[{key:"FLAT",label:null,items:U}];const B=new Map;for(const Y of U){const w=Zo(Y);B.has(w)||B.set(w,{key:w,label:pl(w),items:[]}),B.get(w).items.push(Y)}return[...B.values()].sort((Y,w)=>Y.key===Qo?1:w.key===Qo?-1:Y.label.localeCompare(w.label,"pt-BR"))},[U,oe,x,re.length]),I=v.useMemo(()=>E.flatMap($=>$.items),[E]);v.useEffect(()=>{if(!f)return;const $=B=>{H.current&&!H.current.contains(B.target)&&h(!1)};return document.addEventListener("mousedown",$),()=>document.removeEventListener("mousedown",$)},[f]),v.useEffect(()=>{const $=B=>{var Y,w;if((B.ctrlKey||B.metaKey)&&B.key.toLowerCase()==="k"){const O=String(((Y=document.activeElement)==null?void 0:Y.tagName)||"").toLowerCase();if(!!((w=document.activeElement)!=null&&w.closest('[role="dialog"]'))&&(O==="input"||O==="textarea"||O==="select"))return;B.preventDefault(),h(V=>!V)}else B.key==="Escape"&&f&&h(!1)};return window.addEventListener("keydown",$),()=>window.removeEventListener("keydown",$)},[f]),v.useEffect(()=>{if(f){const $=I.findIndex(B=>Number(B.id)===Number(s));A($>=0?$:0),setTimeout(()=>{var B;return(B=z.current)==null?void 0:B.focus()},20)}else b("")},[f]),v.useEffect(()=>{A(0)},[oe,x]);const ue=$=>{$&&(d&&d($.id),h(!1))},K=$=>{if(F.length<=1)return;const B=F.findIndex(w=>Number(w.id)===Number(s)),Y=B<0?0:(B+$+F.length)%F.length;d&&d(F[Y].id)},de=$=>{if($.key==="ArrowDown")$.preventDefault(),I.length>0&&A(B=>(B+1)%I.length);else if($.key==="ArrowUp")$.preventDefault(),I.length>0&&A(B=>(B-1+I.length)%I.length);else if($.key==="Enter"){$.preventDefault();const B=I[D];B&&ue(B)}else $.key==="Escape"&&($.preventDefault(),h(!1))},se=oe!=="ALL"?pl(oe):oo(Z)||"Todas",ae=ge((Z==null?void 0:Z.name)||"Selecionar unidade"),g=Number(((Te=Z==null?void 0:Z.summary)==null?void 0:Te.total)||0),he=Number(((Pe=Z==null?void 0:Z.summary)==null?void 0:Pe.CRITICAL)||0)>0,$e=Number(((ke=Z==null?void 0:Z.summary)==null?void 0:ke.OFFLINE_24H)||0)>0,we=he?wt.CRITICAL.accent:$e?wt.OFFLINE_24H.accent:null,W=F.findIndex($=>Number($.id)===Number(s)),ne=oe==="ALL"?"todas as unidades":`bairro ${pl(oe)}`;return r.jsxs(Cb,{ref:H,"data-unit-picker":"root",children:[r.jsxs($b,{type:"button","data-unit-picker":"trigger",$open:f,$hasFilter:oe!=="ALL",$dotColor:we,"aria-haspopup":"listbox","aria-expanded":f,title:`Unidade ativa: ${ae} · ${se} (${g} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h($=>!$),children:[r.jsxs("span",{className:"p-bairro",children:[r.jsx(Ml,{size:12}),r.jsx("span",{children:se})]}),r.jsx("span",{className:"p-sep","aria-hidden":"true"}),r.jsx("span",{className:"p-unit",children:ae}),r.jsx("span",{className:"p-cnt",children:g}),we&&r.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),r.jsx("span",{className:"p-chev","aria-hidden":"true",children:r.jsx(Cl,{size:13})})]}),F.length>1&&r.jsxs(Ib,{"aria-label":"Alternar rapidamente entre unidades",children:[r.jsx(Gh,{type:"button","data-unit-picker":"prev",onClick:()=>K(-1),title:`Unidade anterior em ${ne} (${W>=0?`${W+1}/${F.length}`:F.length})`,"aria-label":`Unidade anterior em ${ne}`,children:r.jsx(Ed,{size:13})}),r.jsx(Gh,{type:"button","data-unit-picker":"next",onClick:()=>K(1),title:`Próxima unidade em ${ne} (${W>=0?`${W+1}/${F.length}`:F.length})`,"aria-label":`Próxima unidade em ${ne}`,children:r.jsx(od,{size:13})})]}),f&&r.jsxs(Rb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[r.jsxs(Ab,{children:[r.jsx("span",{className:"s-ico","aria-hidden":"true",children:r.jsx(qm,{size:14})}),r.jsx("input",{ref:z,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:x,onChange:$=>b($.target.value),onKeyDown:de}),x&&r.jsx(Tb,{type:"button",onClick:()=>b(""),title:"Limpar busca","aria-label":"Limpar busca",children:r.jsx(ns,{size:13})})]}),r.jsxs(Pb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[r.jsxs(qh,{type:"button",role:"tab","aria-selected":oe==="ALL","data-neighborhood-chip":"ALL",$active:oe==="ALL",onClick:()=>l&&l("ALL"),children:[r.jsx("span",{children:"Todos"}),r.jsx("span",{className:"n-cnt",children:e.length})]}),re.map($=>{const B=oe===$.key;return r.jsxs(qh,{type:"button",role:"tab","aria-selected":B,"data-neighborhood-chip":$.key,$active:B,onClick:()=>l&&l(B?"ALL":$.key),title:`${$.label}: ${$.count} ${$.count===1?"unidade":"unidades"} (${$.totalMachines} PCs)`,children:[$.criticalCount>0&&r.jsx("span",{className:"n-dot","aria-hidden":"true"}),r.jsx("span",{children:$.label}),r.jsx("span",{className:"n-cnt",children:$.count})]},$.key)})]}),r.jsx(Mb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:I.length===0?r.jsxs(Ob,{children:[r.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),r.jsx("button",{type:"button",onClick:()=>{b(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map($=>r.jsxs(Ut.Fragment,{children:[$.label&&r.jsxs(zb,{children:[r.jsxs("span",{className:"g-left",children:[r.jsx(Ml,{size:11}),r.jsx("span",{children:$.label})]}),r.jsxs("span",{className:"g-cnt",children:[$.items.length," ",$.items.length===1?"unidade":"unidades"]})]}),$.items.map(B=>{var P,Xe,Ze,We;const Y=I.findIndex(He=>Number(He.id)===Number(B.id)),w=Number(B.id)===Number(s),O=Y===D,Ne=ge(B.name),V=oo(B),be=Wh[B.unit_type]||B.unit_type||"USF",me=Number(((P=B.summary)==null?void 0:P.total)||0),fe=Number(((Xe=B.summary)==null?void 0:Xe.CRITICAL)||0),xe=Number(((Ze=B.summary)==null?void 0:Ze.OFFLINE_24H)||0),Re=Number(((We=B.summary)==null?void 0:We.pending_messages)||0);return r.jsxs(Lb,{type:"button",role:"option","aria-selected":w,"data-unit-option":B.id,$selected:w,$highlighted:O,onMouseEnter:()=>A(Y),onClick:()=>ue(B),children:[r.jsxs("div",{className:"u-main",children:[r.jsx("div",{className:"u-title",children:r.jsx("span",{className:"u-name-txt",children:Ne})}),r.jsxs("div",{className:"u-sub",children:[r.jsx("span",{children:be}),B.code&&r.jsxs("span",{children:["· ",B.code]}),!$.label&&V&&r.jsxs("span",{children:["· ",V]})]})]}),r.jsxs("div",{className:"u-right",children:[fe>0&&r.jsxs("span",{className:"u-stat u-stat-crit",title:`${fe} em estado crítico`,children:["● ",fe]}),xe>0&&r.jsxs("span",{className:"u-stat u-stat-off24",title:`${xe} offline há mais de 24h`,children:[r.jsx(As,{size:10}),xe]}),Re>0&&r.jsxs("span",{className:"u-stat u-stat-msg",title:`${Re} mensagem(ns) pendente(s)`,children:[r.jsx(no,{size:10}),Re]}),r.jsxs("span",{className:"u-pcs",children:[me," ",me===1?"PC":"PCs"]}),r.jsx("span",{className:"u-check","aria-hidden":"true",children:w&&r.jsx(tr,{size:13,strokeWidth:2.4})})]})]},B.id)})]},$.key))}),r.jsxs(Fb,{children:[r.jsxs("span",{children:[I.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",re.length," ",re.length===1?"bairro":"bairros"]}),r.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Bb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],zu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],Hb=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function Kh(e,s="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||s}function Yh(e,s=""){const i=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(i))return i;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(s||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const Ub=N.div`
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
`,Qh=N.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,Ho=N.button`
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
`,Uo=N.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,fn=N.div`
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
`,Lu=N.label`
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
`,Vi=N.div`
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
`,Xh=N.button`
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
`;function Zb({isOpen:e,initialMode:s="CREATE_UNIT",units:i=[],activeUnit:l=null,targetSector:d=null,machines:f=[],onClose:h,onCreateUnit:x,onUpdateUnit:b,onDeleteUnit:D,onCreateSector:A,onUpdateSector:H,onDeleteSector:z,onApplyCorporateTemplate:Z=null,onReorganizeUnitLayout:re=null,defaultFloorLevel:oe=1}){var Rn;const[F,U]=v.useState(s),[E,I]=v.useState(!1),[ue,K]=v.useState(""),[de,se]=v.useState(""),[ae,g]=v.useState(""),[he,$e]=v.useState(!1),[we,W]=v.useState("USF"),[ne,Te]=v.useState(""),[Pe,ke]=v.useState(""),[$,B]=v.useState(!0),[Y,w]=v.useState(""),O=v.useMemo(()=>{const G=new Set(Eb);for(const Fe of i){const yt=oo(Fe);yt&&G.add(yt)}return[...G].sort((Fe,yt)=>Fe.localeCompare(yt,"pt-BR"))},[i]),[Ne,V]=v.useState(""),[be,me]=v.useState(""),[fe,xe]=v.useState(!1),[Re,P]=v.useState("CONS"),[Xe,Ze]=v.useState(1),[We,He]=v.useState(!0),[ct,Qt]=v.useState(!0),[En,on]=v.useState(!1),[an,et]=v.useState(""),[Lt,nt]=v.useState(""),[Xt,Wt]=v.useState("9"),[hn,Et]=v.useState("5"),[_n,Jt]=v.useState(""),Zt=v.useMemo(()=>i.filter(G=>Number(G.id)!==Number(l==null?void 0:l.id)),[i,l]),Ve=v.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(G=>Number(G.id)!==Number(d==null?void 0:d.id)),[l,d]),gt=v.useMemo(()=>d?f.filter(G=>Number(G.sector_id)===Number(d.id)).length:0,[f,d]),Un=Number(((Rn=l==null?void 0:l.summary)==null?void 0:Rn.total)??f.length??0),Cn=l==null?void 0:l.id,Wn=d==null?void 0:d.id;if(v.useEffect(()=>{var G,Fe;e&&(U(s),K(""),I(!1),s==="CREATE_UNIT"?(se(""),g(""),$e(!1),W("USF"),Te(""),ke(""),B(!0)):s==="EDIT_UNIT"&&l?(se(ge(l.name||"")),g(l.code||""),$e(!0),W(l.unit_type||"USF"),Te(oo(l)),ke(ge(l.address||""))):s==="DELETE_UNIT"?w((G=Zt[0])!=null&&G.id?String(Zt[0].id):""):s==="CREATE_SECTOR"?(V(""),me(""),xe(!1),P((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ze(Math.max(1,Number(oe||1))),He(!0),Qt(!0),on(!1),et(""),nt(""),Wt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Et((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):s==="EDIT_SECTOR"&&d?(V(ge(d.name||"")),me(d.code||""),xe(!0),P(Yh(d,l==null?void 0:l.unit_type)),Ze(Math.max(1,Number(d.floor_level||1))),He(!1),on(!1),et(String(d.bounds_x??0)),nt(String(d.bounds_z??0)),Wt(String(d.width_3d??9)),Et(String(d.depth_3d??5))):s==="DELETE_SECTOR"&&Jt((Fe=Ve[0])!=null&&Fe.id?String(Ve[0].id):""))},[e,s,Cn,Wn]),!e)return null;const Vt=G=>{var Fe,yt;K(""),U(G),G==="CREATE_UNIT"?(se(""),g(""),$e(!1),W("USF"),Te(""),ke(""),B(!0)):G==="EDIT_UNIT"&&l?(se(ge(l.name||"")),g(l.code||""),$e(!0),W(l.unit_type||"USF"),Te(oo(l)),ke(ge(l.address||""))):G==="DELETE_UNIT"?w((Fe=Zt[0])!=null&&Fe.id?String(Zt[0].id):""):G==="CREATE_SECTOR"?(V(""),me(""),xe(!1),P((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),Ze(Math.max(1,Number(oe||1))),He(!0),Qt(!0),on(!1),et(""),nt(""),Wt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),Et((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):G==="EDIT_SECTOR"&&d?(V(ge(d.name||"")),me(d.code||""),xe(!0),P(Yh(d,l==null?void 0:l.unit_type)),Ze(Math.max(1,Number(d.floor_level||1))),He(!1),on(!1),et(String(d.bounds_x??0)),nt(String(d.bounds_z??0)),Wt(String(d.width_3d??9)),Et(String(d.depth_3d??5))):G==="DELETE_SECTOR"&&Jt((yt=Ve[0])!=null&&yt.id?String(Ve[0].id):"")},$n=async G=>{G.preventDefault(),K(""),I(!0);try{F==="CREATE_UNIT"?await x({name:de,code:ae,unit_type:we,neighborhood:ne,address:Pe,create_default_sectors:$,corporate_template:we==="SEDE"?$:!1}):F==="EDIT_UNIT"&&l?await b(l.id,{name:de,code:ae,unit_type:we,neighborhood:ne,address:Pe}):F==="DELETE_UNIT"&&l?await D(l.id,{target_unit_id:Y?Number(Y):void 0}):F==="CREATE_SECTOR"&&l?await A(l.id,{name:Ne,code:be,room_theme:Re,floor_level:Number(Xe||1),auto_size:ct,...ct?{}:{width_3d:Number(Xt||9),depth_3d:Number(hn||5)},...We?{}:{bounds_x:an===""?void 0:Number(an),bounds_z:Lt===""?void 0:Number(Lt)}}):F==="EDIT_SECTOR"&&d?await H(d.id,{name:Ne,code:be,room_theme:Re,floor_level:Number(Xe||1),width_3d:Number(Xt||9),depth_3d:Number(hn||5),bounds_x:an===""?void 0:Number(an),bounds_z:Lt===""?void 0:Number(Lt)}):F==="DELETE_SECTOR"&&d&&await z(d.id,{target_sector_id:_n?Number(_n):void 0}),h()}catch(Fe){K((Fe==null?void 0:Fe.message)||"Não foi possível concluir a operação.")}finally{I(!1)}},In=F==="EDIT_SECTOR"||F==="DELETE_SECTOR",wr={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${ge((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${ge((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${ge((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${ge((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${ge((d==null?void 0:d.name)||"")}`}[F];return r.jsx(Ub,{onClick:()=>!E&&h(),children:r.jsxs(Wb,{onClick:G=>G.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsxs(Vb,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?ge(l.code):"RMM"]}),r.jsx("div",{className:"m-title",children:wr})]}),r.jsx(Gb,{type:"button",onClick:()=>!E&&h(),title:"Fechar",children:"✕"})]}),In?r.jsxs(Qh,{children:[r.jsx(Ho,{type:"button",$active:F==="EDIT_SECTOR",onClick:()=>Vt("EDIT_SECTOR"),children:"Editar Setor"}),r.jsx(Ho,{type:"button",$danger:!0,$active:F==="DELETE_SECTOR",onClick:()=>Vt("DELETE_SECTOR"),children:"Excluir Setor"})]}):r.jsxs(Qh,{children:[r.jsx(Ho,{type:"button",$active:F==="CREATE_UNIT",onClick:()=>Vt("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&r.jsxs(r.Fragment,{children:[r.jsx(Ho,{type:"button",$active:F==="CREATE_SECTOR",onClick:()=>Vt("CREATE_SECTOR"),children:"+ Novo Setor"}),r.jsx(Ho,{type:"button",$active:F==="EDIT_UNIT",onClick:()=>Vt("EDIT_UNIT"),children:"Editar Unidade"}),r.jsx(Ho,{type:"button",$danger:!0,$active:F==="DELETE_UNIT",onClick:()=>Vt("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),r.jsxs(qb,{onSubmit:$n,children:[ue&&r.jsx(Vi,{$tone:"danger",children:ue}),(F==="CREATE_UNIT"||F==="EDIT_UNIT")&&r.jsxs(r.Fragment,{children:[r.jsxs(Uo,{$cols:"2fr 1fr",children:[r.jsxs(fn,{children:[r.jsx("label",{children:"Nome da Unidade de Saúde *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:de,onChange:G=>{const Fe=G.target.value;se(Fe),!he&&F==="CREATE_UNIT"&&g(Kh(Fe,"UNI"))}})]}),r.jsxs(fn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única"})]}),r.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:ae,onChange:G=>{$e(!0),g(G.target.value.toUpperCase())}})]})]}),r.jsxs(Uo,{$cols:"1fr 1fr",children:[r.jsxs(fn,{children:[r.jsx("label",{children:"Tipo de Estabelecimento"}),r.jsx("select",{value:we,onChange:G=>W(G.target.value),children:Bb.map(G=>r.jsx("option",{value:G.value,children:G.label},G.value))})]}),r.jsxs(fn,{children:[r.jsxs("label",{children:["Bairro / Distrito",r.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),r.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:ne,onChange:G=>Te(G.target.value)}),r.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:O.map(G=>r.jsx("option",{value:G},G))})]})]}),r.jsxs(fn,{children:[r.jsx("label",{children:"Endereço / Referência"}),r.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Pe,onChange:G=>ke(G.target.value)})]}),F==="CREATE_UNIT"&&r.jsxs(Lu,{children:[r.jsx("input",{type:"checkbox",checked:$,onChange:G=>B(G.target.checked)}),r.jsx("span",{children:we==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),F==="EDIT_UNIT"&&l&&Z&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",r.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),r.jsx("button",{type:"button",disabled:E,onClick:async()=>{I(!0),K("");try{await Z(l.id),h()}catch(G){K((G==null?void 0:G.message)||"Falha ao aplicar planta empresarial.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),F==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&re&&r.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[r.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[r.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),r.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{I(!0),K("");try{await re(l.id),h()}catch(G){K((G==null?void 0:G.message)||"Falha ao reorganizar corredores da planta.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),F==="DELETE_UNIT"&&l&&r.jsxs(r.Fragment,{children:[Zt.length===0?r.jsxs(Vi,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",r.jsx("strong",{children:ge(l.name)}),"."]}):r.jsxs(Vi,{$tone:"warning",children:["A unidade ",r.jsx("strong",{children:ge(l.name)})," possui"," ",r.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",r.jsxs("strong",{children:[Un," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Zt.length>0&&Un>0&&r.jsxs(fn,{children:[r.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),r.jsx("select",{value:Y,onChange:G=>w(G.target.value),required:!0,children:Zt.map(G=>r.jsxs("option",{value:G.id,children:["[",G.code,"] ",ge(G.name)]},G.id))})]})]}),(F==="CREATE_SECTOR"||F==="EDIT_SECTOR")&&r.jsxs(r.Fragment,{children:[r.jsxs(Uo,{$cols:"2fr 1fr",children:[r.jsxs(fn,{children:[r.jsx("label",{children:"Nome do Setor *"}),r.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:Ne,onChange:G=>{const Fe=G.target.value;V(Fe),!fe&&F==="CREATE_SECTOR"&&me(Kh(Fe,"SETOR"))}})]}),r.jsxs(fn,{children:[r.jsxs("label",{children:["Sigla / Código",r.jsx("span",{className:"hint",children:"Única na unidade"})]}),r.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:be,onChange:G=>{xe(!0),me(G.target.value.toUpperCase())}})]})]}),r.jsx(Uo,{$cols:"1fr",children:r.jsxs(fn,{children:[r.jsxs("label",{children:["Pavimento (Andar)",r.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),r.jsx("select",{value:Xe,onChange:G=>Ze(Number(G.target.value)),children:Hb.map(G=>r.jsx("option",{value:G.value,children:G.label},G.value))})]})}),r.jsxs(fn,{children:[r.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",r.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),r.jsx(Kb,{children:((l==null?void 0:l.unit_type)==="SEDE"?zu:[...zu.filter(G=>G.group==="CLINIC"),...zu.filter(G=>G.group==="CORP")]).map(G=>r.jsxs(Yb,{type:"button",$selected:Re===G.value,onClick:()=>P(G.value),children:[r.jsx("div",{className:"t-code",children:G.value}),r.jsx("div",{className:"t-name",children:G.label}),r.jsx("div",{className:"t-desc",children:G.desc})]},G.value))})]}),r.jsx(Xb,{type:"button",onClick:()=>on(G=>!G),children:En?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),En&&r.jsxs(Qb,{children:[F==="CREATE_SECTOR"&&r.jsxs(Lu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:We,onChange:G=>He(G.target.checked)}),r.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),F==="CREATE_SECTOR"&&r.jsxs(Lu,{style:{background:"#FFFFFF"},children:[r.jsx("input",{type:"checkbox",checked:ct,onChange:G=>Qt(G.target.checked)}),r.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),r.jsxs(Uo,{$cols:"repeat(2, 1fr)",children:[r.jsxs(fn,{children:[r.jsx("label",{children:"Largura da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:Xt,disabled:F==="CREATE_SECTOR"&&ct,onChange:G=>Wt(G.target.value)})]}),r.jsxs(fn,{children:[r.jsx("label",{children:"Profundidade da Sala (m)"}),r.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:hn,disabled:F==="CREATE_SECTOR"&&ct,onChange:G=>Et(G.target.value)})]})]}),(!We||F==="EDIT_SECTOR")&&r.jsxs(Uo,{$cols:"repeat(2, 1fr)",children:[r.jsxs(fn,{children:[r.jsx("label",{children:"Posição X Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:an,placeholder:"-4.5, 4.5, 13.5...",onChange:G=>et(G.target.value)})]}),r.jsxs(fn,{children:[r.jsx("label",{children:"Posição Z Centro (m)"}),r.jsx("input",{type:"number",step:"0.5",value:Lt,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:G=>nt(G.target.value)})]})]})]})]}),F==="DELETE_SECTOR"&&d&&r.jsxs(r.Fragment,{children:[Ve.length===0&&gt>0?r.jsxs(Vi,{$tone:"danger",children:["O setor ",r.jsx("strong",{children:ge(d.name)})," é o único setor desta unidade e contém ",r.jsxs("strong",{children:[gt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):r.jsxs(Vi,{$tone:"warning",children:["Confirma a exclusão do setor"," ",r.jsx("strong",{children:ge(d.name)})," (",d.code,") da unidade ",r.jsx("strong",{children:ge((l==null?void 0:l.name)||"")}),"?",gt>0?` Os ${gt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),Ve.length>0&&gt>0&&r.jsxs(fn,{children:[r.jsx("label",{children:"Transferir computadores deste setor para:"}),r.jsx("select",{value:_n,onChange:G=>Jt(G.target.value),required:!0,children:Ve.map(G=>r.jsxs("option",{value:G.id,children:["[",G.code,"] ",ge(G.name)]},G.id))})]})]}),r.jsxs(Jb,{children:[r.jsx(Xh,{type:"button",onClick:()=>!E&&h(),disabled:E,children:"Cancelar"}),r.jsx(Xh,{type:"submit",$variant:F==="DELETE_UNIT"||F==="DELETE_SECTOR"?"danger":"primary",disabled:E||F==="DELETE_UNIT"&&Zt.length===0||F==="DELETE_SECTOR"&&Ve.length===0&&gt>0,children:E?"Processando...":F==="CREATE_UNIT"?"Criar Unidade":F==="EDIT_UNIT"?"Salvar Unidade":F==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":F==="CREATE_SECTOR"?"Criar Setor 3D":F==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const fl=.38,Jh=.35,tg=1.24,ev=.18,tv=3.25;function br(e){const s=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(s)||s<1?1:Math.min(5,s)}function ng(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*tv}function Wo(e=[]){const s=new Set;for(const i of e)s.add(br(i));return s.size===0?[1]:Array.from(s).sort((i,l)=>i-l)}function rg(e){const s=Number(e.bounds_x||0),i=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),f=l/2,h=d/2,x=br(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:x,floorY:ng(x),bx:s,bz:i,w:l,d,hw:f,hd:h,x0:s-f,x1:s+f,z0:i-h,z1:i+h}}function ea(e,s,i,l){return Math.min(s,l)-Math.max(e,i)}function Ou(e,s,i=[]){const l=i.map(([h,x])=>[Math.max(e,h),Math.min(s,x)]).filter(([h,x])=>x-h>.04).sort((h,x)=>h[0]-x[0]),d=[];let f=e;for(const[h,x]of l)h-f>.04&&d.push([f,h]),f=Math.max(f,x);return s-f>.04&&d.push([f,s]),d}function sg(e=[],s=1){var U;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const i=e.map(rg),l=((U=i[0])==null?void 0:U.floorLevel)||Number(s||1),d=new Map;for(const E of i){let I=!1,ue=!1,K=!1,de=!1;for(const se of i)se.id!==E.id&&(ea(E.x0,E.x1,se.x0,se.x1)>Jh&&(Math.abs(se.z1-E.z0)<fl&&(I=!0),Math.abs(se.z0-E.z1)<fl&&(ue=!0)),ea(E.z0,E.z1,se.z0,se.z1)>Jh&&(Math.abs(se.x1-E.x0)<fl&&(K=!0),Math.abs(se.x0-E.x1)<fl&&(de=!0)));d.set(E.id,{north:I,south:ue,west:K,east:de})}const f=[...i].sort((E,I)=>E.bz-I.bz||E.bx-I.bx),h=[];for(const E of f){let I=h.find(ue=>Math.abs(ue.bz-E.bz)<.45);I||(I={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},h.push(I)),I.boxes.push(E),I.z0=Math.min(I.z0,E.z0),I.z1=Math.max(I.z1,E.z1),I.x0=Math.min(I.x0,E.x0),I.x1=Math.max(I.x1,E.x1)}h.sort((E,I)=>E.z0-I.z0);const x=i.reduce((E,I)=>Math.min(E,I.x0),1/0),b=[];for(let E=0;E<h.length-1;E+=1){const I=h[E],ue=h[E+1],K=ue.z0-I.z1;K>=.8&&b.push({kind:"horizontal",x0:Math.min(I.x0,ue.x0),x1:Math.max(I.x1,ue.x1),z0:I.z1,z1:ue.z0,width:K,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const D=b.length>0?Math.min(2.8,Math.max(1.8,b[0].width)):i.some(E=>E.w>=10)?2.2:2;if(h.length>=2)for(let E=0;E<h.length;E+=1){const I=h[E];if(b.some(se=>Math.abs(I.z0-se.z1)<.55||Math.abs(I.z1-se.z0)<.55))continue;const K=E>0&&Math.abs(I.z0-h[E-1].z1)<.55,de=E<h.length-1&&Math.abs(h[E+1].z0-I.z1)<.55;K&&!de?b.push({kind:"horizontal",x0:Math.min(x,I.x0),x1:I.x1,z0:I.z1,z1:I.z1+D,width:D,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):de&&!K&&b.push({kind:"horizontal",x0:Math.min(x,I.x0),x1:I.x1,z0:I.z0-D,z1:I.z0,width:D,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}b.sort((E,I)=>E.z0-I.z0),b.forEach((E,I)=>{E.index=I,b.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${I+1} (${l}º Andar)`:`Corredor ${I+1}`});const A=i.some(E=>{const I=d.get(E.id);return(I==null?void 0:I.north)&&(I==null?void 0:I.south)}),H=[];if(b.length>=2||b.length>=1&&A){const E=Math.min(2.5,Math.max(2,D));for(const K of b)K.x0=Math.min(K.x0,x);let I=Math.min(...b.map(K=>K.z0)),ue=Math.max(...b.map(K=>K.z1));if(A)for(const K of i){const de=d.get(K.id);de!=null&&de.north&&(de!=null&&de.south)&&(I=Math.min(I,K.z0),ue=Math.max(ue,K.z1))}H.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:x-E,x1:x,z0:I,z1:ue,width:E})}const z=[...b,...H],Z=[],re=new Map;for(const E of i){const I=d.get(E.id)||{north:!1,south:!1,west:!1};let ue=null;for(const K of b)if(!(ea(E.x0,E.x1,K.x0,K.x1)<.5)){if(!I.south){const de=Math.abs(E.z1-K.z0);de<.6&&(!ue||de<ue.distance)&&(ue={distance:de,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:K.index})}if(!I.north){const de=Math.abs(E.z0-K.z1);de<.6&&(!ue||de<ue.distance)&&(ue={distance:de,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:K.index})}}if(!ue&&!I.west&&H.length>0){const K=H[0];Math.abs(E.x0-K.x1)<.6&&ea(E.z0,E.z1,K.z0,K.z1)>tg&&(ue={distance:Math.abs(E.x0-K.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(ue){const K={id:E.id,x:ue.x,z:ue.z,side:ue.side,wallSide:ue.wallSide,corridorIndex:ue.corridorIndex};Z.push(K),re.set(E.id,K)}}let oe=!1,F="";if(A)oe=!0,F="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(i.length>=2&&Z.length<i.length)oe=!0,F="Algumas salas estão sem acesso direto a um corredor.";else if(i.length>=4)for(const E of b){const I=Z.filter(K=>K.corridorIndex===E.index&&K.wallSide==="south").length,ue=Z.filter(K=>K.corridorIndex===E.index&&K.wallSide==="north").length;if(Math.abs(I-ue)>=2){oe=!0,F="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:i,neighborsBySector:d,horizontalBands:b,transversalBands:H,corridorBands:z,doors:Z,doorBySector:re,hasLayoutWarning:oe,layoutWarningReason:F}}function aw(e=[],s=null,i=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),f=e.filter(g=>br(g)===d),h=f.length>0?f:e,x=ng(d),b=sg(h,d),{boxes:D,horizontalBands:A,transversalBands:H,corridorBands:z,doors:Z,doorBySector:re}=b,oe=[],F=new Map,U=ev/2,E=tg/2,I=(g,he,$e,we)=>{he-g>.04&&we-$e>.04&&oe.push({minX:g,maxX:he,minZ:$e,maxZ:we})};for(const g of D){const he=re.get(g.id)||null,$e=(he==null?void 0:he.wallSide)||null,we=$e==="south",W=$e==="north",ne=$e==="west";if(W){const Y=he.x;I(g.x0,Y-E,g.z0-U,g.z0+U),I(Y+E,g.x1,g.z0-U,g.z0+U)}else I(g.x0,g.x1,g.z0-U,g.z0+U);if(we){const Y=he.x;I(g.x0,Y-E,g.z1-U,g.z1+U),I(Y+E,g.x1,g.z1-U,g.z1+U)}else I(g.x0,g.x1,g.z1-U,g.z1+U);if(ne){const Y=he.z;I(g.x0-U,g.x0+U,g.z0,Y-E),I(g.x0-U,g.x0+U,Y+E,g.z1)}else I(g.x0-U,g.x0+U,g.z0,g.z1);I(g.x1-U,g.x1+U,g.z0,g.z1);const Te=g.roomTheme==="MEET";let Pe=g.bx,ke=g.bz,$=g.bx,B=g.bz;ne?(Pe=g.x0+Math.min(1.02,g.w*.2),ke=g.bz,$=g.bx+g.w*.25,B=g.bz):W?(Pe=he?he.x:g.bx,ke=g.z0+Math.min(1.02,g.d*.22),$=Te?g.bx:Pe,B=g.bz+g.d*.28):(Pe=he?he.x:g.bx,ke=g.z1-Math.min(1.02,g.d*.22),$=Te?g.bx:Pe,B=g.bz-g.d*.28),F.set(g.id,{sectorId:g.id,name:g.name,floorLevel:g.floorLevel,floorY:g.floorY,doorWallSide:$e,entry:[Pe,g.floorY+1.62,ke],lookAt:[$,g.floorY+1.32,B],box:g})}const ue=H[0]||null;for(const g of A){!!ue&&Math.abs(g.x0-ue.x1)<.45&&ea(g.z0,g.z1,ue.z0,ue.z1)>.6||I(g.x0-U,g.x0+U,g.z0,g.z1),I(g.x1-U,g.x1+U,g.z0,g.z1);const $e=D.filter(W=>Math.abs(W.z1-g.z0)<.45).map(W=>[W.x0,W.x1]);for(const[W,ne]of Ou(g.x0,g.x1,$e))I(W,ne,g.z0-U,g.z0+U);const we=D.filter(W=>Math.abs(W.z0-g.z1)<.45).map(W=>[W.x0,W.x1]);for(const[W,ne]of Ou(g.x0,g.x1,we))I(W,ne,g.z1-U,g.z1+U)}for(const g of H){I(g.x0-U,g.x0+U,g.z0,g.z1),I(g.x0,g.x1,g.z0-U,g.z0+U),I(g.x0,g.x1,g.z1-U,g.z1+U);const he=[...A.filter($e=>Math.abs($e.x0-g.x1)<.45).map($e=>[$e.z0,$e.z1]),...D.filter($e=>Math.abs($e.x0-g.x1)<.45).map($e=>[$e.z0,$e.z1])];for(const[$e,we]of Ou(g.z0,g.z1,he))I(g.x1-U,g.x1+U,$e,we)}let K=1/0,de=-1/0,se=1/0,ae=-1/0;for(const g of D)K=Math.min(K,g.x0),de=Math.max(de,g.x1),se=Math.min(se,g.z0),ae=Math.max(ae,g.z1);for(const g of z)K=Math.min(K,g.x0),de=Math.max(de,g.x1),se=Math.min(se,g.z0),ae=Math.max(ae,g.z1);return Number.isFinite(K)||(K=-9,de=9,se=-6,ae=6),{floorLevel:d,baseY:x,topology:b,horizontalBands:A,transversalBands:H,corridorBands:z,doors:Z,wallColliders:oe,roomEntries:F,roomBoxes:D,walkBounds:{minX:K+.32,maxX:de-.32,minZ:se+.32,maxZ:ae-.32}}}function lw(e,s,i=[],l=[],d=null){const f=d!=null?i.filter(h=>br(h)===Number(d)):i;for(const h of f){const x=rg(h);if(e>=x.x0&&e<=x.x1&&s>=x.z0&&s<=x.z1)return{type:"SECTOR",sectorId:x.id,name:x.name,floorLevel:x.floorLevel}}for(const h of l)if(e>=h.x0&&e<=h.x1&&s>=h.z0&&s<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const nv=v.lazy(()=>lo(()=>import("./DigitalTwin3D-Dsx0T2cK.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),rv=v.lazy(()=>lo(()=>import("./ModelShowcase-DLfemr-F.js"),__vite__mapDeps([2,1]))),sv=v.lazy(()=>lo(()=>import("./InventoryView-CRO-1WTa.js"),[]).then(e=>({default:e.InventoryView}))),ov=v.lazy(()=>lo(()=>import("./MonitoringAuditView-BD1BX8cb.js"),__vite__mapDeps([3,4])).then(e=>({default:e.MonitoringAuditView}))),iv=v.lazy(()=>lo(()=>import("./SettingsView-BxjC8fxy.js"),__vite__mapDeps([5,4])).then(e=>({default:e.SettingsView}))),av=v.lazy(()=>lo(()=>import("./NetworkOverviewView-EqNQ8QKm.js"),[]).then(e=>({default:e.NetworkOverviewView}))),lv=v.lazy(()=>lo(()=>import("./MessagesInboxView-Bij4ILL3.js"),[])),Zh={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function ad(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function em(e){const s=ad(e).split(/\s+/).filter(Boolean);return s.length===0?"TI":s.length===1?s[0].slice(0,2).toUpperCase():`${s[0][0]}${s[s.length-1][0]}`.toUpperCase()}const cv=N.div`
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
`,Vo=N.button`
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
`,tm=N.div`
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
`,Fu=N.span`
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
`;const Gi=N.button`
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
`,qi=N.button`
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
`,to=N.span`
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
`,Du=N.button`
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
`,Bu=N.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,Hu=N.div`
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
`,hl=N.div`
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
`,Uu=N.button`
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
`,Ki=N.button`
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
`,nm=N.p`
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
`,ld=N.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,rm=86400;function Wu(e,s){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const i=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((s-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return i&&l>=rm?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!i&&d>=rm?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:i?l:d}}function Go(e){const s=Math.max(0,Math.floor(Number(e||0)));if(s<60)return`${s}s`;const i=Math.floor(s/60);if(i<60)return`${i}m`;const l=Math.floor(i/60);return l<24?`${l}h ${i%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const cd="rmm.authToken";function sm(){try{return window.sessionStorage.getItem(cd)||null}catch{return null}}function Vu(e){try{e?window.sessionStorage.setItem(cd,e):window.sessionStorage.removeItem(cd)}catch{}}function qv(){const e=v.useMemo(()=>{const s=new URLSearchParams(window.location.search);return s.get("showcase")!=="1"?null:{angle:s.get("angle")||"iso"}},[]);return e?r.jsxs(vl,{theme:pe,children:[r.jsx(wl,{}),r.jsx(v.Suspense,{fallback:r.jsx(ld,{children:"Carregando cena de homologação 3D..."}),children:r.jsx(rv,{angle:e.angle})})]}):r.jsx(Kv,{})}function Kv(){var lr,mo,Fs,ci,Ds,Bs,ui,en,Hr,go;const[e,s]=v.useState({token:null,user:null,checking:!0}),[i,l]=v.useState(""),[d,f]=v.useState({open:!1,busy:!1,resultMsg:""}),[h,x]=v.useState([]),[b,D]=v.useState(1),[A,H]=v.useState([]),[z,Z]=v.useState("MAP"),[re,oe]=v.useState(null),[F,U]=v.useState(null),[E,I]=v.useState(null),[ue,K]=v.useState(null),[de,se]=v.useState(null),[ae,g]=v.useState(null),[he,$e]=v.useState(null),[we,W]=v.useState(null),[ne,Te]=v.useState(null),[Pe,ke]=v.useState(null),[$,B]=v.useState([]),[Y,w]=v.useState([]),[O,Ne]=v.useState([]),[V,be]=v.useState(!1),[me,fe]=v.useState("ISO"),[xe,Re]=v.useState("ALL"),[P,Xe]=v.useState(0),Ze=v.useRef(me);Ze.current=me;const[We,He]=v.useState(()=>{var m;try{const M=window.localStorage.getItem("rmm.twinQuality");if(M==="FAST"||M==="BALANCED"||M==="HIGH")return M;const S=Number(((m=window.navigator)==null?void 0:m.hardwareConcurrency)||8);return S<=2?"FAST":S<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[ct,Qt]=v.useState("ALL"),[En,on]=v.useState(null),[an,et]=v.useState(0),[Lt,nt]=v.useState(0),[Xt,Wt]=v.useState([]),[hn,Et]=v.useState([]),[_n,Jt]=v.useState(0),[Zt,Ve]=v.useState(0),[gt,Un]=v.useState(0),[Cn,Wn]=v.useState("TARIFF"),[Vt,$n]=v.useState({}),[In,wr]=v.useState(null),[Rn,G]=v.useState(null),[Fe,yt]=v.useState(null),[co,ss]=v.useState(null),[sr,st]=v.useState(!1),[An,or]=v.useState(()=>{try{return window.innerWidth>1023}catch{return!0}}),[lt,Tn]=v.useState(()=>{try{const m=window.localStorage.getItem("rmm.topControlsCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=767}catch{return!1}}),[te,Mr]=v.useState(""),[Pn,zr]=v.useState(()=>{try{const m=window.localStorage.getItem("rmm.dockCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1023||window.innerHeight<=640}catch{return!1}}),[Vn,St]=v.useState(()=>{try{const m=window.localStorage.getItem("rmm.leftRailCollapsed");return m==="0"||m==="1"?m==="1":window.innerWidth<=1366}catch{return!1}}),Gn=v.useRef(b),Mn=v.useRef(we),Sr=v.useRef(null);v.useEffect(()=>{Gn.current=b},[b]),v.useEffect(()=>{Mn.current=we},[we]),v.useEffect(()=>{var m;Sr.current=(m=Pe==null?void 0:Pe.machine)!=null&&m.id?Number(Pe.machine.id):null},[(lr=Pe==null?void 0:Pe.machine)==null?void 0:lr.id]);const[Gt,mn]=v.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});v.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Gt||"ALL")}catch{}},[Gt]),v.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",Pn?"1":"0")}catch{}},[Pn]),v.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",lt?"1":"0")}catch{}},[lt]),v.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Vn?"1":"0")}catch{}},[Vn]);const[qn,os]=v.useState(Date.now()),[Ts,is]=v.useState(()=>Date.now()),[as,Lr]=v.useState({furniture:!0,labels:!0}),[jr,Ps]=v.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),gn=v.useCallback((m="")=>{const M=sm();M&&Me.logout(M),Vu(null),s({token:null,user:null,checking:!1}),be(!1),x([]),H([]),Z("MAP"),ke(null),B([]),Ne([]),l(m)},[]),at=v.useCallback(async()=>{if(e.token)try{await Me.downloadAgentInstaller(e.token)}catch(m){(m==null?void 0:m.status)===401&&gn("Sua sessão expirou. Faça login novamente.")}},[e.token,gn]),ii=v.useCallback(async(m,M)=>{const S=await Me.login(m,M);return Vu(S.token),l(""),s({token:S.token,user:S.user,checking:!1}),S},[]);v.useEffect(()=>{const m=sm();if(!m){s({token:null,user:null,checking:!1});return}Me.getMe(m).then(M=>{s({token:m,user:M.user,checking:!1})}).catch(()=>{Vu(null),s({token:null,user:null,checking:!1})})},[]);const ir=((mo=e.user)==null?void 0:mo.role)==="ADMIN_N2"||((Fs=e.user)==null?void 0:Fs.role)==="TECH_N1",Kn=(m,M=null)=>{Ps({isOpen:!0,mode:m,targetSector:M})},ar=()=>{Ps(m=>({...m,isOpen:!1}))};v.useEffect(()=>{const m=setInterval(()=>os(Date.now()),1e3),M=setInterval(()=>is(Date.now()),3e4);return()=>{clearInterval(m),clearInterval(M)}},[]);const uo=m=>{Lr(M=>({...M,[m]:!M[m]}))},ot=v.useCallback(async(m,M,S)=>{var L;try{const[Q,le,Oe,cr,ut,On]=await Promise.all([Me.getUnits(m),Me.getMachines(m),Me.getTaskCatalog(m),Me.getAlerts(m),Me.getNetworkDevices(m).catch(()=>({devices:[],open_alerts:[]})),Me.getEnergyOverview(m,{days:30}).catch(()=>null)]),ps=le.machines||[],xo=ps.filter(Cr=>Number(Cr.unit_id)===Number(M));if(x(Q.units||[]),H(ps),w(Oe.tasks||[]),Ne(cr.alerts||[]),Wt(ut.devices||[]),Et(ut.open_alerts||[]),On!=null&&On.by_unit){const Cr={};for(const yo of On.by_unit)Cr[Number(yo.unit_id)]=yo;$n(Cr)}const Hs=S&&xo.some(Cr=>Cr.id===Number(S))?S:((L=xo[0])==null?void 0:L.id)||null;if(Hs){const[Cr,yo]=await Promise.all([Me.getMachineDiagnostics(m,Hs),Me.getMachineMessages(m,Hs).catch(()=>({messages:[]}))]);ke(Cr),B(yo.messages||[])}else ke(null),B([])}catch(Q){if((Q==null?void 0:Q.status)===401){gn("Sua sessão expirou. Faça login novamente.");return}throw Q}},[gn]);v.useEffect(()=>{e.token&&Me.getAgentVersionInfo().then(m=>oe(m)).catch(()=>{})},[e.token]),v.useEffect(()=>{if(!e.token)return;const m=e.token,M=Ly(m,{onConnect:()=>be(!0),onDisconnect:()=>be(!1),onMachineUpdated:S=>{const L=Number(Gn.current),Q=Number(S.unit_id),le=L>0&&Q===L;H(Oe=>Oe.some(ut=>ut.id===S.id)?Oe.map(ut=>ut.id===S.id?S:ut):[...Oe,S]),ke(Oe=>!Oe||!Oe.machine?Oe:Oe.machine.id===S.id?le?{...Oe,machine:S}:null:Oe),Me.getUnits(m).then(Oe=>x(Oe.units||[])).catch(()=>{})},onMachineDeleted:({id:S})=>{H(L=>L.filter(Q=>Q.id!==Number(S))),ke(L=>{var Q;return((Q=L==null?void 0:L.machine)==null?void 0:Q.id)===Number(S)?null:L}),Me.getUnits(m).then(L=>x(L.units||[])).catch(()=>{})},onAlertTriggered:S=>{Ne(L=>[S,...L.filter(Q=>Q.id!==S.id).slice(0,99)])},onTaskUpdated:S=>{S&&$e({event:S,nonce:Date.now()});const L=Mn.current;S&&S.machine_id&&ke(Q=>{var ut;if(!Q||Number((ut=Q.machine)==null?void 0:ut.id)!==Number(S.machine_id))return Q;const le=Q.tasks||[],cr=le.some(On=>On.task_id===S.task_id)?le.map(On=>On.task_id===S.task_id?S:On):[S,...le];return{...Q,tasks:cr}}),S!=null&&S.machine_id&&Number(S.machine_id)===Number(L)&&Me.getMachineDiagnostics(m,S.machine_id).then(Q=>{Number(Mn.current)===Number(S.machine_id)&&ke(Q)}).catch(()=>{})},onAgentMessage:S=>{if(!S||!S.machine_id)return;const L=Number(S.machine_id);K({event:S,nonce:Date.now()}),H(le=>le.map(Oe=>Number(Oe.id)!==L?Oe:S.direction==="CLIENT_TO_SERVER"?{...Oe,pending_messages_count:Math.max(0,Number(Oe.pending_messages_count||0))+1,last_client_message_at:S.created_at||new Date().toISOString(),last_client_message_id:S.id||Oe.last_client_message_id||null}:S.direction==="SERVER_TO_CLIENT"?{...Oe,pending_messages_count:0}:Oe)),ke(le=>!(le!=null&&le.machine)||Number(le.machine.id)!==L?le:S.direction==="CLIENT_TO_SERVER"?{...le,machine:{...le.machine,pending_messages_count:Math.max(0,Number(le.machine.pending_messages_count||0))+1,last_client_message_at:S.created_at||new Date().toISOString(),last_client_message_id:S.id||le.machine.last_client_message_id||null}}:S.direction==="SERVER_TO_CLIENT"?{...le,machine:{...le.machine,pending_messages_count:0}}:le),Me.getUnits(m).then(le=>x(le.units||[])).catch(()=>{});const Q=Number(Mn.current||Sr.current||0);!Q||L!==Q||B(le=>S.id!==void 0&&le.some(Oe=>Oe.id===S.id)?le:[...le,S])},onAgentMessagesAck:S=>{if(!S||!S.machine_id)return;const L=Number(S.machine_id);se({event:S,nonce:Date.now()}),H(Q=>Q.map(le=>Number(le.id)===L?{...le,pending_messages_count:0}:le)),ke(Q=>Q!=null&&Q.machine&&Number(Q.machine.id)===L?{...Q,machine:{...Q.machine,pending_messages_count:0}}:Q),Me.getUnits(m).then(Q=>x(Q.units||[])).catch(()=>{})},onAgentMessagesDelivered:S=>{if(!S||!S.machine_id)return;const L=Number(S.machine_id);if(g({event:S,nonce:Date.now()}),Number(Mn.current)===L&&Array.isArray(S.message_ids)){const Q=new Set(S.message_ids.map(le=>Number(le)));B(le=>le.map(Oe=>Q.has(Number(Oe.id))?{...Oe,delivered_to_agent:1}:Oe))}},onUnitsUpdated:S=>{Array.isArray(S==null?void 0:S.units)&&x(S.units)},onAuditCreated:S=>{S&&S.id&&U(S)},onPoliciesUpdated:()=>{et(S=>S+1)},onPolicyMachineSynced:()=>{et(S=>S+1)},onRemoteConfigUpdated:()=>{nt(S=>S+1)},onRemoteSessionUpdated:()=>{nt(S=>S+1)},onRemoteMachineUpdated:()=>{nt(S=>S+1)},onNetworkDeviceUpdated:S=>{if(Jt(L=>L+1),(S==null?void 0:S.action)==="deleted"&&S.device_id){Wt(L=>L.filter(Q=>Number(Q.id)!==Number(S.device_id)));return}S!=null&&S.device&&Wt(L=>L.some(le=>Number(le.id)===Number(S.device.id))?L.map(le=>Number(le.id)===Number(S.device.id)?S.device:le):[S.device,...L])},onNetworkDiscoveryCompleted:S=>{wr({...S,nonce:Date.now()})},onNetworkAlert:S=>{Jt(L=>L+1),S!=null&&S.alert&&Et(L=>{const Q=Number(S.alert.id);return S.action==="resolved"?L.filter(Oe=>Number(Oe.id)!==Q):L.some(Oe=>Number(Oe.id)===Q)?L.map(Oe=>Number(Oe.id)===Q?S.alert:Oe):[S.alert,...L]})},onNetworkProbeUpdated:()=>{Jt(S=>S+1)},onNetworkPrintUpdated:()=>{Jt(S=>S+1)},onEnergyUpdated:()=>{Ve(S=>S+1),Me.getEnergyOverview(m,{days:30}).then(S=>{if(S!=null&&S.by_unit){const L={};for(const Q of S.by_unit)L[Number(Q.unit_id)]=Q;$n(L)}}).catch(()=>{})},onPowerSchedulesUpdated:()=>{Un(S=>S+1)}});return()=>{M.close()}},[e.token]),v.useEffect(()=>{if(!e.token)return;ot(e.token,b,we).catch(()=>{});const m=setInterval(()=>{ot(e.token,b,we).catch(()=>{})},12e3);return()=>clearInterval(m)},[e.token,b,we,ot]),v.useEffect(()=>{h.length>0&&!h.some(m=>m.id===Number(b))&&(D(h[0].id),Te(null),W(null),ke(null))},[h,b]);const $t=v.useMemo(()=>A.filter(m=>Number(m.unit_id)===Number(b)),[A,b]),ln=v.useMemo(()=>Xt.filter(m=>Number(m.unit_id)===Number(b)),[Xt,b]),Ae=h.find(m=>m.id===Number(b))||h[0],jt=v.useMemo(()=>Wo((Ae==null?void 0:Ae.sectors)||[]),[Ae==null?void 0:Ae.sectors]),ls=jt.length>1,Or=v.useRef(Ae);Or.current=Ae,v.useEffect(()=>{Re(jt.length>1?"ALL":jt[0]||1)},[Ae==null?void 0:Ae.id,jt.length]);const kr=v.useCallback(m=>{var L;if(!(m!=null&&m.sector_id))return;const M=((L=Or.current)==null?void 0:L.sectors)||[];if(Wo(M).length<=1)return;const S=M.find(Q=>Number(Q.id)===Number(m.sector_id));S&&Re(br(S))},[]),cn=$t.find(m=>m.id===Number(we))||$t[0]||null,Nr=v.useMemo(()=>((Ae==null?void 0:Ae.sectors)||[]).find(m=>m.id===Number(ne))||null,[Ae,ne]),zn=(ci=e.user)!=null&&ci.id?`rmm.seenAlertKeys.${e.user.id}`:"rmm.seenAlertKeys.anon",[Er,cs]=v.useState([]);v.useEffect(()=>{try{const m=window.localStorage.getItem(zn),M=m?JSON.parse(m):[];cs(Array.isArray(M)?M:[])}catch{cs([])}},[zn]);const _r=v.useMemo(()=>{const m=[];for(const M of O)M.status!=="RESOLVED"&&m.push(`alert:${M.id||M.incident_key}`);for(const M of hn)M.status!=="RESOLVED"&&m.push(`net:${M.id}`);for(const M of A){const S=Wu(M,qn);if(!S.isInactive24h)continue;O.some(Q=>Number(Q.machine_id)===Number(M.id)&&Q.metric_name==="INACTIVITY_24H"&&Q.status!=="RESOLVED")||m.push(`inact:${M.id}:${S.mode||"IDLE"}`)}return m},[O,hn,A,qn]),_=v.useMemo(()=>new Set(Er),[Er]),q=v.useMemo(()=>_r.filter(m=>!_.has(m)).length,[_r,_]),ye=v.useCallback(()=>{_r.length!==0&&cs(m=>{const M=new Set(m);let S=!1;for(const Q of _r)M.has(Q)||(M.add(Q),S=!0);if(!S)return m;const L=Array.from(M).slice(-400);try{window.localStorage.setItem(zn,JSON.stringify(L))}catch{}return L})},[_r,zn]),Se=v.useMemo(()=>A.reduce((m,M)=>m+Math.max(0,Number(M.pending_messages_count||0)),0),[A]);v.useEffect(()=>{document.title=Se>0?`(${Se}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[Se]);const qe=Ts,Ue=v.useMemo(()=>v1($t,qe),[$t,qe]),Be=v.useMemo(()=>{let m=$t;if(ct!=="ALL"&&(m=m.filter(S=>b1(S,ct,qe))),!te.trim())return m;const M=te.toLowerCase();return m.filter(S=>String(S.hostname||"").toLowerCase().includes(M)||String(S.ip_address||"").toLowerCase().includes(M)||String(S.sector_name||"").toLowerCase().includes(M))},[$t,ct,qe,te]),Ot=h.reduce((m,M)=>{var S,L,Q,le,Oe;return{total:m.total+(((S=M.summary)==null?void 0:S.total)||0),NORMAL:m.NORMAL+(((L=M.summary)==null?void 0:L.NORMAL)||0),WARNING:m.WARNING+(((Q=M.summary)==null?void 0:Q.WARNING)||0),CRITICAL:m.CRITICAL+(((le=M.summary)==null?void 0:le.CRITICAL)||0),OFFLINE:m.OFFLINE+(((Oe=M.summary)==null?void 0:Oe.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function pt(m){const M=await Me.dispatchAuthorizedTask(e.token,m);return await ot(e.token,b,m.machineId),M}async function Ye(m,M){return(await Me.getApprovedPrinters(e.token,m,M)).printers||[]}async function qt(m){const M=await Me.refreshMachineTelemetryNow(e.token,m);return await ot(e.token,b,m),M}async function Ft(m){const M=await Me.updateMachineAgent(e.token,m);return await ot(e.token,b,m),M}async function _t(){f(m=>({...m,busy:!0,resultMsg:""}));try{const m=await Me.updateAllAgents(e.token);await ot(e.token,b,we),f({open:!0,busy:!1,resultMsg:m.message||"Ordem de atualização enviada para todas as máquinas."})}catch(m){f({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${m.message}`})}}async function xn(m,M){const S=await Me.sendMachineMessage(e.token,m,M);return await ot(e.token,b,m),S}const Fr=v.useCallback(async m=>{var S,L;if(!e.token||!m||((S=e.user)==null?void 0:S.role)!=="TECH_N1"&&((L=e.user)==null?void 0:L.role)!=="ADMIN_N2")return;const M=Number(m);H(Q=>Q.map(le=>Number(le.id)===M?{...le,pending_messages_count:0}:le)),ke(Q=>Q!=null&&Q.machine&&Number(Q.machine.id)===M?{...Q,machine:{...Q.machine,pending_messages_count:0}}:Q);try{await Me.ackMachineMessages(e.token,M),Me.getUnits(e.token).then(Q=>x(Q.units||[])).catch(()=>{})}catch{}},[e.token,(Ds=e.user)==null?void 0:Ds.role]);async function yn(m,{unitId:M,sectorId:S}){const L=await Me.updateMachineLocation(e.token,m,{unitId:M,sectorId:S}),Q=z==="MAP"?Number(M):b;return z==="MAP"&&D(Number(M)),await ot(e.token,Q,m),L}async function bn(m,M){const S=await Me.revokeMachine(e.token,m,M,M?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await ot(e.token,b,we),S}const It=v.useCallback(()=>{or(!0);try{window.innerWidth<=1366&&St(!0)}catch{}},[]);v.useEffect(()=>{if(!sr)return;const m=M=>{M.key==="Escape"&&st(!1)};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[sr]);function it(m){if(!m)return;const M=h.find(S=>Number(S.id)===Number(m.unit_id));if(m.unit_id&&D(Number(m.unit_id)),M&&Wo(M.sectors||[]).length>1){const S=(M.sectors||[]).find(L=>Number(L.id)===Number(m.sector_id));S&&setTimeout(()=>Re(br(S)),0)}W(Number(m.id)),Te(null),fe("FOCUS"),Z("MAP"),It()}function kt(m){m&&(D(Number(m.id)),mn(Zo(m)),W(null),Te(null),Qt("ALL"),ke(null),fe("ISO"),Z("MAP"))}function Ln(m,M){!m||!M||(D(Number(m.id)),mn(Zo(m)),W(Number(M.id)),I({machineId:Number(M.id),nonce:Date.now()}),Z("MESSAGES"))}const po=v.useCallback(m=>{m&&(W(m.id),kr(m),It(),Ze.current!=="FIRST_PERSON"&&(Te(null),fe("FOCUS")))},[kr,It]),us=v.useCallback(m=>{m&&(W(m.id),kr(m),It(),Ze.current!=="FIRST_PERSON"&&(Te(null),fe("FOCUS")),on({tab:"CHAT",nonce:Date.now()}))},[kr,It]),Dr=v.useCallback(m=>{var M;m&&(Wo(((M=Or.current)==null?void 0:M.sectors)||[]).length>1&&Re(br(m)),Te(Number(m.id)),fe("SECTOR"))},[]),Ms=v.useCallback(m=>{var M;m!=null&&m.id&&(Te(Number(m.id)),Wo(((M=Or.current)==null?void 0:M.sectors)||[]).length>1&&Re(br(m))),Xe(S=>S+1),fe("FIRST_PERSON")},[]),zs=v.useCallback(()=>{Te(null),fe("ISO")},[]),fo=v.useCallback(()=>{Ze.current!=="FREE"&&Ze.current!=="FIRST_PERSON"&&fe("FREE")},[]);v.useEffect(()=>{if(z!=="MAP"||me!=="FIRST_PERSON")return;const m=M=>{var L;if(M.key!=="Escape")return;const S=(((L=document.activeElement)==null?void 0:L.tagName)||"").toUpperCase();S==="INPUT"||S==="TEXTAREA"||S==="SELECT"||jr.open||d.open||(M.preventDefault(),zs())};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[z,me,jr.open,d.open,zs]);async function ca(m){await Me.deleteMachine(e.token,m),W(null),await ot(e.token,b,null)}async function Ul(m){var L;const M=await Me.createUnit(e.token,m);Array.isArray(M.units)&&x(M.units);const S=((L=M.unit)==null?void 0:L.id)||b;if(M.unit&&Gt!=="ALL"){const Q=Zo(M.unit);Q!==Gt&&mn(Q)}return D(S),W(null),Te(null),ke(null),fe("ISO"),await ot(e.token,S,null),M}async function Ls(m,M){const S=await Me.updateUnit(e.token,m,M);return Array.isArray(S.units)&&x(S.units),await ot(e.token,b,we),S}const[ds,Br]=v.useState(!1),Os=v.useMemo(()=>{const m=(Ae==null?void 0:Ae.sectors)||[];if(m.length<2)return{hasWarning:!1,reason:""};const M=Wo(m);for(const S of M){const L=m.filter(le=>br(le)===S),Q=sg(L,S);if(Q.hasLayoutWarning)return{hasWarning:!0,reason:Q.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[Ae]);async function Wl(m){const M=await Me.applyCorporateTemplate(e.token,m);return Array.isArray(M.units)&&x(M.units),Re("ALL"),Te(null),fe("ISO"),await ot(e.token,Number(m),null),M}async function ua(m,M=null){Br(!0);try{const S=await Me.reorganizeUnitLayout(e.token,m,{floorLevel:M});return Array.isArray(S.units)&&x(S.units),Te(null),me==="FIRST_PERSON"&&fe("ISO"),await ot(e.token,Number(m),we),S}finally{Br(!1)}}async function ai(m,M){var le;const S=await Me.deleteUnit(e.token,m,M),L=Array.isArray(S.units)?S.units:[];x(L);const Q=S.target_unit_id||((le=L[0])==null?void 0:le.id)||1;return D(Q),W(null),Te(null),ke(null),fe("ISO"),await ot(e.token,Q,null),S}async function ho(m,M){var L;const S=await Me.createSector(e.token,m,M);return Array.isArray(S.units)&&x(S.units),(L=S.sector)!=null&&L.id&&(Te(S.sector.id),fe("SECTOR")),await ot(e.token,b,we),S}async function li(m,M){const S=await Me.updateSector(e.token,m,M);return Array.isArray(S.units)&&x(S.units),await ot(e.token,b,we),S}async function da(m,M){const S=await Me.deleteSector(e.token,m,M);return Array.isArray(S.units)&&x(S.units),Number(ne)===Number(m)&&(Te(null),fe("ISO")),await ot(e.token,b,we),S}return e.checking?r.jsxs(vl,{theme:pe,children:[r.jsx(wl,{}),r.jsx(ld,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?r.jsxs(vl,{theme:pe,children:[r.jsx(wl,{}),r.jsx(m1,{onAuthenticated:ii,sessionNotice:i})]}):r.jsxs(vl,{theme:pe,children:[r.jsx(wl,{}),z==="MAP"&&r.jsx(v.Suspense,{fallback:r.jsx(ld,{children:"Carregando Gêmeo Digital 3D..."}),children:r.jsx(nv,{activeUnit:Ae,machines:$t,networkDevices:ln,selectedMachine:cn,selectedNetworkDeviceId:Rn,selectedSector:Nr,activeFloor:xe,activeFilter:ct,nowTimestamp:qe,cameraMode:me,fpEntryNonce:P,qualityMode:We,sceneLayers:as,onUserOrbit:fo,onSelectMachine:po,onSelectNetworkDevice:m=>G((m==null?void 0:m.id)||null),onOpenMachineChat:us,onSelectSector:Dr,onEnterSector:Ms,onExitToOverview:zs})}),r.jsxs(cv,{children:[r.jsxs(uv,{children:[r.jsxs(tm,{children:[r.jsx(Al,{size:26}),r.jsxs("div",{className:"brand-copy","data-compact-map":z==="MAP"?"true":"false",children:[r.jsxs("span",{className:"brand-title-row",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx(Fu,{className:"brand-dot-inline",$color:V?pe.colors.status.NORMAL:pe.colors.status.WARNING,title:V?"Tempo real ativo":"Reconectando"})]}),r.jsxs("span",{className:"brand-status",children:[r.jsx(Fu,{$color:V?pe.colors.status.NORMAL:pe.colors.status.WARNING}),r.jsx("span",{children:V?"Tempo real ativo":"Reconectando"})]})]})]}),r.jsx(to,{"aria-hidden":"true"}),r.jsxs(dv,{"aria-label":"Módulos do Pulso RMM",children:[r.jsxs(Vo,{type:"button",$active:z==="NETWORK","aria-current":z==="NETWORK"?"page":void 0,onClick:()=>Z("NETWORK"),children:[r.jsx(Jo,{size:13}),r.jsx("span",{children:"Rede"})]}),r.jsxs(Vo,{type:"button",$active:z==="MAP","aria-current":z==="MAP"?"page":void 0,onClick:()=>Z("MAP"),children:[r.jsx(_u,{size:13}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(Vo,{type:"button",$active:z==="MESSAGES","aria-current":z==="MESSAGES"?"page":void 0,onClick:()=>Z("MESSAGES"),"data-testid":"nav-messages-tab",children:[r.jsx(no,{size:13}),r.jsx("span",{children:"Mensagens"}),Se>0&&r.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:Se})]}),r.jsxs(Vo,{type:"button",$active:z==="INVENTORY","aria-current":z==="INVENTORY"?"page":void 0,onClick:()=>Z("INVENTORY"),children:[r.jsx(Cu,{size:13}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(Vo,{type:"button",$active:z==="MONITORING","aria-current":z==="MONITORING"?"page":void 0,onClick:()=>Z("MONITORING"),"data-testid":"nav-monitoring-tab",children:[r.jsx(xh,{size:13}),r.jsx("span",{children:"Monitoramento"}),q>0&&r.jsx("span",{className:"m-badge","data-testid":"nav-monitoring-badge",children:q})]}),r.jsxs(Vo,{type:"button",$active:z==="SETTINGS","aria-current":z==="SETTINGS"?"page":void 0,onClick:()=>Z("SETTINGS"),children:[r.jsx(yh,{size:13}),r.jsx("span",{children:"Configurações"})]})]}),z==="MAP"?r.jsxs(r.Fragment,{children:[r.jsx(to,{"aria-hidden":"true"}),r.jsxs(hv,{"aria-label":"Unidades de Saúde",children:[r.jsx(Db,{units:h,selectedUnitId:b,neighborhoodFilter:Gt,onNeighborhoodFilterChange:mn,onSelectUnit:m=>{D(m),W(null),Te(null),Qt("ALL"),ke(null),fe("ISO")}}),ir&&r.jsxs(mv,{children:[r.jsx(Gi,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>Kn("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:r.jsx(Eu,{size:14})}),Ae&&r.jsx(Gi,{type:"button",$iconOnly:!0,onClick:()=>Kn("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:r.jsx(_l,{size:14})})]})]})]}):r.jsx("div",{style:{flex:1}}),r.jsxs(gv,{children:[r.jsxs(Gi,{type:"button",onClick:at,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[r.jsx(mh,{size:14}),r.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Bs=e.user)==null?void 0:Bs.role)==="ADMIN_N2"&&r.jsxs(Gi,{type:"button",$accent:!0,onClick:()=>f({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[r.jsx(id,{size:14}),r.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),r.jsx(to,{"aria-hidden":"true"}),r.jsxs(wv,{title:e.user.email,children:[r.jsx("span",{className:"u-avatar",children:em(e.user.name)}),r.jsxs("div",{className:"u-meta",children:[r.jsx("span",{className:"u-name",children:ad(e.user.name)}),r.jsx("span",{className:"u-role",children:Zh[e.user.role]||e.user.role})]}),r.jsx(Ki,{type:"button",$danger:!0,onClick:()=>gn(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:r.jsx(gh,{size:14})})]})]}),r.jsxs(xv,{type:"button","data-mobile-menu-btn":"true",$dotColor:q>0?"#C81E1E":"#0F766E",onClick:()=>st(!0),"aria-label":"Abrir menu de navegação","aria-expanded":sr,children:[r.jsx(wh,{size:19}),(q>0||Se>0)&&r.jsx("span",{className:"menu-dot","aria-hidden":"true"})]})]}),z==="MAP"?r.jsxs(Sv,{children:[r.jsxs(jv,{children:[r.jsxs(Ev,{children:[r.jsx(Iv,{children:lt?r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{fontFamily:pe.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:pe.colors.textSecondary,padding:"0 8px"},children:`3D · ${me}`}),r.jsxs(Hn,{type:"button",onClick:()=>Tn(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[r.jsx(Cl,{size:14}),r.jsx("span",{children:"Visualização"})]})]}):r.jsxs(r.Fragment,{children:[r.jsx(Hn,{type:"button",$active:me==="ISO",onClick:()=>{Te(null),fe("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),r.jsx(Hn,{type:"button",$active:me==="TOP",onClick:()=>fe("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),r.jsxs(Hn,{type:"button",$active:me==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(me==="FIRST_PERSON")zs();else{const m=Nr||((Ae==null?void 0:Ae.sectors)||[]).find(M=>Number(M.id)===Number(cn==null?void 0:cn.sector_id))||((Ae==null?void 0:Ae.sectors)||[])[0]||null;Ms(m)}},title:me==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[r.jsx(vh,{size:13}),r.jsx("span",{children:me==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),r.jsx(Hn,{type:"button",$active:me==="FOCUS",onClick:()=>fe("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),r.jsx(Hn,{type:"button",$active:me==="ORBIT",onClick:()=>fe(m=>m==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),ls&&r.jsxs(r.Fragment,{children:[r.jsx(to,{"aria-hidden":"true"}),r.jsxs(Hn,{type:"button","data-floor-btn":"ALL",$active:xe==="ALL",onClick:()=>{Re("ALL"),Te(null),(me==="FIRST_PERSON"||me==="SECTOR")&&fe("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",jt.length,")"]}),jt.map(m=>r.jsxs(Hn,{type:"button","data-floor-btn":String(m),$active:Number(xe)===m,onClick:()=>{Re(m),Te(null),(me==="FIRST_PERSON"||me==="SECTOR")&&fe("ISO")},title:`Exibir ${m}º andar em corte aberto`,children:[m,"º Andar"]},`fl-btn-${m}`))]}),r.jsx(to,{"aria-hidden":"true"}),r.jsxs(Hn,{type:"button",$active:as.furniture,onClick:()=>uo("furniture"),title:"Alternar mobiliário 3D",children:[r.jsx(By,{size:13}),r.jsx("span",{children:"Mobiliário"})]}),r.jsxs(Hn,{type:"button",$active:as.labels,onClick:()=>uo("labels"),title:"Alternar rótulos das estações",children:[r.jsx(Hy,{size:13}),r.jsx("span",{children:"Rótulos"})]}),r.jsxs(Hn,{type:"button","data-quality-toggle":"true",$active:We==="HIGH",onClick:()=>{He(m=>{const M=m==="HIGH"?"BALANCED":m==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",M)}catch{}return M})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[r.jsx(Xm,{size:13}),r.jsx("span",{children:We==="HIGH"?"Realista":We==="BALANCED"?"Equilibrado":"Fluido"})]}),((ui=e.user)==null?void 0:ui.role)==="ADMIN_N2"&&Ae&&Os.hasWarning&&r.jsxs(r.Fragment,{children:[r.jsx(to,{"aria-hidden":"true"}),r.jsxs(Hn,{type:"button","data-reorganize-layout":"true",disabled:ds,onClick:()=>ua(Ae.id),title:`${Os.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[r.jsx(ao,{size:13}),r.jsx("span",{children:ds?"Organizando...":"Organizar corredores"})]})]}),r.jsx(to,{"aria-hidden":"true"}),r.jsx(Hn,{type:"button",onClick:()=>Tn(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:r.jsx(Cl,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!lt||ct!=="ALL")&&r.jsxs(_v,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[x1.filter(m=>m.id!=="IDLE"||Ue.supportsIdleCount>0||Ue.idle>0).map(m=>{const M={ALL:Ue.total,ONLINE:Ue.online,WARNING:Ue.warning,CRITICAL:Ue.critical,OFFLINE:Ue.offline,OFFLINE_24H:Ue.offline24h,IDLE:Ue.idle,MESSAGES:Ue.withMessages},S={ALL:{dot:pe.colors.textSecondary,tone:pe.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:wt.NORMAL.accent,tone:wt.NORMAL.text,bg:wt.NORMAL.pillBg},WARNING:{dot:wt.WARNING.accent,tone:wt.WARNING.text,bg:wt.WARNING.pillBg},CRITICAL:{dot:wt.CRITICAL.accent,tone:wt.CRITICAL.text,bg:wt.CRITICAL.pillBg},OFFLINE:{dot:wt.OFFLINE.accent,tone:wt.OFFLINE.text,bg:wt.OFFLINE.pillBg},OFFLINE_24H:{dot:wt.OFFLINE_24H.accent,tone:wt.OFFLINE_24H.text,bg:wt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Zi,tone:Zi,bg:"rgba(15, 118, 110, 0.12)"}},L=S[m.id]||S.ALL,Q=M[m.id]??0,le=ct===m.id;return r.jsxs(Cv,{type:"button","data-map-filter":m.id,$active:le,$zero:Q===0&&m.id!=="ALL",$dot:L.dot,$tone:L.tone,$activeBg:L.bg,"aria-pressed":le,onClick:()=>Qt(Oe=>Oe===m.id&&m.id!=="ALL"?"ALL":m.id),children:[m.id==="MESSAGES"?r.jsx(no,{size:11}):m.id==="OFFLINE_24H"?r.jsx(As,{size:11}):m.id==="IDLE"?r.jsx(bh,{size:11}):m.id==="CRITICAL"?r.jsx(qy,{size:11}):r.jsx("span",{className:"f-dot"}),r.jsx("span",{children:m.label}),r.jsx("span",{className:"f-cnt",children:Q})]},m.id)}),ct!=="ALL"&&r.jsxs(Uu,{type:"button",onClick:()=>Qt("ALL"),title:"Limpar filtro e voltar à visão geral",children:[r.jsx(hh,{size:11}),r.jsx("span",{children:"Limpar"})]})]})]}),r.jsxs(Rv,{children:[(()=>{const M=[...$t.map(L=>({machine:L,info:Wu(L,qn)})).filter(({info:L})=>L.isInactive24h).filter(({machine:L})=>!O.some(Q=>Number(Q.machine_id)===Number(L.id)&&Q.metric_name==="INACTIVITY_24H"&&Q.status!=="RESOLVED")).map(({machine:L,info:Q})=>({id:`live-inact-${L.id}`,machine_id:L.id,hostname:L.hostname,unit_name:L.unit_name||(Ae==null?void 0:Ae.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:Q.mode==="OFFLINE"?`Sem comunicação há ${Go(Q.seconds)} (>24h).`:`Ligado sem interação há ${Go(Q.seconds)} (>24h).`})),...O],S=M.filter(L=>L.status!=="RESOLVED").length;return Vn?r.jsxs(Av,{type:"button",onClick:()=>St(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[r.jsx(Uy,{size:15}),r.jsx("span",{children:"Painel"}),S>0&&r.jsx("span",{className:"alert-pill",children:S})]}):r.jsxs(Tv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[r.jsxs(Bu,{children:[r.jsxs(Hu,{children:[r.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),r.jsxs("div",{className:"sec-actions",children:[r.jsxs("span",{className:"sec-meta",title:`Total global: ${Ot.total} PCs`,children:[Ue.total," PCs"]}),r.jsx(Ki,{type:"button",onClick:()=>St(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:r.jsx(Ed,{size:14})})]})]}),r.jsxs(Pv,{children:[r.jsxs(hl,{$color:pe.colors.status.NORMAL,children:[r.jsx("span",{className:"num",children:Ue.online}),r.jsx("span",{className:"lbl",children:"Online"})]}),r.jsxs(hl,{$color:pe.colors.status.WARNING,children:[r.jsx("span",{className:"num",children:Ue.warning}),r.jsx("span",{className:"lbl",children:"Atenção"})]}),r.jsxs(hl,{$color:pe.colors.status.CRITICAL,children:[r.jsx("span",{className:"num",children:Ue.critical}),r.jsx("span",{className:"lbl",children:"Crítico"})]}),r.jsxs(hl,{$color:pe.colors.status.OFFLINE,children:[r.jsx("span",{className:"num",children:Ue.offline}),r.jsx("span",{className:"lbl",children:"Offline"})]})]}),(Ue.offline24h>0||Ue.totalPendingMessages>0||Ue.idle>0)&&r.jsxs($v,{children:[Ue.offline24h>0&&r.jsxs(Du,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>Qt(L=>L==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[r.jsx(As,{size:11}),r.jsxs("span",{children:["Offline >24h: ",r.jsx("strong",{children:Ue.offline24h})]})]}),Ue.totalPendingMessages>0&&r.jsxs(Du,{type:"button",$color:Zi,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>Qt(L=>L==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[r.jsx(no,{size:11}),r.jsxs("span",{children:["Mensagens: ",r.jsx("strong",{children:Ue.totalPendingMessages})]})]}),Ue.idle>0&&r.jsxs(Du,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>Qt(L=>L==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[r.jsx(bh,{size:11}),r.jsxs("span",{children:["Ociosos: ",r.jsx("strong",{children:Ue.idle})]})]})]})]}),r.jsxs(Bu,{children:[r.jsxs(Hu,{children:[r.jsxs("span",{className:"sec-title",children:["Setores",r.jsxs("span",{className:"sec-meta",children:["(",((Ae==null?void 0:Ae.sectors)||[]).length,")"]})]}),r.jsxs("div",{className:"sec-actions",children:[ne&&r.jsxs(Uu,{type:"button",onClick:()=>{Te(null),fe("ISO")},title:"Voltar para a visão geral da maquete",children:[r.jsx(hh,{size:12}),r.jsx("span",{children:"Geral"})]}),ir&&Ae&&r.jsxs(Uu,{type:"button",onClick:()=>Kn("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[r.jsx(Eu,{size:12}),r.jsx("span",{children:"Setor"})]})]})]}),((Ae==null?void 0:Ae.sectors)||[]).length===0?r.jsxs(nm,{children:["Nenhum setor cadastrado."," ",ir&&'Use "+ Setor" para adicionar uma sala.']}):r.jsx(Mv,{children:(ls?jt:[null]).map(L=>{const Q=L===null?(Ae==null?void 0:Ae.sectors)||[]:((Ae==null?void 0:Ae.sectors)||[]).filter(le=>br(le)===L);return r.jsxs(Ut.Fragment,{children:[L!==null&&r.jsxs("button",{type:"button",onClick:()=>{Re(L),Te(null),fe("ISO")},style:{border:"none",background:Number(xe)===L?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(xe)===L?pe.colors.brandPrimary:pe.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:L>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[r.jsx("span",{children:L===1?"1º Andar (Térreo)":`${L}º Andar`}),r.jsxs("span",{children:[Q.length," salas"]})]}),Q.map(le=>{const Oe=$t.filter(ut=>Number(ut.sector_id)===Number(le.id)),cr=ne===le.id;return r.jsxs(zv,{$selected:cr,onClick:()=>{cr?(Te(null),fe("ISO")):(ls&&Re(br(le)),Te(le.id),fe("SECTOR"))},title:`Filtrar e aproximar no setor ${ge(le.name)}`,children:[r.jsxs("div",{className:"s-info",children:[r.jsx("div",{className:"s-name",children:ge(le.name)}),r.jsx("div",{className:"s-code",children:le.code})]}),r.jsxs("div",{className:"s-right",children:[r.jsx("span",{className:"s-count",children:Oe.length}),r.jsxs("div",{className:"s-controls",children:[r.jsx(Ki,{type:"button",title:`Entrar em ${ge(le.name)} (1ª pessoa)`,"aria-label":`Entrar em ${ge(le.name)} em primeira pessoa`,onClick:ut=>{ut.stopPropagation(),Ms(le)},children:r.jsx(vh,{size:13})}),ir&&r.jsxs(r.Fragment,{children:[r.jsx(Ki,{type:"button",title:`Editar setor ${ge(le.name)}`,"aria-label":`Editar setor ${ge(le.name)}`,onClick:ut=>{ut.stopPropagation(),Kn("EDIT_SECTOR",le)},children:r.jsx(_l,{size:13})}),r.jsx(Ki,{type:"button",$danger:!0,title:`Excluir setor ${ge(le.name)}`,"aria-label":`Excluir setor ${ge(le.name)}`,onClick:ut=>{ut.stopPropagation(),Kn("DELETE_SECTOR",le)},children:r.jsx(Tl,{size:13})})]})]})]})]},le.id)})]},`rail-fl-${L??"all"}`)})})]}),r.jsxs(Bu,{children:[r.jsxs(Hu,{children:[r.jsx("span",{className:"sec-title",children:"Alertas recentes"}),r.jsxs("span",{className:"sec-meta",children:[S," ",S===1?"ativo":"ativos"]})]}),M.length===0?r.jsx(nm,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):M.slice(0,5).map(L=>r.jsxs(Lv,{type:"button",$severity:L.severity,$clickable:!!L.machine_id,onClick:()=>{L.machine_id&&(W(Number(L.machine_id)),fe("FOCUS"),It())},title:L.machine_id?"Clique para focar esta estação":void 0,children:[r.jsxs("div",{className:"a-top",children:[r.jsx("span",{children:ge(L.hostname||`PC #${L.machine_id}`)}),r.jsx("span",{className:"a-tag",children:L.metric_name==="INACTIVITY_24H"&&L.status!=="RESOLVED"?"Inativo >24h":L.status||L.severity})]}),r.jsx("div",{className:"a-msg",children:ge(L.message)}),r.jsxs("div",{className:"a-meta",children:[ge(L.unit_name||""),L.external_ticket_id?` · #${L.external_ticket_id}`:""]})]},L.id||L.incident_key))]})]})})(),!An&&(Pe==null?void 0:Pe.machine)&&r.jsxs(Nv,{type:"button","data-drawer-reopen":"true",onClick:()=>It(),title:`Abrir inspetor de ${ge(Pe.machine.hostname)}`,children:[r.jsx(ra,{size:14}),r.jsx("span",{children:ge(Pe.machine.hostname)})]})]}),r.jsxs(Ov,{children:[r.jsxs(Fv,{type:"button",$collapsed:Pn,onClick:()=>zr(m=>!m),"aria-expanded":!Pn,"aria-controls":"rmm-bottom-dock","aria-label":Pn?"Expandir lista de computadores":"Recolher lista de computadores",children:[r.jsx("span",{className:"arrow","aria-hidden":"true",children:r.jsx(Cl,{size:13})}),r.jsx("span",{children:Pn?`${$t.length} ${$t.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),r.jsxs(Dv,{id:"rmm-bottom-dock",$collapsed:Pn,"aria-hidden":Pn,children:[r.jsxs(Bv,{children:[r.jsxs("div",{children:[r.jsx("div",{className:"dock-title",children:ge((Ae==null?void 0:Ae.name)||"Unidade")}),r.jsxs("div",{className:"dock-sub",children:[Be.length," de ",$t.length," estações"]})]}),r.jsxs("div",{className:"search-wrap",children:[r.jsx("span",{className:"search-icon",children:r.jsx(qm,{size:13})}),r.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:te,onChange:m=>Mr(m.target.value)})]})]}),Be.length===0&&r.jsxs("div",{style:{fontSize:"0.78rem",color:pe.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),r.jsx("button",{type:"button",onClick:at,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:pe.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),Be.map(m=>{const M=pe.colors.status[m.health_status]||pe.colors.status.NORMAL,S=(cn==null?void 0:cn.id)===m.id,L=Math.min(100,Math.max(0,Number(m.cpu_usage_pct||0))),Q=Math.min(100,Math.max(0,Number(m.ram_usage_pct||0))),le=Math.min(100,Math.max(0,Number(m.disk_usage_pct||0))),Oe=Math.max(0,Math.floor(Number(m.idle_seconds||0))),cr=vd(m.agent_version,"2.3.0"),ut=Wu(m,qn),On=m.last_seen_at?Math.max(0,Math.floor((qn-new Date(m.last_seen_at).getTime())/1e3)):0,ps=ut.isInactive24h?`Inativo >24h (${Go(ut.seconds)})`:m.health_status==="OFFLINE"?`Desligado há ${Go(On)}`:cr?`Ativo (${m.agent_version||"2.2.0"})`:Oe<180?`Em uso (${Go(Oe)})`:`Ocioso há ${Go(Oe)}`,xo=ut.isInactive24h?pe.colors.status.CRITICAL:m.health_status==="OFFLINE"?pe.colors.status.OFFLINE:Oe<180?pe.colors.status.NORMAL:pe.colors.status.WARNING,Hs=m.health_status==="NORMAL"?"Online":m.health_status==="WARNING"?"Atenção":m.health_status==="CRITICAL"?"Crítico":"Offline";return r.jsxs(Hv,{type:"button",$selected:S,$inact:ut.isInactive24h,$prnOk:!!m.spooler_running,onClick:()=>{W(m.id),kr(m),fe("FOCUS"),It()},children:[r.jsxs("div",{className:"n-top",children:[r.jsxs("span",{className:"n-sector",children:[r.jsx(Fu,{$color:M}),m.sector_code]}),r.jsx("span",{children:Hs})]}),r.jsxs("div",{className:"n-host",children:[r.jsx("span",{children:m.hostname}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(m.pending_messages_count||0)>0&&r.jsxs("span",{title:`${m.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Zi,fontSize:"0.64rem",fontWeight:700},children:[r.jsx(no,{size:10}),m.pending_messages_count]}),r.jsx("span",{className:"n-prn",title:m.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:r.jsx(Rs,{size:13})})]})]}),r.jsxs("div",{className:"n-metrics",children:["CPU ",L.toFixed(0),"% · RAM ",Q.toFixed(0),"% · ",m.ip_address]}),r.jsxs("div",{className:"n-activity",style:{color:xo},children:[ut.isInactive24h&&r.jsx(ao,{size:12}),r.jsx("span",{children:ps})]}),r.jsxs("div",{className:"n-bars",children:[r.jsx("div",{className:"bar-track",title:`CPU: ${L.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${L}%`,background:pe.colors.status.NORMAL}})}),r.jsx("div",{className:"bar-track",title:`RAM: ${Q.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${Q}%`,background:pe.colors.brandPrimaryLight}})}),r.jsx("div",{className:"bar-track",title:`Disco: ${le.toFixed(0)}%`,children:r.jsx("i",{style:{width:`${le}%`,background:pe.colors.status.OFFLINE}})})]})]},m.id)})]})]})]}),(!Vn||An&&Pe)&&r.jsx(kv,{onClick:()=>{St(!0),or(!1)},"aria-hidden":"true"}),An&&Pe&&r.jsx(ib,{token:e.token,diagnostics:Pe,units:h,chatMessages:$,taskCatalog:Y,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:En,policySyncNonce:an,remoteSyncNonce:Lt,energySyncNonce:Zt,onManageMachinePolicies:m=>{yt("POLICIES"),ss(m||null),Z("SETTINGS")},onOpenRemoteSettings:()=>{yt("REMOTE"),Z("SETTINGS")},onDispatchTask:pt,onLoadPrinters:Ye,onRefreshTelemetryNow:qt,onUpdateMachineAgent:Ft,onSendMessage:xn,onAckMessages:Fr,onUpdateLocation:yn,onDeleteMachine:ca,onFocusCamera:()=>fe("FOCUS"),onClose:()=>or(!1)})]}):r.jsx(pv,{$lockScroll:z==="MESSAGES",children:r.jsxs(v.Suspense,{fallback:r.jsx(fv,{children:"Carregando módulo..."}),children:[z==="NETWORK"&&r.jsx(av,{units:h,allMachines:A,networkDevices:Xt,energyByUnit:Vt,nowTimestamp:qn,socketConnected:V,onOpenUnitInMap:kt,onOpenMachineChatInMap:Ln,onRefreshFleet:()=>ot(e.token,b,we)}),z==="MESSAGES"&&r.jsx(lv,{token:e.token,currentUser:e.user,units:h,allMachines:A,alerts:O,nowTimestamp:qn,targetMachineRequest:E,latestMessageEvent:ue,latestAckEvent:de,latestDeliveredEvent:ae,latestTaskEvent:he,onOpenMachineInMap:it,onRefreshUnits:()=>Me.getUnits(e.token).then(m=>x(m.units||[])).catch(()=>{})}),z==="INVENTORY"&&r.jsx(sv,{token:e.token,units:h,allMachines:A,networkDevices:Xt,networkSyncNonce:_n,latestDiscoveryEvent:In,currentUser:e.user,latestAgentVersion:(re==null?void 0:re.latest_version)||"2.10.0-native-exe",onOpenMachineInMap:it,onOpenUnitInMap:(m,M)=>{const S=h.find(L=>Number(L.id)===Number(m));S&&kt(S),M&&G(M)},onUpdateLocation:yn,onRevokeMachine:bn,onRefreshFleet:()=>ot(e.token,b,we)}),z==="MONITORING"&&r.jsx(ov,{token:e.token,units:h,allMachines:A,alerts:O,networkAlerts:hn,currentUser:e.user,latestAuditEvent:F,energySyncNonce:Zt,unseenAlertsCount:q,onMarkAlertsSeen:ye,onOpenMachineInMap:it,onOpenEnergySettings:()=>{Wn("TARIFF"),yt("ENERGY"),Z("SETTINGS")},onOpenPowerSchedules:()=>{Wn("SHUTDOWN"),yt("ENERGY"),Z("SETTINGS")},onRefreshFleet:()=>ot(e.token,b,we)}),z==="SETTINGS"&&r.jsx(iv,{token:e.token,currentUser:e.user,units:h,allMachines:A,agentInfo:re,onDownloadAgent:at,onRevokeMachine:bn,initialSection:Fe,energyInitialSubTab:Cn,policySyncNonce:an,remoteSyncNonce:Lt,powerSyncNonce:gt,policyTargetMachine:co,onClearPolicyTarget:()=>ss(null)})]})}),r.jsxs(vv,{"aria-label":"Navegação rápida móvel","data-mobile-bottom-nav":"true",children:[r.jsxs(qi,{type:"button",$active:z==="NETWORK",onClick:()=>{st(!1),Z("NETWORK")},children:[r.jsx(Jo,{size:18}),r.jsx("span",{children:"Rede"})]}),r.jsxs(qi,{type:"button",$active:z==="MAP",onClick:()=>{st(!1),Z("MAP")},children:[r.jsx(_u,{size:18}),r.jsx("span",{children:"Mapa"})]}),r.jsxs(qi,{type:"button",$active:z==="MESSAGES",$badgeTone:"msg",onClick:()=>{st(!1),Z("MESSAGES")},children:[r.jsx(no,{size:18}),r.jsx("span",{children:"Mensagens"}),Se>0&&r.jsx("span",{className:"b-badge",children:Se>99?"99+":Se})]}),r.jsxs(qi,{type:"button",$active:z==="INVENTORY",onClick:()=>{st(!1),Z("INVENTORY")},children:[r.jsx(Cu,{size:18}),r.jsx("span",{children:"Inventário"})]}),r.jsxs(qi,{type:"button",$active:z==="MONITORING"||z==="SETTINGS"||sr,onClick:()=>st(m=>!m),children:[r.jsx(wh,{size:18}),r.jsx("span",{children:"Mais"}),q>0&&r.jsx("span",{className:"b-badge",children:q>99?"99+":q})]})]}),sr&&r.jsx(yv,{"data-mobile-nav-backdrop":"true",onClick:()=>st(!1),children:r.jsxs(bv,{role:"dialog","aria-modal":"true","aria-label":"Menu de navegação Pulso RMM","data-mobile-nav-sheet":"true",onClick:m=>m.stopPropagation(),children:[r.jsxs("div",{className:"m-sheet-head",children:[r.jsxs(tm,{children:[r.jsx(Al,{size:24}),r.jsxs("div",{className:"brand-copy",children:[r.jsx("span",{className:"brand-title",children:"Pulso RMM"}),r.jsx("span",{style:{fontSize:"0.7rem",color:pe.colors.textSecondary},children:V?"Tempo real ativo":"Reconectando"})]})]}),r.jsx(Gi,{type:"button",$iconOnly:!0,onClick:()=>st(!1),"aria-label":"Fechar menu",style:{width:38,height:38},children:r.jsx(ns,{size:18})})]}),r.jsxs("div",{className:"m-user-card",children:[r.jsx("span",{className:"m-avatar",children:em(e.user.name)}),r.jsxs("div",{className:"m-user-meta",children:[r.jsx("span",{className:"m-user-name",children:ad(e.user.name)}),r.jsxs("span",{className:"m-user-role",children:[Zh[e.user.role]||e.user.role," · ",e.user.email]})]})]}),r.jsxs("div",{className:"m-nav-list",children:[r.jsx("span",{className:"m-nav-section-label",children:"Módulos"}),r.jsx(gr,{type:"button",$active:z==="NETWORK",onClick:()=>{Z("NETWORK"),st(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Jo,{size:17}),r.jsx("span",{children:"Rede (NOC)"})]})}),r.jsx(gr,{type:"button",$active:z==="MAP",onClick:()=>{Z("MAP"),st(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(_u,{size:17}),r.jsx("span",{children:"Mapa 3D"})]})}),r.jsxs(gr,{type:"button",$active:z==="MESSAGES",onClick:()=>{Z("MESSAGES"),st(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(no,{size:17}),r.jsx("span",{children:"Mensagens"})]}),Se>0&&r.jsx("span",{className:"item-badge msg",children:Se})]}),r.jsx(gr,{type:"button",$active:z==="INVENTORY",onClick:()=>{Z("INVENTORY"),st(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Cu,{size:17}),r.jsx("span",{children:"Inventário"})]})}),r.jsxs(gr,{type:"button",$active:z==="MONITORING",onClick:()=>{Z("MONITORING"),st(!1)},children:[r.jsxs("span",{className:"item-left",children:[r.jsx(xh,{size:17}),r.jsx("span",{children:"Monitoramento"})]}),q>0&&r.jsx("span",{className:"item-badge",children:q})]}),r.jsx(gr,{type:"button",$active:z==="SETTINGS",onClick:()=>{Z("SETTINGS"),st(!1)},children:r.jsxs("span",{className:"item-left",children:[r.jsx(yh,{size:17}),r.jsx("span",{children:"Configurações"})]})}),ir&&z==="MAP"&&r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"m-nav-section-label",children:"Unidade atual"}),r.jsx(gr,{type:"button",onClick:()=>{st(!1),Kn("CREATE_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(Eu,{size:17}),r.jsx("span",{children:"Nova unidade de saúde"})]})}),Ae&&r.jsx(gr,{type:"button",onClick:()=>{st(!1),Kn("EDIT_UNIT")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(_l,{size:17}),r.jsx("span",{children:"Editar unidade selecionada"})]})})]})]}),r.jsxs("div",{className:"m-sheet-footer",children:[r.jsx(gr,{type:"button",onClick:()=>{st(!1),at()},children:r.jsxs("span",{className:"item-left",children:[r.jsx(mh,{size:17}),r.jsx("span",{children:"Baixar Agente (.exe)"})]})}),((en=e.user)==null?void 0:en.role)==="ADMIN_N2"&&r.jsx(gr,{type:"button",onClick:()=>{st(!1),f({open:!0,busy:!1,resultMsg:""})},children:r.jsxs("span",{className:"item-left",children:[r.jsx(id,{size:17}),r.jsx("span",{children:"Atualizar agentes (OTA)"})]})}),r.jsx(gr,{type:"button",$danger:!0,onClick:()=>{st(!1),gn("")},children:r.jsxs("span",{className:"item-left",children:[r.jsx(gh,{size:17}),r.jsx("span",{children:"Encerrar sessão"})]})})]})]})})]}),r.jsx(Zb,{isOpen:jr.isOpen,initialMode:jr.mode,units:h,activeUnit:Ae,targetSector:jr.targetSector,machines:$t,onClose:ar,onCreateUnit:Ul,onUpdateUnit:Ls,onDeleteUnit:ai,onCreateSector:ho,onUpdateSector:li,onDeleteSector:da,onApplyCorporateTemplate:((Hr=e.user)==null?void 0:Hr.role)==="ADMIN_N2"?Wl:null,onReorganizeUnitLayout:((go=e.user)==null?void 0:go.role)==="ADMIN_N2"?ua:null,defaultFloorLevel:xe!=="ALL"?Number(xe):1}),Rn&&z==="MAP"&&r.jsx(Nb,{token:e.token,deviceId:Rn,currentUser:e.user,syncNonce:_n,onClose:()=>G(null),onDeletedDevice:()=>{G(null),ot(e.token,b,we)},onUpdatedDevice:()=>ot(e.token,b,we),onOpenProbeMachine:m=>{G(null);const M=A.find(S=>Number(S.id)===Number(m));M&&it(M)}}),d.open&&r.jsx(Uv,{onClick:()=>!d.busy&&f({open:!1,busy:!1,resultMsg:""}),children:r.jsxs(Wv,{onClick:m=>m.stopPropagation(),role:"dialog","aria-modal":"true",children:[r.jsx("h3",{children:"Confirmar atualização global de agentes"}),r.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",r.jsxs("strong",{children:[Ot.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&r.jsx("div",{className:"modal-result",children:d.resultMsg}),r.jsxs("div",{className:"modal-actions",children:[r.jsx(Gv,{type:"button",disabled:d.busy,onClick:()=>f({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&r.jsx(Vv,{type:"button",disabled:d.busy,onClick:_t,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}Tx.createRoot(document.getElementById("root")).render(r.jsx(Ut.StrictMode,{children:r.jsx(qv,{})}));export{By as $,Me as A,qm as B,Oh as C,tg as D,Pl as E,tv as F,Qm as G,yh as H,bh as I,Eu as J,Fh as K,ab as L,Zi as M,Ml as N,Nb as O,ns as P,tr as Q,Ut as R,sw as S,Zo as T,Qo as U,oo as V,ev as W,vd as X,kh as Y,mh as Z,Qv as _,Zm as a,Yo as a0,_l as a1,_d as a2,Gy as a3,pl as a4,Jo as a5,ra as a6,Rs as a7,Cd as a8,Cu as a9,Jv as aa,Tl as ab,Km as ac,Oi as ad,Fy as ae,Xv as af,Vy as ag,Yv as ah,Ym as ai,Ed as aj,od as ak,v1 as al,Al as am,wt as an,Zv as ao,ew as ap,tw as aq,nw as ar,pe as as,_u as at,rw as au,Yy as av,Dy as aw,Iu as ax,Xm as ay,br as b,iw as c,eg as d,no as e,ge as f,ng as g,N as h,ow as i,r as j,qy as k,ao as l,As as m,Cs as n,Ky as o,Wo as p,sg as q,v as r,lw as s,vh as t,hh as u,aw as v,b1 as w,Tx as x,ud as y,kx as z};
