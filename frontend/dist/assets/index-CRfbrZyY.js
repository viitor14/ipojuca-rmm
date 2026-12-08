const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DigitalTwin3D-avT2wHGc.js","assets/assetLoader-DgW3D1ZP.js","assets/ModelShowcase-B-va1AwE.js"])))=>i.map(i=>d[i]);
(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const f of d)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function a(d){const f={};return d.integrity&&(f.integrity=d.integrity),d.referrerPolicy&&(f.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?f.credentials="include":d.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function l(d){if(d.ep)return;d.ep=!0;const f=a(d);fetch(d.href,f)}})();function a0(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Yc={exports:{}},di={},Kc={exports:{}},Ve={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nf;function l0(){if(Nf)return Ve;Nf=1;var e=Symbol.for("react.element"),r=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),h=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),O=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),D=Symbol.iterator;function H(b){return b===null||typeof b!="object"?null:(b=D&&b[D]||b["@@iterator"],typeof b=="function"?b:null)}var te={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ee=Object.assign,K={};function B(b,P,me){this.props=b,this.context=P,this.refs=K,this.updater=me||te}B.prototype.isReactComponent={},B.prototype.setState=function(b,P){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,P,"setState")},B.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function W(){}W.prototype=B.prototype;function E(b,P,me){this.props=b,this.context=P,this.refs=K,this.updater=me||te}var I=E.prototype=new W;I.constructor=E,ee(I,B.prototype),I.isPureReactComponent=!0;var oe=Array.isArray,V=Object.prototype.hasOwnProperty,se={current:null},N={key:!0,ref:!0,__self:!0,__source:!0};function ue(b,P,me){var ae,ye={},pe=null,ne=null;if(P!=null)for(ae in P.ref!==void 0&&(ne=P.ref),P.key!==void 0&&(pe=""+P.key),P)V.call(P,ae)&&!N.hasOwnProperty(ae)&&(ye[ae]=P[ae]);var ge=arguments.length-2;if(ge===1)ye.children=me;else if(1<ge){for(var Ie=Array(ge),Be=0;Be<ge;Be++)Ie[Be]=arguments[Be+2];ye.children=Ie}if(b&&b.defaultProps)for(ae in ge=b.defaultProps,ge)ye[ae]===void 0&&(ye[ae]=ge[ae]);return{$$typeof:e,type:b,key:pe,ref:ne,props:ye,_owner:se.current}}function j(b,P){return{$$typeof:e,type:b.type,key:P,ref:b.ref,props:b.props,_owner:b._owner}}function he(b){return typeof b=="object"&&b!==null&&b.$$typeof===e}function X(b){var P={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(me){return P[me]})}var Ne=/\/+/g;function ie(b,P){return typeof b=="object"&&b!==null&&b.key!=null?X(""+b.key):P.toString(36)}function Oe(b,P,me,ae,ye){var pe=typeof b;(pe==="undefined"||pe==="boolean")&&(b=null);var ne=!1;if(b===null)ne=!0;else switch(pe){case"string":case"number":ne=!0;break;case"object":switch(b.$$typeof){case e:case r:ne=!0}}if(ne)return ne=b,ye=ye(ne),b=ae===""?"."+ie(ne,0):ae,oe(ye)?(me="",b!=null&&(me=b.replace(Ne,"$&/")+"/"),Oe(ye,P,me,"",function(Be){return Be})):ye!=null&&(he(ye)&&(ye=j(ye,me+(!ye.key||ne&&ne.key===ye.key?"":(""+ye.key).replace(Ne,"$&/")+"/")+b)),P.push(ye)),1;if(ne=0,ae=ae===""?".":ae+":",oe(b))for(var ge=0;ge<b.length;ge++){pe=b[ge];var Ie=ae+ie(pe,ge);ne+=Oe(pe,P,me,Ie,ye)}else if(Ie=H(b),typeof Ie=="function")for(b=Ie.call(b),ge=0;!(pe=b.next()).done;)pe=pe.value,Ie=ae+ie(pe,ge++),ne+=Oe(pe,P,me,Ie,ye);else if(pe==="object")throw P=String(b),Error("Objects are not valid as a React child (found: "+(P==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":P)+"). If you meant to render a collection of children, use an array instead.");return ne}function Pe(b,P,me){if(b==null)return b;var ae=[],ye=0;return Oe(b,ae,"","",function(pe){return P.call(me,pe,ye++)}),ae}function Ue(b){if(b._status===-1){var P=b._result;P=P(),P.then(function(me){(b._status===0||b._status===-1)&&(b._status=1,b._result=me)},function(me){(b._status===0||b._status===-1)&&(b._status=2,b._result=me)}),b._status===-1&&(b._status=0,b._result=P)}if(b._status===1)return b._result.default;throw b._result}var Ee={current:null},$={transition:null},T={ReactCurrentDispatcher:Ee,ReactCurrentBatchConfig:$,ReactCurrentOwner:se};function _(){throw Error("act(...) is not supported in production builds of React.")}return Ve.Children={map:Pe,forEach:function(b,P,me){Pe(b,function(){P.apply(this,arguments)},me)},count:function(b){var P=0;return Pe(b,function(){P++}),P},toArray:function(b){return Pe(b,function(P){return P})||[]},only:function(b){if(!he(b))throw Error("React.Children.only expected to receive a single React element child.");return b}},Ve.Component=B,Ve.Fragment=a,Ve.Profiler=d,Ve.PureComponent=E,Ve.StrictMode=l,Ve.Suspense=y,Ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=T,Ve.act=_,Ve.cloneElement=function(b,P,me){if(b==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+b+".");var ae=ee({},b.props),ye=b.key,pe=b.ref,ne=b._owner;if(P!=null){if(P.ref!==void 0&&(pe=P.ref,ne=se.current),P.key!==void 0&&(ye=""+P.key),b.type&&b.type.defaultProps)var ge=b.type.defaultProps;for(Ie in P)V.call(P,Ie)&&!N.hasOwnProperty(Ie)&&(ae[Ie]=P[Ie]===void 0&&ge!==void 0?ge[Ie]:P[Ie])}var Ie=arguments.length-2;if(Ie===1)ae.children=me;else if(1<Ie){ge=Array(Ie);for(var Be=0;Be<Ie;Be++)ge[Be]=arguments[Be+2];ae.children=ge}return{$$typeof:e,type:b.type,key:ye,ref:pe,props:ae,_owner:ne}},Ve.createContext=function(b){return b={$$typeof:h,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},b.Provider={$$typeof:f,_context:b},b.Consumer=b},Ve.createElement=ue,Ve.createFactory=function(b){var P=ue.bind(null,b);return P.type=b,P},Ve.createRef=function(){return{current:null}},Ve.forwardRef=function(b){return{$$typeof:x,render:b}},Ve.isValidElement=he,Ve.lazy=function(b){return{$$typeof:z,_payload:{_status:-1,_result:b},_init:Ue}},Ve.memo=function(b,P){return{$$typeof:O,type:b,compare:P===void 0?null:P}},Ve.startTransition=function(b){var P=$.transition;$.transition={};try{b()}finally{$.transition=P}},Ve.unstable_act=_,Ve.useCallback=function(b,P){return Ee.current.useCallback(b,P)},Ve.useContext=function(b){return Ee.current.useContext(b)},Ve.useDebugValue=function(){},Ve.useDeferredValue=function(b){return Ee.current.useDeferredValue(b)},Ve.useEffect=function(b,P){return Ee.current.useEffect(b,P)},Ve.useId=function(){return Ee.current.useId()},Ve.useImperativeHandle=function(b,P,me){return Ee.current.useImperativeHandle(b,P,me)},Ve.useInsertionEffect=function(b,P){return Ee.current.useInsertionEffect(b,P)},Ve.useLayoutEffect=function(b,P){return Ee.current.useLayoutEffect(b,P)},Ve.useMemo=function(b,P){return Ee.current.useMemo(b,P)},Ve.useReducer=function(b,P,me){return Ee.current.useReducer(b,P,me)},Ve.useRef=function(b){return Ee.current.useRef(b)},Ve.useState=function(b){return Ee.current.useState(b)},Ve.useSyncExternalStore=function(b,P,me){return Ee.current.useSyncExternalStore(b,P,me)},Ve.useTransition=function(){return Ee.current.useTransition()},Ve.version="18.3.1",Ve}var Ef;function Uu(){return Ef||(Ef=1,Kc.exports=l0()),Kc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cf;function c0(){if(Cf)return di;Cf=1;var e=Uu(),r=Symbol.for("react.element"),a=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function h(x,y,O){var z,D={},H=null,te=null;O!==void 0&&(H=""+O),y.key!==void 0&&(H=""+y.key),y.ref!==void 0&&(te=y.ref);for(z in y)l.call(y,z)&&!f.hasOwnProperty(z)&&(D[z]=y[z]);if(x&&x.defaultProps)for(z in y=x.defaultProps,y)D[z]===void 0&&(D[z]=y[z]);return{$$typeof:r,type:x,key:H,ref:te,props:D,_owner:d.current}}return di.Fragment=a,di.jsx=h,di.jsxs=h,di}var _f;function u0(){return _f||(_f=1,Yc.exports=c0()),Yc.exports}var s=u0(),k=Uu();const Ot=a0(k);var za={},Qc={exports:{}},fn={},Xc={exports:{}},Jc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $f;function d0(){return $f||($f=1,(function(e){function r($,T){var _=$.length;$.push(T);e:for(;0<_;){var b=_-1>>>1,P=$[b];if(0<d(P,T))$[b]=T,$[_]=P,_=b;else break e}}function a($){return $.length===0?null:$[0]}function l($){if($.length===0)return null;var T=$[0],_=$.pop();if(_!==T){$[0]=_;e:for(var b=0,P=$.length,me=P>>>1;b<me;){var ae=2*(b+1)-1,ye=$[ae],pe=ae+1,ne=$[pe];if(0>d(ye,_))pe<P&&0>d(ne,ye)?($[b]=ne,$[pe]=_,b=pe):($[b]=ye,$[ae]=_,b=ae);else if(pe<P&&0>d(ne,_))$[b]=ne,$[pe]=_,b=pe;else break e}}return T}function d($,T){var _=$.sortIndex-T.sortIndex;return _!==0?_:$.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;e.unstable_now=function(){return f.now()}}else{var h=Date,x=h.now();e.unstable_now=function(){return h.now()-x}}var y=[],O=[],z=1,D=null,H=3,te=!1,ee=!1,K=!1,B=typeof setTimeout=="function"?setTimeout:null,W=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I($){for(var T=a(O);T!==null;){if(T.callback===null)l(O);else if(T.startTime<=$)l(O),T.sortIndex=T.expirationTime,r(y,T);else break;T=a(O)}}function oe($){if(K=!1,I($),!ee)if(a(y)!==null)ee=!0,Ue(V);else{var T=a(O);T!==null&&Ee(oe,T.startTime-$)}}function V($,T){ee=!1,K&&(K=!1,W(ue),ue=-1),te=!0;var _=H;try{for(I(T),D=a(y);D!==null&&(!(D.expirationTime>T)||$&&!X());){var b=D.callback;if(typeof b=="function"){D.callback=null,H=D.priorityLevel;var P=b(D.expirationTime<=T);T=e.unstable_now(),typeof P=="function"?D.callback=P:D===a(y)&&l(y),I(T)}else l(y);D=a(y)}if(D!==null)var me=!0;else{var ae=a(O);ae!==null&&Ee(oe,ae.startTime-T),me=!1}return me}finally{D=null,H=_,te=!1}}var se=!1,N=null,ue=-1,j=5,he=-1;function X(){return!(e.unstable_now()-he<j)}function Ne(){if(N!==null){var $=e.unstable_now();he=$;var T=!0;try{T=N(!0,$)}finally{T?ie():(se=!1,N=null)}}else se=!1}var ie;if(typeof E=="function")ie=function(){E(Ne)};else if(typeof MessageChannel<"u"){var Oe=new MessageChannel,Pe=Oe.port2;Oe.port1.onmessage=Ne,ie=function(){Pe.postMessage(null)}}else ie=function(){B(Ne,0)};function Ue($){N=$,se||(se=!0,ie())}function Ee($,T){ue=B(function(){$(e.unstable_now())},T)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function($){$.callback=null},e.unstable_continueExecution=function(){ee||te||(ee=!0,Ue(V))},e.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):j=0<$?Math.floor(1e3/$):5},e.unstable_getCurrentPriorityLevel=function(){return H},e.unstable_getFirstCallbackNode=function(){return a(y)},e.unstable_next=function($){switch(H){case 1:case 2:case 3:var T=3;break;default:T=H}var _=H;H=T;try{return $()}finally{H=_}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function($,T){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var _=H;H=$;try{return T()}finally{H=_}},e.unstable_scheduleCallback=function($,T,_){var b=e.unstable_now();switch(typeof _=="object"&&_!==null?(_=_.delay,_=typeof _=="number"&&0<_?b+_:b):_=b,$){case 1:var P=-1;break;case 2:P=250;break;case 5:P=1073741823;break;case 4:P=1e4;break;default:P=5e3}return P=_+P,$={id:z++,callback:T,priorityLevel:$,startTime:_,expirationTime:P,sortIndex:-1},_>b?($.sortIndex=_,r(O,$),a(y)===null&&$===a(O)&&(K?(W(ue),ue=-1):K=!0,Ee(oe,_-b))):($.sortIndex=P,r(y,$),ee||te||(ee=!0,Ue(V))),$},e.unstable_shouldYield=X,e.unstable_wrapCallback=function($){var T=H;return function(){var _=H;H=T;try{return $.apply(this,arguments)}finally{H=_}}}})(Jc)),Jc}var If;function p0(){return If||(If=1,Xc.exports=d0()),Xc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rf;function f0(){if(Rf)return fn;Rf=1;var e=Uu(),r=p0();function a(t){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)n+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var l=new Set,d={};function f(t,n){h(t,n),h(t+"Capture",n)}function h(t,n){for(d[t]=n,t=0;t<n.length;t++)l.add(n[t])}var x=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),y=Object.prototype.hasOwnProperty,O=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,z={},D={};function H(t){return y.call(D,t)?!0:y.call(z,t)?!1:O.test(t)?D[t]=!0:(z[t]=!0,!1)}function te(t,n,o,i){if(o!==null&&o.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return i?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function ee(t,n,o,i){if(n===null||typeof n>"u"||te(t,n,o,i))return!0;if(i)return!1;if(o!==null)switch(o.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function K(t,n,o,i,c,u,p){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=i,this.attributeNamespace=c,this.mustUseProperty=o,this.propertyName=t,this.type=n,this.sanitizeURL=u,this.removeEmptyString=p}var B={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){B[t]=new K(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var n=t[0];B[n]=new K(n,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){B[t]=new K(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){B[t]=new K(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){B[t]=new K(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){B[t]=new K(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){B[t]=new K(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){B[t]=new K(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){B[t]=new K(t,5,!1,t.toLowerCase(),null,!1,!1)});var W=/[\-:]([a-z])/g;function E(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var n=t.replace(W,E);B[n]=new K(n,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var n=t.replace(W,E);B[n]=new K(n,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var n=t.replace(W,E);B[n]=new K(n,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){B[t]=new K(t,1,!1,t.toLowerCase(),null,!1,!1)}),B.xlinkHref=new K("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){B[t]=new K(t,1,!1,t.toLowerCase(),null,!0,!0)});function I(t,n,o,i){var c=B.hasOwnProperty(n)?B[n]:null;(c!==null?c.type!==0:i||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(ee(n,o,c,i)&&(o=null),i||c===null?H(n)&&(o===null?t.removeAttribute(n):t.setAttribute(n,""+o)):c.mustUseProperty?t[c.propertyName]=o===null?c.type===3?!1:"":o:(n=c.attributeName,i=c.attributeNamespace,o===null?t.removeAttribute(n):(c=c.type,o=c===3||c===4&&o===!0?"":""+o,i?t.setAttributeNS(i,n,o):t.setAttribute(n,o))))}var oe=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,V=Symbol.for("react.element"),se=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),ue=Symbol.for("react.strict_mode"),j=Symbol.for("react.profiler"),he=Symbol.for("react.provider"),X=Symbol.for("react.context"),Ne=Symbol.for("react.forward_ref"),ie=Symbol.for("react.suspense"),Oe=Symbol.for("react.suspense_list"),Pe=Symbol.for("react.memo"),Ue=Symbol.for("react.lazy"),Ee=Symbol.for("react.offscreen"),$=Symbol.iterator;function T(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var _=Object.assign,b;function P(t){if(b===void 0)try{throw Error()}catch(o){var n=o.stack.trim().match(/\n( *(at )?)/);b=n&&n[1]||""}return`
`+b+t}var me=!1;function ae(t,n){if(!t||me)return"";me=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(M){var i=M}Reflect.construct(t,[],n)}else{try{n.call()}catch(M){i=M}t.call(n.prototype)}else{try{throw Error()}catch(M){i=M}t()}}catch(M){if(M&&i&&typeof M.stack=="string"){for(var c=M.stack.split(`
`),u=i.stack.split(`
`),p=c.length-1,m=u.length-1;1<=p&&0<=m&&c[p]!==u[m];)m--;for(;1<=p&&0<=m;p--,m--)if(c[p]!==u[m]){if(p!==1||m!==1)do if(p--,m--,0>m||c[p]!==u[m]){var v=`
`+c[p].replace(" at new "," at ");return t.displayName&&v.includes("<anonymous>")&&(v=v.replace("<anonymous>",t.displayName)),v}while(1<=p&&0<=m);break}}}finally{me=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?P(t):""}function ye(t){switch(t.tag){case 5:return P(t.type);case 16:return P("Lazy");case 13:return P("Suspense");case 19:return P("SuspenseList");case 0:case 2:case 15:return t=ae(t.type,!1),t;case 11:return t=ae(t.type.render,!1),t;case 1:return t=ae(t.type,!0),t;default:return""}}function pe(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case N:return"Fragment";case se:return"Portal";case j:return"Profiler";case ue:return"StrictMode";case ie:return"Suspense";case Oe:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case X:return(t.displayName||"Context")+".Consumer";case he:return(t._context.displayName||"Context")+".Provider";case Ne:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Pe:return n=t.displayName||null,n!==null?n:pe(t.type)||"Memo";case Ue:n=t._payload,t=t._init;try{return pe(t(n))}catch{}}return null}function ne(t){var n=t.type;switch(t.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=n.render,t=t.displayName||t.name||"",n.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return pe(n);case 8:return n===ue?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ge(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ie(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Be(t){var n=Ie(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n),i=""+t[n];if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,u=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(p){i=""+p,u.call(this,p)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return i},setValue:function(p){i=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function ut(t){t._valueTracker||(t._valueTracker=Be(t))}function vt(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var o=n.getValue(),i="";return t&&(i=Ie(t)?t.checked?"true":"false":t.value),t=i,t!==o?(n.setValue(t),!0):!1}function Et(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Xt(t,n){var o=n.checked;return _({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function Fe(t,n){var o=n.defaultValue==null?"":n.defaultValue,i=n.checked!=null?n.checked:n.defaultChecked;o=ge(n.value!=null?n.value:o),t._wrapperState={initialChecked:i,initialValue:o,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function it(t,n){n=n.checked,n!=null&&I(t,"checked",n,!1)}function on(t,n){it(t,n);var o=ge(n.value),i=n.type;if(o!=null)i==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}n.hasOwnProperty("value")?Dt(t,n.type,o):n.hasOwnProperty("defaultValue")&&Dt(t,n.type,ge(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(t.defaultChecked=!!n.defaultChecked)}function Ft(t,n,o){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var i=n.type;if(!(i!=="submit"&&i!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+t._wrapperState.initialValue,o||n===t.value||(t.value=n),t.defaultValue=n}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function Dt(t,n,o){(n!=="number"||Et(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var yt=Array.isArray;function wt(t,n,o,i){if(t=t.options,n){n={};for(var c=0;c<o.length;c++)n["$"+o[c]]=!0;for(o=0;o<t.length;o++)c=n.hasOwnProperty("$"+t[o].value),t[o].selected!==c&&(t[o].selected=c),c&&i&&(t[o].defaultSelected=!0)}else{for(o=""+ge(o),n=null,c=0;c<t.length;c++){if(t[c].value===o){t[c].selected=!0,i&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Ct(t,n){if(n.dangerouslySetInnerHTML!=null)throw Error(a(91));return _({},n,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function sn(t,n){var o=n.value;if(o==null){if(o=n.children,n=n.defaultValue,o!=null){if(n!=null)throw Error(a(92));if(yt(o)){if(1<o.length)throw Error(a(93));o=o[0]}n=o}n==null&&(n=""),o=n}t._wrapperState={initialValue:ge(o)}}function Jt(t,n){var o=ge(n.value),i=ge(n.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),n.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),i!=null&&(t.defaultValue=""+i)}function hn(t){var n=t.textContent;n===t._wrapperState.initialValue&&n!==""&&n!==null&&(t.value=n)}function dt(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function mn(t,n){return t==null||t==="http://www.w3.org/1999/xhtml"?dt(n):t==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var an,Ut=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,o,i,c){MSApp.execUnsafeLocalFunction(function(){return t(n,o,i,c)})}:t})(function(t,n){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=n;else{for(an=an||document.createElement("div"),an.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=an.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;n.firstChild;)t.appendChild(n.firstChild)}});function _t(t,n){if(n){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=n;return}}t.textContent=n}var Tt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Xe=["Webkit","ms","Moz","O"];Object.keys(Tt).forEach(function(t){Xe.forEach(function(n){n=n+t.charAt(0).toUpperCase()+t.substring(1),Tt[n]=Tt[t]})});function Gn(t,n,o){return n==null||typeof n=="boolean"||n===""?"":o||typeof n!="number"||n===0||Tt.hasOwnProperty(t)&&Tt[t]?(""+n).trim():n+"px"}function J(t,n){t=t.style;for(var o in n)if(n.hasOwnProperty(o)){var i=o.indexOf("--")===0,c=Gn(o,n[o],i);o==="float"&&(o="cssFloat"),i?t.setProperty(o,c):t[o]=c}}var kn=_({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qn(t,n){if(n){if(kn[t]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(a(137,t));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(a(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(a(61))}if(n.style!=null&&typeof n.style!="object")throw Error(a(62))}}function Nn(t,n){if(t.indexOf("-")===-1)return typeof n.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Yn=null;function at(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var G=null,De=null,gt=null;function Vt(t){if(t=Qs(t)){if(typeof G!="function")throw Error(a(280));var n=t.stateNode;n&&(n=Xi(n),G(t.stateNode,t.type,n))}}function fo(t){De?gt?gt.push(t):gt=[t]:De=t}function ho(){if(De){var t=De,n=gt;if(gt=De=null,Vt(t),n)for(t=0;t<n.length;t++)Vt(n[t])}}function En(t,n){return t(n)}function Cn(){}var _n=!1;function $n(t,n,o){if(_n)return t(n,o);_n=!0;try{return En(t,n,o)}finally{_n=!1,(De!==null||gt!==null)&&(Cn(),ho())}}function In(t,n){var o=t.stateNode;if(o===null)return null;var i=Xi(o);if(i===null)return null;o=i[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(a(231,n,typeof o));return o}var mo=!1;if(x)try{var ur={};Object.defineProperty(ur,"passive",{get:function(){mo=!0}}),window.addEventListener("test",ur,ur),window.removeEventListener("test",ur,ur)}catch{mo=!1}function Kn(t,n,o,i,c,u,p,m,v){var M=Array.prototype.slice.call(arguments,3);try{n.apply(o,M)}catch(Y){this.onError(Y)}}var jr=!1,Rn=null,kr=!1,Qn=null,dr={onError:function(t){jr=!0,Rn=t}};function Ps(t,n,o,i,c,u,p,m,v){jr=!1,Rn=null,Kn.apply(dr,arguments)}function Lr(t,n,o,i,c,u,p,m,v){if(Ps.apply(this,arguments),jr){if(jr){var M=Rn;jr=!1,Rn=null}else throw Error(a(198));kr||(kr=!0,Qn=M)}}function Zt(t){var n=t,o=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(o=n.return),t=n.return;while(t)}return n.tag===3?o:null}function go(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function Or(t){if(Zt(t)!==t)throw Error(a(188))}function et(t){var n=t.alternate;if(!n){if(n=Zt(t),n===null)throw Error(a(188));return n!==t?null:t}for(var o=t,i=n;;){var c=o.return;if(c===null)break;var u=c.alternate;if(u===null){if(i=c.return,i!==null){o=i;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===o)return Or(c),t;if(u===i)return Or(c),n;u=u.sibling}throw Error(a(188))}if(o.return!==i.return)o=c,i=u;else{for(var p=!1,m=c.child;m;){if(m===o){p=!0,o=c,i=u;break}if(m===i){p=!0,i=c,o=u;break}m=m.sibling}if(!p){for(m=u.child;m;){if(m===o){p=!0,o=u,i=c;break}if(m===i){p=!0,i=u,o=c;break}m=m.sibling}if(!p)throw Error(a(189))}}if(o.alternate!==i)throw Error(a(190))}if(o.tag!==3)throw Error(a(188));return o.stateNode.current===o?t:n}function $t(t){return t=et(t),t!==null?xo(t):null}function xo(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var n=xo(t);if(n!==null)return n;t=t.sibling}return null}var $e=r.unstable_scheduleCallback,gn=r.unstable_cancelCallback,Fr=r.unstable_shouldYield,Nr=r.unstable_requestPaint,Je=r.unstable_now,An=r.unstable_getCurrentPriorityLevel,L=r.unstable_ImmediatePriority,re=r.unstable_UserBlockingPriority,be=r.unstable_NormalPriority,Me=r.unstable_LowPriority,_e=r.unstable_IdlePriority,St=null,pt=null;function xn(t){if(pt&&typeof pt.onCommitFiberRoot=="function")try{pt.onCommitFiberRoot(St,t,void 0,(t.current.flags&128)===128)}catch{}}var Ke=Math.clz32?Math.clz32:pr,Ze=Math.log,yn=Math.LN2;function pr(t){return t>>>=0,t===0?32:31-(Ze(t)/yn|0)|0}var Tn=64,Wt=4194304;function Xn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Pn(t,n){var o=t.pendingLanes;if(o===0)return 0;var i=0,c=t.suspendedLanes,u=t.pingedLanes,p=o&268435455;if(p!==0){var m=p&~c;m!==0?i=Xn(m):(u&=p,u!==0&&(i=Xn(u)))}else p=o&~c,p!==0?i=Xn(p):u!==0&&(i=Xn(u));if(i===0)return 0;if(n!==0&&n!==i&&(n&c)===0&&(c=i&-i,u=n&-n,c>=u||c===16&&(u&4194240)!==0))return n;if((i&4)!==0&&(i|=o&16),n=t.entangledLanes,n!==0)for(t=t.entanglements,n&=i;0<n;)o=31-Ke(n),c=1<<o,i|=t[o],n&=~c;return i}function yo(t,n){switch(t){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Uo(t,n){for(var o=t.suspendedLanes,i=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes;0<u;){var p=31-Ke(u),m=1<<p,v=c[p];v===-1?((m&o)===0||(m&i)!==0)&&(c[p]=yo(m,n)):v<=n&&(t.expiredLanes|=m),u&=~m}}function lt(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Pt(){var t=Tn;return Tn<<=1,(Tn&4194240)===0&&(Tn=64),t}function Dr(t){for(var n=[],o=0;31>o;o++)n.push(t);return n}function Mn(t,n,o){t.pendingLanes|=n,n!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,n=31-Ke(n),t[n]=o}function fr(t,n){var o=t.pendingLanes&~n;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=n,t.mutableReadLanes&=n,t.entangledLanes&=n,n=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<o;){var c=31-Ke(o),u=1<<c;n[c]=0,i[c]=-1,t[c]=-1,o&=~u}}function bo(t,n){var o=t.entangledLanes|=n;for(t=t.entanglements;o;){var i=31-Ke(o),c=1<<i;c&n|t[i]&n&&(t[i]|=n),o&=~c}}var Ge=0;function zi(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Li,Vo,Ms,zs,Oi,Wo=!1,Go=[],hr=null,mr=null,gr=null,Br=new Map,Hr=new Map,Jn=[],Fi="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ls(t,n){switch(t){case"focusin":case"focusout":hr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":gr=null;break;case"pointerover":case"pointerout":Br.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hr.delete(n.pointerId)}}function Ur(t,n,o,i,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:o,eventSystemFlags:i,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Qs(n),n!==null&&Vo(n)),t):(t.eventSystemFlags|=i,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function g(t,n,o,i,c){switch(n){case"focusin":return hr=Ur(hr,t,n,o,i,c),!0;case"dragenter":return mr=Ur(mr,t,n,o,i,c),!0;case"mouseover":return gr=Ur(gr,t,n,o,i,c),!0;case"pointerover":var u=c.pointerId;return Br.set(u,Ur(Br.get(u)||null,t,n,o,i,c)),!0;case"gotpointercapture":return u=c.pointerId,Hr.set(u,Ur(Hr.get(u)||null,t,n,o,i,c)),!0}return!1}function U(t){var n=vo(t.target);if(n!==null){var o=Zt(n);if(o!==null){if(n=o.tag,n===13){if(n=go(o),n!==null){t.blockedOn=n,Oi(t.priority,function(){Ms(o)});return}}else if(n===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function w(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var o=Os(t.domEventName,t.eventSystemFlags,n[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var i=new o.constructor(o.type,o);Yn=i,o.target.dispatchEvent(i),Yn=null}else return n=Qs(o),n!==null&&Vo(n),t.blockedOn=o,!1;n.shift()}return!0}function F(t,n,o){w(t)&&o.delete(n)}function le(){Wo=!1,hr!==null&&w(hr)&&(hr=null),mr!==null&&w(mr)&&(mr=null),gr!==null&&w(gr)&&(gr=null),Br.forEach(F),Hr.forEach(F)}function xe(t,n){t.blockedOn===n&&(t.blockedOn=null,Wo||(Wo=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,le)))}function Re(t){function n(c){return xe(c,t)}if(0<Go.length){xe(Go[0],t);for(var o=1;o<Go.length;o++){var i=Go[o];i.blockedOn===t&&(i.blockedOn=null)}}for(hr!==null&&xe(hr,t),mr!==null&&xe(mr,t),gr!==null&&xe(gr,t),Br.forEach(n),Hr.forEach(n),o=0;o<Jn.length;o++)i=Jn[o],i.blockedOn===t&&(i.blockedOn=null);for(;0<Jn.length&&(o=Jn[0],o.blockedOn===null);)U(o),o.blockedOn===null&&Jn.shift()}var Gt=oe.ReactCurrentBatchConfig,tt=!0;function Zn(t,n,o,i){var c=Ge,u=Gt.transition;Gt.transition=null;try{Ge=1,Er(t,n,o,i)}finally{Ge=c,Gt.transition=u}}function qo(t,n,o,i){var c=Ge,u=Gt.transition;Gt.transition=null;try{Ge=4,Er(t,n,o,i)}finally{Ge=c,Gt.transition=u}}function Er(t,n,o,i){if(tt){var c=Os(t,n,o,i);if(c===null)Ol(t,n,i,zn,o),Ls(t,i);else if(g(c,t,n,o,i))i.stopPropagation();else if(Ls(t,i),n&4&&-1<Fi.indexOf(t)){for(;c!==null;){var u=Qs(c);if(u!==null&&Li(u),u=Os(t,n,o,i),u===null&&Ol(t,n,i,zn,o),u===c)break;c=u}c!==null&&i.stopPropagation()}else Ol(t,n,i,null,o)}}var zn=null;function Os(t,n,o,i){if(zn=null,t=at(i),t=vo(t),t!==null)if(n=Zt(t),n===null)t=null;else if(o=n.tag,o===13){if(t=go(n),t!==null)return t;t=null}else if(o===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null);return zn=t,null}function ud(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(An()){case L:return 1;case re:return 4;case be:case Me:return 16;case _e:return 536870912;default:return 16}default:return 16}}var Vr=null,Sl=null,Di=null;function dd(){if(Di)return Di;var t,n=Sl,o=n.length,i,c="value"in Vr?Vr.value:Vr.textContent,u=c.length;for(t=0;t<o&&n[t]===c[t];t++);var p=o-t;for(i=1;i<=p&&n[o-i]===c[u-i];i++);return Di=c.slice(t,1<i?1-i:void 0)}function Bi(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hi(){return!0}function pd(){return!1}function bn(t){function n(o,i,c,u,p){this._reactName=o,this._targetInst=c,this.type=i,this.nativeEvent=u,this.target=p,this.currentTarget=null;for(var m in t)t.hasOwnProperty(m)&&(o=t[m],this[m]=o?o(u):u[m]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Hi:pd,this.isPropagationStopped=pd,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Hi)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Hi)},persist:function(){},isPersistent:Hi}),n}var Yo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jl=bn(Yo),Fs=_({},Yo,{view:0,detail:0}),Pm=bn(Fs),kl,Nl,Ds,Ui=_({},Fs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Cl,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ds&&(Ds&&t.type==="mousemove"?(kl=t.screenX-Ds.screenX,Nl=t.screenY-Ds.screenY):Nl=kl=0,Ds=t),kl)},movementY:function(t){return"movementY"in t?t.movementY:Nl}}),fd=bn(Ui),Mm=_({},Ui,{dataTransfer:0}),zm=bn(Mm),Lm=_({},Fs,{relatedTarget:0}),El=bn(Lm),Om=_({},Yo,{animationName:0,elapsedTime:0,pseudoElement:0}),Fm=bn(Om),Dm=_({},Yo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Bm=bn(Dm),Hm=_({},Yo,{data:0}),hd=bn(Hm),Um={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Wm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gm(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Wm[t])?!!n[t]:!1}function Cl(){return Gm}var qm=_({},Fs,{key:function(t){if(t.key){var n=Um[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Bi(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Vm[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Cl,charCode:function(t){return t.type==="keypress"?Bi(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bi(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ym=bn(qm),Km=_({},Ui,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),md=bn(Km),Qm=_({},Fs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Cl}),Xm=bn(Qm),Jm=_({},Yo,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zm=bn(Jm),eg=_({},Ui,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),tg=bn(eg),ng=[9,13,27,32],_l=x&&"CompositionEvent"in window,Bs=null;x&&"documentMode"in document&&(Bs=document.documentMode);var rg=x&&"TextEvent"in window&&!Bs,gd=x&&(!_l||Bs&&8<Bs&&11>=Bs),xd=" ",yd=!1;function bd(t,n){switch(t){case"keyup":return ng.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function vd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ko=!1;function og(t,n){switch(t){case"compositionend":return vd(n);case"keypress":return n.which!==32?null:(yd=!0,xd);case"textInput":return t=n.data,t===xd&&yd?null:t;default:return null}}function sg(t,n){if(Ko)return t==="compositionend"||!_l&&bd(t,n)?(t=dd(),Di=Sl=Vr=null,Ko=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return gd&&n.locale!=="ko"?null:n.data;default:return null}}var ig={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!ig[t.type]:n==="textarea"}function Sd(t,n,o,i){fo(i),n=Yi(n,"onChange"),0<n.length&&(o=new jl("onChange","change",null,o,i),t.push({event:o,listeners:n}))}var Hs=null,Us=null;function ag(t){Dd(t,0)}function Vi(t){var n=es(t);if(vt(n))return t}function lg(t,n){if(t==="change")return n}var jd=!1;if(x){var $l;if(x){var Il="oninput"in document;if(!Il){var kd=document.createElement("div");kd.setAttribute("oninput","return;"),Il=typeof kd.oninput=="function"}$l=Il}else $l=!1;jd=$l&&(!document.documentMode||9<document.documentMode)}function Nd(){Hs&&(Hs.detachEvent("onpropertychange",Ed),Us=Hs=null)}function Ed(t){if(t.propertyName==="value"&&Vi(Us)){var n=[];Sd(n,Us,t,at(t)),$n(ag,n)}}function cg(t,n,o){t==="focusin"?(Nd(),Hs=n,Us=o,Hs.attachEvent("onpropertychange",Ed)):t==="focusout"&&Nd()}function ug(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Vi(Us)}function dg(t,n){if(t==="click")return Vi(n)}function pg(t,n){if(t==="input"||t==="change")return Vi(n)}function fg(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var er=typeof Object.is=="function"?Object.is:fg;function Vs(t,n){if(er(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var o=Object.keys(t),i=Object.keys(n);if(o.length!==i.length)return!1;for(i=0;i<o.length;i++){var c=o[i];if(!y.call(n,c)||!er(t[c],n[c]))return!1}return!0}function Cd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function _d(t,n){var o=Cd(t);t=0;for(var i;o;){if(o.nodeType===3){if(i=t+o.textContent.length,t<=n&&i>=n)return{node:o,offset:n-t};t=i}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Cd(o)}}function $d(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?$d(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Id(){for(var t=window,n=Et();n instanceof t.HTMLIFrameElement;){try{var o=typeof n.contentWindow.location.href=="string"}catch{o=!1}if(o)t=n.contentWindow;else break;n=Et(t.document)}return n}function Rl(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}function hg(t){var n=Id(),o=t.focusedElem,i=t.selectionRange;if(n!==o&&o&&o.ownerDocument&&$d(o.ownerDocument.documentElement,o)){if(i!==null&&Rl(o)){if(n=i.start,t=i.end,t===void 0&&(t=n),"selectionStart"in o)o.selectionStart=n,o.selectionEnd=Math.min(t,o.value.length);else if(t=(n=o.ownerDocument||document)&&n.defaultView||window,t.getSelection){t=t.getSelection();var c=o.textContent.length,u=Math.min(i.start,c);i=i.end===void 0?u:Math.min(i.end,c),!t.extend&&u>i&&(c=i,i=u,u=c),c=_d(o,u);var p=_d(o,i);c&&p&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==p.node||t.focusOffset!==p.offset)&&(n=n.createRange(),n.setStart(c.node,c.offset),t.removeAllRanges(),u>i?(t.addRange(n),t.extend(p.node,p.offset)):(n.setEnd(p.node,p.offset),t.addRange(n)))}}for(n=[],t=o;t=t.parentNode;)t.nodeType===1&&n.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<n.length;o++)t=n[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var mg=x&&"documentMode"in document&&11>=document.documentMode,Qo=null,Al=null,Ws=null,Tl=!1;function Rd(t,n,o){var i=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Tl||Qo==null||Qo!==Et(i)||(i=Qo,"selectionStart"in i&&Rl(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ws&&Vs(Ws,i)||(Ws=i,i=Yi(Al,"onSelect"),0<i.length&&(n=new jl("onSelect","select",null,n,o),t.push({event:n,listeners:i}),n.target=Qo)))}function Wi(t,n){var o={};return o[t.toLowerCase()]=n.toLowerCase(),o["Webkit"+t]="webkit"+n,o["Moz"+t]="moz"+n,o}var Xo={animationend:Wi("Animation","AnimationEnd"),animationiteration:Wi("Animation","AnimationIteration"),animationstart:Wi("Animation","AnimationStart"),transitionend:Wi("Transition","TransitionEnd")},Pl={},Ad={};x&&(Ad=document.createElement("div").style,"AnimationEvent"in window||(delete Xo.animationend.animation,delete Xo.animationiteration.animation,delete Xo.animationstart.animation),"TransitionEvent"in window||delete Xo.transitionend.transition);function Gi(t){if(Pl[t])return Pl[t];if(!Xo[t])return t;var n=Xo[t],o;for(o in n)if(n.hasOwnProperty(o)&&o in Ad)return Pl[t]=n[o];return t}var Td=Gi("animationend"),Pd=Gi("animationiteration"),Md=Gi("animationstart"),zd=Gi("transitionend"),Ld=new Map,Od="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Wr(t,n){Ld.set(t,n),f(n,[t])}for(var Ml=0;Ml<Od.length;Ml++){var zl=Od[Ml],gg=zl.toLowerCase(),xg=zl[0].toUpperCase()+zl.slice(1);Wr(gg,"on"+xg)}Wr(Td,"onAnimationEnd"),Wr(Pd,"onAnimationIteration"),Wr(Md,"onAnimationStart"),Wr("dblclick","onDoubleClick"),Wr("focusin","onFocus"),Wr("focusout","onBlur"),Wr(zd,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),yg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Gs));function Fd(t,n,o){var i=t.type||"unknown-event";t.currentTarget=o,Lr(i,n,void 0,t),t.currentTarget=null}function Dd(t,n){n=(n&4)!==0;for(var o=0;o<t.length;o++){var i=t[o],c=i.event;i=i.listeners;e:{var u=void 0;if(n)for(var p=i.length-1;0<=p;p--){var m=i[p],v=m.instance,M=m.currentTarget;if(m=m.listener,v!==u&&c.isPropagationStopped())break e;Fd(c,m,M),u=v}else for(p=0;p<i.length;p++){if(m=i[p],v=m.instance,M=m.currentTarget,m=m.listener,v!==u&&c.isPropagationStopped())break e;Fd(c,m,M),u=v}}}if(kr)throw t=Qn,kr=!1,Qn=null,t}function rt(t,n){var o=n[Vl];o===void 0&&(o=n[Vl]=new Set);var i=t+"__bubble";o.has(i)||(Bd(n,t,2,!1),o.add(i))}function Ll(t,n,o){var i=0;n&&(i|=4),Bd(o,t,i,n)}var qi="_reactListening"+Math.random().toString(36).slice(2);function qs(t){if(!t[qi]){t[qi]=!0,l.forEach(function(o){o!=="selectionchange"&&(yg.has(o)||Ll(o,!1,t),Ll(o,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[qi]||(n[qi]=!0,Ll("selectionchange",!1,n))}}function Bd(t,n,o,i){switch(ud(n)){case 1:var c=Zn;break;case 4:c=qo;break;default:c=Er}o=c.bind(null,n,o,t),c=void 0,!mo||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),i?c!==void 0?t.addEventListener(n,o,{capture:!0,passive:c}):t.addEventListener(n,o,!0):c!==void 0?t.addEventListener(n,o,{passive:c}):t.addEventListener(n,o,!1)}function Ol(t,n,o,i,c){var u=i;if((n&1)===0&&(n&2)===0&&i!==null)e:for(;;){if(i===null)return;var p=i.tag;if(p===3||p===4){var m=i.stateNode.containerInfo;if(m===c||m.nodeType===8&&m.parentNode===c)break;if(p===4)for(p=i.return;p!==null;){var v=p.tag;if((v===3||v===4)&&(v=p.stateNode.containerInfo,v===c||v.nodeType===8&&v.parentNode===c))return;p=p.return}for(;m!==null;){if(p=vo(m),p===null)return;if(v=p.tag,v===5||v===6){i=u=p;continue e}m=m.parentNode}}i=i.return}$n(function(){var M=u,Y=at(o),Q=[];e:{var q=Ld.get(t);if(q!==void 0){var fe=jl,Se=t;switch(t){case"keypress":if(Bi(o)===0)break e;case"keydown":case"keyup":fe=Ym;break;case"focusin":Se="focus",fe=El;break;case"focusout":Se="blur",fe=El;break;case"beforeblur":case"afterblur":fe=El;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":fe=fd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":fe=zm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":fe=Xm;break;case Td:case Pd:case Md:fe=Fm;break;case zd:fe=Zm;break;case"scroll":fe=Pm;break;case"wheel":fe=tg;break;case"copy":case"cut":case"paste":fe=Bm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":fe=md}var je=(n&4)!==0,bt=!je&&t==="scroll",R=je?q!==null?q+"Capture":null:q;je=[];for(var S=M,A;S!==null;){A=S;var Z=A.stateNode;if(A.tag===5&&Z!==null&&(A=Z,R!==null&&(Z=In(S,R),Z!=null&&je.push(Ys(S,Z,A)))),bt)break;S=S.return}0<je.length&&(q=new fe(q,Se,null,o,Y),Q.push({event:q,listeners:je}))}}if((n&7)===0){e:{if(q=t==="mouseover"||t==="pointerover",fe=t==="mouseout"||t==="pointerout",q&&o!==Yn&&(Se=o.relatedTarget||o.fromElement)&&(vo(Se)||Se[Cr]))break e;if((fe||q)&&(q=Y.window===Y?Y:(q=Y.ownerDocument)?q.defaultView||q.parentWindow:window,fe?(Se=o.relatedTarget||o.toElement,fe=M,Se=Se?vo(Se):null,Se!==null&&(bt=Zt(Se),Se!==bt||Se.tag!==5&&Se.tag!==6)&&(Se=null)):(fe=null,Se=M),fe!==Se)){if(je=fd,Z="onMouseLeave",R="onMouseEnter",S="mouse",(t==="pointerout"||t==="pointerover")&&(je=md,Z="onPointerLeave",R="onPointerEnter",S="pointer"),bt=fe==null?q:es(fe),A=Se==null?q:es(Se),q=new je(Z,S+"leave",fe,o,Y),q.target=bt,q.relatedTarget=A,Z=null,vo(Y)===M&&(je=new je(R,S+"enter",Se,o,Y),je.target=A,je.relatedTarget=bt,Z=je),bt=Z,fe&&Se)t:{for(je=fe,R=Se,S=0,A=je;A;A=Jo(A))S++;for(A=0,Z=R;Z;Z=Jo(Z))A++;for(;0<S-A;)je=Jo(je),S--;for(;0<A-S;)R=Jo(R),A--;for(;S--;){if(je===R||R!==null&&je===R.alternate)break t;je=Jo(je),R=Jo(R)}je=null}else je=null;fe!==null&&Hd(Q,q,fe,je,!1),Se!==null&&bt!==null&&Hd(Q,bt,Se,je,!0)}}e:{if(q=M?es(M):window,fe=q.nodeName&&q.nodeName.toLowerCase(),fe==="select"||fe==="input"&&q.type==="file")var ke=lg;else if(wd(q))if(jd)ke=pg;else{ke=ug;var Ae=cg}else(fe=q.nodeName)&&fe.toLowerCase()==="input"&&(q.type==="checkbox"||q.type==="radio")&&(ke=dg);if(ke&&(ke=ke(t,M))){Sd(Q,ke,o,Y);break e}Ae&&Ae(t,q,M),t==="focusout"&&(Ae=q._wrapperState)&&Ae.controlled&&q.type==="number"&&Dt(q,"number",q.value)}switch(Ae=M?es(M):window,t){case"focusin":(wd(Ae)||Ae.contentEditable==="true")&&(Qo=Ae,Al=M,Ws=null);break;case"focusout":Ws=Al=Qo=null;break;case"mousedown":Tl=!0;break;case"contextmenu":case"mouseup":case"dragend":Tl=!1,Rd(Q,o,Y);break;case"selectionchange":if(mg)break;case"keydown":case"keyup":Rd(Q,o,Y)}var Te;if(_l)e:{switch(t){case"compositionstart":var ze="onCompositionStart";break e;case"compositionend":ze="onCompositionEnd";break e;case"compositionupdate":ze="onCompositionUpdate";break e}ze=void 0}else Ko?bd(t,o)&&(ze="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(ze="onCompositionStart");ze&&(gd&&o.locale!=="ko"&&(Ko||ze!=="onCompositionStart"?ze==="onCompositionEnd"&&Ko&&(Te=dd()):(Vr=Y,Sl="value"in Vr?Vr.value:Vr.textContent,Ko=!0)),Ae=Yi(M,ze),0<Ae.length&&(ze=new hd(ze,t,null,o,Y),Q.push({event:ze,listeners:Ae}),Te?ze.data=Te:(Te=vd(o),Te!==null&&(ze.data=Te)))),(Te=rg?og(t,o):sg(t,o))&&(M=Yi(M,"onBeforeInput"),0<M.length&&(Y=new hd("onBeforeInput","beforeinput",null,o,Y),Q.push({event:Y,listeners:M}),Y.data=Te))}Dd(Q,n)})}function Ys(t,n,o){return{instance:t,listener:n,currentTarget:o}}function Yi(t,n){for(var o=n+"Capture",i=[];t!==null;){var c=t,u=c.stateNode;c.tag===5&&u!==null&&(c=u,u=In(t,o),u!=null&&i.unshift(Ys(t,u,c)),u=In(t,n),u!=null&&i.push(Ys(t,u,c))),t=t.return}return i}function Jo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Hd(t,n,o,i,c){for(var u=n._reactName,p=[];o!==null&&o!==i;){var m=o,v=m.alternate,M=m.stateNode;if(v!==null&&v===i)break;m.tag===5&&M!==null&&(m=M,c?(v=In(o,u),v!=null&&p.unshift(Ys(o,v,m))):c||(v=In(o,u),v!=null&&p.push(Ys(o,v,m)))),o=o.return}p.length!==0&&t.push({event:n,listeners:p})}var bg=/\r\n?/g,vg=/\u0000|\uFFFD/g;function Ud(t){return(typeof t=="string"?t:""+t).replace(bg,`
`).replace(vg,"")}function Ki(t,n,o){if(n=Ud(n),Ud(t)!==n&&o)throw Error(a(425))}function Qi(){}var Fl=null,Dl=null;function Bl(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Hl=typeof setTimeout=="function"?setTimeout:void 0,wg=typeof clearTimeout=="function"?clearTimeout:void 0,Vd=typeof Promise=="function"?Promise:void 0,Sg=typeof queueMicrotask=="function"?queueMicrotask:typeof Vd<"u"?function(t){return Vd.resolve(null).then(t).catch(jg)}:Hl;function jg(t){setTimeout(function(){throw t})}function Ul(t,n){var o=n,i=0;do{var c=o.nextSibling;if(t.removeChild(o),c&&c.nodeType===8)if(o=c.data,o==="/$"){if(i===0){t.removeChild(c),Re(n);return}i--}else o!=="$"&&o!=="$?"&&o!=="$!"||i++;o=c}while(o);Re(n)}function Gr(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return t}function Wd(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(n===0)return t;n--}else o==="/$"&&n++}t=t.previousSibling}return null}var Zo=Math.random().toString(36).slice(2),xr="__reactFiber$"+Zo,Ks="__reactProps$"+Zo,Cr="__reactContainer$"+Zo,Vl="__reactEvents$"+Zo,kg="__reactListeners$"+Zo,Ng="__reactHandles$"+Zo;function vo(t){var n=t[xr];if(n)return n;for(var o=t.parentNode;o;){if(n=o[Cr]||o[xr]){if(o=n.alternate,n.child!==null||o!==null&&o.child!==null)for(t=Wd(t);t!==null;){if(o=t[xr])return o;t=Wd(t)}return n}t=o,o=t.parentNode}return null}function Qs(t){return t=t[xr]||t[Cr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function es(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(a(33))}function Xi(t){return t[Ks]||null}var Wl=[],ts=-1;function qr(t){return{current:t}}function ot(t){0>ts||(t.current=Wl[ts],Wl[ts]=null,ts--)}function nt(t,n){ts++,Wl[ts]=t.current,t.current=n}var Yr={},qt=qr(Yr),ln=qr(!1),wo=Yr;function ns(t,n){var o=t.type.contextTypes;if(!o)return Yr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===n)return i.__reactInternalMemoizedMaskedChildContext;var c={},u;for(u in o)c[u]=n[u];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=n,t.__reactInternalMemoizedMaskedChildContext=c),c}function cn(t){return t=t.childContextTypes,t!=null}function Ji(){ot(ln),ot(qt)}function Gd(t,n,o){if(qt.current!==Yr)throw Error(a(168));nt(qt,n),nt(ln,o)}function qd(t,n,o){var i=t.stateNode;if(n=n.childContextTypes,typeof i.getChildContext!="function")return o;i=i.getChildContext();for(var c in i)if(!(c in n))throw Error(a(108,ne(t)||"Unknown",c));return _({},o,i)}function Zi(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Yr,wo=qt.current,nt(qt,t),nt(ln,ln.current),!0}function Yd(t,n,o){var i=t.stateNode;if(!i)throw Error(a(169));o?(t=qd(t,n,wo),i.__reactInternalMemoizedMergedChildContext=t,ot(ln),ot(qt),nt(qt,t)):ot(ln),nt(ln,o)}var _r=null,ea=!1,Gl=!1;function Kd(t){_r===null?_r=[t]:_r.push(t)}function Eg(t){ea=!0,Kd(t)}function Kr(){if(!Gl&&_r!==null){Gl=!0;var t=0,n=Ge;try{var o=_r;for(Ge=1;t<o.length;t++){var i=o[t];do i=i(!0);while(i!==null)}_r=null,ea=!1}catch(c){throw _r!==null&&(_r=_r.slice(t+1)),$e(L,Kr),c}finally{Ge=n,Gl=!1}}return null}var rs=[],os=0,ta=null,na=0,Ln=[],On=0,So=null,$r=1,Ir="";function jo(t,n){rs[os++]=na,rs[os++]=ta,ta=t,na=n}function Qd(t,n,o){Ln[On++]=$r,Ln[On++]=Ir,Ln[On++]=So,So=t;var i=$r;t=Ir;var c=32-Ke(i)-1;i&=~(1<<c),o+=1;var u=32-Ke(n)+c;if(30<u){var p=c-c%5;u=(i&(1<<p)-1).toString(32),i>>=p,c-=p,$r=1<<32-Ke(n)+c|o<<c|i,Ir=u+t}else $r=1<<u|o<<c|i,Ir=t}function ql(t){t.return!==null&&(jo(t,1),Qd(t,1,0))}function Yl(t){for(;t===ta;)ta=rs[--os],rs[os]=null,na=rs[--os],rs[os]=null;for(;t===So;)So=Ln[--On],Ln[On]=null,Ir=Ln[--On],Ln[On]=null,$r=Ln[--On],Ln[On]=null}var vn=null,wn=null,ct=!1,tr=null;function Xd(t,n){var o=Hn(5,null,null,0);o.elementType="DELETED",o.stateNode=n,o.return=t,n=t.deletions,n===null?(t.deletions=[o],t.flags|=16):n.push(o)}function Jd(t,n){switch(t.tag){case 5:var o=t.type;return n=n.nodeType!==1||o.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(t.stateNode=n,vn=t,wn=Gr(n.firstChild),!0):!1;case 6:return n=t.pendingProps===""||n.nodeType!==3?null:n,n!==null?(t.stateNode=n,vn=t,wn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(o=So!==null?{id:$r,overflow:Ir}:null,t.memoizedState={dehydrated:n,treeContext:o,retryLane:1073741824},o=Hn(18,null,null,0),o.stateNode=n,o.return=t,t.child=o,vn=t,wn=null,!0):!1;default:return!1}}function Kl(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ql(t){if(ct){var n=wn;if(n){var o=n;if(!Jd(t,n)){if(Kl(t))throw Error(a(418));n=Gr(o.nextSibling);var i=vn;n&&Jd(t,n)?Xd(i,o):(t.flags=t.flags&-4097|2,ct=!1,vn=t)}}else{if(Kl(t))throw Error(a(418));t.flags=t.flags&-4097|2,ct=!1,vn=t}}}function Zd(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;vn=t}function ra(t){if(t!==vn)return!1;if(!ct)return Zd(t),ct=!0,!1;var n;if((n=t.tag!==3)&&!(n=t.tag!==5)&&(n=t.type,n=n!=="head"&&n!=="body"&&!Bl(t.type,t.memoizedProps)),n&&(n=wn)){if(Kl(t))throw ep(),Error(a(418));for(;n;)Xd(t,n),n=Gr(n.nextSibling)}if(Zd(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));e:{for(t=t.nextSibling,n=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(n===0){wn=Gr(t.nextSibling);break e}n--}else o!=="$"&&o!=="$!"&&o!=="$?"||n++}t=t.nextSibling}wn=null}}else wn=vn?Gr(t.stateNode.nextSibling):null;return!0}function ep(){for(var t=wn;t;)t=Gr(t.nextSibling)}function ss(){wn=vn=null,ct=!1}function Xl(t){tr===null?tr=[t]:tr.push(t)}var Cg=oe.ReactCurrentBatchConfig;function Xs(t,n,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(a(309));var i=o.stateNode}if(!i)throw Error(a(147,t));var c=i,u=""+t;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(p){var m=c.refs;p===null?delete m[u]:m[u]=p},n._stringRef=u,n)}if(typeof t!="string")throw Error(a(284));if(!o._owner)throw Error(a(290,t))}return t}function oa(t,n){throw t=Object.prototype.toString.call(n),Error(a(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t))}function tp(t){var n=t._init;return n(t._payload)}function np(t){function n(R,S){if(t){var A=R.deletions;A===null?(R.deletions=[S],R.flags|=16):A.push(S)}}function o(R,S){if(!t)return null;for(;S!==null;)n(R,S),S=S.sibling;return null}function i(R,S){for(R=new Map;S!==null;)S.key!==null?R.set(S.key,S):R.set(S.index,S),S=S.sibling;return R}function c(R,S){return R=ro(R,S),R.index=0,R.sibling=null,R}function u(R,S,A){return R.index=A,t?(A=R.alternate,A!==null?(A=A.index,A<S?(R.flags|=2,S):A):(R.flags|=2,S)):(R.flags|=1048576,S)}function p(R){return t&&R.alternate===null&&(R.flags|=2),R}function m(R,S,A,Z){return S===null||S.tag!==6?(S=Hc(A,R.mode,Z),S.return=R,S):(S=c(S,A),S.return=R,S)}function v(R,S,A,Z){var ke=A.type;return ke===N?Y(R,S,A.props.children,Z,A.key):S!==null&&(S.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===Ue&&tp(ke)===S.type)?(Z=c(S,A.props),Z.ref=Xs(R,S,A),Z.return=R,Z):(Z=_a(A.type,A.key,A.props,null,R.mode,Z),Z.ref=Xs(R,S,A),Z.return=R,Z)}function M(R,S,A,Z){return S===null||S.tag!==4||S.stateNode.containerInfo!==A.containerInfo||S.stateNode.implementation!==A.implementation?(S=Uc(A,R.mode,Z),S.return=R,S):(S=c(S,A.children||[]),S.return=R,S)}function Y(R,S,A,Z,ke){return S===null||S.tag!==7?(S=Ro(A,R.mode,Z,ke),S.return=R,S):(S=c(S,A),S.return=R,S)}function Q(R,S,A){if(typeof S=="string"&&S!==""||typeof S=="number")return S=Hc(""+S,R.mode,A),S.return=R,S;if(typeof S=="object"&&S!==null){switch(S.$$typeof){case V:return A=_a(S.type,S.key,S.props,null,R.mode,A),A.ref=Xs(R,null,S),A.return=R,A;case se:return S=Uc(S,R.mode,A),S.return=R,S;case Ue:var Z=S._init;return Q(R,Z(S._payload),A)}if(yt(S)||T(S))return S=Ro(S,R.mode,A,null),S.return=R,S;oa(R,S)}return null}function q(R,S,A,Z){var ke=S!==null?S.key:null;if(typeof A=="string"&&A!==""||typeof A=="number")return ke!==null?null:m(R,S,""+A,Z);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case V:return A.key===ke?v(R,S,A,Z):null;case se:return A.key===ke?M(R,S,A,Z):null;case Ue:return ke=A._init,q(R,S,ke(A._payload),Z)}if(yt(A)||T(A))return ke!==null?null:Y(R,S,A,Z,null);oa(R,A)}return null}function fe(R,S,A,Z,ke){if(typeof Z=="string"&&Z!==""||typeof Z=="number")return R=R.get(A)||null,m(S,R,""+Z,ke);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case V:return R=R.get(Z.key===null?A:Z.key)||null,v(S,R,Z,ke);case se:return R=R.get(Z.key===null?A:Z.key)||null,M(S,R,Z,ke);case Ue:var Ae=Z._init;return fe(R,S,A,Ae(Z._payload),ke)}if(yt(Z)||T(Z))return R=R.get(A)||null,Y(S,R,Z,ke,null);oa(S,Z)}return null}function Se(R,S,A,Z){for(var ke=null,Ae=null,Te=S,ze=S=0,Lt=null;Te!==null&&ze<A.length;ze++){Te.index>ze?(Lt=Te,Te=null):Lt=Te.sibling;var Ye=q(R,Te,A[ze],Z);if(Ye===null){Te===null&&(Te=Lt);break}t&&Te&&Ye.alternate===null&&n(R,Te),S=u(Ye,S,ze),Ae===null?ke=Ye:Ae.sibling=Ye,Ae=Ye,Te=Lt}if(ze===A.length)return o(R,Te),ct&&jo(R,ze),ke;if(Te===null){for(;ze<A.length;ze++)Te=Q(R,A[ze],Z),Te!==null&&(S=u(Te,S,ze),Ae===null?ke=Te:Ae.sibling=Te,Ae=Te);return ct&&jo(R,ze),ke}for(Te=i(R,Te);ze<A.length;ze++)Lt=fe(Te,R,ze,A[ze],Z),Lt!==null&&(t&&Lt.alternate!==null&&Te.delete(Lt.key===null?ze:Lt.key),S=u(Lt,S,ze),Ae===null?ke=Lt:Ae.sibling=Lt,Ae=Lt);return t&&Te.forEach(function(oo){return n(R,oo)}),ct&&jo(R,ze),ke}function je(R,S,A,Z){var ke=T(A);if(typeof ke!="function")throw Error(a(150));if(A=ke.call(A),A==null)throw Error(a(151));for(var Ae=ke=null,Te=S,ze=S=0,Lt=null,Ye=A.next();Te!==null&&!Ye.done;ze++,Ye=A.next()){Te.index>ze?(Lt=Te,Te=null):Lt=Te.sibling;var oo=q(R,Te,Ye.value,Z);if(oo===null){Te===null&&(Te=Lt);break}t&&Te&&oo.alternate===null&&n(R,Te),S=u(oo,S,ze),Ae===null?ke=oo:Ae.sibling=oo,Ae=oo,Te=Lt}if(Ye.done)return o(R,Te),ct&&jo(R,ze),ke;if(Te===null){for(;!Ye.done;ze++,Ye=A.next())Ye=Q(R,Ye.value,Z),Ye!==null&&(S=u(Ye,S,ze),Ae===null?ke=Ye:Ae.sibling=Ye,Ae=Ye);return ct&&jo(R,ze),ke}for(Te=i(R,Te);!Ye.done;ze++,Ye=A.next())Ye=fe(Te,R,ze,Ye.value,Z),Ye!==null&&(t&&Ye.alternate!==null&&Te.delete(Ye.key===null?ze:Ye.key),S=u(Ye,S,ze),Ae===null?ke=Ye:Ae.sibling=Ye,Ae=Ye);return t&&Te.forEach(function(i0){return n(R,i0)}),ct&&jo(R,ze),ke}function bt(R,S,A,Z){if(typeof A=="object"&&A!==null&&A.type===N&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case V:e:{for(var ke=A.key,Ae=S;Ae!==null;){if(Ae.key===ke){if(ke=A.type,ke===N){if(Ae.tag===7){o(R,Ae.sibling),S=c(Ae,A.props.children),S.return=R,R=S;break e}}else if(Ae.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===Ue&&tp(ke)===Ae.type){o(R,Ae.sibling),S=c(Ae,A.props),S.ref=Xs(R,Ae,A),S.return=R,R=S;break e}o(R,Ae);break}else n(R,Ae);Ae=Ae.sibling}A.type===N?(S=Ro(A.props.children,R.mode,Z,A.key),S.return=R,R=S):(Z=_a(A.type,A.key,A.props,null,R.mode,Z),Z.ref=Xs(R,S,A),Z.return=R,R=Z)}return p(R);case se:e:{for(Ae=A.key;S!==null;){if(S.key===Ae)if(S.tag===4&&S.stateNode.containerInfo===A.containerInfo&&S.stateNode.implementation===A.implementation){o(R,S.sibling),S=c(S,A.children||[]),S.return=R,R=S;break e}else{o(R,S);break}else n(R,S);S=S.sibling}S=Uc(A,R.mode,Z),S.return=R,R=S}return p(R);case Ue:return Ae=A._init,bt(R,S,Ae(A._payload),Z)}if(yt(A))return Se(R,S,A,Z);if(T(A))return je(R,S,A,Z);oa(R,A)}return typeof A=="string"&&A!==""||typeof A=="number"?(A=""+A,S!==null&&S.tag===6?(o(R,S.sibling),S=c(S,A),S.return=R,R=S):(o(R,S),S=Hc(A,R.mode,Z),S.return=R,R=S),p(R)):o(R,S)}return bt}var is=np(!0),rp=np(!1),sa=qr(null),ia=null,as=null,Jl=null;function Zl(){Jl=as=ia=null}function ec(t){var n=sa.current;ot(sa),t._currentValue=n}function tc(t,n,o){for(;t!==null;){var i=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,i!==null&&(i.childLanes|=n)):i!==null&&(i.childLanes&n)!==n&&(i.childLanes|=n),t===o)break;t=t.return}}function ls(t,n){ia=t,Jl=as=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&n)!==0&&(un=!0),t.firstContext=null)}function Fn(t){var n=t._currentValue;if(Jl!==t)if(t={context:t,memoizedValue:n,next:null},as===null){if(ia===null)throw Error(a(308));as=t,ia.dependencies={lanes:0,firstContext:t}}else as=as.next=t;return n}var ko=null;function nc(t){ko===null?ko=[t]:ko.push(t)}function op(t,n,o,i){var c=n.interleaved;return c===null?(o.next=o,nc(n)):(o.next=c.next,c.next=o),n.interleaved=o,Rr(t,i)}function Rr(t,n){t.lanes|=n;var o=t.alternate;for(o!==null&&(o.lanes|=n),o=t,t=t.return;t!==null;)t.childLanes|=n,o=t.alternate,o!==null&&(o.childLanes|=n),o=t,t=t.return;return o.tag===3?o.stateNode:null}var Qr=!1;function rc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function sp(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ar(t,n){return{eventTime:t,lane:n,tag:0,payload:null,callback:null,next:null}}function Xr(t,n,o){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(qe&2)!==0){var c=i.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),i.pending=n,Rr(t,o)}return c=i.interleaved,c===null?(n.next=n,nc(i)):(n.next=c.next,c.next=n),i.interleaved=n,Rr(t,o)}function aa(t,n,o){if(n=n.updateQueue,n!==null&&(n=n.shared,(o&4194240)!==0)){var i=n.lanes;i&=t.pendingLanes,o|=i,n.lanes=o,bo(t,o)}}function ip(t,n){var o=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,o===i)){var c=null,u=null;if(o=o.firstBaseUpdate,o!==null){do{var p={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};u===null?c=u=p:u=u.next=p,o=o.next}while(o!==null);u===null?c=u=n:u=u.next=n}else c=u=n;o={baseState:i.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:i.shared,effects:i.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=n:t.next=n,o.lastBaseUpdate=n}function la(t,n,o,i){var c=t.updateQueue;Qr=!1;var u=c.firstBaseUpdate,p=c.lastBaseUpdate,m=c.shared.pending;if(m!==null){c.shared.pending=null;var v=m,M=v.next;v.next=null,p===null?u=M:p.next=M,p=v;var Y=t.alternate;Y!==null&&(Y=Y.updateQueue,m=Y.lastBaseUpdate,m!==p&&(m===null?Y.firstBaseUpdate=M:m.next=M,Y.lastBaseUpdate=v))}if(u!==null){var Q=c.baseState;p=0,Y=M=v=null,m=u;do{var q=m.lane,fe=m.eventTime;if((i&q)===q){Y!==null&&(Y=Y.next={eventTime:fe,lane:0,tag:m.tag,payload:m.payload,callback:m.callback,next:null});e:{var Se=t,je=m;switch(q=n,fe=o,je.tag){case 1:if(Se=je.payload,typeof Se=="function"){Q=Se.call(fe,Q,q);break e}Q=Se;break e;case 3:Se.flags=Se.flags&-65537|128;case 0:if(Se=je.payload,q=typeof Se=="function"?Se.call(fe,Q,q):Se,q==null)break e;Q=_({},Q,q);break e;case 2:Qr=!0}}m.callback!==null&&m.lane!==0&&(t.flags|=64,q=c.effects,q===null?c.effects=[m]:q.push(m))}else fe={eventTime:fe,lane:q,tag:m.tag,payload:m.payload,callback:m.callback,next:null},Y===null?(M=Y=fe,v=Q):Y=Y.next=fe,p|=q;if(m=m.next,m===null){if(m=c.shared.pending,m===null)break;q=m,m=q.next,q.next=null,c.lastBaseUpdate=q,c.shared.pending=null}}while(!0);if(Y===null&&(v=Q),c.baseState=v,c.firstBaseUpdate=M,c.lastBaseUpdate=Y,n=c.shared.interleaved,n!==null){c=n;do p|=c.lane,c=c.next;while(c!==n)}else u===null&&(c.shared.lanes=0);Co|=p,t.lanes=p,t.memoizedState=Q}}function ap(t,n,o){if(t=n.effects,n.effects=null,t!==null)for(n=0;n<t.length;n++){var i=t[n],c=i.callback;if(c!==null){if(i.callback=null,i=o,typeof c!="function")throw Error(a(191,c));c.call(i)}}}var Js={},yr=qr(Js),Zs=qr(Js),ei=qr(Js);function No(t){if(t===Js)throw Error(a(174));return t}function oc(t,n){switch(nt(ei,n),nt(Zs,t),nt(yr,Js),t=n.nodeType,t){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:mn(null,"");break;default:t=t===8?n.parentNode:n,n=t.namespaceURI||null,t=t.tagName,n=mn(n,t)}ot(yr),nt(yr,n)}function cs(){ot(yr),ot(Zs),ot(ei)}function lp(t){No(ei.current);var n=No(yr.current),o=mn(n,t.type);n!==o&&(nt(Zs,t),nt(yr,o))}function sc(t){Zs.current===t&&(ot(yr),ot(Zs))}var ft=qr(0);function ca(t){for(var n=t;n!==null;){if(n.tag===13){var o=n.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ic=[];function ac(){for(var t=0;t<ic.length;t++)ic[t]._workInProgressVersionPrimary=null;ic.length=0}var ua=oe.ReactCurrentDispatcher,lc=oe.ReactCurrentBatchConfig,Eo=0,ht=null,It=null,Mt=null,da=!1,ti=!1,ni=0,_g=0;function Yt(){throw Error(a(321))}function cc(t,n){if(n===null)return!1;for(var o=0;o<n.length&&o<t.length;o++)if(!er(t[o],n[o]))return!1;return!0}function uc(t,n,o,i,c,u){if(Eo=u,ht=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ua.current=t===null||t.memoizedState===null?Ag:Tg,t=o(i,c),ti){u=0;do{if(ti=!1,ni=0,25<=u)throw Error(a(301));u+=1,Mt=It=null,n.updateQueue=null,ua.current=Pg,t=o(i,c)}while(ti)}if(ua.current=ha,n=It!==null&&It.next!==null,Eo=0,Mt=It=ht=null,da=!1,n)throw Error(a(300));return t}function dc(){var t=ni!==0;return ni=0,t}function br(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Mt===null?ht.memoizedState=Mt=t:Mt=Mt.next=t,Mt}function Dn(){if(It===null){var t=ht.alternate;t=t!==null?t.memoizedState:null}else t=It.next;var n=Mt===null?ht.memoizedState:Mt.next;if(n!==null)Mt=n,It=t;else{if(t===null)throw Error(a(310));It=t,t={memoizedState:It.memoizedState,baseState:It.baseState,baseQueue:It.baseQueue,queue:It.queue,next:null},Mt===null?ht.memoizedState=Mt=t:Mt=Mt.next=t}return Mt}function ri(t,n){return typeof n=="function"?n(t):n}function pc(t){var n=Dn(),o=n.queue;if(o===null)throw Error(a(311));o.lastRenderedReducer=t;var i=It,c=i.baseQueue,u=o.pending;if(u!==null){if(c!==null){var p=c.next;c.next=u.next,u.next=p}i.baseQueue=c=u,o.pending=null}if(c!==null){u=c.next,i=i.baseState;var m=p=null,v=null,M=u;do{var Y=M.lane;if((Eo&Y)===Y)v!==null&&(v=v.next={lane:0,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null}),i=M.hasEagerState?M.eagerState:t(i,M.action);else{var Q={lane:Y,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null};v===null?(m=v=Q,p=i):v=v.next=Q,ht.lanes|=Y,Co|=Y}M=M.next}while(M!==null&&M!==u);v===null?p=i:v.next=m,er(i,n.memoizedState)||(un=!0),n.memoizedState=i,n.baseState=p,n.baseQueue=v,o.lastRenderedState=i}if(t=o.interleaved,t!==null){c=t;do u=c.lane,ht.lanes|=u,Co|=u,c=c.next;while(c!==t)}else c===null&&(o.lanes=0);return[n.memoizedState,o.dispatch]}function fc(t){var n=Dn(),o=n.queue;if(o===null)throw Error(a(311));o.lastRenderedReducer=t;var i=o.dispatch,c=o.pending,u=n.memoizedState;if(c!==null){o.pending=null;var p=c=c.next;do u=t(u,p.action),p=p.next;while(p!==c);er(u,n.memoizedState)||(un=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),o.lastRenderedState=u}return[u,i]}function cp(){}function up(t,n){var o=ht,i=Dn(),c=n(),u=!er(i.memoizedState,c);if(u&&(i.memoizedState=c,un=!0),i=i.queue,hc(fp.bind(null,o,i,t),[t]),i.getSnapshot!==n||u||Mt!==null&&Mt.memoizedState.tag&1){if(o.flags|=2048,oi(9,pp.bind(null,o,i,c,n),void 0,null),zt===null)throw Error(a(349));(Eo&30)!==0||dp(o,n,c)}return c}function dp(t,n,o){t.flags|=16384,t={getSnapshot:n,value:o},n=ht.updateQueue,n===null?(n={lastEffect:null,stores:null},ht.updateQueue=n,n.stores=[t]):(o=n.stores,o===null?n.stores=[t]:o.push(t))}function pp(t,n,o,i){n.value=o,n.getSnapshot=i,hp(n)&&mp(t)}function fp(t,n,o){return o(function(){hp(n)&&mp(t)})}function hp(t){var n=t.getSnapshot;t=t.value;try{var o=n();return!er(t,o)}catch{return!0}}function mp(t){var n=Rr(t,1);n!==null&&sr(n,t,1,-1)}function gp(t){var n=br();return typeof t=="function"&&(t=t()),n.memoizedState=n.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ri,lastRenderedState:t},n.queue=t,t=t.dispatch=Rg.bind(null,ht,t),[n.memoizedState,t]}function oi(t,n,o,i){return t={tag:t,create:n,destroy:o,deps:i,next:null},n=ht.updateQueue,n===null?(n={lastEffect:null,stores:null},ht.updateQueue=n,n.lastEffect=t.next=t):(o=n.lastEffect,o===null?n.lastEffect=t.next=t:(i=o.next,o.next=t,t.next=i,n.lastEffect=t)),t}function xp(){return Dn().memoizedState}function pa(t,n,o,i){var c=br();ht.flags|=t,c.memoizedState=oi(1|n,o,void 0,i===void 0?null:i)}function fa(t,n,o,i){var c=Dn();i=i===void 0?null:i;var u=void 0;if(It!==null){var p=It.memoizedState;if(u=p.destroy,i!==null&&cc(i,p.deps)){c.memoizedState=oi(n,o,u,i);return}}ht.flags|=t,c.memoizedState=oi(1|n,o,u,i)}function yp(t,n){return pa(8390656,8,t,n)}function hc(t,n){return fa(2048,8,t,n)}function bp(t,n){return fa(4,2,t,n)}function vp(t,n){return fa(4,4,t,n)}function wp(t,n){if(typeof n=="function")return t=t(),n(t),function(){n(null)};if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Sp(t,n,o){return o=o!=null?o.concat([t]):null,fa(4,4,wp.bind(null,n,t),o)}function mc(){}function jp(t,n){var o=Dn();n=n===void 0?null:n;var i=o.memoizedState;return i!==null&&n!==null&&cc(n,i[1])?i[0]:(o.memoizedState=[t,n],t)}function kp(t,n){var o=Dn();n=n===void 0?null:n;var i=o.memoizedState;return i!==null&&n!==null&&cc(n,i[1])?i[0]:(t=t(),o.memoizedState=[t,n],t)}function Np(t,n,o){return(Eo&21)===0?(t.baseState&&(t.baseState=!1,un=!0),t.memoizedState=o):(er(o,n)||(o=Pt(),ht.lanes|=o,Co|=o,t.baseState=!0),n)}function $g(t,n){var o=Ge;Ge=o!==0&&4>o?o:4,t(!0);var i=lc.transition;lc.transition={};try{t(!1),n()}finally{Ge=o,lc.transition=i}}function Ep(){return Dn().memoizedState}function Ig(t,n,o){var i=to(t);if(o={lane:i,action:o,hasEagerState:!1,eagerState:null,next:null},Cp(t))_p(n,o);else if(o=op(t,n,o,i),o!==null){var c=tn();sr(o,t,i,c),$p(o,n,i)}}function Rg(t,n,o){var i=to(t),c={lane:i,action:o,hasEagerState:!1,eagerState:null,next:null};if(Cp(t))_p(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var p=n.lastRenderedState,m=u(p,o);if(c.hasEagerState=!0,c.eagerState=m,er(m,p)){var v=n.interleaved;v===null?(c.next=c,nc(n)):(c.next=v.next,v.next=c),n.interleaved=c;return}}catch{}finally{}o=op(t,n,c,i),o!==null&&(c=tn(),sr(o,t,i,c),$p(o,n,i))}}function Cp(t){var n=t.alternate;return t===ht||n!==null&&n===ht}function _p(t,n){ti=da=!0;var o=t.pending;o===null?n.next=n:(n.next=o.next,o.next=n),t.pending=n}function $p(t,n,o){if((o&4194240)!==0){var i=n.lanes;i&=t.pendingLanes,o|=i,n.lanes=o,bo(t,o)}}var ha={readContext:Fn,useCallback:Yt,useContext:Yt,useEffect:Yt,useImperativeHandle:Yt,useInsertionEffect:Yt,useLayoutEffect:Yt,useMemo:Yt,useReducer:Yt,useRef:Yt,useState:Yt,useDebugValue:Yt,useDeferredValue:Yt,useTransition:Yt,useMutableSource:Yt,useSyncExternalStore:Yt,useId:Yt,unstable_isNewReconciler:!1},Ag={readContext:Fn,useCallback:function(t,n){return br().memoizedState=[t,n===void 0?null:n],t},useContext:Fn,useEffect:yp,useImperativeHandle:function(t,n,o){return o=o!=null?o.concat([t]):null,pa(4194308,4,wp.bind(null,n,t),o)},useLayoutEffect:function(t,n){return pa(4194308,4,t,n)},useInsertionEffect:function(t,n){return pa(4,2,t,n)},useMemo:function(t,n){var o=br();return n=n===void 0?null:n,t=t(),o.memoizedState=[t,n],t},useReducer:function(t,n,o){var i=br();return n=o!==void 0?o(n):n,i.memoizedState=i.baseState=n,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},i.queue=t,t=t.dispatch=Ig.bind(null,ht,t),[i.memoizedState,t]},useRef:function(t){var n=br();return t={current:t},n.memoizedState=t},useState:gp,useDebugValue:mc,useDeferredValue:function(t){return br().memoizedState=t},useTransition:function(){var t=gp(!1),n=t[0];return t=$g.bind(null,t[1]),br().memoizedState=t,[n,t]},useMutableSource:function(){},useSyncExternalStore:function(t,n,o){var i=ht,c=br();if(ct){if(o===void 0)throw Error(a(407));o=o()}else{if(o=n(),zt===null)throw Error(a(349));(Eo&30)!==0||dp(i,n,o)}c.memoizedState=o;var u={value:o,getSnapshot:n};return c.queue=u,yp(fp.bind(null,i,u,t),[t]),i.flags|=2048,oi(9,pp.bind(null,i,u,o,n),void 0,null),o},useId:function(){var t=br(),n=zt.identifierPrefix;if(ct){var o=Ir,i=$r;o=(i&~(1<<32-Ke(i)-1)).toString(32)+o,n=":"+n+"R"+o,o=ni++,0<o&&(n+="H"+o.toString(32)),n+=":"}else o=_g++,n=":"+n+"r"+o.toString(32)+":";return t.memoizedState=n},unstable_isNewReconciler:!1},Tg={readContext:Fn,useCallback:jp,useContext:Fn,useEffect:hc,useImperativeHandle:Sp,useInsertionEffect:bp,useLayoutEffect:vp,useMemo:kp,useReducer:pc,useRef:xp,useState:function(){return pc(ri)},useDebugValue:mc,useDeferredValue:function(t){var n=Dn();return Np(n,It.memoizedState,t)},useTransition:function(){var t=pc(ri)[0],n=Dn().memoizedState;return[t,n]},useMutableSource:cp,useSyncExternalStore:up,useId:Ep,unstable_isNewReconciler:!1},Pg={readContext:Fn,useCallback:jp,useContext:Fn,useEffect:hc,useImperativeHandle:Sp,useInsertionEffect:bp,useLayoutEffect:vp,useMemo:kp,useReducer:fc,useRef:xp,useState:function(){return fc(ri)},useDebugValue:mc,useDeferredValue:function(t){var n=Dn();return It===null?n.memoizedState=t:Np(n,It.memoizedState,t)},useTransition:function(){var t=fc(ri)[0],n=Dn().memoizedState;return[t,n]},useMutableSource:cp,useSyncExternalStore:up,useId:Ep,unstable_isNewReconciler:!1};function nr(t,n){if(t&&t.defaultProps){n=_({},n),t=t.defaultProps;for(var o in t)n[o]===void 0&&(n[o]=t[o]);return n}return n}function gc(t,n,o,i){n=t.memoizedState,o=o(i,n),o=o==null?n:_({},n,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var ma={isMounted:function(t){return(t=t._reactInternals)?Zt(t)===t:!1},enqueueSetState:function(t,n,o){t=t._reactInternals;var i=tn(),c=to(t),u=Ar(i,c);u.payload=n,o!=null&&(u.callback=o),n=Xr(t,u,c),n!==null&&(sr(n,t,c,i),aa(n,t,c))},enqueueReplaceState:function(t,n,o){t=t._reactInternals;var i=tn(),c=to(t),u=Ar(i,c);u.tag=1,u.payload=n,o!=null&&(u.callback=o),n=Xr(t,u,c),n!==null&&(sr(n,t,c,i),aa(n,t,c))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var o=tn(),i=to(t),c=Ar(o,i);c.tag=2,n!=null&&(c.callback=n),n=Xr(t,c,i),n!==null&&(sr(n,t,i,o),aa(n,t,i))}};function Ip(t,n,o,i,c,u,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,u,p):n.prototype&&n.prototype.isPureReactComponent?!Vs(o,i)||!Vs(c,u):!0}function Rp(t,n,o){var i=!1,c=Yr,u=n.contextType;return typeof u=="object"&&u!==null?u=Fn(u):(c=cn(n)?wo:qt.current,i=n.contextTypes,u=(i=i!=null)?ns(t,c):Yr),n=new n(o,u),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=ma,t.stateNode=n,n._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=u),n}function Ap(t,n,o,i){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(o,i),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(o,i),n.state!==t&&ma.enqueueReplaceState(n,n.state,null)}function xc(t,n,o,i){var c=t.stateNode;c.props=o,c.state=t.memoizedState,c.refs={},rc(t);var u=n.contextType;typeof u=="object"&&u!==null?c.context=Fn(u):(u=cn(n)?wo:qt.current,c.context=ns(t,u)),c.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(gc(t,n,u,o),c.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(n=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),n!==c.state&&ma.enqueueReplaceState(c,c.state,null),la(t,o,c,i),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function us(t,n){try{var o="",i=n;do o+=ye(i),i=i.return;while(i);var c=o}catch(u){c=`
Error generating stack: `+u.message+`
`+u.stack}return{value:t,source:n,stack:c,digest:null}}function yc(t,n,o){return{value:t,source:null,stack:o??null,digest:n??null}}function bc(t,n){try{console.error(n.value)}catch(o){setTimeout(function(){throw o})}}var Mg=typeof WeakMap=="function"?WeakMap:Map;function Tp(t,n,o){o=Ar(-1,o),o.tag=3,o.payload={element:null};var i=n.value;return o.callback=function(){Sa||(Sa=!0,Pc=i),bc(t,n)},o}function Pp(t,n,o){o=Ar(-1,o),o.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var c=n.value;o.payload=function(){return i(c)},o.callback=function(){bc(t,n)}}var u=t.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(o.callback=function(){bc(t,n),typeof i!="function"&&(Zr===null?Zr=new Set([this]):Zr.add(this));var p=n.stack;this.componentDidCatch(n.value,{componentStack:p!==null?p:""})}),o}function Mp(t,n,o){var i=t.pingCache;if(i===null){i=t.pingCache=new Mg;var c=new Set;i.set(n,c)}else c=i.get(n),c===void 0&&(c=new Set,i.set(n,c));c.has(o)||(c.add(o),t=Kg.bind(null,t,n,o),n.then(t,t))}function zp(t){do{var n;if((n=t.tag===13)&&(n=t.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return t;t=t.return}while(t!==null);return null}function Lp(t,n,o,i,c){return(t.mode&1)===0?(t===n?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(n=Ar(-1,1),n.tag=2,Xr(o,n,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var zg=oe.ReactCurrentOwner,un=!1;function en(t,n,o,i){n.child=t===null?rp(n,null,o,i):is(n,t.child,o,i)}function Op(t,n,o,i,c){o=o.render;var u=n.ref;return ls(n,c),i=uc(t,n,o,i,u,c),o=dc(),t!==null&&!un?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Tr(t,n,c)):(ct&&o&&ql(n),n.flags|=1,en(t,n,i,c),n.child)}function Fp(t,n,o,i,c){if(t===null){var u=o.type;return typeof u=="function"&&!Bc(u)&&u.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(n.tag=15,n.type=u,Dp(t,n,u,i,c)):(t=_a(o.type,null,i,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,(t.lanes&c)===0){var p=u.memoizedProps;if(o=o.compare,o=o!==null?o:Vs,o(p,i)&&t.ref===n.ref)return Tr(t,n,c)}return n.flags|=1,t=ro(u,i),t.ref=n.ref,t.return=n,n.child=t}function Dp(t,n,o,i,c){if(t!==null){var u=t.memoizedProps;if(Vs(u,i)&&t.ref===n.ref)if(un=!1,n.pendingProps=i=u,(t.lanes&c)!==0)(t.flags&131072)!==0&&(un=!0);else return n.lanes=t.lanes,Tr(t,n,c)}return vc(t,n,o,i,c)}function Bp(t,n,o){var i=n.pendingProps,c=i.children,u=t!==null?t.memoizedState:null;if(i.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},nt(ps,Sn),Sn|=o;else{if((o&1073741824)===0)return t=u!==null?u.baseLanes|o:o,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:t,cachePool:null,transitions:null},n.updateQueue=null,nt(ps,Sn),Sn|=t,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=u!==null?u.baseLanes:o,nt(ps,Sn),Sn|=i}else u!==null?(i=u.baseLanes|o,n.memoizedState=null):i=o,nt(ps,Sn),Sn|=i;return en(t,n,c,o),n.child}function Hp(t,n){var o=n.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(n.flags|=512,n.flags|=2097152)}function vc(t,n,o,i,c){var u=cn(o)?wo:qt.current;return u=ns(n,u),ls(n,c),o=uc(t,n,o,i,u,c),i=dc(),t!==null&&!un?(n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~c,Tr(t,n,c)):(ct&&i&&ql(n),n.flags|=1,en(t,n,o,c),n.child)}function Up(t,n,o,i,c){if(cn(o)){var u=!0;Zi(n)}else u=!1;if(ls(n,c),n.stateNode===null)xa(t,n),Rp(n,o,i),xc(n,o,i,c),i=!0;else if(t===null){var p=n.stateNode,m=n.memoizedProps;p.props=m;var v=p.context,M=o.contextType;typeof M=="object"&&M!==null?M=Fn(M):(M=cn(o)?wo:qt.current,M=ns(n,M));var Y=o.getDerivedStateFromProps,Q=typeof Y=="function"||typeof p.getSnapshotBeforeUpdate=="function";Q||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(m!==i||v!==M)&&Ap(n,p,i,M),Qr=!1;var q=n.memoizedState;p.state=q,la(n,i,p,c),v=n.memoizedState,m!==i||q!==v||ln.current||Qr?(typeof Y=="function"&&(gc(n,o,Y,i),v=n.memoizedState),(m=Qr||Ip(n,o,m,i,q,v,M))?(Q||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(n.flags|=4194308)):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=i,n.memoizedState=v),p.props=i,p.state=v,p.context=M,i=m):(typeof p.componentDidMount=="function"&&(n.flags|=4194308),i=!1)}else{p=n.stateNode,sp(t,n),m=n.memoizedProps,M=n.type===n.elementType?m:nr(n.type,m),p.props=M,Q=n.pendingProps,q=p.context,v=o.contextType,typeof v=="object"&&v!==null?v=Fn(v):(v=cn(o)?wo:qt.current,v=ns(n,v));var fe=o.getDerivedStateFromProps;(Y=typeof fe=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(m!==Q||q!==v)&&Ap(n,p,i,v),Qr=!1,q=n.memoizedState,p.state=q,la(n,i,p,c);var Se=n.memoizedState;m!==Q||q!==Se||ln.current||Qr?(typeof fe=="function"&&(gc(n,o,fe,i),Se=n.memoizedState),(M=Qr||Ip(n,o,M,i,q,Se,v)||!1)?(Y||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(i,Se,v),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(i,Se,v)),typeof p.componentDidUpdate=="function"&&(n.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof p.componentDidUpdate!="function"||m===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=i,n.memoizedState=Se),p.props=i,p.state=Se,p.context=v,i=M):(typeof p.componentDidUpdate!="function"||m===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),i=!1)}return wc(t,n,o,i,u,c)}function wc(t,n,o,i,c,u){Hp(t,n);var p=(n.flags&128)!==0;if(!i&&!p)return c&&Yd(n,o,!1),Tr(t,n,u);i=n.stateNode,zg.current=n;var m=p&&typeof o.getDerivedStateFromError!="function"?null:i.render();return n.flags|=1,t!==null&&p?(n.child=is(n,t.child,null,u),n.child=is(n,null,m,u)):en(t,n,m,u),n.memoizedState=i.state,c&&Yd(n,o,!0),n.child}function Vp(t){var n=t.stateNode;n.pendingContext?Gd(t,n.pendingContext,n.pendingContext!==n.context):n.context&&Gd(t,n.context,!1),oc(t,n.containerInfo)}function Wp(t,n,o,i,c){return ss(),Xl(c),n.flags|=256,en(t,n,o,i),n.child}var Sc={dehydrated:null,treeContext:null,retryLane:0};function jc(t){return{baseLanes:t,cachePool:null,transitions:null}}function Gp(t,n,o){var i=n.pendingProps,c=ft.current,u=!1,p=(n.flags&128)!==0,m;if((m=p)||(m=t!==null&&t.memoizedState===null?!1:(c&2)!==0),m?(u=!0,n.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),nt(ft,c&1),t===null)return Ql(n),t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((n.mode&1)===0?n.lanes=1:t.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(p=i.children,t=i.fallback,u?(i=n.mode,u=n.child,p={mode:"hidden",children:p},(i&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=p):u=$a(p,i,0,null),t=Ro(t,i,o,null),u.return=n,t.return=n,u.sibling=t,n.child=u,n.child.memoizedState=jc(o),n.memoizedState=Sc,t):kc(n,p));if(c=t.memoizedState,c!==null&&(m=c.dehydrated,m!==null))return Lg(t,n,p,i,m,c,o);if(u){u=i.fallback,p=n.mode,c=t.child,m=c.sibling;var v={mode:"hidden",children:i.children};return(p&1)===0&&n.child!==c?(i=n.child,i.childLanes=0,i.pendingProps=v,n.deletions=null):(i=ro(c,v),i.subtreeFlags=c.subtreeFlags&14680064),m!==null?u=ro(m,u):(u=Ro(u,p,o,null),u.flags|=2),u.return=n,i.return=n,i.sibling=u,n.child=i,i=u,u=n.child,p=t.child.memoizedState,p=p===null?jc(o):{baseLanes:p.baseLanes|o,cachePool:null,transitions:p.transitions},u.memoizedState=p,u.childLanes=t.childLanes&~o,n.memoizedState=Sc,i}return u=t.child,t=u.sibling,i=ro(u,{mode:"visible",children:i.children}),(n.mode&1)===0&&(i.lanes=o),i.return=n,i.sibling=null,t!==null&&(o=n.deletions,o===null?(n.deletions=[t],n.flags|=16):o.push(t)),n.child=i,n.memoizedState=null,i}function kc(t,n){return n=$a({mode:"visible",children:n},t.mode,0,null),n.return=t,t.child=n}function ga(t,n,o,i){return i!==null&&Xl(i),is(n,t.child,null,o),t=kc(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Lg(t,n,o,i,c,u,p){if(o)return n.flags&256?(n.flags&=-257,i=yc(Error(a(422))),ga(t,n,p,i)):n.memoizedState!==null?(n.child=t.child,n.flags|=128,null):(u=i.fallback,c=n.mode,i=$a({mode:"visible",children:i.children},c,0,null),u=Ro(u,c,p,null),u.flags|=2,i.return=n,u.return=n,i.sibling=u,n.child=i,(n.mode&1)!==0&&is(n,t.child,null,p),n.child.memoizedState=jc(p),n.memoizedState=Sc,u);if((n.mode&1)===0)return ga(t,n,p,null);if(c.data==="$!"){if(i=c.nextSibling&&c.nextSibling.dataset,i)var m=i.dgst;return i=m,u=Error(a(419)),i=yc(u,i,void 0),ga(t,n,p,i)}if(m=(p&t.childLanes)!==0,un||m){if(i=zt,i!==null){switch(p&-p){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(i.suspendedLanes|p))!==0?0:c,c!==0&&c!==u.retryLane&&(u.retryLane=c,Rr(t,c),sr(i,t,c,-1))}return Dc(),i=yc(Error(a(421))),ga(t,n,p,i)}return c.data==="$?"?(n.flags|=128,n.child=t.child,n=Qg.bind(null,t),c._reactRetry=n,null):(t=u.treeContext,wn=Gr(c.nextSibling),vn=n,ct=!0,tr=null,t!==null&&(Ln[On++]=$r,Ln[On++]=Ir,Ln[On++]=So,$r=t.id,Ir=t.overflow,So=n),n=kc(n,i.children),n.flags|=4096,n)}function qp(t,n,o){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n),tc(t.return,n,o)}function Nc(t,n,o,i,c){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:i,tail:o,tailMode:c}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=i,u.tail=o,u.tailMode=c)}function Yp(t,n,o){var i=n.pendingProps,c=i.revealOrder,u=i.tail;if(en(t,n,i.children,o),i=ft.current,(i&2)!==0)i=i&1|2,n.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&qp(t,o,n);else if(t.tag===19)qp(t,o,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(nt(ft,i),(n.mode&1)===0)n.memoizedState=null;else switch(c){case"forwards":for(o=n.child,c=null;o!==null;)t=o.alternate,t!==null&&ca(t)===null&&(c=o),o=o.sibling;o=c,o===null?(c=n.child,n.child=null):(c=o.sibling,o.sibling=null),Nc(n,!1,c,o,u);break;case"backwards":for(o=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&ca(t)===null){n.child=c;break}t=c.sibling,c.sibling=o,o=c,c=t}Nc(n,!0,o,null,u);break;case"together":Nc(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function xa(t,n){(n.mode&1)===0&&t!==null&&(t.alternate=null,n.alternate=null,n.flags|=2)}function Tr(t,n,o){if(t!==null&&(n.dependencies=t.dependencies),Co|=n.lanes,(o&n.childLanes)===0)return null;if(t!==null&&n.child!==t.child)throw Error(a(153));if(n.child!==null){for(t=n.child,o=ro(t,t.pendingProps),n.child=o,o.return=n;t.sibling!==null;)t=t.sibling,o=o.sibling=ro(t,t.pendingProps),o.return=n;o.sibling=null}return n.child}function Og(t,n,o){switch(n.tag){case 3:Vp(n),ss();break;case 5:lp(n);break;case 1:cn(n.type)&&Zi(n);break;case 4:oc(n,n.stateNode.containerInfo);break;case 10:var i=n.type._context,c=n.memoizedProps.value;nt(sa,i._currentValue),i._currentValue=c;break;case 13:if(i=n.memoizedState,i!==null)return i.dehydrated!==null?(nt(ft,ft.current&1),n.flags|=128,null):(o&n.child.childLanes)!==0?Gp(t,n,o):(nt(ft,ft.current&1),t=Tr(t,n,o),t!==null?t.sibling:null);nt(ft,ft.current&1);break;case 19:if(i=(o&n.childLanes)!==0,(t.flags&128)!==0){if(i)return Yp(t,n,o);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),nt(ft,ft.current),i)break;return null;case 22:case 23:return n.lanes=0,Bp(t,n,o)}return Tr(t,n,o)}var Kp,Ec,Qp,Xp;Kp=function(t,n){for(var o=n.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break;for(;o.sibling===null;){if(o.return===null||o.return===n)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Ec=function(){},Qp=function(t,n,o,i){var c=t.memoizedProps;if(c!==i){t=n.stateNode,No(yr.current);var u=null;switch(o){case"input":c=Xt(t,c),i=Xt(t,i),u=[];break;case"select":c=_({},c,{value:void 0}),i=_({},i,{value:void 0}),u=[];break;case"textarea":c=Ct(t,c),i=Ct(t,i),u=[];break;default:typeof c.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Qi)}qn(o,i);var p;o=null;for(M in c)if(!i.hasOwnProperty(M)&&c.hasOwnProperty(M)&&c[M]!=null)if(M==="style"){var m=c[M];for(p in m)m.hasOwnProperty(p)&&(o||(o={}),o[p]="")}else M!=="dangerouslySetInnerHTML"&&M!=="children"&&M!=="suppressContentEditableWarning"&&M!=="suppressHydrationWarning"&&M!=="autoFocus"&&(d.hasOwnProperty(M)?u||(u=[]):(u=u||[]).push(M,null));for(M in i){var v=i[M];if(m=c!=null?c[M]:void 0,i.hasOwnProperty(M)&&v!==m&&(v!=null||m!=null))if(M==="style")if(m){for(p in m)!m.hasOwnProperty(p)||v&&v.hasOwnProperty(p)||(o||(o={}),o[p]="");for(p in v)v.hasOwnProperty(p)&&m[p]!==v[p]&&(o||(o={}),o[p]=v[p])}else o||(u||(u=[]),u.push(M,o)),o=v;else M==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,m=m?m.__html:void 0,v!=null&&m!==v&&(u=u||[]).push(M,v)):M==="children"?typeof v!="string"&&typeof v!="number"||(u=u||[]).push(M,""+v):M!=="suppressContentEditableWarning"&&M!=="suppressHydrationWarning"&&(d.hasOwnProperty(M)?(v!=null&&M==="onScroll"&&rt("scroll",t),u||m===v||(u=[])):(u=u||[]).push(M,v))}o&&(u=u||[]).push("style",o);var M=u;(n.updateQueue=M)&&(n.flags|=4)}},Xp=function(t,n,o,i){o!==i&&(n.flags|=4)};function si(t,n){if(!ct)switch(t.tailMode){case"hidden":n=t.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var i=null;o!==null;)o.alternate!==null&&(i=o),o=o.sibling;i===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Kt(t){var n=t.alternate!==null&&t.alternate.child===t.child,o=0,i=0;if(n)for(var c=t.child;c!==null;)o|=c.lanes|c.childLanes,i|=c.subtreeFlags&14680064,i|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)o|=c.lanes|c.childLanes,i|=c.subtreeFlags,i|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=i,t.childLanes=o,n}function Fg(t,n,o){var i=n.pendingProps;switch(Yl(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kt(n),null;case 1:return cn(n.type)&&Ji(),Kt(n),null;case 3:return i=n.stateNode,cs(),ot(ln),ot(qt),ac(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ra(n)?n.flags|=4:t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,tr!==null&&(Lc(tr),tr=null))),Ec(t,n),Kt(n),null;case 5:sc(n);var c=No(ei.current);if(o=n.type,t!==null&&n.stateNode!=null)Qp(t,n,o,i,c),t.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!i){if(n.stateNode===null)throw Error(a(166));return Kt(n),null}if(t=No(yr.current),ra(n)){i=n.stateNode,o=n.type;var u=n.memoizedProps;switch(i[xr]=n,i[Ks]=u,t=(n.mode&1)!==0,o){case"dialog":rt("cancel",i),rt("close",i);break;case"iframe":case"object":case"embed":rt("load",i);break;case"video":case"audio":for(c=0;c<Gs.length;c++)rt(Gs[c],i);break;case"source":rt("error",i);break;case"img":case"image":case"link":rt("error",i),rt("load",i);break;case"details":rt("toggle",i);break;case"input":Fe(i,u),rt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!u.multiple},rt("invalid",i);break;case"textarea":sn(i,u),rt("invalid",i)}qn(o,u),c=null;for(var p in u)if(u.hasOwnProperty(p)){var m=u[p];p==="children"?typeof m=="string"?i.textContent!==m&&(u.suppressHydrationWarning!==!0&&Ki(i.textContent,m,t),c=["children",m]):typeof m=="number"&&i.textContent!==""+m&&(u.suppressHydrationWarning!==!0&&Ki(i.textContent,m,t),c=["children",""+m]):d.hasOwnProperty(p)&&m!=null&&p==="onScroll"&&rt("scroll",i)}switch(o){case"input":ut(i),Ft(i,u,!0);break;case"textarea":ut(i),hn(i);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(i.onclick=Qi)}i=c,n.updateQueue=i,i!==null&&(n.flags|=4)}else{p=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=dt(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=p.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=p.createElement(o,{is:i.is}):(t=p.createElement(o),o==="select"&&(p=t,i.multiple?p.multiple=!0:i.size&&(p.size=i.size))):t=p.createElementNS(t,o),t[xr]=n,t[Ks]=i,Kp(t,n,!1,!1),n.stateNode=t;e:{switch(p=Nn(o,i),o){case"dialog":rt("cancel",t),rt("close",t),c=i;break;case"iframe":case"object":case"embed":rt("load",t),c=i;break;case"video":case"audio":for(c=0;c<Gs.length;c++)rt(Gs[c],t);c=i;break;case"source":rt("error",t),c=i;break;case"img":case"image":case"link":rt("error",t),rt("load",t),c=i;break;case"details":rt("toggle",t),c=i;break;case"input":Fe(t,i),c=Xt(t,i),rt("invalid",t);break;case"option":c=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},c=_({},i,{value:void 0}),rt("invalid",t);break;case"textarea":sn(t,i),c=Ct(t,i),rt("invalid",t);break;default:c=i}qn(o,c),m=c;for(u in m)if(m.hasOwnProperty(u)){var v=m[u];u==="style"?J(t,v):u==="dangerouslySetInnerHTML"?(v=v?v.__html:void 0,v!=null&&Ut(t,v)):u==="children"?typeof v=="string"?(o!=="textarea"||v!=="")&&_t(t,v):typeof v=="number"&&_t(t,""+v):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?v!=null&&u==="onScroll"&&rt("scroll",t):v!=null&&I(t,u,v,p))}switch(o){case"input":ut(t),Ft(t,i,!1);break;case"textarea":ut(t),hn(t);break;case"option":i.value!=null&&t.setAttribute("value",""+ge(i.value));break;case"select":t.multiple=!!i.multiple,u=i.value,u!=null?wt(t,!!i.multiple,u,!1):i.defaultValue!=null&&wt(t,!!i.multiple,i.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=Qi)}switch(o){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Kt(n),null;case 6:if(t&&n.stateNode!=null)Xp(t,n,t.memoizedProps,i);else{if(typeof i!="string"&&n.stateNode===null)throw Error(a(166));if(o=No(ei.current),No(yr.current),ra(n)){if(i=n.stateNode,o=n.memoizedProps,i[xr]=n,(u=i.nodeValue!==o)&&(t=vn,t!==null))switch(t.tag){case 3:Ki(i.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ki(i.nodeValue,o,(t.mode&1)!==0)}u&&(n.flags|=4)}else i=(o.nodeType===9?o:o.ownerDocument).createTextNode(i),i[xr]=n,n.stateNode=i}return Kt(n),null;case 13:if(ot(ft),i=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ct&&wn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)ep(),ss(),n.flags|=98560,u=!1;else if(u=ra(n),i!==null&&i.dehydrated!==null){if(t===null){if(!u)throw Error(a(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[xr]=n}else ss(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Kt(n),u=!1}else tr!==null&&(Lc(tr),tr=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=o,n):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(n.child.flags|=8192,(n.mode&1)!==0&&(t===null||(ft.current&1)!==0?Rt===0&&(Rt=3):Dc())),n.updateQueue!==null&&(n.flags|=4),Kt(n),null);case 4:return cs(),Ec(t,n),t===null&&qs(n.stateNode.containerInfo),Kt(n),null;case 10:return ec(n.type._context),Kt(n),null;case 17:return cn(n.type)&&Ji(),Kt(n),null;case 19:if(ot(ft),u=n.memoizedState,u===null)return Kt(n),null;if(i=(n.flags&128)!==0,p=u.rendering,p===null)if(i)si(u,!1);else{if(Rt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(p=ca(t),p!==null){for(n.flags|=128,si(u,!1),i=p.updateQueue,i!==null&&(n.updateQueue=i,n.flags|=4),n.subtreeFlags=0,i=o,o=n.child;o!==null;)u=o,t=i,u.flags&=14680066,p=u.alternate,p===null?(u.childLanes=0,u.lanes=t,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=p.childLanes,u.lanes=p.lanes,u.child=p.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=p.memoizedProps,u.memoizedState=p.memoizedState,u.updateQueue=p.updateQueue,u.type=p.type,t=p.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return nt(ft,ft.current&1|2),n.child}t=t.sibling}u.tail!==null&&Je()>fs&&(n.flags|=128,i=!0,si(u,!1),n.lanes=4194304)}else{if(!i)if(t=ca(p),t!==null){if(n.flags|=128,i=!0,o=t.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),si(u,!0),u.tail===null&&u.tailMode==="hidden"&&!p.alternate&&!ct)return Kt(n),null}else 2*Je()-u.renderingStartTime>fs&&o!==1073741824&&(n.flags|=128,i=!0,si(u,!1),n.lanes=4194304);u.isBackwards?(p.sibling=n.child,n.child=p):(o=u.last,o!==null?o.sibling=p:n.child=p,u.last=p)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=Je(),n.sibling=null,o=ft.current,nt(ft,i?o&1|2:o&1),n):(Kt(n),null);case 22:case 23:return Fc(),i=n.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(n.flags|=8192),i&&(n.mode&1)!==0?(Sn&1073741824)!==0&&(Kt(n),n.subtreeFlags&6&&(n.flags|=8192)):Kt(n),null;case 24:return null;case 25:return null}throw Error(a(156,n.tag))}function Dg(t,n){switch(Yl(n),n.tag){case 1:return cn(n.type)&&Ji(),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return cs(),ot(ln),ot(qt),ac(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 5:return sc(n),null;case 13:if(ot(ft),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(a(340));ss()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ot(ft),null;case 4:return cs(),null;case 10:return ec(n.type._context),null;case 22:case 23:return Fc(),null;case 24:return null;default:return null}}var ya=!1,Qt=!1,Bg=typeof WeakSet=="function"?WeakSet:Set,ve=null;function ds(t,n){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(i){xt(t,n,i)}else o.current=null}function Cc(t,n,o){try{o()}catch(i){xt(t,n,i)}}var Jp=!1;function Hg(t,n){if(Fl=tt,t=Id(),Rl(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var i=o.getSelection&&o.getSelection();if(i&&i.rangeCount!==0){o=i.anchorNode;var c=i.anchorOffset,u=i.focusNode;i=i.focusOffset;try{o.nodeType,u.nodeType}catch{o=null;break e}var p=0,m=-1,v=-1,M=0,Y=0,Q=t,q=null;t:for(;;){for(var fe;Q!==o||c!==0&&Q.nodeType!==3||(m=p+c),Q!==u||i!==0&&Q.nodeType!==3||(v=p+i),Q.nodeType===3&&(p+=Q.nodeValue.length),(fe=Q.firstChild)!==null;)q=Q,Q=fe;for(;;){if(Q===t)break t;if(q===o&&++M===c&&(m=p),q===u&&++Y===i&&(v=p),(fe=Q.nextSibling)!==null)break;Q=q,q=Q.parentNode}Q=fe}o=m===-1||v===-1?null:{start:m,end:v}}else o=null}o=o||{start:0,end:0}}else o=null;for(Dl={focusedElem:t,selectionRange:o},tt=!1,ve=n;ve!==null;)if(n=ve,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,ve=t;else for(;ve!==null;){n=ve;try{var Se=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(Se!==null){var je=Se.memoizedProps,bt=Se.memoizedState,R=n.stateNode,S=R.getSnapshotBeforeUpdate(n.elementType===n.type?je:nr(n.type,je),bt);R.__reactInternalSnapshotBeforeUpdate=S}break;case 3:var A=n.stateNode.containerInfo;A.nodeType===1?A.textContent="":A.nodeType===9&&A.documentElement&&A.removeChild(A.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(a(163))}}catch(Z){xt(n,n.return,Z)}if(t=n.sibling,t!==null){t.return=n.return,ve=t;break}ve=n.return}return Se=Jp,Jp=!1,Se}function ii(t,n,o){var i=n.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var c=i=i.next;do{if((c.tag&t)===t){var u=c.destroy;c.destroy=void 0,u!==void 0&&Cc(n,o,u)}c=c.next}while(c!==i)}}function ba(t,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&t)===t){var i=o.create;o.destroy=i()}o=o.next}while(o!==n)}}function _c(t){var n=t.ref;if(n!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof n=="function"?n(t):n.current=t}}function Zp(t){var n=t.alternate;n!==null&&(t.alternate=null,Zp(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&(delete n[xr],delete n[Ks],delete n[Vl],delete n[kg],delete n[Ng])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ef(t){return t.tag===5||t.tag===3||t.tag===4}function tf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ef(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function $c(t,n,o){var i=t.tag;if(i===5||i===6)t=t.stateNode,n?o.nodeType===8?o.parentNode.insertBefore(t,n):o.insertBefore(t,n):(o.nodeType===8?(n=o.parentNode,n.insertBefore(t,o)):(n=o,n.appendChild(t)),o=o._reactRootContainer,o!=null||n.onclick!==null||(n.onclick=Qi));else if(i!==4&&(t=t.child,t!==null))for($c(t,n,o),t=t.sibling;t!==null;)$c(t,n,o),t=t.sibling}function Ic(t,n,o){var i=t.tag;if(i===5||i===6)t=t.stateNode,n?o.insertBefore(t,n):o.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Ic(t,n,o),t=t.sibling;t!==null;)Ic(t,n,o),t=t.sibling}var Bt=null,rr=!1;function Jr(t,n,o){for(o=o.child;o!==null;)nf(t,n,o),o=o.sibling}function nf(t,n,o){if(pt&&typeof pt.onCommitFiberUnmount=="function")try{pt.onCommitFiberUnmount(St,o)}catch{}switch(o.tag){case 5:Qt||ds(o,n);case 6:var i=Bt,c=rr;Bt=null,Jr(t,n,o),Bt=i,rr=c,Bt!==null&&(rr?(t=Bt,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Bt.removeChild(o.stateNode));break;case 18:Bt!==null&&(rr?(t=Bt,o=o.stateNode,t.nodeType===8?Ul(t.parentNode,o):t.nodeType===1&&Ul(t,o),Re(t)):Ul(Bt,o.stateNode));break;case 4:i=Bt,c=rr,Bt=o.stateNode.containerInfo,rr=!0,Jr(t,n,o),Bt=i,rr=c;break;case 0:case 11:case 14:case 15:if(!Qt&&(i=o.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){c=i=i.next;do{var u=c,p=u.destroy;u=u.tag,p!==void 0&&((u&2)!==0||(u&4)!==0)&&Cc(o,n,p),c=c.next}while(c!==i)}Jr(t,n,o);break;case 1:if(!Qt&&(ds(o,n),i=o.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=o.memoizedProps,i.state=o.memoizedState,i.componentWillUnmount()}catch(m){xt(o,n,m)}Jr(t,n,o);break;case 21:Jr(t,n,o);break;case 22:o.mode&1?(Qt=(i=Qt)||o.memoizedState!==null,Jr(t,n,o),Qt=i):Jr(t,n,o);break;default:Jr(t,n,o)}}function rf(t){var n=t.updateQueue;if(n!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new Bg),n.forEach(function(i){var c=Xg.bind(null,t,i);o.has(i)||(o.add(i),i.then(c,c))})}}function or(t,n){var o=n.deletions;if(o!==null)for(var i=0;i<o.length;i++){var c=o[i];try{var u=t,p=n,m=p;e:for(;m!==null;){switch(m.tag){case 5:Bt=m.stateNode,rr=!1;break e;case 3:Bt=m.stateNode.containerInfo,rr=!0;break e;case 4:Bt=m.stateNode.containerInfo,rr=!0;break e}m=m.return}if(Bt===null)throw Error(a(160));nf(u,p,c),Bt=null,rr=!1;var v=c.alternate;v!==null&&(v.return=null),c.return=null}catch(M){xt(c,n,M)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)of(n,t),n=n.sibling}function of(t,n){var o=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(or(n,t),vr(t),i&4){try{ii(3,t,t.return),ba(3,t)}catch(je){xt(t,t.return,je)}try{ii(5,t,t.return)}catch(je){xt(t,t.return,je)}}break;case 1:or(n,t),vr(t),i&512&&o!==null&&ds(o,o.return);break;case 5:if(or(n,t),vr(t),i&512&&o!==null&&ds(o,o.return),t.flags&32){var c=t.stateNode;try{_t(c,"")}catch(je){xt(t,t.return,je)}}if(i&4&&(c=t.stateNode,c!=null)){var u=t.memoizedProps,p=o!==null?o.memoizedProps:u,m=t.type,v=t.updateQueue;if(t.updateQueue=null,v!==null)try{m==="input"&&u.type==="radio"&&u.name!=null&&it(c,u),Nn(m,p);var M=Nn(m,u);for(p=0;p<v.length;p+=2){var Y=v[p],Q=v[p+1];Y==="style"?J(c,Q):Y==="dangerouslySetInnerHTML"?Ut(c,Q):Y==="children"?_t(c,Q):I(c,Y,Q,M)}switch(m){case"input":on(c,u);break;case"textarea":Jt(c,u);break;case"select":var q=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!u.multiple;var fe=u.value;fe!=null?wt(c,!!u.multiple,fe,!1):q!==!!u.multiple&&(u.defaultValue!=null?wt(c,!!u.multiple,u.defaultValue,!0):wt(c,!!u.multiple,u.multiple?[]:"",!1))}c[Ks]=u}catch(je){xt(t,t.return,je)}}break;case 6:if(or(n,t),vr(t),i&4){if(t.stateNode===null)throw Error(a(162));c=t.stateNode,u=t.memoizedProps;try{c.nodeValue=u}catch(je){xt(t,t.return,je)}}break;case 3:if(or(n,t),vr(t),i&4&&o!==null&&o.memoizedState.isDehydrated)try{Re(n.containerInfo)}catch(je){xt(t,t.return,je)}break;case 4:or(n,t),vr(t);break;case 13:or(n,t),vr(t),c=t.child,c.flags&8192&&(u=c.memoizedState!==null,c.stateNode.isHidden=u,!u||c.alternate!==null&&c.alternate.memoizedState!==null||(Tc=Je())),i&4&&rf(t);break;case 22:if(Y=o!==null&&o.memoizedState!==null,t.mode&1?(Qt=(M=Qt)||Y,or(n,t),Qt=M):or(n,t),vr(t),i&8192){if(M=t.memoizedState!==null,(t.stateNode.isHidden=M)&&!Y&&(t.mode&1)!==0)for(ve=t,Y=t.child;Y!==null;){for(Q=ve=Y;ve!==null;){switch(q=ve,fe=q.child,q.tag){case 0:case 11:case 14:case 15:ii(4,q,q.return);break;case 1:ds(q,q.return);var Se=q.stateNode;if(typeof Se.componentWillUnmount=="function"){i=q,o=q.return;try{n=i,Se.props=n.memoizedProps,Se.state=n.memoizedState,Se.componentWillUnmount()}catch(je){xt(i,o,je)}}break;case 5:ds(q,q.return);break;case 22:if(q.memoizedState!==null){lf(Q);continue}}fe!==null?(fe.return=q,ve=fe):lf(Q)}Y=Y.sibling}e:for(Y=null,Q=t;;){if(Q.tag===5){if(Y===null){Y=Q;try{c=Q.stateNode,M?(u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(m=Q.stateNode,v=Q.memoizedProps.style,p=v!=null&&v.hasOwnProperty("display")?v.display:null,m.style.display=Gn("display",p))}catch(je){xt(t,t.return,je)}}}else if(Q.tag===6){if(Y===null)try{Q.stateNode.nodeValue=M?"":Q.memoizedProps}catch(je){xt(t,t.return,je)}}else if((Q.tag!==22&&Q.tag!==23||Q.memoizedState===null||Q===t)&&Q.child!==null){Q.child.return=Q,Q=Q.child;continue}if(Q===t)break e;for(;Q.sibling===null;){if(Q.return===null||Q.return===t)break e;Y===Q&&(Y=null),Q=Q.return}Y===Q&&(Y=null),Q.sibling.return=Q.return,Q=Q.sibling}}break;case 19:or(n,t),vr(t),i&4&&rf(t);break;case 21:break;default:or(n,t),vr(t)}}function vr(t){var n=t.flags;if(n&2){try{e:{for(var o=t.return;o!==null;){if(ef(o)){var i=o;break e}o=o.return}throw Error(a(160))}switch(i.tag){case 5:var c=i.stateNode;i.flags&32&&(_t(c,""),i.flags&=-33);var u=tf(t);Ic(t,u,c);break;case 3:case 4:var p=i.stateNode.containerInfo,m=tf(t);$c(t,m,p);break;default:throw Error(a(161))}}catch(v){xt(t,t.return,v)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Ug(t,n,o){ve=t,sf(t)}function sf(t,n,o){for(var i=(t.mode&1)!==0;ve!==null;){var c=ve,u=c.child;if(c.tag===22&&i){var p=c.memoizedState!==null||ya;if(!p){var m=c.alternate,v=m!==null&&m.memoizedState!==null||Qt;m=ya;var M=Qt;if(ya=p,(Qt=v)&&!M)for(ve=c;ve!==null;)p=ve,v=p.child,p.tag===22&&p.memoizedState!==null?cf(c):v!==null?(v.return=p,ve=v):cf(c);for(;u!==null;)ve=u,sf(u),u=u.sibling;ve=c,ya=m,Qt=M}af(t)}else(c.subtreeFlags&8772)!==0&&u!==null?(u.return=c,ve=u):af(t)}}function af(t){for(;ve!==null;){var n=ve;if((n.flags&8772)!==0){var o=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Qt||ba(5,n);break;case 1:var i=n.stateNode;if(n.flags&4&&!Qt)if(o===null)i.componentDidMount();else{var c=n.elementType===n.type?o.memoizedProps:nr(n.type,o.memoizedProps);i.componentDidUpdate(c,o.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&ap(n,u,i);break;case 3:var p=n.updateQueue;if(p!==null){if(o=null,n.child!==null)switch(n.child.tag){case 5:o=n.child.stateNode;break;case 1:o=n.child.stateNode}ap(n,p,o)}break;case 5:var m=n.stateNode;if(o===null&&n.flags&4){o=m;var v=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":v.autoFocus&&o.focus();break;case"img":v.src&&(o.src=v.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var M=n.alternate;if(M!==null){var Y=M.memoizedState;if(Y!==null){var Q=Y.dehydrated;Q!==null&&Re(Q)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(a(163))}Qt||n.flags&512&&_c(n)}catch(q){xt(n,n.return,q)}}if(n===t){ve=null;break}if(o=n.sibling,o!==null){o.return=n.return,ve=o;break}ve=n.return}}function lf(t){for(;ve!==null;){var n=ve;if(n===t){ve=null;break}var o=n.sibling;if(o!==null){o.return=n.return,ve=o;break}ve=n.return}}function cf(t){for(;ve!==null;){var n=ve;try{switch(n.tag){case 0:case 11:case 15:var o=n.return;try{ba(4,n)}catch(v){xt(n,o,v)}break;case 1:var i=n.stateNode;if(typeof i.componentDidMount=="function"){var c=n.return;try{i.componentDidMount()}catch(v){xt(n,c,v)}}var u=n.return;try{_c(n)}catch(v){xt(n,u,v)}break;case 5:var p=n.return;try{_c(n)}catch(v){xt(n,p,v)}}}catch(v){xt(n,n.return,v)}if(n===t){ve=null;break}var m=n.sibling;if(m!==null){m.return=n.return,ve=m;break}ve=n.return}}var Vg=Math.ceil,va=oe.ReactCurrentDispatcher,Rc=oe.ReactCurrentOwner,Bn=oe.ReactCurrentBatchConfig,qe=0,zt=null,jt=null,Ht=0,Sn=0,ps=qr(0),Rt=0,ai=null,Co=0,wa=0,Ac=0,li=null,dn=null,Tc=0,fs=1/0,Pr=null,Sa=!1,Pc=null,Zr=null,ja=!1,eo=null,ka=0,ci=0,Mc=null,Na=-1,Ea=0;function tn(){return(qe&6)!==0?Je():Na!==-1?Na:Na=Je()}function to(t){return(t.mode&1)===0?1:(qe&2)!==0&&Ht!==0?Ht&-Ht:Cg.transition!==null?(Ea===0&&(Ea=Pt()),Ea):(t=Ge,t!==0||(t=window.event,t=t===void 0?16:ud(t.type)),t)}function sr(t,n,o,i){if(50<ci)throw ci=0,Mc=null,Error(a(185));Mn(t,o,i),((qe&2)===0||t!==zt)&&(t===zt&&((qe&2)===0&&(wa|=o),Rt===4&&no(t,Ht)),pn(t,i),o===1&&qe===0&&(n.mode&1)===0&&(fs=Je()+500,ea&&Kr()))}function pn(t,n){var o=t.callbackNode;Uo(t,n);var i=Pn(t,t===zt?Ht:0);if(i===0)o!==null&&gn(o),t.callbackNode=null,t.callbackPriority=0;else if(n=i&-i,t.callbackPriority!==n){if(o!=null&&gn(o),n===1)t.tag===0?Eg(df.bind(null,t)):Kd(df.bind(null,t)),Sg(function(){(qe&6)===0&&Kr()}),o=null;else{switch(zi(i)){case 1:o=L;break;case 4:o=re;break;case 16:o=be;break;case 536870912:o=_e;break;default:o=be}o=bf(o,uf.bind(null,t))}t.callbackPriority=n,t.callbackNode=o}}function uf(t,n){if(Na=-1,Ea=0,(qe&6)!==0)throw Error(a(327));var o=t.callbackNode;if(hs()&&t.callbackNode!==o)return null;var i=Pn(t,t===zt?Ht:0);if(i===0)return null;if((i&30)!==0||(i&t.expiredLanes)!==0||n)n=Ca(t,i);else{n=i;var c=qe;qe|=2;var u=ff();(zt!==t||Ht!==n)&&(Pr=null,fs=Je()+500,$o(t,n));do try{qg();break}catch(m){pf(t,m)}while(!0);Zl(),va.current=u,qe=c,jt!==null?n=0:(zt=null,Ht=0,n=Rt)}if(n!==0){if(n===2&&(c=lt(t),c!==0&&(i=c,n=zc(t,c))),n===1)throw o=ai,$o(t,0),no(t,i),pn(t,Je()),o;if(n===6)no(t,i);else{if(c=t.current.alternate,(i&30)===0&&!Wg(c)&&(n=Ca(t,i),n===2&&(u=lt(t),u!==0&&(i=u,n=zc(t,u))),n===1))throw o=ai,$o(t,0),no(t,i),pn(t,Je()),o;switch(t.finishedWork=c,t.finishedLanes=i,n){case 0:case 1:throw Error(a(345));case 2:Io(t,dn,Pr);break;case 3:if(no(t,i),(i&130023424)===i&&(n=Tc+500-Je(),10<n)){if(Pn(t,0)!==0)break;if(c=t.suspendedLanes,(c&i)!==i){tn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=Hl(Io.bind(null,t,dn,Pr),n);break}Io(t,dn,Pr);break;case 4:if(no(t,i),(i&4194240)===i)break;for(n=t.eventTimes,c=-1;0<i;){var p=31-Ke(i);u=1<<p,p=n[p],p>c&&(c=p),i&=~u}if(i=c,i=Je()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Vg(i/1960))-i,10<i){t.timeoutHandle=Hl(Io.bind(null,t,dn,Pr),i);break}Io(t,dn,Pr);break;case 5:Io(t,dn,Pr);break;default:throw Error(a(329))}}}return pn(t,Je()),t.callbackNode===o?uf.bind(null,t):null}function zc(t,n){var o=li;return t.current.memoizedState.isDehydrated&&($o(t,n).flags|=256),t=Ca(t,n),t!==2&&(n=dn,dn=o,n!==null&&Lc(n)),t}function Lc(t){dn===null?dn=t:dn.push.apply(dn,t)}function Wg(t){for(var n=t;;){if(n.flags&16384){var o=n.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var i=0;i<o.length;i++){var c=o[i],u=c.getSnapshot;c=c.value;try{if(!er(u(),c))return!1}catch{return!1}}}if(o=n.child,n.subtreeFlags&16384&&o!==null)o.return=n,n=o;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function no(t,n){for(n&=~Ac,n&=~wa,t.suspendedLanes|=n,t.pingedLanes&=~n,t=t.expirationTimes;0<n;){var o=31-Ke(n),i=1<<o;t[o]=-1,n&=~i}}function df(t){if((qe&6)!==0)throw Error(a(327));hs();var n=Pn(t,0);if((n&1)===0)return pn(t,Je()),null;var o=Ca(t,n);if(t.tag!==0&&o===2){var i=lt(t);i!==0&&(n=i,o=zc(t,i))}if(o===1)throw o=ai,$o(t,0),no(t,n),pn(t,Je()),o;if(o===6)throw Error(a(345));return t.finishedWork=t.current.alternate,t.finishedLanes=n,Io(t,dn,Pr),pn(t,Je()),null}function Oc(t,n){var o=qe;qe|=1;try{return t(n)}finally{qe=o,qe===0&&(fs=Je()+500,ea&&Kr())}}function _o(t){eo!==null&&eo.tag===0&&(qe&6)===0&&hs();var n=qe;qe|=1;var o=Bn.transition,i=Ge;try{if(Bn.transition=null,Ge=1,t)return t()}finally{Ge=i,Bn.transition=o,qe=n,(qe&6)===0&&Kr()}}function Fc(){Sn=ps.current,ot(ps)}function $o(t,n){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,wg(o)),jt!==null)for(o=jt.return;o!==null;){var i=o;switch(Yl(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ji();break;case 3:cs(),ot(ln),ot(qt),ac();break;case 5:sc(i);break;case 4:cs();break;case 13:ot(ft);break;case 19:ot(ft);break;case 10:ec(i.type._context);break;case 22:case 23:Fc()}o=o.return}if(zt=t,jt=t=ro(t.current,null),Ht=Sn=n,Rt=0,ai=null,Ac=wa=Co=0,dn=li=null,ko!==null){for(n=0;n<ko.length;n++)if(o=ko[n],i=o.interleaved,i!==null){o.interleaved=null;var c=i.next,u=o.pending;if(u!==null){var p=u.next;u.next=c,i.next=p}o.pending=i}ko=null}return t}function pf(t,n){do{var o=jt;try{if(Zl(),ua.current=ha,da){for(var i=ht.memoizedState;i!==null;){var c=i.queue;c!==null&&(c.pending=null),i=i.next}da=!1}if(Eo=0,Mt=It=ht=null,ti=!1,ni=0,Rc.current=null,o===null||o.return===null){Rt=1,ai=n,jt=null;break}e:{var u=t,p=o.return,m=o,v=n;if(n=Ht,m.flags|=32768,v!==null&&typeof v=="object"&&typeof v.then=="function"){var M=v,Y=m,Q=Y.tag;if((Y.mode&1)===0&&(Q===0||Q===11||Q===15)){var q=Y.alternate;q?(Y.updateQueue=q.updateQueue,Y.memoizedState=q.memoizedState,Y.lanes=q.lanes):(Y.updateQueue=null,Y.memoizedState=null)}var fe=zp(p);if(fe!==null){fe.flags&=-257,Lp(fe,p,m,u,n),fe.mode&1&&Mp(u,M,n),n=fe,v=M;var Se=n.updateQueue;if(Se===null){var je=new Set;je.add(v),n.updateQueue=je}else Se.add(v);break e}else{if((n&1)===0){Mp(u,M,n),Dc();break e}v=Error(a(426))}}else if(ct&&m.mode&1){var bt=zp(p);if(bt!==null){(bt.flags&65536)===0&&(bt.flags|=256),Lp(bt,p,m,u,n),Xl(us(v,m));break e}}u=v=us(v,m),Rt!==4&&(Rt=2),li===null?li=[u]:li.push(u),u=p;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var R=Tp(u,v,n);ip(u,R);break e;case 1:m=v;var S=u.type,A=u.stateNode;if((u.flags&128)===0&&(typeof S.getDerivedStateFromError=="function"||A!==null&&typeof A.componentDidCatch=="function"&&(Zr===null||!Zr.has(A)))){u.flags|=65536,n&=-n,u.lanes|=n;var Z=Pp(u,m,n);ip(u,Z);break e}}u=u.return}while(u!==null)}mf(o)}catch(ke){n=ke,jt===o&&o!==null&&(jt=o=o.return);continue}break}while(!0)}function ff(){var t=va.current;return va.current=ha,t===null?ha:t}function Dc(){(Rt===0||Rt===3||Rt===2)&&(Rt=4),zt===null||(Co&268435455)===0&&(wa&268435455)===0||no(zt,Ht)}function Ca(t,n){var o=qe;qe|=2;var i=ff();(zt!==t||Ht!==n)&&(Pr=null,$o(t,n));do try{Gg();break}catch(c){pf(t,c)}while(!0);if(Zl(),qe=o,va.current=i,jt!==null)throw Error(a(261));return zt=null,Ht=0,Rt}function Gg(){for(;jt!==null;)hf(jt)}function qg(){for(;jt!==null&&!Fr();)hf(jt)}function hf(t){var n=yf(t.alternate,t,Sn);t.memoizedProps=t.pendingProps,n===null?mf(t):jt=n,Rc.current=null}function mf(t){var n=t;do{var o=n.alternate;if(t=n.return,(n.flags&32768)===0){if(o=Fg(o,n,Sn),o!==null){jt=o;return}}else{if(o=Dg(o,n),o!==null){o.flags&=32767,jt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Rt=6,jt=null;return}}if(n=n.sibling,n!==null){jt=n;return}jt=n=t}while(n!==null);Rt===0&&(Rt=5)}function Io(t,n,o){var i=Ge,c=Bn.transition;try{Bn.transition=null,Ge=1,Yg(t,n,o,i)}finally{Bn.transition=c,Ge=i}return null}function Yg(t,n,o,i){do hs();while(eo!==null);if((qe&6)!==0)throw Error(a(327));o=t.finishedWork;var c=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(a(177));t.callbackNode=null,t.callbackPriority=0;var u=o.lanes|o.childLanes;if(fr(t,u),t===zt&&(jt=zt=null,Ht=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||ja||(ja=!0,bf(be,function(){return hs(),null})),u=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||u){u=Bn.transition,Bn.transition=null;var p=Ge;Ge=1;var m=qe;qe|=4,Rc.current=null,Hg(t,o),of(o,t),hg(Dl),tt=!!Fl,Dl=Fl=null,t.current=o,Ug(o),Nr(),qe=m,Ge=p,Bn.transition=u}else t.current=o;if(ja&&(ja=!1,eo=t,ka=c),u=t.pendingLanes,u===0&&(Zr=null),xn(o.stateNode),pn(t,Je()),n!==null)for(i=t.onRecoverableError,o=0;o<n.length;o++)c=n[o],i(c.value,{componentStack:c.stack,digest:c.digest});if(Sa)throw Sa=!1,t=Pc,Pc=null,t;return(ka&1)!==0&&t.tag!==0&&hs(),u=t.pendingLanes,(u&1)!==0?t===Mc?ci++:(ci=0,Mc=t):ci=0,Kr(),null}function hs(){if(eo!==null){var t=zi(ka),n=Bn.transition,o=Ge;try{if(Bn.transition=null,Ge=16>t?16:t,eo===null)var i=!1;else{if(t=eo,eo=null,ka=0,(qe&6)!==0)throw Error(a(331));var c=qe;for(qe|=4,ve=t.current;ve!==null;){var u=ve,p=u.child;if((ve.flags&16)!==0){var m=u.deletions;if(m!==null){for(var v=0;v<m.length;v++){var M=m[v];for(ve=M;ve!==null;){var Y=ve;switch(Y.tag){case 0:case 11:case 15:ii(8,Y,u)}var Q=Y.child;if(Q!==null)Q.return=Y,ve=Q;else for(;ve!==null;){Y=ve;var q=Y.sibling,fe=Y.return;if(Zp(Y),Y===M){ve=null;break}if(q!==null){q.return=fe,ve=q;break}ve=fe}}}var Se=u.alternate;if(Se!==null){var je=Se.child;if(je!==null){Se.child=null;do{var bt=je.sibling;je.sibling=null,je=bt}while(je!==null)}}ve=u}}if((u.subtreeFlags&2064)!==0&&p!==null)p.return=u,ve=p;else e:for(;ve!==null;){if(u=ve,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:ii(9,u,u.return)}var R=u.sibling;if(R!==null){R.return=u.return,ve=R;break e}ve=u.return}}var S=t.current;for(ve=S;ve!==null;){p=ve;var A=p.child;if((p.subtreeFlags&2064)!==0&&A!==null)A.return=p,ve=A;else e:for(p=S;ve!==null;){if(m=ve,(m.flags&2048)!==0)try{switch(m.tag){case 0:case 11:case 15:ba(9,m)}}catch(ke){xt(m,m.return,ke)}if(m===p){ve=null;break e}var Z=m.sibling;if(Z!==null){Z.return=m.return,ve=Z;break e}ve=m.return}}if(qe=c,Kr(),pt&&typeof pt.onPostCommitFiberRoot=="function")try{pt.onPostCommitFiberRoot(St,t)}catch{}i=!0}return i}finally{Ge=o,Bn.transition=n}}return!1}function gf(t,n,o){n=us(o,n),n=Tp(t,n,1),t=Xr(t,n,1),n=tn(),t!==null&&(Mn(t,1,n),pn(t,n))}function xt(t,n,o){if(t.tag===3)gf(t,t,o);else for(;n!==null;){if(n.tag===3){gf(n,t,o);break}else if(n.tag===1){var i=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Zr===null||!Zr.has(i))){t=us(o,t),t=Pp(n,t,1),n=Xr(n,t,1),t=tn(),n!==null&&(Mn(n,1,t),pn(n,t));break}}n=n.return}}function Kg(t,n,o){var i=t.pingCache;i!==null&&i.delete(n),n=tn(),t.pingedLanes|=t.suspendedLanes&o,zt===t&&(Ht&o)===o&&(Rt===4||Rt===3&&(Ht&130023424)===Ht&&500>Je()-Tc?$o(t,0):Ac|=o),pn(t,n)}function xf(t,n){n===0&&((t.mode&1)===0?n=1:(n=Wt,Wt<<=1,(Wt&130023424)===0&&(Wt=4194304)));var o=tn();t=Rr(t,n),t!==null&&(Mn(t,n,o),pn(t,o))}function Qg(t){var n=t.memoizedState,o=0;n!==null&&(o=n.retryLane),xf(t,o)}function Xg(t,n){var o=0;switch(t.tag){case 13:var i=t.stateNode,c=t.memoizedState;c!==null&&(o=c.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(a(314))}i!==null&&i.delete(n),xf(t,o)}var yf;yf=function(t,n,o){if(t!==null)if(t.memoizedProps!==n.pendingProps||ln.current)un=!0;else{if((t.lanes&o)===0&&(n.flags&128)===0)return un=!1,Og(t,n,o);un=(t.flags&131072)!==0}else un=!1,ct&&(n.flags&1048576)!==0&&Qd(n,na,n.index);switch(n.lanes=0,n.tag){case 2:var i=n.type;xa(t,n),t=n.pendingProps;var c=ns(n,qt.current);ls(n,o),c=uc(null,n,i,t,c,o);var u=dc();return n.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,cn(i)?(u=!0,Zi(n)):u=!1,n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,rc(n),c.updater=ma,n.stateNode=c,c._reactInternals=n,xc(n,i,t,o),n=wc(null,n,i,!0,u,o)):(n.tag=0,ct&&u&&ql(n),en(null,n,c,o),n=n.child),n;case 16:i=n.elementType;e:{switch(xa(t,n),t=n.pendingProps,c=i._init,i=c(i._payload),n.type=i,c=n.tag=Zg(i),t=nr(i,t),c){case 0:n=vc(null,n,i,t,o);break e;case 1:n=Up(null,n,i,t,o);break e;case 11:n=Op(null,n,i,t,o);break e;case 14:n=Fp(null,n,i,nr(i.type,t),o);break e}throw Error(a(306,i,""))}return n;case 0:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:nr(i,c),vc(t,n,i,c,o);case 1:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:nr(i,c),Up(t,n,i,c,o);case 3:e:{if(Vp(n),t===null)throw Error(a(387));i=n.pendingProps,u=n.memoizedState,c=u.element,sp(t,n),la(n,i,null,o);var p=n.memoizedState;if(i=p.element,u.isDehydrated)if(u={element:i,isDehydrated:!1,cache:p.cache,pendingSuspenseBoundaries:p.pendingSuspenseBoundaries,transitions:p.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){c=us(Error(a(423)),n),n=Wp(t,n,i,o,c);break e}else if(i!==c){c=us(Error(a(424)),n),n=Wp(t,n,i,o,c);break e}else for(wn=Gr(n.stateNode.containerInfo.firstChild),vn=n,ct=!0,tr=null,o=rp(n,null,i,o),n.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(ss(),i===c){n=Tr(t,n,o);break e}en(t,n,i,o)}n=n.child}return n;case 5:return lp(n),t===null&&Ql(n),i=n.type,c=n.pendingProps,u=t!==null?t.memoizedProps:null,p=c.children,Bl(i,c)?p=null:u!==null&&Bl(i,u)&&(n.flags|=32),Hp(t,n),en(t,n,p,o),n.child;case 6:return t===null&&Ql(n),null;case 13:return Gp(t,n,o);case 4:return oc(n,n.stateNode.containerInfo),i=n.pendingProps,t===null?n.child=is(n,null,i,o):en(t,n,i,o),n.child;case 11:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:nr(i,c),Op(t,n,i,c,o);case 7:return en(t,n,n.pendingProps,o),n.child;case 8:return en(t,n,n.pendingProps.children,o),n.child;case 12:return en(t,n,n.pendingProps.children,o),n.child;case 10:e:{if(i=n.type._context,c=n.pendingProps,u=n.memoizedProps,p=c.value,nt(sa,i._currentValue),i._currentValue=p,u!==null)if(er(u.value,p)){if(u.children===c.children&&!ln.current){n=Tr(t,n,o);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var m=u.dependencies;if(m!==null){p=u.child;for(var v=m.firstContext;v!==null;){if(v.context===i){if(u.tag===1){v=Ar(-1,o&-o),v.tag=2;var M=u.updateQueue;if(M!==null){M=M.shared;var Y=M.pending;Y===null?v.next=v:(v.next=Y.next,Y.next=v),M.pending=v}}u.lanes|=o,v=u.alternate,v!==null&&(v.lanes|=o),tc(u.return,o,n),m.lanes|=o;break}v=v.next}}else if(u.tag===10)p=u.type===n.type?null:u.child;else if(u.tag===18){if(p=u.return,p===null)throw Error(a(341));p.lanes|=o,m=p.alternate,m!==null&&(m.lanes|=o),tc(p,o,n),p=u.sibling}else p=u.child;if(p!==null)p.return=u;else for(p=u;p!==null;){if(p===n){p=null;break}if(u=p.sibling,u!==null){u.return=p.return,p=u;break}p=p.return}u=p}en(t,n,c.children,o),n=n.child}return n;case 9:return c=n.type,i=n.pendingProps.children,ls(n,o),c=Fn(c),i=i(c),n.flags|=1,en(t,n,i,o),n.child;case 14:return i=n.type,c=nr(i,n.pendingProps),c=nr(i.type,c),Fp(t,n,i,c,o);case 15:return Dp(t,n,n.type,n.pendingProps,o);case 17:return i=n.type,c=n.pendingProps,c=n.elementType===i?c:nr(i,c),xa(t,n),n.tag=1,cn(i)?(t=!0,Zi(n)):t=!1,ls(n,o),Rp(n,i,c),xc(n,i,c,o),wc(null,n,i,!0,t,o);case 19:return Yp(t,n,o);case 22:return Bp(t,n,o)}throw Error(a(156,n.tag))};function bf(t,n){return $e(t,n)}function Jg(t,n,o,i){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hn(t,n,o,i){return new Jg(t,n,o,i)}function Bc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Zg(t){if(typeof t=="function")return Bc(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Ne)return 11;if(t===Pe)return 14}return 2}function ro(t,n){var o=t.alternate;return o===null?(o=Hn(t.tag,n,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=n,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,n=t.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function _a(t,n,o,i,c,u){var p=2;if(i=t,typeof t=="function")Bc(t)&&(p=1);else if(typeof t=="string")p=5;else e:switch(t){case N:return Ro(o.children,c,u,n);case ue:p=8,c|=8;break;case j:return t=Hn(12,o,n,c|2),t.elementType=j,t.lanes=u,t;case ie:return t=Hn(13,o,n,c),t.elementType=ie,t.lanes=u,t;case Oe:return t=Hn(19,o,n,c),t.elementType=Oe,t.lanes=u,t;case Ee:return $a(o,c,u,n);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case he:p=10;break e;case X:p=9;break e;case Ne:p=11;break e;case Pe:p=14;break e;case Ue:p=16,i=null;break e}throw Error(a(130,t==null?t:typeof t,""))}return n=Hn(p,o,n,c),n.elementType=t,n.type=i,n.lanes=u,n}function Ro(t,n,o,i){return t=Hn(7,t,i,n),t.lanes=o,t}function $a(t,n,o,i){return t=Hn(22,t,i,n),t.elementType=Ee,t.lanes=o,t.stateNode={isHidden:!1},t}function Hc(t,n,o){return t=Hn(6,t,null,n),t.lanes=o,t}function Uc(t,n,o){return n=Hn(4,t.children!==null?t.children:[],t.key,n),n.lanes=o,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}function e0(t,n,o,i,c){this.tag=n,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Dr(0),this.expirationTimes=Dr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Dr(0),this.identifierPrefix=i,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function Vc(t,n,o,i,c,u,p,m,v){return t=new e0(t,n,o,m,v),n===1?(n=1,u===!0&&(n|=8)):n=0,u=Hn(3,null,null,n),t.current=u,u.stateNode=t,u.memoizedState={element:i,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},rc(u),t}function t0(t,n,o){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:se,key:i==null?null:""+i,children:t,containerInfo:n,implementation:o}}function vf(t){if(!t)return Yr;t=t._reactInternals;e:{if(Zt(t)!==t||t.tag!==1)throw Error(a(170));var n=t;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(cn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(a(171))}if(t.tag===1){var o=t.type;if(cn(o))return qd(t,o,n)}return n}function wf(t,n,o,i,c,u,p,m,v){return t=Vc(o,i,!0,t,c,u,p,m,v),t.context=vf(null),o=t.current,i=tn(),c=to(o),u=Ar(i,c),u.callback=n??null,Xr(o,u,c),t.current.lanes=c,Mn(t,c,i),pn(t,i),t}function Ia(t,n,o,i){var c=n.current,u=tn(),p=to(c);return o=vf(o),n.context===null?n.context=o:n.pendingContext=o,n=Ar(u,p),n.payload={element:t},i=i===void 0?null:i,i!==null&&(n.callback=i),t=Xr(c,n,p),t!==null&&(sr(t,c,p,u),aa(t,c,p)),p}function Ra(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Sf(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<n?o:n}}function Wc(t,n){Sf(t,n),(t=t.alternate)&&Sf(t,n)}function n0(){return null}var jf=typeof reportError=="function"?reportError:function(t){console.error(t)};function Gc(t){this._internalRoot=t}Aa.prototype.render=Gc.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(a(409));Ia(t,n,null,null)},Aa.prototype.unmount=Gc.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;_o(function(){Ia(null,t,null,null)}),n[Cr]=null}};function Aa(t){this._internalRoot=t}Aa.prototype.unstable_scheduleHydration=function(t){if(t){var n=zs();t={blockedOn:null,target:t,priority:n};for(var o=0;o<Jn.length&&n!==0&&n<Jn[o].priority;o++);Jn.splice(o,0,t),o===0&&U(t)}};function qc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ta(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function kf(){}function r0(t,n,o,i,c){if(c){if(typeof i=="function"){var u=i;i=function(){var M=Ra(p);u.call(M)}}var p=wf(n,i,t,0,null,!1,!1,"",kf);return t._reactRootContainer=p,t[Cr]=p.current,qs(t.nodeType===8?t.parentNode:t),_o(),p}for(;c=t.lastChild;)t.removeChild(c);if(typeof i=="function"){var m=i;i=function(){var M=Ra(v);m.call(M)}}var v=Vc(t,0,!1,null,null,!1,!1,"",kf);return t._reactRootContainer=v,t[Cr]=v.current,qs(t.nodeType===8?t.parentNode:t),_o(function(){Ia(n,v,o,i)}),v}function Pa(t,n,o,i,c){var u=o._reactRootContainer;if(u){var p=u;if(typeof c=="function"){var m=c;c=function(){var v=Ra(p);m.call(v)}}Ia(n,p,t,c)}else p=r0(o,n,t,c,i);return Ra(p)}Li=function(t){switch(t.tag){case 3:var n=t.stateNode;if(n.current.memoizedState.isDehydrated){var o=Xn(n.pendingLanes);o!==0&&(bo(n,o|1),pn(n,Je()),(qe&6)===0&&(fs=Je()+500,Kr()))}break;case 13:_o(function(){var i=Rr(t,1);if(i!==null){var c=tn();sr(i,t,1,c)}}),Wc(t,1)}},Vo=function(t){if(t.tag===13){var n=Rr(t,134217728);if(n!==null){var o=tn();sr(n,t,134217728,o)}Wc(t,134217728)}},Ms=function(t){if(t.tag===13){var n=to(t),o=Rr(t,n);if(o!==null){var i=tn();sr(o,t,n,i)}Wc(t,n)}},zs=function(){return Ge},Oi=function(t,n){var o=Ge;try{return Ge=t,n()}finally{Ge=o}},G=function(t,n,o){switch(n){case"input":if(on(t,o),n=o.name,o.type==="radio"&&n!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<o.length;n++){var i=o[n];if(i!==t&&i.form===t.form){var c=Xi(i);if(!c)throw Error(a(90));vt(i),on(i,c)}}}break;case"textarea":Jt(t,o);break;case"select":n=o.value,n!=null&&wt(t,!!o.multiple,n,!1)}},En=Oc,Cn=_o;var o0={usingClientEntryPoint:!1,Events:[Qs,es,Xi,fo,ho,Oc]},ui={findFiberByHostInstance:vo,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},s0={bundleType:ui.bundleType,version:ui.version,rendererPackageName:ui.rendererPackageName,rendererConfig:ui.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:oe.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=$t(t),t===null?null:t.stateNode},findFiberByHostInstance:ui.findFiberByHostInstance||n0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ma=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ma.isDisabled&&Ma.supportsFiber)try{St=Ma.inject(s0),pt=Ma}catch{}}return fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=o0,fn.createPortal=function(t,n){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!qc(n))throw Error(a(200));return t0(t,n,null,o)},fn.createRoot=function(t,n){if(!qc(t))throw Error(a(299));var o=!1,i="",c=jf;return n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=Vc(t,1,!1,null,null,o,!1,i,c),t[Cr]=n.current,qs(t.nodeType===8?t.parentNode:t),new Gc(n)},fn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(a(188)):(t=Object.keys(t).join(","),Error(a(268,t)));return t=$t(n),t=t===null?null:t.stateNode,t},fn.flushSync=function(t){return _o(t)},fn.hydrate=function(t,n,o){if(!Ta(n))throw Error(a(200));return Pa(null,t,n,!0,o)},fn.hydrateRoot=function(t,n,o){if(!qc(t))throw Error(a(405));var i=o!=null&&o.hydratedSources||null,c=!1,u="",p=jf;if(o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(u=o.identifierPrefix),o.onRecoverableError!==void 0&&(p=o.onRecoverableError)),n=wf(n,null,t,1,o??null,c,!1,u,p),t[Cr]=n.current,qs(t),i)for(t=0;t<i.length;t++)o=i[t],c=o._getVersion,c=c(o._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[o,c]:n.mutableSourceEagerHydrationData.push(o,c);return new Aa(n)},fn.render=function(t,n,o){if(!Ta(n))throw Error(a(200));return Pa(null,t,n,!1,o)},fn.unmountComponentAtNode=function(t){if(!Ta(t))throw Error(a(40));return t._reactRootContainer?(_o(function(){Pa(null,null,t,!1,function(){t._reactRootContainer=null,t[Cr]=null})}),!0):!1},fn.unstable_batchedUpdates=Oc,fn.unstable_renderSubtreeIntoContainer=function(t,n,o,i){if(!Ta(o))throw Error(a(200));if(t==null||t._reactInternals===void 0)throw Error(a(38));return Pa(t,n,o,!1,i)},fn.version="18.3.1-next-f1338f8080-20240426",fn}var Af;function h0(){if(Af)return Qc.exports;Af=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(r){console.error(r)}}return e(),Qc.exports=f0(),Qc.exports}var Tf;function m0(){if(Tf)return za;Tf=1;var e=h0();return za.createRoot=e.createRoot,za.hydrateRoot=e.hydrateRoot,za}var g0=m0();const x0="modulepreload",y0=function(e){return"/"+e},Pf={},Ho=function(r,a,l){let d=Promise.resolve();if(a&&a.length>0){let h=function(O){return Promise.all(O.map(z=>Promise.resolve(z).then(D=>({status:"fulfilled",value:D}),D=>({status:"rejected",reason:D}))))};document.getElementsByTagName("link");const x=document.querySelector("meta[property=csp-nonce]"),y=(x==null?void 0:x.nonce)||(x==null?void 0:x.getAttribute("nonce"));d=h(a.map(O=>{if(O=y0(O),O in Pf)return;Pf[O]=!0;const z=O.endsWith(".css"),D=z?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${O}"]${D}`))return;const H=document.createElement("link");if(H.rel=z?"stylesheet":x0,z||(H.as="script"),H.crossOrigin="",H.href=O,y&&H.setAttribute("nonce",y),document.head.appendChild(H),z)return new Promise((te,ee)=>{H.addEventListener("load",te),H.addEventListener("error",()=>ee(new Error(`Unable to preload CSS for ${O}`)))})}))}function f(h){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=h,window.dispatchEvent(x),!x.defaultPrevented)throw h}return d.then(h=>{for(const x of h||[])x.status==="rejected"&&f(x.reason);return r().catch(f)})};var st="-ms-",$i="-moz-",Qe="-webkit-",Ph="comm",ml="rule",Vu="decl",b0="@import",v0="@namespace",Mh="@keyframes",w0="@layer",zh=Math.abs,Wu=String.fromCharCode,ku=Object.assign;function S0(e,r){return At(e,0)^45?(((r<<2^At(e,0))<<2^At(e,1))<<2^At(e,2))<<2^At(e,3):0}function Lh(e){return e.trim()}function Mr(e,r){return(e=r.exec(e))?e[0]:e}function He(e,r,a){return e.replace(r,a)}function Ka(e,r,a){return e.indexOf(r,a)}function At(e,r){return e.charCodeAt(r)|0}function Do(e,r,a){return e.slice(r,a)}function ir(e){return e.length}function Oh(e){return e.length}function Si(e,r){return r.push(e),e}function j0(e,r){return e.map(r).join("")}function Mf(e,r){return e.filter(function(a){return!Mr(a,r)})}var gl=1,_s=1,Fh=0,Wn=0,kt=0,Rs="";function xl(e,r,a,l,d,f,h,x){return{value:e,root:r,parent:a,type:l,props:d,children:f,line:gl,column:_s,length:h,return:"",siblings:x}}function lo(e,r){return ku(xl("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},r)}function ms(e){for(;e.root;)e=lo(e.root,{children:[e]});Si(e,e.siblings)}function k0(){return kt}function N0(){return kt=Wn>0?At(Rs,--Wn):0,_s--,kt===10&&(_s=1,gl--),kt}function cr(){return kt=Wn<Fh?At(Rs,Wn++):0,_s++,kt===10&&(_s=1,gl++),kt}function co(){return At(Rs,Wn)}function Qa(){return Wn}function yl(e,r){return Do(Rs,e,r)}function Ri(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function E0(e){return gl=_s=1,Fh=ir(Rs=e),Wn=0,[]}function C0(e){return Rs="",e}function Zc(e){return Lh(yl(Wn-1,Nu(e===91?e+2:e===40?e+1:e)))}function _0(e){for(;(kt=co())&&kt<33;)cr();return Ri(e)>2||Ri(kt)>3?"":" "}function $0(e,r){for(;--r&&cr()&&!(kt<48||kt>102||kt>57&&kt<65||kt>70&&kt<97););return yl(e,Qa()+(r<6&&co()==32&&cr()==32))}function Nu(e){for(;cr();)switch(kt){case e:return Wn;case 34:case 39:e!==34&&e!==39&&Nu(kt);break;case 40:e===41&&Nu(e);break;case 92:cr();break}return Wn}function I0(e,r){for(;cr()&&e+kt!==57;)if(e+kt===84&&co()===47)break;return"/*"+yl(r,Wn-1)+"*"+Wu(e===47?e:cr())}function R0(e){for(;!Ri(co());)cr();return yl(e,Wn)}function A0(e){return C0(Xa("",null,null,null,[""],e=E0(e),0,[0],e))}function Xa(e,r,a,l,d,f,h,x,y){for(var O=0,z=0,D=h,H=0,te=0,ee=0,K=1,B=1,W=1,E=0,I="",oe=d,V=f,se=l,N=I;B;)switch(ee=E,E=cr()){case 40:if(ee!=108&&At(N,D-1)==58){Ka(N+=He(Zc(E),"&","&\f"),"&\f",zh(O?x[O-1]:0))!=-1&&(W=-1);break}case 34:case 39:case 91:N+=Zc(E);break;case 9:case 10:case 13:case 32:N+=_0(ee);break;case 92:N+=$0(Qa()-1,7);continue;case 47:switch(co()){case 42:case 47:Si(T0(I0(cr(),Qa()),r,a,y),y),(Ri(ee||1)==5||Ri(co()||1)==5)&&ir(N)&&Do(N,-1,void 0)!==" "&&(N+=" ");break;default:N+="/"}break;case 123*K:x[O++]=ir(N)*W;case 125*K:case 59:case 0:switch(E){case 0:case 125:B=0;case 59+z:W==-1&&(N=He(N,/\f/g,"")),te>0&&(ir(N)-D||K===0&&ee===47)&&Si(te>32?Lf(N+";",l,a,D-1,y):Lf(He(N," ","")+";",l,a,D-2,y),y);break;case 59:N+=";";default:if(Si(se=zf(N,r,a,O,z,d,x,I,oe=[],V=[],D,f),f),E===123)if(z===0)Xa(N,r,se,se,oe,f,D,x,V);else{switch(H){case 99:if(At(N,3)===110)break;case 108:if(At(N,2)===97)break;default:z=0;case 100:case 109:case 115:}z?Xa(e,se,se,l&&Si(zf(e,se,se,0,0,d,x,I,d,oe=[],D,V),V),d,V,D,x,l?oe:V):Xa(N,se,se,se,[""],V,0,x,V)}}O=z=te=0,K=W=1,I=N="",D=h;break;case 58:D=1+ir(N),te=ee;default:if(K<1){if(E==123)--K;else if(E==125&&K++==0&&N0()==125)continue}switch(N+=Wu(E),E*K){case 38:W=z>0?1:(N+="\f",-1);break;case 44:x[O++]=(ir(N)-1)*W,W=1;break;case 64:co()===45&&(N+=Zc(cr())),H=co(),z=D=ir(I=N+=R0(Qa())),E++;break;case 45:ee===45&&ir(N)==2&&(K=0)}}return f}function zf(e,r,a,l,d,f,h,x,y,O,z,D){for(var H=d-1,te=d===0?f:[""],ee=Oh(te),K=0,B=0,W=0;K<l;++K)for(var E=0,I=Do(e,H+1,H=zh(B=h[K])),oe=e;E<ee;++E)(oe=Lh(B>0?te[E]+" "+I:He(I,/&\f/g,te[E])))&&(y[W++]=oe);return xl(e,r,a,d===0?ml:x,y,O,z,D)}function T0(e,r,a,l){return xl(e,r,a,Ph,Wu(k0()),Do(e,2,-2),0,l)}function Lf(e,r,a,l,d){return xl(e,r,a,Vu,Do(e,0,l),Do(e,l+1,-1),l,d)}function Dh(e,r,a){switch(S0(e,r)){case 5103:return Qe+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Qe+e+e;case 4855:return Qe+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return $i+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Qe+e+$i+e+st+e+e;case 5936:switch(At(e,r+11)){case 114:return Qe+e+st+He(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Qe+e+st+He(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Qe+e+st+He(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return Qe+e+st+e+e;case 6165:return Qe+e+st+"flex-"+e+e;case 5187:return Qe+e+He(e,/(\w+).+(:[^]+)/,Qe+"box-$1$2"+st+"flex-$1$2")+e;case 5443:return Qe+e+st+"flex-item-"+He(e,/flex-|-self/g,"")+(Mr(e,/flex-|baseline/)?"":st+"grid-row-"+He(e,/flex-|-self/g,""))+e;case 4675:return Qe+e+st+"flex-line-pack"+He(e,/align-content|flex-|-self/g,"")+e;case 5548:return Qe+e+st+He(e,"shrink","negative")+e;case 5292:return Qe+e+st+He(e,"basis","preferred-size")+e;case 6060:return Qe+"box-"+He(e,"-grow","")+Qe+e+st+He(e,"grow","positive")+e;case 4554:return Qe+He(e,/([^-])(transform)/g,"$1"+Qe+"$2")+e;case 6187:return He(He(He(e,/(zoom-|grab)/,Qe+"$1"),/(image-set)/,Qe+"$1"),e,"")+e;case 5495:case 3959:return He(e,/(image-set\([^]*)/,Qe+"$1$`$1");case 4968:return He(He(e,/(.+:)(flex-)?(.*)/,Qe+"box-pack:$3"+st+"flex-pack:$3"),/space-between/,"justify")+Qe+e+e;case 4200:if(!Mr(e,/flex-|baseline/))return st+"grid-column-align"+Do(e,r)+e;break;case 2592:case 3360:return st+He(e,"template-","")+e;case 4384:case 3616:return a&&a.some(function(l,d){return r=d,Mr(l.props,/grid-\w+-end/)})?~Ka(e+(a=a[r].value),"span",0)?e:st+He(e,"-start","")+e+st+"grid-row-span:"+(~Ka(a,"span",0)?Mr(a,/\d+/):+Mr(a,/\d+/)-+Mr(e,/\d+/))+";":st+He(e,"-start","")+e;case 4896:case 4128:return a&&a.some(function(l){return Mr(l.props,/grid-\w+-start/)})?e:st+He(He(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return He(e,/(.+)-inline(.+)/,Qe+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ir(e)-1-r>6)switch(At(e,r+1)){case 109:if(At(e,r+4)!==45)break;case 102:return He(e,/(.+:)(.+)-([^]+)/,"$1"+Qe+"$2-$3$1"+$i+(At(e,r+3)==108?"$3":"$2-$3"))+e;case 115:return~Ka(e,"stretch",0)?Dh(He(e,"stretch","fill-available"),r,a)+e:e}break;case 5152:case 5920:return He(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(l,d,f,h,x,y,O){return st+d+":"+f+O+(h?st+d+"-span:"+(x?y:+y-+f)+O:"")+e});case 4949:if(At(e,r+6)===121)return He(e,":",":"+Qe)+e;break;case 6444:switch(At(e,At(e,14)===45?18:11)){case 120:return He(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Qe+(At(e,14)===45?"inline-":"")+"box$3$1"+Qe+"$2$3$1"+st+"$2box$3")+e;case 100:return He(e,":",":"+st)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return He(e,"scroll-","scroll-snap-")+e}return e}function cl(e,r){for(var a="",l=0;l<e.length;l++)a+=r(e[l],l,e,r)||"";return a}function P0(e,r,a,l){switch(e.type){case w0:if(e.children.length)break;case b0:case v0:case Vu:return e.return=e.return||e.value;case Ph:return"";case Mh:return e.return=e.value+"{"+cl(e.children,l)+"}";case ml:if(!ir(e.value=e.props.join(",")))return""}return ir(a=cl(e.children,l))?e.return=e.value+"{"+a+"}":""}function M0(e){var r=Oh(e);return function(a,l,d,f){for(var h="",x=0;x<r;x++)h+=e[x](a,l,d,f)||"";return h}}function z0(e){return function(r){r.root||(r=r.return)&&e(r)}}function L0(e,r,a,l){if(e.length>-1&&!e.return)switch(e.type){case Vu:e.return=Dh(e.value,e.length,a);return;case Mh:return cl([lo(e,{value:He(e.value,"@","@"+Qe)})],l);case ml:if(e.length)return j0(a=e.props,function(d){switch(Mr(d,l=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":ms(lo(e,{props:[He(d,/:(read-\w+)/,":"+$i+"$1")]})),ms(lo(e,{props:[d]})),ku(e,{props:Mf(a,l)});break;case"::placeholder":ms(lo(e,{props:[He(d,/:(plac\w+)/,":"+Qe+"input-$1")]})),ms(lo(e,{props:[He(d,/:(plac\w+)/,":"+$i+"$1")]})),ms(lo(e,{props:[He(d,/:(plac\w+)/,st+"input-$1")]})),ms(lo(e,{props:[d]})),ku(e,{props:Mf(a,l)});break}return""})}}var Es={};function zr(e,...r){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${r.length>0?` Args: ${r.join(", ")}`:""}`)}var eu,tu;const $s=typeof process<"u"&&Es!==void 0&&(Es.REACT_APP_SC_ATTR||Es.SC_ATTR)||"data-styled",Bh="active",Hh="data-styled-version",bl="6.6.0",Gu=`/*!sc*/
`,Ii=typeof window<"u"&&typeof document<"u";if(!Ot.createContext)throw zr(19);function Of(e){if(typeof process<"u"&&Es!==void 0){const r=Es[e];if(r!==void 0&&r!=="")return r!=="false"}}const O0=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(tu=(eu=Of("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&eu!==void 0?eu:Of("SC_DISABLE_SPEEDY"))!==null&&tu!==void 0?tu:typeof process<"u"&&Es!==void 0&&!1),Uh="sc-keyframes-",F0={};let Ja=new Map,ul=new Map,Za=1;const ji=e=>{if(Ja.has(e))return Ja.get(e);for(;ul.has(Za);)Za++;const r=Za++;return Ja.set(e,r),ul.set(r,e),r},D0=e=>ul.get(e),B0=(e,r)=>{Za=r+1,Ja.set(e,r),ul.set(r,e)},qu=Object.freeze([]),Is=Object.freeze({});function Vh(e,r,a=Is){return e.theme!==a.theme&&e.theme||r||a.theme}const H0=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,U0=/(^-|-$)/g;function Wh(e){return e.replace(H0,"-").replace(U0,"")}const V0=/(a)(d)/gi,Ff=e=>String.fromCharCode(e+(e>25?39:97));function Yu(e){let r,a="";for(r=Math.abs(e);r>52;r=r/52|0)a=Ff(r%52)+a;return(Ff(r%52)+a).replace(V0,"$1-$2")}const Eu=5381,Lo=(e,r)=>{let a=r.length;for(;a;)e=33*e^r.charCodeAt(--a);return e},Gh=e=>Lo(Eu,e);function Ku(e){return Yu(Gh(e)>>>0)}function W0(e){return e.displayName||e.name||"Component"}function Cu(e){return typeof e=="string"&&!0}function G0(e){return Cu(e)?`styled.${e}`:`Styled(${W0(e)})`}const qh=Symbol.for("react.memo"),q0=Symbol.for("react.forward_ref"),Y0={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},K0={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Yh={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Q0={[q0]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[qh]:Yh};function Df(e){return("type"in(r=e)&&r.type.$$typeof)===qh?Yh:"$$typeof"in e?Q0[e.$$typeof]:Y0;var r}const X0=Object.defineProperty,J0=Object.getOwnPropertyNames,Z0=Object.getOwnPropertySymbols,ex=Object.getOwnPropertyDescriptor,tx=Object.getPrototypeOf,nx=Object.prototype;function Kh(e,r,a){if(typeof r!="string"){const l=tx(r);l&&l!==nx&&Kh(e,l,a);const d=J0(r).concat(Z0(r)),f=Df(e),h=Df(r);for(let x=0;x<d.length;++x){const y=d[x];if(!(y in K0||a&&a[y]||h&&y in h||f&&y in f)){const O=ex(r,y);try{X0(e,y,O)}catch{}}}}return e}function As(e){return typeof e=="function"}const rx=Symbol.for("react.forward_ref");function Qu(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===rx&&"styledComponentId"in e}function ki(e,r){return e&&r?e+" "+r:e||r||""}function dl(e,r){return e.join("")}function Ai(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function _u(e,r,a=!1){if(!a&&!Ai(e)&&!Array.isArray(e))return r;if(Array.isArray(r))for(let l=0;l<r.length;l++)e[l]=_u(e[l],r[l]);else if(Ai(r))for(const l in r)e[l]=_u(e[l],r[l]);return e}function Xu(e,r){Object.defineProperty(e,"toString",{value:r})}const ox=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let r=this._cIndex;if(e>this._cGroup)for(let a=this._cGroup;a<e;a++)r+=this.groupSizes[a];else for(let a=this._cGroup-1;a>=e;a--)r-=this.groupSizes[a];return this._cGroup=e,this._cIndex=r,r}insertRules(e,r){if(e>=this.groupSizes.length){const d=this.groupSizes,f=d.length;let h=f;for(;e>=h;)if(h<<=1,h<0)throw zr(16,`${e}`);this.groupSizes=new Uint32Array(h),this.groupSizes.set(d),this.length=h;for(let x=f;x<h;x++)this.groupSizes[x]=0}let a=this.indexOfGroup(e+1),l=0;for(let d=0,f=r.length;d<f;d++)this.tag.insertRule(a,r[d])&&(this.groupSizes[e]++,a++,l++);l>0&&this._cGroup>e&&(this._cIndex+=l)}clearGroup(e){if(e<this.length){const r=this.groupSizes[e],a=this.indexOfGroup(e),l=a+r;this.groupSizes[e]=0;for(let d=a;d<l;d++)this.tag.deleteRule(a);r>0&&this._cGroup>e&&(this._cIndex-=r)}}getGroup(e){let r="";if(e>=this.length||this.groupSizes[e]===0)return r;const a=this.groupSizes[e],l=this.indexOfGroup(e),d=l+a;for(let f=l;f<d;f++)r+=this.tag.getRule(f)+Gu;return r}},sx=`style[${$s}][${Hh}="${bl}"]`,ix=new RegExp(`^${$s}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Bf=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,$u=e=>{if(!e)return document;if(Bf(e))return e;if("getRootNode"in e){const r=e.getRootNode();if(Bf(r))return r}return document},ax=(e,r,a)=>{const l=a.split(",");let d;for(let f=0,h=l.length;f<h;f++)(d=l[f])&&e.registerName(r,d)},lx=(e,r)=>{var a;const l=((a=r.textContent)!==null&&a!==void 0?a:"").split(Gu),d=[];for(let f=0,h=l.length;f<h;f++){const x=l[f].trim();if(!x)continue;const y=x.match(ix);if(y){const O=0|parseInt(y[1],10),z=y[2];O!==0&&(B0(z,O),ax(e,z,y[3]),e.getTag().insertRules(O,d)),d.length=0}else d.push(x)}},nu=e=>{const a=$u(e.options.target).querySelectorAll(sx);for(let l=0,d=a.length;l<d;l++){const f=a[l];f&&f.getAttribute($s)!==Bh&&(lx(e,f),f.parentNode&&f.parentNode.removeChild(f))}};let pi=!1;function cx(){if(pi!==!1)return pi;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return pi=e.nonce||e.getAttribute("content")||void 0;const r=document.head.querySelector('meta[name="sc-nonce"]');if(r)return pi=r.getAttribute("content")||void 0}return pi=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Qh=(e,r)=>{if(typeof document>"u")throw zr(20);const a=document.head,l=e||a,d=document.createElement("style"),f=(y=>{const O=Array.from(y.querySelectorAll(`style[${$s}]`));return O[O.length-1]})(l),h=f!==void 0?f.nextSibling:null;d.setAttribute($s,Bh),d.setAttribute(Hh,bl);const x=r||cx();return x&&d.setAttribute("nonce",x),l.insertBefore(d,h),d},ux=class{constructor(e,r){this.element=Qh(e,r),this.element.appendChild(document.createTextNode("")),this.sheet=(a=>{var l;if(a.sheet)return a.sheet;const d=(l=a.getRootNode().styleSheets)!==null&&l!==void 0?l:document.styleSheets;for(let f=0,h=d.length;f<h;f++){const x=d[f];if(x.ownerNode===a)return x}throw zr(17)})(this.element),this.length=0}insertRule(e,r){try{return this.sheet.insertRule(r,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const r=this.sheet.cssRules[e];return r&&r.cssText?r.cssText:""}},dx=class{constructor(e,r){this.element=Qh(e,r),this.nodes=this.element.childNodes,this.length=0}insertRule(e,r){if(e<=this.length&&e>=0){const a=document.createTextNode(r);return this.element.insertBefore(a,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Hf=Ii;const px={isServer:!Ii,useCSSOMInjection:!O0};class Pi{static registerId(r){return ji(r)}constructor(r=Is,a={},l){this.options=Object.assign(Object.assign({},px),r),this.gs=a,this.keyframeIds=new Set,this.names=new Map(l),this.server=!!r.isServer,!this.server&&Ii&&Hf&&(Hf=!1,nu(this)),Xu(this,()=>(d=>{const f=d.getTag(),{length:h}=f;let x="";for(let y=0;y<h;y++){const O=D0(y);if(O===void 0)continue;const z=d.names.get(O);if(z===void 0||!z.size)continue;const D=f.getGroup(y);if(D.length===0)continue;const H=$s+".g"+y+'[id="'+O+'"]';let te="";for(const ee of z)ee.length>0&&(te+=ee+",");x+=D+H+'{content:"'+te+'"}'+Gu}return x})(this))}rehydrate(){!this.server&&Ii&&nu(this)}reconstructWithOptions(r,a=!0){const l=new Pi(Object.assign(Object.assign({},this.options),r),this.gs,a&&this.names||void 0);return l.keyframeIds=new Set(this.keyframeIds),!this.server&&Ii&&r.target!==this.options.target&&$u(this.options.target)!==$u(r.target)&&nu(l),l}allocateGSInstance(r){return this.gs[r]=(this.gs[r]||0)+1}getTag(){return this.tag||(this.tag=(r=(({useCSSOMInjection:a,target:l,nonce:d})=>a?new ux(l,d):new dx(l,d))(this.options),new ox(r)));var r}hasNameForId(r,a){var l,d;return(d=(l=this.names.get(r))===null||l===void 0?void 0:l.has(a))!==null&&d!==void 0&&d}registerName(r,a){ji(r),r.startsWith(Uh)&&this.keyframeIds.add(r);const l=this.names.get(r);l?l.add(a):this.names.set(r,new Set([a]))}insertRules(r,a,l){this.registerName(r,a),this.getTag().insertRules(ji(r),l)}clearNames(r){this.names.has(r)&&this.names.get(r).clear()}clearRules(r){this.getTag().clearGroup(ji(r)),this.clearNames(r)}clearTag(){this.tag=void 0}}const Xh=new WeakSet,fx={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function hx(e,r){return r==null||typeof r=="boolean"||r===""?"":typeof r!="number"||r===0||e in fx||e.startsWith("--")?String(r).trim():r+"px"}const Po=47;function Uf(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let r="";for(let a=0;a<e.length;a++){const l=e.charCodeAt(a);r+=l>=65&&l<=90?"-"+String.fromCharCode(l+32):e[a]}return r.startsWith("ms-")?"-"+r:r}const Jh=Symbol.for("sc-keyframes");function mx(e){return typeof e=="object"&&e!==null&&Jh in e}function Zh(e){return As(e)&&!(e.prototype&&e.prototype.isReactComponent)}const em=e=>e==null||e===!1||e==="",gx=Symbol.for("react.client.reference");function Vf(e){return e.$$typeof===gx}function tm(e,r){for(const a in e){const l=e[a];e.hasOwnProperty(a)&&!em(l)&&(Array.isArray(l)&&Xh.has(l)||As(l)?r.push(Uf(a)+":",l,";"):Ai(l)?(r.push(a+" {"),tm(l,r),r.push("}")):r.push(Uf(a)+": "+hx(a,l)+";"))}}function uo(e,r,a,l,d=[]){if(em(e))return d;const f=typeof e;if(f==="string")return d.push(e),d;if(f==="function"){if(Vf(e))return d;if(Zh(e)&&r){const h=e(r);return uo(h,r,a,l,d)}return d.push(e),d}if(Array.isArray(e)){for(let h=0;h<e.length;h++)uo(e[h],r,a,l,d);return d}return Qu(e)?(d.push(`.${e.styledComponentId}`),d):mx(e)?(a?(e.inject(a,l),d.push(e.getName(l))):d.push(e),d):Vf(e)?d:Ai(e)?e.toString!==Object.prototype.toString?(d.push(e.toString()),d):(tm(e,d),d):(d.push(e.toString()),d)}const xx=Gh(bl);class yx{constructor(r,a,l){this.rules=r,this.componentId=a,this.baseHash=Lo(xx,a),this.baseStyle=l,Pi.registerId(a)}generateAndInjectStyles(r,a,l){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(r,a,l):"";{let f="";for(let h=0;h<this.rules.length;h++){const x=this.rules[h];if(typeof x=="string")f+=x;else if(x)if(Zh(x)){const y=x(r);typeof y=="string"?f+=y:y!=null&&y!==!1&&(f+=dl(uo(y,r,a,l)))}else f+=dl(uo(x,r,a,l))}if(f){this.dynamicNameCache||(this.dynamicNameCache=new Map);const h=l.hash?l.hash+f:f;let x=this.dynamicNameCache.get(h);if(!x){if(x=Yu(Lo(Lo(this.baseHash,l.hash),f)>>>0),this.dynamicNameCache.size>=200){const y=this.dynamicNameCache.keys().next().value;y!==void 0&&this.dynamicNameCache.delete(y)}this.dynamicNameCache.set(h,x)}if(!a.hasNameForId(this.componentId,x)){const y=l(f,"."+x,void 0,this.componentId);a.insertRules(this.componentId,x,y)}d=ki(d,x)}}return d}}const bx=/&/g;function nm(e,r){let a=0;for(;--r>=0&&e.charCodeAt(r)===92;)a++;return!(1&~a)}function ru(e){const r=e.length;let a="",l=0,d=0,f=0,h=!1,x=!1;for(let y=0;y<r;y++){const O=e.charCodeAt(y);if(f!==0||h||O!==Po||e.charCodeAt(y+1)!==42)if(h)O===42&&e.charCodeAt(y+1)===Po&&(h=!1,y++);else if(O!==34&&O!==39||nm(e,y)){if(f===0)if(O===123)d++;else if(O===125){if(d--,d<0){x=!0;let z=y+1;for(;z<r;){const D=e.charCodeAt(z);if(D===59||D===10)break;z++}z<r&&e.charCodeAt(z)===59&&z++,d=0,y=z-1,l=z;continue}d===0&&(a+=e.substring(l,y+1),l=y+1)}else O===59&&d===0&&(a+=e.substring(l,y+1),l=y+1)}else f===0?f=O:f===O&&(f=0);else h=!0,y++}return x||d!==0||f!==0?(l<r&&d===0&&f===0&&(a+=e.substring(l)),a):e}function rm(e,r){const a=r+" ",l=","+a;for(let d=0;d<e.length;d++){const f=e[d];if(f.type==="rule"){f.value=(a+f.value).replaceAll(",",l);const h=f.props,x=[];for(let y=0;y<h.length;y++)x[y]=a+h[y];f.props=x}Array.isArray(f.children)&&f.type!=="@keyframes"&&rm(f.children,r)}return e}function vx({options:e=Is,plugins:r=qu}=Is){let a,l,d;const f=(H,te,ee)=>ee.startsWith(l)&&ee.endsWith(l)&&ee.replaceAll(l,"").length>0?`.${a}`:H,h=r.slice();h.push(H=>{H.type===ml&&H.value.includes("&")&&(d||(d=new RegExp(`\\${l}\\b`,"g")),H.props[0]=H.props[0].replace(bx,l).replace(d,f))}),e.prefix&&h.push(L0),h.push(P0);let x=[];const y=M0(h.concat(z0(H=>x.push(H)))),O=(H,te="",ee="",K="&")=>{a=K,l=te,d=void 0;const B=(function(E){const I=E.indexOf("//")!==-1,oe=E.indexOf("}")!==-1;if(!I&&!oe)return E;if(!I)return ru(E);const V=E.length;let se="",N=0,ue=0,j=0,he=0,X=0,Ne=!1;for(;ue<V;){const ie=E.charCodeAt(ue);if(ie!==34&&ie!==39||nm(E,ue))if(j===0)if(ie===Po&&ue+1<V&&E.charCodeAt(ue+1)===42){for(ue+=2;ue+1<V&&(E.charCodeAt(ue)!==42||E.charCodeAt(ue+1)!==Po);)ue++;ue+=2}else if(ie!==40)if(ie!==41)if(he>0)ue++;else if(ie===42&&ue+1<V&&E.charCodeAt(ue+1)===Po)se+=E.substring(N,ue),ue+=2,N=ue,Ne=!0;else if(ie===Po&&ue+1<V&&E.charCodeAt(ue+1)===Po){for(se+=E.substring(N,ue);ue<V&&E.charCodeAt(ue)!==10;)ue++;N=ue,Ne=!0}else ie===123?X++:ie===125&&X--,ue++;else he>0&&he--,ue++;else he++,ue++;else ue++;else j===0?j=ie:j===ie&&(j=0),ue++}return Ne?(N<V&&(se+=E.substring(N)),X===0?se:ru(se)):X===0?E:ru(E)})(H);let W=A0(ee||te?ee+" "+te+" { "+B+" }":B);return e.namespace&&(W=rm(W,e.namespace)),x=[],cl(W,y),x},z=e;let D=Eu;for(let H=0;H<r.length;H++)r[H].name||zr(15),D=Lo(D,r[H].name);return z!=null&&z.namespace&&(D=Lo(D,z.namespace)),z!=null&&z.prefix&&(D=Lo(D,"p")),O.hash=D!==Eu?D.toString():"",O}const wx=new Pi,Iu=vx(),om=Ot.createContext({shouldForwardProp:void 0,styleSheet:wx,stylis:Iu,stylisPlugins:void 0});om.Consumer;function sm(){return Ot.useContext(om)}const Ti=Ot.createContext(void 0);Ti.Consumer;function el(e){const r=Ot.useContext(Ti),a=Ot.useMemo(()=>(function(l,d){if(!l)throw zr(14);if(As(l))return l(d);if(Array.isArray(l)||typeof l!="object")throw zr(8);return d?Object.assign(Object.assign({},d),l):l})(e.theme,r),[e.theme,r]);return e.children?Ot.createElement(Ti.Provider,{value:a},e.children):null}const ou={};function Sx(e,r){const a=typeof e!="string"?"sc":Wh(e);ou[a]=(ou[a]||0)+1;const l=a+"-"+Ku(bl+a+ou[a]);return r?r+"-"+l:l}function jx(e,r,a){const l=Qu(e),d=e,f=!Cu(e),{attrs:h=qu,componentId:x=Sx(r.displayName,r.parentComponentId),displayName:y=G0(e)}=r,O=r.displayName&&r.componentId?Wh(r.displayName)+"-"+r.componentId:r.componentId||x,z=l&&d.attrs?d.attrs.concat(h).filter(Boolean):h;let{shouldForwardProp:D}=r;if(l&&d.shouldForwardProp){const K=d.shouldForwardProp;if(r.shouldForwardProp){const B=r.shouldForwardProp;D=(W,E)=>K(W,E)&&B(W,E)}else D=K}const H=new yx(a,O,l?d.componentStyle:void 0);function te(K,B){return(function(W,E,I){const{attrs:oe,componentStyle:V,defaultProps:se,foldedComponentIds:N,styledComponentId:ue,target:j}=W,he=Ot.useContext(Ti),X=sm(),Ne=W.shouldForwardProp||X.shouldForwardProp,ie=Vh(E,he,se)||Is,[Oe,Pe]=(function(b,P,me){const ae=Object.assign(Object.assign({},P),{className:void 0,theme:me});let ye=null;const pe=b.length>1;for(let ne=0;ne<b.length;ne++){const ge=b[ne],Ie=As(ge)?ge(pe?Object.assign({},ae):ae):ge;for(const Be in Ie)Be==="className"?ae.className=ki(ae.className,Ie[Be]):Be==="style"?ae.style=Object.assign(Object.assign({},ae.style),Ie[Be]):Ie[Be]===void 0?Be in ae&&(ae[Be]!==void 0&&(ye||(ye=[])).push(Be),ae[Be]=void 0):ae[Be]=Ie[Be]}return"className"in P&&typeof P.className=="string"&&(ae.className=ki(ae.className,P.className)),[ae,ye]})(oe,E,ie),Ue=V.generateAndInjectStyles(Oe,X.styleSheet,X.stylis),Ee=Oe.as||j,$=Cu(Ee),T=(function(b,P,me,ae,ye,pe){const ne={};for(const ge in b)ge[0]==="$"||ge==="as"||ge==="theme"&&b.theme===me||(ge==="forwardedAs"?b.forwardedAs!==void 0&&(ne.as=b.forwardedAs):b[ge]===void 0?ge==="className"||ye||pe!==null&&pe.indexOf(ge)!==-1||ae&&!ae(ge,P)||(ne[ge]=void 0):ae&&!ae(ge,P)||(ne[ge]=b[ge]));return ne})(Oe,Ee,ie,Ne,$,Pe);let _=ki(N,ue);return Ue&&(_+=" "+Ue),Oe.className&&(_+=" "+Oe.className),T[$&&Ee.includes("-")?"class":"className"]=_,I&&(T.ref=I),k.createElement(Ee,T)})(ee,K,B)}te.displayName=y;let ee=Ot.forwardRef(te);return ee.attrs=z,ee.componentStyle=H,ee.displayName=y,ee.shouldForwardProp=D,ee.foldedComponentIds=l?ki(d.foldedComponentIds,d.styledComponentId):"",ee.styledComponentId=O,ee.target=l?d.target:e,Object.defineProperty(ee,"defaultProps",{get(){return this._foldedDefaultProps},set(K){this._foldedDefaultProps=l?(function(B,...W){for(const E of W)_u(B,E,!0);return B})({},d.defaultProps,K):K}}),Xu(ee,()=>`.${ee.styledComponentId}`),f&&Kh(ee,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),ee}var kx=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Wf(e,r){const a=[e[0]];for(let l=0,d=r.length;l<d;l+=1)a.push(r[l],e[l+1]);return a}const Gf=e=>(Xh.add(e),e);function Ju(e,...r){if(As(e)||Ai(e))return Gf(uo(Wf(qu,[e,...r])));const a=e;return r.length===0&&a.length===1&&typeof a[0]=="string"?uo(a):Gf(uo(Wf(a,r)))}function Ru(e,r,a=Is){if(!r)throw zr(1,r);const l=(d,...f)=>e(r,a,Ju(d,...f));return l.attrs=d=>Ru(e,r,Object.assign(Object.assign({},a),{attrs:Array.prototype.concat(a.attrs,d).filter(Boolean)})),l.withConfig=d=>Ru(e,r,Object.assign(Object.assign({},a),d)),l}const im=e=>Ru(jx,e),C=im;kx.forEach(e=>{C[e]=im(e)});class Nx{constructor(r,a){this.instanceRules=new Map,this.rules=r,this.componentId=a,this.isStatic=(function(l){for(let d=0;d<l.length;d+=1){const f=l[d];if(As(f)&&!Qu(f))return!1}return!0})(r),Pi.registerId(this.componentId)}removeStyles(r,a){this.instanceRules.delete(r),this.rebuildGroup(a)}renderStyles(r,a,l,d){const f=this.componentId;if(this.isStatic){if(l.hasNameForId(f,f+r))this.instanceRules.has(r)||this.computeRules(r,a,l,d);else{const x=this.computeRules(r,a,l,d);l.insertRules(f,x.name,x.rules)}return}const h=this.instanceRules.get(r);if(this.computeRules(r,a,l,d),!l.server&&h){const x=h.rules,y=this.instanceRules.get(r).rules;if(x.length===y.length){let O=!0;for(let z=0;z<x.length;z++)if(x[z]!==y[z]){O=!1;break}if(O)return}}this.rebuildGroup(l)}computeRules(r,a,l,d){const f=dl(uo(this.rules,a,l,d)),h={name:this.componentId+r,rules:d(f,"")};return this.instanceRules.set(r,h),h}rebuildGroup(r){const a=this.componentId;r.clearRules(a);for(const l of this.instanceRules.values())r.insertRules(a,l.name,l.rules)}}function Ex(e,...r){const a=Ju(e,...r),l=`sc-global-${Ku(JSON.stringify(a))}`,d=new Nx(a,l),f=x=>{const y=sm(),O=Ot.useContext(Ti);let z;{const D=Ot.useRef(null);D.current===null&&(D.current=y.styleSheet.allocateGSInstance(l)),z=D.current}y.styleSheet.server&&h(z,x,y.styleSheet,O,y.stylis);{const D=d.isStatic?[z,y.styleSheet,d]:[z,x,y.styleSheet,O,y.stylis,d],H=Ot.useRef(d);Ot.useLayoutEffect(()=>{y.styleSheet.server||(H.current!==d&&(y.styleSheet.clearRules(l),H.current=d),h(z,x,y.styleSheet,O,y.stylis))},D),Ot.useLayoutEffect(()=>()=>{y.styleSheet.server||d.removeStyles(z,y.styleSheet)},[z,y.styleSheet,d])}return y.styleSheet.server&&d.instanceRules.delete(z),null};function h(x,y,O,z,D){if(d.isStatic)d.renderStyles(x,F0,O,D);else{const H=Object.assign(Object.assign({},y),{theme:Vh(y,z,f.defaultProps)});d.renderStyles(x,H,O,D)}}return Ot.memo(f)}var am;class Cx{constructor(r,a){this[am]=!0,this.inject=(l,d=Iu)=>{const f=this.getName(d);if(!l.hasNameForId(this.id,f)){const h=d(this.rules,f,"@keyframes");l.insertRules(this.id,f,h)}},this.name=r,this.id=Uh+r,this.rules=a,ji(this.id),Xu(this,()=>{throw zr(12,String(this.name))})}getName(r=Iu){return r.hash?this.name+Yu(+r.hash>>>0):this.name}}function Mi(e,...r){const a=dl(Ju(e,...r)),l=Ku(a);return new Cx(l,a)}am=Jh;const ce={colors:{bgCanvas:"#F4F5F2",bgSurface:"#FFFFFF",bgSurfaceSubtle:"#F6F7F4",bgSurfaceHover:"#EEF1EC",bgElevated:"#FFFFFF",bgGlassHeavy:"rgba(255, 255, 255, 0.96)",borderSubtle:"rgba(30, 36, 32, 0.09)",borderStrong:"rgba(30, 36, 32, 0.18)",textPrimary:"#1E2420",textSecondary:"#5B655F",textMuted:"#7B857F",brandPrimary:"#2D6A4F",brandPrimaryHover:"#23533D",brandPrimaryLight:"#52796B",brandPrimarySubtle:"rgba(45, 106, 79, 0.09)",accentMuted:"#3E5C52",status:{NORMAL:"#2D6A4F",WARNING:"#B45309",CRITICAL:"#C81E1E",OFFLINE:"#64748B"},statusBg:{NORMAL:"rgba(45, 106, 79, 0.10)",WARNING:"rgba(180, 83, 9, 0.10)",CRITICAL:"rgba(200, 30, 30, 0.09)",OFFLINE:"rgba(100, 116, 139, 0.11)"}},radius:{sm:"6px",md:"10px",lg:"12px",pill:"999px"},motion:{ease:"cubic-bezier(0.2, 0.8, 0.2, 1)",fast:"150ms",press:"90ms",panel:"200ms"},shadows:{sm:"0 1px 2px rgba(30, 36, 32, 0.04)",md:"0 6px 20px rgba(30, 36, 32, 0.07)",lg:"0 18px 44px rgba(30, 36, 32, 0.12)"},fonts:{sans:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",display:"'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'JetBrains Mono', 'Consolas', monospace"}},_x={LOW:"Baixo",MEDIUM:"Médio",HIGH:"Alto"};function Zu(e,r="2.3.0"){if(!e||typeof e!="string")return!1;const a=f=>{const h=String(f).match(/(\d+)\.(\d+)(?:\.(\d+))?/);return h?[Number(h[1]),Number(h[2]),Number(h[3]||0)]:null},l=a(e),d=a(r);if(!l||!d)return!1;for(let f=0;f<3;f+=1){if(l[f]<d[f])return!0;if(l[f]>d[f])return!1}return!1}function de(e){if(!e||typeof e!="string")return e||"";if(!e.includes("Ã")&&!e.includes("Â"))return e;try{const r=new Uint8Array(e.length);for(let l=0;l<e.length;l++)r[l]=e.charCodeAt(l)&255;const a=new TextDecoder("utf-8",{fatal:!1}).decode(r);if(!a.includes("�"))return a}catch{}return e.replace(/Ã“/g,"Ó").replace(/Ã§/g,"ç").replace(/Ã£/g,"ã").replace(/Ã¡/g,"á").replace(/Ã©/g,"é").replace(/Ã­/g,"í").replace(/Ã³/g,"ó").replace(/Ãº/g,"ú").replace(/Ã¢/g,"â").replace(/Ãª/g,"ê").replace(/Ã´/g,"ô").replace(/Ã‡/g,"Ç").replace(/Ãƒ/g,"Ã")}const tl=Ex`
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
`,Sr=Object.create(null);Sr.open="0";Sr.close="1";Sr.ping="2";Sr.pong="3";Sr.message="4";Sr.upgrade="5";Sr.noop="6";const nl=Object.create(null);Object.keys(Sr).forEach(e=>{nl[Sr[e]]=e});const Au={type:"error",data:"parser error"},lm=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",cm=typeof ArrayBuffer=="function",um=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,ed=({type:e,data:r},a,l)=>lm&&r instanceof Blob?a?l(r):qf(r,l):cm&&(r instanceof ArrayBuffer||um(r))?a?l(r):qf(new Blob([r]),l):l(Sr[e]+(r||"")),qf=(e,r)=>{const a=new FileReader;return a.onload=function(){const l=a.result.split(",")[1];r("b"+(l||""))},a.readAsDataURL(e)};function Yf(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let su;function $x(e,r){if(lm&&e.data instanceof Blob)return e.data.arrayBuffer().then(Yf).then(r);if(cm&&(e.data instanceof ArrayBuffer||um(e.data)))return r(Yf(e.data));ed(e,!1,a=>{su||(su=new TextEncoder),r(su.encode(a))})}const Kf="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ni=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<Kf.length;e++)Ni[Kf.charCodeAt(e)]=e;const Ix=e=>{let r=e.length*.75,a=e.length,l,d=0,f,h,x,y;e[e.length-1]==="="&&(r--,e[e.length-2]==="="&&r--);const O=new ArrayBuffer(r),z=new Uint8Array(O);for(l=0;l<a;l+=4)f=Ni[e.charCodeAt(l)],h=Ni[e.charCodeAt(l+1)],x=Ni[e.charCodeAt(l+2)],y=Ni[e.charCodeAt(l+3)],z[d++]=f<<2|h>>4,z[d++]=(h&15)<<4|x>>2,z[d++]=(x&3)<<6|y&63;return O},Rx=typeof ArrayBuffer=="function",td=(e,r)=>{if(typeof e!="string")return{type:"message",data:dm(e,r)};const a=e.charAt(0);return a==="b"?{type:"message",data:Ax(e.substring(1),r)}:nl[a]?e.length>1?{type:nl[a],data:e.substring(1)}:{type:nl[a]}:Au},Ax=(e,r)=>{if(Rx){const a=Ix(e);return dm(a,r)}else return{base64:!0,data:e}},dm=(e,r)=>{switch(r){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},pm="",Tx=(e,r)=>{const a=e.length,l=new Array(a);let d=0;e.forEach((f,h)=>{ed(f,!1,x=>{l[h]=x,++d===a&&r(l.join(pm))})})},Px=(e,r)=>{const a=e.split(pm),l=[];for(let d=0;d<a.length;d++){const f=td(a[d],r);if(l.push(f),f.type==="error")break}return l};function Mx(){return new TransformStream({transform(e,r){$x(e,a=>{const l=a.length;let d;if(l<126)d=new Uint8Array(1),new DataView(d.buffer).setUint8(0,l);else if(l<65536){d=new Uint8Array(3);const f=new DataView(d.buffer);f.setUint8(0,126),f.setUint16(1,l)}else{d=new Uint8Array(9);const f=new DataView(d.buffer);f.setUint8(0,127),f.setBigUint64(1,BigInt(l))}e.data&&typeof e.data!="string"&&(d[0]|=128),r.enqueue(d),r.enqueue(a)})}})}let iu;function La(e){return e.reduce((r,a)=>r+a.length,0)}function Oa(e,r){if(e[0].length===r)return e.shift();const a=new Uint8Array(r);let l=0;for(let d=0;d<r;d++)a[d]=e[0][l++],l===e[0].length&&(e.shift(),l=0);return e.length&&l<e[0].length&&(e[0]=e[0].slice(l)),a}function zx(e,r){iu||(iu=new TextDecoder);const a=[];let l=0,d=-1,f=!1;return new TransformStream({transform(h,x){for(a.push(h);;){if(l===0){if(La(a)<1)break;const y=Oa(a,1);f=(y[0]&128)===128,d=y[0]&127,d<126?l=3:d===126?l=1:l=2}else if(l===1){if(La(a)<2)break;const y=Oa(a,2);d=new DataView(y.buffer,y.byteOffset,y.length).getUint16(0),l=3}else if(l===2){if(La(a)<8)break;const y=Oa(a,8),O=new DataView(y.buffer,y.byteOffset,y.length),z=O.getUint32(0);if(z>Math.pow(2,21)-1){x.enqueue(Au);break}d=z*Math.pow(2,32)+O.getUint32(4),l=3}else{if(La(a)<d)break;const y=Oa(a,d);x.enqueue(td(f?y:iu.decode(y),r)),l=0}if(d===0||d>e){x.enqueue(Au);break}}}})}const fm=4;function Nt(e){if(e)return Lx(e)}function Lx(e){for(var r in Nt.prototype)e[r]=Nt.prototype[r];return e}Nt.prototype.on=Nt.prototype.addEventListener=function(e,r){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(r),this};Nt.prototype.once=function(e,r){function a(){this.off(e,a),r.apply(this,arguments)}return a.fn=r,this.on(e,a),this};Nt.prototype.off=Nt.prototype.removeListener=Nt.prototype.removeAllListeners=Nt.prototype.removeEventListener=function(e,r){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var a=this._callbacks["$"+e];if(!a)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var l,d=0;d<a.length;d++)if(l=a[d],l===r||l.fn===r){a.splice(d,1);break}return a.length===0&&delete this._callbacks["$"+e],this};Nt.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var r=new Array(arguments.length-1),a=this._callbacks["$"+e],l=1;l<arguments.length;l++)r[l-1]=arguments[l];if(a){a=a.slice(0);for(var l=0,d=a.length;l<d;++l)a[l].apply(this,r)}return this};Nt.prototype.emitReserved=Nt.prototype.emit;Nt.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};Nt.prototype.hasListeners=function(e){return!!this.listeners(e).length};const vl=typeof Promise=="function"&&typeof Promise.resolve=="function"?r=>Promise.resolve().then(r):(r,a)=>a(r,0),Vn=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),Ox="arraybuffer";function hm(e,...r){return r.reduce((a,l)=>(e.hasOwnProperty(l)&&(a[l]=e[l]),a),{})}const Fx=Vn.setTimeout,Dx=Vn.clearTimeout;function wl(e,r){r.useNativeTimers?(e.setTimeoutFn=Fx.bind(Vn),e.clearTimeoutFn=Dx.bind(Vn)):(e.setTimeoutFn=Vn.setTimeout.bind(Vn),e.clearTimeoutFn=Vn.clearTimeout.bind(Vn))}const Bx=1.33;function Hx(e){return typeof e=="string"?Ux(e):Math.ceil((e.byteLength||e.size)*Bx)}function Ux(e){let r=0,a=0;for(let l=0,d=e.length;l<d;l++)r=e.charCodeAt(l),r<128?a+=1:r<2048?a+=2:r<55296||r>=57344?a+=3:(l++,a+=4);return a}function mm(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Vx(e){let r="";for(let a in e)e.hasOwnProperty(a)&&(r.length&&(r+="&"),r+=encodeURIComponent(a)+"="+encodeURIComponent(e[a]));return r}function Wx(e){let r={},a=e.split("&");for(let l=0,d=a.length;l<d;l++){let f=a[l].split("=");r[decodeURIComponent(f[0])]=decodeURIComponent(f[1])}return r}class Gx extends Error{constructor(r,a,l){super(r),this.description=a,this.context=l,this.type="TransportError"}}class nd extends Nt{constructor(r){super(),this.writable=!1,wl(this,r),this.opts=r,this.query=r.query,this.socket=r.socket,this.supportsBinary=!r.forceBase64}onError(r,a,l){return super.emitReserved("error",new Gx(r,a,l)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(r){this.readyState==="open"&&this.write(r)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(r){const a=td(r,this.socket.binaryType);this.onPacket(a)}onPacket(r){super.emitReserved("packet",r)}onClose(r){this.readyState="closed",super.emitReserved("close",r)}pause(r){}createUri(r,a={}){return r+"://"+this._hostname()+this._port()+this.opts.path+this._query(a)}_hostname(){const r=this.opts.hostname;return r.indexOf(":")===-1?r:"["+r+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(r){const a=Vx(r);return a.length?"?"+a:""}}class qx extends nd{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(r){this.readyState="pausing";const a=()=>{this.readyState="paused",r()};if(this._polling||!this.writable){let l=0;this._polling&&(l++,this.once("pollComplete",function(){--l||a()})),this.writable||(l++,this.once("drain",function(){--l||a()}))}else a()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(r){const a=l=>{if(this.readyState==="opening"&&l.type==="open"&&this.onOpen(),l.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(l)};Px(r,this.socket.binaryType).forEach(a),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const r=()=>{this.write([{type:"close"}])};this.readyState==="open"?r():this.once("open",r)}write(r){this.writable=!1,Tx(r,a=>{this.doWrite(a,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const r=this.opts.secure?"https":"http",a=this.query||{};return this.opts.timestampRequests!==!1&&(a[this.opts.timestampParam]=mm()),!this.supportsBinary&&!a.sid&&(a.b64=1),this.createUri(r,a)}}let gm=!1;try{gm=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Yx=gm;function Kx(){}class Qx extends qx{constructor(r){if(super(r),typeof location<"u"){const a=location.protocol==="https:";let l=location.port;l||(l=a?"443":"80"),this.xd=typeof location<"u"&&r.hostname!==location.hostname||l!==r.port}}doWrite(r,a){const l=this.request({method:"POST",data:r});l.on("success",a),l.on("error",(d,f)=>{this.onError("xhr post error",d,f)})}doPoll(){const r=this.request();r.on("data",this.onData.bind(this)),r.on("error",(a,l)=>{this.onError("xhr poll error",a,l)}),this.pollXhr=r}}class wr extends Nt{constructor(r,a,l){super(),this.createRequest=r,wl(this,l),this._opts=l,this._method=l.method||"GET",this._uri=a,this._data=l.data!==void 0?l.data:null,this._create()}_create(){var r;const a=hm(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");a.xdomain=!!this._opts.xd;const l=this._xhr=this.createRequest(a);try{l.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){l.setDisableHeaderCheck&&l.setDisableHeaderCheck(!0);for(let d in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(d)&&l.setRequestHeader(d,this._opts.extraHeaders[d])}}catch{}if(this._method==="POST")try{l.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{l.setRequestHeader("Accept","*/*")}catch{}(r=this._opts.cookieJar)===null||r===void 0||r.addCookies(l),"withCredentials"in l&&(l.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(l.timeout=this._opts.requestTimeout),l.onreadystatechange=()=>{var d;l.readyState===3&&((d=this._opts.cookieJar)===null||d===void 0||d.parseCookies(l.getResponseHeader("set-cookie"))),l.readyState===4&&(l.status===200||l.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof l.status=="number"?l.status:0)},0))},l.send(this._data)}catch(d){this.setTimeoutFn(()=>{this._onError(d)},0);return}typeof document<"u"&&(this._index=wr.requestsCount++,wr.requests[this._index]=this)}_onError(r){this.emitReserved("error",r,this._xhr),this._cleanup(!0)}_cleanup(r){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Kx,r)try{this._xhr.abort()}catch{}typeof document<"u"&&delete wr.requests[this._index],this._xhr=null}}_onLoad(){const r=this._xhr.responseText;r!==null&&(this.emitReserved("data",r),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}wr.requestsCount=0;wr.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Qf);else if(typeof addEventListener=="function"){const e="onpagehide"in Vn?"pagehide":"unload";addEventListener(e,Qf,!1)}}function Qf(){for(let e in wr.requests)wr.requests.hasOwnProperty(e)&&wr.requests[e].abort()}const Xx=(function(){const e=xm({xdomain:!1});return e&&e.responseType!==null})();class Jx extends Qx{constructor(r){super(r);const a=r&&r.forceBase64;this.supportsBinary=Xx&&!a}request(r={}){return Object.assign(r,{xd:this.xd},this.opts),new wr(xm,this.uri(),r)}}function xm(e){const r=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!r||Yx))return new XMLHttpRequest}catch{}if(!r)try{return new Vn[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const ym=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Zx extends nd{get name(){return"websocket"}doOpen(){const r=this.uri(),a=this.opts.protocols,l=ym?{}:hm(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(l.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(r,a,l)}catch(d){return this.emitReserved("error",d)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=r=>this.onClose({description:"websocket connection closed",context:r}),this.ws.onmessage=r=>this.onData(r.data),this.ws.onerror=r=>this.onError("websocket error",r)}write(r){this.writable=!1;for(let a=0;a<r.length;a++){const l=r[a],d=a===r.length-1;ed(l,this.supportsBinary,f=>{try{this.doWrite(l,f)}catch{}d&&vl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const r=this.opts.secure?"wss":"ws",a=this.query||{};return this.opts.timestampRequests&&(a[this.opts.timestampParam]=mm()),this.supportsBinary||(a.b64=1),this.createUri(r,a)}}const au=Vn.WebSocket||Vn.MozWebSocket;class e1 extends Zx{createSocket(r,a,l){return ym?new au(r,a,l):a?new au(r,a):new au(r)}doWrite(r,a){this.ws.send(a)}}class t1 extends nd{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(r){return this.emitReserved("error",r)}this._transport.closed.then(()=>{this.onClose()}).catch(r=>{this.onError("webtransport error",r)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(r=>{const a=zx(Number.MAX_SAFE_INTEGER,this.socket.binaryType),l=r.readable.pipeThrough(a).getReader(),d=Mx();d.readable.pipeTo(r.writable),this._writer=d.writable.getWriter();const f=()=>{l.read().then(({done:x,value:y})=>{x||(this.onPacket(y),f())}).catch(x=>{})};f();const h={type:"open"};this.query.sid&&(h.data=`{"sid":"${this.query.sid}"}`),this._writer.write(h).then(()=>this.onOpen())})})}write(r){this.writable=!1;for(let a=0;a<r.length;a++){const l=r[a],d=a===r.length-1;this._writer.write(l).then(()=>{d&&vl(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var r;(r=this._transport)===null||r===void 0||r.close()}}const n1={websocket:e1,webtransport:t1,polling:Jx},r1=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,o1=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Tu(e){if(e.length>8e3)throw"URI too long";const r=e,a=e.indexOf("["),l=e.indexOf("]");a!=-1&&l!=-1&&(e=e.substring(0,a)+e.substring(a,l).replace(/:/g,";")+e.substring(l,e.length));let d=r1.exec(e||""),f={},h=14;for(;h--;)f[o1[h]]=d[h]||"";return a!=-1&&l!=-1&&(f.source=r,f.host=f.host.substring(1,f.host.length-1).replace(/;/g,":"),f.authority=f.authority.replace("[","").replace("]","").replace(/;/g,":"),f.ipv6uri=!0),f.pathNames=s1(f,f.path),f.queryKey=i1(f,f.query),f}function s1(e,r){const a=/\/{2,9}/g,l=r.replace(a,"/").split("/");return(r.slice(0,1)=="/"||r.length===0)&&l.splice(0,1),r.slice(-1)=="/"&&l.splice(l.length-1,1),l}function i1(e,r){const a={};return r.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(l,d,f){d&&(a[d]=f)}),a}const Pu=typeof addEventListener=="function"&&typeof removeEventListener=="function",rl=[];Pu&&addEventListener("offline",()=>{rl.forEach(e=>e())},!1);let bm=class js extends Nt{constructor(r,a={}){var l,d;if(super(),this.binaryType=Ox,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,r&&typeof r=="object"&&(a=r,r=null),r){const f=Tu(r);a.hostname=f.host,a.secure=f.protocol==="https"||f.protocol==="wss",a.port=f.port,f.query&&(a.query=f.query)}else a.host&&(a.hostname=Tu(a.host).host);if(wl(this,a),this.secure=a.secure!=null?a.secure:typeof location<"u"&&location.protocol==="https:",a.hostname&&!a.port&&(a.port=this.secure?"443":"80"),this.hostname=a.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=a.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),a.transportImplementations&&a.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");a.transportImplementations||!((l=a.transports)===null||l===void 0)&&l.length&&typeof a.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((d=a.transportImplementations)!==null&&d!==void 0?d:a.transports).forEach(f=>{const h=f.prototype.name;this.transports.push(h),this._transportsByName[h]=f})):(this.transports=a.transports?[...a.transports]:["polling","websocket","webtransport"],this._transportsByName=n1),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},a),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Wx(this.opts.query)),Pu&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},rl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(r){const a=Object.assign({},this.opts.query);a.EIO=fm,a.transport=r,this.id&&(a.sid=this.id);const l=Object.assign({},this.opts,{query:a,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[r]);return new this._transportsByName[r](l)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const r=this.opts.rememberUpgrade&&js.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const a=this.createTransport(r);a.open(),this.setTransport(a)}setTransport(r){this.transport&&this.transport.removeAllListeners(),this.transport=r,r.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",a=>this._onClose("transport close",a))}_probe(r){let a=this.createTransport(r),l=!1;js.priorWebsocketSuccess=!1;const d=()=>{l||(a.send([{type:"ping",data:"probe"}]),a.once("packet",D=>{if(!l)if(D.type==="pong"&&D.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",a),!a)return;js.priorWebsocketSuccess=a.name==="websocket",this.transport.pause(()=>{l||this.readyState!=="closed"&&(z(),this.setTransport(a),a.send([{type:"upgrade"}]),this.emitReserved("upgrade",a),a=null,this.upgrading=!1,this.flush())})}else{const H=new Error("probe error");H.transport=a.name,this.emitReserved("upgradeError",H)}}))};function f(){l||(l=!0,z(),a.close(),a=null)}const h=D=>{const H=new Error("probe error: "+D);H.transport=a.name,f(),this.emitReserved("upgradeError",H)};function x(){h("transport closed")}function y(){h("socket closed")}function O(D){a&&D.name!==a.name&&f()}const z=()=>{a.removeListener("open",d),a.removeListener("error",h),a.removeListener("close",x),this.off("close",y),this.off("upgrading",O)};a.once("open",d),a.once("error",h),a.once("close",x),this.once("close",y),this.once("upgrading",O),this._upgrades.indexOf("webtransport")!==-1&&r!=="webtransport"?this.setTimeoutFn(()=>{l||a.open()},200):a.open()}onOpen(){if(this.readyState="open",js.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let r=0;r<this._upgrades.length;r++)this._probe(this._upgrades[r])}_onPacket(r){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",r),this.emitReserved("heartbeat"),r.type){case"open":this.onHandshake(JSON.parse(r.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const a=new Error("server error");a.code=r.data,this._onError(a);break;case"message":this.emitReserved("data",r.data),this.emitReserved("message",r.data);break}}onHandshake(r){this.emitReserved("handshake",r),this.id=r.sid,this.transport.query.sid=r.sid,this._upgrades=this._filterUpgrades(r.upgrades),this._pingInterval=r.pingInterval,this._pingTimeout=r.pingTimeout,this._maxPayload=r.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const r=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+r,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},r),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const r=this._getWritablePackets();this.transport.send(r),this._prevBufferLen=r.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let a=1;for(let l=0;l<this.writeBuffer.length;l++){const d=this.writeBuffer[l].data;if(d&&(a+=Hx(d)),l>0&&a>this._maxPayload)return this.writeBuffer.slice(0,l);a+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const r=Date.now()>this._pingTimeoutTime;return r&&(this._pingTimeoutTime=0,vl(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),r}write(r,a,l){return this._sendPacket("message",r,a,l),this}send(r,a,l){return this._sendPacket("message",r,a,l),this}_sendPacket(r,a,l,d){if(typeof a=="function"&&(d=a,a=void 0),typeof l=="function"&&(d=l,l=null),this.readyState==="closing"||this.readyState==="closed")return;l=l||{},l.compress=l.compress!==!1;const f={type:r,data:a,options:l};this.emitReserved("packetCreate",f),this.writeBuffer.push(f),d&&this.once("flush",d),this.flush()}close(){const r=()=>{this._onClose("forced close"),this.transport.close()},a=()=>{this.off("upgrade",a),this.off("upgradeError",a),r()},l=()=>{this.once("upgrade",a),this.once("upgradeError",a)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?l():r()}):this.upgrading?l():r()),this}_onError(r){if(js.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",r),this._onClose("transport error",r)}_onClose(r,a){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Pu&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const l=rl.indexOf(this._offlineEventListener);l!==-1&&rl.splice(l,1)}this.readyState="closed",this.id=null,this.emitReserved("close",r,a),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(r){const a=[];for(let l=0;l<r.length;l++)~this.transports.indexOf(r[l])&&a.push(r[l]);return a}};bm.protocol=fm;function a1(e,r="",a){let l=e;a=a||typeof location<"u"&&location,e==null&&(e=a.protocol+"//"+a.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=a.protocol+e:e=a.host+e),/^(https?|wss?):\/\//.test(e)||(typeof a<"u"?e=a.protocol+"//"+e:e="https://"+e),l=Tu(e)),l.port||(/^(http|ws)$/.test(l.protocol)?l.port="80":/^(http|ws)s$/.test(l.protocol)&&(l.port="443")),l.path=l.path||"/";const f=l.host.indexOf(":")!==-1?"["+l.host+"]":l.host;return l.id=l.protocol+"://"+f+":"+l.port+r,l.href=l.protocol+"://"+f+(a&&a.port===l.port?"":":"+l.port),l}const l1=typeof ArrayBuffer=="function",c1=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,vm=Object.prototype.toString,u1=typeof Blob=="function"||typeof Blob<"u"&&vm.call(Blob)==="[object BlobConstructor]",d1=typeof File=="function"||typeof File<"u"&&vm.call(File)==="[object FileConstructor]";function rd(e){return l1&&(e instanceof ArrayBuffer||c1(e))||u1&&e instanceof Blob||d1&&e instanceof File}function ol(e,r){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let a=0,l=e.length;a<l;a++)if(ol(e[a]))return!0;return!1}if(rd(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return ol(e.toJSON(),!0);for(const a in e)if(Object.prototype.hasOwnProperty.call(e,a)&&ol(e[a]))return!0;return!1}function p1(e){const r=[],a=e.data,l=e;return l.data=sl(a,r),l.attachments=r.length,{packet:l,buffers:r}}function sl(e,r,a){if(!e)return e;if(rd(e)){const l={_placeholder:!0,num:r.length};return r.push(e),l}else if(Array.isArray(e)){const l=new Array(e.length);for(let d=0;d<e.length;d++)l[d]=sl(e[d],r);return l}else if(typeof e=="object"&&!(e instanceof Date)){if(e.toJSON&&typeof e.toJSON=="function"&&!a)return sl(e.toJSON(),r,!0);const l={};for(const d in e)Object.prototype.hasOwnProperty.call(e,d)&&(l[d]=sl(e[d],r));return l}return e}function f1(e,r){return e.data=Mu(e.data,r),delete e.attachments,e}function Mu(e,r){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<r.length)return r[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let a=0;a<e.length;a++)e[a]=Mu(e[a],r);else if(typeof e=="object")for(const a in e)Object.prototype.hasOwnProperty.call(e,a)&&(e[a]=Mu(e[a],r));return e}const h1=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var We;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(We||(We={}));class m1{constructor(r){this.replacer=r}encode(r){return(r.type===We.EVENT||r.type===We.ACK)&&ol(r)?this.encodeAsBinary({type:r.type===We.EVENT?We.BINARY_EVENT:We.BINARY_ACK,nsp:r.nsp,data:r.data,id:r.id}):[this.encodeAsString(r)]}encodeAsString(r){let a=""+r.type;return(r.type===We.BINARY_EVENT||r.type===We.BINARY_ACK)&&(a+=r.attachments+"-"),r.nsp&&r.nsp!=="/"&&(a+=r.nsp+","),r.id!=null&&(a+=r.id),r.data!=null&&(a+=JSON.stringify(r.data,this.replacer)),a}encodeAsBinary(r){const a=p1(r),l=this.encodeAsString(a.packet),d=a.buffers;return d.unshift(l),d}}class od extends Nt{constructor(r){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof r=="function"?{reviver:r}:r)}add(r){let a;if(typeof r=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");a=this.decodeString(r);const l=a.type===We.BINARY_EVENT;l||a.type===We.BINARY_ACK?(a.type=l?We.EVENT:We.ACK,this.reconstructor=new g1(a)):super.emitReserved("decoded",a)}else if(rd(r)||r.base64)if(this.reconstructor)a=this.reconstructor.takeBinaryData(r),a&&(this.reconstructor=null,super.emitReserved("decoded",a));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+r)}decodeString(r){let a=0;const l={type:Number(r.charAt(0))};if(We[l.type]===void 0)throw new Error("unknown packet type "+l.type);if(l.type===We.BINARY_EVENT||l.type===We.BINARY_ACK){const f=a+1;for(;r.charAt(++a)!=="-"&&a!=r.length;);const h=r.substring(f,a);if(h!=Number(h)||r.charAt(a)!=="-")throw new Error("Illegal attachments");const x=Number(h);if(!x1(x)||x<1)throw new Error("Illegal attachments");if(x>this.opts.maxAttachments)throw new Error("too many attachments");l.attachments=x}if(r.charAt(a+1)==="/"){const f=a+1;for(;++a&&!(r.charAt(a)===","||a===r.length););l.nsp=r.substring(f,a)}else l.nsp="/";const d=r.charAt(a+1);if(d!==""&&Number(d)==d){const f=a+1;for(;++a;){const h=r.charAt(a);if(h==null||Number(h)!=h){--a;break}if(a===r.length)break}l.id=Number(r.substring(f,a+1))}if(r.charAt(++a)){const f=this.tryParse(r.substr(a));if(od.isPayloadValid(l.type,f))l.data=f;else throw new Error("invalid payload")}return l}tryParse(r){try{return JSON.parse(r,this.opts.reviver)}catch{return!1}}static isPayloadValid(r,a){switch(r){case We.CONNECT:return Xf(a);case We.DISCONNECT:return a===void 0;case We.CONNECT_ERROR:return typeof a=="string"||Xf(a);case We.EVENT:case We.BINARY_EVENT:return Array.isArray(a)&&(typeof a[0]=="number"||typeof a[0]=="string"&&h1.indexOf(a[0])===-1);case We.ACK:case We.BINARY_ACK:return Array.isArray(a)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class g1{constructor(r){this.packet=r,this.buffers=[],this.reconPack=r}takeBinaryData(r){if(this.buffers.push(r),this.buffers.length===this.reconPack.attachments){const a=f1(this.reconPack,this.buffers);return this.finishedReconstruction(),a}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const x1=Number.isInteger||function(e){return typeof e=="number"&&isFinite(e)&&Math.floor(e)===e};function Xf(e){return Object.prototype.toString.call(e)==="[object Object]"}const y1=Object.freeze(Object.defineProperty({__proto__:null,Decoder:od,Encoder:m1,get PacketType(){return We}},Symbol.toStringTag,{value:"Module"}));function ar(e,r,a){return e.on(r,a),function(){e.off(r,a)}}const b1=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class wm extends Nt{constructor(r,a,l){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=r,this.nsp=a,l&&l.auth&&(this.auth=l.auth),this._opts=Object.assign({},l),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const r=this.io;this.subs=[ar(r,"open",this.onopen.bind(this)),ar(r,"packet",this.onpacket.bind(this)),ar(r,"error",this.onerror.bind(this)),ar(r,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...r){return r.unshift("message"),this.emit.apply(this,r),this}emit(r,...a){var l,d,f;if(b1.hasOwnProperty(r))throw new Error('"'+r.toString()+'" is a reserved event name');if(a.unshift(r),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(a),this;const h={type:We.EVENT,data:a};if(h.options={},h.options.compress=this.flags.compress!==!1,typeof a[a.length-1]=="function"){const z=this.ids++,D=a.pop();this._registerAckCallback(z,D),h.id=z}const x=(d=(l=this.io.engine)===null||l===void 0?void 0:l.transport)===null||d===void 0?void 0:d.writable,y=this.connected&&!(!((f=this.io.engine)===null||f===void 0)&&f._hasPingExpired());return this.flags.volatile&&!x||(y?(this.notifyOutgoingListeners(h),this.packet(h)):this.sendBuffer.push(h)),this.flags={},this}_registerAckCallback(r,a){var l;const d=(l=this.flags.timeout)!==null&&l!==void 0?l:this._opts.ackTimeout;if(d===void 0){this.acks[r]=a;return}const f=this.io.setTimeoutFn(()=>{delete this.acks[r];for(let x=0;x<this.sendBuffer.length;x++)this.sendBuffer[x].id===r&&this.sendBuffer.splice(x,1);a.call(this,new Error("operation has timed out"))},d),h=(...x)=>{this.io.clearTimeoutFn(f),a.apply(this,x)};h.withError=!0,this.acks[r]=h}emitWithAck(r,...a){return new Promise((l,d)=>{const f=(h,x)=>h?d(h):l(x);f.withError=!0,a.push(f),this.emit(r,...a)})}_addToQueue(r){let a;typeof r[r.length-1]=="function"&&(a=r.pop());const l={id:this._queueSeq++,tryCount:0,pending:!1,args:r,flags:Object.assign({fromQueue:!0},this.flags)};r.push((d,...f)=>(this._queue[0],d!==null?l.tryCount>this._opts.retries&&(this._queue.shift(),a&&a(d)):(this._queue.shift(),a&&a(null,...f)),l.pending=!1,this._drainQueue())),this._queue.push(l),this._drainQueue()}_drainQueue(r=!1){if(!this.connected||this._queue.length===0)return;const a=this._queue[0];a.pending&&!r||(a.pending=!0,a.tryCount++,this.flags=a.flags,this.emit.apply(this,a.args))}packet(r){r.nsp=this.nsp,this.io._packet(r)}onopen(){typeof this.auth=="function"?this.auth(r=>{this._sendConnectPacket(r)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(r){this.packet({type:We.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},r):r})}onerror(r){this.connected||this.emitReserved("connect_error",r)}onclose(r,a){this.connected=!1,delete this.id,this.emitReserved("disconnect",r,a),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(r=>{if(!this.sendBuffer.some(l=>String(l.id)===r)){const l=this.acks[r];delete this.acks[r],l.withError&&l.call(this,new Error("socket has been disconnected"))}})}onpacket(r){if(r.nsp===this.nsp)switch(r.type){case We.CONNECT:r.data&&r.data.sid?this.onconnect(r.data.sid,r.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case We.EVENT:case We.BINARY_EVENT:this.onevent(r);break;case We.ACK:case We.BINARY_ACK:this.onack(r);break;case We.DISCONNECT:this.ondisconnect();break;case We.CONNECT_ERROR:this.destroy();const l=new Error(r.data.message);l.data=r.data.data,this.emitReserved("connect_error",l);break}}onevent(r){const a=r.data||[];r.id!=null&&a.push(this.ack(r.id)),this.connected?this.emitEvent(a):this.receiveBuffer.push(Object.freeze(a))}emitEvent(r){if(this._anyListeners&&this._anyListeners.length){const a=this._anyListeners.slice();for(const l of a)l.apply(this,r)}super.emit.apply(this,r),this._pid&&r.length&&typeof r[r.length-1]=="string"&&(this._lastOffset=r[r.length-1])}ack(r){const a=this;let l=!1;return function(...d){l||(l=!0,a.packet({type:We.ACK,id:r,data:d}))}}onack(r){const a=this.acks[r.id];typeof a=="function"&&(delete this.acks[r.id],a.withError&&r.data.unshift(null),a.apply(this,r.data))}onconnect(r,a){this.id=r,this.recovered=a&&this._pid===a,this._pid=a,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(r=>this.emitEvent(r)),this.receiveBuffer=[],this.sendBuffer.forEach(r=>{this.notifyOutgoingListeners(r),this.packet(r)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(r=>r()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:We.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(r){return this.flags.compress=r,this}get volatile(){return this.flags.volatile=!0,this}timeout(r){return this.flags.timeout=r,this}onAny(r){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(r),this}prependAny(r){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(r),this}offAny(r){if(!this._anyListeners)return this;if(r){const a=this._anyListeners;for(let l=0;l<a.length;l++)if(r===a[l])return a.splice(l,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(r){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(r),this}prependAnyOutgoing(r){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(r),this}offAnyOutgoing(r){if(!this._anyOutgoingListeners)return this;if(r){const a=this._anyOutgoingListeners;for(let l=0;l<a.length;l++)if(r===a[l])return a.splice(l,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(r){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const a=this._anyOutgoingListeners.slice();for(const l of a)l.apply(this,r.data)}}}function Ts(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}Ts.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var r=Math.random(),a=Math.floor(r*this.jitter*e);e=(Math.floor(r*10)&1)==0?e-a:e+a}return Math.min(e,this.max)|0};Ts.prototype.reset=function(){this.attempts=0};Ts.prototype.setMin=function(e){this.ms=e};Ts.prototype.setMax=function(e){this.max=e};Ts.prototype.setJitter=function(e){this.jitter=e};class zu extends Nt{constructor(r,a){var l;super(),this.nsps={},this.subs=[],r&&typeof r=="object"&&(a=r,r=void 0),a=a||{},a.path=a.path||"/socket.io",this.opts=a,wl(this,a),this.reconnection(a.reconnection!==!1),this.reconnectionAttempts(a.reconnectionAttempts||1/0),this.reconnectionDelay(a.reconnectionDelay||1e3),this.reconnectionDelayMax(a.reconnectionDelayMax||5e3),this.randomizationFactor((l=a.randomizationFactor)!==null&&l!==void 0?l:.5),this.backoff=new Ts({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(a.timeout==null?2e4:a.timeout),this._readyState="closed",this.uri=r;const d=a.parser||y1;this.encoder=new d.Encoder,this.decoder=new d.Decoder,this._autoConnect=a.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(r){return arguments.length?(this._reconnection=!!r,r||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(r){return r===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=r,this)}reconnectionDelay(r){var a;return r===void 0?this._reconnectionDelay:(this._reconnectionDelay=r,(a=this.backoff)===null||a===void 0||a.setMin(r),this)}randomizationFactor(r){var a;return r===void 0?this._randomizationFactor:(this._randomizationFactor=r,(a=this.backoff)===null||a===void 0||a.setJitter(r),this)}reconnectionDelayMax(r){var a;return r===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=r,(a=this.backoff)===null||a===void 0||a.setMax(r),this)}timeout(r){return arguments.length?(this._timeout=r,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(r){if(~this._readyState.indexOf("open"))return this;this.engine=new bm(this.uri,this.opts);const a=this.engine,l=this;this._readyState="opening",this.skipReconnect=!1;const d=ar(a,"open",function(){l.onopen(),r&&r()}),f=x=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",x),r?r(x):this.maybeReconnectOnOpen()},h=ar(a,"error",f);if(this._timeout!==!1){const x=this._timeout,y=this.setTimeoutFn(()=>{d(),f(new Error("timeout")),a.close()},x);this.opts.autoUnref&&y.unref(),this.subs.push(()=>{this.clearTimeoutFn(y)})}return this.subs.push(d),this.subs.push(h),this}connect(r){return this.open(r)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const r=this.engine;this.subs.push(ar(r,"ping",this.onping.bind(this)),ar(r,"data",this.ondata.bind(this)),ar(r,"error",this.onerror.bind(this)),ar(r,"close",this.onclose.bind(this)),ar(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(r){try{this.decoder.add(r)}catch(a){this.onclose("parse error",a)}}ondecoded(r){vl(()=>{this.emitReserved("packet",r)},this.setTimeoutFn)}onerror(r){this.emitReserved("error",r)}socket(r,a){let l=this.nsps[r];return l?this._autoConnect&&!l.active&&l.connect():(l=new wm(this,r,a),this.nsps[r]=l),l}_destroy(r){const a=Object.keys(this.nsps);for(const l of a)if(this.nsps[l].active)return;this._close()}_packet(r){const a=this.encoder.encode(r);for(let l=0;l<a.length;l++)this.engine.write(a[l],r.options)}cleanup(){this.subs.forEach(r=>r()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(r,a){var l;this.cleanup(),(l=this.engine)===null||l===void 0||l.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",r,a),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const r=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const a=this.backoff.duration();this._reconnecting=!0;const l=this.setTimeoutFn(()=>{r.skipReconnect||(this.emitReserved("reconnect_attempt",r.backoff.attempts),!r.skipReconnect&&r.open(d=>{d?(r._reconnecting=!1,r.reconnect(),this.emitReserved("reconnect_error",d)):r.onreconnect()}))},a);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}}onreconnect(){const r=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",r)}}const fi={};function il(e,r){typeof e=="object"&&(r=e,e=void 0),r=r||{};const a=a1(e,r.path||"/socket.io"),l=a.source,d=a.id,f=a.path,h=fi[d]&&f in fi[d].nsps,x=r.forceNew||r["force new connection"]||r.multiplex===!1||h;let y;return x?y=new zu(l,r):(fi[d]||(fi[d]=new zu(l,r)),y=fi[d]),a.query&&!r.query&&(r.query=a.queryKey),y.socket(a.path,r)}Object.assign(il,{Manager:zu,Socket:wm,io:il,connect:il});const Lu="";async function we(e,{method:r="GET",token:a,body:l,headers:d={}}={}){const f=await fetch(`${Lu}${e}`,{method:r,cache:"no-store",headers:{"Content-Type":"application/json",...a?{Authorization:`Bearer ${a}`}:{},...d},body:l?JSON.stringify(l):void 0}),h=await f.json().catch(()=>({}));if(!f.ok){const x=new Error(h.error||`Falha na requisição (${f.status})`);throw x.status=f.status,x}return h}const Le={login(e,r){return we("/api/auth/login",{method:"POST",body:{email:e,password:r}})},getMe(e){return we("/api/auth/me",{token:e})},logout(e){return e?we("/api/auth/logout",{method:"POST",token:e}).catch(()=>{}):Promise.resolve()},changePassword(e,{currentPassword:r,newPassword:a}){return we("/api/auth/change-password",{method:"POST",token:e,body:{current_password:r,new_password:a}})},getUsers(e){return we("/api/users",{token:e})},createUser(e,{name:r,email:a,password:l,role:d}){return we("/api/users",{method:"POST",token:e,body:{name:r,email:a,password:l,role:d}})},updateUser(e,r,a){return we(`/api/users/${r}`,{method:"PUT",token:e,body:a})},deleteUser(e,r){return we(`/api/users/${r}`,{method:"DELETE",token:e})},getAuditLogs(e){return we("/api/audit-logs",{token:e})},getInventoryChanges(e,{machineId:r,limit:a=120}={}){const l=new URLSearchParams;r&&l.set("machine_id",r),a&&l.set("limit",a);const d=l.toString();return we(`/api/inventory/changes${d?`?${d}`:""}`,{token:e})},async downloadAgentInstaller(e){const r=await fetch(`${Lu}/api/agent/download`,{method:"GET",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!r.ok){const f=await r.json().catch(()=>({})),h=new Error(f.error||`Falha ao baixar instalador (${r.status})`);throw h.status=r.status,h}const a=await r.blob(),l=window.URL.createObjectURL(a),d=document.createElement("a");d.href=l,d.download="IpojucaRMM-Setup.exe",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>window.URL.revokeObjectURL(l),4e3)},revokeMachine(e,r,a=!0,l=""){return we(`/api/machines/${r}/revoke`,{method:"POST",token:e,body:{revoked:a,reason:l}})},getUnits(e){return we("/api/units",{token:e})},createUnit(e,r){return we("/api/units",{method:"POST",token:e,body:r})},updateUnit(e,r,a){return we(`/api/units/${r}`,{method:"PUT",token:e,body:a})},applyCorporateTemplate(e,r){return we(`/api/units/${r}/apply-corporate-template`,{method:"POST",token:e})},reorganizeUnitLayout(e,r,{floorLevel:a=null}={}){return we(`/api/units/${r}/reorganize-layout`,{method:"POST",token:e,body:a?{floor_level:Number(a)}:{}})},deleteUnit(e,r,a={}){const l=new URLSearchParams;a.target_unit_id&&l.set("target_unit_id",a.target_unit_id),a.target_sector_id&&l.set("target_sector_id",a.target_sector_id);const d=l.toString();return we(`/api/units/${r}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:a})},createSector(e,r,a){return we(`/api/units/${r}/sectors`,{method:"POST",token:e,body:a})},updateSector(e,r,a){return we(`/api/sectors/${r}`,{method:"PUT",token:e,body:a})},deleteSector(e,r,a={}){const l=new URLSearchParams;a.target_sector_id&&l.set("target_sector_id",a.target_sector_id);const d=l.toString();return we(`/api/sectors/${r}${d?`?${d}`:""}`,{method:"DELETE",token:e,body:a})},getMachines(e,{unitId:r,status:a}={}){const l=new URLSearchParams;r&&l.set("unit_id",r),a&&l.set("status",a);const d=l.toString();return we(`/api/machines${d?`?${d}`:""}`,{token:e})},getMachineDiagnostics(e,r){return we(`/api/machines/${r}/diagnostics`,{token:e})},refreshMachineTelemetryNow(e,r){return we(`/api/machines/${r}/refresh-telemetry`,{method:"POST",token:e})},deleteMachine(e,r){return we(`/api/machines/${r}`,{method:"DELETE",token:e})},getAgentVersionInfo(){return we("/api/agent/version")},updateMachineAgent(e,r){return we(`/api/machines/${r}/update-agent`,{method:"POST",token:e})},updateAllAgents(e){return we("/api/agent/update-all",{method:"POST",token:e})},getMessagesInbox(e,{filter:r,unitId:a,neighborhood:l,q:d,sort:f,limit:h}={}){const x=new URLSearchParams;r&&r!=="ALL"&&x.set("filter",r),a&&x.set("unit_id",String(a)),l&&x.set("neighborhood",l),d&&x.set("q",d),f&&x.set("sort",f),h&&x.set("limit",String(h));const y=x.toString();return we(`/api/messages/inbox${y?`?${y}`:""}`,{token:e})},getMachineMessages(e,r){return we(`/api/machines/${r}/messages`,{token:e})},sendMachineMessage(e,r,a){return we(`/api/machines/${r}/messages`,{method:"POST",token:e,body:{message:a}})},ackMachineMessages(e,r){return we(`/api/machines/${r}/messages/ack`,{method:"POST",token:e})},updateMachineLocation(e,r,{unitId:a,sectorId:l}){return we(`/api/machines/${r}/location`,{method:"POST",token:e,body:{unit_id:a,sector_id:l}})},getTaskCatalog(e){return we("/api/catalog/tasks",{token:e})},getApprovedPrinters(e,r,a){const l=new URLSearchParams;r&&l.set("unit_id",r),a&&l.set("machine_id",a);const d=l.toString()?`?${l.toString()}`:"";return we(`/api/printers${d}`,{token:e})},dispatchAuthorizedTask(e,{machineId:r,taskCode:a,parameters:l,reason:d}){return we("/api/command",{method:"POST",token:e,body:{machine_id:r,task_code:a,parameters:l,reason:d}})},getAlerts(e){return we("/api/alerts",{token:e})},getPolicyCatalog(e){return we("/api/policies/catalog",{token:e})},createPolicyCategory(e,r){return we("/api/policies/categories",{method:"POST",token:e,body:r})},updatePolicyCategory(e,r,a){return we(`/api/policies/categories/${encodeURIComponent(r)}`,{method:"PUT",token:e,body:a})},resetPolicyCategory(e,r){return we(`/api/policies/categories/${encodeURIComponent(r)}/reset`,{method:"POST",token:e})},deletePolicyCategory(e,r){return we(`/api/policies/categories/${encodeURIComponent(r)}`,{method:"DELETE",token:e})},getPolicies(e){return we("/api/policies",{token:e})},createPolicy(e,r){return we("/api/policies",{method:"POST",token:e,body:r})},updatePolicy(e,r,a){return we(`/api/policies/${r}`,{method:"PUT",token:e,body:a})},deletePolicy(e,r){return we(`/api/policies/${r}`,{method:"DELETE",token:e})},getMachineEffectivePolicy(e,r){return we(`/api/machines/${r}/effective-policy`,{token:e})},getRemoteConfig(e){return we("/api/remote/config",{token:e})},updateRemoteConfig(e,r){return we("/api/remote/config",{method:"PUT",token:e,body:r})},async downloadTechnicianSetupScript(e){const r=await fetch(`${Lu}/api/remote/technician-setup-script`,{method:"GET",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}});if(!r.ok){const h=await r.json().catch(()=>({})),x=new Error(h.error||`Falha ao baixar script (${r.status})`);throw x.status=r.status,x}const a=await r.text(),l=new Blob([a],{type:"text/plain;charset=utf-8"}),d=window.URL.createObjectURL(l),f=document.createElement("a");return f.href=d,f.download="pulso-remote-setup.cmd",document.body.appendChild(f),f.click(),f.remove(),window.URL.revokeObjectURL(d),{filename:"pulso-remote-setup.cmd",size:a.length}},getRemoteSessions(e,{machineId:r,limit:a=40}={}){const l=new URLSearchParams;r&&l.set("machine_id",String(r)),a&&l.set("limit",String(a));const d=l.toString();return we(`/api/remote/sessions${d?`?${d}`:""}`,{token:e})},getMachineRemoteStatus(e,r){return we(`/api/machines/${r}/remote-status`,{token:e})},startRemoteSession(e,r,{reason:a=""}={}){return we(`/api/machines/${r}/remote-sessions`,{method:"POST",token:e,body:{reason:a}})},endRemoteSession(e,r){return we(`/api/remote/sessions/${encodeURIComponent(r)}/end`,{method:"POST",token:e})},getNetworkDevices(e,{unitId:r,type:a,status:l,search:d}={}){const f=new URLSearchParams;r&&f.set("unitId",String(r)),a&&a!=="ALL"&&f.set("type",a),l&&l!=="ALL"&&f.set("status",l),d&&f.set("search",d);const h=f.toString()?`?${f.toString()}`:"";return we(`/api/network/devices${h}`,{token:e})},getNetworkDeviceDetail(e,r){return we(`/api/network/devices/${r}`,{token:e})},createNetworkDevice(e,r){return we("/api/network/devices",{method:"POST",token:e,body:r})},updateNetworkDevice(e,r,a){return we(`/api/network/devices/${r}`,{method:"PATCH",token:e,body:a})},deleteNetworkDevice(e,r){return we(`/api/network/devices/${r}`,{method:"DELETE",token:e})},probeNetworkDeviceNow(e,r){return we(`/api/network/devices/${r}/probe-now`,{method:"POST",token:e})},getUnitProbeSettings(e,r){return we(`/api/network/units/${r}/probe`,{token:e})},updateUnitProbeSettings(e,r,a){return we(`/api/network/units/${r}/probe`,{method:"PUT",token:e,body:a})},getDiscoveredNetworkDevices(e,r){return we(`/api/network/units/${r}/discovered`,{token:e})},triggerUnitNetworkDiscovery(e,r,a={}){return we(`/api/network/units/${r}/discover`,{method:"POST",token:e,body:a})},getNetworkAlerts(e,{unitId:r,deviceId:a,status:l,limit:d}={}){const f=new URLSearchParams;r&&f.set("unitId",String(r)),a&&f.set("deviceId",String(a)),l&&f.set("status",l),d&&f.set("limit",String(d));const h=f.toString()?`?${f.toString()}`:"";return we(`/api/network/alerts${h}`,{token:e})},acknowledgeNetworkAlert(e,r){return we(`/api/network/alerts/${r}/ack`,{method:"POST",token:e})},simulateAgentHeartbeat({agentUuid:e,agentToken:r,inventory:a,metrics:l}){return we("/api/heartbeat",{method:"POST",headers:{"X-Agent-Uuid":e,"X-Agent-Token":r},body:{agent_version:"1.0.0",inventory:a,metrics:l}})}};function v1(e,r={}){const l=il("/dashboard",{auth:{token:e},reconnection:!0});return r.onMachineUpdated&&l.on("machine:updated",r.onMachineUpdated),r.onMachineDeleted&&l.on("machine:deleted",r.onMachineDeleted),r.onAlertTriggered&&l.on("alert:triggered",r.onAlertTriggered),r.onTaskUpdated&&l.on("task:updated",r.onTaskUpdated),r.onAgentMessage&&l.on("agent:message",r.onAgentMessage),r.onAgentMessagesAck&&l.on("agent:messages_ack",r.onAgentMessagesAck),r.onAgentMessagesDelivered&&l.on("agent:messages_delivered",r.onAgentMessagesDelivered),r.onUnitsUpdated&&l.on("units:updated",r.onUnitsUpdated),r.onAuditCreated&&l.on("audit:created",r.onAuditCreated),r.onPoliciesUpdated&&l.on("policies:updated",r.onPoliciesUpdated),r.onPolicyMachineSynced&&l.on("policy:machine_synced",r.onPolicyMachineSynced),r.onRemoteConfigUpdated&&l.on("remote:config_updated",r.onRemoteConfigUpdated),r.onRemoteSessionUpdated&&l.on("remote:session_updated",r.onRemoteSessionUpdated),r.onRemoteMachineUpdated&&l.on("remote:machine_updated",r.onRemoteMachineUpdated),r.onNetworkDeviceUpdated&&l.on("network:device_updated",r.onNetworkDeviceUpdated),r.onNetworkDiscoveryCompleted&&l.on("network:discovery_completed",r.onNetworkDiscoveryCompleted),r.onNetworkAlert&&l.on("network:alert",r.onNetworkAlert),r.onNetworkProbeUpdated&&l.on("network:probe_updated",r.onNetworkProbeUpdated),r.onConnect&&l.on("connect",r.onConnect),r.onDisconnect&&l.on("disconnect",r.onDisconnect),l}function Ce({size:e=15,strokeWidth:r=1.65,children:a,...l}){return s.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...l,children:a})}function Ou({size:e=24}){return s.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[s.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"6",fill:"#2D6A4F"}),s.jsx("path",{d:"M7.5 12.25H10.2L11.55 8.5L13.35 15.5L14.7 12.25H16.75",stroke:"#FFFFFF",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Jf(e){return s.jsx(Ce,{...e,children:s.jsx("path",{d:"M12 5v14M5 12h14"})})}function Fu(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M12 20h9"}),s.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"})]})}function pl(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M8 6V4h8v2"}),s.jsx("path",{d:"M19 6l-1 14H6L5 6"}),s.jsx("path",{d:"M10 11v6M14 11v6"})]})}function Mo(e){return s.jsx(Ce,{...e,children:s.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})}function al(e){return s.jsx(Ce,{...e,children:s.jsx("path",{d:"M6 9l6 6 6-6"})})}function sd(e){return s.jsx(Ce,{...e,children:s.jsx("path",{d:"M15 18l-6-6 6-6"})})}function Du(e){return s.jsx(Ce,{...e,children:s.jsx("path",{d:"M9 18l6-6-6-6"})})}function Zf(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),s.jsx("path",{d:"M3 3v5h5"})]})}function w1(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M12 3v12"}),s.jsx("path",{d:"M7 10l5 5 5-5"}),s.jsx("path",{d:"M5 20h14"})]})}function Sm(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M12 16V7"}),s.jsx("path",{d:"M8.5 10.5L12 7l3.5 3.5"}),s.jsx("path",{d:"M20 16.5A4.5 4.5 0 0 0 17.5 8h-1.26A6.5 6.5 0 1 0 4 14.5"})]})}function S1(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),s.jsx("path",{d:"M16 17l5-5-5-5"}),s.jsx("path",{d:"M21 12H9"})]})}function jm(e){return s.jsxs(Ce,{...e,children:[s.jsx("circle",{cx:"11",cy:"11",r:"7"}),s.jsx("path",{d:"M20 20l-3.5-3.5"})]})}function j1(e){return s.jsxs(Ce,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"7"}),s.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3"})]})}function po(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M6 9V3h12v6"}),s.jsx("path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}),s.jsx("rect",{x:"6",y:"14",width:"12",height:"7",rx:"1"})]})}function fl(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M21 12a9 9 0 0 0-15.5-6.3L3 8"}),s.jsx("path",{d:"M3 3v5h5"}),s.jsx("path",{d:"M3 12a9 9 0 0 0 15.5 6.3L21 16"}),s.jsx("path",{d:"M21 21v-5h-5"})]})}function id(e){return s.jsx(Ce,{...e,children:s.jsx("path",{d:"M3 12h4l2.5-7 5 14 2.5-7h4"})})}function k1(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M4 17l6-6-6-6"}),s.jsx("path",{d:"M12 19h8"})]})}function N1(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M22 2L11 13"}),s.jsx("path",{d:"M22 2l-7 20-4-9-9-4 20-7z"})]})}function Bo(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),s.jsx("path",{d:"M12 9v4M12 17h.01"})]})}function E1(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M12 3l9 4.5-9 4.5-9-4.5L12 3z"}),s.jsx("path",{d:"M3 12l9 4.5 9-4.5"}),s.jsx("path",{d:"M3 16.5L12 21l9-4.5"})]})}function C1(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"}),s.jsx("circle",{cx:"7",cy:"7",r:"1.2",fill:"currentColor",stroke:"none"})]})}function _1(e){return s.jsxs(Ce,{...e,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M9 4v16"})]})}function km(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"}),s.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function Nm(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94"}),s.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"}),s.jsx("path",{d:"M14.12 14.12a3 3 0 1 1-4.24-4.24"}),s.jsx("path",{d:"M2 2l20 20"})]})}function ad(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}),s.jsx("path",{d:"M9 12l2 2 4-4"})]})}function ll(e){return s.jsxs(Ce,{...e,children:[s.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),s.jsx("path",{d:"M8 21h8M12 17v4"})]})}function ks(e){return s.jsxs(Ce,{...e,children:[s.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),s.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})}function Un(e){return s.jsx(Ce,{...e,children:s.jsx("path",{d:"M20 6L9 17l-5-5"})})}function hl(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),s.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}function Ei(e){return s.jsx(Ce,{...e,children:s.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})})}function zo(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M12 2v10"}),s.jsx("path",{d:"M18.36 6.64a9 9 0 1 1-12.73 0"})]})}function ld(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M22 12H2"}),s.jsx("path",{d:"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}),s.jsx("circle",{cx:"6",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"}),s.jsx("circle",{cx:"10",cy:"16",r:"0.8",fill:"currentColor",stroke:"none"})]})}function Em(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),s.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),s.jsx("circle",{cx:"12",cy:"19.5",r:"0.9",fill:"currentColor",stroke:"none"})]})}function $1(e){return s.jsxs(Ce,{...e,children:[s.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),s.jsx("rect",{x:"9.5",y:"9.5",width:"5",height:"5",rx:"0.5"}),s.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}function Cm(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"}),s.jsx("path",{d:"M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"})]})}function Oo(e){return s.jsxs(Ce,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M12 7v5l3 2"})]})}function I1(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"}),s.jsx("path",{d:"M9 4v14M15 6v14"})]})}function R1(e){return s.jsxs(Ce,{...e,children:[s.jsx("rect",{x:"5",y:"4",width:"14",height:"17",rx:"2"}),s.jsx("path",{d:"M9 4V2.8A1 1 0 0 1 10 2h4a1 1 0 0 1 1 1V4"}),s.jsx("path",{d:"M9 10h6M9 14h6M9 18h4"})]})}function A1(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),s.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]})}function T1(e){return s.jsxs(Ce,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"3"}),s.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}function Rv(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}),s.jsx("circle",{cx:"9",cy:"7",r:"4"}),s.jsx("path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}),s.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}function P1(e){return s.jsxs(Ce,{...e,children:[s.jsx("circle",{cx:"7.5",cy:"15.5",r:"4.5"}),s.jsx("path",{d:"M21 2l-9.6 9.6"}),s.jsx("path",{d:"M15.5 7.5l3 3L22 7l-3-3"})]})}function M1(e){return s.jsxs(Ce,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M5.6 5.6l12.8 12.8"})]})}function Av(e){return s.jsxs(Ce,{...e,children:[s.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),s.jsx("path",{d:"M9 21v-4h6v4"}),s.jsx("path",{d:"M8 7h1.5M14.5 7H16M8 11h1.5M14.5 11H16"})]})}function z1(e){return s.jsxs(Ce,{...e,children:[s.jsx("polygon",{points:"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"}),s.jsx("path",{d:"M12 8v4M12 16h.01"})]})}function eh(e){return s.jsx(Ce,{...e,children:s.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}function L1(e){return s.jsxs(Ce,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"9"}),s.jsx("path",{d:"M8.5 12.5l2.3 2.3 4.7-5.1"})]})}function Fa(e){return s.jsxs(Ce,{...e,children:[s.jsx("rect",{x:"2.5",y:"4.5",width:"19",height:"13",rx:"2"}),s.jsx("path",{d:"M8 20.5h8M12 17.5v3"})]})}function Tv(e){return s.jsxs(Ce,{...e,children:[s.jsx("rect",{x:"6.5",y:"5",width:"3.5",height:"14",rx:"1"}),s.jsx("rect",{x:"14",y:"5",width:"3.5",height:"14",rx:"1"})]})}function Pv(e){return s.jsx(Ce,{...e,children:s.jsx("polygon",{points:"7 5 19 12 7 19 7 5"})})}function Mv(e){return s.jsxs(Ce,{...e,children:[s.jsx("circle",{cx:"12",cy:"12",r:"4"}),s.jsx("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"})]})}function zv(e){return s.jsx(Ce,{...e,children:s.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})}function th(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M13 4h4a2 2 0 0 1 2 2v14"}),s.jsx("path",{d:"M2 20h20"}),s.jsx("path",{d:"M13 20V4.5a1 1 0 0 0-1.26-.97L5.74 5.1A1 1 0 0 0 5 6.07V20"}),s.jsx("circle",{cx:"10.2",cy:"12",r:"0.8",fill:"currentColor",stroke:"none"})]})}function O1(e){return s.jsxs(Ce,{...e,children:[s.jsx("path",{d:"M18 6L7 17l-5-5"}),s.jsx("path",{d:"M22 10l-7.5 7.5L13 16"})]})}function Lv(e){return s.jsxs(Ce,{...e,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),s.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})}function Ov(e){return s.jsxs(Ce,{...e,children:[s.jsx("polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"}),s.jsx("path",{d:"M22 9l-6 6M16 9l6 6"})]})}function Fv(e){return s.jsxs(Ce,{...e,children:[s.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),s.jsx("path",{d:"M15 4v16"})]})}const F1=Mi`
  0% { stroke-dashoffset: 36; }
  100% { stroke-dashoffset: 0; }
`,D1=C.div`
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
`,B1=C.section`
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
`,H1=C.header`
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
`,U1=C.div`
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
`,V1=C.div`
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
`,W1=C.div`
  display: grid;
  grid-template-columns: 164px 1fr 196px;
  align-items: center;
  gap: 0;

  @media (max-width: 1120px) {
    grid-template-columns: 146px 1fr 172px;
  }
`,G1=C.div`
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
`,q1=C.svg`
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
    animation: ${F1} 3.2s linear infinite;
  }
`,Y1=C.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,lu=C.div`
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
`,K1=C.div`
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
`,Q1=C.main`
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
`,X1=C.header`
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
`,J1=C.div`
  width: 100%;
  max-width: 380px;
  margin: auto;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`,Z1=C.div`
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
`,ey=C.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,nh=C.div`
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
`,ty=C.button`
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
`,ny=C.div`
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
`;C.div`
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
`;const ry=C.footer`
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
`;function oy({onAuthenticated:e,sessionNotice:r=""}){const[a,l]=k.useState(""),[d,f]=k.useState(""),[h,x]=k.useState(!1),[y,O]=k.useState(!1),[z,D]=k.useState(""),[H,te]=k.useState("checking"),ee=!1;k.useEffect(()=>{let W=!0;const E=new AbortController;return fetch("/api/health",{signal:E.signal}).then(I=>I.ok?I.json():Promise.reject(new Error("HTTP"))).then(I=>{W&&te((I==null?void 0:I.status)==="ok"?"ok":"down")}).catch(()=>{W&&te("down")}),()=>{W=!1,E.abort()}},[]);async function K(W){W.preventDefault(),D("");const E=a.trim();if(!E||!d){D("Informe seu e-mail e senha para continuar.");return}O(!0);try{await e(E,d)}catch(I){D((I==null?void 0:I.message)||"Não foi possível autenticar. Verifique e-mail e senha.")}finally{O(!1)}}const B=H==="ok"?{color:"#2D6A4F",label:"Serviço Pulso RMM operacional"}:H==="down"?{color:"#C81E1E",label:"Servidor de API indisponível no momento"}:{color:"#7B857F",label:"Verificando disponibilidade da API..."};return s.jsxs(D1,{children:[s.jsxs(B1,{"aria-label":"Visão geral do Pulso RMM",children:[s.jsxs(H1,{children:[s.jsxs("div",{className:"brand-left",children:[s.jsx(Ou,{size:28}),s.jsx("span",{className:"brand-name",children:"Pulso RMM"})]}),s.jsx("span",{className:"brand-org",children:"Monitoramento & Gestão de Estações"})]}),s.jsxs(U1,{children:[s.jsxs("h1",{children:["Monitoramento de estações em tempo real."," ",s.jsx("span",{className:"muted",children:"Inventário, telemetria e suporte remoto."})]}),s.jsxs(V1,{role:"img","aria-label":"Esquema da arquitetura de telemetria entre a central Pulso RMM e estações monitoradas",children:[s.jsxs("div",{className:"topo-head",children:[s.jsx("span",{children:"Arquitetura de comunicação autenticada"}),s.jsx("span",{className:"topo-proto",children:"HMAC-SHA256 · OTA"})]}),s.jsxs(W1,{children:[s.jsxs(G1,{children:[s.jsx("span",{className:"hub-icon",children:s.jsx(ad,{size:17})}),s.jsx("div",{className:"hub-title",children:"Central TI"}),s.jsx("div",{className:"hub-sub",children:"API · Socket.io"})]}),s.jsxs(q1,{viewBox:"0 0 180 156",preserveAspectRatio:"none","aria-hidden":"true",children:[s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"base-line",d:"M 0 78 L 180 78"}),s.jsx("path",{className:"base-line",d:"M 0 78 C 60 78, 70 130, 180 130"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 26, 180 26"}),s.jsx("path",{className:"pulse-line",d:"M 0 78 L 180 78",style:{animationDelay:"0.9s"}}),s.jsx("path",{className:"pulse-line",d:"M 0 78 C 60 78, 70 130, 180 130",style:{animationDelay:"1.8s"}})]}),s.jsxs(Y1,{children:[s.jsxs(lu,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(ll,{size:14})}),s.jsx("span",{children:"Recepção"})]}),s.jsx("span",{className:"ep-tag",children:"REC"})]}),s.jsxs(lu,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(ll,{size:14})}),s.jsx("span",{children:"Consultórios"})]}),s.jsx("span",{className:"ep-tag",children:"CONS"})]}),s.jsxs(lu,{children:[s.jsxs("span",{className:"ep-left",children:[s.jsx("span",{className:"ep-icon",children:s.jsx(ll,{size:14})}),s.jsx("span",{children:"Farmácia"})]}),s.jsx("span",{className:"ep-tag",children:"FARM"})]})]})]})]})]}),s.jsxs(K1,{children:[s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Telemetria contínua"}),s.jsx("span",{className:"p-desc",children:"Agente Windows nativo em segundo plano sem interromper o atendimento."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Manutenção homologada"}),s.jsx("span",{className:"p-desc",children:"Catálogo de tarefas assinadas por estação e atualizações SHA-256."})]}),s.jsxs("div",{className:"pillar",children:[s.jsx("span",{className:"p-title",children:"Auditoria e LGPD"}),s.jsx("span",{className:"p-desc",children:"Controle por perfil técnico com registro completo das operações."})]})]})]}),s.jsxs(Q1,{"aria-label":"Autenticação do painel Pulso RMM",children:[s.jsxs(X1,{children:[s.jsx(Ou,{size:28}),s.jsxs("div",{children:[s.jsx("div",{className:"m-title",children:"Pulso RMM"}),s.jsx("div",{className:"m-sub",children:"Monitoramento & Gestão de Estações"})]})]}),s.jsxs(J1,{children:[s.jsxs(Z1,{children:[s.jsx("h2",{children:"Entrar no painel"}),s.jsx("p",{children:"Use sua conta autorizada pela equipe de TI."})]}),(z||r)&&s.jsxs(ny,{role:"alert",children:[s.jsx("span",{className:"err-icon",children:s.jsx(Bo,{size:16})}),s.jsx("span",{children:z||r})]}),s.jsxs(ey,{onSubmit:K,noValidate:!0,children:[s.jsxs(nh,{children:[s.jsx("label",{htmlFor:"rmm-login-email",children:"E-mail"}),s.jsx("div",{className:"input-box",children:s.jsx("input",{id:"rmm-login-email",type:"email",autoComplete:"username",placeholder:"nome@dominio.com",value:a,onChange:W=>l(W.target.value),disabled:y,required:!0})})]}),s.jsxs(nh,{$hasToggle:!0,children:[s.jsx("label",{htmlFor:"rmm-login-password",children:"Senha"}),s.jsxs("div",{className:"input-box",children:[s.jsx("input",{id:"rmm-login-password",type:h?"text":"password",autoComplete:"current-password",placeholder:"Digite sua senha",value:d,onChange:W=>f(W.target.value),disabled:y,required:!0}),s.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>x(W=>!W),"aria-label":h?"Ocultar senha":"Exibir senha","aria-pressed":h,disabled:y,children:h?s.jsx(Nm,{size:17}):s.jsx(km,{size:17})})]})]}),s.jsx(ty,{type:"submit",disabled:y,children:y?"Validando credenciais...":"Entrar no painel"})]}),ee]}),s.jsxs(ry,{children:[s.jsxs("div",{className:"health-row",children:[s.jsx("span",{className:"health-dot",style:{background:B.color}}),s.jsx("span",{children:B.label})]}),s.jsx("p",{className:"audit-line",children:"Sessões, comandos remotos e alterações de infraestrutura são registrados em trilha de auditoria conforme a LGPD."})]})]})]})}const rh=[{id:"DIAG",label:"Diagnóstico"},{id:"MAINT",label:"Manutenção"},{id:"SYSTEM",label:"Sistema e periféricos"}],sy={SYNC_TELEMETRY_NOW:{group:"DIAG",label:"Coletar telemetria",subtitle:"Atualiza CPU, RAM, disco e temperatura",Icon:id},COLLECT_NETWORK_DIAG:{group:"DIAG",label:"Diagnóstico de rede",subtitle:"IPv4, gateway, DNS e latência local",Icon:Em},CHECK_DISK_HEALTH:{group:"DIAG",label:"Saúde do disco",subtitle:"Integridade física SMART e volume C:",Icon:ld},LIST_TOP_PROCESSES:{group:"DIAG",label:"Top processos",subtitle:"Processos com maior uso de CPU e RAM",Icon:$1},RESTART_SPOOLER:{group:"MAINT",label:"Reiniciar spooler",subtitle:"Destrava o serviço e a fila de impressão",Icon:po},CLEAR_TEMP_CACHE:{group:"MAINT",label:"Limpar temporários",subtitle:"Remove cache obsoleto sem tocar arquivos",Icon:Cm},FLUSH_DNS_WINSOCK:{group:"MAINT",label:"Limpar cache DNS",subtitle:"Renova a tabela de resolução de nomes",Icon:fl},UPDATE_AGENT:{group:"SYSTEM",label:"Atualizar agente (OTA)",subtitle:"Baixa, valida SHA-256 e atualiza em silêncio",Icon:Sm},INSTALL_APPROVED_PRINTER:{group:"SYSTEM",label:"Instalar impressora",subtitle:"Mapeia impressora de rede homologada",Icon:po},REBOOT_WORKSTATION:{group:"SYSTEM",label:"Reiniciar estação",subtitle:"Aviso de 30s na tela antes de reiniciar",Icon:zo}};function hi(e){const r=sy[e==null?void 0:e.code];return r||{group:(e==null?void 0:e.riskLevel)==="HIGH"?"SYSTEM":"MAINT",label:de((e==null?void 0:e.title)||(e==null?void 0:e.code)||"Tarefa remota"),subtitle:de((e==null?void 0:e.description)||"Comando remoto homologado"),Icon:k1}}const iy=Mi`
  from { opacity: 0; }
  to { opacity: 1; }
`,ay=Mi`
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,cd=Mi`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
`,ly={NORMAL:"Online",WARNING:"Atenção",CRITICAL:"Crítico",OFFLINE:"Offline"};function oh(e){const r=String(e||"2.3.0").trim(),a=r.match(/(\d+\.\d+(?:\.\d+)?)/);return a?`v${a[1]}`:`v${r}`}function Da(e,r=80,a=92){return e>=a?ce.colors.status.CRITICAL:e>=r?ce.colors.status.WARNING:ce.colors.textPrimary}function Ba(e,r=80,a=92,l=ce.colors.brandPrimary){return e>=a?ce.colors.status.CRITICAL:e>=r?ce.colors.status.WARNING:l}const sh=C.aside`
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
`,ih=C.header`
  flex-shrink: 0;
  padding: 11px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,cy=C.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,uy=C.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`,ah=C.span`
  font-family: ${({theme:e})=>e.fonts.mono};
  font-variant-numeric: tabular-nums;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.textSecondary};
  white-space: nowrap;
`,lh=C.span`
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
`,dy=C.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
`,so=C.button`
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: ${({$danger:e,$active:r,theme:a})=>e?a.colors.status.CRITICAL:r?a.colors.brandPrimary:a.colors.textSecondary};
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
`,ch=C.h2`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: ${({theme:e})=>e.colors.textPrimary};
  line-height: 1.18;
  word-break: break-word;
`,uh=C.div`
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
`,py=C.button`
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
`,fy=C.select`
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
`,hy=C.div`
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
`,my=C.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,cu=C.button`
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
    color: ${({$active:e,$highlight:r,theme:a})=>e||r?a.colors.brandPrimary:a.colors.textSecondary};
  }
`,gy=C.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,uu=C.footer`
  flex-shrink: 0;
  padding: 8px 16px 10px;
  border-top: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurface};
`,xy=C.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 9px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
`,Ha=C.div`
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
`,yy=C.div`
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
`,by=C.dl`
  display: flex;
  flex-direction: column;
  margin: 0;
`,io=C.div`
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
`,du=C.button`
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
`,vy=C.div`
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
`,wy=C.button`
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
`,Sy=C.div`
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
`,jy=C.div`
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
`,ky=C.div`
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
`,Ny=C.div`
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
`,Ey=C.div`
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
`,Cy=C.div`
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
`,_y=C.div`
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
`,dh=C.button`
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
`,$y=C.section`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,Iy=C.div`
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
`,Ry=C.div`
  display: flex;
  flex-direction: column;
`,Ay=C.button`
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
      animation: ${cd} 1.1s ease-in-out infinite;
    }
  }

  .act-chev {
    color: ${({theme:e})=>e.colors.textMuted};
    display: inline-flex;
    transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1), color 150ms ease;
  }
`,Ty=C.div`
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
    animation: ${({$pulsing:e})=>e?cd:"none"} 1.2s ease-in-out infinite;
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
`,Py=C.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 180px;
`,My=C.div`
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
`,zy=C.div`
  display: flex;
  flex-direction: column;
  align-items: ${({$fromTi:e})=>e?"flex-end":"flex-start"};
`,Ly=C.div`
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
`,Oy=C.form`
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
`,mi=C.div`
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
  animation: ${iy} 160ms ease-out;
`,gi=C.div`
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
  animation: ${ay} 190ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,xi=C.div`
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
`,yi=C.div`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({$tone:e,theme:r})=>e==="danger"?"rgba(200, 30, 30, 0.09)":e==="warning"?"rgba(180, 83, 9, 0.1)":r.colors.brandPrimarySubtle};
  color: ${({$tone:e,theme:r})=>e==="danger"?r.colors.status.CRITICAL:e==="warning"?r.colors.status.WARNING:r.colors.brandPrimary};
`,Fy=C.ol`
  list-style: none;
  margin: 0;
  padding: 9px 12px;
  border-radius: 9px;
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`,pu=C.li`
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
    animation: ${({$state:e})=>e==="active"?cd:"none"} 1.25s ease-in-out infinite;
  }

  .st-lbl {
    font-size: 0.72rem;
    font-weight: ${({$state:e})=>e==="pending"?500:600};
    color: ${({$state:e,theme:r})=>e==="error"?r.colors.status.CRITICAL:e==="pending"?r.colors.textMuted:r.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,fu=C.div`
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
`,ph=C.div`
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
`,Dy=C.dl`
  margin: 0;
  padding: 4px 14px;
  border-radius: 9px;
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  max-height: 260px;
  overflow-y: auto;
`,By=C.div`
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
`,Hy=C.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 260px;
  overflow-y: auto;
`,Uy=C.label`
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
`,gs=C.div`
  padding: 10px 12px;
  border-radius: 0 8px 8px 0;
  border-left: 3px solid
    ${({$tone:e,theme:r})=>e==="danger"?r.colors.status.CRITICAL:e==="ok"||e==="brand"?r.colors.brandPrimary:r.colors.status.WARNING};
  background: ${({$tone:e})=>e==="danger"?"rgba(200, 30, 30, 0.06)":e==="ok"||e==="brand"?"rgba(45, 106, 79, 0.08)":"rgba(180, 83, 9, 0.07)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":e==="ok"||e==="brand"?"#166534":"#92400E"};
  font-size: 0.79rem;
  line-height: 1.48;
`,xs=C.div`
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
`,nn=C.button`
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
  color: ${({$variant:e,$copied:r,theme:a})=>e==="primary"||e==="danger"?"#FFFFFF":r?a.colors.brandPrimary:a.colors.textPrimary};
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
`;function bi(e,r=!0){const a=Math.max(0,Math.floor(Number(e||0)));if(a<60)return`${a}s`;const l=Math.floor(a/60),d=a%60;if(l<60)return r&&d>0?`${l}m ${d}s`:`${l} min`;const f=Math.floor(l/60),h=l%60;if(f<24)return h>0?`${f}h ${h}m`:`${f}h`;const x=Math.floor(f/24),y=f%24;return y>0?`${x}d ${y}h`:`${x} dia(s)`}function Vy(e){const r=de(e||"").trim();if(!r)return{structured:!1,items:[],message:""};const a=r.split("|").map(f=>f.trim()).filter(Boolean),l=[];let d=a.length>=2;for(const f of a){const h=f.indexOf(":");h>0&&h<36&&h<f.length-1?l.push({label:f.slice(0,h).trim(),value:f.slice(h+1).trim()}):d=!1}return d&&l.length>=2?{structured:!0,items:l,message:r}:{structured:!1,items:[],message:r}}function fh(e){return e==="FAILED"?{label:"Falha",tone:"danger",color:ce.colors.status.CRITICAL,bg:ce.colors.statusBg.CRITICAL,lead:"A tarefa retornou erro durante a execução"}:e==="EXPIRED"?{label:"Expirado",tone:"danger",color:ce.colors.status.CRITICAL,bg:ce.colors.statusBg.CRITICAL,lead:"Tempo limite atingido sem resposta do agente"}:e==="RUNNING"?{label:"Executando",tone:"brand",color:ce.colors.brandPrimary,bg:"rgba(45, 106, 79, 0.1)",lead:"Enviando ordem assinada ao agente Windows"}:e==="DISPATCHED"||e==="PENDING"?{label:"Na fila do agente",tone:"warning",color:ce.colors.status.WARNING,bg:ce.colors.statusBg.WARNING,lead:"Aguardando retorno real do equipamento"}:{label:"Concluído",tone:"ok",color:ce.colors.status.NORMAL,bg:ce.colors.statusBg.NORMAL,lead:"Execução concluída com sucesso"}}function Wy({telemetryHistory:e=[]}){const r=Array.isArray(e)&&e.length>=2,{cpuPath:a,cpuAreaPath:l,ramPath:d,lastCpuPt:f}=k.useMemo(()=>{if(!r)return{cpuPath:"",cpuAreaPath:"",ramPath:"",lastCpuPt:null};const h=e.slice(0,14).reverse(),x=400,y=36,O=(x-6)/Math.max(1,h.length-1),z=B=>h.map((W,E)=>{const I=Math.min(100,Math.max(0,Number(W[B]||0)));return{x:Number((E*O+2).toFixed(1)),y:Number((y-I/100*(y-8)-4).toFixed(1))}}),D=z("cpu_usage_pct"),H=z("ram_usage_pct"),te=B=>B.map((W,E)=>`${E===0?"M":"L"}${W.x},${W.y}`).join(" "),ee=te(D),K=`${ee} L${D[D.length-1].x},${y} L${D[0].x},${y} Z`;return{cpuPath:ee,cpuAreaPath:K,ramPath:te(H),lastCpuPt:D[D.length-1]}},[r,e]);return s.jsxs(yy,{children:[s.jsxs("div",{className:"spark-head",children:[s.jsxs("span",{children:["Histórico de uso (",e.length,")"]}),s.jsxs("div",{className:"spark-legend",children:[s.jsxs("span",{children:[s.jsx("i",{style:{background:ce.colors.brandPrimary}})," CPU"]}),s.jsxs("span",{children:[s.jsx("i",{style:{background:ce.colors.status.OFFLINE}})," RAM"]})]})]}),r?s.jsxs("svg",{width:"100%",height:"36",viewBox:"0 0 400 36",preserveAspectRatio:"xMidYMid meet",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"pulsoCpuGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0%",stopColor:"#2D6A4F",stopOpacity:"0.2"}),s.jsx("stop",{offset:"100%",stopColor:"#2D6A4F",stopOpacity:"0.01"})]})}),s.jsx("line",{x1:"0",y1:"12",x2:"400",y2:"12",stroke:"rgba(30,36,32,0.06)"}),s.jsx("line",{x1:"0",y1:"24",x2:"400",y2:"24",stroke:"rgba(30,36,32,0.06)"}),s.jsx("path",{d:l,fill:"url(#pulsoCpuGrad)"}),s.jsx("path",{d,fill:"none",stroke:"#64748B",strokeWidth:"1.4",strokeDasharray:"3 2"}),s.jsx("path",{d:a,fill:"none",stroke:"#2D6A4F",strokeWidth:"1.9"}),f&&s.jsx("circle",{cx:f.x,cy:f.y,r:"3",fill:"#2D6A4F"})]}):s.jsx("span",{className:"spark-empty",children:"Aguardando ao menos 2 leituras reais para traçar a série temporal."})]})}function Ua(e){const r=String(e||"").replace(/\s+/g,"");return r?/^\d{9}$/.test(r)?`${r.slice(0,3)} ${r.slice(3,6)} ${r.slice(6)}`:r:"—"}function Gy({token:e=null,diagnostics:r,units:a=[],chatMessages:l=[],taskCatalog:d=[],currentUser:f,requestedTab:h=null,policySyncNonce:x=0,remoteSyncNonce:y=0,onManageMachinePolicies:O=null,onOpenRemoteSettings:z=null,onDispatchTask:D,onLoadPrinters:H,onRefreshTelemetryNow:te,onUpdateMachineAgent:ee,onSendMessage:K,onUpdateLocation:B,onDeleteMachine:W,onFocusCamera:E}){var Or,et,$t,xo,$e,gn,Fr,Nr,Je,An;const[I,oe]=k.useState(null),[V,se]=k.useState(null),[N,ue]=k.useState(null),[j,he]=k.useState({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),[X,Ne]=k.useState(!1),[ie,Oe]=k.useState(""),[Pe,Ue]=k.useState(!1),[Ee,$]=k.useState(null),[T,_]=k.useState(null),[b,P]=k.useState(null),[me,ae]=k.useState("ALL"),[ye,pe]=k.useState(!1),[ne,ge]=k.useState("DIAG"),[Ie,Be]=k.useState(!1),[ut,vt]=k.useState(null),[Et,Xt]=k.useState(Date.now()),[Fe,it]=k.useState(null),[on,Ft]=k.useState({open:!1,task:null}),[Dt,yt]=k.useState(!1),wt=k.useRef(null),Ct=k.useRef(null),sn=k.useRef(0),Jt=k.useRef(0);function hn(){Jt.current=sn.current,_(null)}k.useEffect(()=>{const L=setInterval(()=>Xt(Date.now()),1e3);return()=>clearInterval(L)},[]);const dt=((Or=r==null?void 0:r.machine)==null?void 0:Or.id)||null;k.useEffect(()=>{if(!e||!dt){se(null);return}let L=!1;return Le.getMachineEffectivePolicy(e,dt).then(re=>{L||se(re||null)}).catch(()=>{L||se(null)}),()=>{L=!0}},[e,dt,x]),k.useEffect(()=>{if(!e||!dt){ue(null);return}let L=!1;return Le.getMachineRemoteStatus(e,dt).then(re=>{L||(ue(re||null),re&&!re.active_session&&he(be=>be.open&&be.step==="ACTIVE"&&!be.busy?($({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),{open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}):be))}).catch(()=>{L||ue(null)}),()=>{L=!0}},[e,dt,y]),k.useEffect(()=>{he({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1})},[dt]);async function mn(){if(!(!e||!dt))try{const L=await Le.getMachineRemoteStatus(e,dt);ue(L||null)}catch{}}async function an(L){var re,be;if(L&&L.preventDefault&&L.preventDefault(),!(!e||!dt)){he(Me=>({...Me,busy:!0,error:""}));try{const Me=await Le.startRemoteSession(e,dt,{reason:j.reason.trim()});if(he(_e=>({..._e,open:!0,step:"ACTIVE",busy:!1,error:"",session:Me.session||null,connection:Me.connection||null,showPassword:!1,copiedPass:!1})),mn(),(re=Me==null?void 0:Me.connection)!=null&&re.launch_uri&&typeof window<"u"&&!((be=window.navigator)!=null&&be.webdriver))try{const _e=document.createElement("iframe");_e.style.display="none",_e.src=Me.connection.launch_uri,document.body.appendChild(_e),setTimeout(()=>{try{_e.remove()}catch{}},2500)}catch{}}catch(Me){he(_e=>({..._e,busy:!1,error:Me.message}))}}}async function Ut(L){if(!(!e||!L)){he(re=>({...re,ending:!0,error:""}));try{await Le.endRemoteSession(e,L),ue(re=>re&&{...re,active_session:null}),he({open:!1,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),$({type:"ok",text:"Sessão remota encerrada e rotação automática de senha disparada no agente."}),mn()}catch(re){he(be=>({...be,ending:!1,error:re.message}))}}}k.useEffect(()=>()=>{Ct.current&&clearTimeout(Ct.current)},[]);const _t=!!(T||Fe!=null&&Fe.open||on.open||Dt||j.open);k.useEffect(()=>{if(!_t)return;function L(re){re.key==="Escape"&&(T?hn():j.open?he(be=>({...be,open:!1})):Fe!=null&&Fe.open?it(null):on.open?Ft({open:!1,task:null}):Dt&&yt(!1))}return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[_t,T,Fe==null?void 0:Fe.open,on.open,Dt]),k.useEffect(()=>{ne==="CHAT"&&wt.current&&(wt.current.scrollTop=wt.current.scrollHeight)},[l.length,ne]);const Tt=((et=r==null?void 0:r.machine)==null?void 0:et.id)||null;k.useEffect(()=>{Be(!1),P(null)},[Tt]),k.useEffect(()=>{h!=null&&h.tab&&["DIAG","ACTIONS","CHAT"].includes(h.tab)&&(ge(h.tab),pe(!1))},[h==null?void 0:h.nonce,h==null?void 0:h.tab]);const Xe=(($t=r==null?void 0:r.tasks)==null?void 0:$t[0])||null;k.useEffect(()=>{if(!(!Xe||!T)&&(T.taskId===Xe.task_id||T.taskCode===Xe.task_code&&T.status==="RUNNING")&&Xe.output_summary){const L={...T,taskId:Xe.task_id,status:Xe.status||"COMPLETED",summary:de(Xe.output_summary),timestamp:new Date(Xe.completed_at||Xe.issued_at||Date.now()).toLocaleTimeString("pt-BR")};_(L),P(L),$({type:"ok",text:`${T.title}: ${de(Xe.output_summary)}`})}},[Xe==null?void 0:Xe.task_id,Xe==null?void 0:Xe.status,Xe==null?void 0:Xe.output_summary]);function Gn(L,re){var Me;const be=String(re||"").trim();be&&((Me=navigator==null?void 0:navigator.clipboard)!=null&&Me.writeText&&navigator.clipboard.writeText(be).catch(()=>{}),vt(L),Ct.current&&clearTimeout(Ct.current),Ct.current=setTimeout(()=>vt(null),1800))}const J=(r==null?void 0:r.machine)||null;if(!J)return s.jsx(sh,{$collapsed:ye,"aria-label":"Painel de diagnóstico da estação",children:s.jsxs(ih,{style:{borderBottom:"none"},children:[s.jsx(ah,{children:"Aguardando agentes"}),s.jsx(ch,{children:"Nenhuma estação selecionada"}),s.jsx(uh,{children:s.jsx("span",{className:"loc-text",style:{whiteSpace:"normal"},children:"Clique em um equipamento na maquete ou instale o Agente Windows para iniciar o monitoramento."})})]})});const{tasks:kn=[],telemetry:qn=[],telemetryHistory:Nn=[]}=r,Yn=qn.length>0?qn:Nn,at=Yn[0]||null,G=Number(J.cpu_usage_pct)>0?Number(J.cpu_usage_pct):Number((at==null?void 0:at.cpu_usage_pct)||0),De=Number(J.ram_usage_pct)>0?Number(J.ram_usage_pct):Number((at==null?void 0:at.ram_usage_pct)||0),gt=Number(J.disk_usage_pct)>0?Number(J.disk_usage_pct):Number((at==null?void 0:at.disk_usage_pct)||0),Vt=Number(J.temperature_c)>0?Number(J.temperature_c):Number((at==null?void 0:at.temperature_c)||0),fo=ce.colors.status[J.health_status]||ce.colors.status.NORMAL,ho=ce.colors.statusBg[J.health_status]||"rgba(30, 36, 32, 0.06)",En=Math.max(0,Number(J.idle_seconds||0)),Cn=J.health_status==="OFFLINE",_n=J.last_seen_at?Math.max(0,Math.floor((Et-new Date(J.last_seen_at).getTime())/1e3)):0,$n=J.last_seen_at?Math.max(0,Math.floor((Et-new Date(J.last_seen_at).getTime())/1e3)):0,In=!Cn&&En>0?En+Math.min($n,3):En,mo=Zu(J.agent_version,"2.3.0"),ur=bi(J.uptime_seconds||0,!1),Kn=Cn?_n>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ce.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Desligado há ${bi(_n)}`}:{badge:"Offline",alertIcon:!1,color:ce.colors.status.OFFLINE,bg:ce.colors.bgSurfaceSubtle,headline:`Desligado há ${bi(_n)}`}:In>=86400?{badge:"Inativo >24h",alertIcon:!0,color:ce.colors.status.CRITICAL,bg:"rgba(200, 30, 30, 0.06)",headline:`Sem interação há ${bi(In)}`}:mo?{badge:oh(J.agent_version||"2.2.0"),alertIcon:!1,color:ce.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.07)",headline:"Agente desatualizado · atualização recomendada"}:In<180?{badge:`Ligado ${ur}`,alertIcon:!1,color:ce.colors.status.NORMAL,bg:ce.colors.bgSurfaceSubtle,headline:"Em uso ativo agora"}:{badge:`Ligado ${ur}`,alertIcon:!1,color:ce.colors.status.WARNING,bg:"rgba(180, 83, 9, 0.06)",headline:`Ocioso há ${bi(In)}`};async function jr(){Ne(!0),$(null);try{const L=await te(J.id);$({type:"ok",text:L.message||"Telemetria atualizada em tempo real."})}catch(L){$({type:"err",text:`Falha na coleta: ${L.message}`})}finally{Ne(!1)}}async function Rn(L){if(L.preventDefault(),!(!ie.trim()||!K)){Ue(!0);try{await K(J.id,ie.trim()),$({type:"ok",text:`Mensagem enviada para ${J.hostname}.`}),Oe("")}catch(re){$({type:"err",text:`Falha ao enviar mensagem: ${re.message}`})}finally{Ue(!1)}}}async function kr(L){const re=L.target.value;if(!re||!B)return;const[be,Me]=re.split(":").map(Number);if(!(!be||!Me))try{await B(J.id,{unitId:be,sectorId:Me}),Be(!1),$({type:"ok",text:"Localização da estação atualizada."})}catch(_e){$({type:"err",text:`Erro ao mover estação: ${_e.message}`})}}async function Qn(L){if(L.code==="INSTALL_APPROVED_PRINTER"){Ps(L);return}if(L.code==="REBOOT_WORKSTATION"){Ft({open:!0,task:L});return}await dr(L)}async function dr(L,re={}){var xn,Ke;const Me=hi(L).label||de(L.title),_e=++sn.current,St=Ze=>{P(Ze),Jt.current!==_e&&_(Ze)};oe(L.code),$({type:"busy",text:`Executando "${Me}" em ${J.hostname}...`});const pt={taskId:null,taskCode:L.code,title:Me,status:"RUNNING",summary:`Enviando "${Me}" para o Agente Windows (${J.ip_address})...`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:L,paramsRef:re};_(pt),P(pt);try{if(L.code==="SYNC_TELEMETRY_NOW"&&te){const Tn=await te(J.id),Wt=`Estação: ${J.hostname} | IPv4: ${J.ip_address} | CPU: ${G.toFixed(1)}% | RAM: ${De.toFixed(1)}% | Disco: ${gt.toFixed(1)}% | Temperatura: ${Vt>0?`${Vt.toFixed(1)}°C`:"N/D"}`;$({type:"ok",text:Tn.message||Wt}),St({taskId:`sync_${Date.now().toString().slice(-5)}`,taskCode:L.code,title:Me,status:"COMPLETED",summary:Wt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:L,paramsRef:re});return}if(L.code==="UPDATE_AGENT"&&ee){const Wt=(await ee(J.id)).message||"Atualização OTA silenciosa despachada para o computador.";$({type:"ok",text:`${Me}: ${Wt}`}),St({taskId:`ota_${Date.now().toString().slice(-5)}`,taskCode:L.code,title:Me,status:"COMPLETED",summary:Wt,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:L,paramsRef:re});return}const Ze=await D({machineId:J.id,taskCode:L.code,parameters:re}),yn=((xn=Ze==null?void 0:Ze.task)==null?void 0:xn.status)||"DISPATCHED",pr=yn==="DISPATCHED"||yn==="PENDING";$({type:pr?"busy":yn==="FAILED"?"err":"ok",text:pr?`Ordem enfileirada para ${J.hostname} (aguardando execução real do agente).`:`Retorno de ${J.hostname}: ${de(((Ke=Ze==null?void 0:Ze.task)==null?void 0:Ke.output_summary)||yn)}`}),Ze!=null&&Ze.task&&St({taskId:Ze.task.task_id,taskCode:Ze.task.task_code,title:Me,status:yn,summary:de(Ze.task.output_summary)||"Ordem autenticada na fila do Agente Windows. O retorno real aparecerá automaticamente assim que a estação concluir a tarefa (TTL 120s).",timestamp:new Date(Ze.task.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:L,paramsRef:re})}catch(Ze){$({type:"err",text:`Falha: ${Ze.message}`}),St({taskId:null,taskCode:L.code,title:Me,status:"FAILED",summary:`Erro ao despachar comando: ${Ze.message}`,timestamp:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),taskRef:L,paramsRef:re})}finally{oe(null)}}async function Ps(L){it({open:!0,task:L,loading:!0,printers:[],selectedId:null,error:null});try{const re=H?await H(J.unit_id,J.id):[];it(be=>{var Me;return be&&{...be,loading:!1,printers:re,selectedId:((Me=re[0])==null?void 0:Me.id)??null,error:re.length?null:"Nenhuma impressora encontrada na rede desta estação. Verifique se o agente já enviou um heartbeat com a descoberta."}})}catch(re){const be=String((re==null?void 0:re.message)||""),Me=/Rota n[ãa]o encontrada|404/i.test(be);it(_e=>_e&&{..._e,loading:!1,error:Me?"Servidor desatualizado: a rota /api/printers não existe no backend em execução.":`Falha ao carregar impressoras: ${be}`})}}async function Lr(){if(!Fe)return;const L=Fe.printers.find(be=>be.id===Fe.selectedId);if(!L)return;const re=Fe.task;it(null),await dr(re,{printer_ip:L.ip_address,printer_name:L.name})}async function Zt(){const L=on.task;Ft({open:!1,task:null}),L&&await dr(L)}const go=a.length>0&&!!B&&(f==null?void 0:f.role)!=="VIEWER";return s.jsxs(s.Fragment,{children:[s.jsxs(sh,{$collapsed:ye,"aria-label":"Painel inspetor do computador",children:[s.jsxs(ih,{children:[s.jsxs(cy,{children:[s.jsxs(uy,{children:[s.jsxs(ah,{children:["#",J.id," · ",oh(J.agent_version)]}),s.jsxs(lh,{$color:fo,$bgColor:ho,children:[s.jsx("span",{className:"dot"}),ly[J.health_status]||J.health_status]})]}),s.jsxs(dy,{children:[s.jsx(so,{type:"button",onClick:E,title:"Focar câmera nesta estação","aria-label":"Focar câmera nesta estação",children:s.jsx(j1,{size:15})}),s.jsx(so,{type:"button",onClick:()=>pe(L=>!L),title:ye?"Expandir painel":"Recolher painel","aria-label":ye?"Expandir painel":"Recolher painel",children:ye?s.jsx(sd,{size:15}):s.jsx(Du,{size:15})}),W&&(f==null?void 0:f.role)!=="VIEWER"&&s.jsx(so,{type:"button",$danger:!0,onClick:()=>yt(!0),title:"Remover equipamento do painel","aria-label":"Remover equipamento do painel",children:s.jsx(pl,{size:15})})]})]}),s.jsxs("div",{children:[s.jsx(ch,{children:de(J.hostname)}),s.jsxs(uh,{children:[s.jsxs("span",{className:"loc-text",title:`${de(J.unit_name)} · ${de(J.sector_name)}`,children:[de(J.unit_name)," · ",de(J.sector_name)]}),go&&!ye&&s.jsxs(py,{type:"button",$open:Ie,onClick:()=>Be(L=>!L),"aria-expanded":Ie,title:"Mover estação para outra unidade ou setor",children:[s.jsx(hl,{size:11}),s.jsx("span",{children:Ie?"Fechar":"Mover"})]})]})]}),Ie&&go&&!ye&&s.jsx(fy,{"aria-label":"Selecionar nova unidade e setor da estação",value:`${J.unit_id}:${J.sector_id}`,onChange:kr,children:a.map(L=>(L.sectors||[]).map(re=>s.jsxs("option",{value:`${L.id}:${re.id}`,children:[de(L.name)," — ",de(re.name)]},`${L.id}:${re.id}`)))}),s.jsxs(hy,{$bg:Kn.bg,$color:Kn.color,children:[s.jsxs("span",{className:"act-left",children:[s.jsx("span",{className:"act-dot"}),s.jsx("span",{className:"act-headline",children:Kn.headline})]}),s.jsxs("span",{className:"act-right",children:[Kn.alertIcon&&s.jsx(Bo,{size:12}),s.jsx("span",{children:Kn.badge})]})]})]}),!ye&&s.jsxs(my,{role:"tablist","aria-label":"Abas do inspetor de estação",children:[s.jsx(cu,{type:"button",role:"tab","aria-selected":ne==="DIAG",$active:ne==="DIAG",onClick:()=>ge("DIAG"),children:s.jsx("span",{children:"Visão geral"})}),s.jsxs(cu,{type:"button",role:"tab","aria-selected":ne==="ACTIONS",$active:ne==="ACTIONS",onClick:()=>ge("ACTIONS"),children:[s.jsx("span",{children:"Ações"}),s.jsx("span",{className:"tab-count",children:d.length})]}),K&&s.jsxs(cu,{type:"button",role:"tab","aria-selected":ne==="CHAT",$active:ne==="CHAT",$highlight:l.length>0,onClick:()=>ge("CHAT"),children:[s.jsx("span",{children:"Chat"}),s.jsx("span",{className:"tab-count",children:l.length})]})]}),s.jsxs(gy,{ref:ne==="CHAT"?wt:null,children:[(ye||ne==="DIAG")&&s.jsxs(s.Fragment,{children:[s.jsxs(xy,{children:[s.jsxs(Ha,{$tone:Da(G,80,92),children:[s.jsx("span",{className:"m-lbl",children:"CPU"}),s.jsxs("span",{className:"m-val",children:[G.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,G)}%`,background:Ba(G,80,92)}})})]}),s.jsxs(Ha,{$tone:Da(De,80,92),children:[s.jsx("span",{className:"m-lbl",children:"RAM"}),s.jsxs("span",{className:"m-val",children:[De.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,De)}%`,background:Ba(De,80,92,ce.colors.brandPrimaryLight)}})})]}),s.jsxs(Ha,{$tone:Da(gt,82,92),children:[s.jsx("span",{className:"m-lbl",children:"Disco"}),s.jsxs("span",{className:"m-val",children:[gt.toFixed(0),"%"]}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Math.min(100,gt)}%`,background:Ba(gt,82,92,ce.colors.status.OFFLINE)}})})]}),s.jsxs(Ha,{$tone:Vt>0?Da(Vt,75,85):ce.colors.textMuted,children:[s.jsx("span",{className:"m-lbl",children:"Temp."}),s.jsx("span",{className:"m-val",children:Vt>0?`${Vt.toFixed(0)}°C`:"N/D"}),s.jsx("div",{className:"m-track",children:s.jsx("i",{style:{width:`${Vt>0?Math.min(100,Vt/95*100):0}%`,background:Ba(Vt,75,85,ce.colors.brandPrimaryLight)}})})]})]}),Cn&&s.jsxs(vy,{children:[s.jsx("strong",{children:"Equipamento desconectado."})," Último contato em"," ",J.last_seen_at?new Date(J.last_seen_at).toLocaleString("pt-BR"):"horário anterior","."]}),!ye&&s.jsxs(s.Fragment,{children:[s.jsx(Wy,{telemetryHistory:Yn}),s.jsxs(by,{children:[s.jsxs(io,{children:[s.jsx("dt",{children:"Endereço IP"}),s.jsx("dd",{className:"mono",children:s.jsxs(du,{type:"button",$copied:ut==="ip",onClick:()=>Gn("ip",J.ip_address),title:"Copiar endereço IPv4",children:[s.jsx("span",{children:J.ip_address||"0.0.0.0"}),s.jsx("span",{className:"copy-ico",children:ut==="ip"?s.jsx(Un,{size:13}):s.jsx(ks,{size:12})})]})})]}),s.jsxs(io,{children:[s.jsx("dt",{children:"Endereço MAC"}),s.jsx("dd",{className:"mono",children:J.mac_address?s.jsxs(du,{type:"button",$copied:ut==="mac",onClick:()=>Gn("mac",J.mac_address),title:"Copiar endereço MAC",children:[s.jsx("span",{children:J.mac_address}),s.jsx("span",{className:"copy-ico",children:ut==="mac"?s.jsx(Un,{size:13}):s.jsx(ks,{size:12})})]}):s.jsx("span",{style:{color:ce.colors.textMuted},children:"Não informado"})})]}),s.jsxs(io,{children:[s.jsx("dt",{children:"Spooler de impressão"}),s.jsxs("dd",{style:{color:J.spooler_running?ce.colors.status.NORMAL:ce.colors.status.CRITICAL},children:[s.jsx(po,{size:13}),s.jsx("span",{children:J.spooler_running?"Ativo":"Parado"})]})]}),s.jsxs(io,{children:[s.jsx("dt",{children:"Equipamento"}),s.jsxs("dd",{children:[de(J.manufacturer||"N/D")," ",de(J.model||"")]})]}),s.jsxs(io,{children:[s.jsx("dt",{children:"Serial"}),s.jsx("dd",{className:"mono",children:J.serial_number?s.jsxs(du,{type:"button",$copied:ut==="serial",onClick:()=>Gn("serial",J.serial_number),title:`Copiar serial (confiança ${J.identity_confidence||"LOW"})`,children:[s.jsx("span",{children:J.serial_number}),s.jsx("span",{style:{color:ce.colors.textMuted,fontSize:"0.68rem"},children:J.identity_confidence||"LOW"}),s.jsx("span",{className:"copy-ico",children:ut==="serial"?s.jsx(Un,{size:13}):s.jsx(ks,{size:12})})]}):s.jsx("span",{style:{color:ce.colors.textMuted},children:"Não informado"})})]}),s.jsxs(io,{children:[s.jsx("dt",{children:"Processador"}),s.jsx("dd",{children:de(J.cpu_model||J.processor||"Não informado")})]}),s.jsxs(io,{children:[s.jsx("dt",{children:"Memória e disco"}),s.jsxs("dd",{className:"mono",children:[(Number(J.ram_total_mb||8192)/1024).toFixed(0)," GB ·"," ",J.disk_total_gb||0," GB ",J.disk_type||"N/D"]})]}),s.jsxs(io,{children:[s.jsx("dt",{children:"Sistema"}),s.jsx("dd",{children:de(J.os_version||"Windows")})]})]})]})]}),!ye&&ne==="ACTIONS"&&(()=>{var Tn,Wt,Xn,Pn,yo,Uo;const L=rh.map(lt=>({...lt,items:d.filter(Pt=>hi(Pt).group===lt.id)})).filter(lt=>lt.items.length>0&&(me==="ALL"||me===lt.id)),re=((Tn=V==null?void 0:V.sync)==null?void 0:Tn.status)||"NONE",be=re==="APPLIED"?{label:"Aplicado",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:re==="PENDING"?{label:"Aguardando agente",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:re==="ERROR"?{label:"Erro ao aplicar",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:{label:"Sem bloqueios",bg:"rgba(107,114,128,0.12)",color:"#4B5563"},Me=((Wt=V==null?void 0:V.blocked_domains)==null?void 0:Wt.length)||0,_e=((Xn=V==null?void 0:V.blocked_apps)==null?void 0:Xn.length)||0,St=((Pn=V==null?void 0:V.allowed_domains)==null?void 0:Pn.length)||0,pt=(f==null?void 0:f.role)==="ADMIN_N2"&&!!O,xn=(f==null?void 0:f.role)==="ADMIN_N2"||(f==null?void 0:f.role)==="TECH_N1",Ke=(N==null?void 0:N.active_session)||null,Ze=!!(N!=null&&N.can_connect),yn=!!(N!=null&&N.config_enabled),pr=Ke?{label:"Sessão ativa",bg:"rgba(37,99,235,0.12)",color:"#1D4ED8"}:yn?N!=null&&N.last_error?{label:"Atenção",bg:"rgba(200,30,30,0.12)",color:"#B91C1C"}:Ze?{label:"Pronto · 1 clique",bg:"rgba(45,106,79,0.12)",color:"#1F513B"}:{label:"Configurando",bg:"rgba(180,83,9,0.12)",color:"#B45309"}:{label:"Desativado",bg:"rgba(107,114,128,0.12)",color:"#4B5563"};return s.jsxs(s.Fragment,{children:[N&&s.jsxs(jy,{$active:!!Ke,"data-machine-remote-card":"true",children:[s.jsxs("div",{className:"ra-top",children:[s.jsxs("span",{className:"ra-title",children:[s.jsx(Fa,{size:13}),s.jsx("span",{children:"Acesso remoto (RustDesk)"})]}),s.jsx("span",{className:"ra-pill","data-machine-remote-state":Ke?"ACTIVE":yn?Ze?"READY":N.last_error?"ERROR":"PENDING":"DISABLED",style:{background:pr.bg,color:pr.color},children:pr.label})]}),s.jsx("div",{className:"ra-meta",children:Ze?s.jsxs(s.Fragment,{children:[s.jsxs("span",{children:["ID:"," ",s.jsx("span",{className:"ra-id",children:Ua(N.rustdesk_id)}),N.rustdesk_version?` · v${N.rustdesk_version}`:""]}),s.jsx("span",{children:"Cofre AES-256-GCM"})]}):yn?s.jsx("span",{children:"Aguardando agente v2.9.0+ concluir provisionamento desassistido na estação."}):s.jsx("span",{children:"Servidor RustDesk Self-Hosted ainda não está ativado nas Configurações."})}),N.last_error&&s.jsx("div",{className:"ra-error",children:de(N.last_error)}),Ke&&s.jsxs("div",{style:{fontSize:"0.7rem",color:"#1D4ED8",fontWeight:600},children:["Em suporte por"," ",s.jsx("strong",{children:de(Ke.user_name||"TI")}),Ke.reason?` · ${de(Ke.reason)}`:""]}),s.jsx("div",{className:"ra-actions",children:xn?s.jsxs(s.Fragment,{children:[Ze?s.jsxs("button",{type:"button",className:"ra-connect-btn","data-drawer-remote-connect":"true",onClick:()=>he({open:!0,step:"CONFIRM",reason:"",busy:!1,error:"",session:null,connection:null,showPassword:!1,copiedPass:!1,ending:!1}),children:[s.jsx(Fa,{size:13}),s.jsx("span",{children:"Acesso Remoto"})]}):z&&s.jsx("button",{type:"button",className:"ps-link",style:{border:"1px solid rgba(30,36,32,0.14)",background:"#fff",color:ce.colors.brandPrimary,borderRadius:6,padding:"4px 9px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer"},onClick:()=>z(),children:"Configurar Acesso Remoto"}),Ke&&s.jsxs("button",{type:"button",className:"ra-end-btn","data-drawer-remote-end":"true",disabled:j.ending,onClick:()=>Ut(Ke.session_uuid),children:[s.jsx(zo,{size:12}),s.jsx("span",{children:j.ending?"Encerrando...":"Encerrar sessão"})]})]}):s.jsx("span",{style:{fontSize:"0.69rem",color:ce.colors.textMuted},children:"Somente Suporte N1 / Admin N2 pode iniciar sessões remotas."})})]}),V&&s.jsxs(Sy,{"data-machine-policy-card":"true",children:[s.jsxs("div",{className:"ps-top",children:[s.jsxs("span",{className:"ps-title",children:[Me+_e>0?s.jsx(M1,{size:13}):s.jsx(ad,{size:13}),s.jsx("span",{children:"Bloqueios nesta estação"})]}),s.jsx("span",{className:"ps-pill","data-machine-policy-sync":re,style:{background:be.bg,color:be.color},children:be.label})]}),s.jsx("div",{className:"ps-counts",children:Me+_e>0?s.jsxs(s.Fragment,{children:[s.jsx("strong",{children:Me})," ",Me===1?"site bloqueado":"sites bloqueados"," ·"," ",s.jsx("strong",{children:_e})," ",_e===1?"programa bloqueado":"programas bloqueados",St>0?` · ${St} exceção(ões)`:""]}):"Nenhuma restrição ativa para esta estação."}),re==="ERROR"&&((yo=V.sync)==null?void 0:yo.last_error)&&s.jsx("div",{className:"ps-error",children:de(V.sync.last_error)}),((Uo=V.sync)==null?void 0:Uo.last_blocked_event)&&s.jsxs("div",{className:"ps-event",children:["Último bloqueio: ",de(V.sync.last_blocked_event)]}),s.jsxs("div",{className:"ps-foot",children:[s.jsx("span",{children:(V.matched_policies||[]).length>0?`Regras: ${V.matched_policies.map(lt=>de(lt.name)).slice(0,2).join(", ")}${V.matched_policies.length>2?"…":""}`:"Herança: Global → Unidade → Setor → Estação"}),pt&&s.jsx("button",{type:"button",className:"ps-link","data-drawer-manage-policies":"true",onClick:()=>O(J),children:"Gerenciar bloqueios"})]})]}),s.jsxs(Cy,{children:[s.jsx("span",{children:"Catálogo homologado"}),s.jsx("span",{className:"lead-meta",children:"HMAC-SHA256"})]}),s.jsxs(_y,{role:"group","aria-label":"Filtrar ações por categoria",children:[s.jsxs(dh,{type:"button",$active:me==="ALL",onClick:()=>ae("ALL"),children:["Todas (",d.length,")"]}),rh.map(lt=>s.jsx(dh,{type:"button",$active:me===lt.id,onClick:()=>ae(lt.id),children:lt.id==="SYSTEM"?"Sistema":lt.label},lt.id))]}),L.map(lt=>s.jsxs($y,{children:[s.jsxs(Iy,{children:[s.jsx("span",{children:lt.label}),s.jsx("span",{className:"grp-count",children:lt.items.length})]}),s.jsx(Ry,{children:lt.items.map(Pt=>{const Dr=Pt.permittedForCurrentUser,Mn=I===Pt.code,fr=hi(Pt),bo=fr.Icon,Ge=Pt.riskLevel==="MEDIUM"||Pt.riskLevel==="HIGH";return s.jsxs(Ay,{type:"button",$risk:Pt.riskLevel,disabled:!Dr||Mn,onClick:()=>Qn(Pt),title:de(Pt.description),children:[s.jsx("span",{className:"act-ico",children:s.jsx(bo,{size:15})}),s.jsxs("span",{className:"act-copy",children:[s.jsx("span",{className:"act-title",children:fr.label}),s.jsx("span",{className:"act-sub",children:fr.subtitle})]}),s.jsx("span",{className:"act-trail",children:Dr?Mn?s.jsxs("span",{className:"act-busy",children:[s.jsx("i",{}),"Enviando"]}):s.jsxs(s.Fragment,{children:[Ge&&s.jsx("span",{className:"act-risk-pill",children:_x[Pt.riskLevel]||Pt.riskLevel}),s.jsx("span",{className:"act-chev",children:s.jsx(Du,{size:14})})]}):s.jsx("span",{className:"act-locked",children:"Restrito"})})]},Pt.code)})})]},lt.id))]})})(),!ye&&ne==="CHAT"&&K&&s.jsx(Py,{children:l.length===0?s.jsxs(My,{children:[s.jsx("strong",{children:"Nenhuma mensagem nesta estação"}),"Envie uma mensagem abaixo para abrir o chat diretamente na tela do usuário logado."]}):l.slice(-40).map(L=>{const re=L.direction==="SERVER_TO_CLIENT",be=L.created_at?new Date(L.created_at).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"";return s.jsx(zy,{$fromTi:re,children:s.jsxs(Ly,{$fromTi:re,children:[s.jsxs("div",{className:"cb-head",children:[s.jsx("span",{className:"cb-sender",children:de(L.sender)}),be&&s.jsx("span",{className:"cb-time",children:be})]}),s.jsx("div",{children:de(L.message)}),re&&s.jsx("div",{style:{marginTop:4,display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.64rem",opacity:.82},children:Number(L.delivered_to_agent)?s.jsxs(s.Fragment,{children:[s.jsx(O1,{size:11}),s.jsx("span",{children:"Entregue no PC"})]}):s.jsxs(s.Fragment,{children:[s.jsx(Oo,{size:10}),s.jsx("span",{children:"Na fila do agente"})]})})]})},L.id)})})]}),!ye&&ne==="DIAG"&&s.jsx(uu,{children:s.jsxs(wy,{type:"button",onClick:jr,disabled:X,children:[s.jsx(fl,{size:14}),s.jsx("span",{children:X?"Atualizando telemetria...":"Atualizar telemetria agora"})]})}),!ye&&ne==="ACTIONS"&&(()=>{const L=kn[0]||null,re=b||(L?{taskId:L.task_id,taskCode:L.task_code,title:hi({code:L.task_code,title:L.task_code}).label,status:L.status||"COMPLETED",summary:de(L.output_summary||"Execução registrada no histórico."),timestamp:new Date(L.completed_at||L.issued_at||Date.now()).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),taskRef:d.find(_e=>_e.code===L.task_code)||null}:null),be=re?fh(re.status):null,Me=re&&(re.status==="RUNNING"||re.status==="DISPATCHED"||re.status==="PENDING");return s.jsx(uu,{children:s.jsxs(Ty,{$tone:be?be.color:ce.colors.textMuted,$pulsing:!!Me,children:[s.jsxs("div",{className:"le-left",children:[s.jsx("span",{className:"le-dot"}),s.jsxs("div",{className:"le-text",children:[s.jsx("span",{className:"le-title",children:re?`Última ação: ${re.title}`:"Pronto para executar ações"}),s.jsx("span",{className:"le-meta",children:re?`${be.label} · ${re.timestamp}`:"Clique em uma ação acima para enviar ao agente"})]})]}),re&&s.jsx("button",{type:"button",className:"le-btn",onClick:()=>_(re),children:"Ver retorno"})]})})})(),!ye&&ne==="CHAT"&&K&&s.jsx(uu,{children:(f==null?void 0:f.role)!=="VIEWER"?s.jsxs(Oy,{onSubmit:Rn,children:[s.jsx("input",{type:"text","aria-label":"Mensagem para o operador do computador",placeholder:"Escrever mensagem para a estação...",value:ie,onChange:L=>Oe(L.target.value)}),s.jsxs("button",{type:"submit",disabled:Pe||!ie.trim(),children:[s.jsx(N1,{size:13}),s.jsx("span",{children:"Enviar"})]})]}):s.jsx("div",{style:{fontSize:"0.74rem",color:ce.colors.textSecondary},children:"Modo somente leitura: apenas Suporte N1 ou Admin N2 pode enviar mensagens."})})]}),(Fe==null?void 0:Fe.open)&&s.jsx(mi,{onClick:()=>it(null),children:s.jsxs(gi,{onClick:L=>L.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Instalar impressora homologada",children:[s.jsxs(xi,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(yi,{$tone:"brand",children:s.jsx(po,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Instalar impressora homologada"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:de(J.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:J.ip_address})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(so,{type:"button",onClick:()=>it(null),"aria-label":"Fechar",children:s.jsx(Mo,{size:15})})})]}),Fe.loading&&s.jsxs(ph,{$tone:"warning",children:[s.jsx("span",{className:"on-ico",children:s.jsx(Oo,{size:15})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:"Buscando impressoras na sub-rede"}),s.jsx("span",{className:"on-msg",children:"Consultando o catálogo homologado e a descoberta de rede da estação..."})]})]}),Fe.error&&s.jsx(gs,{$tone:"danger",children:Fe.error}),!Fe.loading&&Fe.printers.length>0&&s.jsx(Hy,{children:Fe.printers.map(L=>{const re=L.id===Fe.selectedId;return s.jsxs(Uy,{$selected:re,$source:L.source,children:[s.jsx("input",{type:"radio",name:"approved_printer",checked:re,onChange:()=>it(be=>be&&{...be,selectedId:L.id})}),s.jsxs("span",{className:"pr-left",children:[s.jsx("span",{className:"pr-ico",children:s.jsx(po,{size:15})}),s.jsxs("span",{className:"pr-info",children:[s.jsxs("span",{className:"pr-name",children:[s.jsx("span",{children:L.name}),s.jsx("span",{className:"pr-tag",children:L.source==="NETWORK"?"Rede":L.source==="INSTALLED"?"Instalada":"Homologada"})]}),s.jsxs("span",{className:"pr-ip",children:[L.ip_address,L.model?` · ${L.model}`:""]})]})]}),s.jsx("span",{className:"pr-check",children:re&&s.jsx(Un,{size:11,strokeWidth:2.4})})]},L.id)})}),s.jsxs(xs,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Risco Alto · Admin N2"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(nn,{type:"button",onClick:()=>it(null),children:"Cancelar"}),s.jsx(nn,{type:"button",$variant:"primary",disabled:!Fe.selectedId,onClick:Lr,children:"Instalar impressora"})]})]})]})}),on.open&&s.jsx(mi,{onClick:()=>Ft({open:!1,task:null}),children:s.jsxs(gi,{onClick:L=>L.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar reinicialização da estação",children:[s.jsxs(xi,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(yi,{$tone:"danger",children:s.jsx(zo,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Reiniciar estação de trabalho"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação de alto impacto"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Requer confirmação"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(so,{type:"button",onClick:()=>Ft({open:!1,task:null}),"aria-label":"Fechar",children:s.jsx(Mo,{size:15})})})]}),s.jsxs(fu,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:de(J.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:J.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Aviso na tela"}),s.jsx("span",{className:"ts-v",children:"30 segundos"})]})]}),s.jsx(gs,{$tone:"warning",children:"O Windows exibirá um aviso de 30 segundos para que o operador salve os documentos abertos antes da reinicialização. A ordem será registrada na auditoria."}),s.jsxs(xs,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(nn,{type:"button",onClick:()=>Ft({open:!1,task:null}),children:"Cancelar"}),s.jsxs(nn,{type:"button",$variant:"danger",onClick:Zt,children:[s.jsx(zo,{size:13}),s.jsx("span",{children:"Confirmar reinício"})]})]})]})]})}),T&&(()=>{const re=hi({code:T.taskCode,title:T.title}).Icon,be=fh(T.status),Me=Vy(T.summary),_e=T.status==="RUNNING"||T.status==="DISPATCHED"||T.status==="PENDING",St=T.status==="FAILED"||T.status==="EXPIRED",pt=St?"error":_e?"active":"done",xn=St?"error":_e?"pending":"done";return s.jsx(mi,{onClick:hn,children:s.jsxs(gi,{onClick:Ke=>Ke.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":`Execução da ação ${T.title}`,children:[s.jsxs(xi,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(yi,{$tone:be.tone==="danger"?"danger":be.tone==="warning"?"warning":"brand",children:s.jsx(re,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:T.title}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:de(J.hostname)}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:J.ip_address}),s.jsx("span",{children:"·"}),s.jsx("span",{className:"m-mono",children:T.timestamp})]})]})]}),s.jsxs("div",{className:"mh-right",children:[s.jsxs(lh,{$color:be.color,$bgColor:be.bg,children:[s.jsx("span",{className:"dot"}),be.label]}),s.jsx(so,{type:"button",onClick:hn,"aria-label":"Fechar",children:s.jsx(Mo,{size:15})})]})]}),s.jsxs(Fy,{"aria-label":"Etapas da execução remota",children:[s.jsxs(pu,{$state:"done",children:[s.jsx("span",{className:"st-mark",children:s.jsx(Un,{size:10,strokeWidth:2.5})}),s.jsx("span",{className:"st-lbl",children:"Assinada (HMAC)"})]}),s.jsxs(pu,{$state:pt,children:[s.jsx("span",{className:"st-mark",children:pt==="done"?s.jsx(Un,{size:10,strokeWidth:2.5}):pt==="error"?"!":"2"}),s.jsx("span",{className:"st-lbl",children:pt==="active"?"Na fila do agente":"Enviada ao agente"})]}),s.jsxs(pu,{$state:xn,children:[s.jsx("span",{className:"st-mark",children:xn==="done"?s.jsx(Un,{size:10,strokeWidth:2.5}):xn==="error"?"!":"3"}),s.jsx("span",{className:"st-lbl",children:xn==="error"?"Falha / TTL":"Retorno recebido"})]})]}),Me.structured?s.jsx(Dy,{children:Me.items.map((Ke,Ze)=>s.jsxs(By,{children:[s.jsx("dt",{children:Ke.label}),s.jsx("dd",{children:Ke.value})]},Ze))}):s.jsxs(ph,{$tone:be.tone==="danger"?"danger":be.tone==="warning"?"warning":"brand",children:[s.jsx("span",{className:"on-ico",children:St?s.jsx(Bo,{size:16}):_e?s.jsx(Oo,{size:16}):s.jsx(Un,{size:16})}),s.jsxs("span",{className:"on-body",children:[s.jsx("span",{className:"on-lead",children:be.lead}),s.jsx("span",{className:"on-msg",children:Me.message})]})]}),s.jsxs(xs,{children:[s.jsx("div",{className:"mf-left",children:s.jsxs(nn,{type:"button",$variant:"ghost",$copied:ut==="report",onClick:()=>Gn("report",Me.message),title:"Copiar saída completa da tarefa",children:[ut==="report"?s.jsx(Un,{size:13}):s.jsx(ks,{size:13}),s.jsx("span",{children:ut==="report"?"Copiado":"Copiar resultado"})]})}),s.jsxs("div",{className:"mf-right",children:[T.taskRef&&!_e&&s.jsxs(nn,{type:"button",onClick:()=>dr(T.taskRef,T.paramsRef||{}),children:[s.jsx(fl,{size:13}),s.jsx("span",{children:"Executar novamente"})]}),s.jsx(nn,{type:"button",$variant:"primary",onClick:hn,children:"Fechar"})]})]})]})})})(),Dt&&s.jsx(mi,{onClick:()=>yt(!1),children:s.jsxs(gi,{onClick:L=>L.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Confirmar remoção de equipamento",children:[s.jsxs(xi,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(yi,{$tone:"danger",children:s.jsx(pl,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:"Remover equipamento do painel"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:"Ação permanente"}),s.jsx("span",{children:"·"}),s.jsx("span",{children:"Registrada na auditoria"})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(so,{type:"button",onClick:()=>yt(!1),"aria-label":"Fechar",children:s.jsx(Mo,{size:15})})})]}),s.jsxs(fu,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:de(J.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Endereço IP"}),s.jsx("span",{className:"ts-v",children:J.ip_address||"0.0.0.0"})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Setor"}),s.jsx("span",{className:"ts-v",children:de(J.sector_name||"N/D")})]})]}),s.jsx(gs,{$tone:"danger",children:"Esta ação remove permanentemente o cadastro, o histórico de telemetria e as mensagens desta estação do painel."}),s.jsxs(xs,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Esc para cancelar"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(nn,{type:"button",onClick:()=>yt(!1),children:"Cancelar"}),s.jsx(nn,{type:"button",$variant:"danger",onClick:async()=>{yt(!1),W&&await W(J.id)},children:"Confirmar remoção"})]})]})]})}),j.open&&s.jsx(mi,{onClick:()=>!j.busy&&!j.ending&&he(L=>({...L,open:!1})),children:s.jsxs(gi,{onClick:L=>L.stopPropagation(),role:"dialog","aria-modal":"true","aria-label":"Acesso remoto desassistido","data-remote-session-modal":"true",children:[s.jsxs(xi,{children:[s.jsxs("div",{className:"mh-left",children:[s.jsx(yi,{$tone:"brand",children:s.jsx(Fa,{size:18})}),s.jsxs("div",{className:"mh-copy",children:[s.jsx("h3",{children:j.step==="ACTIVE"?"Sessão remota iniciada (Auditada)":"Iniciar acesso remoto (1 clique)"}),s.jsxs("div",{className:"m-sub",children:[s.jsx("span",{children:de(J.hostname)}),s.jsx("span",{children:"·"}),s.jsxs("span",{className:"m-mono",children:["ID ",Ua(((xo=j.connection)==null?void 0:xo.rustdesk_id)||(N==null?void 0:N.rustdesk_id))]})]})]})]}),s.jsx("div",{className:"mh-right",children:s.jsx(so,{type:"button",onClick:()=>he(L=>({...L,open:!1})),"aria-label":"Fechar",children:s.jsx(Mo,{size:15})})})]}),j.error&&s.jsx(gs,{$tone:"danger",children:j.error}),j.step==="CONFIRM"?s.jsxs("form",{onSubmit:an,style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsxs(fu,{children:[s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Estação"}),s.jsx("span",{className:"ts-v",children:de(J.hostname)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"RustDesk ID"}),s.jsx("span",{className:"ts-v",children:Ua(N==null?void 0:N.rustdesk_id)})]}),s.jsxs("div",{className:"ts-cell",children:[s.jsx("span",{className:"ts-k",children:"Servidor"}),s.jsx("span",{className:"ts-v",children:(N==null?void 0:N.server_host)||"Self-Hosted"})]})]}),s.jsxs(ky,{children:[s.jsx("label",{htmlFor:"remote-session-reason",children:"Motivo ou nº do chamado (opcional — registrado na auditoria)"}),s.jsx("input",{id:"remote-session-reason",type:"text",maxLength:255,placeholder:"Ex.: Chamado #4412 — Configuração de impressora na recepção",value:j.reason,onChange:L=>he(re=>({...re,reason:L.target.value}))})]}),s.jsx(gs,{$tone:"brand",children:"Conexão direta sem pedir código ao usuário. Por transparência LGPD, um aviso discreto será exibido na bandeja da estação informando o suporte da TI."}),s.jsxs(xs,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Cofre AES-256-GCM · Rotação automática pós-sessão"})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(nn,{type:"button",disabled:j.busy,onClick:()=>he(L=>({...L,open:!1})),children:"Cancelar"}),s.jsx(nn,{type:"submit",$variant:"primary",disabled:j.busy,"data-remote-confirm-connect":"true",children:j.busy?"Abrindo sessão...":"Conectar agora"})]})]})]}):s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[s.jsx(gs,{$tone:"ok",children:"Sessão auditada registrada e aviso LGPD enviado à estação. Clique abaixo para abrir o RustDesk diretamente (ou copie a senha individual se abrir manualmente)."}),s.jsxs(Ey,{children:[s.jsxs("a",{className:"ra-launch-primary",href:(($e=j.connection)==null?void 0:$e.launch_uri)||"#","data-remote-launch-uri":((gn=j.connection)==null?void 0:gn.launch_uri)||"",children:[s.jsx(Fa,{size:14}),s.jsx("span",{children:"Abrir 1 clique (pulso-remote://)"})]}),s.jsx("a",{className:"ra-launch-secondary",href:((Fr=j.connection)==null?void 0:Fr.fallback_uri)||"#",children:s.jsx("span",{children:"Abrir rustdesk://"})})]}),s.jsxs(Ny,{children:[s.jsxs("div",{className:"rc-row",children:[s.jsxs("div",{children:[s.jsx("div",{className:"rc-k",children:"ID da estação"}),s.jsx("div",{className:"rc-v",children:Ua((Nr=j.connection)==null?void 0:Nr.rustdesk_id)})]}),s.jsxs("div",{children:[s.jsx("div",{className:"rc-k",children:"Servidor institucional"}),s.jsx("div",{className:"rc-v",children:((Je=j.connection)==null?void 0:Je.server_host)||"—"})]})]}),s.jsxs("div",{className:"rc-row",style:{paddingTop:8,borderTop:"1px solid rgba(30,36,32,0.08)"},children:[s.jsxs("div",{children:[s.jsxs("div",{className:"rc-k",children:[s.jsx(P1,{size:11,style:{verticalAlign:"-1px",marginRight:4}}),"Senha individual da estação (uso único — rotaciona ao encerrar)"]}),s.jsx("div",{className:"rc-v","data-remote-session-password":"true",children:j.showPassword?((An=j.connection)==null?void 0:An.session_password)||"—":"••••••••••••••••••••"})]}),s.jsxs("div",{className:"rc-btns",children:[s.jsxs(nn,{type:"button",onClick:()=>he(L=>({...L,showPassword:!L.showPassword})),children:[j.showPassword?s.jsx(Nm,{size:13}):s.jsx(km,{size:13}),s.jsx("span",{children:j.showPassword?"Ocultar":"Mostrar"})]}),s.jsxs(nn,{type:"button",$copied:j.copiedPass,onClick:()=>{var L,re;(L=j.connection)!=null&&L.session_password&&((re=navigator.clipboard)==null||re.writeText(j.connection.session_password).catch(()=>{}),he(be=>({...be,copiedPass:!0})),setTimeout(()=>he(be=>({...be,copiedPass:!1})),1800))},children:[j.copiedPass?s.jsx(Un,{size:13}):s.jsx(ks,{size:13}),s.jsx("span",{children:j.copiedPass?"Copiada":"Copiar senha"})]})]})]})]}),s.jsxs(xs,{children:[s.jsx("div",{className:"mf-left",children:s.jsx("span",{style:{fontSize:"0.71rem",color:ce.colors.textMuted},children:"Encerre ao finalizar para rotacionar a senha."})}),s.jsxs("div",{className:"mf-right",children:[s.jsx(nn,{type:"button",disabled:j.ending,onClick:()=>he(L=>({...L,open:!1})),children:"Manter aberta"}),s.jsxs(nn,{type:"button",$variant:"danger",disabled:j.ending,"data-remote-end-session":"true",onClick:()=>{var L;return Ut((L=j.session)==null?void 0:L.session_uuid)},children:[s.jsx(zo,{size:13}),s.jsx("span",{children:j.ending?"Encerrando...":"Encerrar e rotacionar"})]})]})]})]})]})})]})}const hh={PRINTER:{label:"Impressora",short:"Impressora",color:"#2D6A4F"},SWITCH:{label:"Switch",short:"Switch",color:"#1D4ED8"},ROUTER:{label:"Roteador",short:"Roteador",color:"#0F766E"},ACCESS_POINT:{label:"Access Point",short:"Wi-Fi AP",color:"#6D28D9"},UPS:{label:"Nobreak (UPS)",short:"Nobreak",color:"#B45309"},OTHER:{label:"Ativo de Rede",short:"Outro",color:"#475569"}},mh={ONLINE:{label:"Online",bg:"rgba(31, 122, 84, 0.12)",fg:"#166534",dot:"#1F7A54"},WARNING:{label:"Atenção",bg:"rgba(217, 119, 6, 0.14)",fg:"#92400E",dot:"#D97706"},CRITICAL:{label:"Crítico",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},OFFLINE:{label:"Offline",bg:"rgba(200, 30, 30, 0.12)",fg:"#991B1B",dot:"#C81E1E"},UNKNOWN:{label:"Aguardando",bg:"rgba(100, 116, 139, 0.12)",fg:"#475569",dot:"#64748B"}},gh={black:"#1F2937",cyan:"#0284C7",magenta:"#BE185D",yellow:"#CA8A04",drum:"#64748B"};function qy(e,r=15){switch(e){case"PRINTER":return s.jsx(po,{size:r});case"SWITCH":return s.jsx(ld,{size:r});case"ROUTER":case"ACCESS_POINT":return s.jsx(Em,{size:r});case"UPS":return s.jsx(zo,{size:r});default:return s.jsx(id,{size:r})}}function Yy(e){if(e==null||Number.isNaN(Number(e)))return"—";const r=Math.max(0,Math.floor(Number(e))),a=Math.floor(r/86400),l=Math.floor(r%86400/3600),d=Math.floor(r%3600/60);return a>0?`${a}d ${l}h`:l>0?`${l}h ${d}m`:`${d}m`}const Ky=C.div`
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(15, 23, 42, 0.28);
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
`,Qy=C.aside`
  width: min(470px, 96vw);
  height: 100vh;
  background: ${({theme:e})=>e.colors.bgSurface};
  border-left: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  box-shadow: -8px 0 28px rgba(15, 23, 42, 0.14);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: ${({theme:e})=>e.colors.textPrimary};
`,Xy=C.div`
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
`,Jy=C.button`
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
`,Zy=C.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,xh=C.span`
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
`,eb=C.button`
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
`,tb=C.div`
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
`,Ao=C.section`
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
`,yh=C.div`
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
`,nb=C.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
  gap: 6px;
`,rb=C.div`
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
`,ob=C.div`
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
`,sb=C.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,ao=C.button`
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
`,Va=C.div`
  flex-shrink: 0;
  padding: 9px 11px;
  border-radius: 6px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.1)":e==="danger"?"rgba(200, 30, 30, 0.09)":"rgba(217, 119, 6, 0.11)"};
  color: ${({$tone:e})=>e==="ok"?"#166534":e==="danger"?"#991B1B":"#92400E"};
  border: 1px solid
    ${({$tone:e})=>e==="ok"?"rgba(31, 122, 84, 0.25)":e==="danger"?"rgba(200, 30, 30, 0.25)":"rgba(217, 119, 6, 0.28)"};
`,ib=C.div`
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
`,bh=C.div`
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
`;function ab({token:e,deviceId:r,currentUser:a,syncNonce:l=0,onClose:d,onEditDevice:f,onDeletedDevice:h,onUpdatedDevice:x,onOpenUnitInMap:y,onOpenProbeMachine:O}){const[z,D]=k.useState(null),[H,te]=k.useState(!0),[ee,K]=k.useState(!1),[B,W]=k.useState(!1),[E,I]=k.useState(null),oe=(a==null?void 0:a.role)==="TECH_N1"||(a==null?void 0:a.role)==="ADMIN_N2",V=(a==null?void 0:a.role)==="ADMIN_N2",se=k.useCallback(async()=>{if(!(!e||!r))try{const _=await Le.getNetworkDeviceDetail(e,r);D(_)}catch(_){I({tone:"danger",text:_.message||"Falha ao carregar ativo de rede."})}finally{te(!1)}},[e,r]);if(k.useEffect(()=>{te(!0),I(null),se()},[se,l]),!r)return null;const N=(z==null?void 0:z.device)||null,ue=(z==null?void 0:z.snapshots)||[],j=(z==null?void 0:z.alerts)||[],he=(z==null?void 0:z.unit_probe)||null,X=(N==null?void 0:N.metrics)||{},Ne=hh[N==null?void 0:N.device_type]||hh.OTHER,ie=N!=null&&N.maintenance_mode?{label:"Em manutenção",bg:"rgba(100, 116, 139, 0.14)",fg:"#334155",dot:"#64748B"}:mh[N==null?void 0:N.health_status]||mh.UNKNOWN,Oe=()=>{var _;N!=null&&N.ip_address&&((_=navigator.clipboard)==null||_.writeText(N.ip_address).catch(()=>{}),W(!0),setTimeout(()=>W(!1),1800))},Pe=async()=>{var _;if(!(!N||ee)){K(!0),I(null);try{const b=await Le.probeNetworkDeviceNow(e,N.id);I({tone:"ok",text:`Sondagem imediata enviada para a sonda ${((_=b.probe_machine)==null?void 0:_.hostname)||"da unidade"}. Os dados atualizam em alguns segundos.`})}catch(b){I({tone:"danger",text:b.message})}finally{K(!1)}}},Ue=async()=>{if(!(!N||ee)){K(!0),I(null);try{const _=!N.maintenance_mode,b=await Le.updateNetworkDevice(e,N.id,{maintenance_mode:_});I({tone:"ok",text:_?"Modo manutenção ativado — alertas deste ativo foram silenciados.":"Modo manutenção desativado — monitoramento normal retomado."}),x==null||x(b.device),await se()}catch(_){I({tone:"danger",text:_.message})}finally{K(!1)}}},Ee=async _=>{try{await Le.acknowledgeNetworkAlert(e,_),await se()}catch(b){I({tone:"danger",text:b.message})}},$=async()=>{if(!(!N||!V||ee)&&window.confirm(`Remover "${N.name}" (${N.ip_address}) do monitoramento?`)){K(!0);try{await Le.deleteNetworkDevice(e,N.id),h==null||h(N.id),d==null||d()}catch(_){I({tone:"danger",text:_.message}),K(!1)}}},T=Math.max(20,...ue.map(_=>_.latency_ms!==null&&_.latency_ms!==void 0?Number(_.latency_ms):0));return s.jsx(Ky,{onClick:d,"data-network-drawer":"true",children:s.jsxs(Qy,{onClick:_=>_.stopPropagation(),children:[s.jsxs(Xy,{children:[s.jsxs("div",{className:"title-wrap",children:[s.jsxs("span",{className:"eyebrow",children:[qy(N==null?void 0:N.device_type,13),Ne.label,N!=null&&N.unit_name?` · ${N.unit_name}`:""]}),s.jsx("h2",{children:(N==null?void 0:N.name)||(H?"Carregando ativo...":"Ativo de Rede")}),N&&s.jsxs("div",{className:"sub-meta",children:[s.jsxs(xh,{$bg:ie.bg,$fg:ie.fg,$dot:ie.dot,children:[s.jsx("span",{className:"dot"}),ie.label]}),s.jsxs(eb,{type:"button",onClick:Oe,title:"Copiar endereço IP",children:[N.ip_address,B?s.jsx(Un,{size:12}):s.jsx(ks,{size:12})]}),N.sector_name&&s.jsx("span",{children:N.sector_name})]})]}),s.jsx(Jy,{type:"button",onClick:d,"aria-label":"Fechar painel do ativo",children:s.jsx(Mo,{size:16})})]}),s.jsxs(Zy,{children:[H&&!N&&s.jsx(Va,{$tone:"ok",children:"Carregando telemetria do ativo de rede..."}),E&&s.jsx(Va,{$tone:E.tone,children:E.text}),N&&s.jsxs(s.Fragment,{children:[N.status_reason&&N.health_status!=="ONLINE"&&s.jsxs(Va,{$tone:N.health_status==="OFFLINE"||N.health_status==="CRITICAL"?"danger":"warn",children:[s.jsx("strong",{children:"Diagnóstico:"})," ",N.status_reason]}),s.jsxs(tb,{children:[s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"Latência"}),s.jsx("span",{className:"val",children:N.latency_ms!==null&&N.latency_ms!==void 0?`${N.latency_ms} ms`:"—"})]}),s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"Perda"}),s.jsx("span",{className:"val",children:N.packet_loss_pct!==null&&N.packet_loss_pct!==void 0?`${N.packet_loss_pct}%`:"—"})]}),s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"Uptime"}),s.jsx("span",{className:"val",children:Yy(N.uptime_seconds)})]}),s.jsxs("div",{className:"cell",children:[s.jsx("span",{className:"lbl",children:"SNMP"}),s.jsx("span",{className:"val",children:X.snmp_ok?"Ativo":X.ipp_ok?"IPP":"ICMP/TCP"})]})]}),s.jsxs(Ao,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(ad,{size:14})," Ações operacionais"]}),(he==null?void 0:he.elected_machine)&&s.jsxs("span",{className:"sec-sub",children:["Sonda: ",s.jsx("strong",{children:he.elected_machine.hostname}),he.failover_active?" (failover)":""]})]}),s.jsxs(sb,{children:[oe&&s.jsxs(ao,{type:"button",$variant:"primary",onClick:Pe,disabled:ee,children:[s.jsx(fl,{size:14})," Testar agora"]}),(he==null?void 0:he.elected_machine)&&O&&s.jsxs(ao,{type:"button",onClick:()=>O(he.elected_machine.id),title:"Abrir estação sonda da mesma LAN (para acessar a interface web via RustDesk)",children:[s.jsx(ll,{size:14}),he.elected_machine.rustdesk_ready?"Acessar via Sonda (RustDesk)":"Abrir PC Sonda"]}),N.management_url&&s.jsx(ao,{type:"button",onClick:()=>window.open(N.management_url,"_blank","noopener,noreferrer"),children:"Abrir interface web"}),N.sector_id&&y&&s.jsxs(ao,{type:"button",onClick:()=>{y(N.unit_id,N.id),d==null||d()},children:[s.jsx(hl,{size:14})," Ver no Mapa 3D"]}),oe&&s.jsx(ao,{type:"button",onClick:Ue,disabled:ee,children:N.maintenance_mode?"Sair de manutenção":"Modo manutenção"}),oe&&f&&s.jsxs(ao,{type:"button",onClick:()=>f(N),children:[s.jsx(Fu,{size:14})," Editar"]}),V&&s.jsxs(ao,{type:"button",$variant:"danger",onClick:$,disabled:ee,children:[s.jsx(pl,{size:14})," Excluir"]})]})]}),N.device_type==="PRINTER"&&s.jsxs(Ao,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(po,{size:14})," Suprimentos & Impressão"]}),X.page_count!==null&&X.page_count!==void 0&&s.jsxs("span",{className:"sec-sub",children:[s.jsx("strong",{children:Number(X.page_count).toLocaleString("pt-BR")})," páginas"]})]}),Array.isArray(X.printer_errors)&&X.printer_errors.length>0&&s.jsxs(Va,{$tone:"danger",children:[s.jsx(Bo,{size:13,style:{verticalAlign:"middle",marginRight:5}}),s.jsx("strong",{children:"Alertas de hardware:"})," ",X.printer_errors.join(" · ")]}),Array.isArray(X.toners)&&X.toners.length>0?X.toners.map((_,b)=>{const P=_.level_pct,me=P!==null&&P<=Number(N.toner_crit_pct??5),ae=P!==null&&!me&&P<=Number(N.toner_warn_pct??15);return s.jsxs(yh,{$color:gh[_.color]||gh.black,$warn:ae,$crit:me,children:[s.jsxs("div",{className:"t-top",children:[s.jsx("span",{className:"t-name",children:_.name}),s.jsx("span",{className:"t-pct",children:P!==null?`${P}%`:"OK"})]}),s.jsx("div",{className:"t-bar",children:s.jsx("div",{className:"t-fill",style:{width:`${P!==null?P:100}%`}})})]},`${_.name}-${b}`)}):s.jsx("span",{className:"sec-sub",children:X.snmp_ok?"Esta impressora respondeu ao SNMP, mas não expôs a tabela de suprimentos Printer-MIB.":'Ative SNMP v2c (community "public") na interface web da impressora para ler nível de toner e páginas.'})]}),(N.device_type==="SWITCH"||N.device_type==="ROUTER"||N.device_type==="ACCESS_POINT")&&s.jsxs(Ao,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(ld,{size:14})," Interfaces & Portas"]}),X.ports_total?s.jsxs("span",{className:"sec-sub",children:[s.jsx("strong",{children:X.ports_up??0})," / ",X.ports_total," UP"]}):null]}),Array.isArray(X.ports)&&X.ports.length>0?s.jsx(nb,{children:X.ports.map(_=>s.jsxs(rb,{$up:_.status==="UP",title:`${_.name} — ${_.status}${_.speed_mbps?` (${_.speed_mbps} Mbps)`:""}`,children:[s.jsxs("div",{className:"p-top",children:[s.jsxs("span",{children:["#",_.index]}),s.jsx("span",{className:"p-dot"})]}),s.jsx("span",{className:"p-name",children:_.name}),s.jsx("span",{className:"p-spd",children:_.status==="UP"?_.speed_mbps>=1e3?`${(_.speed_mbps/1e3).toFixed(0)} Gbps`:_.speed_mbps?`${_.speed_mbps} Mbps`:"UP":"DOWN"})]},`${_.index}-${_.name}`))}):s.jsx("span",{className:"sec-sub",children:X.snmp_ok?"Sem tabela IF-MIB retornada.":"Habilite SNMP v2c no equipamento para visualizar o mapa de portas UP/DOWN."})]}),N.device_type==="UPS"&&s.jsxs(Ao,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(zo,{size:14})," Energia & Bateria (UPS-MIB)"]}),s.jsxs(xh,{$bg:X.on_battery?"rgba(200,30,30,0.12)":"rgba(31,122,84,0.12)",$fg:X.on_battery?"#991B1B":"#166534",$dot:X.on_battery?"#C81E1E":"#1F7A54",children:[s.jsx("span",{className:"dot"}),X.on_battery?"Em bateria":"Rede elétrica"]})]}),s.jsxs(yh,{$color:X.battery_pct!==null&&X.battery_pct<=25?"#C81E1E":"#1F7A54",$crit:X.battery_pct!==null&&X.battery_pct<=25,children:[s.jsxs("div",{className:"t-top",children:[s.jsx("span",{className:"t-name",children:"Carga da bateria"}),s.jsx("span",{className:"t-pct",children:X.battery_pct!==null&&X.battery_pct!==void 0?`${X.battery_pct}%`:"—"})]}),s.jsx("div",{className:"t-bar",children:s.jsx("div",{className:"t-fill",style:{width:`${X.battery_pct??0}%`}})})]}),s.jsxs(bh,{children:[s.jsx("span",{className:"k",children:"Tensão entrada"}),s.jsx("span",{className:"v mono",children:X.input_voltage!==null&&X.input_voltage!==void 0?`${X.input_voltage} V`:"—"}),s.jsx("span",{className:"k",children:"Carga saída"}),s.jsx("span",{className:"v mono",children:X.output_load_pct!==null&&X.output_load_pct!==void 0?`${X.output_load_pct}%`:"—"})]})]}),ue.length>0&&s.jsxs(Ao,{children:[s.jsxs("div",{className:"sec-head",children:[s.jsxs("span",{className:"sec-title",children:[s.jsx(Oo,{size:14})," Últimas ",ue.length," sondagens"]}),s.jsx("span",{className:"sec-sub",children:"Disponibilidade e latência"})]}),s.jsx(ob,{children:ue.map((_,b)=>{const P=_.health_status==="OFFLINE"||_.health_status==="CRITICAL",me=_.health_status==="WARNING",ae=P?100:Math.max(18,Math.min(100,Math.round((_.latency_ms||3)/T*100))),ye=P?"#C81E1E":me?"#D97706":"#1F7A54";return s.jsx("div",{className:"bar",style:{height:`${ae}%`,background:ye},title:`${_.health_status} · ${_.latency_ms!==null?`${_.latency_ms}ms`:"sem resposta"}`},_.id||b)})})]}),j.length>0&&s.jsxs(Ao,{children:[s.jsx("div",{className:"sec-head",children:s.jsxs("span",{className:"sec-title",children:[s.jsx(Bo,{size:14})," Histórico de alertas (",j.length,")"]})}),j.slice(0,6).map(_=>s.jsxs(ib,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"a-msg",children:_.message}),s.jsxs("div",{className:"a-meta",children:[_.status," · ",_.alert_type,_.acknowledged_by?` · Reconhecido por ${_.acknowledged_by}`:""]})]}),_.status==="OPEN"&&oe&&s.jsxs(ao,{type:"button",onClick:()=>Ee(_.id),children:[s.jsx(L1,{size:13})," Reconhecer"]})]},_.id))]}),s.jsxs(Ao,{children:[s.jsx("div",{className:"sec-head",children:s.jsx("span",{className:"sec-title",children:"Identidade e configuração"})}),s.jsxs(bh,{children:[s.jsx("span",{className:"k",children:"Fabricante"}),s.jsx("span",{className:"v",children:N.vendor||"—"}),s.jsx("span",{className:"k",children:"Modelo"}),s.jsx("span",{className:"v",children:N.model||"—"}),s.jsx("span",{className:"k",children:"MAC Address"}),s.jsx("span",{className:"v mono",children:N.mac_address||"—"}),s.jsx("span",{className:"k",children:"Portas abertas"}),s.jsx("span",{className:"v mono",children:Array.isArray(X.open_ports)&&X.open_ports.length>0?X.open_ports.join(", "):"—"}),s.jsx("span",{className:"k",children:"sysDescr"}),s.jsx("span",{className:"v",children:N.sys_descr||"—"}),s.jsx("span",{className:"k",children:"Intervalo"}),s.jsxs("span",{className:"v mono",children:[N.poll_interval_sec,"s"]}),s.jsx("span",{className:"k",children:"Última sonda"}),s.jsx("span",{className:"v",children:N.last_checked_at?`${new Date(N.last_checked_at).toLocaleString("pt-BR")} (${N.last_probe_hostname||"sonda"})`:"Aguardando 1ª leitura"})]})]})]})]})]})})}const vh=86400,lb=180,cb=[{id:"ALL",label:"Todos"},{id:"ONLINE",label:"Online"},{id:"WARNING",label:"Atenção"},{id:"CRITICAL",label:"Crítico"},{id:"OFFLINE",label:"Offline"},{id:"OFFLINE_24H",label:"Offline >24h"},{id:"IDLE",label:"Ociosos"},{id:"MESSAGES",label:"Mensagens"}],mt={NORMAL:{key:"NORMAL",accent:"#2D6A4F",beacon:"#2D6A4F",text:"#1B4332",bg:"rgba(255, 255, 255, 0.88)",pillBg:"rgba(45, 106, 79, 0.10)",border:"rgba(30, 36, 32, 0.13)",emissive:1.35},WARNING:{key:"WARNING",accent:"#B45309",beacon:"#D97706",text:"#92400E",bg:"rgba(255, 252, 245, 0.96)",pillBg:"rgba(180, 83, 9, 0.11)",border:"rgba(180, 83, 9, 0.36)",emissive:1.85},CRITICAL:{key:"CRITICAL",accent:"#C81E1E",beacon:"#DC2626",text:"#991B1B",bg:"rgba(255, 250, 250, 0.97)",pillBg:"rgba(200, 30, 30, 0.11)",border:"rgba(200, 30, 30, 0.42)",emissive:2.3},OFFLINE:{key:"OFFLINE",accent:"#64748B",beacon:"#475569",text:"#475569",bg:"rgba(248, 250, 252, 0.91)",pillBg:"rgba(100, 116, 139, 0.11)",border:"rgba(100, 116, 139, 0.28)",emissive:0},OFFLINE_24H:{key:"OFFLINE_24H",accent:"#C2410C",beacon:"#EA580C",text:"#9A3412",bg:"rgba(255, 248, 241, 0.97)",pillBg:"rgba(234, 88, 12, 0.13)",border:"rgba(234, 88, 12, 0.48)",emissive:0}},Dv="#2563EB",Ci="#0F766E",Bv="#475569";function hu(e){const r=Math.max(0,Math.floor(Number(e||0)));if(r<60)return"<1M";const a=Math.floor(r/60);if(a<60)return`${a}M`;const l=Math.floor(a/60);return l<48?`${l}H`:`${Math.floor(l/24)}D`}function Hv(e,r=14){const a=String(e||"ESTAÇÃO").trim();if(a.length<=r)return a;const l=a.match(/([-_]?\d{1,3})$/);if(l&&l[1].length<=4){const d=l[1],f=Math.max(5,r-d.length-1);return`${a.slice(0,f)}…${d}`}return`${a.slice(0,r-1)}…`}function _m(e,r=Date.now()){const a=["NORMAL","WARNING","CRITICAL","OFFLINE"].includes(e==null?void 0:e.health_status)?e.health_status:"NORMAL",l=a==="OFFLINE",d=e!=null&&e.last_seen_at?Date.parse(e.last_seen_at):NaN,f=Number.isFinite(d),h=l&&f?Math.max(0,Math.floor((r-d)/1e3)):null,x=!!(l&&f&&h>=vh),y=Zu(e==null?void 0:e.agent_version,"2.3.0"),O=e==null?void 0:e.idle_seconds,z=!l&&!y&&O!==null&&O!==void 0&&Number.isFinite(Number(O)),D=z?Math.max(0,Math.floor(Number(O))):null,H=!!(z&&D>=lb),te=!!(z&&D>=vh),ee=Math.max(0,Math.floor(Number((e==null?void 0:e.pending_messages_count)||0))),K=x?"OFFLINE_24H":a,B=mt[K]||mt.NORMAL;let W="ONLINE",E="ONLINE";if(a==="CRITICAL")W="CRÍTICO",E="CRÍTICO";else if(a==="WARNING")W="ATENÇÃO",E="ATENÇÃO";else if(l)if(f){const oe=hu(h);W=`OFFLINE · ${oe}`,E=x?`OFF · ${oe}`:`OFFLINE · ${oe}`}else W="OFFLINE",E="OFFLINE";else H&&(W="ONLINE · OCIOSO",E="OCIOSO");let I=15;return a==="CRITICAL"?I=90:x?I=72:a==="WARNING"?I=58:l?I=34:H&&(I=24),ee>0&&(I+=50+Math.min(20,ee*4)),{rawHealth:a,visualKey:K,visual:B,isOnline:!l,isOffline:l,isOffline24h:x,hasValidLastSeen:f,offlineSeconds:h,offlineDurationShort:l&&f?hu(h):null,hasReliableIdle:z,idleSeconds:D,idleDurationShort:z&&D>=60?hu(D):null,isOnlineIdle:H,isIdle24h:te,pendingMessages:ee,statusLabel:W,compactStatusLabel:E,priority:I}}function ub(e,r="ALL",a=Date.now()){if(!r||r==="ALL")return!0;const l=_m(e,a);switch(r){case"ONLINE":return l.isOnline;case"WARNING":return l.rawHealth==="WARNING";case"CRITICAL":return l.rawHealth==="CRITICAL";case"OFFLINE":return l.isOffline;case"OFFLINE_24H":return l.isOffline24h;case"IDLE":return l.isOnlineIdle;case"MESSAGES":return l.pendingMessages>0;default:return!0}}function db(e=[],r=Date.now()){const a={total:0,online:0,normal:0,warning:0,critical:0,offline:0,offline24h:0,idle:0,supportsIdleCount:0,withMessages:0,totalPendingMessages:0};for(const l of e){const d=_m(l,r);a.total+=1,d.isOnline&&(a.online+=1),d.rawHealth==="NORMAL"?a.normal+=1:d.rawHealth==="WARNING"?a.warning+=1:d.rawHealth==="CRITICAL"?a.critical+=1:d.rawHealth==="OFFLINE"&&(a.offline+=1),d.isOffline24h&&(a.offline24h+=1),d.hasReliableIdle&&(a.supportsIdleCount+=1),d.isOnlineIdle&&(a.idle+=1),d.pendingMessages>0&&(a.withMessages+=1,a.totalPendingMessages+=d.pendingMessages)}return a}const Ns="__NO_NEIGHBORHOOD__",pb=["Ipojuca Centro","Nossa Senhora do Ó","Porto de Galinhas","Camela","Serrambi","Maracaípe","Rurópolis","Muro Alto","Cupe","Engenho Maranhão","Suape"],wh={USF:"USF",POLICLINICA:"Policlínica",CAPS:"CAPS",UPA:"UPA",HOSPITAL:"Hospital",CEO:"CEO",SEDE:"Sede"};function Fo(e){return de(String((e==null?void 0:e.neighborhood)||"").trim())}function Cs(e){return Fo(e)||Ns}function Wa(e){return e===Ns?"Sem bairro":e}function Sh(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const fb=Mi`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,hb=C.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  flex: 1;
`,mb=C.button`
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
    ${({$open:e,$hasFilter:r,theme:a})=>e?a.colors.brandPrimary:r?"rgba(45, 106, 79, 0.34)":a.colors.borderStrong};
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
    background: ${({$dotColor:e})=>e||mt.CRITICAL.accent};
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
`,gb=C.div`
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
`,jh=C.button`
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
`,xb=C.div`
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
  animation: ${fb} 200ms cubic-bezier(0.2, 0.8, 0.2, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,yb=C.div`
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
`,bb=C.button`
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
`,vb=C.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  max-height: 92px;
  overflow-y: auto;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
`,kh=C.button`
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
    background: ${mt.CRITICAL.accent};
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
`,wb=C.div`
  max-height: min(360px, 52vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`,Sb=C.div`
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
`,jb=C.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 40px;
  padding: 7px 12px;
  border: none;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({$highlighted:e,$selected:r,theme:a})=>r?"rgba(45, 106, 79, 0.08)":e?a.colors.bgSurfaceHover:a.colors.bgSurface};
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
    color: ${mt.CRITICAL.text};
  }

  .u-stat-off24 {
    color: ${mt.OFFLINE_24H.text};
  }

  .u-stat-msg {
    color: ${Ci};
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
`,kb=C.div`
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
`,Nb=C.div`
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
`;function Eb({units:e=[],selectedUnitId:r=null,neighborhoodFilter:a="ALL",onNeighborhoodFilterChange:l,onSelectUnit:d}){var Pe,Ue,Ee;const[f,h]=k.useState(!1),[x,y]=k.useState(""),[O,z]=k.useState(0),D=k.useRef(null),H=k.useRef(null),te=k.useMemo(()=>e.find($=>Number($.id)===Number(r))||e[0]||null,[e,r]),ee=k.useMemo(()=>{var T,_;const $=new Map;for(const b of e){const P=Cs(b),me=$.get(P)||{key:P,label:Wa(P),count:0,criticalCount:0,totalMachines:0};me.count+=1,me.criticalCount+=Number(((T=b.summary)==null?void 0:T.CRITICAL)||0),me.totalMachines+=Number(((_=b.summary)==null?void 0:_.total)||0),$.set(P,me)}return[...$.values()].sort((b,P)=>b.key===Ns?1:P.key===Ns?-1:b.label.localeCompare(P.label,"pt-BR"))},[e]),K=k.useMemo(()=>a==="ALL"?"ALL":ee.some($=>$.key===a)?a:"ALL",[a,ee]),B=k.useMemo(()=>K==="ALL"?e:e.filter($=>Cs($)===K),[e,K]),W=k.useMemo(()=>{const $=Sh(x.trim());return $?B.filter(T=>Sh(`${de(T.name)} ${T.code||""} ${Fo(T)} ${wh[T.unit_type]||T.unit_type||""}`).includes($)):B},[B,x]),E=k.useMemo(()=>{if(!(K==="ALL"&&!x.trim()&&ee.length>1))return[{key:"FLAT",label:null,items:W}];const T=new Map;for(const _ of W){const b=Cs(_);T.has(b)||T.set(b,{key:b,label:Wa(b),items:[]}),T.get(b).items.push(_)}return[...T.values()].sort((_,b)=>_.key===Ns?1:b.key===Ns?-1:_.label.localeCompare(b.label,"pt-BR"))},[W,K,x,ee.length]),I=k.useMemo(()=>E.flatMap($=>$.items),[E]);k.useEffect(()=>{if(!f)return;const $=T=>{D.current&&!D.current.contains(T.target)&&h(!1)};return document.addEventListener("mousedown",$),()=>document.removeEventListener("mousedown",$)},[f]),k.useEffect(()=>{const $=T=>{var _,b;if((T.ctrlKey||T.metaKey)&&T.key.toLowerCase()==="k"){const P=String(((_=document.activeElement)==null?void 0:_.tagName)||"").toLowerCase();if(!!((b=document.activeElement)!=null&&b.closest('[role="dialog"]'))&&(P==="input"||P==="textarea"||P==="select"))return;T.preventDefault(),h(ae=>!ae)}else T.key==="Escape"&&f&&h(!1)};return window.addEventListener("keydown",$),()=>window.removeEventListener("keydown",$)},[f]),k.useEffect(()=>{if(f){const $=I.findIndex(T=>Number(T.id)===Number(r));z($>=0?$:0),setTimeout(()=>{var T;return(T=H.current)==null?void 0:T.focus()},20)}else y("")},[f]),k.useEffect(()=>{z(0)},[K,x]);const oe=$=>{$&&(d&&d($.id),h(!1))},V=$=>{if(B.length<=1)return;const T=B.findIndex(b=>Number(b.id)===Number(r)),_=T<0?0:(T+$+B.length)%B.length;d&&d(B[_].id)},se=$=>{if($.key==="ArrowDown")$.preventDefault(),I.length>0&&z(T=>(T+1)%I.length);else if($.key==="ArrowUp")$.preventDefault(),I.length>0&&z(T=>(T-1+I.length)%I.length);else if($.key==="Enter"){$.preventDefault();const T=I[O];T&&oe(T)}else $.key==="Escape"&&($.preventDefault(),h(!1))},N=K!=="ALL"?Wa(K):Fo(te)||"Todas",ue=de((te==null?void 0:te.name)||"Selecionar unidade"),j=Number(((Pe=te==null?void 0:te.summary)==null?void 0:Pe.total)||0),he=Number(((Ue=te==null?void 0:te.summary)==null?void 0:Ue.CRITICAL)||0)>0,X=Number(((Ee=te==null?void 0:te.summary)==null?void 0:Ee.OFFLINE_24H)||0)>0,Ne=he?mt.CRITICAL.accent:X?mt.OFFLINE_24H.accent:null,ie=B.findIndex($=>Number($.id)===Number(r)),Oe=K==="ALL"?"todas as unidades":`bairro ${Wa(K)}`;return s.jsxs(hb,{ref:D,"data-unit-picker":"root",children:[s.jsxs(mb,{type:"button","data-unit-picker":"trigger",$open:f,$hasFilter:K!=="ALL",$dotColor:Ne,"aria-haspopup":"listbox","aria-expanded":f,title:`Unidade ativa: ${ue} · ${N} (${j} estações) — Clique ou pressione Ctrl+K para filtrar por bairro`,onClick:()=>h($=>!$),children:[s.jsxs("span",{className:"p-bairro",children:[s.jsx(hl,{size:12}),s.jsx("span",{children:N})]}),s.jsx("span",{className:"p-sep","aria-hidden":"true"}),s.jsx("span",{className:"p-unit",children:ue}),s.jsx("span",{className:"p-cnt",children:j}),Ne&&s.jsx("span",{className:"p-alert-dot","aria-hidden":"true"}),s.jsx("span",{className:"p-chev","aria-hidden":"true",children:s.jsx(al,{size:13})})]}),B.length>1&&s.jsxs(gb,{"aria-label":"Alternar rapidamente entre unidades",children:[s.jsx(jh,{type:"button","data-unit-picker":"prev",onClick:()=>V(-1),title:`Unidade anterior em ${Oe} (${ie>=0?`${ie+1}/${B.length}`:B.length})`,"aria-label":`Unidade anterior em ${Oe}`,children:s.jsx(sd,{size:13})}),s.jsx(jh,{type:"button","data-unit-picker":"next",onClick:()=>V(1),title:`Próxima unidade em ${Oe} (${ie>=0?`${ie+1}/${B.length}`:B.length})`,"aria-label":`Próxima unidade em ${Oe}`,children:s.jsx(Du,{size:13})})]}),f&&s.jsxs(xb,{role:"dialog","aria-label":"Selecionar unidade de saúde por bairro","data-unit-picker":"popover",children:[s.jsxs(yb,{children:[s.jsx("span",{className:"s-ico","aria-hidden":"true",children:s.jsx(jm,{size:14})}),s.jsx("input",{ref:H,type:"text","data-unit-picker":"search",placeholder:"Buscar unidade, sigla ou bairro...","aria-label":"Buscar unidade, sigla ou bairro",value:x,onChange:$=>y($.target.value),onKeyDown:se}),x&&s.jsx(bb,{type:"button",onClick:()=>y(""),title:"Limpar busca","aria-label":"Limpar busca",children:s.jsx(Mo,{size:13})})]}),s.jsxs(vb,{role:"tablist","aria-label":"Filtrar unidades por bairro",children:[s.jsxs(kh,{type:"button",role:"tab","aria-selected":K==="ALL","data-neighborhood-chip":"ALL",$active:K==="ALL",onClick:()=>l&&l("ALL"),children:[s.jsx("span",{children:"Todos"}),s.jsx("span",{className:"n-cnt",children:e.length})]}),ee.map($=>{const T=K===$.key;return s.jsxs(kh,{type:"button",role:"tab","aria-selected":T,"data-neighborhood-chip":$.key,$active:T,onClick:()=>l&&l(T?"ALL":$.key),title:`${$.label}: ${$.count} ${$.count===1?"unidade":"unidades"} (${$.totalMachines} PCs)`,children:[$.criticalCount>0&&s.jsx("span",{className:"n-dot","aria-hidden":"true"}),s.jsx("span",{children:$.label}),s.jsx("span",{className:"n-cnt",children:$.count})]},$.key)})]}),s.jsx(wb,{role:"listbox","aria-label":"Lista de unidades de saúde",children:I.length===0?s.jsxs(kb,{children:[s.jsx("span",{children:"Nenhuma unidade encontrada para esse filtro."}),s.jsx("button",{type:"button",onClick:()=>{y(""),l&&l("ALL")},children:"Mostrar todas as unidades"})]}):E.map($=>s.jsxs(Ot.Fragment,{children:[$.label&&s.jsxs(Sb,{children:[s.jsxs("span",{className:"g-left",children:[s.jsx(hl,{size:11}),s.jsx("span",{children:$.label})]}),s.jsxs("span",{className:"g-cnt",children:[$.items.length," ",$.items.length===1?"unidade":"unidades"]})]}),$.items.map(T=>{var Be,ut,vt,Et;const _=I.findIndex(Xt=>Number(Xt.id)===Number(T.id)),b=Number(T.id)===Number(r),P=_===O,me=de(T.name),ae=Fo(T),ye=wh[T.unit_type]||T.unit_type||"USF",pe=Number(((Be=T.summary)==null?void 0:Be.total)||0),ne=Number(((ut=T.summary)==null?void 0:ut.CRITICAL)||0),ge=Number(((vt=T.summary)==null?void 0:vt.OFFLINE_24H)||0),Ie=Number(((Et=T.summary)==null?void 0:Et.pending_messages)||0);return s.jsxs(jb,{type:"button",role:"option","aria-selected":b,"data-unit-option":T.id,$selected:b,$highlighted:P,onMouseEnter:()=>z(_),onClick:()=>oe(T),children:[s.jsxs("div",{className:"u-main",children:[s.jsx("div",{className:"u-title",children:s.jsx("span",{className:"u-name-txt",children:me})}),s.jsxs("div",{className:"u-sub",children:[s.jsx("span",{children:ye}),T.code&&s.jsxs("span",{children:["· ",T.code]}),!$.label&&ae&&s.jsxs("span",{children:["· ",ae]})]})]}),s.jsxs("div",{className:"u-right",children:[ne>0&&s.jsxs("span",{className:"u-stat u-stat-crit",title:`${ne} em estado crítico`,children:["● ",ne]}),ge>0&&s.jsxs("span",{className:"u-stat u-stat-off24",title:`${ge} offline há mais de 24h`,children:[s.jsx(Oo,{size:10}),ge]}),Ie>0&&s.jsxs("span",{className:"u-stat u-stat-msg",title:`${Ie} mensagem(ns) pendente(s)`,children:[s.jsx(Ei,{size:10}),Ie]}),s.jsxs("span",{className:"u-pcs",children:[pe," ",pe===1?"PC":"PCs"]}),s.jsx("span",{className:"u-check","aria-hidden":"true",children:b&&s.jsx(Un,{size:13,strokeWidth:2.4})})]})]},T.id)})]},$.key))}),s.jsxs(Nb,{children:[s.jsxs("span",{children:[I.length," de ",e.length," ",e.length===1?"unidade":"unidades"," · ",ee.length," ",ee.length===1?"bairro":"bairros"]}),s.jsx("span",{children:"↑↓ navegar · Enter abrir · Esc"})]})]})]})}const Cb=[{value:"USF",label:"USF — Unidade de Saúde da Família"},{value:"POLICLINICA",label:"Policlínica Municipal"},{value:"CAPS",label:"CAPS — Centro de Atenção Psicossocial"},{value:"UPA",label:"UPA — Unidade de Pronto Atendimento"},{value:"HOSPITAL",label:"Hospital Municipal"},{value:"CEO",label:"CEO — Centro de Especialidades"},{value:"SEDE",label:"Sede Administrativa / Central TI"}],mu=[{value:"LOBBY",group:"CORP",label:"Recepção Empresarial",desc:"Balcão corporativo, sofá lounge e TV"},{value:"OPEN",group:"CORP",label:"Escritório Corporativo",desc:"Ilhas de trabalho, vidro e multifuncional"},{value:"EXEC",group:"CORP",label:"Gabinete / Diretoria",desc:"Mesa executiva em L, lounge e credenza"},{value:"MEET",group:"CORP",label:"Sala de Reuniões",desc:'Mesa de conferência, TV 75" e café'},{value:"TI",group:"CORP",label:"Sala Técnica / TI",desc:"Rack de servidores 42U e piso técnico"},{value:"REC",group:"CLINIC",label:"Recepção Clínica",desc:"Balcão em L, longarina e triagem"},{value:"CONS",group:"CLINIC",label:"Consultório",desc:"Maca clínica, pia e biombo"},{value:"FARM",group:"CLINIC",label:"Farmácia / Vacina",desc:"Estantes médicas e câmara fria"},{value:"ADM",group:"CLINIC",label:"Admin / Enfermagem",desc:"Coordenação e apoio assistencial"}],_b=[{value:1,label:"1º Andar (Térreo)"},{value:2,label:"2º Andar"},{value:3,label:"3º Andar"}];function Nh(e,r="SETOR"){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9\s-]/g," ").trim().replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,16)||r}function Eh(e,r=""){const a=String((e==null?void 0:e.room_theme)||"").trim().toUpperCase();if(["REC","CONS","FARM","ADM","TI","LOBBY","OPEN","EXEC","MEET"].includes(a))return a;const l=`${(e==null?void 0:e.code)||""} ${(e==null?void 0:e.name)||""}`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();return l.includes("GABINET")||l.includes("DIRET")||l.includes("SECRET")?"EXEC":l.includes("REUNI")||l.includes("CONFER")||l.includes("AUDIT")?"MEET":l.includes("LOBBY")||l.includes("HALL")||l.includes("PROTOCOL")?"LOBBY":l.includes("TI")||l.includes("CPD")||(e==null?void 0:e.id)===8?"TI":String(r||"").toUpperCase()==="SEDE"?"OPEN":l.includes("REC")||l.includes("ACOLH")||(e==null?void 0:e.id)===1?"REC":l.includes("CONS")||l.includes("MED")||l.includes("PSI")||(e==null?void 0:e.id)===2?"CONS":l.includes("FAR")||l.includes("VAC")||l.includes("LAB")||(e==null?void 0:e.id)===3?"FARM":"ADM"}const $b=C.div`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(36, 41, 37, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
`,Ib=C.div`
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
`,Rb=C.div`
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
`,Ab=C.button`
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
`,Ch=C.div`
  display: flex;
  gap: 6px;
  padding: 10px 20px 0;
  background: #f8faf8;
  border-bottom: 1px solid #e4e8e3;
  flex-wrap: wrap;
`,ys=C.button`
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
`,Tb=C.form`
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
`,bs=C.div`
  display: grid;
  grid-template-columns: ${({$cols:e})=>e||"1fr"};
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,rn=C.div`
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
`,Pb=C.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,Mb=C.button`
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
`,gu=C.label`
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
`,zb=C.div`
  border: 1px solid #e4e8e3;
  border-radius: 7px;
  padding: 10px 12px;
  background: #f8faf8;
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Lb=C.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 0;
  color: #52796b;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
`,vi=C.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.75rem;
  line-height: 1.4;
  background: ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.08)":"rgba(217, 119, 6, 0.1)"};
  border: 1px solid
    ${({$tone:e})=>e==="danger"?"rgba(220, 38, 38, 0.35)":"rgba(217, 119, 6, 0.35)"};
  color: ${({$tone:e})=>e==="danger"?"#991B1B":"#92400E"};
`,Ob=C.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e4e8e3;
`,_h=C.button`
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
`;function Fb({isOpen:e,initialMode:r="CREATE_UNIT",units:a=[],activeUnit:l=null,targetSector:d=null,machines:f=[],onClose:h,onCreateUnit:x,onUpdateUnit:y,onDeleteUnit:O,onCreateSector:z,onUpdateSector:D,onDeleteSector:H,onApplyCorporateTemplate:te=null,onReorganizeUnitLayout:ee=null,defaultFloorLevel:K=1}){var at;const[B,W]=k.useState(r),[E,I]=k.useState(!1),[oe,V]=k.useState(""),[se,N]=k.useState(""),[ue,j]=k.useState(""),[he,X]=k.useState(!1),[Ne,ie]=k.useState("USF"),[Oe,Pe]=k.useState(""),[Ue,Ee]=k.useState(""),[$,T]=k.useState(!0),[_,b]=k.useState(""),P=k.useMemo(()=>{const G=new Set(pb);for(const De of a){const gt=Fo(De);gt&&G.add(gt)}return[...G].sort((De,gt)=>De.localeCompare(gt,"pt-BR"))},[a]),[me,ae]=k.useState(""),[ye,pe]=k.useState(""),[ne,ge]=k.useState(!1),[Ie,Be]=k.useState("CONS"),[ut,vt]=k.useState(1),[Et,Xt]=k.useState(!0),[Fe,it]=k.useState(!0),[on,Ft]=k.useState(!1),[Dt,yt]=k.useState(""),[wt,Ct]=k.useState(""),[sn,Jt]=k.useState("9"),[hn,dt]=k.useState("5"),[mn,an]=k.useState(""),Ut=k.useMemo(()=>a.filter(G=>Number(G.id)!==Number(l==null?void 0:l.id)),[a,l]),_t=k.useMemo(()=>((l==null?void 0:l.sectors)||[]).filter(G=>Number(G.id)!==Number(d==null?void 0:d.id)),[l,d]),Tt=k.useMemo(()=>d?f.filter(G=>Number(G.sector_id)===Number(d.id)).length:0,[f,d]),Xe=Number(((at=l==null?void 0:l.summary)==null?void 0:at.total)??f.length??0),Gn=l==null?void 0:l.id,J=d==null?void 0:d.id;if(k.useEffect(()=>{var G,De;e&&(W(r),V(""),I(!1),r==="CREATE_UNIT"?(N(""),j(""),X(!1),ie("USF"),Pe(""),Ee(""),T(!0)):r==="EDIT_UNIT"&&l?(N(de(l.name||"")),j(l.code||""),X(!0),ie(l.unit_type||"USF"),Pe(Fo(l)),Ee(de(l.address||""))):r==="DELETE_UNIT"?b((G=Ut[0])!=null&&G.id?String(Ut[0].id):""):r==="CREATE_SECTOR"?(ae(""),pe(""),ge(!1),Be((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),vt(Math.max(1,Number(K||1))),Xt(!0),it(!0),Ft(!1),yt(""),Ct(""),Jt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),dt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):r==="EDIT_SECTOR"&&d?(ae(de(d.name||"")),pe(d.code||""),ge(!0),Be(Eh(d,l==null?void 0:l.unit_type)),vt(Math.max(1,Number(d.floor_level||1))),Xt(!1),Ft(!1),yt(String(d.bounds_x??0)),Ct(String(d.bounds_z??0)),Jt(String(d.width_3d??9)),dt(String(d.depth_3d??5))):r==="DELETE_SECTOR"&&an((De=_t[0])!=null&&De.id?String(_t[0].id):""))},[e,r,Gn,J]),!e)return null;const kn=G=>{var De,gt;V(""),W(G),G==="CREATE_UNIT"?(N(""),j(""),X(!1),ie("USF"),Pe(""),Ee(""),T(!0)):G==="EDIT_UNIT"&&l?(N(de(l.name||"")),j(l.code||""),X(!0),ie(l.unit_type||"USF"),Pe(Fo(l)),Ee(de(l.address||""))):G==="DELETE_UNIT"?b((De=Ut[0])!=null&&De.id?String(Ut[0].id):""):G==="CREATE_SECTOR"?(ae(""),pe(""),ge(!1),Be((l==null?void 0:l.unit_type)==="SEDE"?"OPEN":"CONS"),vt(Math.max(1,Number(K||1))),Xt(!0),it(!0),Ft(!1),yt(""),Ct(""),Jt((l==null?void 0:l.unit_type)==="SEDE"?"10.5":"9"),dt((l==null?void 0:l.unit_type)==="SEDE"?"5.2":"5")):G==="EDIT_SECTOR"&&d?(ae(de(d.name||"")),pe(d.code||""),ge(!0),Be(Eh(d,l==null?void 0:l.unit_type)),vt(Math.max(1,Number(d.floor_level||1))),Xt(!1),Ft(!1),yt(String(d.bounds_x??0)),Ct(String(d.bounds_z??0)),Jt(String(d.width_3d??9)),dt(String(d.depth_3d??5))):G==="DELETE_SECTOR"&&an((gt=_t[0])!=null&&gt.id?String(_t[0].id):"")},qn=async G=>{G.preventDefault(),V(""),I(!0);try{B==="CREATE_UNIT"?await x({name:se,code:ue,unit_type:Ne,neighborhood:Oe,address:Ue,create_default_sectors:$,corporate_template:Ne==="SEDE"?$:!1}):B==="EDIT_UNIT"&&l?await y(l.id,{name:se,code:ue,unit_type:Ne,neighborhood:Oe,address:Ue}):B==="DELETE_UNIT"&&l?await O(l.id,{target_unit_id:_?Number(_):void 0}):B==="CREATE_SECTOR"&&l?await z(l.id,{name:me,code:ye,room_theme:Ie,floor_level:Number(ut||1),auto_size:Fe,...Fe?{}:{width_3d:Number(sn||9),depth_3d:Number(hn||5)},...Et?{}:{bounds_x:Dt===""?void 0:Number(Dt),bounds_z:wt===""?void 0:Number(wt)}}):B==="EDIT_SECTOR"&&d?await D(d.id,{name:me,code:ye,room_theme:Ie,floor_level:Number(ut||1),width_3d:Number(sn||9),depth_3d:Number(hn||5),bounds_x:Dt===""?void 0:Number(Dt),bounds_z:wt===""?void 0:Number(wt)}):B==="DELETE_SECTOR"&&d&&await H(d.id,{target_sector_id:mn?Number(mn):void 0}),h()}catch(De){V((De==null?void 0:De.message)||"Não foi possível concluir a operação.")}finally{I(!1)}},Nn=B==="EDIT_SECTOR"||B==="DELETE_SECTOR",Yn={CREATE_UNIT:"Cadastrar Nova Unidade de Saúde",EDIT_UNIT:`Editar Unidade — ${de((l==null?void 0:l.name)||"")}`,DELETE_UNIT:`Excluir Unidade — ${de((l==null?void 0:l.name)||"")}`,CREATE_SECTOR:`Novo Setor em ${de((l==null?void 0:l.name)||"Unidade")}`,EDIT_SECTOR:`Editar Setor — ${de((d==null?void 0:d.name)||"")}`,DELETE_SECTOR:`Excluir Setor — ${de((d==null?void 0:d.name)||"")}`}[B];return s.jsx($b,{onClick:()=>!E&&h(),children:s.jsxs(Ib,{onClick:G=>G.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsxs(Rb,{children:[s.jsxs("div",{children:[s.jsxs("div",{className:"m-kicker",children:["ESTRUTURA DA REDE // ",l?de(l.code):"RMM"]}),s.jsx("div",{className:"m-title",children:Yn})]}),s.jsx(Ab,{type:"button",onClick:()=>!E&&h(),title:"Fechar",children:"✕"})]}),Nn?s.jsxs(Ch,{children:[s.jsx(ys,{type:"button",$active:B==="EDIT_SECTOR",onClick:()=>kn("EDIT_SECTOR"),children:"Editar Setor"}),s.jsx(ys,{type:"button",$danger:!0,$active:B==="DELETE_SECTOR",onClick:()=>kn("DELETE_SECTOR"),children:"Excluir Setor"})]}):s.jsxs(Ch,{children:[s.jsx(ys,{type:"button",$active:B==="CREATE_UNIT",onClick:()=>kn("CREATE_UNIT"),children:"+ Nova Unidade"}),l&&s.jsxs(s.Fragment,{children:[s.jsx(ys,{type:"button",$active:B==="CREATE_SECTOR",onClick:()=>kn("CREATE_SECTOR"),children:"+ Novo Setor"}),s.jsx(ys,{type:"button",$active:B==="EDIT_UNIT",onClick:()=>kn("EDIT_UNIT"),children:"Editar Unidade"}),s.jsx(ys,{type:"button",$danger:!0,$active:B==="DELETE_UNIT",onClick:()=>kn("DELETE_UNIT"),children:"Excluir Unidade"})]})]}),s.jsxs(Tb,{onSubmit:qn,children:[oe&&s.jsx(vi,{$tone:"danger",children:oe}),(B==="CREATE_UNIT"||B==="EDIT_UNIT")&&s.jsxs(s.Fragment,{children:[s.jsxs(bs,{$cols:"2fr 1fr",children:[s.jsxs(rn,{children:[s.jsx("label",{children:"Nome da Unidade de Saúde *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: USF Camela / UPA Ipojuca",value:se,onChange:G=>{const De=G.target.value;N(De),!he&&B==="CREATE_UNIT"&&j(Nh(De,"UNI"))}})]}),s.jsxs(rn,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única"})]}),s.jsx("input",{type:"text",placeholder:"Ex: USF-CAM",value:ue,onChange:G=>{X(!0),j(G.target.value.toUpperCase())}})]})]}),s.jsxs(bs,{$cols:"1fr 1fr",children:[s.jsxs(rn,{children:[s.jsx("label",{children:"Tipo de Estabelecimento"}),s.jsx("select",{value:Ne,onChange:G=>ie(G.target.value),children:Cb.map(G=>s.jsx("option",{value:G.value,children:G.label},G.value))})]}),s.jsxs(rn,{children:[s.jsxs("label",{children:["Bairro / Distrito",s.jsx("span",{className:"hint",children:"Filtro da navbar"})]}),s.jsx("input",{type:"text",list:"rmm-ipojuca-neighborhoods",placeholder:"Ex: Camela, Nossa Senhora do Ó...",value:Oe,onChange:G=>Pe(G.target.value)}),s.jsx("datalist",{id:"rmm-ipojuca-neighborhoods",children:P.map(G=>s.jsx("option",{value:G},G))})]})]}),s.jsxs(rn,{children:[s.jsx("label",{children:"Endereço / Referência"}),s.jsx("input",{type:"text",placeholder:"Ex: Av. Principal, próximo à praça central",value:Ue,onChange:G=>Ee(G.target.value)})]}),B==="CREATE_UNIT"&&s.jsxs(gu,{children:[s.jsx("input",{type:"checkbox",checked:$,onChange:G=>T(G.target.checked)}),s.jsx("span",{children:Ne==="SEDE"?"Gerar planta empresarial pronta (2 andares · 8 salas corporativas: Recepção, Regulação, Vigilância, TI, Gabinete, Reuniões, Financeiro e RH)":"Criar planta inicial com 4 setores padrão (Recepção, Consultório, Farmácia e Adm)"})]}),B==="EDIT_UNIT"&&l&&te&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(45, 106, 79, 0.25)",background:"rgba(45, 106, 79, 0.05)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Edifício Empresarial (2 andares):"})," configura esta unidade como"," ",s.jsx("code",{children:"SEDE"})," e adiciona salas corporativas no 1º e 2º andar preservando setores que já possuem PCs."]}),s.jsx("button",{type:"button",disabled:E,onClick:async()=>{I(!0),V("");try{await te(l.id),h()}catch(G){V((G==null?void 0:G.message)||"Falha ao aplicar planta empresarial.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #2D6A4F",background:"#2D6A4F",color:"#FFFFFF",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Aplicar planta 2 andares"})]}),B==="EDIT_UNIT"&&l&&(l.sectors||[]).length>=2&&ee&&s.jsxs("div",{style:{padding:"10px 12px",borderRadius:8,border:"1px solid rgba(51, 65, 85, 0.22)",background:"rgba(51, 65, 85, 0.04)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[s.jsxs("div",{style:{fontSize:"0.74rem",color:"#242925",lineHeight:1.4},children:[s.jsx("strong",{children:"Balancear corredores da planta:"})," redistribui automaticamente as"," ",(l.sectors||[]).length," salas em corredores simétricos (com galeria de ligação em 1ª Pessoa), preservando todos os computadores e nomes."]}),s.jsx("button",{type:"button",disabled:E,"data-modal-reorganize":"true",onClick:async()=>{I(!0),V("");try{await ee(l.id),h()}catch(G){V((G==null?void 0:G.message)||"Falha ao reorganizar corredores da planta.")}finally{I(!1)}},style:{height:30,padding:"0 10px",borderRadius:6,border:"1px solid #334155",background:"#FFFFFF",color:"#242925",fontSize:"0.73rem",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"},children:"Reorganizar corredores"})]})]}),B==="DELETE_UNIT"&&l&&s.jsxs(s.Fragment,{children:[Ut.length===0?s.jsxs(vi,{$tone:"danger",children:["Esta é a única unidade ativa no painel. Crie outra unidade antes de excluir"," ",s.jsx("strong",{children:de(l.name)}),"."]}):s.jsxs(vi,{$tone:"warning",children:["A unidade ",s.jsx("strong",{children:de(l.name)})," possui"," ",s.jsxs("strong",{children:[(l.sectors||[]).length," setor(es)"]})," e"," ",s.jsxs("strong",{children:[Xe," computador(es)"]})," vinculados. Esta ação remove permanentemente a unidade e todos os seus setores."]}),Ut.length>0&&Xe>0&&s.jsxs(rn,{children:[s.jsx("label",{children:"Realocar computadores existentes para qual unidade?"}),s.jsx("select",{value:_,onChange:G=>b(G.target.value),required:!0,children:Ut.map(G=>s.jsxs("option",{value:G.id,children:["[",G.code,"] ",de(G.name)]},G.id))})]})]}),(B==="CREATE_SECTOR"||B==="EDIT_SECTOR")&&s.jsxs(s.Fragment,{children:[s.jsxs(bs,{$cols:"2fr 1fr",children:[s.jsxs(rn,{children:[s.jsx("label",{children:"Nome do Setor *"}),s.jsx("input",{type:"text",required:!0,placeholder:"Ex: Sala de Vacina, Consultório 02, CPD",value:me,onChange:G=>{const De=G.target.value;ae(De),!ne&&B==="CREATE_SECTOR"&&pe(Nh(De,"SETOR"))}})]}),s.jsxs(rn,{children:[s.jsxs("label",{children:["Sigla / Código",s.jsx("span",{className:"hint",children:"Única na unidade"})]}),s.jsx("input",{type:"text",placeholder:"Ex: VAC-01",value:ye,onChange:G=>{ge(!0),pe(G.target.value.toUpperCase())}})]})]}),s.jsx(bs,{$cols:"1fr",children:s.jsxs(rn,{children:[s.jsxs("label",{children:["Pavimento (Andar)",s.jsx("span",{className:"hint",children:"Permite prédios empresariais de 2+ andares"})]}),s.jsx("select",{value:ut,onChange:G=>vt(Number(G.target.value)),children:_b.map(G=>s.jsx("option",{value:G.value,children:G.label},G.value))})]})}),s.jsxs(rn,{children:[s.jsxs("label",{children:["Estilo do Ambiente & Mobiliário 3D",s.jsx("span",{className:"hint",children:"Salas empresariais ou clínicas"})]}),s.jsx(Pb,{children:((l==null?void 0:l.unit_type)==="SEDE"?mu:[...mu.filter(G=>G.group==="CLINIC"),...mu.filter(G=>G.group==="CORP")]).map(G=>s.jsxs(Mb,{type:"button",$selected:Ie===G.value,onClick:()=>Be(G.value),children:[s.jsx("div",{className:"t-code",children:G.value}),s.jsx("div",{className:"t-name",children:G.label}),s.jsx("div",{className:"t-desc",children:G.desc})]},G.value))})]}),s.jsx(Lb,{type:"button",onClick:()=>Ft(G=>!G),children:on?"▾ Ocultar layout e medidas 3D":"▸ Layout e medidas 3D (Avançado)"}),on&&s.jsxs(zb,{children:[B==="CREATE_SECTOR"&&s.jsxs(gu,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:Et,onChange:G=>Xt(G.target.checked)}),s.jsx("span",{children:"Posicionar automaticamente no próximo espaço livre da planta (sem colisão)"})]}),B==="CREATE_SECTOR"&&s.jsxs(gu,{style:{background:"#FFFFFF"},children:[s.jsx("input",{type:"checkbox",checked:Fe,onChange:G=>it(G.target.checked)}),s.jsx("span",{children:"Tamanho automático — a sala assume a medida predominante da unidade e encaixa na malha existente"})]}),s.jsxs(bs,{$cols:"repeat(2, 1fr)",children:[s.jsxs(rn,{children:[s.jsx("label",{children:"Largura da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"4",max:"24",value:sn,disabled:B==="CREATE_SECTOR"&&Fe,onChange:G=>Jt(G.target.value)})]}),s.jsxs(rn,{children:[s.jsx("label",{children:"Profundidade da Sala (m)"}),s.jsx("input",{type:"number",step:"0.5",min:"3.5",max:"16",value:hn,disabled:B==="CREATE_SECTOR"&&Fe,onChange:G=>dt(G.target.value)})]})]}),(!Et||B==="EDIT_SECTOR")&&s.jsxs(bs,{$cols:"repeat(2, 1fr)",children:[s.jsxs(rn,{children:[s.jsx("label",{children:"Posição X Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:Dt,placeholder:"-4.5, 4.5, 13.5...",onChange:G=>yt(G.target.value)})]}),s.jsxs(rn,{children:[s.jsx("label",{children:"Posição Z Centro (m)"}),s.jsx("input",{type:"number",step:"0.5",value:wt,placeholder:"-3.5 (Norte) ou 3.5 (Sul)",onChange:G=>Ct(G.target.value)})]})]})]})]}),B==="DELETE_SECTOR"&&d&&s.jsxs(s.Fragment,{children:[_t.length===0&&Tt>0?s.jsxs(vi,{$tone:"danger",children:["O setor ",s.jsx("strong",{children:de(d.name)})," é o único setor desta unidade e contém ",s.jsxs("strong",{children:[Tt," computador(es)"]}),". Crie outro setor antes de excluí-lo para permitir a transferência."]}):s.jsxs(vi,{$tone:"warning",children:["Confirma a exclusão do setor"," ",s.jsx("strong",{children:de(d.name)})," (",d.code,") da unidade ",s.jsx("strong",{children:de((l==null?void 0:l.name)||"")}),"?",Tt>0?` Os ${Tt} computador(es) alocados serão transferidos para o setor selecionado abaixo.`:" Este setor não possui computadores alocados."]}),_t.length>0&&Tt>0&&s.jsxs(rn,{children:[s.jsx("label",{children:"Transferir computadores deste setor para:"}),s.jsx("select",{value:mn,onChange:G=>an(G.target.value),required:!0,children:_t.map(G=>s.jsxs("option",{value:G.id,children:["[",G.code,"] ",de(G.name)]},G.id))})]})]}),s.jsxs(Ob,{children:[s.jsx(_h,{type:"button",onClick:()=>!E&&h(),disabled:E,children:"Cancelar"}),s.jsx(_h,{type:"submit",$variant:B==="DELETE_UNIT"||B==="DELETE_SECTOR"?"danger":"primary",disabled:E||B==="DELETE_UNIT"&&Ut.length===0||B==="DELETE_SECTOR"&&_t.length===0&&Tt>0,children:E?"Processando...":B==="CREATE_UNIT"?"Criar Unidade":B==="EDIT_UNIT"?"Salvar Unidade":B==="DELETE_UNIT"?"Confirmar Exclusão da Unidade":B==="CREATE_SECTOR"?"Criar Setor 3D":B==="EDIT_SECTOR"?"Salvar Setor":"Confirmar Exclusão do Setor"})]})]})]})})}const Ga=.38,$h=.35,$m=1.24,Db=.18,Bb=3.25;function lr(e){const r=Math.round(Number((e==null?void 0:e.floor_level)||1));return!Number.isFinite(r)||r<1?1:Math.min(5,r)}function Im(e=1){return(Math.max(1,Math.round(Number(e||1))||1)-1)*Bb}function vs(e=[]){const r=new Set;for(const a of e)r.add(lr(a));return r.size===0?[1]:Array.from(r).sort((a,l)=>a-l)}function Rm(e){const r=Number(e.bounds_x||0),a=Number(e.bounds_z||0),l=Number(e.width_3d||9),d=Number(e.depth_3d||5),f=l/2,h=d/2,x=lr(e);return{id:Number(e.id),name:e.name||e.code||`Setor ${e.id}`,roomTheme:String(e.room_theme||"").trim().toUpperCase(),floorLevel:x,floorY:Im(x),bx:r,bz:a,w:l,d,hw:f,hd:h,x0:r-f,x1:r+f,z0:a-h,z1:a+h}}function _i(e,r,a,l){return Math.min(r,l)-Math.max(e,a)}function xu(e,r,a=[]){const l=a.map(([h,x])=>[Math.max(e,h),Math.min(r,x)]).filter(([h,x])=>x-h>.04).sort((h,x)=>h[0]-x[0]),d=[];let f=e;for(const[h,x]of l)h-f>.04&&d.push([f,h]),f=Math.max(f,x);return r-f>.04&&d.push([f,r]),d}function Am(e=[],r=1){var W;if(!e.length)return{boxes:[],neighborsBySector:new Map,horizontalBands:[],transversalBands:[],corridorBands:[],doors:[],doorBySector:new Map,hasLayoutWarning:!1,layoutWarningReason:""};const a=e.map(Rm),l=((W=a[0])==null?void 0:W.floorLevel)||Number(r||1),d=new Map;for(const E of a){let I=!1,oe=!1,V=!1,se=!1;for(const N of a)N.id!==E.id&&(_i(E.x0,E.x1,N.x0,N.x1)>$h&&(Math.abs(N.z1-E.z0)<Ga&&(I=!0),Math.abs(N.z0-E.z1)<Ga&&(oe=!0)),_i(E.z0,E.z1,N.z0,N.z1)>$h&&(Math.abs(N.x1-E.x0)<Ga&&(V=!0),Math.abs(N.x0-E.x1)<Ga&&(se=!0)));d.set(E.id,{north:I,south:oe,west:V,east:se})}const f=[...a].sort((E,I)=>E.bz-I.bz||E.bx-I.bx),h=[];for(const E of f){let I=h.find(oe=>Math.abs(oe.bz-E.bz)<.45);I||(I={bz:E.bz,z0:E.z0,z1:E.z1,x0:E.x0,x1:E.x1,boxes:[]},h.push(I)),I.boxes.push(E),I.z0=Math.min(I.z0,E.z0),I.z1=Math.max(I.z1,E.z1),I.x0=Math.min(I.x0,E.x0),I.x1=Math.max(I.x1,E.x1)}h.sort((E,I)=>E.z0-I.z0);const x=a.reduce((E,I)=>Math.min(E,I.x0),1/0),y=[];for(let E=0;E<h.length-1;E+=1){const I=h[E],oe=h[E+1],V=oe.z0-I.z1;V>=.8&&y.push({kind:"horizontal",x0:Math.min(I.x0,oe.x0),x1:Math.max(I.x1,oe.x1),z0:I.z1,z1:oe.z0,width:V,isOpenNorthEdge:!1,isOpenSouthEdge:!1})}const O=y.length>0?Math.min(2.8,Math.max(1.8,y[0].width)):a.some(E=>E.w>=10)?2.2:2;if(h.length>=2)for(let E=0;E<h.length;E+=1){const I=h[E];if(y.some(N=>Math.abs(I.z0-N.z1)<.55||Math.abs(I.z1-N.z0)<.55))continue;const V=E>0&&Math.abs(I.z0-h[E-1].z1)<.55,se=E<h.length-1&&Math.abs(h[E+1].z0-I.z1)<.55;V&&!se?y.push({kind:"horizontal",x0:Math.min(x,I.x0),x1:I.x1,z0:I.z1,z1:I.z1+O,width:O,isOpenNorthEdge:!1,isOpenSouthEdge:!0}):se&&!V&&y.push({kind:"horizontal",x0:Math.min(x,I.x0),x1:I.x1,z0:I.z0-O,z1:I.z0,width:O,isOpenNorthEdge:!0,isOpenSouthEdge:!1})}y.sort((E,I)=>E.z0-I.z0),y.forEach((E,I)=>{E.index=I,y.length===1?E.label=l>1?`Corredor ${l}º Andar`:"Corredor Central":E.label=l>1?`Corredor ${I+1} (${l}º Andar)`:`Corredor ${I+1}`});const z=a.some(E=>{const I=d.get(E.id);return(I==null?void 0:I.north)&&(I==null?void 0:I.south)}),D=[];if(y.length>=2||y.length>=1&&z){const E=Math.min(2.5,Math.max(2,O));for(const V of y)V.x0=Math.min(V.x0,x);let I=Math.min(...y.map(V=>V.z0)),oe=Math.max(...y.map(V=>V.z1));if(z)for(const V of a){const se=d.get(V.id);se!=null&&se.north&&(se!=null&&se.south)&&(I=Math.min(I,V.z0),oe=Math.max(oe,V.z1))}D.push({kind:"transversal",index:0,label:l>1?`Galeria de Circulação (${l}º Andar)`:"Galeria de Circulação",x0:x-E,x1:x,z0:I,z1:oe,width:E})}const H=[...y,...D],te=[],ee=new Map;for(const E of a){const I=d.get(E.id)||{north:!1,south:!1,west:!1};let oe=null;for(const V of y)if(!(_i(E.x0,E.x1,V.x0,V.x1)<.5)){if(!I.south){const se=Math.abs(E.z1-V.z0);se<.6&&(!oe||se<oe.distance)&&(oe={distance:se,side:"north",wallSide:"south",x:(E.x0+E.x1)/2,z:E.z1,corridorIndex:V.index})}if(!I.north){const se=Math.abs(E.z0-V.z1);se<.6&&(!oe||se<oe.distance)&&(oe={distance:se,side:"south",wallSide:"north",x:(E.x0+E.x1)/2,z:E.z0,corridorIndex:V.index})}}if(!oe&&!I.west&&D.length>0){const V=D[0];Math.abs(E.x0-V.x1)<.6&&_i(E.z0,E.z1,V.z0,V.z1)>$m&&(oe={distance:Math.abs(E.x0-V.x1),side:"east",wallSide:"west",x:E.x0,z:(E.z0+E.z1)/2,corridorIndex:-1})}if(oe){const V={id:E.id,x:oe.x,z:oe.z,side:oe.side,wallSide:oe.wallSide,corridorIndex:oe.corridorIndex};te.push(V),ee.set(E.id,V)}}let K=!1,B="";if(z)K=!0,B="Há salas empilhadas sem corredor entre elas neste pavimento.";else if(a.length>=2&&te.length<a.length)K=!0,B="Algumas salas estão sem acesso direto a um corredor.";else if(a.length>=4)for(const E of y){const I=te.filter(V=>V.corridorIndex===E.index&&V.wallSide==="south").length,oe=te.filter(V=>V.corridorIndex===E.index&&V.wallSide==="north").length;if(Math.abs(I-oe)>=2){K=!0,B="Os lados do corredor estão desbalanceados neste pavimento.";break}}return{boxes:a,neighborsBySector:d,horizontalBands:y,transversalBands:D,corridorBands:H,doors:te,doorBySector:ee,hasLayoutWarning:K,layoutWarningReason:B}}function Uv(e=[],r=null,a=null,l=1){const d=Math.max(1,Math.round(Number(l||1))||1),f=e.filter(j=>lr(j)===d),h=f.length>0?f:e,x=Im(d),y=Am(h,d),{boxes:O,horizontalBands:z,transversalBands:D,corridorBands:H,doors:te,doorBySector:ee}=y,K=[],B=new Map,W=Db/2,E=$m/2,I=(j,he,X,Ne)=>{he-j>.04&&Ne-X>.04&&K.push({minX:j,maxX:he,minZ:X,maxZ:Ne})};for(const j of O){const he=ee.get(j.id)||null,X=(he==null?void 0:he.wallSide)||null,Ne=X==="south",ie=X==="north",Oe=X==="west";if(ie){const _=he.x;I(j.x0,_-E,j.z0-W,j.z0+W),I(_+E,j.x1,j.z0-W,j.z0+W)}else I(j.x0,j.x1,j.z0-W,j.z0+W);if(Ne){const _=he.x;I(j.x0,_-E,j.z1-W,j.z1+W),I(_+E,j.x1,j.z1-W,j.z1+W)}else I(j.x0,j.x1,j.z1-W,j.z1+W);if(Oe){const _=he.z;I(j.x0-W,j.x0+W,j.z0,_-E),I(j.x0-W,j.x0+W,_+E,j.z1)}else I(j.x0-W,j.x0+W,j.z0,j.z1);I(j.x1-W,j.x1+W,j.z0,j.z1);const Pe=j.roomTheme==="MEET";let Ue=j.bx,Ee=j.bz,$=j.bx,T=j.bz;Oe?(Ue=j.x0+Math.min(1.02,j.w*.2),Ee=j.bz,$=j.bx+j.w*.25,T=j.bz):ie?(Ue=he?he.x:j.bx,Ee=j.z0+Math.min(1.02,j.d*.22),$=Pe?j.bx:Ue,T=j.bz+j.d*.28):(Ue=he?he.x:j.bx,Ee=j.z1-Math.min(1.02,j.d*.22),$=Pe?j.bx:Ue,T=j.bz-j.d*.28),B.set(j.id,{sectorId:j.id,name:j.name,floorLevel:j.floorLevel,floorY:j.floorY,doorWallSide:X,entry:[Ue,j.floorY+1.62,Ee],lookAt:[$,j.floorY+1.32,T],box:j})}const oe=D[0]||null;for(const j of z){!!oe&&Math.abs(j.x0-oe.x1)<.45&&_i(j.z0,j.z1,oe.z0,oe.z1)>.6||I(j.x0-W,j.x0+W,j.z0,j.z1),I(j.x1-W,j.x1+W,j.z0,j.z1);const X=O.filter(ie=>Math.abs(ie.z1-j.z0)<.45).map(ie=>[ie.x0,ie.x1]);for(const[ie,Oe]of xu(j.x0,j.x1,X))I(ie,Oe,j.z0-W,j.z0+W);const Ne=O.filter(ie=>Math.abs(ie.z0-j.z1)<.45).map(ie=>[ie.x0,ie.x1]);for(const[ie,Oe]of xu(j.x0,j.x1,Ne))I(ie,Oe,j.z1-W,j.z1+W)}for(const j of D){I(j.x0-W,j.x0+W,j.z0,j.z1),I(j.x0,j.x1,j.z0-W,j.z0+W),I(j.x0,j.x1,j.z1-W,j.z1+W);const he=[...z.filter(X=>Math.abs(X.x0-j.x1)<.45).map(X=>[X.z0,X.z1]),...O.filter(X=>Math.abs(X.x0-j.x1)<.45).map(X=>[X.z0,X.z1])];for(const[X,Ne]of xu(j.z0,j.z1,he))I(j.x1-W,j.x1+W,X,Ne)}let V=1/0,se=-1/0,N=1/0,ue=-1/0;for(const j of O)V=Math.min(V,j.x0),se=Math.max(se,j.x1),N=Math.min(N,j.z0),ue=Math.max(ue,j.z1);for(const j of H)V=Math.min(V,j.x0),se=Math.max(se,j.x1),N=Math.min(N,j.z0),ue=Math.max(ue,j.z1);return Number.isFinite(V)||(V=-9,se=9,N=-6,ue=6),{floorLevel:d,baseY:x,topology:y,horizontalBands:z,transversalBands:D,corridorBands:H,doors:te,wallColliders:K,roomEntries:B,roomBoxes:O,walkBounds:{minX:V+.32,maxX:se-.32,minZ:N+.32,maxZ:ue-.32}}}function Vv(e,r,a=[],l=[],d=null){const f=d!=null?a.filter(h=>lr(h)===Number(d)):a;for(const h of f){const x=Rm(h);if(e>=x.x0&&e<=x.x1&&r>=x.z0&&r<=x.z1)return{type:"SECTOR",sectorId:x.id,name:x.name,floorLevel:x.floorLevel}}for(const h of l)if(e>=h.x0&&e<=h.x1&&r>=h.z0&&r<=h.z1)return{type:"CORRIDOR",sectorId:null,name:h.label||(d&&Number(d)>1?`Corredor ${d}º Andar`:"Corredor Central"),floorLevel:Number(d||1)};return{type:"EXTERIOR",sectorId:null,name:"Área Externa",floorLevel:Number(d||1)}}const Hb=k.lazy(()=>Ho(()=>import("./DigitalTwin3D-avT2wHGc.js"),__vite__mapDeps([0,1])).then(e=>({default:e.DigitalTwin3D}))),Ub=k.lazy(()=>Ho(()=>import("./ModelShowcase-B-va1AwE.js"),__vite__mapDeps([2,1]))),Vb=k.lazy(()=>Ho(()=>import("./InventoryView-C7YrxloY.js"),[]).then(e=>({default:e.InventoryView}))),Wb=k.lazy(()=>Ho(()=>import("./MonitoringAuditView-BOg7Hj-m.js"),[]).then(e=>({default:e.MonitoringAuditView}))),Gb=k.lazy(()=>Ho(()=>import("./SettingsView-LDJIgHdF.js"),[]).then(e=>({default:e.SettingsView}))),qb=k.lazy(()=>Ho(()=>import("./NetworkOverviewView-vz4oXvGu.js"),[]).then(e=>({default:e.NetworkOverviewView}))),Yb=k.lazy(()=>Ho(()=>import("./MessagesInboxView-B2psB3DT.js"),[])),Kb={ADMIN_N2:"Admin N2",TECH_N1:"Suporte N1",VIEWER:"Gestão"};function Tm(e){return String(e||"Operador").replace(/\s*\((Admin\s*N2|Suporte\s*N1|Tech\s*N1|Gest[aã]o|Viewer)\)\s*$/i,"").trim()}function Qb(e){const r=Tm(e).split(/\s+/).filter(Boolean);return r.length===0?"TI":r.length===1?r[0].slice(0,2).toUpperCase():`${r[0][0]}${r[r.length-1][0]}`.toUpperCase()}const Xb=C.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  display: flex;
  flex-direction: column;
`,Jb=C.header`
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
`,Zb=C.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: ${({theme:e})=>e.radius.sm};
  border: 1px solid ${({theme:e})=>e.colors.borderSubtle};
  background: ${({theme:e})=>e.colors.bgSurfaceSubtle};
  flex-shrink: 0;
`,ws=C.button`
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
`,ev=C.main`
  pointer-events: auto;
  flex: 1;
  min-height: 0;
  overflow-y: ${({$lockScroll:e})=>e?"hidden":"auto"};
  background: ${({theme:e})=>e.colors.bgCanvas};
`,tv=C.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,nv=C.div`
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
`,Ih=C.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({$color:e})=>e||"#2D6A4F"};
  display: inline-block;
  flex-shrink: 0;
`,rv=C.nav`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`;C.div`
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
`;const ov=C.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
`;C.button`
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
`;const qa=C.button`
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
  color: ${({$accent:e,$danger:r,theme:a})=>r?a.colors.status.CRITICAL:e?a.colors.brandPrimary:a.colors.textSecondary};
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
    background: ${({$accent:e,$danger:r,theme:a})=>r?"rgba(200, 30, 30, 0.08)":e?"rgba(45, 106, 79, 0.16)":a.colors.bgSurfaceHover};
    border-color: ${({$danger:e,theme:r})=>e?"rgba(200, 30, 30, 0.35)":r.colors.borderStrong};
    color: ${({$danger:e,$accent:r,theme:a})=>e?a.colors.status.CRITICAL:r?a.colors.brandPrimaryHover:a.colors.textPrimary};
  }

  &:active:not(:disabled) {
    transform: scale(0.985);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,sv=C.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 1360px) {
    .hide-compact {
      display: none;
    }
  }
`,To=C.span`
  width: 1px;
  height: 20px;
  background: ${({theme:e})=>e.colors.borderSubtle};
  display: inline-block;
  flex-shrink: 0;
`,iv=C.div`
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
`,av=C.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 16px 14px;
  gap: 8px;
  pointer-events: none;
`,lv=C.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
  flex-shrink: 0;
`,cv=C.div`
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
`,uv=C.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid
    ${({$active:e,$tone:r})=>e?r||"rgba(45, 106, 79, 0.44)":"transparent"};
  background: ${({$active:e,$activeBg:r})=>e?r||"rgba(45, 106, 79, 0.09)":"transparent"};
  color: ${({$active:e,$tone:r,theme:a})=>e?r||a.colors.textPrimary:a.colors.textSecondary};
  opacity: ${({$zero:e,$active:r})=>e&&!r?.46:1};
  font-size: 0.7rem;
  font-weight: ${({$active:e})=>e?700:500};
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease, opacity 140ms ease;

  &:hover {
    opacity: 1;
    background: ${({$active:e,$activeBg:r,theme:a})=>e?r||"rgba(45, 106, 79, 0.14)":a.colors.bgSurfaceHover};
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
    color: ${({$active:e,$tone:r,theme:a})=>e?r||a.colors.textPrimary:a.colors.textSecondary};
    margin-left: 1px;
  }

  &:active {
    transform: scale(0.985);
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.brandPrimary};
    outline-offset: 2px;
  }
`,dv=C.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgba(30, 36, 32, 0.07);
`,yu=C.button`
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
`,pv=C.div`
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
`,jn=C.button`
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
`,fv=C.div`
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  pointer-events: none;
  overflow: hidden;
`,hv=C.button`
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
`,mv=C.aside`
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
`,bu=C.section`
  padding: 14px 16px;
  border-bottom: 1px solid ${({theme:e})=>e.colors.borderSubtle};

  &:last-child {
    border-bottom: none;
  }
`,vu=C.div`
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
`,gv=C.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
`,Ya=C.div`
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
`,wu=C.button`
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
`,wi=C.button`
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
`,xv=C.div`
  display: flex;
  flex-direction: column;
`,yv=C.div`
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
`,bv=C.button`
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
`,Rh=C.p`
  font-size: 0.76rem;
  color: ${({theme:e})=>e.colors.textSecondary};
  line-height: 1.45;
`,vv=C.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
`,wv=C.button`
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
`,Sv=C.footer`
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
`,jv=C.div`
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
`,kv=C.button`
  min-width: 188px;
  flex-shrink: 0;
  padding: 9px 12px;
  background: ${({$selected:e,$inact:r})=>e?"#F1F7F4":r?"#FFFDF5":"#FFFFFF"};
  border: 1px solid
    ${({$selected:e,$inact:r,theme:a})=>e?a.colors.brandPrimary:r?"rgba(180, 83, 9, 0.45)":a.colors.borderSubtle};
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
`,Nv=C.div`
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(30, 36, 32, 0.42);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Ev=C.div`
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
`,Cv=C.button`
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
`,_v=C.button`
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
`,Bu=C.div`
  position: fixed;
  inset: 0;
  background: ${({theme:e})=>e.colors.bgCanvas};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({theme:e})=>e.fonts.mono};
  font-size: 0.82rem;
  color: ${({theme:e})=>e.colors.textSecondary};
`,Ah=86400;function Su(e,r){if(!e)return{isInactive24h:!1,mode:null,seconds:0};const a=e.health_status==="OFFLINE",l=e.last_seen_at?Math.max(0,Math.floor((r-new Date(e.last_seen_at).getTime())/1e3)):0,d=Math.max(0,Math.floor(Number(e.idle_seconds||0)));return a&&l>=Ah?{isInactive24h:!0,mode:"OFFLINE",seconds:l}:!a&&d>=Ah?{isInactive24h:!0,mode:"IDLE",seconds:d}:{isInactive24h:!1,mode:null,seconds:a?l:d}}function Ss(e){const r=Math.max(0,Math.floor(Number(e||0)));if(r<60)return`${r}s`;const a=Math.floor(r/60);if(a<60)return`${a}m`;const l=Math.floor(a/60);return l<24?`${l}h ${a%60}m`:`${Math.floor(l/24)}d ${l%24}h`}const Hu="rmm.authToken";function Th(){try{return window.sessionStorage.getItem(Hu)||null}catch{return null}}function ju(e){try{e?window.sessionStorage.setItem(Hu,e):window.sessionStorage.removeItem(Hu)}catch{}}function $v(){const e=k.useMemo(()=>{const r=new URLSearchParams(window.location.search);return r.get("showcase")!=="1"?null:{angle:r.get("angle")||"iso"}},[]);return e?s.jsxs(el,{theme:ce,children:[s.jsx(tl,{}),s.jsx(k.Suspense,{fallback:s.jsx(Bu,{children:"Carregando cena de homologação 3D..."}),children:s.jsx(Ub,{angle:e.angle})})]}):s.jsx(Iv,{})}function Iv(){var Br,Hr,Jn,Fi,Ls,Ur;const[e,r]=k.useState({token:null,user:null,checking:!0}),[a,l]=k.useState(""),[d,f]=k.useState({open:!1,busy:!1,resultMsg:""}),[h,x]=k.useState([]),[y,O]=k.useState(1),[z,D]=k.useState([]),[H,te]=k.useState("MAP"),[ee,K]=k.useState(null),[B,W]=k.useState(null),[E,I]=k.useState(null),[oe,V]=k.useState(null),[se,N]=k.useState(null),[ue,j]=k.useState(null),[he,X]=k.useState(null),[Ne,ie]=k.useState(null),[Oe,Pe]=k.useState(null),[Ue,Ee]=k.useState(null),[$,T]=k.useState([]),[_,b]=k.useState([]),[P,me]=k.useState([]),[ae,ye]=k.useState(!1),[pe,ne]=k.useState("ISO"),[ge,Ie]=k.useState("ALL"),[Be,ut]=k.useState(0),vt=k.useRef(pe);vt.current=pe;const[Et,Xt]=k.useState(()=>{var g;try{const U=window.localStorage.getItem("rmm.twinQuality");if(U==="FAST"||U==="BALANCED"||U==="HIGH")return U;const w=Number(((g=window.navigator)==null?void 0:g.hardwareConcurrency)||8);return w<=2?"FAST":w<=4?"BALANCED":"HIGH"}catch{return"BALANCED"}}),[Fe,it]=k.useState("ALL"),[on,Ft]=k.useState(null),[Dt,yt]=k.useState(0),[wt,Ct]=k.useState(0),[sn,Jt]=k.useState([]),[hn,dt]=k.useState([]),[mn,an]=k.useState(0),[Ut,_t]=k.useState(null),[Tt,Xe]=k.useState(null),[Gn,J]=k.useState(null),[kn,qn]=k.useState(null),[Nn,Yn]=k.useState(()=>{try{return window.localStorage.getItem("rmm.topControlsCollapsed")==="1"}catch{return!1}}),[at,G]=k.useState(""),[De,gt]=k.useState(()=>{try{return window.localStorage.getItem("rmm.dockCollapsed")==="1"}catch{return!1}}),[Vt,fo]=k.useState(()=>{try{return window.localStorage.getItem("rmm.leftRailCollapsed")==="1"}catch{return!1}}),ho=k.useRef(y),En=k.useRef(Ne);k.useEffect(()=>{ho.current=y},[y]),k.useEffect(()=>{En.current=Ne},[Ne]);const[Cn,_n]=k.useState(()=>{try{return window.localStorage.getItem("rmm.neighborhoodFilter")||"ALL"}catch{return"ALL"}});k.useEffect(()=>{try{window.localStorage.setItem("rmm.neighborhoodFilter",Cn||"ALL")}catch{}},[Cn]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.dockCollapsed",De?"1":"0")}catch{}},[De]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.topControlsCollapsed",Nn?"1":"0")}catch{}},[Nn]),k.useEffect(()=>{try{window.localStorage.setItem("rmm.leftRailCollapsed",Vt?"1":"0")}catch{}},[Vt]);const[$n,In]=k.useState(Date.now()),[mo,ur]=k.useState(()=>Date.now()),[Kn,jr]=k.useState({furniture:!0,labels:!0}),[Rn,kr]=k.useState({isOpen:!1,mode:"CREATE_UNIT",targetSector:null}),Qn=k.useCallback((g="")=>{const U=Th();U&&Le.logout(U),ju(null),r({token:null,user:null,checking:!1}),ye(!1),x([]),D([]),te("MAP"),Ee(null),T([]),me([]),l(g)},[]),dr=k.useCallback(async()=>{if(e.token)try{await Le.downloadAgentInstaller(e.token)}catch(g){(g==null?void 0:g.status)===401&&Qn("Sua sessão expirou. Faça login novamente.")}},[e.token,Qn]),Ps=k.useCallback(async(g,U)=>{const w=await Le.login(g,U);return ju(w.token),l(""),r({token:w.token,user:w.user,checking:!1}),w},[]);k.useEffect(()=>{const g=Th();if(!g){r({token:null,user:null,checking:!1});return}Le.getMe(g).then(U=>{r({token:g,user:U.user,checking:!1})}).catch(()=>{ju(null),r({token:null,user:null,checking:!1})})},[]);const Lr=((Br=e.user)==null?void 0:Br.role)==="ADMIN_N2"||((Hr=e.user)==null?void 0:Hr.role)==="TECH_N1",Zt=(g,U=null)=>{kr({isOpen:!0,mode:g,targetSector:U})},go=()=>{kr(g=>({...g,isOpen:!1}))};k.useEffect(()=>{const g=setInterval(()=>In(Date.now()),1e3),U=setInterval(()=>ur(Date.now()),3e4);return()=>{clearInterval(g),clearInterval(U)}},[]);const Or=g=>{jr(U=>({...U,[g]:!U[g]}))},et=k.useCallback(async(g,U,w)=>{var F;try{const[le,xe,Re,Gt,tt]=await Promise.all([Le.getUnits(g),Le.getMachines(g),Le.getTaskCatalog(g),Le.getAlerts(g),Le.getNetworkDevices(g).catch(()=>({devices:[],open_alerts:[]}))]),Zn=xe.machines||[],qo=Zn.filter(zn=>Number(zn.unit_id)===Number(U));x(le.units||[]),D(Zn),b(Re.tasks||[]),me(Gt.alerts||[]),Jt(tt.devices||[]),dt(tt.open_alerts||[]);const Er=w&&qo.some(zn=>zn.id===Number(w))?w:((F=qo[0])==null?void 0:F.id)||null;if(Er){const[zn,Os]=await Promise.all([Le.getMachineDiagnostics(g,Er),Le.getMachineMessages(g,Er).catch(()=>({messages:[]}))]);Ee(zn),T(Os.messages||[])}else Ee(null),T([])}catch(le){if((le==null?void 0:le.status)===401){Qn("Sua sessão expirou. Faça login novamente.");return}throw le}},[Qn]);k.useEffect(()=>{e.token&&Le.getAgentVersionInfo().then(g=>K(g)).catch(()=>{})},[e.token]),k.useEffect(()=>{if(!e.token)return;const g=e.token,U=v1(g,{onConnect:()=>ye(!0),onDisconnect:()=>ye(!1),onMachineUpdated:w=>{const F=Number(ho.current),le=Number(w.unit_id),xe=F>0&&le===F;D(Re=>Re.some(tt=>tt.id===w.id)?Re.map(tt=>tt.id===w.id?w:tt):[...Re,w]),Ee(Re=>!Re||!Re.machine?Re:Re.machine.id===w.id?xe?{...Re,machine:w}:null:Re),Le.getUnits(g).then(Re=>x(Re.units||[])).catch(()=>{})},onMachineDeleted:({id:w})=>{D(F=>F.filter(le=>le.id!==Number(w))),Ee(F=>{var le;return((le=F==null?void 0:F.machine)==null?void 0:le.id)===Number(w)?null:F}),Le.getUnits(g).then(F=>x(F.units||[])).catch(()=>{})},onAlertTriggered:w=>{me(F=>[w,...F.filter(le=>le.id!==w.id).slice(0,99)])},onTaskUpdated:w=>{w&&X({event:w,nonce:Date.now()});const F=En.current;w&&w.machine_id&&Ee(le=>{var tt;if(!le||Number((tt=le.machine)==null?void 0:tt.id)!==Number(w.machine_id))return le;const xe=le.tasks||[],Gt=xe.some(Zn=>Zn.task_id===w.task_id)?xe.map(Zn=>Zn.task_id===w.task_id?w:Zn):[w,...xe];return{...le,tasks:Gt}}),w!=null&&w.machine_id&&Number(w.machine_id)===Number(F)&&Le.getMachineDiagnostics(g,w.machine_id).then(le=>{Number(En.current)===Number(w.machine_id)&&Ee(le)}).catch(()=>{})},onAgentMessage:w=>{if(!w||!w.machine_id)return;const F=Number(w.machine_id);V({event:w,nonce:Date.now()}),D(xe=>xe.map(Re=>Number(Re.id)!==F?Re:w.direction==="CLIENT_TO_SERVER"?{...Re,pending_messages_count:Math.max(0,Number(Re.pending_messages_count||0))+1,last_client_message_at:w.created_at||new Date().toISOString(),last_client_message_id:w.id||Re.last_client_message_id||null}:w.direction==="SERVER_TO_CLIENT"?{...Re,pending_messages_count:0}:Re)),Le.getUnits(g).then(xe=>x(xe.units||[])).catch(()=>{});const le=Number(En.current);!le||F!==le||T(xe=>w.id!==void 0&&xe.some(Re=>Re.id===w.id)?xe:[...xe,w])},onAgentMessagesAck:w=>{if(!w||!w.machine_id)return;const F=Number(w.machine_id);N({event:w,nonce:Date.now()}),D(le=>le.map(xe=>Number(xe.id)===F?{...xe,pending_messages_count:0}:xe)),Le.getUnits(g).then(le=>x(le.units||[])).catch(()=>{})},onAgentMessagesDelivered:w=>{if(!w||!w.machine_id)return;const F=Number(w.machine_id);if(j({event:w,nonce:Date.now()}),Number(En.current)===F&&Array.isArray(w.message_ids)){const le=new Set(w.message_ids.map(xe=>Number(xe)));T(xe=>xe.map(Re=>le.has(Number(Re.id))?{...Re,delivered_to_agent:1}:Re))}},onUnitsUpdated:w=>{Array.isArray(w==null?void 0:w.units)&&x(w.units)},onAuditCreated:w=>{w&&w.id&&W(w)},onPoliciesUpdated:()=>{yt(w=>w+1)},onPolicyMachineSynced:()=>{yt(w=>w+1)},onRemoteConfigUpdated:()=>{Ct(w=>w+1)},onRemoteSessionUpdated:()=>{Ct(w=>w+1)},onRemoteMachineUpdated:()=>{Ct(w=>w+1)},onNetworkDeviceUpdated:w=>{if(an(F=>F+1),(w==null?void 0:w.action)==="deleted"&&w.device_id){Jt(F=>F.filter(le=>Number(le.id)!==Number(w.device_id)));return}w!=null&&w.device&&Jt(F=>F.some(xe=>Number(xe.id)===Number(w.device.id))?F.map(xe=>Number(xe.id)===Number(w.device.id)?w.device:xe):[w.device,...F])},onNetworkDiscoveryCompleted:w=>{_t({...w,nonce:Date.now()})},onNetworkAlert:w=>{an(F=>F+1),w!=null&&w.alert&&dt(F=>{const le=Number(w.alert.id);return w.action==="resolved"?F.filter(Re=>Number(Re.id)!==le):F.some(Re=>Number(Re.id)===le)?F.map(Re=>Number(Re.id)===le?w.alert:Re):[w.alert,...F]})},onNetworkProbeUpdated:()=>{an(w=>w+1)}});return()=>{U.close()}},[e.token]),k.useEffect(()=>{if(!e.token)return;et(e.token,y,Ne).catch(()=>{});const g=setInterval(()=>{et(e.token,y,Ne).catch(()=>{})},12e3);return()=>clearInterval(g)},[e.token,y,Ne,et]),k.useEffect(()=>{h.length>0&&!h.some(g=>g.id===Number(y))&&(O(h[0].id),Pe(null),ie(null),Ee(null))},[h,y]);const $t=k.useMemo(()=>z.filter(g=>Number(g.unit_id)===Number(y)),[z,y]),xo=k.useMemo(()=>sn.filter(g=>Number(g.unit_id)===Number(y)),[sn,y]),$e=h.find(g=>g.id===Number(y))||h[0],gn=k.useMemo(()=>vs(($e==null?void 0:$e.sectors)||[]),[$e==null?void 0:$e.sectors]),Fr=gn.length>1,Nr=k.useRef($e);Nr.current=$e,k.useEffect(()=>{Ie(gn.length>1?"ALL":gn[0]||1)},[$e==null?void 0:$e.id,gn.length]);const Je=k.useCallback(g=>{var F;if(!(g!=null&&g.sector_id))return;const U=((F=Nr.current)==null?void 0:F.sectors)||[];if(vs(U).length<=1)return;const w=U.find(le=>Number(le.id)===Number(g.sector_id));w&&Ie(lr(w))},[]),An=$t.find(g=>g.id===Number(Ne))||$t[0]||null,L=k.useMemo(()=>(($e==null?void 0:$e.sectors)||[]).find(g=>g.id===Number(Oe))||null,[$e,Oe]),re=k.useMemo(()=>{const g=P.filter(w=>w.status!=="RESOLVED").length,U=z.filter(w=>Su(w,$n).isInactive24h?!P.some(le=>Number(le.machine_id)===Number(w.id)&&le.metric_name==="INACTIVITY_24H"&&le.status!=="RESOLVED"):!1).length;return g+U},[P,z,$n]),be=k.useMemo(()=>z.reduce((g,U)=>g+Math.max(0,Number(U.pending_messages_count||0)),0),[z]);k.useEffect(()=>{document.title=be>0?`(${be}) Pulso RMM — Prefeitura do Ipojuca`:"Pulso RMM — Prefeitura do Ipojuca"},[be]);const Me=mo,_e=k.useMemo(()=>db($t,Me),[$t,Me]),St=k.useMemo(()=>{let g=$t;if(Fe!=="ALL"&&(g=g.filter(w=>ub(w,Fe,Me))),!at.trim())return g;const U=at.toLowerCase();return g.filter(w=>String(w.hostname||"").toLowerCase().includes(U)||String(w.ip_address||"").toLowerCase().includes(U)||String(w.sector_name||"").toLowerCase().includes(U))},[$t,Fe,Me,at]),pt=h.reduce((g,U)=>{var w,F,le,xe,Re;return{total:g.total+(((w=U.summary)==null?void 0:w.total)||0),NORMAL:g.NORMAL+(((F=U.summary)==null?void 0:F.NORMAL)||0),WARNING:g.WARNING+(((le=U.summary)==null?void 0:le.WARNING)||0),CRITICAL:g.CRITICAL+(((xe=U.summary)==null?void 0:xe.CRITICAL)||0),OFFLINE:g.OFFLINE+(((Re=U.summary)==null?void 0:Re.OFFLINE)||0)}},{total:0,NORMAL:0,WARNING:0,CRITICAL:0,OFFLINE:0});async function xn(g){const U=await Le.dispatchAuthorizedTask(e.token,g);return await et(e.token,y,g.machineId),U}async function Ke(g,U){return(await Le.getApprovedPrinters(e.token,g,U)).printers||[]}async function Ze(g){const U=await Le.refreshMachineTelemetryNow(e.token,g);return await et(e.token,y,g),U}async function yn(g){const U=await Le.updateMachineAgent(e.token,g);return await et(e.token,y,g),U}async function pr(){f(g=>({...g,busy:!0,resultMsg:""}));try{const g=await Le.updateAllAgents(e.token);await et(e.token,y,Ne),f({open:!0,busy:!1,resultMsg:g.message||"Ordem de atualização enviada para todas as máquinas."})}catch(g){f({open:!0,busy:!1,resultMsg:`Falha ao enviar atualização: ${g.message}`})}}async function Tn(g,U){const w=await Le.sendMachineMessage(e.token,g,U);return await et(e.token,y,g),w}async function Wt(g,{unitId:U,sectorId:w}){const F=await Le.updateMachineLocation(e.token,g,{unitId:U,sectorId:w}),le=H==="MAP"?Number(U):y;return H==="MAP"&&O(Number(U)),await et(e.token,le,g),F}async function Xn(g,U){const w=await Le.revokeMachine(e.token,g,U,U?"Revogado pelo painel Pulso RMM":"Reativado pelo painel Pulso RMM");return await et(e.token,y,Ne),w}function Pn(g){if(!g)return;const U=h.find(w=>Number(w.id)===Number(g.unit_id));if(g.unit_id&&O(Number(g.unit_id)),U&&vs(U.sectors||[]).length>1){const w=(U.sectors||[]).find(F=>Number(F.id)===Number(g.sector_id));w&&setTimeout(()=>Ie(lr(w)),0)}ie(Number(g.id)),Pe(null),ne("FOCUS"),te("MAP")}function yo(g){g&&(O(Number(g.id)),_n(Cs(g)),ie(null),Pe(null),it("ALL"),Ee(null),ne("ISO"),te("MAP"))}function Uo(g,U){!g||!U||(O(Number(g.id)),_n(Cs(g)),ie(Number(U.id)),I({machineId:Number(U.id),nonce:Date.now()}),te("MESSAGES"))}const lt=k.useCallback(g=>{g&&(ie(g.id),Je(g),vt.current!=="FIRST_PERSON"&&(Pe(null),ne("FOCUS")))},[Je]),Pt=k.useCallback(g=>{g&&(ie(g.id),Je(g),vt.current!=="FIRST_PERSON"&&(Pe(null),ne("FOCUS")),Ft({tab:"CHAT",nonce:Date.now()}))},[Je]),Dr=k.useCallback(g=>{var U;g&&(vs(((U=Nr.current)==null?void 0:U.sectors)||[]).length>1&&Ie(lr(g)),Pe(Number(g.id)),ne("SECTOR"))},[]),Mn=k.useCallback(g=>{var U;g!=null&&g.id&&(Pe(Number(g.id)),vs(((U=Nr.current)==null?void 0:U.sectors)||[]).length>1&&Ie(lr(g))),ut(w=>w+1),ne("FIRST_PERSON")},[]),fr=k.useCallback(()=>{Pe(null),ne("ISO")},[]),bo=k.useCallback(()=>{vt.current!=="FREE"&&vt.current!=="FIRST_PERSON"&&ne("FREE")},[]);k.useEffect(()=>{if(H!=="MAP"||pe!=="FIRST_PERSON")return;const g=U=>{var F;if(U.key!=="Escape")return;const w=(((F=document.activeElement)==null?void 0:F.tagName)||"").toUpperCase();w==="INPUT"||w==="TEXTAREA"||w==="SELECT"||Rn.open||d.open||(U.preventDefault(),fr())};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[H,pe,Rn.open,d.open,fr]);async function Ge(g){await Le.deleteMachine(e.token,g),ie(null),await et(e.token,y,null)}async function zi(g){var F;const U=await Le.createUnit(e.token,g);Array.isArray(U.units)&&x(U.units);const w=((F=U.unit)==null?void 0:F.id)||y;if(U.unit&&Cn!=="ALL"){const le=Cs(U.unit);le!==Cn&&_n(le)}return O(w),ie(null),Pe(null),Ee(null),ne("ISO"),await et(e.token,w,null),U}async function Li(g,U){const w=await Le.updateUnit(e.token,g,U);return Array.isArray(w.units)&&x(w.units),await et(e.token,y,Ne),w}const[Vo,Ms]=k.useState(!1),zs=k.useMemo(()=>{const g=($e==null?void 0:$e.sectors)||[];if(g.length<2)return{hasWarning:!1,reason:""};const U=vs(g);for(const w of U){const F=g.filter(xe=>lr(xe)===w),le=Am(F,w);if(le.hasLayoutWarning)return{hasWarning:!0,reason:le.layoutWarningReason||"Planta com salas empilhadas ou desbalanceadas."}}return{hasWarning:!1,reason:""}},[$e]);async function Oi(g){const U=await Le.applyCorporateTemplate(e.token,g);return Array.isArray(U.units)&&x(U.units),Ie("ALL"),Pe(null),ne("ISO"),await et(e.token,Number(g),null),U}async function Wo(g,U=null){Ms(!0);try{const w=await Le.reorganizeUnitLayout(e.token,g,{floorLevel:U});return Array.isArray(w.units)&&x(w.units),Pe(null),pe==="FIRST_PERSON"&&ne("ISO"),await et(e.token,Number(g),Ne),w}finally{Ms(!1)}}async function Go(g,U){var xe;const w=await Le.deleteUnit(e.token,g,U),F=Array.isArray(w.units)?w.units:[];x(F);const le=w.target_unit_id||((xe=F[0])==null?void 0:xe.id)||1;return O(le),ie(null),Pe(null),Ee(null),ne("ISO"),await et(e.token,le,null),w}async function hr(g,U){var F;const w=await Le.createSector(e.token,g,U);return Array.isArray(w.units)&&x(w.units),(F=w.sector)!=null&&F.id&&(Pe(w.sector.id),ne("SECTOR")),await et(e.token,y,Ne),w}async function mr(g,U){const w=await Le.updateSector(e.token,g,U);return Array.isArray(w.units)&&x(w.units),await et(e.token,y,Ne),w}async function gr(g,U){const w=await Le.deleteSector(e.token,g,U);return Array.isArray(w.units)&&x(w.units),Number(Oe)===Number(g)&&(Pe(null),ne("ISO")),await et(e.token,y,Ne),w}return e.checking?s.jsxs(el,{theme:ce,children:[s.jsx(tl,{}),s.jsx(Bu,{children:"Validando sessão Pulso RMM..."})]}):!e.token||!e.user?s.jsxs(el,{theme:ce,children:[s.jsx(tl,{}),s.jsx(oy,{onAuthenticated:Ps,sessionNotice:a})]}):s.jsxs(el,{theme:ce,children:[s.jsx(tl,{}),H==="MAP"&&s.jsx(k.Suspense,{fallback:s.jsx(Bu,{children:"Carregando Gêmeo Digital 3D..."}),children:s.jsx(Hb,{activeUnit:$e,machines:$t,networkDevices:xo,selectedMachine:An,selectedNetworkDeviceId:Tt,selectedSector:L,activeFloor:ge,activeFilter:Fe,nowTimestamp:Me,cameraMode:pe,fpEntryNonce:Be,qualityMode:Et,sceneLayers:Kn,onUserOrbit:bo,onSelectMachine:lt,onSelectNetworkDevice:g=>Xe((g==null?void 0:g.id)||null),onOpenMachineChat:Pt,onSelectSector:Dr,onEnterSector:Mn,onExitToOverview:fr})}),s.jsxs(Xb,{children:[s.jsxs(Jb,{children:[s.jsxs(nv,{children:[s.jsx(Ou,{size:26}),s.jsxs("div",{className:"brand-copy",children:[s.jsx("span",{className:"brand-title",children:"Pulso RMM"}),s.jsxs("span",{className:"brand-status",children:[s.jsx(Ih,{$color:ae?ce.colors.status.NORMAL:ce.colors.status.WARNING}),s.jsx("span",{children:ae?"Tempo real ativo":"Reconectando"})]})]})]}),s.jsx(To,{"aria-hidden":"true"}),s.jsxs(Zb,{"aria-label":"Módulos do Pulso RMM",children:[s.jsxs(ws,{type:"button",$active:H==="NETWORK","aria-current":H==="NETWORK"?"page":void 0,onClick:()=>te("NETWORK"),children:[s.jsx(id,{size:13}),s.jsx("span",{children:"Rede"})]}),s.jsxs(ws,{type:"button",$active:H==="MAP","aria-current":H==="MAP"?"page":void 0,onClick:()=>te("MAP"),children:[s.jsx(I1,{size:13}),s.jsx("span",{children:"Mapa"})]}),s.jsxs(ws,{type:"button",$active:H==="MESSAGES","aria-current":H==="MESSAGES"?"page":void 0,onClick:()=>te("MESSAGES"),"data-testid":"nav-messages-tab",children:[s.jsx(Ei,{size:13}),s.jsx("span",{children:"Mensagens"}),be>0&&s.jsx("span",{className:"m-badge msg","data-testid":"nav-messages-badge",children:be})]}),s.jsxs(ws,{type:"button",$active:H==="INVENTORY","aria-current":H==="INVENTORY"?"page":void 0,onClick:()=>te("INVENTORY"),children:[s.jsx(R1,{size:13}),s.jsx("span",{children:"Inventário"})]}),s.jsxs(ws,{type:"button",$active:H==="MONITORING","aria-current":H==="MONITORING"?"page":void 0,onClick:()=>te("MONITORING"),children:[s.jsx(A1,{size:13}),s.jsx("span",{children:"Monitoramento"}),re>0&&s.jsx("span",{className:"m-badge",children:re})]}),s.jsxs(ws,{type:"button",$active:H==="SETTINGS","aria-current":H==="SETTINGS"?"page":void 0,onClick:()=>te("SETTINGS"),children:[s.jsx(T1,{size:13}),s.jsx("span",{children:"Configurações"})]})]}),H==="MAP"?s.jsxs(s.Fragment,{children:[s.jsx(To,{"aria-hidden":"true"}),s.jsxs(rv,{"aria-label":"Unidades de Saúde",children:[s.jsx(Eb,{units:h,selectedUnitId:y,neighborhoodFilter:Cn,onNeighborhoodFilterChange:_n,onSelectUnit:g=>{O(g),ie(null),Pe(null),it("ALL"),Ee(null),ne("ISO")}}),Lr&&s.jsxs(ov,{children:[s.jsx(qa,{type:"button",$accent:!0,$iconOnly:!0,onClick:()=>Zt("CREATE_UNIT"),title:"Cadastrar nova Unidade de Saúde","aria-label":"Cadastrar nova Unidade de Saúde",children:s.jsx(Jf,{size:14})}),$e&&s.jsx(qa,{type:"button",$iconOnly:!0,onClick:()=>Zt("EDIT_UNIT"),title:"Editar ou excluir unidade selecionada","aria-label":"Editar unidade selecionada",children:s.jsx(Fu,{size:14})})]})]})]}):s.jsx("div",{style:{flex:1}}),s.jsxs(sv,{children:[s.jsxs(qa,{type:"button",onClick:dr,title:"Baixar instalador autenticado do Agente Windows (.exe)",children:[s.jsx(w1,{size:14}),s.jsx("span",{className:"hide-compact",children:"Agente"})]}),((Jn=e.user)==null?void 0:Jn.role)==="ADMIN_N2"&&s.jsxs(qa,{type:"button",$accent:!0,onClick:()=>f({open:!0,busy:!1,resultMsg:""}),title:"Enviar atualização silenciosa (OTA) para todas as máquinas",children:[s.jsx(Sm,{size:14}),s.jsx("span",{className:"hide-compact",children:"Atualizar todos"})]}),s.jsx(To,{"aria-hidden":"true"}),s.jsxs(iv,{title:e.user.email,children:[s.jsx("span",{className:"u-avatar",children:Qb(e.user.name)}),s.jsxs("div",{className:"u-meta",children:[s.jsx("span",{className:"u-name",children:Tm(e.user.name)}),s.jsx("span",{className:"u-role",children:Kb[e.user.role]||e.user.role})]}),s.jsx(wi,{type:"button",$danger:!0,onClick:()=>Qn(""),title:"Encerrar sessão","aria-label":"Encerrar sessão",children:s.jsx(S1,{size:14})})]})]})]}),H==="MAP"?s.jsxs(av,{children:[s.jsxs(lv,{children:[s.jsx(pv,{children:Nn?s.jsxs(s.Fragment,{children:[s.jsx("span",{style:{fontFamily:ce.fonts.mono,fontSize:"0.72rem",fontWeight:600,color:ce.colors.textSecondary,padding:"0 8px"},children:`3D · ${pe}`}),s.jsxs(jn,{type:"button",onClick:()=>Yn(!1),title:"Expandir controles de visualização","aria-expanded":"false",children:[s.jsx(al,{size:14}),s.jsx("span",{children:"Visualização"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(jn,{type:"button",$active:pe==="ISO",onClick:()=>{Pe(null),ne("ISO")},title:"Visão geral isométrica da unidade",children:"Geral"}),s.jsx(jn,{type:"button",$active:pe==="TOP",onClick:()=>ne("TOP"),title:"Vista superior em planta baixa",children:"Planta"}),s.jsxs(jn,{type:"button",$active:pe==="FIRST_PERSON","data-toolbar-action":"toggle-fp",onClick:()=>{if(pe==="FIRST_PERSON")fr();else{const g=L||(($e==null?void 0:$e.sectors)||[]).find(U=>Number(U.id)===Number(An==null?void 0:An.sector_id))||(($e==null?void 0:$e.sectors)||[])[0]||null;Mn(g)}},title:pe==="FIRST_PERSON"?"Sair da 1ª pessoa e voltar à visão geral (Esc)":"Entrar na sala selecionada e navegar em 1ª pessoa",children:[s.jsx(th,{size:13}),s.jsx("span",{children:pe==="FIRST_PERSON"?"1ª Pessoa":"Entrar"})]}),s.jsx(jn,{type:"button",$active:pe==="FOCUS",onClick:()=>ne("FOCUS"),title:"Aproximar no computador selecionado",children:"Foco"}),s.jsx(jn,{type:"button",$active:pe==="ORBIT",onClick:()=>ne(g=>g==="ORBIT"?"ISO":"ORBIT"),title:"Giro orbital suave ao redor da unidade",children:"360°"}),Fr&&s.jsxs(s.Fragment,{children:[s.jsx(To,{"aria-hidden":"true"}),s.jsxs(jn,{type:"button","data-floor-btn":"ALL",$active:ge==="ALL",onClick:()=>{Ie("ALL"),Pe(null),(pe==="FIRST_PERSON"||pe==="SECTOR")&&ne("ISO")},title:"Exibir prédio completo com todos os pavimentos",children:["Prédio (",gn.length,")"]}),gn.map(g=>s.jsxs(jn,{type:"button","data-floor-btn":String(g),$active:Number(ge)===g,onClick:()=>{Ie(g),Pe(null),(pe==="FIRST_PERSON"||pe==="SECTOR")&&ne("ISO")},title:`Exibir ${g}º andar em corte aberto`,children:[g,"º Andar"]},`fl-btn-${g}`))]}),s.jsx(To,{"aria-hidden":"true"}),s.jsxs(jn,{type:"button",$active:Kn.furniture,onClick:()=>Or("furniture"),title:"Alternar mobiliário 3D",children:[s.jsx(E1,{size:13}),s.jsx("span",{children:"Mobiliário"})]}),s.jsxs(jn,{type:"button",$active:Kn.labels,onClick:()=>Or("labels"),title:"Alternar rótulos das estações",children:[s.jsx(C1,{size:13}),s.jsx("span",{children:"Rótulos"})]}),s.jsxs(jn,{type:"button","data-quality-toggle":"true",$active:Et==="HIGH",onClick:()=>{Xt(g=>{const U=g==="HIGH"?"BALANCED":g==="BALANCED"?"FAST":"HIGH";try{window.localStorage.setItem("rmm.twinQuality",U)}catch{}return U})},title:"Alternar perfil gráfico: Realista (sombras 2K assadas) → Equilibrado (1K) → Fluido (máximo FPS para GPUs integradas)",children:[s.jsx(Cm,{size:13}),s.jsx("span",{children:Et==="HIGH"?"Realista":Et==="BALANCED"?"Equilibrado":"Fluido"})]}),((Fi=e.user)==null?void 0:Fi.role)==="ADMIN_N2"&&$e&&zs.hasWarning&&s.jsxs(s.Fragment,{children:[s.jsx(To,{"aria-hidden":"true"}),s.jsxs(jn,{type:"button","data-reorganize-layout":"true",disabled:Vo,onClick:()=>Wo($e.id),title:`${zs.reason} Clique para balancear corredores sem perder nenhum computador.`,style:{color:"#B45309",background:"rgba(180, 83, 9, 0.10)"},children:[s.jsx(Bo,{size:13}),s.jsx("span",{children:Vo?"Organizando...":"Organizar corredores"})]})]}),s.jsx(To,{"aria-hidden":"true"}),s.jsx(jn,{type:"button",onClick:()=>Yn(!0),title:"Recolher barra de visualização","aria-label":"Recolher barra de visualização","aria-expanded":"true",children:s.jsx(al,{size:14,style:{transform:"rotate(180deg)"}})})]})}),(!Nn||Fe!=="ALL")&&s.jsxs(cv,{role:"toolbar","aria-label":"Filtros operacionais do mapa",children:[cb.filter(g=>g.id!=="IDLE"||_e.supportsIdleCount>0||_e.idle>0).map(g=>{const U={ALL:_e.total,ONLINE:_e.online,WARNING:_e.warning,CRITICAL:_e.critical,OFFLINE:_e.offline,OFFLINE_24H:_e.offline24h,IDLE:_e.idle,MESSAGES:_e.withMessages},w={ALL:{dot:ce.colors.textSecondary,tone:ce.colors.textPrimary,bg:"rgba(30, 36, 32, 0.08)"},ONLINE:{dot:mt.NORMAL.accent,tone:mt.NORMAL.text,bg:mt.NORMAL.pillBg},WARNING:{dot:mt.WARNING.accent,tone:mt.WARNING.text,bg:mt.WARNING.pillBg},CRITICAL:{dot:mt.CRITICAL.accent,tone:mt.CRITICAL.text,bg:mt.CRITICAL.pillBg},OFFLINE:{dot:mt.OFFLINE.accent,tone:mt.OFFLINE.text,bg:mt.OFFLINE.pillBg},OFFLINE_24H:{dot:mt.OFFLINE_24H.accent,tone:mt.OFFLINE_24H.text,bg:mt.OFFLINE_24H.pillBg},IDLE:{dot:"#475569",tone:"#334155",bg:"rgba(71, 85, 105, 0.12)"},MESSAGES:{dot:Ci,tone:Ci,bg:"rgba(15, 118, 110, 0.12)"}},F=w[g.id]||w.ALL,le=U[g.id]??0,xe=Fe===g.id;return s.jsxs(uv,{type:"button","data-map-filter":g.id,$active:xe,$zero:le===0&&g.id!=="ALL",$dot:F.dot,$tone:F.tone,$activeBg:F.bg,"aria-pressed":xe,onClick:()=>it(Re=>Re===g.id&&g.id!=="ALL"?"ALL":g.id),children:[g.id==="MESSAGES"?s.jsx(Ei,{size:11}):g.id==="OFFLINE_24H"?s.jsx(Oo,{size:11}):g.id==="IDLE"?s.jsx(eh,{size:11}):g.id==="CRITICAL"?s.jsx(z1,{size:11}):s.jsx("span",{className:"f-dot"}),s.jsx("span",{children:g.label}),s.jsx("span",{className:"f-cnt",children:le})]},g.id)}),Fe!=="ALL"&&s.jsxs(wu,{type:"button",onClick:()=>it("ALL"),title:"Limpar filtro e voltar à visão geral",children:[s.jsx(Zf,{size:11}),s.jsx("span",{children:"Limpar"})]})]})]}),s.jsxs(fv,{children:[(()=>{const U=[...$t.map(F=>({machine:F,info:Su(F,$n)})).filter(({info:F})=>F.isInactive24h).filter(({machine:F})=>!P.some(le=>Number(le.machine_id)===Number(F.id)&&le.metric_name==="INACTIVITY_24H"&&le.status!=="RESOLVED")).map(({machine:F,info:le})=>({id:`live-inact-${F.id}`,machine_id:F.id,hostname:F.hostname,unit_name:F.unit_name||($e==null?void 0:$e.name)||"",severity:"WARNING",metric_name:"INACTIVITY_24H",status:"Inativo >24h",message:le.mode==="OFFLINE"?`Sem comunicação há ${Ss(le.seconds)} (>24h).`:`Ligado sem interação há ${Ss(le.seconds)} (>24h).`})),...P],w=U.filter(F=>F.status!=="RESOLVED").length;return Vt?s.jsxs(hv,{type:"button",onClick:()=>fo(!1),title:"Expandir painel lateral de rede, setores e alertas","aria-expanded":"false",children:[s.jsx(_1,{size:15}),s.jsx("span",{children:"Painel"}),w>0&&s.jsx("span",{className:"alert-pill",children:w})]}):s.jsxs(mv,{"data-twin-chrome":"left-rail","aria-label":"Resumo da rede, setores e alertas",children:[s.jsxs(bu,{children:[s.jsxs(vu,{children:[s.jsx("span",{className:"sec-title",children:"Resumo da unidade"}),s.jsxs("div",{className:"sec-actions",children:[s.jsxs("span",{className:"sec-meta",title:`Total global: ${pt.total} PCs`,children:[_e.total," PCs"]}),s.jsx(wi,{type:"button",onClick:()=>fo(!0),title:"Recolher painel lateral","aria-label":"Recolher painel lateral",children:s.jsx(sd,{size:14})})]})]}),s.jsxs(gv,{children:[s.jsxs(Ya,{$color:ce.colors.status.NORMAL,children:[s.jsx("span",{className:"num",children:_e.online}),s.jsx("span",{className:"lbl",children:"Online"})]}),s.jsxs(Ya,{$color:ce.colors.status.WARNING,children:[s.jsx("span",{className:"num",children:_e.warning}),s.jsx("span",{className:"lbl",children:"Atenção"})]}),s.jsxs(Ya,{$color:ce.colors.status.CRITICAL,children:[s.jsx("span",{className:"num",children:_e.critical}),s.jsx("span",{className:"lbl",children:"Crítico"})]}),s.jsxs(Ya,{$color:ce.colors.status.OFFLINE,children:[s.jsx("span",{className:"num",children:_e.offline}),s.jsx("span",{className:"lbl",children:"Offline"})]})]}),(_e.offline24h>0||_e.totalPendingMessages>0||_e.idle>0)&&s.jsxs(dv,{children:[_e.offline24h>0&&s.jsxs(yu,{type:"button",$color:"#9A3412",$bg:"#FFF7ED",$border:"rgba(234, 88, 12, 0.42)",onClick:()=>it(F=>F==="OFFLINE_24H"?"ALL":"OFFLINE_24H"),title:"Filtrar máquinas offline há mais de 24 horas",children:[s.jsx(Oo,{size:11}),s.jsxs("span",{children:["Offline >24h: ",s.jsx("strong",{children:_e.offline24h})]})]}),_e.totalPendingMessages>0&&s.jsxs(yu,{type:"button",$color:Ci,$bg:"#F0FDFA",$border:"rgba(15, 118, 110, 0.38)",onClick:()=>it(F=>F==="MESSAGES"?"ALL":"MESSAGES"),title:"Filtrar máquinas com mensagens pendentes de usuários",children:[s.jsx(Ei,{size:11}),s.jsxs("span",{children:["Mensagens: ",s.jsx("strong",{children:_e.totalPendingMessages})]})]}),_e.idle>0&&s.jsxs(yu,{type:"button",$color:"#475569",$bg:"#F8FAFC",$border:"rgba(100, 116, 139, 0.32)",onClick:()=>it(F=>F==="IDLE"?"ALL":"IDLE"),title:"Filtrar máquinas online e ociosas",children:[s.jsx(eh,{size:11}),s.jsxs("span",{children:["Ociosos: ",s.jsx("strong",{children:_e.idle})]})]})]})]}),s.jsxs(bu,{children:[s.jsxs(vu,{children:[s.jsxs("span",{className:"sec-title",children:["Setores",s.jsxs("span",{className:"sec-meta",children:["(",(($e==null?void 0:$e.sectors)||[]).length,")"]})]}),s.jsxs("div",{className:"sec-actions",children:[Oe&&s.jsxs(wu,{type:"button",onClick:()=>{Pe(null),ne("ISO")},title:"Voltar para a visão geral da maquete",children:[s.jsx(Zf,{size:12}),s.jsx("span",{children:"Geral"})]}),Lr&&$e&&s.jsxs(wu,{type:"button",onClick:()=>Zt("CREATE_SECTOR"),title:"Criar novo setor nesta unidade",children:[s.jsx(Jf,{size:12}),s.jsx("span",{children:"Setor"})]})]})]}),(($e==null?void 0:$e.sectors)||[]).length===0?s.jsxs(Rh,{children:["Nenhum setor cadastrado."," ",Lr&&'Use "+ Setor" para adicionar uma sala.']}):s.jsx(xv,{children:(Fr?gn:[null]).map(F=>{const le=F===null?($e==null?void 0:$e.sectors)||[]:(($e==null?void 0:$e.sectors)||[]).filter(xe=>lr(xe)===F);return s.jsxs(Ot.Fragment,{children:[F!==null&&s.jsxs("button",{type:"button",onClick:()=>{Ie(F),Pe(null),ne("ISO")},style:{border:"none",background:Number(ge)===F?"rgba(45, 106, 79, 0.08)":"transparent",color:Number(ge)===F?ce.colors.brandPrimary:ce.colors.textMuted,fontSize:"0.67rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"4px 6px",marginTop:F>1?6:0,borderRadius:5,display:"flex",justifyContent:"space-between",width:"100%",cursor:"pointer"},children:[s.jsx("span",{children:F===1?"1º Andar (Térreo)":`${F}º Andar`}),s.jsxs("span",{children:[le.length," salas"]})]}),le.map(xe=>{const Re=$t.filter(tt=>Number(tt.sector_id)===Number(xe.id)),Gt=Oe===xe.id;return s.jsxs(yv,{$selected:Gt,onClick:()=>{Gt?(Pe(null),ne("ISO")):(Fr&&Ie(lr(xe)),Pe(xe.id),ne("SECTOR"))},title:`Filtrar e aproximar no setor ${de(xe.name)}`,children:[s.jsxs("div",{className:"s-info",children:[s.jsx("div",{className:"s-name",children:de(xe.name)}),s.jsx("div",{className:"s-code",children:xe.code})]}),s.jsxs("div",{className:"s-right",children:[s.jsx("span",{className:"s-count",children:Re.length}),s.jsxs("div",{className:"s-controls",children:[s.jsx(wi,{type:"button",title:`Entrar em ${de(xe.name)} (1ª pessoa)`,"aria-label":`Entrar em ${de(xe.name)} em primeira pessoa`,onClick:tt=>{tt.stopPropagation(),Mn(xe)},children:s.jsx(th,{size:13})}),Lr&&s.jsxs(s.Fragment,{children:[s.jsx(wi,{type:"button",title:`Editar setor ${de(xe.name)}`,"aria-label":`Editar setor ${de(xe.name)}`,onClick:tt=>{tt.stopPropagation(),Zt("EDIT_SECTOR",xe)},children:s.jsx(Fu,{size:13})}),s.jsx(wi,{type:"button",$danger:!0,title:`Excluir setor ${de(xe.name)}`,"aria-label":`Excluir setor ${de(xe.name)}`,onClick:tt=>{tt.stopPropagation(),Zt("DELETE_SECTOR",xe)},children:s.jsx(pl,{size:13})})]})]})]})]},xe.id)})]},`rail-fl-${F??"all"}`)})})]}),s.jsxs(bu,{children:[s.jsxs(vu,{children:[s.jsx("span",{className:"sec-title",children:"Alertas recentes"}),s.jsxs("span",{className:"sec-meta",children:[w," ",w===1?"ativo":"ativos"]})]}),U.length===0?s.jsx(Rh,{children:"Nenhum alerta crítico ou de inatividade (>24h) no momento."}):U.slice(0,5).map(F=>s.jsxs(bv,{type:"button",$severity:F.severity,$clickable:!!F.machine_id,onClick:()=>{F.machine_id&&(ie(Number(F.machine_id)),ne("FOCUS"))},title:F.machine_id?"Clique para focar esta estação":void 0,children:[s.jsxs("div",{className:"a-top",children:[s.jsx("span",{children:de(F.hostname||`PC #${F.machine_id}`)}),s.jsx("span",{className:"a-tag",children:F.metric_name==="INACTIVITY_24H"&&F.status!=="RESOLVED"?"Inativo >24h":F.status||F.severity})]}),s.jsx("div",{className:"a-msg",children:de(F.message)}),s.jsxs("div",{className:"a-meta",children:[de(F.unit_name||""),F.external_ticket_id?` · #${F.external_ticket_id}`:""]})]},F.id||F.incident_key))]})]})})(),s.jsx(Gy,{token:e.token,diagnostics:Ue,units:h,chatMessages:$,taskCatalog:_,currentUser:e.user||{name:"Operador",role:"VIEWER"},requestedTab:on,policySyncNonce:Dt,remoteSyncNonce:wt,onManageMachinePolicies:g=>{J("POLICIES"),qn(g||null),te("SETTINGS")},onOpenRemoteSettings:()=>{J("REMOTE"),te("SETTINGS")},onDispatchTask:xn,onLoadPrinters:Ke,onRefreshTelemetryNow:Ze,onUpdateMachineAgent:yn,onSendMessage:Tn,onUpdateLocation:Wt,onDeleteMachine:Ge,onFocusCamera:()=>ne("FOCUS")})]}),s.jsxs(vv,{children:[s.jsxs(wv,{type:"button",$collapsed:De,onClick:()=>gt(g=>!g),"aria-expanded":!De,"aria-controls":"rmm-bottom-dock","aria-label":De?"Expandir lista de computadores":"Recolher lista de computadores",children:[s.jsx("span",{className:"arrow","aria-hidden":"true",children:s.jsx(al,{size:13})}),s.jsx("span",{children:De?`${$t.length} ${$t.length===1?"estação":"estações"} na unidade`:"Ocultar estações"})]}),s.jsxs(Sv,{id:"rmm-bottom-dock",$collapsed:De,"aria-hidden":De,children:[s.jsxs(jv,{children:[s.jsxs("div",{children:[s.jsx("div",{className:"dock-title",children:de(($e==null?void 0:$e.name)||"Unidade")}),s.jsxs("div",{className:"dock-sub",children:[St.length," de ",$t.length," estações"]})]}),s.jsxs("div",{className:"search-wrap",children:[s.jsx("span",{className:"search-icon",children:s.jsx(jm,{size:13})}),s.jsx("input",{className:"dock-search",type:"text","aria-label":"Filtrar estações por hostname, IP ou setor",placeholder:"Filtrar hostname, IP...",value:at,onChange:g=>G(g.target.value)})]})]}),St.length===0&&s.jsxs("div",{style:{fontSize:"0.78rem",color:ce.colors.textSecondary,display:"flex",alignItems:"center",gap:"12px"},children:[s.jsx("span",{children:"Nenhuma estação encontrada nesta unidade."}),s.jsx("button",{type:"button",onClick:dr,style:{background:"transparent",border:"none",padding:0,cursor:"pointer",color:ce.colors.brandPrimary,textDecoration:"underline",fontWeight:600,fontSize:"inherit"},children:"Baixar Agente (.exe)"})]}),St.map(g=>{const U=ce.colors.status[g.health_status]||ce.colors.status.NORMAL,w=(An==null?void 0:An.id)===g.id,F=Math.min(100,Math.max(0,Number(g.cpu_usage_pct||0))),le=Math.min(100,Math.max(0,Number(g.ram_usage_pct||0))),xe=Math.min(100,Math.max(0,Number(g.disk_usage_pct||0))),Re=Math.max(0,Math.floor(Number(g.idle_seconds||0))),Gt=Zu(g.agent_version,"2.3.0"),tt=Su(g,$n),Zn=g.last_seen_at?Math.max(0,Math.floor(($n-new Date(g.last_seen_at).getTime())/1e3)):0,qo=tt.isInactive24h?`Inativo >24h (${Ss(tt.seconds)})`:g.health_status==="OFFLINE"?`Desligado há ${Ss(Zn)}`:Gt?`Ativo (${g.agent_version||"2.2.0"})`:Re<180?`Em uso (${Ss(Re)})`:`Ocioso há ${Ss(Re)}`,Er=tt.isInactive24h?ce.colors.status.CRITICAL:g.health_status==="OFFLINE"?ce.colors.status.OFFLINE:Re<180?ce.colors.status.NORMAL:ce.colors.status.WARNING,zn=g.health_status==="NORMAL"?"Online":g.health_status==="WARNING"?"Atenção":g.health_status==="CRITICAL"?"Crítico":"Offline";return s.jsxs(kv,{type:"button",$selected:w,$inact:tt.isInactive24h,$prnOk:!!g.spooler_running,onClick:()=>{ie(g.id),Je(g),ne("FOCUS")},children:[s.jsxs("div",{className:"n-top",children:[s.jsxs("span",{className:"n-sector",children:[s.jsx(Ih,{$color:U}),g.sector_code]}),s.jsx("span",{children:zn})]}),s.jsxs("div",{className:"n-host",children:[s.jsx("span",{children:g.hostname}),s.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[Number(g.pending_messages_count||0)>0&&s.jsxs("span",{title:`${g.pending_messages_count} mensagem(ns) pendente(s)`,style:{display:"inline-flex",alignItems:"center",gap:2,padding:"0 5px",borderRadius:999,background:"#F0FDFA",border:"1px solid rgba(15, 118, 110, 0.4)",color:Ci,fontSize:"0.64rem",fontWeight:700},children:[s.jsx(Ei,{size:10}),g.pending_messages_count]}),s.jsx("span",{className:"n-prn",title:g.spooler_running?"Spooler de impressão ativo":"Spooler de impressão parado",children:s.jsx(po,{size:13})})]})]}),s.jsxs("div",{className:"n-metrics",children:["CPU ",F.toFixed(0),"% · RAM ",le.toFixed(0),"% · ",g.ip_address]}),s.jsxs("div",{className:"n-activity",style:{color:Er},children:[tt.isInactive24h&&s.jsx(Bo,{size:12}),s.jsx("span",{children:qo})]}),s.jsxs("div",{className:"n-bars",children:[s.jsx("div",{className:"bar-track",title:`CPU: ${F.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${F}%`,background:ce.colors.status.NORMAL}})}),s.jsx("div",{className:"bar-track",title:`RAM: ${le.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${le}%`,background:ce.colors.brandPrimaryLight}})}),s.jsx("div",{className:"bar-track",title:`Disco: ${xe.toFixed(0)}%`,children:s.jsx("i",{style:{width:`${xe}%`,background:ce.colors.status.OFFLINE}})})]})]},g.id)})]})]})]}):s.jsx(ev,{$lockScroll:H==="MESSAGES",children:s.jsxs(k.Suspense,{fallback:s.jsx(tv,{children:"Carregando módulo..."}),children:[H==="NETWORK"&&s.jsx(qb,{units:h,allMachines:z,networkDevices:sn,nowTimestamp:$n,socketConnected:ae,onOpenUnitInMap:yo,onOpenMachineChatInMap:Uo,onRefreshFleet:()=>et(e.token,y,Ne)}),H==="MESSAGES"&&s.jsx(Yb,{token:e.token,currentUser:e.user,units:h,allMachines:z,alerts:P,nowTimestamp:$n,targetMachineRequest:E,latestMessageEvent:oe,latestAckEvent:se,latestDeliveredEvent:ue,latestTaskEvent:he,onOpenMachineInMap:Pn,onRefreshUnits:()=>Le.getUnits(e.token).then(g=>x(g.units||[])).catch(()=>{})}),H==="INVENTORY"&&s.jsx(Vb,{token:e.token,units:h,allMachines:z,networkDevices:sn,networkSyncNonce:mn,latestDiscoveryEvent:Ut,currentUser:e.user,latestAgentVersion:(ee==null?void 0:ee.latest_version)||"2.10.0-native-exe",onOpenMachineInMap:Pn,onOpenUnitInMap:(g,U)=>{const w=h.find(F=>Number(F.id)===Number(g));w&&yo(w),U&&Xe(U)},onUpdateLocation:Wt,onRevokeMachine:Xn,onRefreshFleet:()=>et(e.token,y,Ne)}),H==="MONITORING"&&s.jsx(Wb,{token:e.token,units:h,allMachines:z,alerts:P,networkAlerts:hn,currentUser:e.user,latestAuditEvent:B,onOpenMachineInMap:Pn,onRefreshFleet:()=>et(e.token,y,Ne)}),H==="SETTINGS"&&s.jsx(Gb,{token:e.token,currentUser:e.user,units:h,allMachines:z,agentInfo:ee,onDownloadAgent:dr,onRevokeMachine:Xn,initialSection:Gn,policySyncNonce:Dt,remoteSyncNonce:wt,policyTargetMachine:kn,onClearPolicyTarget:()=>qn(null)})]})})]}),s.jsx(Fb,{isOpen:Rn.isOpen,initialMode:Rn.mode,units:h,activeUnit:$e,targetSector:Rn.targetSector,machines:$t,onClose:go,onCreateUnit:zi,onUpdateUnit:Li,onDeleteUnit:Go,onCreateSector:hr,onUpdateSector:mr,onDeleteSector:gr,onApplyCorporateTemplate:((Ls=e.user)==null?void 0:Ls.role)==="ADMIN_N2"?Oi:null,onReorganizeUnitLayout:((Ur=e.user)==null?void 0:Ur.role)==="ADMIN_N2"?Wo:null,defaultFloorLevel:ge!=="ALL"?Number(ge):1}),Tt&&H==="MAP"&&s.jsx(ab,{token:e.token,deviceId:Tt,currentUser:e.user,syncNonce:mn,onClose:()=>Xe(null),onDeletedDevice:()=>{Xe(null),et(e.token,y,Ne)},onUpdatedDevice:()=>et(e.token,y,Ne),onOpenProbeMachine:g=>{Xe(null);const U=z.find(w=>Number(w.id)===Number(g));U&&Pn(U)}}),d.open&&s.jsx(Nv,{onClick:()=>!d.busy&&f({open:!1,busy:!1,resultMsg:""}),children:s.jsxs(Ev,{onClick:g=>g.stopPropagation(),role:"dialog","aria-modal":"true",children:[s.jsx("h3",{children:"Confirmar atualização global de agentes"}),s.jsxs("p",{children:["Esta operação enviará ordem de atualização silenciosa (com verificação obrigatória SHA-256) para todas as ",s.jsxs("strong",{children:[pt.total," estação(ões)"]})," cadastradas no painel."]}),d.resultMsg&&s.jsx("div",{className:"modal-result",children:d.resultMsg}),s.jsxs("div",{className:"modal-actions",children:[s.jsx(_v,{type:"button",disabled:d.busy,onClick:()=>f({open:!1,busy:!1,resultMsg:""}),children:d.resultMsg?"Fechar":"Cancelar"}),!d.resultMsg&&s.jsx(Cv,{type:"button",disabled:d.busy,onClick:pr,children:d.busy?"Enviando...":"Confirmar atualização"})]})]})})]})}g0.createRoot(document.getElementById("root")).render(s.jsx(Ot.StrictMode,{children:s.jsx($v,{})}));export{Fu as $,jm as A,hh as B,fl as C,$m as D,Em as E,Bb as F,T1 as G,Jf as H,eh as I,mh as J,qy as K,hl as L,Ci as M,ab as N,Mo as O,Un as P,Cs as Q,Ot as R,Dv as S,Ns as T,Fo as U,Zu as V,Db as W,w1 as X,Av as Y,E1 as Z,ks as _,lr as a,ad as a0,M1 as a1,Wa as a2,pl as a3,km as a4,Fa as a5,k1 as a6,P1 as a7,Rv as a8,Nm as a9,db as aa,Ou as ab,mt as ac,Mv as ad,sd as ae,Pv as af,Tv as ag,Du as ah,zv as ai,Lv as aj,Ov as ak,ce as al,I1 as am,Fv as an,O1 as ao,N1 as ap,hu as aq,id as ar,po as as,Cm as at,Hv as b,Ei as c,_m as d,C as e,de as f,Im as g,Bv as h,z1 as i,s as j,Bo as k,Oo as l,zo as m,L1 as n,vs as o,Am as p,Vv as q,k as r,th as s,Zf as t,Uv as u,ub as v,g0 as w,Uu as x,a0 as y,Le as z};
